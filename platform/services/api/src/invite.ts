/** Beta invite codes: 8 characters shown as XXXX-XXXX. Stored only as SHA-256 hex (sha256Hex of the normalized code). */

/** Digits 2-9 and letters without I, L, O: nothing that looks like 0 or 1 when read aloud or off a screen. 31 symbols. */
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const LENGTH = 8;

export function newInviteCode(): string {
  let s = '';
  // Rejection sampling: a plain `% 31` on a byte would make the first symbols slightly likelier.
  const limit = 256 - (256 % ALPHABET.length);
  while (s.length < LENGTH) {
    for (const b of crypto.getRandomValues(new Uint8Array(LENGTH))) {
      if (b < limit && s.length < LENGTH) s += ALPHABET[b % ALPHABET.length];
    }
  }
  return `${s.slice(0, 4)}-${s.slice(4)}`;
}

/** What a person types: any case, spaces or dashes. Null when it cannot be a code, so no query is spent on it. */
export function normalizeInviteCode(input: string): string | null {
  const c = input.toUpperCase().replace(/[\s-]/g, '');
  if (c.length !== LENGTH) return null;
  for (const ch of c) if (!ALPHABET.includes(ch)) return null;
  return c;
}
