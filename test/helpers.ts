export interface RecordedCall {
  url: URL;
  method: string;
  headers: Headers;
  body: unknown;
  startedAt: number;
}

type Handler = (call: RecordedCall, index: number) => Response | Promise<Response>;

export function json(body: unknown, init: { status?: number; headers?: Record<string, string> } = {}): Response {
  return new Response(JSON.stringify(body), {
    status: init.status ?? 200,
    headers: { 'content-type': 'application/json', ...init.headers },
  });
}

export function rateLimitHeaders(requestsLeft: number, resetMs: number): Record<string, string> {
  return {
    'x-rate-limit-requests-left': String(requestsLeft),
    'x-rate-limit-requests-quota': '150',
    'x-rate-limit-time-window-ms': '30000',
    'x-rate-limit-time-reset-ms': String(resetMs),
  };
}

/** A fetch stand-in that records each call and answers with `handler`. */
export function mockFetch(handler: Handler): { fetch: typeof fetch; calls: RecordedCall[] } {
  const calls: RecordedCall[] = [];
  const fetchImpl = async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const rawBody = init?.body;
    const call: RecordedCall = {
      url: new URL(String(input)),
      method: init?.method ?? 'GET',
      headers: new Headers(init?.headers),
      body: typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody,
      startedAt: Date.now(),
    };
    calls.push(call);
    return handler(call, calls.length - 1);
  };
  return { fetch: fetchImpl as typeof fetch, calls };
}
