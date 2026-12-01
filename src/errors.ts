function describe(body: unknown): string | undefined {
  if (Array.isArray(body)) {
    return body
      .map((entry) => (typeof entry?.message === 'string' ? entry.message : undefined))
      .filter((message): message is string => message !== undefined)
      .join('; ') || undefined;
  }
  if (body && typeof body === 'object' && 'title' in body && typeof body.title === 'string') {
    return body.title;
  }
  return typeof body === 'string' && body.length > 0 ? body.slice(0, 200) : undefined;
}

/** A non-2xx response from the BigCommerce API. `body` holds the parsed error, including field-level 422 details. */
export class BigCommerceError extends Error {
  override readonly name = 'BigCommerceError';
  readonly status: number;
  readonly method: string;
  readonly path: string;
  readonly body: unknown;
  readonly headers: Headers;

  constructor(details: { status: number; method: string; path: string; body: unknown; headers: Headers }) {
    const summary = describe(details.body);
    super(`${details.method} ${details.path} failed with ${details.status}${summary ? `: ${summary}` : ''}`);
    this.status = details.status;
    this.method = details.method;
    this.path = details.path;
    this.body = details.body;
    this.headers = details.headers;
  }
}

/** A failed OAuth token exchange or an invalid signed payload JWT. */
export class BigCommerceAuthError extends Error {
  override readonly name = 'BigCommerceAuthError';
}
