import { Ajv2020, type ValidateFunction } from 'ajv/dist/2020.js';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { TestContext } from 'node:test';
import { loadSpecs, type Json, type Spec } from '../../../scripts/specs.ts';
import { knownSpecIssues } from './known-issues.ts';

const SPEC_CACHE = join(tmpdir(), 'bc-api-client-e2e-specs.json');
const SPEC_CACHE_TTL_MS = 60 * 60 * 1000;
const SPEC_SOURCES = ['specs.ts', 'spec-patches.ts', 'patch-tools.ts'].map((file) =>
  join(import.meta.dirname, '..', '..', '..', 'scripts', file),
);

/** Changes whenever the code that prepares the specs does, so edited patches aren't masked by the cache. */
async function preparationVersion(): Promise<string> {
  const sources = await Promise.all(SPEC_SOURCES.map((file) => readFile(file)));
  return sources.reduce((hash, source) => hash.update(source), createHash('sha256')).digest('hex');
}

export interface Endpoint {
  slug: string;
  method: string;
  path: string;
  operation: Json;
}

export interface ContractResult {
  /** False when the operation declares no JSON success schema to check against. */
  checked: boolean;
  errors: string[];
}

const SUCCESS_CODES = ['200', '201', '202', '203', '206', '207', '2XX', 'default'];
const HTTP_METHODS = ['get', 'put', 'post', 'delete'];

function decodeSegment(segment: string): string {
  return decodeURIComponent(segment).replaceAll('~1', '/').replaceAll('~0', '~');
}

function encodeSegment(segment: string): string {
  return encodeURIComponent(segment.replaceAll('~', '~0').replaceAll('/', '~1'));
}

function refSegments(ref: string): string[] {
  return ref.slice(2).split('/').map(decodeSegment);
}

function nodeAt(spec: Json, segments: string[]): Json | undefined {
  return segments.reduce<Json | undefined>((node, key) => node?.[key], spec);
}

/** Follows `$ref`s on response objects so the returned segments point at a real schema location. */
function successSchemaLocations(spec: Json, method: string, path: string): string[][] {
  return SUCCESS_CODES.flatMap((code) => {
    const declared = ['paths', path, method, 'responses', code];
    const response = nodeAt(spec, declared);
    if (!response) {
      return [];
    }
    const location = typeof response.$ref === 'string' ? refSegments(response.$ref) : declared;
    const schema = [...location, 'content', 'application/json', 'schema'];
    return nodeAt(spec, schema) ? [schema] : [];
  });
}

function describeValue(value: unknown): string {
  if (value === null || value === undefined) {
    return String(value);
  }
  if (Array.isArray(value)) {
    return 'array';
  }
  return typeof value === 'object' ? 'object' : `${typeof value} ${JSON.stringify(value).slice(0, 40)}`;
}

function formatErrors(validate: ValidateFunction, body: unknown): string[] {
  const messages = (validate.errors ?? []).map((error) => {
    const actual = nodeAt(body as Json, error.instancePath.split('/').slice(1).map(decodeSegment));
    return `${error.instancePath || '(root)'} ${error.message} (got ${describeValue(actual)})`;
  });
  return [...new Set(messages)].slice(0, 8);
}

/**
 * Validates live responses against the same prepared specs the types are generated from.
 * An empty body (a 204, as V2 returns for empty lists) is reported as not checked.
 */
export class Contract {
  readonly specs: Spec[];
  readonly #ajv = new Ajv2020({
    strict: false,
    allErrors: true,
    validateFormats: false,
    validateSchema: false,
    // Some spec patterns, such as `[a-zA-Z0-9_\ -]`, are invalid with the `u` flag.
    unicodeRegExp: false,
  });
  readonly #owners = new Map<string, Spec>();
  readonly #validators = new Map<string, ValidateFunction>();
  readonly #mismatches = new WeakMap<TestContext, string[]>();

  constructor(specs: Spec[]) {
    this.specs = specs;
    specs.forEach((entry) => {
      this.#ajv.addSchema(entry.spec, entry.slug);
      Object.keys(entry.spec.paths).forEach((path) => this.#owners.set(path, entry));
    });
  }

  /** Loads the prepared specs, reusing a copy cached in the OS temp directory for up to an hour. */
  static async load(): Promise<Contract> {
    const version = await preparationVersion();
    const cached = await readFile(SPEC_CACHE, 'utf8')
      .then((text) => JSON.parse(text) as { savedAt: number; version: string; specs: Spec[] })
      .catch(() => undefined);
    if (cached && cached.version === version && Date.now() - cached.savedAt < SPEC_CACHE_TTL_MS) {
      return new Contract(cached.specs);
    }
    const { specs } = await loadSpecs();
    await writeFile(SPEC_CACHE, JSON.stringify({ savedAt: Date.now(), version, specs }));
    return new Contract(specs);
  }

  /**
   * Fails the test when a response doesn't match the spec, unless the mismatch is a known upstream
   * issue. The failure is raised when the test finishes, so the rest of the lifecycle, including
   * registering what it created for cleanup, still runs.
   */
  assertConforms(t: TestContext, method: string, path: string, body: unknown): void {
    const { errors } = this.check(method, path, body);
    if (errors.length === 0) {
      return;
    }
    const key = `${method.toUpperCase()} ${path}`;
    const knownIssue = knownSpecIssues[key];
    if (knownIssue) {
      t.diagnostic(`known spec issue, ${key}: ${knownIssue}`);
      return;
    }
    const mismatch = `${key} response does not match the spec:\n  ${errors.join('\n  ')}`;
    const pending = this.#mismatches.get(t);
    if (pending) {
      pending.push(mismatch);
      return;
    }
    const mismatches = [mismatch];
    this.#mismatches.set(t, mismatches);
    t.after(() => assert.fail(mismatches.join('\n\n')));
  }

  endpoints(): Endpoint[] {
    return this.specs.flatMap(({ slug, spec }) =>
      Object.entries(spec.paths as Record<string, Json>).flatMap(([path, item]) =>
        HTTP_METHODS.filter((method) => item[method]).map((method) => ({ slug, method, path, operation: item[method] })),
      ),
    );
  }

  /** Parameters for an operation, with `$ref`s resolved and path-level parameters included. */
  parameters(endpoint: Endpoint): Json[] {
    const spec = this.#owners.get(endpoint.path)!.spec;
    const declared = [...(spec.paths[endpoint.path].parameters ?? []), ...(endpoint.operation.parameters ?? [])];
    return declared.map((parameter: Json) =>
      typeof parameter.$ref === 'string' ? nodeAt(spec, refSegments(parameter.$ref)) ?? parameter : parameter,
    );
  }

  /** Checks a successful response body against every 2xx schema the operation declares; any match passes. */
  check(method: string, path: string, body: unknown): ContractResult {
    const owner = this.#owners.get(path);
    if (!owner) {
      throw new Error(`${path} is not in any spec`);
    }
    const validators = successSchemaLocations(owner.spec, method, path).map((segments) => this.#validator(owner.slug, segments));
    if (validators.length === 0 || body === undefined) {
      return { checked: false, errors: [] };
    }
    const failures = validators.map((validate) => (validate(body) ? [] : formatErrors(validate, body)));
    return failures.some((errors) => errors.length === 0)
      ? { checked: true, errors: [] }
      : { checked: true, errors: failures[0]! };
  }

  #validator(slug: string, segments: string[]): ValidateFunction {
    const key = `${slug}#/${segments.map(encodeSegment).join('/')}`;
    const cached = this.#validators.get(key);
    if (cached) {
      return cached;
    }
    const validate = this.#ajv.compile({ $ref: key });
    this.#validators.set(key, validate);
    return validate;
  }
}
