# @obundle/bc-api-client

A typed Node client for the BigCommerce REST Management API (V2 and V3), with
the parts every integration ends up rewriting: rate-limit handling, retries,
pagination, and the OAuth flow for apps.

- **Typed from BigCommerce's OpenAPI specs.** Paths, path params, query params,
  request bodies, and responses are all checked. Types are regenerated nightly
  from the specs published at [docs.bigcommerce.com](https://docs.bigcommerce.com/developer/api-reference/openapi-specifications)
  and corrected where the live API differs.
- **Rate-limit aware.** Reads BigCommerce's `X-Rate-Limit-*` headers, pauses
  before the quota runs out, waits out `429`s, and caps requests in flight.
- **Retries that are safe.** `429`s are always retried; `5xx` and network
  errors are retried only for `GET`, `PUT`, and `DELETE`.
- **Pagination for every list endpoint.** V3 page numbers, V3 cursors, and V2
  pages all sit behind one async iterator.
- **App OAuth.** Exchanges the install code for a token and verifies the
  `signed_payload_jwt` sent to the load, uninstall, and remove-user callbacks.
- **No runtime dependencies.** Uses Node's built-in `fetch` and `crypto`.

## Install

```bash
npm install @obundle/bc-api-client
```

Requires Node 22 or later. See [Node support](docs/node-support.md) for
CommonJS and TypeScript notes.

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
  Parameters the spec types as strings also accept numbers, since some numeric
  IDs, like `pageId`, are documented as strings.
- `query` accepts only the parameters the spec documents. Arrays are sent as
  comma-separated values (`id:in=1,2,3`), which is what BigCommerce expects.
- `body` is typed from the spec and sent as JSON, unless it contains a file
  (see below). `FormData`, `Blob`, and strings are sent as-is.
- Each call resolves to the parsed body of the success response, typed per
  endpoint. `204` responses resolve to `undefined`, text responses to a string,
  and binary responses to a `Blob`.

### Files

Upload endpoints type their file fields as `Blob`. Pass a `File` or `Blob` in
the body and the client sends it as `multipart/form-data`; other fields in the
same body are sent as form fields.

```ts
import { openAsBlob } from 'node:fs';

await bc.post('/v3/catalog/brands/{brand_id}/image', {
  path: { brand_id: 12 },
  body: { image_file: new File([await openAsBlob('logo.png')], 'logo.png', { type: 'image/png' }) },
});

await bc.post('/v3/storefront/redirects/imex/import', {
  body: { import_file: new File([csv], 'redirects.csv', { type: 'text/csv' }) },
});
```

A `File` keeps its name. A plain `Blob` is named after the field and its type,
such as `image_file.png`, since BigCommerce uses the extension to detect the
file type.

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

## Types and versions

The types are generated from BigCommerce's published OpenAPI specs and
regenerated nightly. Where the published specs disagree with the live API,
such as fields that can be `null`, IDs that arrive as numbers, or enum values
the specs leave out, the types follow the live API. If a type doesn't match
what the API returns, open an issue with the endpoint and the response.

Versions follow [semantic versioning](https://semver.org). While the version
is below 1.0, a minor release (0.1 → 0.2) can break your code, and a patch
release (0.1.1 → 0.1.2) can't. That includes the types: when BigCommerce
changes a spec, regenerated types can reject code that compiled before. Pin
the version, and read the
[release notes](https://github.com/oBundle/bc-api-client/releases) before
upgrading.

## Contributing

Issues and pull requests are welcome. [docs/](docs/README.md) covers how the
client is built and released.

## License

MIT © oBundle. See [LICENSE](LICENSE).
