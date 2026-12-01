# Development

## Setup

Working on this repository needs Node 22.18 or later, a higher floor than the
package itself, which supports any Node 22 release. The tests and scripts are
TypeScript that Node runs directly, and 22.18 is the first Node 22 release that
strips types without a flag. The `.nvmrc` selects the latest Node 22.

```bash
nvm use
npm install
```

## Scripts

```bash
npm run typecheck   # tsc, including the compile-time checks in test/types.check.ts
npm test            # unit tests with node:test, no build step
npm run build       # compiles src/ to dist/
npm run generate    # regenerates src/generated/ from the published specs
npm run test:e2e    # end-to-end tests against a real store
```

`npm publish` runs the typecheck, unit tests, and build first, through
`prepublishOnly`.

## Project layout

| Path | Contents |
|---|---|
| `src/client.ts` | `createClient`: requests, files, pagination, retries |
| `src/rate-limiter.ts` | The per-client queue and rate-limit window |
| `src/oauth.ts` | `createAppAuth`: code exchange and signed payload verification |
| `src/types.ts` | Types that map paths and methods to request options and responses |
| `src/generated/` | Types generated from the specs. Never edit by hand. |
| `scripts/specs.ts` | Downloads and prepares the specs |
| `scripts/spec-patches.ts` | Corrections to the published specs |
| `scripts/patch-tools.ts` | The edits that spec patches are built from |
| `scripts/generate.ts` | Writes `src/generated/` |
| `test/*.test.ts` | Unit tests, run against a mocked `fetch` |
| `test/types.check.ts` | Compile-time assertions, checked by `npm run typecheck` and never executed |
| `test/package/` | Smoke tests for the built package on the minimum Node versions |
| `test/e2e/` | End-to-end suites against a real store |

## Tests

- **Unit tests** (`npm test`) cover the client, OAuth, and the spec patch
  machinery. They mock `fetch`, so they need no network access.
- **Type checks** (`test/types.check.ts`) assert what the public types accept
  and reject, using `@ts-expect-error` for calls that must not compile.
- **Package smoke tests** (`test/package/`) load the built `dist/` on the
  oldest supported Node releases.
- **End-to-end tests** run against a real store; see
  [End-to-end tests](e2e-tests.md).

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`:

- **`test`**: typecheck, unit tests, and build, on the current Node 22 and 24
  releases.
- **`minimum-node`**: builds the package, then loads it on exactly Node 22.0.0
  with `import` and on Node 22.12.0 with `require()`. These are the minimums
  the README documents.

The nightly types workflow is described in [Generated types](generated-types.md),
and the publish workflow in [Releasing](releasing.md).
