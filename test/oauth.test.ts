import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { describe, it } from 'node:test';
import { BigCommerceAuthError, createAppAuth } from '../src/index.ts';
import { json, mockFetch } from './helpers.ts';

const CLIENT_ID = 'app-client-id';
const CLIENT_SECRET = 'app-client-secret';

function sign(claims: Record<string, unknown>, options: { secret?: string; alg?: string } = {}): string {
  const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${encode({ typ: 'JWT', alg: options.alg ?? 'HS256' })}.${encode(claims)}`;
  const signature = createHmac('sha256', options.secret ?? CLIENT_SECRET).update(unsigned).digest('base64url');
  return `${unsigned}.${signature}`;
}

function claims(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  const now = Math.floor(Date.now() / 1000);
  return {
    aud: CLIENT_ID,
    iss: 'bc',
    iat: now,
    nbf: now - 5,
    exp: now + 3600,
    jti: 'jwt-id',
    sub: 'stores/abc123',
    user: { id: 1, email: 'user@example.com', locale: 'en-US' },
    owner: { id: 1, email: 'owner@example.com' },
    url: '/',
    channel_id: null,
    ...overrides,
  };
}

function auth(fetchImpl?: typeof fetch) {
  return createAppAuth({
    clientId: CLIENT_ID,
    clientSecret: CLIENT_SECRET,
    redirectUri: 'https://app.example.com/auth',
    ...(fetchImpl ? { fetch: fetchImpl } : {}),
  });
}

describe('exchangeCode', () => {
  it('posts the callback params and returns the token with the store hash', async () => {
    const token = {
      access_token: 'store-token',
      scope: 'store_v2_products',
      user: { id: 1, username: 'owner', email: 'owner@example.com' },
      context: 'stores/abc123',
      account_uuid: 'uuid',
    };
    const { fetch, calls } = mockFetch(() => json(token));

    const result = await auth(fetch).exchangeCode(
      new URLSearchParams({ code: 'temp-code', scope: 'store_v2_products', context: 'stores/abc123' }),
    );

    assert.equal(calls[0]?.url.href, 'https://login.bigcommerce.com/oauth2/token');
    assert.deepEqual(calls[0]?.body, {
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      code: 'temp-code',
      scope: 'store_v2_products',
      context: 'stores/abc123',
      grant_type: 'authorization_code',
      redirect_uri: 'https://app.example.com/auth',
    });
    assert.deepEqual(result, { ...token, storeHash: 'abc123' });
  });

  it('rejects a callback missing the code', async () => {
    const { fetch, calls } = mockFetch(() => json({}));

    await assert.rejects(auth(fetch).exchangeCode({ scope: 's', context: 'stores/abc' }), BigCommerceAuthError);
    assert.equal(calls.length, 0);
  });

  it('throws BigCommerceAuthError when BigCommerce refuses the code', async () => {
    const { fetch } = mockFetch(() => json({ error: 'invalid_grant' }, { status: 400 }));

    await assert.rejects(auth(fetch).exchangeCode({ code: 'used', scope: 's', context: 'stores/abc' }), {
      name: 'BigCommerceAuthError',
      message: /failed with 400/,
    });
  });
});

describe('verifySignedPayload', () => {
  it('returns the claims and store hash for a valid token', () => {
    const result = auth().verifySignedPayload(sign(claims()));

    assert.equal(result.storeHash, 'abc123');
    assert.equal(result.user.email, 'user@example.com');
  });

  const rejected: [string, string][] = [
    ['a token signed with another secret', sign(claims(), { secret: 'wrong' })],
    ['a token for another app', sign(claims({ aud: 'other-app' }))],
    ['a token from another issuer', sign(claims({ iss: 'someone-else' }))],
    ['an expired token', sign(claims({ exp: Math.floor(Date.now() / 1000) - 120 }))],
    ['a token that is not valid yet', sign(claims({ nbf: Math.floor(Date.now() / 1000) + 120 }))],
    ['an unsigned token', `${sign(claims(), { alg: 'none' }).split('.').slice(0, 2).join('.')}.`],
    ['a malformed token', 'not-a-jwt'],
  ];

  rejected.forEach(([label, token]) => {
    it(`rejects ${label}`, () => {
      assert.throws(() => auth().verifySignedPayload(token), BigCommerceAuthError);
    });
  });
});
