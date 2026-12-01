// Client behavior against a real store: requests, errors, pagination, and rate limiting.
import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { BigCommerceError, type BigCommerceClient } from '../../src/index.ts';
import { connect, RUN_ID, skipWithoutStore as skip, take } from './support/sandbox.ts';

const PRODUCT_COUNT = 3;

describe('BigCommerce API (e2e)', { skip }, () => {
  let bc: BigCommerceClient;
  let productIds: number[] = [];

  before(async () => {
    bc = connect();
    const created = await Promise.all(
      Array.from({ length: PRODUCT_COUNT }, (_, index) =>
        bc.post('/v3/catalog/products', {
          body: { name: `${RUN_ID} ${index + 1}`, type: 'physical', weight: 1, price: 1.23, is_visible: false },
        }),
      ),
    );
    productIds = created
      .map((response) => response.data?.id)
      .filter((id): id is number => typeof id === 'number')
      .sort((a, b) => a - b);
    assert.equal(productIds.length, PRODUCT_COUNT, 'every test product should be created with an id');
  });

  after(async () => {
    if (productIds.length > 0) {
      await bc.delete('/v3/catalog/products', { query: { 'id:in': productIds } });
    }
  });

  describe('requests', () => {
    it('reads store information and records the rate-limit window', async () => {
      const store = await bc.get('/v2/store');

      assert.equal(typeof store.domain, 'string');
      const status = bc.rateLimit;
      assert.ok(status, 'responses should carry X-Rate-Limit-* headers');
      assert.ok(Number.isFinite(status.requestsLeft) && Number.isFinite(status.requestsQuota));
      assert.ok(status.windowMs > 0 && status.resetMs >= 0);
    });

    it('returns prices as numbers and round-trips an update', async () => {
      const productId = productIds[0]!;

      const updated = await bc.put('/v3/catalog/products/{product_id}', {
        path: { product_id: productId },
        body: { price: 4.56 },
      });
      const fetched = await bc.get('/v3/catalog/products/{product_id}', {
        path: { product_id: productId },
        query: { include_fields: ['price', 'name'] },
      });

      assert.equal(updated.data?.price, 4.56);
      assert.equal(fetched.data?.price, 4.56);
      assert.equal(typeof fetched.data?.price, 'number');
    });

    it('throws BigCommerceError with field details on 422', async () => {
      const error = await bc.request('post', '/v3/catalog/products', { body: {} }).catch((caught: unknown) => caught);

      assert.ok(error instanceof BigCommerceError, `expected BigCommerceError, got ${error}`);
      assert.equal(error.status, 422);
      assert.equal(typeof (error.body as { title?: unknown }).title, 'string');
    });

    it('throws BigCommerceError on 404', async () => {
      await assert.rejects(
        bc.get('/v3/catalog/products/{product_id}', { path: { product_id: 2_147_483_647 } }),
        (error: unknown) => error instanceof BigCommerceError && error.status === 404,
      );
    });

    it('cancels an in-flight request when the signal aborts', async () => {
      const controller = new AbortController();
      const pending = bc.get('/v2/countries', { signal: controller.signal });
      controller.abort();

      await assert.rejects(pending, { name: 'AbortError' });
    });
  });

  describe('pagination', () => {
    it('walks V3 page-numbered results one item per page', async () => {
      const query = { 'id:in': productIds, sort: 'id', direction: 'asc' } as const;

      const sequential = await bc.all('/v3/catalog/products', { query, pageSize: 1 });
      const parallel = await bc.all('/v3/catalog/products', { query, pageSize: 1, pageConcurrency: 3 });

      assert.deepEqual(sequential.map((product) => product.id), productIds);
      assert.deepEqual(parallel.map((product) => product.id), productIds);
    });

    it('stops fetching when the caller breaks out early', async () => {
      const first = await take(
        bc.paginate('/v3/catalog/products', { query: { 'id:in': productIds, sort: 'id' }, pageSize: 1 }),
        1,
      );

      assert.deepEqual(first.map((product) => product.id), productIds.slice(0, 1));
    });

    it('walks every V2 page and matches the count endpoint', async () => {
      const { count } = await bc.get('/v2/countries/count');

      const countries = await bc.all('/v2/countries', { pageSize: 50, pageConcurrency: 2 });

      assert.equal(countries.length, count);
      assert.equal(new Set(countries.map((country) => country.id)).size, countries.length, 'no page is repeated');
    });

    it('follows V3 cursors', async (t) => {
      const expected = await bc.get('/v3/promotions', { query: { limit: 3 } });
      const expectedIds = (expected.data ?? []).map((promotion) => promotion.id);
      if (expectedIds.length < 2) {
        t.skip('needs at least two promotions in the store to cross a cursor page');
        return;
      }

      const viaCursor = await take(bc.paginate('/v3/promotions', { pageSize: 1 }), expectedIds.length);

      assert.deepEqual(viaCursor.map((promotion) => promotion.id), expectedIds);
    });
  });

  describe('rate limiting', () => {
    it('pauses before the quota runs out until the window resets', { timeout: 90_000 }, async (t) => {
      const probe = connect();
      await probe.get('/v2/time');
      const before = probe.rateLimit!;

      const threshold = before.requestsLeft - 1;
      const throttled = connect({ concurrency: 1, minRequestsRemaining: threshold });
      await throttled.get('/v2/time');
      const status = throttled.rateLimit!;
      if (status.requestsLeft > threshold) {
        t.skip('the rate-limit window reset mid-test; rerun to exercise the pause');
        return;
      }

      const startedAt = Date.now();
      await throttled.get('/v2/time');
      const waitedMs = Date.now() - startedAt;

      t.diagnostic(`waited ${waitedMs}ms for a ${status.resetMs}ms reset (quota ${status.requestsQuota} per ${status.windowMs}ms)`);
      assert.ok(waitedMs >= status.resetMs - 100, `expected to wait about ${status.resetMs}ms, waited ${waitedMs}ms`);
    });
  });
});
