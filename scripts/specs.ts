import { applySpecPatches, type PatchReport } from './spec-patches.ts';

export const DOCS_ORIGIN = 'https://docs.bigcommerce.com';
export const API_ORIGIN = 'https://api.bigcommerce.com';
export const STORE_PREFIX = '/stores/{store_hash}';

const INDEX_URL = `${DOCS_ORIGIN}/openapi.json`;
const DOWNLOAD_CONCURRENCY = 6;
const HTTP_METHODS = ['get', 'put', 'post', 'delete', 'patch', 'options', 'head', 'trace'];

export type Json = Record<string, any>;

export interface Spec {
  slug: string;
  /** The spec exactly as downloaded, used for change detection. */
  raw: string;
  /** Store-relative paths, `store_hash` removed, and corrected by `scripts/spec-patches.ts`. */
  spec: Json;
}

export interface LoadedSpecs {
  specs: Spec[];
  /** Specs with no store-scoped paths, or whose paths all belong to another spec. */
  skipped: string[];
  /** Fields corrected from `type: string, title: float` to numbers. */
  numberFixes: number;
  /** Paths defined by more than one spec; only the first spec, by slug, keeps them. */
  duplicates: { path: string; kept: string; dropped: string }[];
  patches: PatchReport;
}

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, { headers: { 'user-agent': 'bc-api-client-typegen' } });
  if (!response.ok) {
    throw new Error(`GET ${url} failed with ${response.status}`);
  }
  return response.text();
}

export async function listSpecSlugs(): Promise<string[]> {
  const html = await fetchText(INDEX_URL);
  const slugs = [...html.matchAll(/openapi\/([a-z0-9-]+)\.json/g)].map((match) => match[1]!);
  if (slugs.length === 0) {
    throw new Error(`No specs found at ${INDEX_URL}; the index format may have changed.`);
  }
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
        batch.map(async (slug) => ({ slug, raw: await fetchText(specUrl(slug)) })),
      );
      return [...done, ...downloaded];
    },
    Promise.resolve([]),
  );
}

export function specUrl(slug: string): string {
  return `${DOCS_ORIGIN}/openapi/${slug}.json`;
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

// Intersecting two definitions of one path breaks response inference, so each path keeps one owner.
function dropDuplicatePaths(specs: Spec[]): { specs: Spec[]; duplicates: LoadedSpecs['duplicates'] } {
  const owners = new Map<string, string>();
  const duplicates: LoadedSpecs['duplicates'] = [];
  const deduped = specs.map(({ slug, raw, spec }) => {
    const paths = Object.entries(spec.paths).filter(([path]) => {
      const kept = owners.get(path);
      if (kept) {
        duplicates.push({ path, kept, dropped: slug });
        return false;
      }
      owners.set(path, slug);
      return true;
    });
    return { slug, raw, spec: { ...spec, paths: Object.fromEntries(paths) } };
  });
  return { specs: deduped, duplicates };
}

/** Downloads every published spec and returns the store-scoped ones, prepared for type generation. */
export async function loadSpecs(): Promise<LoadedSpecs> {
  const slugs = await listSpecSlugs();
  const downloaded = await downloadSpecs(slugs);
  const fixes = { count: 0 };
  const prepared = downloaded
    .map(({ slug, raw }) => ({ slug, raw, spec: JSON.parse(raw) as Json }))
    .filter(({ spec }) => isStoreScoped(spec))
    .map(({ slug, raw, spec }) => ({ slug, raw, spec: toStoreRelative(fixMisconvertedNumbers(spec, fixes) as Json) }));
  const { specs, duplicates } = dropDuplicatePaths(prepared);
  const withPaths = specs.filter(({ spec }) => Object.keys(spec.paths).length > 0);
  const patches = applySpecPatches(withPaths);
  return {
    specs: withPaths,
    skipped: slugs.filter((slug) => !withPaths.some((spec) => spec.slug === slug)),
    numberFixes: fixes.count,
    duplicates,
    patches,
  };
}
