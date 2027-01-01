import { describe, expect, it } from 'vitest';
import { normalizeRecoveryKey } from '../src/auth';
import { PAGE } from '../src/sync';
import { RETENTION_SQL } from '../src/retention';
import { iso, log, setup, state } from './helpers';

const A = 'fmtu-pi-m1::q1';
const B = 'fmtu-pi-m1::q2';

describe('accounts', () => {
  it('creates an anonymous account and stores only the token hash', async () => {
    const t = await setup();
    const token = await t.newAccount();
    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/);
    const rows = await t.db.query<{ token_hash: string }>('SELECT token_hash FROM session');
    expect(rows).toHaveLength(1);
    expect(rows[0]!.token_hash).not.toContain(token);
    expect(rows[0]!.token_hash).toMatch(/^[0-9a-f]{64}$/);
  });
  it('rejects missing and wrong tokens', async () => {
    const t = await setup();
    expect((await t.call('POST', '/v1/sync', { cursor: 0 })).status).toBe(401);
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, 'x'.repeat(43))).status).toBe(401);
  });
  it('recovery key restores the account on another phone; a new key replaces the old', async () => {
    const t = await setup();
    const phone1 = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8)] }, phone1);
    const { json: k1 } = await t.call('POST', '/v1/account/recovery-key', undefined, phone1);
    expect(k1.key).toMatch(/^[0-9A-Z]{5}(-[0-9A-Z]{5}){3}$/);
    expect((await t.call('GET', '/v1/account', undefined, phone1)).json).toEqual({ hasRecoveryKey: true, studyLinked: false });

    const typed = k1.key.toLowerCase().replace(/-/g, ' ');
    const r = await t.call('POST', '/v1/account/restore', { key: typed });
    expect(r.status).toBe(200);
    const pulled = await t.call('POST', '/v1/sync', { cursor: 0 }, r.json.token);
    expect(pulled.json.states.map((s: { cardId: string }) => s.cardId)).toEqual([A]);

    await t.call('POST', '/v1/account/recovery-key', undefined, phone1);
    expect((await t.call('POST', '/v1/account/restore', { key: k1.key })).status).toBe(404);
    // the new key signed out the phone restored with the old one, not the phone that asked for it
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, r.json.token)).status).toBe(401);
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, phone1)).status).toBe(200);
  });
  it('restore with garbage gives 400 and an unknown key 404, with no detail', async () => {
    const t = await setup();
    expect((await t.call('POST', '/v1/account/restore', { key: 'nope' })).json).toEqual({ error: 'bad_key' });
    expect((await t.call('POST', '/v1/account/restore', { key: '0'.repeat(20) })).json).toEqual({ error: 'unknown_key' });
  });
  it('erase removes every row of the account and only that account', async () => {
    const t = await setup();
    const a = await t.newAccount();
    const b = await t.newAccount();
    for (const tok of [a, b]) {
      await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8)], logs: [log(A, 8)], exams: [{ courseId: 'fmtu-pi-m1', at: iso(100), updatedAt: iso(8) }] }, tok);
      await t.call('POST', '/v1/reports', { cardId: A, note: 'Krivi odgovor' }, tok);
      await t.call('POST', '/v1/pro-interest', undefined, tok);
      await t.call('POST', '/v1/account/recovery-key', undefined, tok);
    }
    expect((await t.call('DELETE', '/v1/account', undefined, a)).status).toBe(204);
    for (const table of ['account', 'session', 'card_state', 'review_log', 'exam', 'report', 'pro_interest']) {
      const [r] = await t.db.query<{ n: number }>(`SELECT COUNT(*)::int AS n FROM ${table}`);
      expect(r!.n, table).toBe(1);
    }
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, a)).status).toBe(401);
  });
});

describe('sync', () => {
  it('last review wins and the cursor only returns newer rows', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    const r1 = await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8), state(B, 8)], logs: [log(A, 8)] }, tok);
    expect(r1.json.states).toHaveLength(2);
    expect(r1.json.logs).toHaveLength(1);
    const c1 = r1.json.cursor;
    // older state for A is ignored, newer for B wins
    const r2 = await t.call('POST', '/v1/sync', { cursor: c1, states: [state(A, 5), state(B, 9)] }, tok);
    const got = Object.fromEntries(r2.json.states.map((s: { cardId: string; fsrs: string }) => [s.cardId, s.fsrs]));
    expect(got).toMatchObject({ [B]: '{"h":9}' });
    expect(got[A] ?? '{"h":8}').toBe('{"h":8}');
    // nothing new: only the small overlap before the cursor comes back, and the cursor stays
    const r3 = await t.call('POST', '/v1/sync', { cursor: r2.json.cursor }, tok);
    expect(r3.json).toMatchObject({ more: false, cursor: r2.json.cursor });
  });
  it('duplicate rows in one push keep the newest', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    const r = await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 9), state(A, 8)] }, tok);
    expect(r.json.states).toEqual([state(A, 9)]);
  });
  it('logs are append only by uid', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    const l = log(A, 8);
    await t.call('POST', '/v1/sync', { cursor: 0, logs: [l] }, tok);
    await t.call('POST', '/v1/sync', { cursor: 0, logs: [{ ...l, rating: 1 }] }, tok);
    const rows = await t.db.query<{ rating: number }>('SELECT rating FROM review_log');
    expect(rows).toEqual([{ rating: 3 }]);
  });
  it('exam: newer updatedAt wins, null clears', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, exams: [{ courseId: 'fmtu-pi-m1', at: iso(100), updatedAt: iso(9) }] }, tok);
    await t.call('POST', '/v1/sync', { cursor: 0, exams: [{ courseId: 'fmtu-pi-m1', at: iso(200), updatedAt: iso(8) }] }, tok);
    const r = await t.call('POST', '/v1/sync', { cursor: 0, exams: [{ courseId: 'fmtu-pi-m1', at: null, updatedAt: iso(10) }] }, tok);
    expect(r.json.exams).toEqual([{ courseId: 'fmtu-pi-m1', at: null, updatedAt: iso(10) }]);
  });
  it('skips rows outside the catalogue, malformed or from the future, and keeps the rest (private sets never sync)', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    const bad = [
      { states: [state('file-abc::q1', 8)] },
      { states: [state('nocourse', 8)] },
      { logs: [log('file-abc::q1', 8)] },
      { exams: [{ courseId: 'file-abc', at: null, updatedAt: iso(1) }] },
      { states: [{ ...state(A, 8), lastReviewAt: 'yesterday' }] },
      { states: [{ ...state(A, 8), lastReviewAt: '2099-01-01T00:00:00.000Z' }] },
      { logs: [{ ...log(A, 8), rating: 7 }] },
    ];
    for (const body of bad) {
      const r = await t.call('POST', '/v1/sync', { cursor: 0, ...body }, tok);
      expect(r.status, JSON.stringify(body)).toBe(200);
    }
    const [n] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM card_state');
    expect(n!.n).toBe(0);
    const ok = await t.call('POST', '/v1/sync', { cursor: 0, states: [state('file-abc::q1', 8), state(A, 8)] }, tok);
    expect(ok.json.states.map((s: { cardId: string }) => s.cardId)).toEqual([A]);
    expect((await t.call('POST', '/v1/sync', { cursor: -1 }, tok)).status).toBe(400);
    expect((await t.call('POST', '/v1/sync', { cursor: 0, states: 'x' }, tok)).status).toBe(400);
  });
  it('accounts never see each other', async () => {
    const t = await setup();
    const a = await t.newAccount();
    const b = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8)] }, a);
    expect((await t.call('POST', '/v1/sync', { cursor: 0 }, b)).json.states).toEqual([]);
  });
  it('pages without skipping rows when one table fills its page', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    await t.db.query("SELECT setval('sync_seq', 95)"); // seq crosses 99 to 100 inside the page: numeric order matters
    const many = Array.from({ length: PAGE }, (_, i) => log(`fmtu-pi-m1::c${i}`, 1));
    await t.call('POST', '/v1/sync', { cursor: 0, logs: many }, tok);
    await t.call('POST', '/v1/sync', { cursor: 0, logs: [log(A, 2)], states: [state(A, 2)] }, tok);
    let cursor = 0;
    let logs = 0;
    let states = 0;
    for (let i = 0; i < 5; i++) {
      const r = await t.call('POST', '/v1/sync', { cursor }, tok);
      logs += r.json.logs.length;
      states += r.json.states.length;
      cursor = r.json.cursor;
      if (!r.json.more) break;
    }
    // the overlap may re-send a few rows; every row arrives at least once
    expect(logs).toBeGreaterThanOrEqual(PAGE + 1);
    expect(states).toBeGreaterThanOrEqual(1);
  });
});

describe('restore and retention', () => {
  it('restore deletes the phone\'s previous keyless account, but never the restored one or one with a key', async () => {
    const t = await setup();
    const main = await t.newAccount();
    const { json } = await t.call('POST', '/v1/account/recovery-key', undefined, main);
    const throwaway = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8)] }, throwaway);
    const res = await t.app.request('/v1/account/restore', {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${throwaway}` }, body: JSON.stringify({ key: json.key }),
    });
    expect(res.status).toBe(200);
    const [n] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM account');
    expect(n!.n).toBe(1);
    // restoring the same account with its own session keeps it
    const again = await t.app.request('/v1/account/restore', {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${main}` }, body: JSON.stringify({ key: json.key }),
    });
    expect(again.status).toBe(200);
    const [m] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM account');
    expect(m!.n).toBe(1);
  });
  it('restore never deletes an account with a Sokrat Study login, even without a recovery key', async () => {
    const t = await setup();
    const main = await t.newAccount();
    const { json } = await t.call('POST', '/v1/account/recovery-key', undefined, main);
    const linked = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8)] }, linked);
    await t.db.query(`UPDATE account SET study_user_id = '22222222-2222-4222-8222-222222222222' WHERE id = (SELECT account_id FROM card_state LIMIT 1)`);
    const res = await t.app.request('/v1/account/restore', {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${linked}` }, body: JSON.stringify({ key: json.key }),
    });
    expect(res.status).toBe(200);
    const [n] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM card_state s JOIN account a ON a.id = s.account_id WHERE a.study_user_id IS NOT NULL');
    expect(n!.n).toBe(1);
  });
  it('the retention job erases accounts unused for 12 months', async () => {
    const t = await setup();
    await t.newAccount();
    const old = await t.newAccount();
    await t.call('POST', '/v1/sync', { cursor: 0, states: [state(A, 8)] }, old);
    await t.db.query(`UPDATE account SET last_seen_at = now() - interval '13 months' WHERE id = (SELECT account_id FROM card_state LIMIT 1)`);
    await t.db.query(RETENTION_SQL);
    const [n] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM account');
    const [s] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM card_state');
    expect([n!.n, s!.n]).toEqual([1, 0]);
  });
});

describe('reports and pro interest', () => {
  it('report needs a catalogue card and a note', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    expect((await t.call('POST', '/v1/reports', { cardId: A, note: '' }, tok)).status).toBe(400);
    expect((await t.call('POST', '/v1/reports', { cardId: 'file-x::1', note: 'x' }, tok)).status).toBe(400);
    expect((await t.call('POST', '/v1/reports', { cardId: A, note: 'Opcija C je točna' }, tok)).status).toBe(204);
    expect((await t.call('POST', '/v1/reports', { cardId: `fmtu-pi-m1::${'x'.repeat(300)}`, note: 'x' }, tok)).status).toBe(400);
    for (let i = 0; i < 49; i++) await t.call('POST', '/v1/reports', { cardId: A, note: `n${i}` }, tok);
    expect((await t.call('POST', '/v1/reports', { cardId: A, note: 'one too many' }, tok)).status).toBe(429);
  });
  it('pro interest is idempotent', async () => {
    const t = await setup();
    const tok = await t.newAccount();
    await t.call('POST', '/v1/pro-interest', undefined, tok);
    await t.call('POST', '/v1/pro-interest', undefined, tok);
    const [n] = await t.db.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM pro_interest');
    expect(n!.n).toBe(1);
  });
});

describe('recovery key input', () => {
  it('accepts what people type', () => {
    expect(normalizeRecoveryKey('abcde-fghjk mnpqr stvwx')).toBe('ABCDEFGHJKMNPQRSTVWX');
    expect(normalizeRecoveryKey('o0o0o-iIlL1-00000-00000')).toBe('00000111110000000000');
    expect(normalizeRecoveryKey('ABCDE-FGHJK-MNPQR-STVWU')).toBeNull();
    expect(normalizeRecoveryKey('short')).toBeNull();
  });
});

describe('CORS for the web app', () => {
  it('answers the preflight for the site origin and not for others', async () => {
    const { app } = await setup();
    const ok = await app.request('/v1/merlin', { method: 'OPTIONS', headers: { Origin: 'https://sokrat.sokrat-api.workers.dev', 'Access-Control-Request-Method': 'PUT', 'Access-Control-Request-Headers': 'authorization,content-type' } });
    expect(ok.status).toBe(204);
    expect(ok.headers.get('access-control-allow-origin')).toBe('https://sokrat.sokrat-api.workers.dev');
    const bad = await app.request('/v1/status', { headers: { Origin: 'https://evil.example' } });
    expect(bad.headers.get('access-control-allow-origin')).toBeNull();
  });
});
