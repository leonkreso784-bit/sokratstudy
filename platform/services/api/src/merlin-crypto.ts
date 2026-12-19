/**
 * AES-256-GCM for the Merlin secrets stored in merlin_link. The key is the Worker secret MERLIN_KEK (32 random bytes,
 * base64). The additional data binds a ciphertext to its account, kind and year, so a row copied to another account (or
 * kind or year) fails to decrypt. Error messages never carry the key, the plaintext or a ciphertext.
 */

export class MerlinKeyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MerlinKeyError';
  }
}

export class MerlinCryptoError extends Error {
  constructor() {
    super('merlin link cannot be decrypted');
    this.name = 'MerlinCryptoError';
  }
}

export interface SecretContext { accountId: string; kind: string; year: string }

const enc = new TextEncoder();

/** A JSON array is unambiguous whatever the fields contain, unlike a plain join with a separator. */
const aad = (c: SecretContext) => enc.encode(JSON.stringify([c.accountId, c.kind, c.year]));

function fromBase64(s: string): Uint8Array | null {
  try {
    const bin = atob(s.trim());
    return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  } catch {
    return null;
  }
}

export async function importKek(kekBase64: string | undefined): Promise<CryptoKey> {
  if (typeof kekBase64 !== 'string' || kekBase64.trim() === '') throw new MerlinKeyError('MERLIN_KEK is not set');
  const raw = fromBase64(kekBase64);
  if (!raw || raw.length !== 32) throw new MerlinKeyError('MERLIN_KEK must be 32 bytes, base64 encoded');
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

export async function encryptSecret(
  kekBase64: string | undefined, ctx: SecretContext, plaintext: string,
): Promise<{ ciphertext: Uint8Array; iv: Uint8Array }> {
  const key = await importKek(kekBase64);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(ctx) }, key, enc.encode(plaintext));
  return { ciphertext: new Uint8Array(ct), iv };
}

export async function decryptSecret(
  kekBase64: string | undefined, ctx: SecretContext, ciphertext: Uint8Array, iv: Uint8Array,
): Promise<string> {
  const key = await importKek(kekBase64);
  try {
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: aad(ctx) }, key, ciphertext);
    return new TextDecoder().decode(pt);
  } catch {
    throw new MerlinCryptoError();
  }
}
