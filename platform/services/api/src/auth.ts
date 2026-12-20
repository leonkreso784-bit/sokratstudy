/** Session tokens (32 random bytes, base64url) and recovery keys (20 Crockford base32 chars, 100 bits). Both are
 * stored only as SHA-256 hex: they are random enough that a slow hash adds nothing. */

const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

export async function sha256Hex(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function newToken(): string {
  const b = crypto.getRandomValues(new Uint8Array(32));
  let s = '';
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** 20 chars, shown to the user as XXXXX-XXXXX-XXXXX-XXXXX. */
export function newRecoveryKey(): string {
  const b = crypto.getRandomValues(new Uint8Array(20));
  return [...b].map((x) => CROCKFORD[x & 31]).join('');
}

export const formatRecoveryKey = (k: string): string => k.match(/.{1,5}/g)!.join('-');

/** Accepts what a person types: any case, spaces or dashes, O for 0, I or L for 1. Null when it cannot be a key. */
export function normalizeRecoveryKey(input: string): string | null {
  const k = input.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  if (k.length !== 20) return null;
  for (const ch of k) if (!CROCKFORD.includes(ch)) return null;
  return k;
}
