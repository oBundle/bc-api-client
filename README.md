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

Requires Node 22 or later; see [Node version](#node-version).

## Install

The package is published to GitHub Packages, so only members of the oBundle
GitHub organization can install it. Tell npm where `@obundle` packages live by
adding an `.npmrc` next to your project's `package.json`:

```ini
@obundle:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Commit the `.npmrc`; the token itself comes from the environment. Locally, set
`GITHUB_TOKEN` to a [personal access token (classic)](https://github.com/settings/tokens)
with the `read:packages` scope. If you use the GitHub CLI,
`export GITHUB_TOKEN=$(gh auth token)` works once you have run
`gh auth refresh --scopes read:packages`. Then install a version:

```bash
npm install @obundle/bc-api-client@0.1.0
```

In GitHub Actions, the workflow's own token can read the package. First give
the repository access in the package settings (Package settings > Manage
Actions access > Add repository), then:

```yaml
permissions:
  contents: read
  packages: read

steps:
  - uses: actions/setup-node@v7
    with:
      node-version: 22
  - run: npm ci
    env:
      GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### Node version

The client needs Node 22 or later. It relies on APIs that older versions lack
or that are still experimental there: the built-in `fetch`, `FormData`, `Blob`,
and `File`; `AbortSignal.any` and `AbortSignal.timeout`; and `Array.fromAsync`,
which first shipped in Node 22. Node 22 is an LTS release, supported until
April 2027.

- **ES modules** (`import`) work on any Node 22 release.
- **CommonJS** (`require`) works from Node 22.12, the first release that can
  `require()` an ES module without a flag. On earlier 22.x releases, use
  `await import('@obundle/bc-api-client')` instead.
- **TypeScript** projects need `"module"` and `"moduleResolution"` set to
  `"nodenext"` (or `"bundler"`), so the compiler reads the package's `exports`,
  plus `@types/node` 22 or later for the `fetch` and `Blob` types.
- **Older Node versions** don't work. `npm install` warns about the `engines`
  field, and the client fails at runtime when it reaches a missing API.

CI checks the built package on Node 22.0.0 and 22.12.0, and runs the full
test suite on the current Node 22 and 24 releases.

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
- Types binary fields as `Blob` and free-form objects as
  `Record<string, unknown>`.
- Keeps one definition of each path. The redirects and scripts endpoints are
  published in two specs each; the first by name is kept.
- Corrects the published specs where the live API differs, using the patches
  in `scripts/spec-patches.ts`: fields that can be `null`, IDs and amounts
  that arrive as numbers, missing enum values, over-strict required fields,
  the product image upload, and an operation the specs leave out. Each patch
  states its reason, and the generator warns when one is no longer needed.
- Treats `oneOf` as `anyOf`. Many BigCommerce schemas have overlapping
  branches, so valid responses match more than one; the TypeScript union is
  the same either way.
- Keeps fields with a documented default optional, since a default is what the
  API assumes when a request leaves the field out.
- Refuses to write output if the number of specs drops by more than 20%, so a
  partial outage of the docs site can't delete types. Pass `--force` to
  override.

## Development

Working on this repository needs Node 22.18 or later, a higher floor than the
package itself. The tests and scripts are TypeScript that Node runs directly,
and 22.18 is the first Node 22 release that strips types without a flag. The
`.nvmrc` selects the latest Node 22.

```bash
nvm use
npm install
npm run typecheck   # includes compile-time checks in test/types.check.ts
npm test            # node:test, no build step
npm run build
npm run generate    # refresh src/generated from docs.bigcommerce.com
npm run test:e2e    # against a real store; see below
```

### Versioning and releases

Versions follow [semantic versioning](https://semver.org). While the version
is below 1.0, a minor bump (0.1 → 0.2) can break things and a patch bump
(0.1.0 → 0.1.1) can't. Breaking changes include generated types that stop
accepting code that used to compile, which happens when BigCommerce changes a
spec. Pin exact versions in projects that use the client, and read the release
notes before upgrading.

To release:

1. On a branch, bump the version without tagging, then open a pull request
   and merge it:

   ```bash
   npm version minor --no-git-tag-version   # or patch, major, prerelease
   ```

2. Tag the merge commit on `main` and push the tag:

   ```bash
   git checkout main && git pull
   git tag v0.2.0
   git push origin v0.2.0
   ```

The publish workflow checks that the tag matches `package.json`, runs the
typecheck, tests, and build, publishes to GitHub Packages, and creates a
GitHub release with notes generated from the merged pull requests. Prerelease
versions, such as `0.2.0-beta.1`, are published under the `next` dist-tag and
marked as prereleases, so `npm install` doesn't pick them up by default.

Merging a nightly types pull request doesn't publish anything on its own;
release it like any other change.

### End-to-end tests

`npm run test:e2e` runs the client against a real store. Copy `.env.example`
to `.env` and fill in a sandbox store's hash and a token with the scopes listed
there. Without credentials the suites are skipped. A full run takes about three
minutes.

- **Read sweep** (`sweep.e2e.ts`) calls every GET endpoint that needs no IDs
  and validates each response against the patched spec.
- **Lifecycles** create, read, update, and delete resources across the catalog,
  customers and orders, content and marketing, and settings and themes,
  including file uploads, CSV imports, and a binary export. Every response is
  validated against the spec as well.
- **Client behavior** (`client.e2e.ts`) covers pagination strategies, errors,
  aborts, and rate-limit pauses against real headers.

Everything the suites create is named `bc-api-client-e2e-<timestamp>` and
deleted afterwards; V2 orders are archived, since that is what deleting one
does. The settings suite replaces the store logo and favicon and uploads the
originals again when it finishes.

The suites validate against the same patched specs the types are generated
from, so a mismatch means the types are wrong. Fix it with a patch in
`scripts/spec-patches.ts`. While a fix is pending, an entry in
`test/e2e/support/known-issues.ts` reports that endpoint as TODO instead of
failing.

## License

MIT © oBundle. See [LICENSE](LICENSE).
