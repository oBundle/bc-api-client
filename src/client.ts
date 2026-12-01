import { setTimeout as sleep } from 'node:timers/promises';
import { BigCommerceError } from './errors.ts';
import { RateLimiter, type RateLimitStatus } from './rate-limiter.ts';
import type {
  ListItem,
  ListPaths,
  LooseRequestOptions,
  Method,
  OptionsArgs,
  PaginateRequestOptions,
  PathsWithMethod,
  QueryValue,
  RequestOptions,
  ResponseBody,
} from './types.ts';

export interface ClientOptions {
  storeHash: string;
  /** API account or app access token, sent as `X-Auth-Token`. */
  accessToken: string;
  /** Defaults to `https://api.bigcommerce.com`. */
  baseUrl?: string;
  /** Maximum requests in flight at once for this client. Defaults to 4. */
  concurrency?: number;
  /** Pause all requests until the window resets once this many requests remain. Defaults to 1. */
  minRequestsRemaining?: number;
  /** Retries for 429s, and for 5xx and network errors on idempotent methods. Defaults to 3. */
  maxRetries?: number;
  /** Base delay for exponential backoff on 5xx and network errors. Defaults to 500 ms. */
  retryDelayMs?: number;
  /** Per-attempt timeout. Defaults to 60 seconds. */
  timeoutMs?: number;
  /** Default `limit` for `paginate` and `all`. Defaults to 250. */
  pageSize?: number;
  userAgent?: string;
  fetch?: typeof globalThis.fetch;
  onRetry?: (event: RetryEvent) => void;
}

export interface RetryEvent {
  method: string;
  path: string;
  attempt: number;
  delayMs: number;
  reason: 'rate-limited' | 'server-error' | 'network-error';
  status?: number;
  error?: unknown;
}

export interface BigCommerceClient {
  get<P extends PathsWithMethod<'get'>>(path: P, ...options: OptionsArgs<RequestOptions<P, 'get'>>): Promise<ResponseBody<P, 'get'>>;
  post<P extends PathsWithMethod<'post'>>(path: P, ...options: OptionsArgs<RequestOptions<P, 'post'>>): Promise<ResponseBody<P, 'post'>>;
  put<P extends PathsWithMethod<'put'>>(path: P, ...options: OptionsArgs<RequestOptions<P, 'put'>>): Promise<ResponseBody<P, 'put'>>;
  delete<P extends PathsWithMethod<'delete'>>(path: P, ...options: OptionsArgs<RequestOptions<P, 'delete'>>): Promise<ResponseBody<P, 'delete'>>;
  /** Yields every item across all pages of a V2 or V3 list endpoint. */
  paginate<P extends ListPaths>(path: P, ...options: OptionsArgs<PaginateRequestOptions<P>>): AsyncGenerator<ListItem<ResponseBody<P, 'get'>>>;
  /** Collects every item across all pages of a V2 or V3 list endpoint. */
  all<P extends ListPaths>(path: P, ...options: OptionsArgs<PaginateRequestOptions<P>>): Promise<ListItem<ResponseBody<P, 'get'>>[]>;
  /** Untyped request for endpoints missing from the published specs. */
  request<T = unknown>(method: Method, path: string, options?: LooseRequestOptions): Promise<T>;
  /** Rate-limit headers from the most recent response, if any. */
  readonly rateLimit: RateLimitStatus | undefined;
}

interface RawResponse {
  status: number;
  headers: Headers;
  body: unknown;
}

const IDEMPOTENT_METHODS = new Set(['GET', 'PUT', 'DELETE']);
const RETRYABLE_STATUSES = new Set([500, 502, 503, 504]);
const DEFAULT_RATE_LIMIT_WAIT_MS = 1_000;
const MAX_BACKOFF_MS = 30_000;

function serializeQueryValue(value: Exclude<QueryValue, null | undefined>): string {
  if (Array.isArray(value)) {
    return value.map((item) => encodeURIComponent(String(item))).join(',');
  }
  return encodeURIComponent(value instanceof Date ? value.toISOString() : String(value));
}

export function serializeQuery(query: Record<string, QueryValue> | undefined): string {
  const parts = Object.entries(query ?? {})
    .filter((entry): entry is [string, Exclude<QueryValue, null | undefined>] => entry[1] !== undefined && entry[1] !== null)
    .map(([key, value]) => `${encodeURIComponent(key).replaceAll('%3A', ':')}=${serializeQueryValue(value)}`);
  return parts.length > 0 ? `?${parts.join('&')}` : '';
}

export function interpolatePath(template: string, params: Record<string, unknown> | undefined): string {
  return template.replace(/\{([^}]+)\}/g, (_, name: string) => {
    const value = params?.[name];
    if (value === undefined || value === null || value === '') {
      throw new TypeError(`Missing path parameter "${name}" for ${template}`);
    }
    return encodeURIComponent(String(value));
  });
}

function isPassthroughBody(body: unknown): body is NonNullable<RequestInit['body']> {
  return (
    typeof body === 'string' ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof Blob ||
    body instanceof ArrayBuffer ||
    ArrayBuffer.isView(body)
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

function hasFile(body: unknown): body is Record<string, unknown> {
  return isPlainObject(body) && Object.values(body).some((value) => value instanceof Blob);
}

function fileName(field: string, blob: Blob): string {
  if (blob instanceof File && blob.name) {
    return blob.name;
  }
  const subtype = blob.type.split('/')[1]?.split(/[+;]/)[0];
  return subtype ? `${field}.${subtype}` : field;
}

export function toFormData(body: Record<string, unknown>): FormData {
  return Object.entries(body)
    .filter(([, value]) => value !== undefined && value !== null)
    .reduce((form, [field, value]) => {
      if (value instanceof Blob) {
        form.append(field, value, fileName(field, value));
      } else {
        form.append(field, typeof value === 'object' ? JSON.stringify(value) : String(value));
      }
      return form;
    }, new FormData());
}

function isBinaryContentType(contentType: string): boolean {
  return contentType !== '' && !/json|^text\/|xml|javascript|x-www-form-urlencoded/i.test(contentType);
}

async function parseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? '';
  if (isBinaryContentType(contentType)) {
    const blob = await response.blob();
    return blob.size === 0 ? undefined : blob;
  }
  const text = await response.text();
  if (text.length === 0) {
    return undefined;
  }
  if (!contentType.includes('json')) {
    return text;
  }
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function backoffMs(baseMs: number, attempt: number): number {
  return Math.min(MAX_BACKOFF_MS, baseMs * 2 ** attempt) + Math.floor(Math.random() * baseMs * 0.5);
}

function isUserAbort(error: unknown, signal: AbortSignal | undefined): boolean {
  return signal?.aborted === true || (error instanceof Error && error.name === 'AbortError');
}

function listFrom(path: string, body: unknown): unknown[] {
  if (body === undefined) {
    return [];
  }
  const list = path.startsWith('/v2/') ? body : (body as { data?: unknown })?.data;
  if (!Array.isArray(list)) {
    throw new TypeError(`${path} did not return a list, so it cannot be paginated`);
  }
  return list;
}

interface PageMeta {
  totalPages?: number;
  cursor?: string;
}

function pageMeta(body: unknown): PageMeta {
  const meta = (body as { meta?: Record<string, any> } | undefined)?.meta;
  const cursor = meta?.cursor_pagination;
  if (cursor) {
    return { cursor: cursor.links?.next && cursor.end_cursor ? String(cursor.end_cursor) : undefined };
  }
  return { totalPages: Number(meta?.pagination?.total_pages ?? 1) };
}

function range(start: number, end: number): number[] {
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index);
}

function chunk<T>(items: T[], size: number): T[][] {
  return range(0, Math.ceil(items.length / size) - 1).map((index) => items.slice(index * size, index * size + size));
}

// Older Node versions load the package but fail later with errors like "Array.fromAsync is not a function".
function assertSupportedRuntime(): void {
  if (typeof Array.fromAsync !== 'function' || typeof AbortSignal.any !== 'function') {
    const version = globalThis.process?.version ?? 'an unknown version';
    throw new Error(`@obundle/bc-api-client needs Node 22 or later, but this is Node ${version}. Upgrade Node to use it.`);
  }
}

export function createClient(options: ClientOptions): BigCommerceClient {
  assertSupportedRuntime();
  if (!options.storeHash || !options.accessToken) {
    throw new TypeError('createClient requires storeHash and accessToken');
  }

  const fetchImpl = options.fetch ?? globalThis.fetch;
  const baseUrl = `${(options.baseUrl ?? 'https://api.bigcommerce.com').replace(/\/$/, '')}/stores/${encodeURIComponent(options.storeHash)}`;
  const maxRetries = options.maxRetries ?? 3;
  const retryDelayMs = options.retryDelayMs ?? 500;
  const timeoutMs = options.timeoutMs ?? 60_000;
  const defaultPageSize = options.pageSize ?? 250;
  const limiter = new RateLimiter({
    concurrency: options.concurrency ?? 4,
    minRequestsRemaining: options.minRequestsRemaining ?? 1,
  });

  function buildInit(method: string, request: LooseRequestOptions): RequestInit {
    const headers: Record<string, string> = {
      'x-auth-token': options.accessToken,
      accept: 'application/json',
      ...(options.userAgent ? { 'user-agent': options.userAgent } : {}),
    };
    if (request.body === undefined) {
      return { method, headers: { ...headers, ...request.headers } };
    }
    if (isPassthroughBody(request.body)) {
      return { method, headers: { ...headers, ...request.headers }, body: request.body };
    }
    if (hasFile(request.body)) {
      return { method, headers: { ...headers, ...request.headers }, body: toFormData(request.body) };
    }
    return {
      method,
      headers: { ...headers, 'content-type': 'application/json', ...request.headers },
      body: JSON.stringify(request.body),
    };
  }

  async function fetchOnce(url: string, init: RequestInit, signal: AbortSignal | undefined): Promise<RawResponse> {
    const timeout = AbortSignal.timeout(timeoutMs);
    const response = await fetchImpl(url, { ...init, signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
    limiter.observe(response.headers);
    return { status: response.status, headers: response.headers, body: await parseBody(response) };
  }

  async function attempt(method: string, path: string, url: string, init: RequestInit, request: LooseRequestOptions, attemptNumber: number): Promise<RawResponse> {
    const retry = async (event: Omit<RetryEvent, 'method' | 'path' | 'attempt'>, wait: boolean): Promise<RawResponse> => {
      options.onRetry?.({ method, path, attempt: attemptNumber + 1, ...event });
      if (wait) {
        await sleep(event.delayMs, undefined, { signal: request.signal });
      }
      return attempt(method, path, url, init, request, attemptNumber + 1);
    };
    const canRetry = attemptNumber < maxRetries;
    const idempotent = IDEMPOTENT_METHODS.has(method);

    const outcome = await limiter
      .run(() => fetchOnce(url, init, request.signal), request.signal)
      .then((response) => ({ response }), (error: unknown) => ({ error }));

    if ('error' in outcome) {
      if (canRetry && idempotent && !isUserAbort(outcome.error, request.signal)) {
        return retry({ reason: 'network-error', delayMs: backoffMs(retryDelayMs, attemptNumber), error: outcome.error }, true);
      }
      throw outcome.error;
    }

    const { response } = outcome;
    if (response.status === 429 && canRetry) {
      const delayMs = Number(response.headers.get('x-rate-limit-time-reset-ms')) || DEFAULT_RATE_LIMIT_WAIT_MS;
      limiter.pause(delayMs);
      return retry({ reason: 'rate-limited', delayMs, status: 429 }, false);
    }
    if (RETRYABLE_STATUSES.has(response.status) && canRetry && idempotent) {
      return retry({ reason: 'server-error', delayMs: backoffMs(retryDelayMs, attemptNumber), status: response.status }, true);
    }
    if (response.status >= 400) {
      throw new BigCommerceError({ status: response.status, method, path, body: response.body, headers: response.headers });
    }
    return response;
  }

  async function send(method: Method, path: string, request: LooseRequestOptions = {}): Promise<RawResponse> {
    const upper = method.toUpperCase();
    const resolvedPath = interpolatePath(path, request.path);
    const url = `${baseUrl}${resolvedPath}${serializeQuery(request.query)}`;
    return attempt(upper, resolvedPath, url, buildInit(upper, request), request, 0);
  }

  async function* paginateV3(path: string, request: LooseRequestOptions, pageSize: number, pageConcurrency: number): AsyncGenerator<unknown> {
    const fetchPage = (query: Record<string, QueryValue>) =>
      send('get', path, { ...request, query: { ...request.query, limit: pageSize, ...query } }).then((response) => response.body);

    const first = await fetchPage({});
    yield* listFrom(path, first);

    let { cursor, totalPages } = pageMeta(first);
    while (cursor) {
      const page = await fetchPage({ after: cursor });
      yield* listFrom(path, page);
      cursor = pageMeta(page).cursor;
    }

    for (const pages of chunk(range(2, totalPages ?? 1), pageConcurrency)) {
      const bodies = await Promise.all(pages.map((page) => fetchPage({ page })));
      yield* bodies.flatMap((body) => listFrom(path, body));
    }
  }

  async function* paginateV2(path: string, request: LooseRequestOptions, pageSize: number, pageConcurrency: number): AsyncGenerator<unknown> {
    for (let firstPage = 1; ; firstPage += pageConcurrency) {
      const pages = range(firstPage, firstPage + pageConcurrency - 1);
      const lists = await Promise.all(
        pages.map((page) =>
          send('get', path, { ...request, query: { ...request.query, page, limit: pageSize } }).then((response) =>
            listFrom(path, response.body),
          ),
        ),
      );
      const lastIndex = lists.findIndex((list) => list.length < pageSize);
      yield* (lastIndex === -1 ? lists : lists.slice(0, lastIndex + 1)).flat();
      if (lastIndex !== -1) {
        return;
      }
    }
  }

  function paginate(path: string, request: LooseRequestOptions & { pageSize?: number; pageConcurrency?: number } = {}): AsyncGenerator<unknown> {
    const { pageSize = defaultPageSize, pageConcurrency = 1, ...rest } = request;
    if (!Number.isInteger(pageConcurrency) || pageConcurrency < 1) {
      throw new RangeError('pageConcurrency must be a positive integer');
    }
    return path.startsWith('/v2/')
      ? paginateV2(path, rest, pageSize, pageConcurrency)
      : paginateV3(path, rest, pageSize, pageConcurrency);
  }

  const call = (method: Method) => (path: string, request?: LooseRequestOptions) =>
    send(method, path, request).then((response) => response.body);

  const client = {
    get: call('get'),
    post: call('post'),
    put: call('put'),
    delete: call('delete'),
    paginate,
    all: (path: string, request?: LooseRequestOptions) => Array.fromAsync(paginate(path, request)),
    request: (method: Method, path: string, request?: LooseRequestOptions) => call(method)(path, request),
    get rateLimit() {
      return limiter.status;
    },
  };

  return client as unknown as BigCommerceClient;
}
