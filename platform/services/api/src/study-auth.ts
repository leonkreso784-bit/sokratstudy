/**
 * Verifies a Sokrat Study (Supabase Auth) access token: ES256 against the project's JWKS, checked with WebCrypto.
 * Claims assumed (Supabase OAuth 2.1 server tokens): iss = the issuer URL, sub = the user id, exp, and aud either
 * "authenticated" (Supabase's default for user tokens) or our OAuth client id. aud may be a string or an array.
 * Tokens are never logged.
 */

/** Set at build time by wrangler.staging.jsonc only. Not a Worker var, so no setting can change whom production trusts. */
declare const __STAGING_STUDY_ISSUER__: string | undefined;
export const STUDY_ISSUER = typeof __STAGING_STUDY_ISSUER__ === 'string'
  ? __STAGING_STUDY_ISSUER__ : 'https://naxjubnedhrbhsuasayu.supabase.co/auth/v1';
export const STUDY_CLIENT_ID = '9725c1f0-745e-466b-8521-b462dd13b70d';
/** Our OAuth clients on Leon's Supabase: the web app and the phone app ("Sokrat (mobilna aplikacija)", 16 Dec 2026). */
export const STUDY_CLIENT_IDS: readonly string[] = [STUDY_CLIENT_ID, 'fe49bcb1-0026-4aba-a0e5-baced50ea738'];

const JWKS_TTL_MS = 3_600_000;
/** An unknown kid refetches the JWKS, but at most this often, so a forged kid cannot make us hammer Supabase. */
const REFETCH_GAP_MS = 10_000;
const MAX_COLD_FETCHES = 20;
const LEEWAY_S = 60;
/** Cached keys survive a JWKS outage this long past their TTL, then verification fails closed. */
const MAX_STALE_MS = 6 * 3_600_000;

export type StudyFetch = (url: string, init?: RequestInit) => Promise<Response>;

export interface StudyVerifierOptions {
  fetch?: StudyFetch;
  now?: () => number;
  issuer?: string;
  clientId?: string;
  /** Overrides the accepted client ids (tests). */
  clientIds?: readonly string[];
}

export interface StudyVerifier {
  /** The Supabase user id (`sub`) for a valid token, otherwise null. */
  verify(token: string): Promise<string | null>;
  /** Like verify, but also the OAuth client id ("first-party" for the site's own login). */
  verifyClaims?(token: string): Promise<{ sub: string; cid: string; exp: number } | null>;
}

/** Cheap shape test: three non-empty dot separated base64url parts. Session tokens never contain a dot. */
export const looksLikeJwt = (t: string): boolean => /^[\w-]+\.[\w-]+\.[\w-]+$/.test(t);

const b64urlBytes = (s: string): Uint8Array => {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '='));
  return Uint8Array.from(b, (ch) => ch.charCodeAt(0));
};
const b64urlJson = (s: string): Record<string, unknown> | null => {
  try {
    const v: unknown = JSON.parse(new TextDecoder().decode(b64urlBytes(s)));
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
};

interface Jwk { kid?: string; kty?: string; crv?: string; alg?: string; use?: string; x?: string; y?: string }

export function createStudyVerifier(opts: StudyVerifierOptions = {}): StudyVerifier {
  const doFetch: StudyFetch = opts.fetch ?? ((u, i) => fetch(u, i));
  const now = opts.now ?? Date.now;
  const issuer = opts.issuer ?? STUDY_ISSUER;
  const clientIds = opts.clientIds ?? (opts.clientId ? [opts.clientId] : STUDY_CLIENT_IDS);
  let keys: { at: number; byKid: Map<string, CryptoKey> } | undefined;
  let lastFetch = -Infinity;
  let inFlight = 0;

  /**
   * Fetches the JWKS at most once per REFETCH_GAP_MS, success or not; a failed refresh keeps the old keys.
   * Right after a cold start there are no keys yet: requests that arrive during the first fetch make their own (a few
   * at most), or they would be refused with a valid token. They must not wait for the first one's promise: a Worker
   * cannot await another request's I/O.
   */
  async function load(): Promise<void> {
    const coldStart = !keys && inFlight > 0 && inFlight < MAX_COLD_FETCHES;
    if (now() - lastFetch < REFETCH_GAP_MS && !coldStart) return;
    lastFetch = now();
    inFlight++;
    try {
      const res = await doFetch(`${issuer}/.well-known/jwks.json`);
      if (!res.ok) return;
      const body = (await res.json()) as { keys?: Jwk[] };
      const byKid = new Map<string, CryptoKey>();
      for (const k of body.keys ?? []) {
        if (!k.kid || k.kty !== 'EC' || k.crv !== 'P-256' || (k.alg && k.alg !== 'ES256') || (k.use && k.use !== 'sig')) continue;
        byKid.set(k.kid, await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: k.x, y: k.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']));
      }
      keys = { at: now(), byKid };
    } catch {
      // Unreachable or malformed: keep whatever keys we had.
    } finally {
      inFlight--;
    }
  }

  async function keyFor(kid: string): Promise<CryptoKey | null> {
    if (!keys || now() - keys.at > JWKS_TTL_MS || !keys.byKid.has(kid)) await load();
    if (!keys || now() - keys.at > JWKS_TTL_MS + MAX_STALE_MS) return null;
    return keys.byKid.get(kid) ?? null;
  }

  async function check(token: string): Promise<{ sub: string; cid: string; exp: number } | null> {
    {
      try {
        const parts = token.split('.');
        if (parts.length !== 3 || !looksLikeJwt(token)) return null;
        const [h, p, s] = parts as [string, string, string];
        const header = b64urlJson(h);
        // Only ES256. "none", HS256 and everything else are refused before any key is touched.
        if (!header || header.alg !== 'ES256' || typeof header.kid !== 'string') return null;
        const payload = b64urlJson(p);
        if (!payload) return null;
        const key = await keyFor(header.kid);
        if (!key) return null;
        const sig = b64urlBytes(s);
        if (sig.length !== 64) return null;
        const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, sig, new TextEncoder().encode(`${h}.${p}`));
        if (!ok) return null;
        if (payload.iss !== issuer) return null;
        if (typeof payload.exp !== 'number' || payload.exp + LEEWAY_S < now() / 1000) return null;
        if (typeof payload.nbf === 'number' && payload.nbf - LEEWAY_S > now() / 1000) return null;
        // Accepted, as explicit branches:
        //  1. An OAuth token: client_id is present and is one of OUR clients (web app, phone app).
        //  2. A token with no client_id whose aud is one of our client ids.
        //  3. First-party sokratstudy.com session (Leon's own login): aud "authenticated", no client_id, and a
        //     session_id claim, which Supabase writes into every user session token.
        // Refused: any token with a client_id that is not ours. Supabase's DCR is open, so a third-party app the
        // student signed in to must not read their Merlin data here. Rejections log claim NAMES only, never values.
        const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
        const cid = payload.client_id;
        let ours: boolean;
        if (cid !== undefined) ours = typeof cid === 'string' && clientIds.includes(cid);
        else if (aud.some((a) => typeof a === 'string' && clientIds.includes(a))) ours = true;
        else ours = aud.includes('authenticated') && typeof payload.session_id === 'string' && payload.session_id.length > 0;
        if (!ours) {
          console.error('study token: not our client', Object.keys(payload).sort().join(','));
          return null;
        }
        return typeof payload.sub === 'string' && payload.sub.length > 0
          ? { sub: payload.sub, cid: typeof cid === 'string' ? cid : 'first-party', exp: payload.exp }
          : null;
      } catch {
        // JWKS unreachable or malformed input: not verified.
        return null;
      }
    }
  }

  return {
    verify: async (token) => (await check(token))?.sub ?? null,
    verifyClaims: check,
  };
}
