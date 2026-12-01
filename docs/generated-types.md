# Generated types

The request and response types in `src/generated/` are generated from
BigCommerce's OpenAPI specs by `npm run generate`.

## Where the specs come from

BigCommerce publishes one OpenAPI spec per API area on its developer docs site,
which is built with Fern:

- `https://docs.bigcommerce.com/openapi.json` is an HTML index. The generator
  collects every `openapi/<name>.json` link in it.
- Each spec is downloaded from `https://docs.bigcommerce.com/openapi/<name>.json`,
  for example `admin-catalog-products.json`.

The specs used to live in the `bigcommerce/api-specs` GitHub repository, which
was archived in January 2024. The repository it pointed to afterwards,
`bigcommerce/docs`, is no longer public, so there is no public repository for
reporting spec problems. BigCommerce's developer Slack and partner support are
the remaining channels. Until a problem is fixed upstream, correct it with a
[spec patch](spec-patches.md).

## What the generator does

`scripts/specs.ts` prepares the specs, and `scripts/generate.ts` turns them into
types with `openapi-typescript`. Along the way it:

- Keeps only specs served from `api.bigcommerce.com/stores/{store_hash}`.
  Storefront, B2B Edition, payment processing, and shipping or tax provider
  specs are on other hosts or are implemented by your app, so they are skipped.
- Removes the `/stores/{store_hash}` prefix and the `store_hash` parameter.
- Corrects fields the specs mistype as strings titled `float` (prices,
  weights, dimensions, amounts). The archived specs and the API itself use
  numbers.
- Keeps one definition of each path. The redirects and scripts endpoints are
  published in two specs each; the first by name is kept. Intersecting two
  definitions of one path would break response inference.
- Treats `oneOf` as `anyOf`. Many BigCommerce schemas have overlapping
  branches, so valid responses match more than one; the TypeScript union is
  the same either way.
- Applies the corrections in `scripts/spec-patches.ts`.
- Types binary fields as `Blob` and free-form objects as
  `Record<string, unknown>`.
- Keeps fields with a documented default optional (`defaultNonNullable: false`),
  since a default is what the API assumes when a request leaves the field out.
- Refuses to write output if the number of specs drops by more than 20%, so a
  partial outage of the docs site can't delete types. Pass `--force` to
  override.

`src/generated/manifest.json` records the source URL and SHA-256 of every
spec, so each version of the types can be traced to what it was built from.

`typescript` is pinned to 5.9.3, because `openapi-typescript` needs the
TypeScript compiler API, which TypeScript 7 doesn't provide.

## Nightly updates

`.github/workflows/nightly-types.yml` runs the generator every night. When the
types change, it typechecks and tests the result, then opens a pull request on
the `nightly/types` branch, listing the specs that changed. If the generator
reports spec patches that are no longer needed, the pull request lists those
too.

GitHub doesn't run CI on pull requests opened with the workflow's own token,
so nightly pull requests never get the required status checks. An admin merges
them by bypassing the branch rules; the nightly job has already typechecked
and tested the result. Merging one doesn't publish anything; see
[Releasing](releasing.md).
