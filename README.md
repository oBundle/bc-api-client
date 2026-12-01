# @obundle/bc-api-client

A typed Node client for the BigCommerce REST Management API (V2 and V3), with
the parts every integration ends up rewriting: rate-limit handling, retries,
pagination, and the OAuth flow for apps.

- **Typed from BigCommerce's OpenAPI specs.** Paths, path params, query params,
  request bodies, and responses are all checked. Types are regenerated nightly
  from the specs published at [docs.bigcommerce.com](https://docs.bigcommerce.com/developer/api-reference/openapi-specifications).
- **Rate-limit aware.** Reads BigCommerce's `X-Rate-Limit-*` headers, pauses
  before the quota runs out, waits out `429`s, and caps requests in flight.
- **Retries that are safe.** `429`s are always retried; `5xx` and network
  errors are retried only for `GET`, `PUT`, and `DELETE`.
- **Pagination for every list endpoint.** V3 page numbers, V3 cursors, and V2
  pages all sit behind one async iterator.
- **App OAuth.** Exchanges the install code for a token and verifies the
  `signed_payload_jwt` sent to the load, uninstall, and remove-user callbacks.
- **No runtime dependencies.** Uses Node's built-in `fetch` and `crypto`.

Requires Node 22.18 or later. ESM only.

## Install

```bash
npm install @obundle/bc-api-client
```

## Quick start

```ts
import { createClient } from '@obundle/bc-api-client';

const bc = createClient({
  storeHash: process.env.BC_STORE_HASH!,
  accessToken: process.env.BC_ACCESS_TOKEN!,
});

const { data: product } = await bc.get('/v3/catalog/products/{product_id}', {
  path: { product_id: 123 },
  query: { include: ['variants', 'images'] },
});

await bc.put('/v3/catalog/products/{product_id}', {
  path: { product_id: 123 },
  body: { price: 19.99 },
});

for await (const order of bc.paginate('/v2/orders', { query: { status_id: 11 } })) {
  console.log(order.id, order.total_inc_tax);
}
```

## Requests

Paths are written exactly as they appear in the BigCommerce API reference,
relative to `/stores/{store_hash}`. The client fills in the store hash.

```ts
bc.get(path, { path, query, headers, signal });
bc.post(path, { path, query, body, headers, signal });
bc.put(path, { path, query, body, headers, signal });
bc.delete(path, { path, query, headers, signal });
```

- `path` is required when the URL has placeholders, and its values are typed.
- `query` accepts only the parameters the spec documents. Arrays are sent as
  comma-separated values (`id:in=1,2,3`), which is what BigCommerce expects.
- `body` is typed from the spec and sent as JSON. `FormData`, `Blob`, and
  strings are sent as-is, for example for image uploads.
- Each call resolves to the parsed body of the success response, typed per
  endpoint. `204` responses resolve to `undefined`.

Mistakes are compile errors:

```ts
bc.get('/v3/catalog/products/{product_id}');                         // missing path params
bc.get('/v3/catalog/products', { query: { colour: 'red' } });       // unknown query param
bc.post('/v3/catalog/products/{product_id}', { path: { product_id: 1 } }); // POST not supported here
```

### Endpoints missing from the specs

`request` sends any path without type checking:

```ts
const result = await bc.request<{ data: Widget[] }>('get', '/v3/some/new/endpoint/{id}', {
  path: { id: 1 },
});
```

### Using the types

Derive types from paths rather than from schema names, which are inconsistent
across specs and can change when BigCommerce regenerates them:

```ts
import type { ListItem, ResponseBody } from '@obundle/bc-api-client';

type Product = ListItem<ResponseBody<'/v3/catalog/products', 'get'>>;
type Order = ListItem<ResponseBody<'/v2/orders', 'get'>>;
```

Every spec's `components` are also exported under `Specs`, for example
`Specs.CatalogProducts.components['schemas']['product_Full']`.

## Pagination

`paginate` yields every item from a list endpoint; `all` collects them into an
array. Both accept the same options as `get`, plus:

| Option | Default | Purpose |
|---|---|---|
| `pageSize` | client `pageSize` (250) | Sent as `limit` |
| `pageConcurrency` | `1` | Pages fetched in parallel. Items are still yielded in order. |

```ts
const products = await bc.all('/v3/catalog/products', {
  query: { is_visible: true, include_fields: ['name', 'price'] },
  pageConcurrency: 3,
});
```

The client picks the strategy from the response:

- **V3 with `meta.pagination`**: requests pages 2 to `total_pages`.
- **V3 with `meta.cursor_pagination`** (promotions, customers, price lists,
  and others): follows `end_cursor` with `after`, one page at a time.
- **V2**: requests pages until one comes back short or empty (`204`).

Only list endpoints are accepted; `paginate('/v3/catalog/products/{product_id}')`
is a compile error.

## Rate limiting and retries

Each client tracks the rate-limit window for its store and token:

- After every response it reads `X-Rate-Limit-Requests-Left` and
  `X-Rate-Limit-Time-Reset-Ms`. When the requests left fall to
  `minRequestsRemaining`, every request from that client waits for the window
  to reset.
- A `429` pauses the whole client for `X-Rate-Limit-Time-Reset-Ms`, then
  retries.
- `500`, `502`, `503`, and `504` responses and network errors are retried with
  exponential backoff and jitter, but only for `GET`, `PUT`, and `DELETE`. A
  failed `POST` may already have created the resource, so it is not retried.
- No more than `concurrency` requests are in flight at once.
- Aborting the `signal` you pass cancels the request and any wait.

`bc.rateLimit` holds the most recent window, and `onRetry` reports each retry:

```ts
const bc = createClient({
  storeHash,
  accessToken,
  onRetry: (event) => console.warn(`${event.method} ${event.path}: ${event.reason}, retrying in ${event.delayMs}ms`),
});
```

Create one client per store and reuse it, so concurrent work shares the same
window.

## Client options

| Option | Default | Purpose |
|---|---|---|
| `storeHash` | required | Store identifier |
| `accessToken` | required | Sent as `X-Auth-Token` |
| `concurrency` | `4` | Maximum requests in flight |
| `minRequestsRemaining` | `1` | Pause until reset once this many requests remain |
| `maxRetries` | `3` | Retries per request |
| `retryDelayMs` | `500` | Base delay for exponential backoff |
| `timeoutMs` | `60000` | Per-attempt timeout |
| `pageSize` | `250` | Default `limit` for pagination |
| `userAgent` | none | Sent as `User-Agent` |
| `baseUrl` | `https://api.bigcommerce.com` | API origin |
| `fetch` | global `fetch` | Custom fetch implementation |
| `onRetry` | none | Called before each retry |

## Errors

Non-2xx responses throw `BigCommerceError`, which carries `status`, `method`,
`path`, `headers`, and the parsed `body`, so the field-level details BigCommerce
returns on `422` are available:

```ts
import { BigCommerceError } from '@obundle/bc-api-client';

try {
  await bc.post('/v3/catalog/products', { body });
} catch (error) {
  if (error instanceof BigCommerceError && error.status === 422) {
    console.error(error.body);
  }
  throw error;
}
```

## App OAuth

For apps installed from the BigCommerce App Marketplace or the Developer
Portal. `createAppAuth` handles the two pieces BigCommerce requires:

- `exchangeCode(query)` trades the temporary `code` sent to your Auth Callback
  URL for a permanent access token.
- `verifySignedPayload(jwt)` checks the HS256 signature, audience, issuer, and
  expiry of the `signed_payload_jwt` sent to the Load, Uninstall, and Remove
  User callbacks.

Both return a `storeHash` parsed from the response.

```ts
import express from 'express';
import { createAppAuth, createClient } from '@obundle/bc-api-client';

const auth = createAppAuth({
  clientId: process.env.BC_CLIENT_ID!,
  clientSecret: process.env.BC_CLIENT_SECRET!,
  redirectUri: 'https://app.example.com/auth',
});

const app = express();

app.get('/auth', async (req, res) => {
  const { access_token, storeHash, user } = await auth.exchangeCode(req.query);
  await saveStore(storeHash, access_token, user);
  res.redirect('/');
});

app.get('/load', async (req, res) => {
  const { storeHash, user } = auth.verifySignedPayload(String(req.query.signed_payload_jwt));
  const bc = createClient({ storeHash, accessToken: await tokenFor(storeHash) });
  res.send(await renderApp(bc, user));
});

app.get('/uninstall', async (req, res) => {
  const { storeHash } = auth.verifySignedPayload(String(req.query.signed_payload_jwt));
  await deleteStore(storeHash);
  res.sendStatus(204);
});
```

Both methods throw `BigCommerceAuthError` on failure.

## Generated types

`npm run generate` rebuilds `src/generated/` from
`https://docs.bigcommerce.com/openapi/{spec}.json`. A scheduled GitHub Action
runs it nightly, typechecks and tests the result, and opens a pull request
when anything changed. `src/generated/manifest.json` records the source URL
and SHA-256 of every spec.

The generator:

- Includes only specs served from `api.bigcommerce.com/stores/{store_hash}`.
  Storefront, B2B Edition, payment processing, and shipping or tax provider
  specs are on other hosts or are implemented by your app, so they are skipped.
- Removes the `/stores/{store_hash}` prefix and the `store_hash` parameter.
- Corrects fields the published specs mistype as strings titled `float`
  (prices, weights, dimensions, amounts). The archived specs and the API
  itself use numbers.
- Refuses to write output if the number of specs drops by more than 20%, so a
  partial outage of the docs site can't delete types. Pass `--force` to
  override.

## Development

```bash
nvm use
npm install
npm run typecheck   # includes compile-time checks in test/types.check.ts
npm test            # node:test, no build step
npm run build
npm run generate    # refresh src/generated from docs.bigcommerce.com
```

## License

MIT © oBundle. See [LICENSE](LICENSE).
