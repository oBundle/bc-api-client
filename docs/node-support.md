# Node support

The client needs Node 22 or later. It relies on APIs that older versions lack
or that are still experimental there: the built-in `fetch`, `FormData`, `Blob`,
and `File`; `AbortSignal.any` and `AbortSignal.timeout`; and `Array.fromAsync`,
which first shipped in Node 22. Node 22 is an LTS release, supported until
April 2027.

## What happens on an unsupported setup

Each case fails with an error that says what to change:

| Setup | What you see |
|---|---|
| Node older than 22 | `npm install` warns `EBADENGINE`, and `createClient` throws "@obundle/bc-api-client needs Node 22 or later, but this is Node vX". |
| `require()` on Node before 22.12 | Node throws `ERR_REQUIRE_ESM` and suggests a dynamic `import()`. |

## Module formats

- **ES modules** (`import`) work on any Node 22 release.
- **CommonJS** (`require`) works from Node 22.12, the first release that can
  `require()` an ES module without a flag. On earlier 22.x releases, use
  `await import('@obundle/bc-api-client')` instead.

## TypeScript

The types resolve under every `moduleResolution` setting: `nodenext`,
`node16`, `bundler`, and the older `node10`. They refer to the global `Blob`,
`FormData`, and `File` types, which come from `@types/node` or the DOM lib.

## How support is checked

CI loads the built package on exactly Node 22.0.0 with `import` and on Node
22.12.0 with `require()`, and runs the full test suite on the current Node 22
and 24 releases. See [Development](development.md#continuous-integration).
