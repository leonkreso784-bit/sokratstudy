import { describe, expect, it } from 'vitest';
import { createStudyVerifier, STUDY_CLIENT_ID, STUDY_ISSUER } from '../src/study-auth';
import { b64u, fakeJwks, goodClaims, makeKey, nowS, sign } from './study-helpers';

describe('study token verification', () => {
  it('accepts a valid token and returns the sub', async () => {
    const k = await makeKey('k1');
    const v = createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch });
    expect(await v.verify(await sign(k, goodClaims()))).toBe('user-1');
  });
  it('accepts our client id as aud, also inside an array', async () => {
    const k = await makeKey('k1');
    const v = createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch });
    expect(await v.verify(await sign(k, goodClaims({ aud: STUDY_CLIENT_ID })))).toBe('user-1');
    expect(await v.verify(await sign(k, goodClaims({ aud: ['x', STUDY_CLIENT_ID] })))).toBe('user-1');
  });
  it('rejects an expired token but allows 60 s of leeway', async () => {
    const k = await makeKey('k1');
    const v = createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch });
    expect(await v.verify(await sign(k, goodClaims({ exp: nowS() - 30 })))).toBe('user-1');
    expect(await v.verify(await sign(k, goodClaims({ exp: nowS() - 120 })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ exp: undefined })))).toBeNull();
  });
  it('rejects a wrong issuer, a wrong audience and an empty or missing sub', async () => {
    const k = await makeKey('k1');
    const v = createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch });
    expect(await v.verify(await sign(k, goodClaims({ iss: `${STUDY_ISSUER}/` })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ iss: 'https://evil.example/auth/v1' })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ aud: 'other-client', client_id: 'other-client' })))).toBeNull();
    // Another app's token with the generic Supabase audience must not work here (open DCR).
    expect(await v.verify(await sign(k, goodClaims({ aud: 'authenticated', client_id: 'someone-elses-app' })))).toBeNull();
    // A first-party sokratstudy.com session (no client_id) is accepted; another OAuth client's token is not.
    expect(await v.verify(await sign(k, goodClaims({ aud: 'authenticated', client_id: undefined, session_id: 'sess-1' })))).toBe('user-1');
    // First-party needs a session_id; without it a token with no client_id is refused.
    expect(await v.verify(await sign(k, goodClaims({ aud: 'authenticated', client_id: undefined })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ aud: 'authenticated', client_id: undefined, session_id: '' })))).toBeNull();
    // A foreign client_id is refused even with a session_id.
    expect(await v.verify(await sign(k, goodClaims({ aud: 'authenticated', client_id: 'someone-elses-app', session_id: 'sess-1' })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ aud: 'authenticated', client_id: 'fe49bcb1-0026-4aba-a0e5-baced50ea738' })))).toBe('user-1');
    expect(await v.verify(await sign(k, goodClaims({ aud: undefined, client_id: undefined })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ sub: '' })))).toBeNull();
    expect(await v.verify(await sign(k, goodClaims({ sub: undefined })))).toBeNull();
  });
  it('rejects a wrong signature (another key, same kid, and a tampered payload)', async () => {
    const k = await makeKey('k1');
    const other = await makeKey('k1');
    const v = createStudyVerifier({ fetch: fakeJwks(() => [k]).fetch });
    expect(await v.verify(await sign(other, goodClaims()))).toBeNull();
    const [h, , s] = (await sign(k, goodClaims())).split('.');
    const forged = b64u(JSON.stringify(goodClaims({ sub: 'admin' })));
    expect(await v.verify(`${h}.${forged}.${s}`)).toBeNull();
  });
  it('rejects alg none and HS256', async () => {
    const k = await makeKey('k1');
    const f = fakeJwks(() => [k]);
    const v = createStudyVerifier({ fetch: f.fetch });
    const body = b64u(JSON.stringify(goodClaims()));
    const none = `${b64u(JSON.stringify({ alg: 'none', kid: 'k1' }))}.${body}.`;
    expect(await v.verify(none)).toBeNull();
    expect(await v.verify(none + 'AAAA')).toBeNull();
    const hs = `${b64u(JSON.stringify({ alg: 'HS256', typ: 'JWT', kid: 'k1' }))}.${body}.${b64u(new Uint8Array(32))}`;
    expect(await v.verify(hs)).toBeNull();
    expect(await v.verify(await sign(k, goodClaims(), { alg: 'HS256' }))).toBeNull();
    expect(f.state.fetches).toBe(0);
  });
  it('rejects garbage', async () => {
    const v = createStudyVerifier({ fetch: fakeJwks(() => []).fetch });
    for (const t of ['', 'abc', 'a.b.c', '....', 'x'.repeat(50)]) expect(await v.verify(t)).toBeNull();
  });
  it('refetches the JWKS for an unknown kid, caches otherwise, and rate limits refetching', async () => {
    const k1 = await makeKey('k1');
    const k2 = await makeKey('k2');
    let keys = [k1];
    const f = fakeJwks(() => keys);
    let t = 1_000_000_000_000;
    const v = createStudyVerifier({ fetch: f.fetch, now: () => t });
    expect(await v.verify(await sign(k1, goodClaims({ exp: t / 1000 + 3600 })))).toBe('user-1');
    expect(await v.verify(await sign(k1, goodClaims({ exp: t / 1000 + 3600 })))).toBe('user-1');
    expect(f.state.fetches).toBe(1);
    keys = [k1, k2];
    t += 30_000;
    expect(await v.verify(await sign(k2, goodClaims({ exp: t / 1000 + 3600 })))).toBe('user-1');
    expect(f.state.fetches).toBe(2);
    // a kid that does not exist anywhere: one refetch, then none inside the gap
    const ghost = await makeKey('ghost');
    t += 30_000;
    expect(await v.verify(await sign(ghost, goodClaims({ exp: t / 1000 + 3600 })))).toBeNull();
    expect(f.state.fetches).toBe(3);
    expect(await v.verify(await sign(ghost, goodClaims({ exp: t / 1000 + 3600 })))).toBeNull();
    expect(f.state.fetches).toBe(3);
    // the cache expires after an hour
    t += 3_700_000;
    await v.verify(await sign(k1, goodClaims({ exp: t / 1000 + 3600 })));
    expect(f.state.fetches).toBe(4);
  });
  it('answers null when the JWKS cannot be fetched', async () => {
    const k = await makeKey('k1');
    const v = createStudyVerifier({ fetch: async () => new Response('x', { status: 500 }) });
    expect(await v.verify(await sign(k, goodClaims()))).toBeNull();
  });
});

describe('JWKS fetching is bounded even when Supabase fails', () => {
  it('logins that arrive together after a cold start all pass, with a bounded number of fetches', async () => {
    const k = await makeKey('k1'), tok = await sign(k, goodClaims()), f = fakeJwks(() => [k]);
    const v = createStudyVerifier({ fetch: async (u) => { await new Promise((r) => setTimeout(r, 20)); return f.fetch(u); } });
    expect(await Promise.all(Array.from({ length: 5 }, () => v.verify(tok)))).toEqual(Array(5).fill('user-1'));
    let calls = 0;
    const down = createStudyVerifier({ fetch: async () => { calls++; await new Promise((r) => setTimeout(r, 20)); return new Response('', { status: 503 }); } });
    await Promise.all(Array.from({ length: 200 }, () => down.verify(tok)));
    expect(calls).toBeLessThanOrEqual(20);
  });
  it('a failing JWKS endpoint is asked at most once per gap, and old keys survive a failed refresh', async () => {
    let calls = 0;
    let t = 1_000_000;
    const v = createStudyVerifier({ now: () => t, fetch: async () => { calls++; return new Response('down', { status: 503 }); } });
    const k = await makeKey('k-unknown');
    const tok = await sign(k, goodClaims());
    for (let i = 0; i < 20; i++) expect(await v.verify(tok)).toBeNull();
    expect(calls).toBe(1);
    t += 11_000;
    await v.verify(tok);
    expect(calls).toBe(2);
  });
});

describe('stale keys fail closed', () => {
  it('keeps working through a short outage, then refuses once the keys are too old', async () => {
    const k = await makeKey('k1');
    let up = true;
    let t = Date.now();
    const jwks = fakeJwks(() => [k]);
    const v = createStudyVerifier({ now: () => t, fetch: async (u) => (up ? jwks.fetch(u as string) : new Response('down', { status: 503 })) });
    const tok = () => sign(k, goodClaims({ exp: Math.floor(t / 1000) + 3600 }));
    expect(await v.verify(await tok())).toBe('user-1');
    up = false;
    t += 2 * 3_600_000; // past the 1 h TTL, within the grace period
    expect(await v.verify(await tok())).toBe('user-1');
    t += 6 * 3_600_000; // past TTL + grace
    expect(await v.verify(await tok())).toBeNull();
  });
});
