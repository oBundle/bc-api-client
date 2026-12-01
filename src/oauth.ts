import { createHmac, timingSafeEqual } from 'node:crypto';
import { BigCommerceAuthError } from './errors.ts';

export interface AppAuthOptions {
  clientId: string;
  clientSecret: string;
  /** The Auth Callback URL registered for the app in the Developer Portal. */
  redirectUri: string;
  /** Defaults to `https://login.bigcommerce.com`. */
  loginUrl?: string;
  /** Allowed clock drift when checking `exp` and `nbf`, in seconds. Defaults to 60. */
  clockToleranceSec?: number;
  fetch?: typeof globalThis.fetch;
}

/** Query parameters BigCommerce sends to the Auth Callback URL when a merchant installs the app. */
export interface AuthCallbackQuery {
  code: string;
  scope: string;
  context: string;
}

export interface AccessTokenResponse {
  access_token: string;
  scope: string;
  user: { id: number; username: string; email: string };
  context: string;
  account_uuid: string;
  /** Parsed from `context` (`stores/{store_hash}`). */
  storeHash: string;
}

/** Claims in the `signed_payload_jwt` sent to the Load, Uninstall, and Remove User callbacks. */
export interface SignedPayloadClaims {
  aud: string;
  iss: string;
  iat: number;
  nbf: number;
  exp: number;
  jti: string;
  sub: string;
  user: { id: number; email: string; locale?: string };
  owner: { id: number; email: string };
  url: string;
  channel_id: number | null;
  /** Parsed from `sub` (`stores/{store_hash}`). */
  storeHash: string;
}

export interface AppAuth {
  /** Exchanges the temporary code from the Auth Callback for a permanent store access token. */
  exchangeCode(query: AuthCallbackQuery | URLSearchParams | Record<string, unknown>): Promise<AccessTokenResponse>;
  /** Verifies a `signed_payload_jwt` from the Load, Uninstall, or Remove User callback and returns its claims. */
  verifySignedPayload(signedPayloadJwt: string): SignedPayloadClaims;
}

export function storeHashFromContext(context: string): string {
  const match = /^stores\/([^/]+)$/.exec(context);
  if (!match?.[1]) {
    throw new BigCommerceAuthError(`Expected "stores/{store_hash}", received "${context}"`);
  }
  return match[1];
}

function readParam(query: URLSearchParams | Record<string, unknown>, name: keyof AuthCallbackQuery): string {
  const value = query instanceof URLSearchParams ? query.get(name) : query[name];
  if (typeof value !== 'string' || value.length === 0) {
    throw new BigCommerceAuthError(`Auth callback is missing the "${name}" query parameter`);
  }
  return value;
}

function decodeSegment(segment: string, label: string): Record<string, any> {
  try {
    return JSON.parse(Buffer.from(segment, 'base64url').toString('utf8'));
  } catch {
    throw new BigCommerceAuthError(`Signed payload JWT has a malformed ${label}`);
  }
}

export function createAppAuth(options: AppAuthOptions): AppAuth {
  if (!options.clientId || !options.clientSecret || !options.redirectUri) {
    throw new TypeError('createAppAuth requires clientId, clientSecret, and redirectUri');
  }
  const fetchImpl = options.fetch ?? globalThis.fetch;
  const loginUrl = (options.loginUrl ?? 'https://login.bigcommerce.com').replace(/\/$/, '');
  const tolerance = options.clockToleranceSec ?? 60;

  async function exchangeCode(query: AuthCallbackQuery | URLSearchParams | Record<string, unknown>): Promise<AccessTokenResponse> {
    const params = query as URLSearchParams | Record<string, unknown>;
    const response = await fetchImpl(`${loginUrl}/oauth2/token`, {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({
        client_id: options.clientId,
        client_secret: options.clientSecret,
        code: readParam(params, 'code'),
        scope: readParam(params, 'scope'),
        context: readParam(params, 'context'),
        grant_type: 'authorization_code',
        redirect_uri: options.redirectUri,
      }),
    });
    const text = await response.text();
    if (!response.ok) {
      throw new BigCommerceAuthError(`Token exchange failed with ${response.status}: ${text.slice(0, 200)}`);
    }
    const token = JSON.parse(text) as Omit<AccessTokenResponse, 'storeHash'>;
    if (typeof token.access_token !== 'string') {
      throw new BigCommerceAuthError('Token exchange response did not include an access_token');
    }
    return { ...token, storeHash: storeHashFromContext(token.context) };
  }

  function verifySignedPayload(signedPayloadJwt: string): SignedPayloadClaims {
    const segments = typeof signedPayloadJwt === 'string' ? signedPayloadJwt.split('.') : [];
    if (segments.length !== 3) {
      throw new BigCommerceAuthError('Signed payload JWT must have three segments');
    }
    const [header, payload, signature] = segments as [string, string, string];

    if (decodeSegment(header, 'header').alg !== 'HS256') {
      throw new BigCommerceAuthError('Signed payload JWT must use HS256');
    }
    const expected = createHmac('sha256', options.clientSecret).update(`${header}.${payload}`).digest();
    const actual = Buffer.from(signature, 'base64url');
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
      throw new BigCommerceAuthError('Signed payload JWT signature is invalid');
    }

    const claims = decodeSegment(payload, 'payload');
    const now = Math.floor(Date.now() / 1000);
    if (claims.aud !== options.clientId) {
      throw new BigCommerceAuthError('Signed payload JWT was issued for a different app');
    }
    if (claims.iss !== 'bc') {
      throw new BigCommerceAuthError('Signed payload JWT was not issued by BigCommerce');
    }
    if (typeof claims.exp !== 'number' || claims.exp + tolerance < now) {
      throw new BigCommerceAuthError('Signed payload JWT has expired');
    }
    if (typeof claims.nbf === 'number' && claims.nbf - tolerance > now) {
      throw new BigCommerceAuthError('Signed payload JWT is not valid yet');
    }
    return { ...(claims as Omit<SignedPayloadClaims, 'storeHash'>), storeHash: storeHashFromContext(String(claims.sub)) };
  }

  return { exchangeCode, verifySignedPayload };
}
