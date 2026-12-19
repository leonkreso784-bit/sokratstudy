import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import {
  MERLIN_ALLOWED_FUNCTIONS, MerlinError, createMerlinClient, inQuietHours, inferStudies, isvuOf, parseEnrolledCourses, launchUrl, merlinYearSite, parseTokenRedirect,
} from '../src/merlin';

const dir = join(import.meta.dirname, 'fixtures/merlin');
const load = (f: string) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Record<string, any>;
const md5 = (s: string) => createHash('md5').update(s).digest('hex');
const SITE = 'https://moodle.srce.hr/2026-2027';
const TOKEN = 'abcdef0123456789abcdef0123456789';
const NOW = new Date('2026-11-16T10:00:00Z');

const reply = (body: unknown, status = 200) => ({ ok: status < 400, status, json: async () => body });
const b64 = (s: string) => Buffer.from(s).toString('base64');
const redirect = (scheme: string, passport: string, parts: string[]) =>
  `${scheme}://token=${b64([md5(SITE + passport), ...parts].join(':::'))}`;

describe('merlinYearSite', () => {
  it('rolls over on 1 October, Zagreb time', () => {
    expect(merlinYearSite(new Date('2026-11-18T10:00:00Z'))).toBe(SITE);
    expect(merlinYearSite(new Date('2026-10-01T10:00:00Z'))).toBe(SITE);
    expect(merlinYearSite(new Date('2026-09-30T10:00:00Z'))).toBe('https://moodle.srce.hr/2025-2026');
    expect(merlinYearSite(new Date('2027-02-01T10:00:00Z'))).toBe(SITE);
  });
  it('1 October 00:30 in Zagreb is already the new year even though UTC still says 30 September', () => {
    expect(merlinYearSite(new Date('2026-09-30T22:30:00Z'))).toBe(SITE);
    expect(merlinYearSite(new Date('2026-09-30T21:30:00Z'))).toBe('https://moodle.srce.hr/2025-2026');
  });
});

describe('launchUrl', () => {
  it('asks for the mobile app service with our scheme', () => {
    const u = new URL(launchUrl(SITE, 'pp1'));
    expect(u.origin + u.pathname).toBe(`${SITE}/admin/tool/mobile/launch.php`);
    expect(u.searchParams.get('service')).toBe('moodle_mobile_app');
    expect(u.searchParams.get('passport')).toBe('pp1');
    expect(u.searchParams.get('urlscheme')).toBe('sokrat');
    expect(new URL(launchUrl(SITE, 'pp1', 'x-y')).searchParams.get('urlscheme')).toBe('x-y');
  });
});

describe('parseTokenRedirect', () => {
  it.each(['moodlemobile', 'merlin-token', 'sokrat'])('accepts %s:// with and without the private token', (scheme) => {
    expect(parseTokenRedirect(redirect(scheme, 'pp1', [TOKEN]), SITE, 'pp1', md5)).toEqual({ token: TOKEN });
    expect(parseTokenRedirect(redirect(scheme, 'pp1', [TOKEN, 'PRIVATE-SECRET']), SITE, 'pp1', md5)).toEqual({ token: TOKEN });
  });
  it('never returns the private token', () => {
    const r = parseTokenRedirect(redirect('sokrat', 'pp1', [TOKEN, 'PRIVATE-SECRET']), SITE, 'pp1', md5);
    expect(JSON.stringify(r)).not.toContain('PRIVATE-SECRET');
  });
  it('accepts a percent-encoded payload', () => {
    const url = redirect('sokrat', 'pp1', [TOKEN]).replace('=', '=').replace(/=+$/, (m) => encodeURIComponent(m));
    expect(parseTokenRedirect(url, SITE, 'pp1', md5)).toEqual({ token: TOKEN });
  });
  it('refuses a passport mismatch', () => {
    expect(parseTokenRedirect(redirect('sokrat', 'other', [TOKEN]), SITE, 'pp1', md5)).toEqual({ error: 'mismatch' });
    expect(parseTokenRedirect(redirect('sokrat', 'pp1', [TOKEN]), 'https://moodle.srce.hr/2025-2026', 'pp1', md5)).toEqual({ error: 'mismatch' });
  });
  it('refuses malformed input', () => {
    for (const bad of ['', 'https://example.com/?token=abc', 'sokrat://token=', 'sokrat://token=%%%', `sokrat://token=${b64('onlyonepart')}`,
      `sokrat://token=${b64(`${md5(SITE + 'pp1')}:::`)}`]) {
      expect(parseTokenRedirect(bad, SITE, 'pp1', md5)).toEqual({ error: 'malformed' });
    }
  });
  it('does not leak the token in the result of a mismatch', () => {
    expect(JSON.stringify(parseTokenRedirect(redirect('sokrat', 'other', [TOKEN]), SITE, 'pp1', md5))).not.toContain(TOKEN);
  });
});

describe('inQuietHours', () => {
  it('is quiet 00:00 to 05:00 every day, Zagreb time', () => {
    expect(inQuietHours(new Date('2026-11-16T01:00:00Z'))).toBe(true); // Monday 02:00 CET
    expect(inQuietHours(new Date('2026-11-15T23:00:00Z'))).toBe(true); // Monday 00:00 CET
    expect(inQuietHours(new Date('2026-11-16T03:59:00Z'))).toBe(true); // 04:59
    expect(inQuietHours(new Date('2026-11-16T04:00:00Z'))).toBe(false); // 05:00
    expect(inQuietHours(new Date('2026-11-15T22:59:00Z'))).toBe(false); // Sunday 23:59
  });
  it('is quiet Thursday 05:00 to 08:00', () => {
    expect(inQuietHours(new Date('2026-11-19T05:00:00Z'))).toBe(true); // Thursday 06:00 CET
    expect(inQuietHours(new Date('2026-11-19T06:59:00Z'))).toBe(true); // 07:59
    expect(inQuietHours(new Date('2026-11-19T07:00:00Z'))).toBe(false); // 08:00
    expect(inQuietHours(new Date('2026-11-18T05:00:00Z'))).toBe(false); // Wednesday 06:00
    expect(inQuietHours(new Date('2026-11-26T05:00:00Z'))).toBe(true); // next Thursday
  });
  it('holds across the DST change on Sunday 25 Oct 2026 (CEST to CET at 03:00)', () => {
    expect(inQuietHours(new Date('2026-10-24T22:00:00Z'))).toBe(true); // Sunday 00:00 CEST
    expect(inQuietHours(new Date('2026-10-25T01:30:00Z'))).toBe(true); // 03:30 CEST/02:30 CET repeated hour
    expect(inQuietHours(new Date('2026-10-25T03:59:00Z'))).toBe(true); // 04:59 CET
    expect(inQuietHours(new Date('2026-10-25T04:00:00Z'))).toBe(false); // 05:00 CET
    expect(inQuietHours(new Date('2026-10-25T03:00:00Z'))).toBe(true);
    // Thursday after the change is 05:00 to 08:00 CET, before it 05:00 to 08:00 CEST.
    expect(inQuietHours(new Date('2026-10-22T03:00:00Z'))).toBe(true); // Thu 05:00 CEST
    expect(inQuietHours(new Date('2026-10-22T05:59:00Z'))).toBe(true); // Thu 07:59 CEST
    expect(inQuietHours(new Date('2026-10-22T06:00:00Z'))).toBe(false); // Thu 08:00 CEST
    expect(inQuietHours(new Date('2026-10-29T06:59:00Z'))).toBe(true); // Thu 07:59 CET
    expect(inQuietHours(new Date('2026-10-29T07:00:00Z'))).toBe(false); // Thu 08:00 CET
  });
});

describe('createMerlinClient.call', () => {
  it('allows exactly the nine read functions', () => {
    expect([...MERLIN_ALLOWED_FUNCTIONS].sort()).toEqual([
      'core_calendar_get_action_events_by_timesort',
      'core_course_check_updates',
      'core_course_get_categories',
      'core_course_get_contents',
      'core_course_get_enrolled_courses_by_timeline_classification',
      'core_course_get_updates_since',
      'core_enrol_get_users_courses',
      'core_group_get_course_user_groups',
      'core_webservice_get_site_info',
    ]);
  });
  it.each([
    'mod_quiz_view_quiz', 'core_message_get_messages', 'mod_forum_get_forum_discussions', 'core_course_view_course',
    'core_calendar_get_action_events_by_timesort ', '', 'toString',
  ])('refuses %j before any request', async (fn) => {
    const fetch = vi.fn();
    const c = createMerlinClient({ site: SITE, token: TOKEN, fetch });
    await expect(c.call(fn, {})).rejects.toMatchObject({ code: 'notallowed' });
    expect(fetch).not.toHaveBeenCalled();
  });
  it('POSTs a form body with the json format, token not in the URL', async () => {
    const fetch = vi.fn(async () => reply(load('site-info.json')));
    const c = createMerlinClient({ site: SITE, token: TOKEN, fetch });
    await c.call('core_webservice_get_site_info', { a: 1 });
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`${SITE}/webservice/rest/server.php`);
    expect(url).not.toContain(TOKEN);
    expect(init.method).toBe('POST');
    const body = new URLSearchParams(String(init.body));
    expect(body.get('wsfunction')).toBe('core_webservice_get_site_info');
    expect(body.get('moodlewsrestformat')).toBe('json');
    expect(body.get('wstoken')).toBe(TOKEN);
    expect(body.get('a')).toBe('1');
  });
  it('strips credential fields from responses', async () => {
    const c = createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => reply(load('site-info.json')) });
    const info = (await c.call('core_webservice_get_site_info', {})) as Record<string, unknown>;
    expect(info.sitename).toBe('Primjer Merlin');
    expect(JSON.stringify(info)).not.toContain('SYNTHETIC-PRIVATE-KEY');
  });
  it('turns errorcode into MerlinError without the token or the server message', async () => {
    const err = load('error-invalidtoken.json');
    const c = createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => reply({ ...err, message: `bad ${TOKEN}`, debuginfo: TOKEN }) });
    const e = (await c.call('core_webservice_get_site_info', {}).catch((x: unknown) => x)) as MerlinError;
    expect(e).toBeInstanceOf(MerlinError);
    expect(e.code).toBe('invalidtoken');
    expect(`${e.message} ${e.stack} ${JSON.stringify(e)}`).not.toContain(TOKEN);
  });
  it('wraps network and http failures without the token', async () => {
    const down = createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => { throw new Error(`boom ${TOKEN}`); } });
    const e1 = await down.call('core_webservice_get_site_info', {}).catch((x: unknown) => x) as MerlinError;
    expect(e1).toBeInstanceOf(MerlinError);
    expect(e1.code).toBe('network');
    expect(`${e1.message} ${JSON.stringify(e1)}`).not.toContain(TOKEN);
    const http = createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => reply('x', 503) });
    expect(await http.call('core_webservice_get_site_info', {}).catch((x) => x)).toMatchObject({ code: 'http', message: expect.not.stringContaining(TOKEN) });
    const junk = createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => ({ ok: true, status: 200, json: async () => { throw new Error('x'); } }) });
    expect(await junk.call('core_webservice_get_site_info', {}).catch((x) => x)).toMatchObject({ code: 'malformed' });
  });
});

describe('deadlines', () => {
  it('maps and sorts by due time then id', async () => {
    const fetch = vi.fn(async () => reply(load('events.json')));
    const c = createMerlinClient({ site: SITE, token: TOKEN, fetch });
    const d = await c.deadlines(NOW);
    expect(d.map((x) => x.id)).toEqual(['merlin:9001', 'merlin:9002', 'merlin:9003']);
    expect(d[0]).toEqual({
      id: 'merlin:9001', courseId: 201, courseShort: 'PK-DEMO', courseName: 'Primjer kolegija', title: 'Zadaća 1', kind: 'assign',
      dueAt: '2026-11-17T19:59:00.000Z', url: 'https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=7001', actionable: true,
    });
    expect(d[1]).toMatchObject({ kind: 'other', actionable: false, courseShort: 'PK-DEMO2' });
    expect(d[2]).toMatchObject({ kind: 'quiz', title: 'Kolokvij 1', dueAt: '2026-11-19T19:59:00.000Z' });
    expect(fetch).toHaveBeenCalledTimes(1);
  });
  it('asks for the window now to now + days, 50 per page', async () => {
    const fetch = vi.fn(async () => reply({ events: [], firstid: 0, lastid: 0 }));
    await createMerlinClient({ site: SITE, token: TOKEN, fetch }).deadlines(NOW, 30);
    const body = new URLSearchParams(String((fetch.mock.calls[0] as unknown as [string, RequestInit])[1].body));
    expect(body.get('wsfunction')).toBe('core_calendar_get_action_events_by_timesort');
    expect(Number(body.get('timesortfrom'))).toBe(NOW.getTime() / 1000);
    expect(Number(body.get('timesortto'))).toBe(NOW.getTime() / 1000 + 30 * 86400);
    expect(body.get('limitnum')).toBe('50');
    expect(body.has('aftereventid')).toBe(false);
  });
  it('pages with aftereventid while a full page of 50 comes back', async () => {
    const base = (load('events.json').events as any[])[1];
    const page = (from: number, n: number) => ({
      events: Array.from({ length: n }, (_, i) => ({ ...base, id: from + i, timesort: base.timesort + from + i })),
      firstid: from, lastid: from + n - 1,
    });
    const fetch = vi.fn()
      .mockResolvedValueOnce(reply(page(1000, 50)))
      .mockResolvedValueOnce(reply(page(1050, 7)));
    const d = await createMerlinClient({ site: SITE, token: TOKEN, fetch }).deadlines(NOW);
    expect(d).toHaveLength(57);
    expect(fetch).toHaveBeenCalledTimes(2);
    const second = new URLSearchParams(String((fetch.mock.calls[1] as unknown as [string, RequestInit])[1].body));
    expect(second.get('aftereventid')).toBe('1049');
  });
  it('stops paging after a few pages even if Merlin keeps sending full ones', async () => {
    const base = (load('events.json').events as any[])[1];
    let n = 0;
    const fetch = vi.fn(async () => reply({
      events: Array.from({ length: 50 }, () => ({ ...base, id: ++n })), firstid: n - 49, lastid: n,
    }));
    await createMerlinClient({ site: SITE, token: TOKEN, fetch }).deadlines(NOW);
    expect(fetch.mock.calls.length).toBeLessThanOrEqual(6);
  });
  it('skips events without an id, a time or an https url', async () => {
    const e = (load('events.json').events as any[])[1];
    const events = [{ ...e, id: undefined }, { ...e, id: 1, timesort: 'x' }, { ...e, id: 2, url: 'javascript:alert(1)' }, { ...e, id: 3 }];
    const d = await createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => reply({ events }) }).deadlines(NOW);
    expect(d.map((x) => x.id)).toEqual(['merlin:3']);
  });
  it('removes the "is due" style suffix only from the known Moodle phrasings', async () => {
    const e = (load('events.json').events as any[])[1];
    const events = [{ ...e, id: 1, name: 'Zadaća 7 is due' }, { ...e, id: 2, name: 'Zadaća 8 opens' }, { ...e, id: 3, name: 'Kviz closes' }, { ...e, id: 4, name: 'Bez nastavka' }];
    const d = await createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => reply({ events }) }).deadlines(NOW);
    expect(d.map((x) => x.title).sort()).toEqual(['Bez nastavka', 'Kviz', 'Zadaća 7', 'Zadaća 8 opens']);
  });
  it('lets invalidtoken through as a MerlinError', async () => {
    const c = createMerlinClient({ site: SITE, token: TOKEN, fetch: async () => reply(load('error-invalidtoken.json')) });
    await expect(c.deadlines(NOW)).rejects.toMatchObject({ code: 'invalidtoken' });
  });
});

const CATS = [
  { id: 8, name: 'Sveučilište u Rijeci', path: '/8' },
  { id: 45, name: 'Tehnički fakultet (RITEH)', path: '/8/45' },
  { id: 12, name: 'Fakultet informatike i digitalnih tehnologija', path: '/8/12' },
  { id: 5941, name: 'Prijediplomski sveučilišni', path: '/8/45/5941' },
  { id: 6001, name: 'Informatika', path: '/8/12/6000/6001' },
  { id: 6000, name: 'Prijediplomski', path: '/8/12/6000' },
  { id: 6002, name: 'Informatika', path: '/8/12/6000/6002' },
];
const enrolled = [
  { id: 1, fullname: 'Matematika 1', shortname: '2425-269906-5941', idnumber: '269906-5941', category: 5941 },
  { id: 2, fullname: 'Fizika', shortname: '2425-269907-5941', idnumber: '269907-5941', category: 5941 },
  { id: 3, fullname: 'Referada', shortname: '2425-REF-RITEH', idnumber: '', category: 45 },
  { id: 4, fullname: 'Brucoši', shortname: '2425-BRU-RITEH', idnumber: '', category: 45 },
  { id: 5, fullname: 'Dodatno', shortname: 'DOP-RITEH-SNRS', idnumber: '', category: 45 },
];

describe('isvuOf', () => {
  it('reads the middle number from idnumber or shortname', () => {
    expect(isvuOf('269906-5941', '')).toBe('269906');
    expect(isvuOf('', '2425-269906-5941')).toBe('269906');
  });
  it.each([['', '2425-REF-RITEH'], ['', 'DOP-RITEH-SNRS'], ['', ''], ['REF-1', '']])('is null for %j %j', (i, s) => {
    expect(isvuOf(i, s)).toBeNull();
  });
});

describe('inferStudies', () => {
  it('reads university, faculty and programme path from the category tree', () => {
    const r = inferStudies(parseEnrolledCourses(enrolled), CATS);
    expect(r.university).toBe('Sveučilište u Rijeci');
    expect(r.faculty).toBe('Tehnički fakultet (RITEH)');
    expect(r.facultyId).toBe(45);
    expect(r.programmePath).toEqual(['Prijediplomski sveučilišni']);
    expect(r.courses.map((c) => c.isvu)).toEqual(['269906', '269907', null, null, null]);
  });
  it('picks the faculty most study courses belong to, and ignores non-study courses', () => {
    const mixed = parseEnrolledCourses([
      ...enrolled,
      { id: 10, fullname: 'Baze podataka', shortname: '2425-111111-6001', idnumber: '111111-6001', category: 6001 },
      { id: 11, fullname: 'Programiranje', shortname: '2425-111112-6002', idnumber: '111112-6002', category: 6002 },
      { id: 12, fullname: 'Algoritmi', shortname: '2425-111113-6002', idnumber: '111113-6002', category: 6002 },
      // Three non-study courses at RITEH must not outvote the study courses.
    ]);
    const r = inferStudies(mixed, CATS);
    expect(r.facultyId).toBe(12);
    expect(r.faculty).toBe('Fakultet informatike i digitalnih tehnologija');
    expect(r.programmePath).toEqual(['Prijediplomski']); // 6001 and 6002 share only the level
  });
  it('keeps the programme level when courses sit in different semester categories', () => {
    const cats = [
      { id: 8, name: 'Sveučilište u Rijeci', path: '/8' },
      { id: 12, name: 'FIDIT', path: '/8/12' },
      { id: 20, name: 'Informatika', path: '/8/12/20' },
      { id: 21, name: '1. semestar', path: '/8/12/20/21' },
      { id: 22, name: '2. semestar', path: '/8/12/20/22' },
    ];
    const c = parseEnrolledCourses([
      { id: 1, fullname: 'A', shortname: '2425-100001-21', idnumber: '100001-21', category: 21 },
      { id: 2, fullname: 'B', shortname: '2425-100002-22', idnumber: '100002-22', category: 22 },
    ]);
    expect(inferStudies(c, cats).programmePath).toEqual(['Informatika']);
  });
  it('gives nulls when no category could be read', () => {
    const r = inferStudies(parseEnrolledCourses(enrolled), []);
    expect(r).toMatchObject({ university: null, faculty: null, facultyId: null, programmePath: [] });
    expect(r.courses).toHaveLength(5);
  });
  it('is stable when two faculties tie', () => {
    const c = parseEnrolledCourses([
      { id: 1, fullname: 'A', shortname: '2425-100001-5941', idnumber: '100001-5941', category: 5941 },
      { id: 2, fullname: 'B', shortname: '2425-100002-6001', idnumber: '100002-6001', category: 6001 },
    ]);
    expect(inferStudies(c, CATS).facultyId).toBe(inferStudies([...c].reverse(), CATS).facultyId);
  });
});

describe('myStudies', () => {
  it('reads site info, courses and categories, all through the allow-list', async () => {
    const calls: string[] = [];
    const fetch = vi.fn(async (_u: string, init: { body: string }) => {
      const p = new URLSearchParams(init.body);
      const fn = p.get('wsfunction')!;
      calls.push(fn);
      if (fn === 'core_webservice_get_site_info') return reply({ userid: 77 });
      if (fn === 'core_enrol_get_users_courses') {
        expect(p.get('userid')).toBe('77');
        return reply(enrolled);
      }
      if (fn === 'core_group_get_course_user_groups') {
        expect(p.get('courseid')).toBe('0');
        return reply({ groups: [{ id: 5, name: 'G3', courseid: enrolled[0]!.id }], warnings: [] });
      }
      const ids = p.get('criteria[0][value]')!.split(',').map(Number);
      return reply(CATS.filter((c) => ids.includes(c.id)));
    });
    const r = await createMerlinClient({ site: SITE, token: TOKEN, fetch }).myStudies();
    expect(r.faculty).toBe('Tehnički fakultet (RITEH)');
    expect(r.programmePath).toEqual(['Prijediplomski sveučilišni']);
    expect(new Set(calls)).toEqual(new Set(['core_webservice_get_site_info', 'core_enrol_get_users_courses', 'core_course_get_categories', 'core_group_get_course_user_groups']));
    expect(r.courses.find((c) => c.merlinId === enrolled[0]!.id)?.groups).toEqual(['G3']);
  });
  it('falls back to one id per call when the list form returns nothing', async () => {
    const fetch = vi.fn(async (_u: string, init: { body: string }) => {
      const p = new URLSearchParams(init.body);
      const fn = p.get('wsfunction')!;
      if (fn === 'core_webservice_get_site_info') return reply({ userid: 1 });
      if (fn === 'core_enrol_get_users_courses') return reply(enrolled);
      if (fn === 'core_group_get_course_user_groups') return reply({ exception: 'x', errorcode: 'accessdenied' });
      const v = p.get('criteria[0][value]')!;
      if (p.get('criteria[0][key]') === 'ids' && v.includes(',')) return reply([]);
      return reply(CATS.filter((c) => String(c.id) === v));
    });
    const r = await createMerlinClient({ site: SITE, token: TOKEN, fetch }).myStudies();
    expect(r.facultyId).toBe(45);
  });
});

import { parseUserGroups } from '../src/merlin';
describe('parseUserGroups', () => {
  it('maps groups per course and ignores junk', () => {
    const m = parseUserGroups({ groups: [{ id: 1, name: 'G3', courseid: 10 }, { id: 2, name: 'Grupa A', courseid: 10 }, { name: 'x' }, null], warnings: [] });
    expect(m.get(10)).toEqual(['G3', 'Grupa A']);
    expect(parseUserGroups(null).size).toBe(0);
  });
});
