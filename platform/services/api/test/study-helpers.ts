import { expect } from 'vitest';
import { STUDY_CLIENT_ID, STUDY_ISSUER } from '../src/study-auth';

export const b64u = (b: ArrayBuffer | Uint8Array | string) => {
  const u = typeof b === 'string' ? new TextEncoder().encode(b) : new Uint8Array(b);
  let s = '';
  for (const x of u) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

export async function makeKey(kid: string) {
  const pair = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid, alg: 'ES256', use: 'sig' };
  return { kid, priv: pair.privateKey, jwk };
}
type Key = Awaited<ReturnType<typeof makeKey>>;

export async function sign(key: Key, claims: Record<string, unknown>, header: Record<string, unknown> = {}) {
  const h = b64u(JSON.stringify({ alg: 'ES256', typ: 'JWT', kid: key.kid, ...header }));
  const p = b64u(JSON.stringify(claims));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key.priv, new TextEncoder().encode(`${h}.${p}`));
  return `${h}.${p}.${b64u(sig)}`;
}

export const nowS = () => Math.floor(Date.now() / 1000);
export const goodClaims = (over: Record<string, unknown> = {}) => ({
  iss: STUDY_ISSUER, sub: 'user-1', aud: 'authenticated', client_id: STUDY_CLIENT_ID, exp: nowS() + 3600, ...over,
});

/** A verifier whose JWKS is served by a fake fetch; `fetches` counts the JWKS requests. */
export function fakeJwks(keys: () => Key[]) {
  const state = { fetches: 0 };
  const fetch = async (url: string) => {
    expect(url).toBe(`${STUDY_ISSUER}/.well-known/jwks.json`);
    state.fetches++;
    return new Response(JSON.stringify({ keys: keys().map((k) => k.jwk) }), { status: 200 });
  };
  return { state, fetch };
}

