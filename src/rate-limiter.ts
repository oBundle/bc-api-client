import { setTimeout as sleep } from 'node:timers/promises';

/** The rate-limit window BigCommerce reported on the most recent response. */
export interface RateLimitStatus {
  requestsLeft: number;
  requestsQuota: number;
  windowMs: number;
  resetMs: number;
  observedAt: number;
}

function headerNumber(headers: Headers, name: string): number | undefined {
  const value = headers.get(name);
  const parsed = value === null ? Number.NaN : Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function readRateLimit(headers: Headers): RateLimitStatus | undefined {
  const requestsLeft = headerNumber(headers, 'x-rate-limit-requests-left');
  const resetMs = headerNumber(headers, 'x-rate-limit-time-reset-ms');
  if (requestsLeft === undefined || resetMs === undefined) {
    return undefined;
  }
  return {
    requestsLeft,
    resetMs,
    requestsQuota: headerNumber(headers, 'x-rate-limit-requests-quota') ?? Number.NaN,
    windowMs: headerNumber(headers, 'x-rate-limit-time-window-ms') ?? Number.NaN,
    observedAt: Date.now(),
  };
}

export interface RateLimiterOptions {
  concurrency: number;
  minRequestsRemaining: number;
}

/**
 * Caps in-flight requests and holds every request until the current window resets once the
 * remaining quota reaches `minRequestsRemaining`, so a client backs off before BigCommerce returns 429.
 */
export class RateLimiter {
  readonly #concurrency: number;
  readonly #minRequestsRemaining: number;
  readonly #waiting: Array<() => void> = [];
  #active = 0;
  #resumeAt = 0;
  #status: RateLimitStatus | undefined;

  constructor(options: RateLimiterOptions) {
    if (!Number.isInteger(options.concurrency) || options.concurrency < 1) {
      throw new RangeError('concurrency must be a positive integer');
    }
    this.#concurrency = options.concurrency;
    this.#minRequestsRemaining = options.minRequestsRemaining;
  }

  get status(): RateLimitStatus | undefined {
    return this.#status;
  }

  async run<T>(task: () => Promise<T>, signal?: AbortSignal): Promise<T> {
    await this.#acquire(signal);
    try {
      await this.#waitForWindow(signal);
      return await task();
    } finally {
      this.#release();
    }
  }

  observe(headers: Headers): void {
    const status = readRateLimit(headers);
    if (!status) {
      return;
    }
    this.#status = status;
    if (status.requestsLeft <= this.#minRequestsRemaining) {
      this.pause(status.resetMs);
    }
  }

  pause(ms: number): void {
    this.#resumeAt = Math.max(this.#resumeAt, Date.now() + ms);
  }

  async #acquire(signal?: AbortSignal): Promise<void> {
    signal?.throwIfAborted();
    if (this.#active < this.#concurrency) {
      this.#active += 1;
      return;
    }
    await new Promise<void>((resolve, reject) => {
      const onAbort = () => {
        const index = this.#waiting.indexOf(grant);
        if (index !== -1) {
          this.#waiting.splice(index, 1);
        }
        reject(signal?.reason);
      };
      const grant = () => {
        signal?.removeEventListener('abort', onAbort);
        resolve();
      };
      this.#waiting.push(grant);
      signal?.addEventListener('abort', onAbort, { once: true });
    });
  }

  #release(): void {
    const next = this.#waiting.shift();
    if (next) {
      next();
    } else {
      this.#active -= 1;
    }
  }

  async #waitForWindow(signal?: AbortSignal): Promise<void> {
    const delay = this.#resumeAt - Date.now();
    if (delay > 0) {
      await sleep(delay, undefined, { signal });
      await this.#waitForWindow(signal);
    }
  }
}
