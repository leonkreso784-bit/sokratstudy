import { describe, expect, it } from 'vitest';
import { sha256Hex } from '../src/auth';
import { createStudyVerifier } from '../src/study-auth';
import { setup } from './helpers';
import { fakeJwks, goodClaims, makeKey, sign } from './study-helpers';

async function study() {
  const k = await makeKey('k1');
  const v = createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch });
  const t = await setup(undefined, { study: v });
  const tokenFor = (sub: string) => sign(k, goodClaims({ sub }));
  return { ...t, tokenFor };
}

describe('Sokrat Study sign-in', () => {
  it('creates an account on first use, with no invite, and reuses it', async () => {
    const t = await study();
    const tok = await t.tokenFor('u-1');
    expect((await t.call('GET', '/v1/account', undefined, tok)).json).toEqual({ hasRecoveryKey: false, studyLinked: true });
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, tok)).status).toBe(200);
    expect((await t.db.query('SELECT 1 FROM account WHERE study_user_id = $1', ['u-1']))).toHaveLength(1);
    expect((await t.db.query('SELECT 1 FROM session'))).toHaveLength(0);
  });
  it('works when invites are required', async () => {
    const k = await makeKey('k1');
    const t = await setup(undefined, { invitesRequired: true, study: createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch }) });
    expect((await t.call('GET', '/v1/account', undefined, await sign(k, goodClaims()))).status).toBe(200);
  });
  it('rejects an invalid study token and still accepts old session tokens', async () => {
    const t = await study();
    const bad = (await t.tokenFor('u-1')).slice(0, -4) + 'AAAA';
    expect((await t.call('GET', '/v1/account', undefined, bad)).status).toBe(401);
    expect((await t.db.query('SELECT 1 FROM account'))).toHaveLength(0);
    const old = await t.newAccount();
    expect((await t.call('GET', '/v1/account', undefined, old)).json).toEqual({ hasRecoveryKey: false, studyLinked: false });
  });
  it('merlin_enabled still gates Merlin for study accounts', async () => {
    const t = await study();
    const tok = await t.tokenFor('u-1');
    expect((await t.call('GET', '/v1/merlin', undefined, tok)).json).toEqual({ error: 'merlin_not_enabled' });
    await t.db.query('UPDATE account SET merlin_enabled = true WHERE study_user_id = $1', ['u-1']);
    expect((await t.call('GET', '/v1/merlin', undefined, tok)).status).toBe(200);
  });
  it('a revoked invite only blocks accounts that have one', async () => {
    const t = await study();
    await t.db.query(`INSERT INTO invite (code_hash, label, revoked) VALUES ('h', 'x', true)`);
    await t.db.query(`INSERT INTO account (study_user_id, invite_hash) VALUES ('u-r', 'h')`);
    const tok = await t.tokenFor('u-r');
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, tok)).json).toEqual({ error: 'invite_revoked' });
    expect((await t.call('GET', '/v1/account', undefined, tok)).status).toBe(200);
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, await t.tokenFor('u-free'))).status).toBe(200);
  });
});

describe('POST /v1/account/link', () => {
  it('links the old account so its data carries over', async () => {
    const t = await study();
    const old = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, exams: [{ courseId: 'fmtu-pi-m1', at: '2026-12-20T08:00:00.000Z', updatedAt: '2026-11-18T08:00:00.000Z' }] }, old);
    const tok = await t.tokenFor('u-2');
    const r = await t.call('POST', '/v1/account/link', { studyToken: tok }, old);
    expect(r.status).toBe(200);
    expect(r.json).toEqual({ studyLinked: true });
    expect((await t.call('GET', '/v1/account', undefined, old)).json.studyLinked).toBe(true);
    const viaStudy = await t.call('POST', '/v1/sync', { cursor: 0 }, tok);
    expect(viaStudy.json.exams.map((e: { courseId: string }) => e.courseId)).toEqual(['fmtu-pi-m1']);
    expect((await t.db.query('SELECT 1 FROM account'))).toHaveLength(1);
    // idempotent
    expect((await t.call('POST', '/v1/account/link', { studyToken: tok }, old)).status).toBe(200);
  });
  it('409 already_linked when another account holds that study user, and changes nothing', async () => {
    const t = await study();
    const tok = await t.tokenFor('u-3');
    await t.call('GET', '/v1/account', undefined, tok); // creates the study account
    const old = await t.newAccount();
    const r = await t.call('POST', '/v1/account/link', { studyToken: tok }, old);
    expect(r.status).toBe(409);
    expect(r.json).toEqual({ error: 'already_linked' });
    const hash = await sha256Hex(old);
    const rows = await t.db.query<{ study_user_id: string | null }>(
      'SELECT a.study_user_id FROM account a JOIN session s ON s.account_id = a.id WHERE s.token_hash = $1', [hash]);
    expect(rows[0]!.study_user_id).toBeNull();
    expect((await t.db.query('SELECT 1 FROM account'))).toHaveLength(2);
  });
  it('409 when the old account is already linked to someone else', async () => {
    const t = await study();
    const old = await t.newAccount();
    expect((await t.call('POST', '/v1/account/link', { studyToken: await t.tokenFor('u-a') }, old)).status).toBe(200);
    expect((await t.call('POST', '/v1/account/link', { studyToken: await t.tokenFor('u-b') }, old)).status).toBe(409);
  });
  it('rejects a bad or missing study token and a missing session', async () => {
    const t = await study();
    const old = await t.newAccount();
    expect((await t.call('POST', '/v1/account/link', { studyToken: 'a.b.c' }, old)).status).toBe(401);
    expect((await t.call('POST', '/v1/account/link', {}, old)).status).toBe(401);
    expect((await t.call('POST', '/v1/account/link', { studyToken: await t.tokenFor('u-4') })).status).toBe(401);
  });
});
