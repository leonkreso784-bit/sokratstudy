import { describe, expect, it } from 'vitest';
import { createStudyVerifier } from '../src/study-auth';
import { issueSessionToken } from '../src/session-token';
import { setup } from './helpers';
import { b64u, fakeJwks, goodClaims, makeKey, sign } from './study-helpers';

const KEY = 'test-session-key-aaaaaaaaaaaaaaaa';

async function rig(sessionKey: string | null = KEY) {
  const k = await makeKey('k1');
  const t = await setup(undefined, { study: createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch }), ...(sessionKey ? { sessionKey } : {}) });
  const supa = (sub = 'u-1') => sign(k, goodClaims({ sub }));
  return { ...t, supa };
}
const exchange = async (t: Awaited<ReturnType<typeof rig>>, sub = 'u-1') => {
  const r = await t.call('POST', '/v1/session', undefined, await t.supa(sub));
  return r.json as { token: string; expiresAt: number };
};
const tamper = (tok: string, claims: Record<string, unknown>) => {
  const [pre, p, s] = tok.split('.') as [string, string, string];
  const body = { ...JSON.parse(atob(p.replace(/-/g, '+').replace(/_/g, '/'))), ...claims };
  return `${pre}.${b64u(JSON.stringify(body))}.${s}`;
};

describe('POST /v1/session', () => {
  it('issues a token that works as a bearer, with the expected shape', async () => {
    const t = await rig();
    const r = await t.call('POST', '/v1/session', undefined, await t.supa());
    expect(r.status).toBe(200);
    expect(r.json.token).toMatch(/^sa1\.[\w-]+\.[\w-]+$/);
    const payload = JSON.parse(atob(r.json.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    expect(payload).toMatchObject({ sub: 'u-1', aud: 'sokrat-api', cid: expect.any(String) });
    expect(payload.exp - payload.iat).toBe(900);
    expect(r.json.expiresAt).toBe(payload.exp * 1000);
    expect((await t.call('GET', '/v1/account', undefined, r.json.token)).json).toEqual({ hasRecoveryKey: false, studyLinked: true });
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, r.json.token)).status).toBe(200);
    expect(await t.db.query('SELECT 1 FROM account')).toHaveLength(1);
  });
  it('still honours merlin_enabled and the recovery-key rule', async () => {
    const t = await rig();
    const { token } = await exchange(t);
    expect((await t.call('GET', '/v1/merlin', undefined, token)).json).toEqual({ error: 'merlin_not_enabled' });
    expect((await t.call('POST', '/v1/account/recovery-key', undefined, token)).status).toBe(403);
  });
  it('honours a revoked invite like the Supabase path', async () => {
    const t = await rig();
    await t.db.query(`INSERT INTO invite (code_hash, label, revoked) VALUES ('h', 'x', true)`);
    await t.db.query(`INSERT INTO account (study_user_id, invite_hash) VALUES ('u-r', 'h')`);
    const { token } = await issueSessionToken(KEY, 'u-r', 'first-party');
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, token)).json).toEqual({ error: 'invite_revoked' });
  });
  it('rejects a session token on /v1/session (no self-renewal)', async () => {
    const t = await rig();
    const { token } = await exchange(t);
    expect((await t.call('POST', '/v1/session', undefined, token)).status).toBe(401);
  });
  it('rejects no token, an old-style session token and an invalid Supabase token', async () => {
    const t = await rig();
    expect((await t.call('POST', '/v1/session')).status).toBe(401);
    expect((await t.call('POST', '/v1/session', undefined, await t.newAccount())).status).toBe(403);
    expect((await t.call('POST', '/v1/session', undefined, (await t.supa()).slice(0, -4) + 'AAAA')).status).toBe(401);
  });
  it('answers 503 session_unavailable when SESSION_KEY is unset, and the Supabase token still works', async () => {
    const t = await rig(null);
    const tok = await t.supa();
    const r = await t.call('POST', '/v1/session', undefined, tok);
    expect(r.status).toBe(503);
    expect(r.json).toEqual({ error: 'session_unavailable' });
    expect((await t.call('GET', '/v1/account', undefined, tok)).status).toBe(200);
  });
  it('rejects session tokens when SESSION_KEY is unset', async () => {
    const t = await rig(null);
    const { token } = await issueSessionToken(KEY, 'u-1', 'first-party');
    expect((await t.call('GET', '/v1/account', undefined, token)).status).toBe(401);
  });
});

describe('session token verification', () => {
  it('rejects an expired token but allows 30 s of leeway', async () => {
    const t = await rig();
    const old = (ageS: number) => issueSessionToken(KEY, 'u-1', 'first-party', Date.now() - (900 + ageS) * 1000);
    expect((await t.call('GET', '/v1/account', undefined, (await old(10)).token)).status).toBe(200);
    expect((await t.call('GET', '/v1/account', undefined, (await old(120)).token)).status).toBe(401);
  });
  it('rejects a tampered payload', async () => {
    const t = await rig();
    const { token } = await exchange(t);
    expect((await t.call('GET', '/v1/account', undefined, tamper(token, { sub: 'admin' }))).status).toBe(401);
    expect((await t.call('GET', '/v1/account', undefined, tamper(token, { exp: 9999999999 }))).status).toBe(401);
  });
  it('rejects a token signed with another key', async () => {
    const t = await rig();
    const { token } = await issueSessionToken('another-key-bbbbbbbbbbbbbbbbbbbbbb', 'u-1', 'first-party');
    expect((await t.call('GET', '/v1/account', undefined, token)).status).toBe(401);
  });
  it('rejects a wrong aud even when correctly signed', async () => {
    const t = await rig();
    const iat = Math.floor(Date.now() / 1000);
    const p = b64u(JSON.stringify({ sub: 'u-1', aud: 'authenticated', iat, exp: iat + 900, cid: 'x' }));
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(p));
    expect((await t.call('GET', '/v1/account', undefined, `sa1.${p}.${b64u(mac)}`)).status).toBe(401);
  });
  it('rejects malformed sa1 tokens', async () => {
    const t = await rig();
    for (const bad of ['sa1.', 'sa1.abc', 'sa1.a.b.c', 'sa1..']) expect((await t.call('GET', '/v1/account', undefined, bad)).status).toBe(401);
  });

  it('never outlives the Supabase token it was exchanged for', async () => {
    const k = await makeKey('k1');
    const t = await setup(undefined, { study: createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch }), sessionKey: KEY });
    const soon = Math.floor(Date.now() / 1000) + 120;
    const r = await t.call('POST', '/v1/session', undefined, await sign(k, goodClaims({ sub: 'u-1', exp: soon })));
    expect(r.status).toBe(200);
    expect((r.json as { expiresAt: number }).expiresAt).toBe(soon * 1000);
  });
});
