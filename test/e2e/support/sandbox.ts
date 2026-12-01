import { setTimeout as sleep } from 'node:timers/promises';
import { crc32, deflateSync } from 'node:zlib';
import { BigCommerceError, createClient, type BigCommerceClient, type ClientOptions } from '../../../src/index.ts';

export const storeHash = process.env.BC_STORE_HASH ?? '';
const accessToken = process.env.BC_ACCESS_TOKEN ?? '';

/** Passed as `skip` to each e2e suite, so the suites skip cleanly without credentials. */
export const skipWithoutStore = storeHash && accessToken ? false : 'set BC_STORE_HASH and BC_ACCESS_TOKEN to run against a real store';

/** Prefix for every resource the suites create, so leftovers are easy to find. */
export const RUN_ID = `bc-api-client-e2e-${Date.now()}`;

export function connect(options: Partial<ClientOptions> = {}): BigCommerceClient {
  return createClient({ storeHash, accessToken, userAgent: 'bc-api-client-e2e', ...options });
}

/**
 * Tracks resources a suite creates and deletes them in reverse order. A resource that is already
 * gone (404) is fine, since tests also delete things themselves; anything else is reported.
 */
export class Cleanup {
  readonly #steps: { label: string; run: () => Promise<unknown> }[] = [];

  add(label: string, run: () => Promise<unknown>): void {
    this.#steps.push({ label, run });
  }

  async run(): Promise<void> {
    const steps = this.#steps.splice(0).reverse();
    const failures = await steps.reduce<Promise<string[]>>(async (previous, step) => {
      const failed = await previous;
      const error = await step.run().then(() => undefined, (caught: unknown) => caught);
      const alreadyGone = error instanceof BigCommerceError && error.status === 404;
      return error === undefined || alreadyGone ? failed : [...failed, `${step.label}: ${String(error)}`];
    }, Promise.resolve([]));
    if (failures.length > 0) {
      throw new Error(`Cleanup left resources behind in the store:\n  ${failures.join('\n  ')}`);
    }
  }
}

/** Polls `check` until it returns a value, for async jobs like imports and theme uploads. */
export async function waitFor<T>(label: string, check: () => Promise<T | undefined>, timeoutMs = 120_000): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  const poll = async (): Promise<T> => {
    const value = await check();
    if (value !== undefined) {
      return value;
    }
    if (Date.now() > deadline) {
      throw new Error(`Timed out after ${timeoutMs}ms waiting for ${label}`);
    }
    await sleep(1_000);
    return poll();
  };
  return poll();
}

export async function take<T>(items: AsyncIterable<T>, count: number): Promise<T[]> {
  const taken: T[] = [];
  for await (const item of items) {
    taken.push(item);
    if (taken.length >= count) {
      break;
    }
  }
  return taken;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

/** A solid-color square PNG, for image upload endpoints. Favicons are rejected below 16x16. */
export function pngFile(name = 'e2e.png', size = 32): File {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 2, 0, 0, 0], 8);
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(size * 3, 0x3c)]);
  const pixels = deflateSync(Buffer.concat(Array.from({ length: size }, () => row)));
  const bytes = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', header),
    pngChunk('IDAT', pixels),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  return new File([bytes], name, { type: 'image/png' });
}
