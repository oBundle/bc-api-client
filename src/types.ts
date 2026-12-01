import type { paths } from './generated/index.ts';

export type Paths = paths;

export type Method = 'get' | 'post' | 'put' | 'delete';

export type QueryValue = string | number | boolean | Date | null | undefined | ReadonlyArray<string | number | boolean>;

export type Operation<P extends keyof Paths, M extends Method> = Paths[P] extends { [K in M]?: infer O }
  ? NonNullable<O>
  : never;

/** Paths that support the given HTTP method. */
export type PathsWithMethod<M extends Method> = {
  [P in keyof Paths]: [Operation<P, M>] extends [never] ? never : P;
}[keyof Paths];

type Parameters<O> = O extends { parameters: infer X } ? X : never;

// Specs type some numeric IDs, like pageId, as strings; any value is interpolated into the URL as text.
type PathParams<O> = Parameters<O> extends { path: infer X }
  ? { [K in keyof X]: X[K] extends string ? X[K] | number : X[K] }
  : never;

type QueryParams<O> = Parameters<O> extends { query?: infer X } ? NonNullable<X> : never;

type Content<C> = C extends { 'application/json': infer J } ? J : C[keyof C];

type MultipartContent<C> = C extends { 'multipart/form-data': infer M } ? M | FormData : never;

type RequestContent<C> = C extends { 'application/json': infer J }
  ? J | MultipartContent<C>
  : [MultipartContent<C>] extends [never]
    ? C[keyof C]
    : MultipartContent<C>;

type RequestBody<O> = O extends { requestBody?: infer B }
  ? NonNullable<B> extends { content: infer C }
    ? RequestContent<C>
    : never
  : never;

type BodyPart<O> = [RequestBody<O>] extends [never]
  ? { body?: never }
  : O extends { requestBody: unknown }
    ? { body: RequestBody<O> }
    : { body?: RequestBody<O> };

type PathPart<O> = [PathParams<O>] extends [never] ? { path?: never } : { path: PathParams<O> };

type QueryPart<O> = [QueryParams<O>] extends [never] ? { query?: never } : { query?: QueryParams<O> };

export interface CommonRequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

/** Options for a typed request: `path` params, `query`, and `body`, as declared by the spec. */
export type RequestOptions<P extends keyof Paths, M extends Method> = PathPart<Operation<P, M>> &
  QueryPart<Operation<P, M>> &
  BodyPart<Operation<P, M>> &
  CommonRequestOptions;

/** Makes the options argument optional when the operation has no required fields. */
export type OptionsArgs<T> = {} extends T ? [options?: T] : [options: T];

type SuccessStatus = 200 | 201 | 202 | 203 | 204 | 205 | 206 | 207 | '2XX';

type Responses<O> = O extends { responses: infer R } ? R : never;

type ResponseContent<R> = R extends { content: infer C } ? Content<C> : undefined;

type SuccessBody<R> = {
  [S in keyof R]: S extends SuccessStatus ? ResponseContent<R[S]> : never;
}[keyof R];

/** The parsed body of a successful response. */
export type ResponseBody<P extends keyof Paths, M extends Method> = [SuccessBody<Responses<Operation<P, M>>>] extends [never]
  ? unknown
  : SuccessBody<Responses<Operation<P, M>>>;

/** The element type of a list response: `data[]` for V3, the top-level array for V2. */
export type ListItem<B> = B extends { data?: (infer I)[] } ? I : B extends (infer I)[] ? I : never;

/** GET paths whose response is a list, which `paginate` and `all` accept. */
export type ListPaths = {
  [P in PathsWithMethod<'get'>]: [ListItem<ResponseBody<P, 'get'>>] extends [never] ? never : P;
}[PathsWithMethod<'get'>];

export interface PaginateOptions {
  /** Items per page, sent as `limit`. Defaults to the client's `pageSize`. */
  pageSize?: number;
  /** Pages fetched in parallel for page-numbered endpoints. Cursor-paginated endpoints are always sequential. */
  pageConcurrency?: number;
}

export type PaginateRequestOptions<P extends ListPaths> = RequestOptions<P, 'get'> & PaginateOptions;

/** Options for `request`, the untyped escape hatch for endpoints missing from the specs. */
export interface LooseRequestOptions extends CommonRequestOptions {
  path?: Record<string, string | number>;
  query?: Record<string, QueryValue>;
  body?: unknown;
}
