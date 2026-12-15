import { describe, expect, it, vi } from 'vitest';
import { sha256Hex } from '../src/auth';
import { newInviteCode } from '../src/invite';
import { cronLimitsFromEnv, setMerlinEnabled, syncAccount, syncAllMerlin } from '../src/merlin-cloud';
import { MerlinKeyError } from '../src/merlin-crypto';
import { calUrl, fakeMerlin, launchAnswer, SECRET_AUTH, TOKEN, YEAR } from './fake-merlin';
import { setup, TEST_KEK } from './helpers';

async function world(opts: { invitesRequired?: boolean; kek?: string | null; enabled?: boolean } = {}) {
  const { enabled = true, ...setupOpts } = opts;
  const fake = fakeMerlin();
  const t = await setup(undefined, { merlinFetch: fake.fetch, ...setupOpts });
  /** Cloud Merlin is team-only: new accounts are switched on unless the test is about that. */
  const newAccount = async () => {
    const token = await t.newAccount();
    if (enabled) await t.db.query('UPDATE account SET merlin_enabled = true WHERE id = (SELECT account_id FROM session WHERE token_hash = $1)', [await sha256Hex(token)]);
    return token;
  };
  const tok = await newAccount();
  const accountId = (await t.db.query<{ account_id: string }>('SELECT account_id FROM session'))[0]!.account_id;
  const connectCal = (token = tok, url = calUrl()) => t.call('PUT', '/v1/merlin/calendar', { url }, token);
  /** A passport issued by the server, as the web client gets it before opening launch.php. */
  const getPassport = async (token = tok) => (await t.call('POST', '/v1/merlin/passport', undefined, token)).json.passport as string;
  const connectToken = async (token = tok, passport?: string, answerFor?: string) => {
    const p = passport ?? (await getPassport(token));
    return t.call('PUT', '/v1/merlin/token', { answer: launchAnswer(answerFor ?? p), passport: p, year: YEAR }, token);
  };
  const count = async (table: string) => (await t.db.query<{ n: number }>(`SELECT COUNT(*)::int AS n FROM ${table}`))[0]!.n;
  /** Makes every link look last attempted `ago` ago. */
  const age = (ago = '2 days') => t.db.query(`UPDATE merlin_link SET last_sync_at = now() - interval '${ago}'`);
  return { ...t, newAccount, fake, tok, accountId, connectCal, connectToken, getPassport, count, age };
}

describe('PUT /v1/merlin/calendar', () => {
  it('confirms the link, stores it encrypted, syncs now and returns only the status', async () => {
    const w = await world();
    const r = await w.connectCal();
    expect(r.status).toBe(200);
    expect(r.json).toEqual({ kind: 'calendar', year: YEAR, status: 'ok', lastSyncAt: expect.any(String) });
    // one Merlin request: the confirmation fetch also served the first sync
    expect(w.fake.calls).toHaveLength(1);
    const d = await w.db.query<{ uid: string; title: string; course: string; year: string }>('SELECT uid, title, course, year FROM merlin_deadline ORDER BY due_at');
    expect(d.map((x) => x.title)).toEqual(['Zadaca 1', 'Kolokvij']);
    expect(d[0]).toMatchObject({ uid: 'ical:e1@moodle.srce.hr', course: 'Programiranje', year: YEAR });
    const [row] = await w.db.query<{ ct: string; iv: string }>(`SELECT encode(ciphertext, 'hex') AS ct, encode(iv, 'hex') AS iv FROM merlin_link`);
    expect(row!.iv).toHaveLength(24);
    expect(Buffer.from(row!.ct, 'hex').toString('latin1')).not.toContain(SECRET_AUTH);
  });
  it('422 calendar_broken for a bad link, a wrong authtoken and an HTTP error, and stores nothing', async () => {
    const w = await world();
    expect(await w.connectCal(w.tok, 'https://example.com/x')).toMatchObject({ status: 422, json: { error: 'calendar_broken' } });
    expect(await w.connectCal(w.tok, calUrl(YEAR, 'WRONGTOKEN'))).toMatchObject({ status: 422, json: { error: 'calendar_broken' } });
    w.fake.state.status = 403;
    expect((await w.connectCal()).status).toBe(422);
    expect(await w.count('merlin_link')).toBe(0);
    expect((await w.call('PUT', '/v1/merlin/calendar', { url: 5 }, w.tok)).status).toBe(400);
    expect((await w.call('PUT', '/v1/merlin/calendar', undefined, w.tok)).status).toBe(400);
  });
  it('needs a session', async () => {
    const w = await world();
    expect((await w.call('PUT', '/v1/merlin/calendar', { url: calUrl() })).status).toBe(401);
    expect((await w.call('GET', '/v1/merlin')).status).toBe(401);
  });
});

describe('PUT /v1/merlin/token', () => {
  it('verifies the launch answer, checks the token, stores it encrypted and syncs studies and deadlines', async () => {
    const w = await world();
    const r = await w.connectToken();
    expect(r).toMatchObject({ status: 200, json: { kind: 'token', year: YEAR, status: 'ok' } });
    const fns = w.fake.calls.map((c) => c.fn);
    expect(fns[0]).toBe('core_webservice_get_site_info'); // the check
    expect(new Set(fns)).toEqual(new Set(['core_webservice_get_site_info', 'core_enrol_get_users_courses', 'core_group_get_course_user_groups', 'core_course_get_categories', 'core_calendar_get_action_events_by_timesort']));
    const [s] = await w.db.query<{ data: { university: string; faculty: string; courses: { isvu: string }[] } }>('SELECT data FROM merlin_studies');
    expect(s!.data).toMatchObject({ university: 'Sveuciliste u Rijeci', faculty: 'Tehnicki fakultet' });
    expect(s!.data.courses[0]!.isvu).toBe('269906');
    const d = await w.db.query<{ uid: string; kind: string }>('SELECT uid, kind FROM merlin_deadline');
    expect(d).toEqual([{ uid: 'merlin:101', kind: 'assign' }]);
    const [row] = await w.db.query<{ ct: string }>(`SELECT encode(ciphertext, 'hex') AS ct FROM merlin_link`);
    expect(Buffer.from(row!.ct, 'hex').toString('latin1')).not.toContain(TOKEN);
  });
  it('rejects a wrong passport signature, a malformed answer and a token Merlin refuses, with 422 token_invalid', async () => {
    const w = await world();
    const cases: ((p: string) => string)[] = [
      () => launchAnswer('other-passport'),
      (p) => launchAnswer(p, TOKEN, '2025-2026'),
      () => 'sokrat://token=%%%',
      (p) => launchAnswer(p, 'not-hex'),
    ];
    for (const answerFor of cases) {
      const p = await w.getPassport(); // each try uses its passport up
      expect(await w.call('PUT', '/v1/merlin/token', { answer: answerFor(p), passport: p, year: YEAR }, w.tok)).toMatchObject({ status: 422, json: { error: 'token_invalid' } });
    }
    expect(w.fake.calls).toHaveLength(0); // a bad signature never reaches Merlin
    w.fake.state.token = 'f'.repeat(32); // the signature is right but Merlin does not know the token
    expect(await w.connectToken()).toMatchObject({ status: 422, json: { error: 'token_invalid' } });
    expect(await w.count('merlin_link')).toBe(0);
    for (const b of [{ answer: 1, passport: 'p', year: YEAR }, { answer: 'x', passport: 'p', year: '2026-2028' }, { answer: 'x', passport: '', year: YEAR }]) {
      expect((await w.call('PUT', '/v1/merlin/token', b, w.tok)).status).toBe(400);
    }
  });
});

describe('GET /v1/merlin', () => {
  it('lists links, deadlines and studies, and nothing else', async () => {
    const w = await world();
    expect((await w.call('GET', '/v1/merlin', undefined, w.tok)).json).toEqual({ links: [], deadlines: [], studies: null });
    await w.connectCal();
    await w.connectToken();
    const r = await w.call('GET', '/v1/merlin', undefined, w.tok);
    expect(r.status).toBe(200);
    expect(r.json.links).toEqual([
      { kind: 'calendar', year: YEAR, status: 'ok', lastSyncAt: expect.any(String) },
      { kind: 'token', year: YEAR, status: 'ok', lastSyncAt: expect.any(String) },
    ]);
    expect(r.json.deadlines).toHaveLength(3);
    expect(r.json.deadlines[0]).toEqual({ uid: expect.any(String), year: YEAR, title: expect.any(String), course: expect.any(String), dueAt: expect.any(String), url: expect.any(String), kind: expect.any(String) });
    expect(r.json.studies).toMatchObject({ year: YEAR, faculty: 'Tehnicki fakultet' });
  });
  it('accounts never see each other', async () => {
    const w = await world();
    await w.connectCal();
    const other = await w.newAccount();
    expect((await w.call('GET', '/v1/merlin', undefined, other)).json).toEqual({ links: [], deadlines: [], studies: null });
  });
});

describe('no route returns a secret', () => {
  it('not on success, not on errors, not in the database', async () => {
    const w = await world();
    const seen: string[] = [];
    const rec = (r: { text: string }) => (seen.push(r.text), r);
    rec(await w.connectCal());
    rec(await w.connectToken());
    rec(await w.call('GET', '/v1/merlin', undefined, w.tok));
    rec(await w.call('POST', '/v1/merlin/sync', undefined, w.tok));
    rec(await w.call('POST', '/v1/merlin/sync', undefined, w.tok)); // too soon
    rec(await w.connectCal(w.tok, calUrl(YEAR, 'WRONG')));
    w.fake.state.status = 503;
    rec(await w.call('PUT', '/v1/merlin/token', { answer: launchAnswer('q'), passport: 'q', year: YEAR }, w.tok));
    rec(await w.call('DELETE', '/v1/merlin?kind=nope', undefined, w.tok));
    rec(await w.call('DELETE', '/v1/merlin', undefined, w.tok));
    const all = seen.join('\n');
    for (const secret of [SECRET_AUTH, TOKEN, 'authtoken', 'wstoken', 'ciphertext', 'passport']) expect(all, secret).not.toContain(secret);
  });
  it('does not log them either', async () => {
    const w = await world();
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    w.fake.state.status = 500;
    await w.connectCal();
    await w.connectToken();
    expect(JSON.stringify(spy.mock.calls)).not.toContain(SECRET_AUTH);
    spy.mockRestore();
  });
});

describe('sync, relogin and backoff', () => {
  it('POST /v1/merlin/sync works once per 10 minutes', async () => {
    const w = await world();
    expect((await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).status).toBe(404);
    await w.connectCal();
    expect((await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).status).toBe(200);
    expect(await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).toMatchObject({ status: 429, json: { error: 'too_soon' } });
    await w.db.query(`UPDATE merlin_sync_lock SET at = now() - interval '11 minutes'`);
    w.fake.state.events = [{ uid: 'e3', title: 'Novi rok is due', due: new Date(Date.now() + 86_400_000) }];
    const r = await w.call('POST', '/v1/merlin/sync', undefined, w.tok);
    expect(r).toMatchObject({ status: 200, json: { links: [{ kind: 'calendar', status: 'ok' }] } });
    // deadlines no longer in Merlin are removed, the new one is added
    expect((await w.db.query<{ title: string }>('SELECT title FROM merlin_deadline')).map((x) => x.title)).toEqual(['Novi rok']);
  });
  it('an invalidtoken answer sets relogin and stops all further calls', async () => {
    const w = await world();
    await w.connectToken();
    w.fake.state.errorcode = 'invalidtoken';
    await w.age('11 minutes');
    const before = w.fake.calls.length;
    const r = await w.call('POST', '/v1/merlin/sync', undefined, w.tok);
    expect(r.json.links).toEqual([{ kind: 'token', year: YEAR, status: 'relogin', lastSyncAt: expect.any(String) }]);
    expect(w.fake.calls.length - before).toBe(1); // the first refused call ended that student's sync
    // the data stays (it is the student's last good copy) but nothing calls Merlin again
    expect(await w.count('merlin_deadline')).toBe(1);
    await w.age('3 days');
    expect(await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).toMatchObject({ status: 409, json: { error: 'relogin' } });
    const cron = await syncAllMerlin({ MERLIN_KEK: TEST_KEK }, w.db, w.fake.fetch, { gapMs: 0 });
    expect(cron.accounts).toBe(0);
    expect(w.fake.calls.length - before).toBe(1);
    // reconnecting clears it
    w.fake.state.errorcode = '';
    expect((await w.connectToken()).json.status).toBe('ok');
  });
  it('HTTP 401 and 403 also mean relogin; a failed fetch never deletes deadlines', async () => {
    const w = await world();
    await w.connectCal();
    for (const status of [401, 403]) {
      await w.db.query(`UPDATE merlin_link SET status = 'ok'`);
      w.fake.state.status = status;
      const o = await syncAccount({ MERLIN_KEK: TEST_KEK }, w.db, w.accountId, w.fake.fetch);
      expect(o.links[0]!.status).toBe('relogin');
    }
    expect(await w.count('merlin_deadline')).toBe(2);
  });
  it('429 and 503 back off: status and data stay, the cron stops', async () => {
    const w = await world();
    await w.connectCal();
    await w.age();
    w.fake.state.status = 503;
    const o = await syncAccount({ MERLIN_KEK: TEST_KEK }, w.db, w.accountId, w.fake.fetch);
    expect(o.backoff).toBe(true);
    expect(await w.count('merlin_deadline')).toBe(2);
    const [l] = await w.db.query<{ status: string; last_error: string }>('SELECT status, last_error FROM merlin_link');
    expect(l).toEqual({ status: 'ok', last_error: 'backoff' });
    w.fake.state.status = 0;
    const other = await w.newAccount();
    await w.connectCal(other);
    await w.age();
    w.fake.state.status = 503;
    w.fake.calls.length = 0;
    // the first student is on hold (next_sync_after), so the cron tries the other one, which backs off too
    const cron = await syncAllMerlin({ MERLIN_KEK: TEST_KEK }, w.db, w.fake.fetch, { gapMs: 0 });
    expect(cron.stopped).toBe('backoff');
    expect(w.fake.calls).toHaveLength(1);
  });
  it('other failures set error and keep the data', async () => {
    const w = await world();
    await w.connectCal();
    w.fake.state.status = 500;
    const o = await syncAccount({ MERLIN_KEK: TEST_KEK }, w.db, w.accountId, w.fake.fetch);
    expect(o.links[0]!.status).toBe('error');
    expect(await w.count('merlin_deadline')).toBe(2);
  });
  it('a link that cannot be decrypted (key lost) becomes relogin', async () => {
    const w = await world();
    await w.connectCal();
    const o = await syncAccount({ MERLIN_KEK: Buffer.alloc(32, 1).toString('base64') }, w.db, w.accountId, w.fake.fetch);
    expect(o.links[0]!.status).toBe('relogin');
  });
});

describe('without a key', () => {
  it('the routes answer 503 and call nothing; GET and DELETE still work', async () => {
    const w = await world({ kek: null });
    expect((await w.connectCal()).json).toEqual({ error: 'merlin_unavailable' });
    expect((await w.connectCal()).status).toBe(503);
    expect((await w.connectToken()).status).toBe(503);
    expect((await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).status).toBe(503);
    expect(w.fake.calls).toHaveLength(0);
    expect((await w.call('GET', '/v1/merlin', undefined, w.tok)).status).toBe(200);
    expect((await w.call('DELETE', '/v1/merlin', undefined, w.tok)).status).toBe(204);
    await expect(syncAllMerlin({}, w.db, w.fake.fetch)).rejects.toBeInstanceOf(MerlinKeyError);
  });
});

describe('DELETE /v1/merlin', () => {
  it('removes the secret and all synced data', async () => {
    const w = await world();
    const other = await w.newAccount();
    await w.connectCal();
    await w.connectToken();
    await w.connectCal(other);
    expect((await w.call('DELETE', '/v1/merlin', undefined, w.tok)).status).toBe(204);
    expect(await w.db.query(`SELECT 1 FROM merlin_link WHERE account_id = $1`, [w.accountId])).toHaveLength(0);
    expect(await w.db.query(`SELECT 1 FROM merlin_deadline WHERE account_id = $1`, [w.accountId])).toHaveLength(0);
    expect(await w.db.query(`SELECT 1 FROM merlin_studies WHERE account_id = $1`, [w.accountId])).toHaveLength(0);
    expect((await w.call('GET', '/v1/merlin', undefined, w.tok)).json).toEqual({ links: [], deadlines: [], studies: null });
    // the other student is untouched
    expect((await w.call('GET', '/v1/merlin', undefined, other)).json.links).toHaveLength(1);
  });
  it('?kind= removes only that kind with its data', async () => {
    const w = await world();
    await w.connectCal();
    await w.connectToken();
    expect((await w.call('DELETE', '/v1/merlin?kind=token', undefined, w.tok)).status).toBe(204);
    let g = (await w.call('GET', '/v1/merlin', undefined, w.tok)).json;
    expect(g.links.map((l: { kind: string }) => l.kind)).toEqual(['calendar']);
    expect(g.deadlines.map((d: { uid: string }) => d.uid.split(':')[0])).toEqual(['ical', 'ical']);
    expect(g.studies).toBeNull();
    await w.connectToken();
    expect((await w.call('DELETE', '/v1/merlin?kind=calendar', undefined, w.tok)).status).toBe(204);
    g = (await w.call('GET', '/v1/merlin', undefined, w.tok)).json;
    expect(g.links.map((l: { kind: string }) => l.kind)).toEqual(['token']);
    expect(g.deadlines.map((d: { uid: string }) => d.uid)).toEqual(['merlin:101']);
    expect((await w.call('DELETE', '/v1/merlin?kind=other', undefined, w.tok)).status).toBe(400);
  });
});

describe('account lifecycle', () => {
  it('deleting the account cascades to every Merlin table', async () => {
    const w = await world();
    const keep = await w.newAccount();
    await w.connectCal();
    await w.connectToken();
    await w.connectCal(keep);
    expect((await w.call('DELETE', '/v1/account', undefined, w.tok)).status).toBe(204);
    for (const table of ['merlin_link', 'merlin_deadline']) expect(await w.count(table), table).toBe(1 * (table === 'merlin_link' ? 1 : 2));
    expect(await w.count('merlin_studies')).toBe(0);
    expect(await w.db.query(`SELECT 1 FROM merlin_link WHERE account_id = $1`, [w.accountId])).toHaveLength(0);
  });
  it('a revoked invite closes the Merlin routes like every other route, and the cron skips it', async () => {
    const fake = fakeMerlin();
    const t = await setup(undefined, { invitesRequired: true, merlinFetch: fake.fetch });
    const code = newInviteCode();
    await t.db.query('INSERT INTO invite (code_hash, label, max_uses) VALUES ($1, $2, 1)', [await sha256Hex(code.replace('-', '')), 'veleri-01']);
    const tok = (await t.call('POST', '/v1/account', { invite: code })).json.token as string;
    await t.db.query('UPDATE account SET merlin_enabled = true');
    expect((await t.call('PUT', '/v1/merlin/calendar', { url: calUrl() }, tok)).status).toBe(200);
    await t.db.query('UPDATE invite SET revoked = true');
    for (const [m, p, b] of [['PUT', '/v1/merlin/calendar', { url: calUrl() }], ['PUT', '/v1/merlin/token', {}], ['GET', '/v1/merlin'], ['POST', '/v1/merlin/sync'], ['DELETE', '/v1/merlin']] as const) {
      expect(await t.call(m, p, b, tok), `${m} ${p}`).toMatchObject({ status: 403, json: { error: 'invite_revoked' } });
    }
    await t.db.query(`UPDATE merlin_link SET last_sync_at = now() - interval '3 days'`);
    fake.calls.length = 0;
    expect((await syncAllMerlin({ MERLIN_KEK: TEST_KEK }, t.db, fake.fetch, { gapMs: 0 })).accounts).toBe(0);
    expect(fake.calls).toHaveLength(0);
    // erasing the account still works
    expect((await t.call('DELETE', '/v1/account', undefined, tok)).status).toBe(204);
  });
});

describe('syncAllMerlin (the cron)', () => {
  const env = { MERLIN_KEK: TEST_KEK };
  /** n students with a calendar link, each last attempted `i` days ago (higher i = older). */
  async function students(n: number) {
    const w = await world();
    const ids: string[] = [];
    for (let i = 0; i < n; i++) {
      const tok = await w.newAccount();
      await w.connectCal(tok);
      ids.push((await w.db.query<{ account_id: string }>('SELECT account_id FROM session WHERE token_hash = $1', [await sha256Hex(tok)]))[0]!.account_id);
    }
    // student i was last attempted (2 + n - i) days ago, so the first created is the oldest
    for (const [i, id] of ids.entries()) await w.db.query(`UPDATE merlin_link SET last_sync_at = now() - ($2 || ' days')::interval WHERE account_id = $1`, [id, String(2 + n - i)]);
    await w.db.query(`DELETE FROM merlin_link WHERE account_id = $1`, [w.accountId]);
    w.fake.calls.length = 0;
    return { w, ids };
  }
  /** A virtual clock: sleeping advances it, so the one-second gap costs no real time. */
  const clock = () => {
    let t = 1_000_000;
    return { now: () => t, sleep: async (ms: number) => void (t += ms) };
  };

  it('goes through everyone in batches, oldest first, and skips students synced today', async () => {
    const { w, ids } = await students(5);
    const c = clock();
    const order: string[] = [];
    const orig = w.fake.fetch;
    const r = await syncAllMerlin(env, w.db, async (u, i) => (order.push(u), orig(u, i)), { ...c, batchSize: 2, budgetMs: 10 ** 9 });
    expect(r).toMatchObject({ accounts: 5, stopped: 'done' });
    expect(w.fake.calls).toHaveLength(5);
    // each student's link was attempted: all are fresh now, so a second run does nothing
    expect((await syncAllMerlin(env, w.db, w.fake.fetch, { ...c, batchSize: 2 })).accounts).toBe(0);
    const synced = await w.db.query<{ account_id: string }>('SELECT account_id FROM merlin_link ORDER BY last_sync_at');
    expect(synced.map((s) => s.account_id)).toEqual(ids); // processed oldest first, so the order is preserved
  });
  it('makes at most one Merlin request per second', async () => {
    const { w } = await students(4);
    const c = clock();
    const times: number[] = [];
    await syncAllMerlin(env, w.db, async (u, i) => (times.push(c.now()), w.fake.fetch(u, i)), { ...c, budgetMs: 10 ** 9 });
    expect(times).toHaveLength(4);
    for (let i = 1; i < times.length; i++) expect(times[i]! - times[i - 1]!).toBeGreaterThanOrEqual(1000);
  });
  it('respects the time budget: leftovers wait for the next run, oldest first', async () => {
    const { w, ids } = await students(8);
    const c = clock();
    const r1 = await syncAllMerlin(env, w.db, w.fake.fetch, { ...c, budgetMs: 3500 });
    expect(r1.stopped).toBe('budget');
    expect(r1.accounts).toBeGreaterThan(0);
    expect(r1.accounts).toBeLessThan(8);
    const left = await w.db.query<{ account_id: string }>(`SELECT account_id FROM merlin_link WHERE last_sync_at < now() - interval '1 day' ORDER BY last_sync_at`);
    expect(left.length).toBe(8 - r1.accounts);
    expect(left.map((l) => l.account_id)).toEqual(ids.slice(r1.accounts)); // the oldest went first
    const r2 = await syncAllMerlin(env, w.db, w.fake.fetch, { ...c, budgetMs: 10 ** 9 });
    expect(r2).toMatchObject({ accounts: 8 - r1.accounts, stopped: 'done' });
  });
  it('respects the subrequest limit', async () => {
    const { w } = await students(8);
    const r = await syncAllMerlin(env, w.db, w.fake.fetch, { ...clock(), budgetMs: 10 ** 9, maxSubrequests: 30 });
    expect(r.stopped).toBe('subrequests');
    expect(r.accounts).toBeGreaterThan(0);
    expect(r.accounts).toBeLessThan(8);
    expect(r.subrequests).toBeLessThanOrEqual(30);
  });
  it('one student failing does not stop the others', async () => {
    const { w } = await students(3);
    let n = 0;
    const flaky = async (u: string, i: RequestInit) => (++n === 1 ? new Response('x', { status: 500 }) : w.fake.fetch(u, i));
    const r = await syncAllMerlin(env, w.db, flaky, { ...clock(), budgetMs: 10 ** 9 });
    expect(r.accounts).toBe(3);
    const st = await w.db.query<{ status: string }>(`SELECT status FROM merlin_link ORDER BY last_sync_at`);
    expect(st.map((s) => s.status).sort()).toEqual(['error', 'ok', 'ok']);
  });
});

// ---------------------------------------------------------------------------------------------------------------
// Security review fixes

const kek = { MERLIN_KEK: TEST_KEK };

describe('erasure race: a sync that began before DELETE writes nothing afterwards', () => {
  it('calendar', async () => {
    const w = await world();
    await w.connectCal();
    await w.age();
    w.fake.state.hook = async () => {
      w.fake.state.hook = undefined;
      expect((await w.call('DELETE', '/v1/merlin', undefined, w.tok)).status).toBe(204); // between the fetch and the apply
    };
    await syncAccount(kek, w.db, w.accountId, w.fake.fetch);
    expect(await w.count('merlin_deadline')).toBe(0);
    expect(await w.count('merlin_link')).toBe(0);
  });
  it.each(['core_enrol_get_users_courses', 'core_calendar_get_action_events_by_timesort'])('token, erased during %s', async (during) => {
    const w = await world();
    await w.connectToken();
    await w.age();
    w.fake.state.hook = async (fn) => {
      if (fn !== during) return;
      w.fake.state.hook = undefined;
      await w.call('DELETE', '/v1/merlin', undefined, w.tok);
    };
    await syncAccount(kek, w.db, w.accountId, w.fake.fetch);
    expect(await w.count('merlin_deadline')).toBe(0);
    expect(await w.count('merlin_studies')).toBe(0);
    expect(await w.count('merlin_link')).toBe(0);
  });
  it('erasing one kind does not stop the other kind from syncing', async () => {
    const w = await world();
    await w.connectCal();
    await w.connectToken();
    await w.age();
    await w.call('DELETE', '/v1/merlin?kind=token', undefined, w.tok);
    await syncAccount(kek, w.db, w.accountId, w.fake.fetch);
    expect(await w.count('merlin_deadline')).toBe(2);
    expect(await w.count('merlin_studies')).toBe(0);
  });
});

describe('team-only gate (account.merlin_enabled)', () => {
  it('every Merlin route except DELETE answers 403 merlin_not_enabled and calls nothing', async () => {
    const w = await world({ enabled: false });
    const routes = [['PUT', '/v1/merlin/calendar', { url: calUrl() }], ['PUT', '/v1/merlin/token', { answer: 'x', passport: 'x', year: YEAR }],
      ['POST', '/v1/merlin/passport'], ['GET', '/v1/merlin'], ['POST', '/v1/merlin/sync']] as const;
    for (const [m, p, b] of routes) expect(await w.call(m, p, b, w.tok), `${m} ${p}`).toMatchObject({ status: 403, json: { error: 'merlin_not_enabled' } });
    expect(w.fake.calls).toHaveLength(0);
    expect(await w.count('merlin_link')).toBe(0);
    expect((await w.call('DELETE', '/v1/merlin', undefined, w.tok)).status).toBe(204); // erasing is always allowed
  });
  it('the cron skips accounts that are not enabled', async () => {
    const w = await world();
    await w.connectCal();
    await w.age();
    await w.db.query('UPDATE account SET merlin_enabled = false');
    w.fake.calls.length = 0;
    expect((await syncAllMerlin(kek, w.db, w.fake.fetch, { gapMs: 0 })).accounts).toBe(0);
    expect(w.fake.calls).toHaveLength(0);
  });
  it('setMerlinEnabled flips every account of a label; disabling deletes their Merlin data', async () => {
    const w = await world({ enabled: false });
    const other = await w.newAccount();
    for (const label of ['veleri-01', 'veleri-02']) await w.db.query('INSERT INTO invite (code_hash, label, max_uses) VALUES ($1, $2, 1)', [`h-${label}`, label]);
    await w.db.query(`UPDATE account SET invite_hash = 'h-veleri-01' WHERE id = $1`, [w.accountId]);
    await w.db.query(`UPDATE account SET invite_hash = 'h-veleri-02' WHERE id = (SELECT account_id FROM session WHERE token_hash = $1)`, [await sha256Hex(other)]);
    expect(await setMerlinEnabled(w.db, 'nobody', true)).toBe(0);
    expect(await setMerlinEnabled(w.db, 'veleri-01', true)).toBe(1);
    await w.db.query('UPDATE account SET merlin_enabled = true'); // the other one on too, for the data below
    await w.connectCal();
    await w.connectToken();
    await w.connectCal(other);
    expect(await setMerlinEnabled(w.db, 'veleri-01', false)).toBe(1);
    for (const t of ['merlin_link', 'merlin_deadline', 'merlin_studies']) {
      expect(await w.db.query(`SELECT 1 FROM ${t} WHERE account_id = $1`, [w.accountId]), t).toHaveLength(0);
    }
    expect(await w.db.query(`SELECT 1 FROM merlin_link WHERE account_id <> $1`, [w.accountId])).toHaveLength(1); // the other label is untouched
    expect((await w.call('GET', '/v1/merlin', undefined, w.tok)).status).toBe(403);
  });
});

describe('rate limit on connecting', () => {
  it('6 attempts per account per hour across calendar and token, then 429 too_soon before any Merlin call', async () => {
    const w = await world();
    for (let i = 0; i < 4; i++) expect((await w.connectCal(w.tok, calUrl(YEAR, 'WRONG'))).status).toBe(422);
    for (let i = 0; i < 2; i++) expect((await w.connectToken(w.tok, undefined, 'other')).status).toBe(422);
    w.fake.calls.length = 0;
    const p = await w.getPassport();
    expect(await w.connectCal()).toMatchObject({ status: 429, json: { error: 'too_soon' } });
    expect(await w.connectToken(w.tok, p)).toMatchObject({ status: 429, json: { error: 'too_soon' } });
    expect(w.fake.calls).toHaveLength(0);
    expect(await w.count('merlin_passport')).toBe(1); // a limited try does not use the passport up
    const other = await w.newAccount();
    expect((await w.connectCal(other)).status).toBe(200); // per account
    await w.db.query(`UPDATE merlin_attempt SET at = now() - interval '61 minutes'`);
    expect((await w.connectCal()).status).toBe(200);
  });
});

describe('cron stall and limits', () => {
  it('a 429/503 puts the account on hold for hours, so the next run moves on to the others', async () => {
    const w = await world();
    const other = await w.newAccount();
    await w.connectCal();
    await w.connectCal(other);
    await w.db.query(`UPDATE merlin_link SET last_sync_at = now() - interval '2 days' WHERE account_id <> $1`, [w.accountId]);
    await w.db.query(`UPDATE merlin_link SET last_sync_at = now() - interval '3 days' WHERE account_id = $1`, [w.accountId]); // the oldest
    w.fake.state.status = 429;
    expect((await syncAllMerlin(kek, w.db, w.fake.fetch, { gapMs: 0 })).stopped).toBe('backoff');
    const [hold] = await w.db.query<{ hours: number }>(`SELECT EXTRACT(EPOCH FROM next_sync_after - now()) / 3600 AS hours FROM merlin_link WHERE account_id = $1`, [w.accountId]);
    expect(Number(hold!.hours)).toBeGreaterThan(3);
    expect(Number(hold!.hours)).toBeLessThanOrEqual(6);
    w.fake.state.status = 0;
    const r = await syncAllMerlin(kek, w.db, w.fake.fetch, { gapMs: 0 });
    expect(r.accounts).toBe(1); // only the other student; the one on hold waits
    expect((await w.db.query<{ last_error: string | null }>(`SELECT last_error FROM merlin_link WHERE account_id = $1`, [w.accountId]))[0]!.last_error).toBe('backoff');
    // a successful sync (the student's own) clears the hold
    await w.age('11 minutes');
    expect((await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).status).toBe(200);
    expect((await w.db.query<{ n: string | null }>(`SELECT next_sync_after AS n FROM merlin_link WHERE account_id = $1`, [w.accountId]))[0]!.n).toBeNull();
  });
  it('the budget comes from MERLIN_CRON_BUDGET_MS and MERLIN_CRON_MAX_SUBREQUESTS, with the old defaults when unset or invalid', () => {
    expect(cronLimitsFromEnv({})).toEqual({});
    expect(cronLimitsFromEnv({ MERLIN_CRON_BUDGET_MS: '25000', MERLIN_CRON_MAX_SUBREQUESTS: '900' })).toEqual({ budgetMs: 25000, maxSubrequests: 900 });
    for (const bad of ['', '0', '-5', 'abc', '1e9', '12.5']) expect(cronLimitsFromEnv({ MERLIN_CRON_BUDGET_MS: bad, MERLIN_CRON_MAX_SUBREQUESTS: bad }), bad).toEqual({});
  });
});

describe('passport binding', () => {
  it('POST /v1/merlin/passport issues 16 random bytes as base36, stored only hashed, valid 15 minutes', async () => {
    const w = await world();
    const a = await w.getPassport();
    const b = await w.getPassport();
    expect(a).toMatch(/^[0-9a-z]{32}$/);
    expect(a).not.toBe(b);
    const rows = await w.db.query<{ passport_hash: string; mins: number }>(`SELECT passport_hash, EXTRACT(EPOCH FROM expires_at - now()) / 60 AS mins FROM merlin_passport`);
    expect(rows).toHaveLength(2);
    expect(rows.map((r) => r.passport_hash)).toEqual(expect.arrayContaining([await sha256Hex(a), await sha256Hex(b)]));
    for (const r of rows) { expect(Number(r.mins)).toBeGreaterThan(14); expect(Number(r.mins)).toBeLessThanOrEqual(15); }
    expect((await w.call('POST', '/v1/merlin/passport')).status).toBe(401);
  });
  it('a client-made, unknown, expired, used or other-account passport is 422 token_invalid and never reaches Merlin', async () => {
    const w = await world();
    const other = await w.newAccount();
    expect(await w.connectToken(w.tok, 'p-1')).toMatchObject({ status: 422, json: { error: 'token_invalid' } }); // never issued
    const expired = await w.getPassport();
    await w.db.query(`UPDATE merlin_passport SET expires_at = now() - interval '1 minute'`);
    expect((await w.connectToken(w.tok, expired)).status).toBe(422);
    const mine = await w.getPassport();
    expect((await w.connectToken(other, mine)).status).toBe(422); // another account's
    expect(w.fake.calls).toHaveLength(0);
    expect((await w.connectToken(w.tok, mine)).status).toBe(200); // still valid for its owner
    expect((await w.connectToken(w.tok, mine)).status).toBe(422); // single use
  });
  it('holds at most 10 unused passports per account', async () => {
    const w = await world();
    for (let i = 0; i < 10; i++) expect((await w.call('POST', '/v1/merlin/passport', undefined, w.tok)).status).toBe(200);
    expect((await w.call('POST', '/v1/merlin/passport', undefined, w.tok)).status).toBe(429);
    await w.db.query(`UPDATE merlin_passport SET expires_at = now() - interval '1 minute'`);
    expect((await w.call('POST', '/v1/merlin/passport', undefined, w.tok)).status).toBe(200);
  });
});

describe('redirects are failures', () => {
  const evil = 'https://evil.example/steal';
  it('a 302 on the calendar fetch is calendar_broken and nothing is followed', async () => {
    const w = await world();
    w.fake.state.redirect = evil;
    expect(await w.connectCal()).toMatchObject({ status: 422, json: { error: 'calendar_broken' } });
    expect(w.fake.calls.map((c) => c.redirect)).toEqual(['manual']);
    expect(w.fake.calls.some((c) => c.fn === 'followed' || c.url === evil)).toBe(false);
    expect(await w.count('merlin_link')).toBe(0);
  });
  it('a 302 on the web service call is token_invalid and nothing is followed', async () => {
    const w = await world();
    w.fake.state.redirect = evil;
    expect(await w.connectToken()).toMatchObject({ status: 422, json: { error: 'token_invalid' } });
    expect(w.fake.calls.some((c) => c.fn === 'followed')).toBe(false);
    expect(await w.count('merlin_link')).toBe(0);
  });
  it('a sync that gets a 302 fails with error, keeps the data and follows nothing (even without politeFetch)', async () => {
    const w = await world();
    await w.connectCal();
    await w.connectToken();
    w.fake.state.redirect = evil;
    const o = await syncAccount(kek, w.db, w.accountId, w.fake.fetch);
    expect(o.links.map((l) => l.status)).toEqual(['error', 'error']);
    expect(w.fake.calls.some((c) => c.fn === 'followed')).toBe(false);
    expect(await w.count('merlin_deadline')).toBe(3);
  });
});

describe('deadline key includes the year', () => {
  it('the same calendar UID in two academic years is two rows, and a sync of one year leaves the other alone', async () => {
    const w = await world();
    expect((await w.connectCal(w.tok, calUrl(YEAR))).status).toBe(200);
    expect((await w.connectCal(w.tok, calUrl('2025-2026'))).status).toBe(200);
    const rows = () => w.db.query<{ year: string; uid: string }>('SELECT year, uid FROM merlin_deadline ORDER BY year, uid');
    expect(await rows()).toHaveLength(4);
    w.fake.state.events = [{ uid: 'e9', title: 'Samo ovaj is due', due: new Date(Date.now() + 86_400_000) }];
    expect((await w.connectCal(w.tok, calUrl('2025-2026'))).status).toBe(200);
    expect(await rows()).toEqual([
      { year: '2025-2026', uid: 'ical:e9@moodle.srce.hr' },
      { year: YEAR, uid: 'ical:e1@moodle.srce.hr' },
      { year: YEAR, uid: 'ical:e2@moodle.srce.hr' },
    ]);
  });
});

describe('sync lock', () => {
  it('two simultaneous syncs: exactly one runs, the other is 429; the lock expires after 10 minutes', async () => {
    const w = await world();
    await w.connectCal();
    w.fake.calls.length = 0;
    const rs = await Promise.all([w.call('POST', '/v1/merlin/sync', undefined, w.tok), w.call('POST', '/v1/merlin/sync', undefined, w.tok)]);
    expect(rs.map((r) => r.status).sort()).toEqual([200, 429]);
    expect(w.fake.calls).toHaveLength(1);
    expect(await w.count('merlin_sync_lock')).toBe(1);
    await w.db.query(`UPDATE merlin_sync_lock SET at = now() - interval '11 minutes'`);
    expect((await w.call('POST', '/v1/merlin/sync', undefined, w.tok)).status).toBe(200);
  });
});

describe('idle accounts', () => {
  it('the cron skips accounts not seen for 60 days; using a Merlin route counts as being seen', async () => {
    const w = await world();
    await w.connectCal();
    await w.age();
    await w.db.query(`UPDATE account SET last_seen_at = now() - interval '61 days'`);
    w.fake.calls.length = 0;
    expect((await syncAllMerlin(kek, w.db, w.fake.fetch, { gapMs: 0 })).accounts).toBe(0);
    expect(w.fake.calls).toHaveLength(0);
    expect((await w.call('GET', '/v1/merlin', undefined, w.tok)).status).toBe(200);
    const [a] = await w.db.query<{ recent: boolean }>(`SELECT last_seen_at > now() - interval '1 minute' AS recent FROM account`);
    expect(a!.recent).toBe(true);
    expect((await syncAllMerlin(kek, w.db, w.fake.fetch, { gapMs: 0 })).accounts).toBe(1);
  });
});

import { mergeDeadlines } from '../src/merlin-cloud';
describe('mergeDeadlines', () => {
  it('keeps one row per deadline, prefers full access, strips "Rok za"', () => {
    const at = '2027-01-05T22:59:00.000Z';
    const out = mergeDeadlines([
      { uid: 'ical:a', year: '2026-2027', title: 'Predaja prvog projektnog zadatka', dueAt: at, course: '2627-211959-5945' },
      { uid: 'merlin:1', year: '2026-2027', title: 'Rok za Predaja prvog projektnog zadatka', dueAt: at, course: 'Objektno programiranje' },
      { uid: 'ical:b', year: '2026-2027', title: 'Rok za Nešto drugo', dueAt: at, course: '' },
    ]);
    expect(out.map((d) => [d.uid, d.title, d.course])).toEqual([
      ['ical:b', 'Nešto drugo', ''],
      ['merlin:1', 'Predaja prvog projektnog zadatka', 'Objektno programiranje'],
    ]);
  });
});

import { groupOf } from '../src/merlin-cloud';
describe('per-group copies', () => {
  it('recognises group tokens the way task_radar does', () => {
    expect(groupOf('Kolokvij - G1')).toEqual({ base: 'Kolokvij', group: 'G1' });
    expect(groupOf('Excel (G3)')).toEqual({ base: 'Excel', group: 'G3' });
    expect(groupOf('Test g 2')).toEqual({ base: 'Test', group: 'G2' });
    expect(groupOf('Engleski B2')).toBeNull();
    expect(groupOf('Predaja prvog projektnog zadatka')).toBeNull();
  });
  it('merges copies into one entry at the earliest time with every group', () => {
    const row = (uid: string, title: string, dueAt: string) => ({ uid, year: '2026-2027', title, dueAt, course: 'OI' });
    const out = mergeDeadlines([
      row('merlin:2', 'Kolokvij - G2', '2026-12-01T12:05:00.000Z'),
      row('merlin:1', 'Kolokvij - G1', '2026-12-01T11:00:00.000Z'),
      row('merlin:3', 'Kolokvij - G10', '2026-12-01T13:10:00.000Z'),
      row('merlin:9', 'Zadaća 1', '2026-12-02T22:59:00.000Z'),
    ]);
    expect(out.map((d) => [d.title, d.dueAt, d.groups?.map((g) => g.group)])).toEqual([
      ['Kolokvij', '2026-12-01T11:00:00.000Z', ['G1', 'G2', 'G10']],
      ['Zadaća 1', '2026-12-02T22:59:00.000Z', undefined],
    ]);
  });
});

import { groupLabel, ownGroupsByCourse } from '../src/merlin-cloud';
describe('own group', () => {
  it('reads group labels from Moodle group names', () => {
    expect(groupLabel('G3')).toBe('G3');
    expect(groupLabel('Grupa 3')).toBe('G3');
    expect(groupLabel('grupa G03')).toBe('G3');
    expect(groupLabel('3. grupa')).toBe('G3');
    expect(groupLabel('Izvanredni studenti')).toBeNull();
  });
  it('picks the student own copy of a per-group activity', () => {
    const row = (uid: string, title: string, dueAt: string) => ({ uid, year: '2026-2027', title, dueAt, course: 'Osnove informatike' });
    const own = ownGroupsByCourse({ courses: [{ name: 'Osnove informatike', groups: ['Grupa 2'] }] });
    const [k] = mergeDeadlines([
      row('merlin:1', 'Kolokvij - G1', '2026-12-01T11:00:00.000Z'),
      row('merlin:2', 'Kolokvij - G2', '2026-12-01T12:05:00.000Z'),
    ], own);
    expect([k!.title, k!.ownGroup, k!.dueAt]).toEqual(['Kolokvij', 'G2', '2026-12-01T12:05:00.000Z']);
  });
});
