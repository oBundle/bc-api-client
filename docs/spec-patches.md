# Spec patches

BigCommerce's published specs often disagree with what the API actually does:
fields that can be `null`, IDs that arrive as numbers, enums missing values,
required fields the API doesn't require, and operations left out entirely.
`scripts/spec-patches.ts` corrects them. Both the generated types and the
end-to-end validation use the patched specs, so a type error and a test
failure point at the same problem.

## How a patch looks

Each patch names the operations it fixes, why, and the edits to make:

```ts
{
  operations: ['GET /v3/catalog/variants', 'GET /v3/catalog/products/{product_id}/variants'],
  reason: 'prices, weight, and dimensions are null when the variant inherits them from the product',
  edits: ['price', 'sale_price', 'weight'].map((field) => nullable('response', `data[].${field}`)),
}
```

Edits target a property path in the operation's request or response schema.
`data[].price` is the `price` of each item in `data`, `[]` is the items of a
top-level array, and `''` is the root. Paths follow `$ref`s and every
`allOf`/`anyOf`/`oneOf` branch.

## Edits

The edits live in `scripts/patch-tools.ts`:

| Edit | Use it when |
|---|---|
| `nullable(where, path)` | The API sends `null` |
| `retype(where, path, schema)` | The type is wrong, for example a number documented as a string |
| `numericEnum(where, path)` | A string enum like `["5", "10"]` arrives as numbers |
| `enumValues(where, path, values)` | The API sends enum values the spec lacks |
| `orType(where, path, schema)` | A field also arrives as another type |
| `orEmptyArray(where, path)` | An object field arrives as `[]` when empty |
| `orArrayOf(where, path)` | A field can be an array of the documented schema |
| `unwrapArray(where, path)` | A field documented as an array is a single item |
| `optional(where, path, fields)` | The spec requires fields the API doesn't |
| `requiredProperties(where, path, properties)` | Fields are missing, or the API requires fields the spec doesn't list |
| `wrapInData()` | The response is wrapped in `{ data, meta }` but documented bare |
| `requiredQuery(name)` | The API rejects requests without a query parameter |
| `removeQuery(name)` | The API ignores a documented query parameter |
| `responseContent(contentType, schema)` | The response has a different content type |
| `multipartBody(schema)` | The endpoint also accepts `multipart/form-data` |

To add an operation the specs leave out, give the patch a `create` function
that returns the operation object; its `edits` then apply to the result.

## Safety checks

Every edit is checked against the unpatched specs before any is applied:

- If an edit's target doesn't exist, generation fails and names the patch.
  This usually means BigCommerce restructured a spec, and the patch needs
  updating.
- If an edit isn't needed because the published spec is already correct,
  `npm run generate` warns that the patch is stale, and the nightly pull
  request lists it. Delete stale patches.

Checking first means a stale patch really reflects an upstream fix, not an
earlier patch that already covered the same shared schema.

## Adding a patch

1. Find the mismatch. The [end-to-end tests](e2e-tests.md) report it with the
   path and the value received, for example
   `/data/0/weight must be number (got null)`.
2. Confirm the real behavior against a store before patching, because a
   one-off value isn't proof.
3. Add a patch with a reason that states what the API does, and run
   `npm run generate`. A patch on a shared component schema fixes every
   operation that uses it.
4. Run the end-to-end tests to confirm the mismatch is gone.

If a fix has to wait, add the endpoint to `test/e2e/support/known-issues.ts`
with the reason. Its tests then report as TODO instead of failing. Keep that
list empty when you can.
