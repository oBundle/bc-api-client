import type { Json } from './specs.ts';

/** Where a schema lives: `parent[key]`, so an edit can replace it as well as change it. */
interface Slot {
  parent: Json;
  key: string | number;
}

type Where = 'request' | 'response';

export interface Edit {
  description: string;
  /**
   * Returns whether the spec still has the defect and, when `write` is set, fixes it.
   * Throws when the target is missing, so a patch that no longer matches the spec fails loudly.
   */
  run(spec: Json, operation: Json, write: boolean): boolean;
}

const SUCCESS_CODES = ['200', '201', '202', '207', '2XX'];
const COMBINATORS = ['allOf', 'anyOf', 'oneOf'];

const nodeOf = (slot: Slot): Json => slot.parent[slot.key];

function resolvePointer(spec: Json, ref: string): Slot {
  const segments = ref
    .slice(2)
    .split('/')
    .map((segment) => decodeURIComponent(segment).replaceAll('~1', '/').replaceAll('~0', '~'));
  const parent = segments.slice(0, -1).reduce<Json>((node, key) => node?.[key], spec);
  return { parent, key: segments.at(-1)! };
}

function deref(spec: Json, slot: Slot): Slot {
  const node = nodeOf(slot);
  return typeof node?.$ref === 'string' ? deref(spec, resolvePointer(spec, node.$ref)) : slot;
}

const resolve = (spec: Json, slot: Slot): Json => nodeOf(deref(spec, slot));

/** The schema itself plus every allOf/anyOf/oneOf branch, with references followed. */
function branches(spec: Json, slot: Slot): Slot[] {
  const resolved = deref(spec, slot);
  const node = nodeOf(resolved);
  if (!node || typeof node !== 'object') {
    return [];
  }
  const children = COMBINATORS.flatMap((combinator) =>
    (node[combinator] ?? []).map((_: unknown, index: number) => ({ parent: node[combinator], key: index })),
  );
  return [resolved, ...children.flatMap((child: Slot) => branches(spec, child))];
}

function unique(slots: Slot[]): Slot[] {
  return slots.filter(
    (slot, index) => slots.findIndex((other) => other.parent === slot.parent && other.key === slot.key) === index,
  );
}

/**
 * Follows a property path from the operation's schemas: `data[].customer.segments` is the `segments`
 * property of `customer` on each item of `data`, `[]` is the items of a top-level array, and `` is the root.
 */
function locate(spec: Json, roots: Slot[], path: string): Slot[] {
  const segments = path === '' ? [] : path.split('.');
  return unique(
    segments.reduce<Slot[]>((slots, segment) => {
      const name = segment.replace(/(\[\])+$/, '');
      const depth = (segment.length - name.length) / 2;
      const named = name
        ? slots.flatMap((slot) =>
            branches(spec, slot)
              .filter((branch) => nodeOf(branch).properties?.[name] !== undefined)
              .map((branch) => ({ parent: nodeOf(branch).properties, key: name })),
          )
        : slots;
      return Array.from({ length: depth }).reduce<Slot[]>(
        (current) =>
          current.flatMap((slot) =>
            branches(spec, slot)
              .filter((branch) => nodeOf(branch).items)
              .map((branch) => ({ parent: nodeOf(branch), key: 'items' })),
          ),
        named,
      );
    }, roots),
  );
}

function contentSlots(spec: Json, holder: Json | undefined): Slot[] {
  if (!holder) {
    return [];
  }
  const content = resolve(spec, { parent: { holder }, key: 'holder' })?.content ?? {};
  return Object.keys(content)
    .filter((type) => type.includes('json'))
    .map((type) => ({ parent: content[type], key: 'schema' }));
}

function roots(spec: Json, operation: Json, where: Where): Slot[] {
  if (where === 'request') {
    return contentSlots(spec, operation.requestBody);
  }
  return SUCCESS_CODES.flatMap((code) => contentSlots(spec, operation.responses?.[code]));
}

function schemaEdit(
  where: Where,
  path: string,
  description: string,
  fix: (spec: Json, slot: Slot, write: boolean) => boolean,
): Edit {
  const target = `${where} ${path || '(root)'}`;
  return {
    description: `${description} at ${target}`,
    run(spec, operation, write) {
      const slots = locate(spec, roots(spec, operation, where), path);
      if (slots.length === 0) {
        throw new Error(`${target} not found`);
      }
      return slots.map((slot) => fix(spec, slot, write)).includes(true);
    },
  };
}

/** Replaces the schema at a slot, keeping its description, when `needed` says the spec is still wrong. */
function replaceEdit(
  where: Where,
  path: string,
  description: string,
  needed: (resolved: Json) => boolean,
  replacement: (current: Json, resolved: Json) => Json,
): Edit {
  return schemaEdit(where, path, description, (spec, slot, write) => {
    const resolved = resolve(spec, slot);
    if (!needed(resolved)) {
      return false;
    }
    if (write) {
      const current = nodeOf(slot);
      const kept = current.description ?? resolved.description;
      slot.parent[slot.key] = { ...(kept ? { description: kept } : {}), ...replacement(current, resolved) };
    }
    return true;
  });
}

const types = (node: Json): unknown[] => [node.type, ...(node.anyOf ?? []).map((branch: Json) => branch.type)].flat();

/** The field can be `null` as well as its declared type. */
export function nullable(where: Where, path: string): Edit {
  return schemaEdit(where, path, 'allow null', (spec, slot, write) => {
    const node = nodeOf(slot);
    if (types(resolve(spec, slot)).includes('null') || types(node).includes('null')) {
      return false;
    }
    if (!write) {
      return true;
    }
    if (node.type && !node.$ref && !COMBINATORS.some((combinator) => node[combinator])) {
      node.type = [node.type, 'null'].flat();
      if (Array.isArray(node.enum)) {
        node.enum = [...node.enum, null];
      }
      return true;
    }
    const { description, ...schema } = node;
    slot.parent[slot.key] = { ...(description ? { description } : {}), anyOf: [schema, { type: 'null' }] };
    return true;
  });
}

/** Replaces the field's type; the published one is wrong. */
export function retype(where: Where, path: string, schema: Json): Edit {
  return replaceEdit(
    where,
    path,
    `retype as ${JSON.stringify(schema)}`,
    (resolved) => ['type', 'enum'].some((key) => JSON.stringify(resolved[key]) !== JSON.stringify(schema[key])),
    () => schema,
  );
}

/** A string enum of numbers, like `["5", "10"]`, that the API sends as JSON numbers. */
export function numericEnum(where: Where, path: string): Edit {
  return replaceEdit(
    where,
    path,
    'send enum values as numbers',
    (resolved) => resolved.type === 'string',
    (_current, resolved) => ({ type: 'integer', enum: resolved.enum.map(Number) }),
  );
}

/** A field the API also sends as another type. */
export function orType(where: Where, path: string, schema: Json): Edit {
  return replaceEdit(
    where,
    path,
    `also allow ${JSON.stringify(schema)}`,
    (resolved) => !types(resolved).includes(schema.type),
    (current) => ({ anyOf: [current, schema] }),
  );
}

/** An object field the API sends as `[]` when it is empty. */
export function orEmptyArray(where: Where, path: string): Edit {
  return orType(where, path, { type: 'array', maxItems: 0 });
}

/** A field the API sends as an array of the documented schema, as well as a single one. */
export function orArrayOf(where: Where, path: string): Edit {
  return replaceEdit(
    where,
    path,
    'allow an array',
    (resolved) => !types(resolved).includes('array'),
    (current) => ({ anyOf: [current, { type: 'array', items: current }] }),
  );
}

/** A field documented as an array that the API sends as a single item. */
export function unwrapArray(where: Where, path: string): Edit {
  return replaceEdit(
    where,
    path,
    'unwrap the array',
    (resolved) => resolved.type === 'array',
    (_current, resolved) => resolved.items,
  );
}

/** Adds values the API sends to the field's enum. */
export function enumValues(where: Where, path: string, values: (string | number)[]): Edit {
  return schemaEdit(where, path, `add enum values ${JSON.stringify(values)}`, (spec, slot, write) => {
    const enums = branches(spec, slot)
      .map(nodeOf)
      .filter((node) => Array.isArray(node.enum));
    if (enums.length === 0) {
      throw new Error(`${String(slot.key)} has no enum`);
    }
    const missing = enums.filter((node) => values.some((value) => !node.enum.includes(value)));
    if (write) {
      missing.forEach((node) => {
        node.enum = [...node.enum, ...values.filter((value) => !node.enum.includes(value))];
      });
    }
    return missing.length > 0;
  });
}

/** Fields the published spec requires but the API doesn't. */
export function optional(where: Where, path: string, fields: string[]): Edit {
  return schemaEdit(where, path, `make ${fields.join(', ')} optional`, (spec, slot, write) => {
    const objects = branches(spec, slot)
      .map(nodeOf)
      .filter((node) => Array.isArray(node.required) && fields.some((field) => node.required.includes(field)));
    if (write) {
      objects.forEach((node) => {
        node.required = node.required.filter((field: string) => !fields.includes(field));
      });
    }
    return objects.length > 0;
  });
}

/** Properties the API always sends, or always requires, that the published spec leaves out. */
export function requiredProperties(where: Where, path: string, properties: Record<string, Json>): Edit {
  return schemaEdit(where, path, `require ${Object.keys(properties).join(', ')}`, (spec, slot, write) => {
    const node = resolve(spec, slot);
    const missing = Object.keys(properties).some((name) => !node.properties?.[name] || !node.required?.includes(name));
    if (missing && write) {
      node.properties = { ...node.properties, ...properties };
      node.required = [...new Set([...(node.required ?? []), ...Object.keys(properties)])];
    }
    return missing;
  });
}

/** The response is wrapped in `{ data, meta }`, but the published spec describes the bare object. */
export function wrapInData(): Edit {
  return replaceEdit(
    'response',
    '',
    'wrap in { data, meta }',
    (resolved) => !resolved.properties?.data,
    (current) => ({ type: 'object', properties: { data: current, meta: { type: 'object' } } }),
  );
}

function queryParameter(spec: Json, operation: Json, name: string): Json | undefined {
  return (operation.parameters ?? [])
    .map((parameter: Json) => resolve(spec, { parent: { parameter }, key: 'parameter' }))
    .find((parameter: Json) => parameter.in === 'query' && parameter.name === name);
}

/** The API rejects requests without this query parameter. */
export function requiredQuery(name: string): Edit {
  return {
    description: `require query parameter ${name}`,
    run(spec, operation, write) {
      const parameter = queryParameter(spec, operation, name);
      if (!parameter) {
        throw new Error(`query parameter ${name} not found`);
      }
      if (parameter.required) {
        return false;
      }
      if (write) {
        parameter.required = true;
      }
      return true;
    },
  };
}

/** The API ignores this documented query parameter. */
export function removeQuery(name: string): Edit {
  return {
    description: `remove query parameter ${name}`,
    run(spec, operation, write) {
      const parameter = queryParameter(spec, operation, name);
      if (parameter && write) {
        operation.parameters = operation.parameters.filter(
          (entry: Json) => resolve(spec, { parent: { entry }, key: 'entry' }) !== parameter,
        );
      }
      return parameter !== undefined;
    },
  };
}

/** Replaces the success response's content with what the API actually sends. */
export function responseContent(contentType: string, schema: Json): Edit {
  return {
    description: `respond with ${contentType}`,
    run(spec, operation, write) {
      const code = SUCCESS_CODES.find((candidate) => operation.responses?.[candidate]);
      if (!code) {
        throw new Error('no success response');
      }
      const response = resolve(spec, { parent: operation.responses, key: code });
      const needed = !response.content?.[contentType] || Object.keys(response.content).length > 1;
      if (needed && write) {
        response.content = { [contentType]: { schema } };
      }
      return needed;
    },
  };
}

/** The API also accepts the body as multipart/form-data, for file uploads. */
export function multipartBody(schema: Json): Edit {
  return {
    description: 'accept multipart/form-data',
    run(spec, operation, write) {
      const body = resolve(spec, { parent: operation, key: 'requestBody' });
      if (!body?.content) {
        throw new Error('no request body');
      }
      const needed = !body.content['multipart/form-data'];
      if (needed && write) {
        body.content['multipart/form-data'] = { schema };
      }
      return needed;
    },
  };
}

/** The schema at a property path of another operation, for patches that add operations. */
export function schemaAt(spec: Json, operation: string, where: Where, path: string): Json {
  const [method, route] = operation.split(' ');
  const found = spec.paths[route!]?.[method!.toLowerCase()];
  const [slot] = found ? locate(spec, roots(spec, found, where), path) : [];
  if (!slot) {
    throw new Error(`${operation} ${where} ${path || '(root)'} not found`);
  }
  return nodeOf(slot);
}

/** BigCommerce uses oneOf where branches overlap, so valid responses match several; anyOf types the same. */
export function oneOfToAnyOf(node: unknown): void {
  if (Array.isArray(node)) {
    node.forEach(oneOfToAnyOf);
    return;
  }
  if (node === null || typeof node !== 'object') {
    return;
  }
  const schema = node as Json;
  if (Array.isArray(schema.oneOf) && !schema.anyOf) {
    schema.anyOf = schema.oneOf;
    delete schema.oneOf;
  }
  Object.values(schema).forEach(oneOfToAnyOf);
}
