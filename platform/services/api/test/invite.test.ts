import { describe, expect, it } from 'vitest';
import { sha256Hex } from '../src/auth';
import { newInviteCode, normalizeInviteCode } from '../src/invite';
import { setup, state } from './helpers';

/** Inserts an invite the way scripts/invites.ts does and returns the code a tester would type. */
async function addInvite(t: Awaited<ReturnType<typeof setup>>, label = 'veleri-01', maxUses = 1) {
  const code = newInviteCode();
  await t.db.query('INSERT INTO invite (code_hash, label, max_uses) VALUES ($1, $2, $3)', [await sha256Hex(code.replace('-', '')), label, maxUses]);
  return code;
}
const revoke = (t: Awaited<ReturnType<typeof setup>>, label: string) => t.db.query('UPDATE invite SET revoked = true WHERE label = $1', [label]);
const usesOf = async (t: Awaited<ReturnType<typeof setup>>) => (await t.db.query<{ uses: number }>('SELECT uses FROM invite'))[0]!.uses;

describe('invite codes', () => {
  it('are 8 unambiguous characters shown as XXXX-XXXX', () => {
    for (let i = 0; i < 200; i++) expect(newInviteCode()).toMatch(/^[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/);
    expect(new Set(Array.from({ length: 50 }, newInviteCode)).size).toBe(50);
  });
  it('normalize what people type and reject what cannot be a code', () => {
    expect(normalizeInviteCode(' ab cd-ef gh ')).toBe('ABCDEFGH');
    expect(normalizeInviteCode('abcd-efgh')).toBe('ABCDEFGH');
    expect(normalizeInviteCode('ABCD-EFG')).toBeNull();
    expect(normalizeInviteCode('ABCD-EFG0')).toBeNull();
    expect(normalizeInviteCode('ABCD-EFGO')).toBeNull();
  });
});

describe('POST /v1/invite/check', () => {
  it('accepts a valid code in any typing style without consuming a use', async () => {
    const t = await setup();
    const code = await addInvite(t);
    for (const typed of [code, code.toLowerCase(), code.replace('-', ' '), ` ${code.replace('-', '')} `]) {
      expect(await t.call('POST', '/v1/invite/check', { code: typed })).toMatchObject({ status: 200, json: { ok: true } });
    }
    expect(await usesOf(t)).toBe(0);
  });
  it('404s unknown, malformed, revoked and used up codes with the same body', async () => {
    const t = await setup();
    const revoked = await addInvite(t, 'revoked-01');
    await revoke(t, 'revoked-01');
    const spent = await addInvite(t, 'spent-01');
    await t.call('POST', '/v1/account', { invite: spent });
    for (const code of [newInviteCode(), 'nope', revoked, spent, 42, undefined]) {
      expect(await t.call('POST', '/v1/invite/check', { code })).toMatchObject({ status: 404, json: { error: 'invite_invalid' } });
    }
  });
});

describe('account creation with invites', () => {
  it('requires a valid invite when INVITES_REQUIRED, stores only its hash on the account', async () => {
    const t = await setup(undefined, { invitesRequired: true });
    const code = await addInvite(t);
    expect(await t.call('POST', '/v1/account')).toMatchObject({ status: 403, json: { error: 'invite_invalid' } });
    expect(await t.call('POST', '/v1/account', { invite: newInviteCode() })).toMatchObject({ status: 403, json: { error: 'invite_invalid' } });
    expect((await t.db.query('SELECT 1 FROM account')).length).toBe(0);
    const ok = await t.call('POST', '/v1/account', { invite: code.toLowerCase() });
    expect(ok.status).toBe(201);
    const [acc] = await t.db.query<{ invite_hash: string }>('SELECT invite_hash FROM account');
    expect(acc!.invite_hash).toBe(await sha256Hex(code.replace('-', '')));
    expect(await usesOf(t)).toBe(1);
  });
  it('counts uses and stops at max_uses', async () => {
    const t = await setup(undefined, { invitesRequired: true });
    const code = await addInvite(t, 'class-01', 2);
    expect((await t.call('POST', '/v1/account', { invite: code })).status).toBe(201);
    expect((await t.call('POST', '/v1/account', { invite: code })).status).toBe(201);
    expect((await t.call('POST', '/v1/account', { invite: code })).status).toBe(403);
    expect(await usesOf(t)).toBe(2);
    expect((await t.db.query('SELECT 1 FROM account')).length).toBe(2);
  });
  it('is race safe: parallel signups on a one-use code create exactly one account', async () => {
    const t = await setup(undefined, { invitesRequired: true });
    const code = await addInvite(t);
    const res = await Promise.all(Array.from({ length: 5 }, () => t.call('POST', '/v1/account', { invite: code })));
    expect(res.filter((r) => r.status === 201)).toHaveLength(1);
    expect(res.filter((r) => r.status === 403)).toHaveLength(4);
    expect(await usesOf(t)).toBe(1);
    expect((await t.db.query('SELECT 1 FROM account')).length).toBe(1);
  });
  it('rejects a revoked invite', async () => {
    const t = await setup(undefined, { invitesRequired: true });
    const code = await addInvite(t);
    await revoke(t, 'veleri-01');
    expect((await t.call('POST', '/v1/account', { invite: code })).status).toBe(403);
  });
  it('when not required: no invite is fine, a valid one is recorded, a wrong one is refused', async () => {
    const t = await setup();
    const code = await addInvite(t);
    expect((await t.call('POST', '/v1/account')).status).toBe(201);
    expect((await t.call('POST', '/v1/account', { invite: 'WRONG-CODE' })).status).toBe(403);
    expect((await t.call('POST', '/v1/account', { invite: code })).status).toBe(201);
    expect(await t.db.query('SELECT 1 FROM account WHERE invite_hash IS NOT NULL')).toHaveLength(1);
    expect(await usesOf(t)).toBe(1);
  });
});

describe('revoked invites', () => {
  it('block authed routes and restore, but only for accounts of that invite', async () => {
    const t = await setup(undefined, { invitesRequired: true });
    const code = await addInvite(t, 'veleri-01', 2);
    const other = await addInvite(t, 'veleri-02');
    const tester = (await t.call('POST', '/v1/account', { invite: code })).json.token as string;
    const friend = (await t.call('POST', '/v1/account', { invite: other })).json.token as string;
    const key = (await t.call('POST', '/v1/account/recovery-key', undefined, tester)).json.key as string;
    expect((await t.call('POST', '/v1/sync', { cursor: 0, states: [state('fmtu-pi-m1::q1', 8)] }, tester)).status).toBe(200);

    await revoke(t, 'veleri-01');
    expect(await t.call('POST', '/v1/sync', { cursor: 0 }, tester)).toMatchObject({ status: 403, json: { error: 'invite_revoked' } });
    expect(await t.call('POST', '/v1/account/restore', { key })).toMatchObject({ status: 403, json: { error: 'invite_revoked' } });
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, friend)).status).toBe(200);
    // Erasure still works for the revoked tester: they can read and delete their own account.
    expect((await t.call('GET', '/v1/account', undefined, tester)).status).toBe(200);
    expect((await t.call('DELETE', '/v1/account', undefined, tester)).status).toBeLessThan(300);
    expect((await t.call('GET', '/v1/account', undefined, tester)).status).toBe(401);
  });
  it('accounts without an invite (made before the beta) keep working and can restore', async () => {
    const t = await setup(undefined, { invitesRequired: true });
    // Pre-beta account: inserted directly, since signup now needs an invite.
    const [row] = await t.db.query<{ id: string }>('INSERT INTO account DEFAULT VALUES RETURNING id');
    const token = 'o'.repeat(43);
    await t.db.query('INSERT INTO session (token_hash, account_id) VALUES ($1, $2)', [await sha256Hex(token), row!.id]);
    await revoke(t, 'nothing-matches');
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, token)).status).toBe(200);
    const key = (await t.call('POST', '/v1/account/recovery-key', undefined, token)).json.key as string;
    expect((await t.call('POST', '/v1/account/restore', { key })).status).toBe(200);
  });
});
