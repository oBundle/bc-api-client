// Loads the built package on the oldest supported Node and makes a paginated request against a fake fetch.
// CI runs it on Node 22.0.0; see the minimum-node job in .github/workflows/ci.yml.
import assert from 'node:assert/strict';
import { createClient } from '../../dist/index.js';

const pages = [[{ id: 1 }, { id: 2 }], [{ id: 3 }]];
const fetch = async (url) => {
  const page = Number(new URL(url).searchParams.get('page') ?? 1);
  const body = { data: pages[page - 1], meta: { pagination: { total_pages: pages.length, current_page: page } } };
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } });
};

const bc = createClient({ storeHash: 'abc', accessToken: 'token', fetch });
const products = await bc.all('/v3/catalog/products', { pageSize: 2 });
assert.deepEqual(products.map((product) => product.id), [1, 2, 3]);
console.log(`ESM import and pagination work on Node ${process.version}`);
