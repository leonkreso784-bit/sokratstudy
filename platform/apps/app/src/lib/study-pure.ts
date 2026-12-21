/**
 * Pure parts of "Prijava sa Sokrat Study računom" (PKCE, callback checking, token expiry). No imports, so node can
 * test them. The flow itself (browser, token endpoint, secure storage) is in study-login.ts.
 */
export const STUDY_ISSUER = 'https://naxjubnedhrbhsuasayu.supabase.co/auth/v1';
export const STUDY_CLIENT_ID = 'fe49bcb1-0026-4aba-a0e5-baced50ea738';
export const STUDY_REDIRECT = 'sokrat://auth';
export const STUDY_SCOPE = 'openid email offline_access';
export const AUTHORIZE_URL = `${STUDY_ISSUER}/oauth/authorize`;
export const TOKEN_URL = `${STUDY_ISSUER}/oauth/token`;

/** Refresh when the access token has less than this left. */
export const REFRESH_SKEW_MS = 60_000;

export interface StudyTokens { access: string; refresh: string; expiresAt: number }

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

/** base64url without padding. Dependency free so it runs in Hermes and in node. */
export function b64url(bytes: Uint8Array): string {
  let out = '';
  let i = 0;
  for (; i + 2 < bytes.length; i += 3) {
    const n = (bytes[i]! << 16) | (bytes[i + 1]! << 8) | bytes[i + 2]!;
    out += ALPHABET[(n >> 18) & 63]! + ALPHABET[(n >> 12) & 63]! + ALPHABET[(n >> 6) & 63]! + ALPHABET[n & 63]!;
  }
  if (i + 1 === bytes.length) {
    const n = bytes[i]! << 16;
    out += ALPHABET[(n >> 18) & 63]! + ALPHABET[(n >> 12) & 63]!;
  } else if (i + 2 === bytes.length) {
    const n = (bytes[i]! << 16) | (bytes[i + 1]! << 8);
    out += ALPHABET[(n >> 18) & 63]! + ALPHABET[(n >> 12) & 63]! + ALPHABET[(n >> 6) & 63]!;
  }
  return out;
}

/** 64 random bytes as base64url: 86 characters, inside RFC 7636's 43 to 128. */
export const verifierFrom = (random64: Uint8Array): string => b64url(random64);
export const stateFrom = (random24: Uint8Array): string => b64url(random24);
/** S256 code challenge from the SHA-256 digest of the verifier. */
export const challengeFromDigest = (digest: Uint8Array): string => b64url(digest);

export type CallbackCheck =
  | { kind: 'none' }
  | { kind: 'error' }
  | { kind: 'code'; code: string };

function queryOf(url: string): URLSearchParams {
  const hash = url.indexOf('#');
  const noHash = hash >= 0 ? url.slice(0, hash) : url;
  const q = noHash.indexOf('?');
  return new URLSearchParams(q >= 0 ? noHash.slice(q + 1) : '');
}

/** Reads code and state (or error) from the return URL and compares state with the one we made. */
export function checkCallback(url: string, expectedState: string | null): CallbackCheck {
  const q = queryOf(url);
  if (q.has('error')) return { kind: 'error' };
  const code = q.get('code');
  const state = q.get('state');
  if (code === null && state === null) return { kind: 'none' };
  if (!code || !state || !expectedState || state.length !== expectedState.length) return { kind: 'error' };
  let diff = 0;
  for (let i = 0; i < state.length; i++) diff |= state.charCodeAt(i) ^ expectedState.charCodeAt(i);
  return diff === 0 ? { kind: 'code', code } : { kind: 'error' };
}

export const isExpiring = (expiresAt: number, now: number, skewMs = REFRESH_SKEW_MS): boolean => now >= expiresAt - skewMs;

/** Turns a token endpoint answer into stored tokens. Null when it lacks an access token. */
export function tokensFromResponse(json: unknown, now: number, previousRefresh = ''): StudyTokens | null {
  const j = (json ?? {}) as { access_token?: unknown; refresh_token?: unknown; expires_in?: unknown };
  if (typeof j.access_token !== 'string' || !j.access_token) return null;
  const expiresIn = typeof j.expires_in === 'number' && j.expires_in > 0 ? j.expires_in : 3600;
  const refresh = typeof j.refresh_token === 'string' && j.refresh_token ? j.refresh_token : previousRefresh;
  return { access: j.access_token, refresh, expiresAt: now + expiresIn * 1000 };
}

/** The email claim of an access token, for display only (the server never trusts it). */
export function emailFromAccessToken(access: string): string | null {
  const part = access.split('.')[1];
  if (!part) return null;
  try {
    const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
    const json = decodeURIComponent(Array.from(bin, (ch) => '%' + ch.charCodeAt(0).toString(16).padStart(2, '0')).join(''));
    const p = JSON.parse(json) as { email?: unknown };
    return typeof p.email === 'string' ? p.email : null;
  } catch {
    return null;
  }
}
