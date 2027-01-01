import { afterEach, describe, expect, it, vi } from 'vitest';
import { sha256Hex } from '../src/auth';
import { syncAllMerlin } from '../src/merlin-cloud';
import { launchAnswer, fakeMerlin, YEAR } from './fake-merlin';
import { setup, TEST_KEK } from './helpers';
import { makePdf, type Placed } from '../../../packages/connectors/test/pdf';

// "Tvoj termin" (docs/plan/EXAM-SITTING.md). Every name is invented. The student is Lara Zagar (state.student).
const CLASSMATES = ['Hrvoje Bubalo', 'Mirta Lovrek', 'Tomislav Gabric'];
const SECRET_BITS = [...CLASSMATES.flatMap((n) => n.split(' ')), 'Peric'];

const ZAGAR = { firstName: 'Lara', lastName: 'Žagar' };
const p = (x: number, y: number, t: string): Placed => ({ x, y, t });

/** The OOP layout as a real PDF: slot lines on top, three name columns, "GRUPA N" under each. */
function list(opts: { me?: boolean; scan?: boolean } = {}): Uint8Array {
  if (opts.scan) return makePdf([[p(50, 50, 'x')]]);
  const out = [p(435, 105, 'Ucionica:'), p(490, 105, 'O-366'), p(435, 119, 'G1 08:30 - 09:50'), p(435, 134, 'G2 09:55 - 11:15'),
    p(435, 150, 'G3 11:20 - 12:40'), p(80, 170, '1'), p(100, 170, CLASSMATES[0]!), p(340, 170, '1'), p(360, 170, CLASSMATES[1]!),
    p(600, 170, '1'), p(620, 170, CLASSMATES[2]!), p(80, 185, '2'), p(100, 185, 'Ana Peric')];
  if (opts.me !== false) out.push(p(600, 178, '9'), p(620, 178, ZAGAR.firstName), p(700, 178, ZAGAR.lastName));
  return makePdf([[...out, p(140, 200, 'GRUPA 1'), p(392, 200, 'GRUPA 2'), p(656, 200, 'GRUPA 3')]]);
}

const day = (n: number) => new Date(Date.now() + n * 86_400_000);
const posted = () => Math.floor(Date.now() / 1000) - 3600;
const path = (file: string) => `/${YEAR}/webservice/pluginfile.php/55/mod_resource/content/1/${file}`;
const mod = (id: number, name: string, file: string, modified = posted(), host = 'https://moodle.srce.hr') => ({
  id, modname: 'resource', name, url: `https://moodle.srce.hr/${YEAR}/mod/resource/view.php?id=${id}`,
  contents: [{ type: 'file', filename: file, fileurl: `${host}${path(file)}?forcedownload=1`, timemodified: modified }],
});

async function world() {
  const fake = fakeMerlin();
  const t = await setup(undefined, { merlinFetch: fake.fetch });
  const tok = await t.newAccount();
  await t.db.query('UPDATE account SET merlin_enabled = true WHERE id = (SELECT account_id FROM session WHERE token_hash = $1)', [await sha256Hex(tok)]);
  const accountId = (await t.db.query<{ account_id: string }>('SELECT account_id FROM session'))[0]!.account_id;
  fake.state.actions.push({ id: 201, title: 'Kolokvij', due: day(5) });
  const connect = async () => {
    const pp = (await t.call('POST', '/v1/merlin/passport', undefined, tok)).json.passport as string;
    return t.call('PUT', '/v1/merlin/token', { answer: launchAnswer(pp), passport: pp, year: YEAR }, tok);
  };
  const sync = async () => {
    await t.db.query('DELETE FROM merlin_sync_lock');
    return t.call('POST', '/v1/merlin/sync', undefined, tok);
  };
  const get = async () => (await t.call('GET', '/v1/merlin', undefined, tok)).json;
  const rows = () => t.db.query<{ deadline_uid: string; data: Record<string, unknown>; file_key: string }>('SELECT deadline_uid, data, file_key FROM merlin_sitting ORDER BY deadline_uid');
  const downloads = () => fake.calls.filter((c) => c.fn === 'pluginfile');
  const fns = (fn: string) => fake.calls.filter((c) => c.fn === fn).length;
  /** Puts the list in the course. */
  const publish = (file = 'Popis_grupa_kolokvij.pdf', bytes: Uint8Array = list(), modified = posted()) => {
    fake.state.contents = [{ name: 'Kolokvij', modules: [mod(9, 'Popis grupa za kolokvij', file, modified)] }];
    fake.state.files.set(path(file), bytes);
  };
  return { ...t, fake, tok, accountId, connect, sync, get, rows, downloads, fns, publish };
}

afterEach(() => vi.restoreAllMocks());

describe('Tvoj termin: the sitting is stored and returned', () => {
  it('stores only the student\'s own result and returns it with the deadline', async () => {
    const logs: string[] = [];
    for (const k of ['log', 'error', 'warn', 'info'] as const) vi.spyOn(console, k).mockImplementation((...a: unknown[]) => void logs.push(a.map(String).join(' ')));
    const w = await world();
    w.publish();
    expect((await w.connect()).json.status).toBe('ok');

    const [row] = await w.rows();
    expect(row!.deadline_uid).toBe('merlin:201');
    expect(Object.keys(row!.data).sort()).toEqual(['deadlineUid', 'fileName', 'from', 'group', 'postedAt', 'room', 'to']);
    expect(row!.data).toMatchObject({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366', fileName: 'Popis_grupa_kolokvij.pdf', deadlineUid: 'merlin:201' });
    expect(row!.file_key).toMatch(/^[0-9a-f]{64}$/);

    const exam = (await w.get()).deadlines.find((d: { title: string }) => d.title === 'Kolokvij');
    expect(exam.sitting).toEqual({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366', fileName: 'Popis_grupa_kolokvij.pdf', postedAt: row!.data.postedAt });
    expect((await w.get()).deadlines.find((d: { title: string }) => d.title === 'Projekt')).not.toHaveProperty('sitting');

    // Nothing else from the file reached any table, and nothing was logged with a name.
    const tables = (await w.db.query<{ table_name: string }>(`SELECT table_name FROM information_schema.tables WHERE table_schema = current_schema()`)).map((r) => r.table_name);
    expect(tables).toContain('merlin_sitting');
    for (const t of tables) {
      const dump = JSON.stringify(await w.db.query(`SELECT row_to_json(x) FROM ${t} x`));
      for (const name of SECRET_BITS) expect(dump, `${t} holds ${name}`).not.toContain(name);
    }
    for (const line of logs) for (const name of SECRET_BITS) expect(line).not.toContain(name);
  });

  it('downloads through webservice/pluginfile.php with the token in the POST body, no query, no redirect', async () => {
    const w = await world();
    w.publish();
    await w.connect();
    const [d] = w.downloads();
    expect(w.downloads()).toHaveLength(1);
    expect(d!.url).toBe(`https://moodle.srce.hr${path('Popis_grupa_kolokvij.pdf')}`);
    expect(d!.method).toBe('POST');
    expect(d!.redirect).toBe('manual');
    expect(new URLSearchParams(d!.body).get('token')).toMatch(/^[0-9a-f]{32}$/);
    expect(d!.url).not.toMatch(/token|\?/);
  });

  it('never sends the token to another host or another year\'s endpoint', async () => {
    const w = await world();
    w.fake.state.contents = [{ name: 'Kolokvij', modules: [mod(9, 'Popis grupa za kolokvij', 'a.pdf', posted(), 'https://evil.example')] }];
    await w.connect();
    expect(w.fake.calls.some((c) => c.url.includes('evil.example'))).toBe(false);
    expect(await w.rows()).toEqual([]);
  });

  it('a list that does not name the student, or a scan, becomes "list posted" with the module link', async () => {
    for (const bytes of [list({ me: false }), list({ scan: true })]) {
      const w = await world();
      w.publish('Popis.pdf', bytes);
      await w.connect();
      const [row] = await w.rows();
      expect(row!.data).toMatchObject({ listPosted: true, url: `https://moodle.srce.hr/${YEAR}/mod/resource/view.php?id=9`, fileName: 'Popis.pdf' });
      const exam = (await w.get()).deadlines.find((d: { title: string }) => d.title === 'Kolokvij');
      expect(exam.sitting).toEqual({ listPosted: true, url: `https://moodle.srce.hr/${YEAR}/mod/resource/view.php?id=9` });
    }
  });

  it('skips the whole thing without the student\'s name, or without an exam-like deadline', async () => {
    const a = await world();
    a.publish();
    a.fake.state.student = {} as typeof a.fake.state.student;
    await a.connect();
    expect(a.downloads()).toHaveLength(0);
    const b = await world();
    b.fake.state.actions = b.fake.state.actions.filter((x) => x.id !== 201);
    b.publish();
    await b.connect();
    expect(b.fns('core_course_get_contents')).toBe(0);
    expect(b.downloads()).toHaveLength(0);
  });
});

describe('Tvoj termin: each version once, no downgrade', () => {
  it('reads a version once, reads a re-upload again, and keeps a confirmed sitting when the new version is vaguer', async () => {
    const w = await world();
    w.publish();
    await w.connect();
    const first = (await w.rows())[0]!;
    expect(w.downloads()).toHaveLength(1);

    // Nothing changed in the course: not even the file list is fetched.
    await w.sync();
    expect(w.downloads()).toHaveLength(1);
    expect(w.fns('core_course_get_contents')).toBe(1);
    expect(w.fns('core_course_get_updates_since')).toBe(1);

    // Re-uploaded, and now the list does not name her: read again, but the confirmed sitting stays.
    w.publish('Popis_grupa_kolokvij.pdf', list({ me: false }), posted() + 600);
    w.fake.state.updates = [{ id: 9 }];
    await w.sync();
    expect(w.downloads()).toHaveLength(2);
    const second = (await w.rows())[0]!;
    expect(second.data).toEqual(first.data);
    expect(second.file_key).not.toBe(first.file_key);

    // Still flagged as changed, same version: not read a third time.
    await w.sync();
    expect(w.downloads()).toHaveLength(2);
  });

  it('a corrected list replaces the sitting', async () => {
    const w = await world();
    w.publish();
    await w.connect();
    const moved = makePdf([[p(435, 105, 'Ucionica:'), p(490, 105, 'O-366'), p(435, 119, 'G1 08:30 - 09:50'), p(435, 134, 'G2 09:55 - 11:15'),
      p(435, 150, 'G3 13:00 - 14:20'), p(80, 170, '1'), p(100, 170, CLASSMATES[0]!), p(340, 170, '1'), p(360, 170, CLASSMATES[1]!),
      p(600, 178, '9'), p(620, 178, 'Lara'), p(700, 178, 'Žagar'), p(140, 200, 'GRUPA 1'), p(392, 200, 'GRUPA 2'), p(656, 200, 'GRUPA 3')]]);
    w.publish('Popis_grupa_kolokvij.pdf', moved, posted() + 600);
    w.fake.state.updates = [{ id: 9 }];
    await w.sync();
    expect((await w.rows())[0]!.data).toMatchObject({ group: 'G3', from: '13:00', to: '14:20' });
  });

  it('when Merlin cannot check updates (dmlreadexception) the course is read anyway', async () => {
    const w = await world();
    w.publish();
    await w.connect();
    w.fake.state.updatesError = 'dmlreadexception';
    w.publish('Popis_grupa_kolokvij.pdf', list(), posted() + 600);
    await w.sync();
    expect(w.downloads()).toHaveLength(2);
  });

  it('forgets a sitting when its deadline disappears, and when the student erases their Merlin data', async () => {
    const w = await world();
    w.publish();
    await w.connect();
    expect(await w.rows()).toHaveLength(1);
    w.fake.state.actions = w.fake.state.actions.filter((x) => x.id !== 201);
    await w.sync();
    expect(await w.rows()).toHaveLength(0);

    w.fake.state.actions.push({ id: 201, title: 'Kolokvij', due: day(5) });
    w.fake.state.updates = [{ id: 9 }];
    await w.sync();
    expect(await w.rows()).toHaveLength(1);
    expect((await w.call('DELETE', '/v1/merlin', undefined, w.tok)).status).toBe(204);
    expect(await w.rows()).toHaveLength(0);
  });
});

describe('Tvoj termin: budget', () => {
  it('at most 4 downloads per account per sync', async () => {
    const w = await world();
    w.fake.state.contents = [{ name: 'Kolokvij', modules: Array.from({ length: 7 }, (_, i) => mod(10 + i, `Popis grupa ${i} za kolokvij`, `l${i}.pdf`, posted() - i)) }];
    for (let i = 0; i < 7; i++) w.fake.state.files.set(path(`l${i}.pdf`), list({ me: false }));
    await w.connect();
    expect(w.downloads()).toHaveLength(4);
    expect((await w.rows())[0]!.data).toMatchObject({ listPosted: true });
  });

  it('per-group copies of one exam share one read', async () => {
    const w = await world();
    w.fake.state.actions.push({ id: 202, title: 'Kolokvij - G2', due: day(5) });
    w.publish();
    await w.connect();
    expect(w.downloads()).toHaveLength(1);
    expect((await w.rows()).map((r) => r.deadline_uid)).toEqual(['merlin:201', 'merlin:202']);
  });

  it('the cron skips the slice when the run is low on subrequests, and runs it otherwise', async () => {
    const w = await world();
    await w.connect(); // nothing posted yet
    expect(w.downloads()).toHaveLength(0);
    w.publish();
    const contentsBefore = w.fns('core_course_get_contents');
    const age = () => w.db.query(`UPDATE merlin_link SET last_sync_at = now() - interval '2 days'`);

    await age();
    const tight = await syncAllMerlin({ MERLIN_KEK: TEST_KEK, MERLIN_SITTING: '1' }, w.db, w.fake.fetch, { gapMs: 0, maxSubrequests: 20 });
    expect(tight.accounts).toBe(1);
    expect(w.downloads()).toHaveLength(0);
    expect(w.fns('core_course_get_contents')).toBe(contentsBefore);

    await age();
    const roomy = await syncAllMerlin({ MERLIN_KEK: TEST_KEK, MERLIN_SITTING: '1' }, w.db, w.fake.fetch, { gapMs: 0 });
    expect(roomy.accounts).toBe(1);
    expect(roomy.subrequests).toBeLessThanOrEqual(45);
    expect(w.downloads()).toHaveLength(1);
    expect(await w.rows()).toHaveLength(1);
  });
});

describe('Tvoj termin is off unless MERLIN_SITTING is "1"', () => {
  it('the cron reads no files and stores no sitting without the switch', async () => {
    const w = await world();
    await w.connect();
    w.publish();
    await w.db.query(`UPDATE merlin_link SET last_sync_at = now() - interval '2 days'`);
    const contentsBefore = w.fns('core_course_get_contents');
    const r = await syncAllMerlin({ MERLIN_KEK: TEST_KEK }, w.db, w.fake.fetch, { gapMs: 0 });
    expect(r.accounts).toBe(1);
    expect(w.downloads()).toHaveLength(0);
    expect(w.fns('core_course_get_contents')).toBe(contentsBefore);
    expect(await w.rows()).toHaveLength(0);
  });
});

import { remoteReader } from '../src/merlin-cloud';
describe('remote PDF reader', () => {
  it('posts the PDF and name with the secret and returns only the result', async () => {
    const seen: { url: string; auth: string | null; body: { pdf: string; firstName: string; lastName: string } }[] = [];
    const read = remoteReader('https://reader.example/', 's3cret', async (url, init) => {
      seen.push({ url, auth: new Headers(init?.headers).get('authorization'), body: JSON.parse(String(init?.body)) });
      return new Response(JSON.stringify({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366' }), { status: 200 });
    });
    const r = await read(new Uint8Array([0x25, 0x50, 0x44, 0x46]), { firstName: 'Ana', lastName: 'Kovač' });
    expect(r).toEqual({ group: 'G3', from: '11:20', to: '12:40', room: 'O-366' });
    expect(seen[0]!.url).toBe('https://reader.example/read');
    expect(seen[0]!.auth).toBe('Bearer s3cret');
    expect(seen[0]!.body.pdf).toBe(btoa('%PDF'));
  });
  it('a failing reader throws, so the version is retried later', async () => {
    const read = remoteReader('https://reader.example', 's', async () => new Response('x', { status: 500 }));
    await expect(read(new Uint8Array([1]), { firstName: 'A', lastName: 'B' })).rejects.toThrow();
  });
});
