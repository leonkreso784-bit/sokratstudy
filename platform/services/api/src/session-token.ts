/**
 * Short-lived API session tokens ("sa1."). The site exchanges its Supabase access token once for one of these, so the
 * Supabase token (which Supabase RLS accepts) never travels to this API again. Format:
 *   sa1.<base64url(payload JSON)>.<base64url(HMAC-SHA256(payload part))>
 * payload = { sub, aud: "sokrat-api", iat, exp, cid }. Key: Worker secret SESSION_KEY. Tokens are never logged.
 */

export const SESSION_PREFIX = 'sa1.';
export const SESSION_AUD = 'sokrat-api';
export const SESSION_TTL_S = 900;
const LEEWAY_S = 30;

const enc = new TextEncoder();

const b64u = (b: Uint8Array): string => {
  let s = '';
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const unb64u = (s: string): Uint8Array => {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '='));
  return Uint8Array.from(b, (ch) => ch.charCodeAt(0));
};

const importKey = (secret: string, usage: 'sign' | 'verify') =>
  crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [usage]);

export async function issueSessionToken(
  secret: string, sub: string, cid: string, nowMs: number = Date.now(), maxExp?: number,
): Promise<{ token: string; expiresAt: number }> {
  const iat = Math.floor(nowMs / 1000);
  // Never outlives the Supabase token it was exchanged for.
  const exp = Math.min(iat + SESSION_TTL_S, typeof maxExp === 'number' ? Math.floor(maxExp) : Infinity);
  const p = b64u(enc.encode(JSON.stringify({ sub, aud: SESSION_AUD, iat, exp, cid })));
  const mac = await crypto.subtle.sign('HMAC', await importKey(secret, 'sign'), enc.encode(p));
  return { token: `${SESSION_PREFIX}${p}.${b64u(new Uint8Array(mac))}`, expiresAt: exp * 1000 };
}

/** The sub and client id of a valid, unexpired session token, otherwise null. */
export async function verifySessionToken(
  secret: string, token: string, nowMs: number = Date.now(),
): Promise<{ sub: string; cid: string } | null> {
  try {
    if (!token.startsWith(SESSION_PREFIX)) return null;
    const parts = token.slice(SESSION_PREFIX.length).split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
    const [p, s] = parts as [string, string];
    const ok = await crypto.subtle.verify('HMAC', await importKey(secret, 'verify'), unb64u(s), enc.encode(p));
    if (!ok) return null;
    const payload: unknown = JSON.parse(new TextDecoder().decode(unb64u(p)));
    if (!payload || typeof payload !== 'object') return null;
    const { sub, aud, exp, cid } = payload as Record<string, unknown>;
    if (aud !== SESSION_AUD || typeof sub !== 'string' || !sub) return null;
    if (typeof exp !== 'number' || exp + LEEWAY_S < nowMs / 1000) return null;
    return { sub, cid: typeof cid === 'string' ? cid : 'first-party' };
  } catch {
    return null;
  }
}
