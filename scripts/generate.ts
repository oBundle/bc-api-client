import { createHash } from 'node:crypto';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import openapiTS, { astToString } from 'openapi-typescript';

const DOCS_ORIGIN = 'https://docs.bigcommerce.com';
const INDEX_URL = `${DOCS_ORIGIN}/openapi.json`;
const API_ORIGIN = 'https://api.bigcommerce.com';
const STORE_PREFIX = '/stores/{store_hash}';
const OUTPUT_DIR = join(import.meta.dirname, '..', 'src', 'generated');
const MANIFEST_PATH = join(OUTPUT_DIR, 'manifest.json');
const DOWNLOAD_CONCURRENCY = 6;
const MIN_SPEC_RATIO = 0.8;
const HTTP_METHODS = ['get', 'put', 'post', 'delete', 'patch', 'options', 'head', 'trace'];

type Json = Record<string, any>;

interface ManifestEntry {
  slug: string;
  title: string;
  source: string;
  sha256: string;
  paths: number;
}

const force = process.argv.includes('--force');

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, { headers: { 'user-agent': 'bc-api-client-typegen' } });
  if (!response.ok) {
    throw new Error(`GET ${url} failed with ${response.status}`);
  }
  return response.text();
}

async function listSpecSlugs(): Promise<string[]> {
  const html = await fetchText(INDEX_URL);
  const slugs = [...html.matchAll(/openapi\/([a-z0-9-]+)\.json/g)].map((match) => match[1]!);
  return [...new Set(slugs)].sort();
}

function chunk<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );
}

async function downloadSpecs(slugs: string[]): Promise<{ slug: string; raw: string }[]> {
  return chunk(slugs, DOWNLOAD_CONCURRENCY).reduce<Promise<{ slug: string; raw: string }[]>>(
    async (previous, batch) => {
      const done = await previous;
      const downloaded = await Promise.all(
        batch.map(async (slug) => ({ slug, raw: await fetchText(`${DOCS_ORIGIN}/openapi/${slug}.json`) })),
      );
      return [...done, ...downloaded];
    },
    Promise.resolve([]),
  );
}

function resolveRef(spec: Json, value: Json): Json {
  if (typeof value?.$ref !== 'string' || !value.$ref.startsWith('#/')) {
    return value;
  }
  return value.$ref
    .slice(2)
    .split('/')
    .reduce((node: Json | undefined, key: string) => node?.[key], spec) ?? value;
}

function isStoreHashParam(spec: Json, parameter: Json): boolean {
  const resolved = resolveRef(spec, parameter);
  return resolved.in === 'path' && resolved.name === 'store_hash';
}

function withoutStoreHash(spec: Json, node: Json): Json {
  return Array.isArray(node.parameters)
    ? { ...node, parameters: node.parameters.filter((parameter: Json) => !isStoreHashParam(spec, parameter)) }
    : node;
}

function stripPathItem(spec: Json, pathItem: Json): Json {
  return Object.fromEntries(
    Object.entries(withoutStoreHash(spec, pathItem)).map(([key, value]) => [
      key,
      HTTP_METHODS.includes(key) ? withoutStoreHash(spec, value as Json) : value,
    ]),
  );
}

// The docs.bigcommerce.com specs turned `type: number, format: float|double` from the archived
// bigcommerce/api-specs into `type: string, title: float`, but the API returns JSON numbers.
function isMisconvertedNumber(node: Json): boolean {
  return node.type === 'string' && (node.title === 'float' || node.title === 'double') && node.enum === undefined;
}

function fixMisconvertedNumbers(node: unknown, fixes: { count: number }): unknown {
  if (Array.isArray(node)) {
    return node.map((item) => fixMisconvertedNumbers(item, fixes));
  }
  if (node === null || typeof node !== 'object') {
    return node;
  }
  const fixed = Object.fromEntries(
    Object.entries(node).map(([key, value]) => [key, fixMisconvertedNumbers(value, fixes)]),
  );
  if (!isMisconvertedNumber(fixed)) {
    return fixed;
  }
  fixes.count += 1;
  const { title: _title, ...rest } = fixed;
  return { ...rest, type: 'number' };
}

function isStoreScoped(spec: Json): boolean {
  return (spec.servers ?? []).some((server: Json) => String(server.url).replace(/\/$/, '') === API_ORIGIN);
}

function toStoreRelative(spec: Json): Json {
  const paths = Object.entries(spec.paths ?? {})
    .filter(([path]) => path.startsWith(`${STORE_PREFIX}/`))
    .map(([path, item]) => [path.slice(STORE_PREFIX.length), stripPathItem(spec, item as Json)]);
  return { ...spec, servers: [{ url: `${API_ORIGIN}${STORE_PREFIX}` }], paths: Object.fromEntries(paths) };
}

function namespaceName(slug: string): string {
  return slug
    .replace(/^admin-/, '')
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

async function readPreviousManifest(): Promise<ManifestEntry[]> {
  try {
    return JSON.parse(await readFile(MANIFEST_PATH, 'utf8'));
  } catch {
    return [];
  }
}

function renderIndex(entries: ManifestEntry[]): string {
  const imports = entries.map((entry, index) => `import type { paths as P${index} } from './${entry.slug}.ts';`);
  const namespaces = entries.map((entry) => `export type * as ${namespaceName(entry.slug)} from './${entry.slug}.ts';`);
  const union = entries.map((_, index) => `P${index}`).join(' &\n  ');
  return [
    '// Generated by scripts/generate.ts. Do not edit.',
    '',
    ...imports,
    '',
    ...namespaces,
    '',
    `export type paths = ${union};`,
    '',
  ].join('\n');
}

function findDuplicatePaths(specs: { slug: string; spec: Json }[]): string[] {
  const owners = specs
    .flatMap(({ slug, spec }) => Object.keys(spec.paths).map((path) => ({ slug, path })))
    .reduce<Map<string, string[]>>(
      (map, { slug, path }) => map.set(path, [...(map.get(path) ?? []), slug]),
      new Map(),
    );
  return [...owners.entries()]
    .filter(([, slugs]) => slugs.length > 1)
    .map(([path, slugs]) => `${path} (${slugs.join(', ')})`);
}

async function main(): Promise<void> {
  const slugs = await listSpecSlugs();
  if (slugs.length === 0) {
    throw new Error(`No specs found at ${INDEX_URL}; the index format may have changed.`);
  }

  const downloaded = await downloadSpecs(slugs);
  const numberFixes = { count: 0 };
  const specs = downloaded
    .map(({ slug, raw }) => ({ slug, raw, spec: JSON.parse(raw) as Json }))
    .filter(({ spec }) => isStoreScoped(spec))
    .map(({ slug, raw, spec }) => ({ slug, raw, spec: toStoreRelative(fixMisconvertedNumbers(spec, numberFixes) as Json) }))
    .filter(({ spec }) => Object.keys(spec.paths).length > 0);

  const previous = await readPreviousManifest();
  if (!force && specs.length < previous.length * MIN_SPEC_RATIO) {
    throw new Error(
      `Only ${specs.length} store-scoped specs found (previously ${previous.length}). ` +
        'Refusing to drop that many; rerun with --force if this is intended.',
    );
  }

  const generated = await Promise.all(
    specs.map(async ({ slug, raw, spec }) => ({
      slug,
      code: astToString(await openapiTS(spec as any)),
      entry: {
        slug,
        title: String(spec.info?.title ?? slug),
        source: `${DOCS_ORIGIN}/openapi/${slug}.json`,
        sha256: createHash('sha256').update(raw).digest('hex'),
        paths: Object.keys(spec.paths).length,
      },
    })),
  );

  await rm(OUTPUT_DIR, { recursive: true, force: true });
  await mkdir(OUTPUT_DIR, { recursive: true });
  await Promise.all(
    generated.map(({ slug, entry, code }) =>
      writeFile(
        join(OUTPUT_DIR, `${slug}.ts`),
        `// Generated from ${entry.source} by scripts/generate.ts. Do not edit.\n\n${code}`,
      ),
    ),
  );
  const manifest = generated.map(({ entry }) => entry);
  await writeFile(join(OUTPUT_DIR, 'index.ts'), renderIndex(manifest));
  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);

  const duplicates = findDuplicatePaths(specs);
  const skipped = slugs.filter((slug) => !specs.some((spec) => spec.slug === slug));
  console.log(`Generated types for ${manifest.length} specs (${manifest.reduce((sum, e) => sum + e.paths, 0)} paths).`);
  console.log(`Corrected ${numberFixes.count} numeric fields the specs mistype as strings.`);
  console.log(`Skipped ${skipped.length} specs not served from ${API_ORIGIN}${STORE_PREFIX}: ${skipped.join(', ')}`);
  if (duplicates.length > 0) {
    console.warn(`Paths defined in more than one spec (types are intersected):\n  ${duplicates.join('\n  ')}`);
  }
}

await main();
