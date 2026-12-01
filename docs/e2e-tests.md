# End-to-end tests

`npm run test:e2e` runs the client against a real BigCommerce store and checks
every response against the patched specs the types are generated from. A full
run takes about three minutes. CI doesn't run these tests, since they need
store credentials.

## Setup

Use a sandbox store, never a production one. The suites create, change, and
delete real data.

1. In the store, create a store-level API account under
   **Settings > Store-level API accounts**, with the scopes listed in
   `.env.example`.
2. Copy `.env.example` to `.env`, which is gitignored, and fill in the store
   hash and access token.

Without credentials, the suites are skipped.

## Suites

| Suite | Covers |
|---|---|
| `sweep.e2e.ts` | Calls every GET endpoint that needs no IDs and validates each response. Endpoints the token can't read are skipped. |
| `catalog.e2e.ts` | Brands and categories with image uploads and metafields, and products with options, variants, modifiers, images, custom fields, bulk pricing, metafields, and reviews |
| `customers-orders.e2e.ts` | Customers through V2, V3, and the tax customers API, with addresses, attributes, and metafields; V2 orders with sub-resources, status updates, shipments, metafields, transactions, payment methods, and a refund quote |
| `content-marketing.e2e.ts` | Pages, blog posts, scripts, widgets, redirects with CSV import and export, coupons, gift certificates, promotions with code import, and webhooks |
| `settings-themes.e2e.ts` | Logo and favicon uploads, and a theme download and re-upload |
| `client.e2e.ts` | Pagination strategies, errors, aborts, and rate-limit pauses against real headers |

For full sweep coverage, also grant the optional read-only scopes listed in
`.env.example`. The sweep skips `GET /v3/payments/methods`, which needs an
order or checkout ID; the orders suite covers it.

## Cleanup

Everything the suites create is named `bc-api-client-e2e-<timestamp>` and
deleted when the suite finishes, in reverse order, even when a test fails.
If something can't be deleted, the run fails with "Cleanup left resources
behind", naming what is left.

Some changes can't be fully undone:

- Deleting a V2 order archives it, so test orders remain as archived orders.
- The settings suite replaces the store logo and favicon, then uploads the
  originals again. The restored files get new URLs.

## Contract validation

`test/e2e/support/contract.ts` validates responses with Ajv against the
patched specs. The prepared specs are cached in the OS temp directory for an
hour, keyed on the source of the scripts that prepare them, so an edited patch
takes effect on the next run.

A mismatch fails the test, but only after it finishes, so cleanup is still
registered for anything it created. Fix mismatches with a
[spec patch](spec-patches.md). While a fix is pending, list the endpoint in
`test/e2e/support/known-issues.ts` to report it as TODO instead.
