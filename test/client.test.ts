import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { describe, it } from 'node:test';
import { BigCommerceError, createClient, type ClientOptions, type RetryEvent } from '../src/index.ts';
import { json, mockFetch, rateLimitHeaders } from './helpers.ts';

function clientWith(handler: Parameters<typeof mockFetch>[0], options: Partial<ClientOptions> = {}) {
  const mock = mockFetch(handler);
  const client = createClient({ storeHash: 'abc123', accessToken: 'secret-token', retryDelayMs: 5, fetch: mock.fetch, ...options });
  return { client, calls: mock.calls };
}

describe('runtime', () => {
  it('explains that Node 22 is required when its APIs are missing', (t) => {
    const fromAsync = Array.fromAsync;
    t.after(() => {
      Array.fromAsync = fromAsync;
    });
    Reflect.deleteProperty(Array, 'fromAsync');

    assert.throws(() => createClient({ storeHash: 'abc', accessToken: 'token' }), {
      message: `@obundle/bc-api-client needs Node 22 or later, but this is Node ${process.version}. Upgrade Node to use it.`,
    });
  });
});

describe('requests', () => {
  it('builds the store URL, interpolates path params, and serializes arrays as CSV', async () => {
    const { client, calls } = clientWith(() => json({ data: { id: 7 } }));

    await client.get('/v3/catalog/products/{product_id}', {
      path: { product_id: 7 },
      query: { include_fields: ['name', 'price'] },
    });

    const call = calls[0]!;
    assert.equal(call.url.origin + call.url.pathname, 'https://api.bigcommerce.com/stores/abc123/v3/catalog/products/7');
    assert.equal(call.url.search, '?include_fields=name,price');
    assert.equal(call.headers.get('x-auth-token'), 'secret-token');
    assert.equal(call.headers.get('accept'), 'application/json');
  });

  it('keeps colons in filter keys and skips undefined query values', async () => {
    const { client, calls } = clientWith(() => json({ data: [] }));

    await client.get('/v3/catalog/products', { query: { 'id:in': [1, 2, 3], keyword: undefined } });

    assert.equal(calls[0]?.url.search, '?id:in=1,2,3');
  });

  it('sends JSON bodies and returns the parsed response', async () => {
    const { client, calls } = clientWith(() => json({ data: { id: 1, name: 'Widget' } }));

    const result = await client.post('/v3/catalog/products', {
      body: { name: 'Widget', type: 'physical', weight: 1, price: 9.99 },
    });

    assert.equal(calls[0]?.method, 'POST');
    assert.equal(calls[0]?.headers.get('content-type'), 'application/json');
    assert.deepEqual(calls[0]?.body, { name: 'Widget', type: 'physical', weight: 1, price: 9.99 });
    assert.deepEqual(result, { data: { id: 1, name: 'Widget' } });
  });

  it('returns undefined for 204 responses', async () => {
    const { client } = clientWith(() => new Response(null, { status: 204 }));

    assert.equal(await client.delete('/v3/catalog/products/{product_id}', { path: { product_id: 1 } }), undefined);
  });

  it('throws when a path parameter is missing', async () => {
    const { client } = clientWith(() => json({}));

    await assert.rejects(client.request('get', '/v3/catalog/products/{product_id}'), {
      name: 'TypeError',
      message: 'Missing path parameter "product_id" for /v3/catalog/products/{product_id}',
    });
  });

  it('throws BigCommerceError with the parsed body on 4xx', async () => {
    const errorBody = { status: 422, title: 'JSON data is missing or invalid', errors: { name: 'required' } };
    const { client } = clientWith(() => json(errorBody, { status: 422 }));

    const error = await client.post('/v3/catalog/products', { body: { name: '', type: 'physical', weight: 1, price: 1 } }).catch((e) => e);

    assert.ok(error instanceof BigCommerceError);
    assert.equal(error.status, 422);
    assert.equal(error.method, 'POST');
    assert.equal(error.path, '/v3/catalog/products');
    assert.deepEqual(error.body, errorBody);
    assert.equal(error.message, 'POST /v3/catalog/products failed with 422: JSON data is missing or invalid');
  });

  it('summarizes V2 error arrays in the message', async () => {
    const { client } = clientWith(() => json([{ status: 400, message: 'The field status_id is invalid.' }], { status: 400 }));

    await assert.rejects(client.get('/v2/orders'), { message: 'GET /v2/orders failed with 400: The field status_id is invalid.' });
  });
});

describe('files', () => {
  it('sends object bodies containing a Blob as multipart form data', async () => {
    const { client, calls } = clientWith(() => json({ data: { image_url: 'https://cdn.example.com/brand.png' } }));
    const image = new Blob([new Uint8Array([137, 80, 78, 71])], { type: 'image/png' });

    await client.post('/v3/catalog/brands/{brand_id}/image', { path: { brand_id: 5 }, body: { image_file: image } });

    const form = calls[0]?.body;
    assert.ok(form instanceof FormData);
    const sent = form.get('image_file');
    assert.ok(sent instanceof File);
    assert.equal(sent.name, 'image_file.png');
    assert.equal(sent.size, 4);
    assert.equal(calls[0]?.headers.get('content-type'), null, 'fetch sets the multipart boundary itself');
  });

  it('keeps File names and stringifies other fields', async () => {
    const { client, calls } = clientWith(() => json({ data: {} }));
    const file = new File(['a,b'], 'redirects.csv', { type: 'text/csv' });

    await client.request('post', '/v3/storefront/redirects/imex/import', { body: { import_file: file, site_id: 1 } });

    const form = calls[0]?.body as FormData;
    assert.equal((form.get('import_file') as File).name, 'redirects.csv');
    assert.equal(form.get('site_id'), '1');
  });

  it('passes FormData through unchanged', async () => {
    const { client, calls } = clientWith(() => json({ data: {} }));
    const form = new FormData();
    form.append('file', new Blob(['zip']), 'theme.zip');

    await client.post('/v3/themes', { body: form });

    assert.equal(calls[0]?.body, form);
  });

  it('returns binary responses as a Blob', async () => {
    const { client } = clientWith(
      () => new Response(new Uint8Array([1, 2, 3]), { headers: { 'content-type': 'application/octet-stream' } }),
    );

    const download = await client.request('get', '/v3/files/{id}', { path: { id: 1 } });

    assert.ok(download instanceof Blob);
    assert.deepEqual(new Uint8Array(await download.arrayBuffer()), new Uint8Array([1, 2, 3]));
  });
});

describe('rate limiting and retries', () => {
  it('waits out a 429 using X-Rate-Limit-Time-Reset-Ms, then retries', async () => {
    const events: RetryEvent[] = [];
    const { client, calls } = clientWith(
      (_, index) => (index === 0 ? json({}, { status: 429, headers: rateLimitHeaders(0, 60) }) : json({ data: [] })),
      { onRetry: (event) => events.push(event) },
    );

    await client.get('/v3/catalog/products');

    assert.equal(calls.length, 2);
    assert.ok(calls[1]!.startedAt - calls[0]!.startedAt >= 55, 'second attempt should wait for the window to reset');
    assert.deepEqual(events.map((e) => [e.reason, e.status, e.delayMs]), [['rate-limited', 429, 60]]);
  });

  it('pauses before hitting the limit when requests left reaches the threshold', async () => {
    const { client, calls } = clientWith((_, index) =>
      json({ data: [] }, { headers: rateLimitHeaders(index === 0 ? 1 : 100, 60) }),
    );

    await client.get('/v3/catalog/products');
    await client.get('/v3/catalog/products');

    assert.ok(calls[1]!.startedAt - calls[0]!.startedAt >= 55);
  });

  it('exposes the latest rate-limit status', async () => {
    const { client } = clientWith(() => json({ data: [] }, { headers: rateLimitHeaders(42, 1000) }));

    await client.get('/v3/catalog/products');

    assert.equal(client.rateLimit?.requestsLeft, 42);
    assert.equal(client.rateLimit?.requestsQuota, 150);
  });

  it('retries GET on 5xx with backoff', async () => {
    const { client, calls } = clientWith((_, index) => (index < 2 ? json({}, { status: 503 }) : json({ data: [] })));

    await client.get('/v3/catalog/products');

    assert.equal(calls.length, 3);
  });

  it('does not retry POST on 5xx, since the write may have happened', async () => {
    const { client, calls } = clientWith(() => json({ title: 'Internal error' }, { status: 500 }));

    await assert.rejects(client.post('/v3/catalog/products', { body: { name: 'A', type: 'physical', weight: 1, price: 1 } }), BigCommerceError);
    assert.equal(calls.length, 1);
  });

  it('retries network errors on idempotent methods', async () => {
    const { client, calls } = clientWith((_, index) => {
      if (index === 0) {
        throw new TypeError('fetch failed');
      }
      return json({ data: [] });
    });

    await client.get('/v3/catalog/products');

    assert.equal(calls.length, 2);
  });

  it('gives up after maxRetries', async () => {
    const { client, calls } = clientWith(() => json({}, { status: 502 }), { maxRetries: 2 });

    await assert.rejects(client.get('/v3/catalog/products'), { status: 502 });
    assert.equal(calls.length, 3);
  });

  it('caps requests in flight at the configured concurrency', async () => {
    let inFlight = 0;
    let peak = 0;
    const { client } = clientWith(
      async () => {
        inFlight += 1;
        peak = Math.max(peak, inFlight);
        await sleep(10);
        inFlight -= 1;
        return json({ data: [] });
      },
      { concurrency: 2 },
    );

    await Promise.all(Array.from({ length: 6 }, () => client.get('/v3/catalog/products')));

    assert.equal(peak, 2);
  });

  it('stops waiting when the caller aborts', async () => {
    const controller = new AbortController();
    const { client } = clientWith(() => json({}, { status: 429, headers: rateLimitHeaders(0, 10_000) }));

    const pending = client.get('/v3/catalog/products', { signal: controller.signal });
    setTimeout(() => controller.abort(), 20);

    await assert.rejects(pending, { name: 'AbortError' });
  });

  it('drops an aborted request from the queue without waiting for a free slot', async () => {
    const { promise: firstResponse, resolve: finishFirst } = Promise.withResolvers<Response>();
    const { client, calls } = clientWith((_, index) => (index === 0 ? firstResponse : json({ data: [] })), {
      concurrency: 1,
    });
    const controller = new AbortController();

    const first = client.get('/v3/catalog/products');
    const queued = client.get('/v3/catalog/products', { signal: controller.signal });
    await sleep(10);
    controller.abort();

    await assert.rejects(queued, { name: 'AbortError' });
    assert.equal(calls.length, 1, 'the aborted request never reaches fetch');

    finishFirst(json({ data: [] }));
    await first;
    await client.get('/v3/catalog/products');
    assert.equal(calls.length, 2, 'the slot is released for later requests');
  });

  it('rejects an already-aborted signal before queueing', async () => {
    const { client, calls } = clientWith(() => json({ data: [] }));

    await assert.rejects(client.get('/v3/catalog/products', { signal: AbortSignal.abort() }), { name: 'AbortError' });
    assert.equal(calls.length, 0);
  });
});

describe('pagination', () => {
  const product = (id: number) => ({ id, name: `Product ${id}` });

  it('walks V3 page-numbered results in order', async () => {
    const { client, calls } = clientWith((call) => {
      const page = Number(call.url.searchParams.get('page') ?? 1);
      return json({ data: [product(page * 10), product(page * 10 + 1)], meta: { pagination: { total_pages: 3, current_page: page } } });
    });

    const ids = (await client.all('/v3/catalog/products', { pageSize: 2, pageConcurrency: 2 })).map((p) => p.id);

    assert.deepEqual(ids, [10, 11, 20, 21, 30, 31]);
    assert.equal(calls.length, 3);
    assert.equal(calls[0]?.url.searchParams.get('page'), null, 'first request omits page so cursor endpoints accept it');
    assert.equal(calls[0]?.url.searchParams.get('limit'), '2');
  });

  it('follows V3 cursors', async () => {
    const { client, calls } = clientWith((call) => {
      const after = call.url.searchParams.get('after');
      const last = after === 'c2';
      return json({
        data: [product(after ? Number(after.slice(1)) + 1 : 1)],
        meta: { cursor_pagination: { count: 1, per_page: 1, end_cursor: last ? 'c3' : `c${after ? 2 : 1}`, links: last ? {} : { next: '?after=x' } } },
      });
    });

    const ids = (await client.all('/v3/promotions', { pageSize: 1 })).map((p) => p.id);

    assert.deepEqual(ids, [1, 2, 3]);
    assert.deepEqual(calls.map((c) => c.url.searchParams.get('after')), [null, 'c1', 'c2']);
    assert.ok(calls.every((c) => !c.url.searchParams.has('page')));
  });

  it('walks V2 pages until a short page', async () => {
    const { client, calls } = clientWith((call) => {
      const page = Number(call.url.searchParams.get('page'));
      return json(page < 3 ? [{ id: page * 2 - 1 }, { id: page * 2 }] : [{ id: 5 }]);
    });

    const ids = (await client.all('/v2/orders', { pageSize: 2 })).map((order) => order.id);

    assert.deepEqual(ids, [1, 2, 3, 4, 5]);
    assert.equal(calls.length, 3);
  });

  it('treats a V2 204 as the end of the list, including with parallel pages', async () => {
    const { client } = clientWith((call) =>
      Number(call.url.searchParams.get('page')) === 1 ? json([{ id: 1 }, { id: 2 }]) : new Response(null, { status: 204 }),
    );

    const ids = (await client.all('/v2/orders', { pageSize: 2, pageConcurrency: 3 })).map((order) => order.id);

    assert.deepEqual(ids, [1, 2]);
  });

  it('passes the caller query through on every page', async () => {
    const { client, calls } = clientWith(() => json([]));

    await client.all('/v2/orders', { query: { status_id: 11 } });

    assert.equal(calls[0]?.url.searchParams.get('status_id'), '11');
  });
});
