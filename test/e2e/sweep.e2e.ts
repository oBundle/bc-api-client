// Calls every GET endpoint that needs no IDs and checks the response against the published spec.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BigCommerceError } from '../../src/index.ts';
import { Contract, type Endpoint } from './support/contract.ts';
import { knownSpecIssues } from './support/known-issues.ts';
import { connect, skipWithoutStore } from './support/sandbox.ts';

const contract = skipWithoutStore ? undefined : await Contract.load();
const bc = connect();

function isSweepable(endpoint: Endpoint): boolean {
  return (
    endpoint.method === 'get' &&
    !endpoint.path.includes('{') &&
    !contract!.parameters(endpoint).some((parameter) => parameter.in === 'query' && parameter.required)
  );
}

function sweepQuery(endpoint: Endpoint): Record<string, number> | undefined {
  const acceptsLimit = contract!.parameters(endpoint).some((parameter) => parameter.in === 'query' && parameter.name === 'limit');
  return acceptsLimit ? { limit: 5 } : undefined;
}

// Endpoints that need one of several filters, which a spec can't mark as required.
const needsFilter: Record<string, string> = {
  'GET /v3/payments/methods': 'needs an order_id or checkout_id; the orders suite covers it',
};

const sweepable = (contract?.endpoints() ?? []).filter(isSweepable);
const bySpec = Object.groupBy(sweepable, (endpoint) => endpoint.slug);

describe('read sweep: every GET endpoint without IDs matches the spec', { skip: skipWithoutStore }, () => {
  Object.entries(bySpec).forEach(([slug, endpoints]) => {
    describe(slug, () => {
      endpoints!.forEach((endpoint) => {
        const name = `GET ${endpoint.path}`;
        it(name, { skip: needsFilter[name] }, async (t) => {
          const knownIssue = knownSpecIssues[name];
          if (knownIssue) {
            t.todo(knownIssue);
          }
          const outcome = await bc
            .request('get', endpoint.path, { query: sweepQuery(endpoint) })
            .then((body) => ({ body }), (error: unknown) => ({ error }));
          if ('error' in outcome) {
            if (outcome.error instanceof BigCommerceError && outcome.error.status === 403) {
              t.skip(`403: the token lacks the scope for ${slug}`);
              return;
            }
            throw outcome.error;
          }
          const result = contract!.check('get', endpoint.path, outcome.body);
          if (!result.checked) {
            t.diagnostic(outcome.body === undefined ? 'empty response (204); nothing to check' : 'no JSON success schema in the spec; response not checked');
            return;
          }
          assert.deepEqual(result.errors, [], `response does not match the spec:\n  ${result.errors.join('\n  ')}`);
        });
      });
    });
  });
});
