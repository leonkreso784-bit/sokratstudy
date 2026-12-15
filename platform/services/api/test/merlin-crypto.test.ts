import { describe, expect, it } from 'vitest';
import { decryptSecret, encryptSecret, MerlinCryptoError, MerlinKeyError } from '../src/merlin-crypto';
import { TEST_KEK } from './helpers';

const ctx = { accountId: '11111111-1111-1111-1111-111111111111', kind: 'calendar', year: '2026-2027' };

describe('merlin-crypto', () => {
  it('round-trips and uses a fresh iv per write', async () => {
    const a = await encryptSecret(TEST_KEK, ctx, 'https://moodle.srce.hr/secret');
    const b = await encryptSecret(TEST_KEK, ctx, 'https://moodle.srce.hr/secret');
    expect(a.iv).toHaveLength(12);
    expect(Buffer.from(a.iv).equals(Buffer.from(b.iv))).toBe(false);
    expect(Buffer.from(a.ciphertext).toString('latin1')).not.toContain('moodle');
    expect(await decryptSecret(TEST_KEK, ctx, a.ciphertext, a.iv)).toBe('https://moodle.srce.hr/secret');
  });
  it('fails for another account, kind or year', async () => {
    const a = await encryptSecret(TEST_KEK, ctx, 's');
    for (const other of [
      { ...ctx, accountId: '22222222-2222-2222-2222-222222222222' }, { ...ctx, kind: 'token' }, { ...ctx, year: '2025-2026' },
    ]) {
      await expect(decryptSecret(TEST_KEK, other, a.ciphertext, a.iv)).rejects.toBeInstanceOf(MerlinCryptoError);
    }
  });
  it('does not confuse fields that join to the same string', async () => {
    const a = await encryptSecret(TEST_KEK, { accountId: 'a', kind: 'bc', year: 'd' }, 's');
    await expect(decryptSecret(TEST_KEK, { accountId: 'ab', kind: 'c', year: 'd' }, a.ciphertext, a.iv)).rejects.toBeInstanceOf(MerlinCryptoError);
  });
  it('fails for a tampered ciphertext, a tampered iv and another key', async () => {
    const a = await encryptSecret(TEST_KEK, ctx, 'secret');
    const bad = new Uint8Array(a.ciphertext);
    bad[0] = bad[0]! ^ 1;
    await expect(decryptSecret(TEST_KEK, ctx, bad, a.iv)).rejects.toBeInstanceOf(MerlinCryptoError);
    const iv = new Uint8Array(a.iv);
    iv[0] = iv[0]! ^ 1;
    await expect(decryptSecret(TEST_KEK, ctx, a.ciphertext, iv)).rejects.toBeInstanceOf(MerlinCryptoError);
    await expect(decryptSecret(Buffer.alloc(32, 9).toString('base64'), ctx, a.ciphertext, a.iv)).rejects.toBeInstanceOf(MerlinCryptoError);
  });
  it('throws a clear error for a missing or wrong-length key, without echoing it', async () => {
    await expect(encryptSecret(undefined, ctx, 's')).rejects.toThrow('MERLIN_KEK is not set');
    await expect(encryptSecret('', ctx, 's')).rejects.toBeInstanceOf(MerlinKeyError);
    const short = Buffer.alloc(16, 1).toString('base64');
    const err = await encryptSecret(short, ctx, 's').catch((e: Error) => e);
    expect(err).toBeInstanceOf(MerlinKeyError);
    expect((err as Error).message).toContain('32 bytes');
    expect((err as Error).message).not.toContain(short);
    await expect(encryptSecret('not base64 !!!', ctx, 's')).rejects.toBeInstanceOf(MerlinKeyError);
  });
});
