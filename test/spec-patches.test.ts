import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { enumValues, nullable, optional, orEmptyArray, requiredQuery, retype, unwrapArray, wrapInData } from '../scripts/patch-tools.ts';
import { applySpecPatches, type SpecPatch } from '../scripts/spec-patches.ts';
import type { Json, Spec } from '../scripts/specs.ts';

function widgetSpec(): Spec {
  const spec: Json = {
    paths: {
      '/v3/widgets': {
        get: {
          parameters: [{ name: 'id:in', in: 'query', schema: { type: 'array' } }],
          responses: {
            '200': {
              content: {
                'application/json': {
                  schema: { type: 'object', properties: { data: { type: 'array', items: { $ref: '#/components/schemas/Widget' } } } },
                },
              },
            },
          },
        },
        post: {
          requestBody: {
            content: { 'application/json': { schema: { type: 'object', properties: { name: { type: 'string' }, color: { type: 'string' } }, required: ['name', 'color'] } } },
          },
          responses: {
            '200': { content: { 'application/json': { schema: { type: 'object', properties: { data: { $ref: '#/components/schemas/Widget' } } } } } },
          },
        },
      },
      '/v3/widgets/settings': {
        get: { responses: { '200': { content: { 'application/json': { schema: { type: 'object', properties: { enabled: { type: 'boolean' } } } } } } } },
      },
    },
    components: {
      schemas: {
        Widget: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            color: { type: 'string', enum: ['red'] },
            parent: { $ref: '#/components/schemas/Parent' },
            config: { type: 'object' },
            tags: { type: 'array', items: { type: 'string' } },
            shape: { oneOf: [{ type: 'string' }, { type: 'integer' }] },
          },
        },
        Parent: { type: 'object', description: 'The parent widget.', properties: { id: { type: 'integer' } } },
      },
    },
  };
  return { slug: 'widgets', raw: '', spec };
}

const widget = (spec: Spec): Json => spec.spec.components.schemas.Widget;

function patch(operations: string[], edits: SpecPatch['edits'], extra: Partial<SpecPatch> = {}): SpecPatch {
  return { operations, reason: 'test', edits, ...extra };
}

describe('applySpecPatches', () => {
  it('allows null on inline fields and wraps references', () => {
    const specs = [widgetSpec()];

    applySpecPatches(specs, [patch(['GET /v3/widgets'], [nullable('response', 'data[].color'), nullable('response', 'data[].parent')])]);

    assert.deepEqual(widget(specs[0]!).properties.color, { type: ['string', 'null'], enum: ['red', null] });
    assert.deepEqual(widget(specs[0]!).properties.parent, { anyOf: [{ $ref: '#/components/schemas/Parent' }, { type: 'null' }] });
  });

  it('retypes, extends enums, and accepts empty arrays', () => {
    const specs = [widgetSpec()];

    applySpecPatches(specs, [
      patch(['POST /v3/widgets'], [retype('response', 'data.id', { type: 'integer' }), enumValues('response', 'data.color', ['blue']), orEmptyArray('response', 'data.config')]),
    ]);

    const { properties } = widget(specs[0]!);
    assert.deepEqual(properties.id, { type: 'integer' });
    assert.deepEqual(properties.color.enum, ['red', 'blue']);
    assert.deepEqual(properties.config, { anyOf: [{ type: 'object' }, { type: 'array', maxItems: 0 }] });
  });

  it('fixes request requirements, query parameters, and response shapes', () => {
    const specs = [widgetSpec()];

    applySpecPatches(specs, [
      patch(['POST /v3/widgets'], [optional('request', '', ['color'])]),
      patch(['GET /v3/widgets'], [requiredQuery('id:in'), unwrapArray('response', 'data')]),
      patch(['GET /v3/widgets/settings'], [wrapInData()]),
    ]);

    const { paths } = specs[0]!.spec;
    assert.deepEqual(paths['/v3/widgets'].post.requestBody.content['application/json'].schema.required, ['name']);
    assert.equal(paths['/v3/widgets'].get.parameters[0].required, true);
    assert.deepEqual(paths['/v3/widgets'].get.responses['200'].content['application/json'].schema.properties.data, { $ref: '#/components/schemas/Widget' });
    assert.deepEqual(Object.keys(paths['/v3/widgets/settings'].get.responses['200'].content['application/json'].schema.properties), ['data', 'meta']);
  });

  it('treats oneOf as anyOf', () => {
    const specs = [widgetSpec()];

    applySpecPatches(specs, []);

    assert.deepEqual(widget(specs[0]!).properties.shape, { anyOf: [{ type: 'string' }, { type: 'integer' }] });
  });

  it('adds operations the spec leaves out', () => {
    const specs = [widgetSpec()];

    const report = applySpecPatches(specs, [
      patch(['DELETE /v3/widgets/settings'], [], { create: () => ({ responses: { '204': { description: 'Deleted' } } }) }),
    ]);

    assert.ok(specs[0]!.spec.paths['/v3/widgets/settings'].delete);
    assert.deepEqual(report.stale, []);
  });

  it('reports edits the spec no longer needs, judged against the unpatched spec', () => {
    const specs = [widgetSpec()];

    const report = applySpecPatches(specs, [
      patch(['GET /v3/widgets'], [nullable('response', 'data[].color')]),
      patch(['POST /v3/widgets'], [nullable('response', 'data.color'), retype('response', 'data.id', { type: 'string' })]),
    ]);

    assert.deepEqual(report.stale, ['POST /v3/widgets: retype as {"type":"string"} at response data.id']);
  });

  it('fails when a patch target is missing', () => {
    assert.throws(
      () => applySpecPatches([widgetSpec()], [patch(['GET /v3/widgets'], [nullable('response', 'data[].missing')])]),
      /GET \/v3\/widgets: allow null at response data\[\]\.missing: response data\[\]\.missing not found/,
    );
    assert.throws(() => applySpecPatches([widgetSpec()], [patch(['PUT /v3/widgets', 'GET /v3/nope'], [])]), /GET \/v3\/nope: path not in any spec/);
    assert.throws(() => applySpecPatches([widgetSpec()], [patch(['PUT /v3/widgets'], [])]), /PUT \/v3\/widgets: operation not in the spec/);
  });
});
