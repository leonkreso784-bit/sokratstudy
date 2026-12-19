import { describe, expect, it, vi } from 'vitest';
import { fetchMerlinCalendar, parseMerlinCalendarUrl, parseMerlinIcs } from '../src/merlin-ical';

const NOW = new Date('2026-10-20T08:00:00Z');
const TOKEN = 'deadbeef00112233';
const URL_OK = `https://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=4242&authtoken=${TOKEN}&preset_what=all&preset_time=recentupcoming`;

const ev = (lines: string[]) => ['BEGIN:VEVENT', ...lines, 'END:VEVENT'].join('\r\n');
const cal = (...events: string[]) => ['BEGIN:VCALENDAR', 'VERSION:2.0', ...events, 'END:VCALENDAR', ''].join('\r\n');

describe('parseMerlinCalendarUrl', () => {
  it('accepts and normalizes', () => {
    const r = parseMerlinCalendarUrl(`  https://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=4242&authtoken=${TOKEN}&preset_what=courses&preset_time=weeknow \n`);
    expect(r).toEqual({ url: URL_OK, year: '2026-2027' });
  });
  it('adds missing presets', () => {
    expect(parseMerlinCalendarUrl(`https://moodle.srce.hr/2025-2026/calendar/export_execute.php?authtoken=${TOKEN}&userid=7`)?.url)
      .toBe(`https://moodle.srce.hr/2025-2026/calendar/export_execute.php?userid=7&authtoken=${TOKEN}&preset_what=all&preset_time=recentupcoming`);
  });
  it.each([
    ['wrong host', `https://moodle.example.com/2026-2027/calendar/export_execute.php?userid=1&authtoken=${TOKEN}`],
    ['lookalike host', `https://moodle.srce.hr.evil.com/2026-2027/calendar/export_execute.php?userid=1&authtoken=${TOKEN}`],
    ['userinfo trick', `https://moodle.srce.hr@evil.com/2026-2027/calendar/export_execute.php?userid=1&authtoken=${TOKEN}`],
    ['http', `http://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=1&authtoken=${TOKEN}`],
    ['missing authtoken', 'https://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=1'],
    ['missing userid', `https://moodle.srce.hr/2026-2027/calendar/export_execute.php?authtoken=${TOKEN}`],
    ['other path', `https://moodle.srce.hr/2026-2027/my/index.php?userid=1&authtoken=${TOKEN}`],
    ['no year', `https://moodle.srce.hr/calendar/export_execute.php?userid=1&authtoken=${TOKEN}`],
    ['bad year', `https://moodle.srce.hr/2026-2029/calendar/export_execute.php?userid=1&authtoken=${TOKEN}`],
    ['junk token', 'https://moodle.srce.hr/2026-2027/calendar/export_execute.php?userid=1&authtoken=a%20b'],
    ['extra path', `https://moodle.srce.hr/2026-2027/calendar/export_execute.php/x?userid=1&authtoken=${TOKEN}`],
    ['junk text', `see ${URL_OK} thanks`],
    ['empty', ''],
  ])('rejects %s', (_n, input) => {
    expect(parseMerlinCalendarUrl(input)).toBeNull();
  });
});

describe('parseMerlinIcs', () => {
  it('maps assign, quiz, other with CATEGORIES, URL and sorting', () => {
    const ics = cal(
      ev(['UID:200@moodle.srce.hr', 'DTSTART:20261103T100000Z', 'DTEND:20261103T100000Z', 'SUMMARY:Kviz 2 closes', 'CATEGORIES:PRG1', 'URL:https://moodle.srce.hr/2026-2027/mod/quiz/view.php?id=9']),
      ev(['UID:100@moodle.srce.hr', 'DTSTART:20261101T200000Z', 'DTEND:20261101T200000Z', 'SUMMARY:Zadaća 1 is due', 'CATEGORIES:PRG1', 'URL:https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=5']),
      ev(['UID:300@moodle.srce.hr', 'DTSTART:20261102T080000Z', 'SUMMARY:Predavanje', 'CATEGORIES:MAT\\, 2']),
    );
    const r = parseMerlinIcs(ics, { now: NOW });
    expect(r.map((d) => d.id)).toEqual(['ical:100@moodle.srce.hr', 'ical:300@moodle.srce.hr', 'ical:200@moodle.srce.hr']);
    expect(r[0]).toEqual({
      id: 'ical:100@moodle.srce.hr', courseShort: 'PRG1', courseName: 'PRG1', title: 'Zadaća 1', kind: 'assign',
      dueAt: '2026-11-01T20:00:00.000Z', url: 'https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=5', actionable: true,
    });
    expect(r[1]).toMatchObject({ kind: 'other', actionable: false, url: '', courseShort: 'MAT, 2', title: 'Predavanje' });
    expect(r[2]).toMatchObject({ kind: 'quiz', actionable: true, title: 'Kviz 2' });
  });

  it('unfolds CRLF and LF folded lines and unescapes text', () => {
    const ics = 'BEGIN:VCALENDAR\nBEGIN:VEVENT\nUID:1@x\nDTSTART:20261101T100000Z\nSUMMARY:Esej\\, dio 1\\; \\\\ a\n  b is due\nCATEGORIES:A\\,B,C\nEND:VEVENT\nBEGIN:VEVENT\r\nUID:2@x\r\nDTSTART:20261101T110000Z\r\nSUMMARY:Dugi nas\r\n\tlov closes\r\nEND:VEVENT\nEND:VCALENDAR\n';
    const r = parseMerlinIcs(ics, { now: NOW });
    expect(r[0]!.title).toBe('Esej, dio 1; \\ a b');
    expect(r[0]!.courseShort).toBe('A,B');
    expect(r[1]!.title).toBe('Dugi naslov');
  });

  it('converts TZID and floating time with DST (clocks go back 25 Oct 2026)', () => {
    const e = (uid: string, start: string) => ev([`UID:${uid}`, start, 'SUMMARY:T']);
    const r = parseMerlinIcs(cal(
      e('a', 'DTSTART;TZID=Europe/Zagreb:20261024T233000'), // CEST, +2
      e('b', 'DTSTART;TZID=Europe/Zagreb:20261026T090000'), // CET, +1
      e('c', 'DTSTART:20261026T090000'),                     // floating
      e('d', 'DTSTART:20261026T080000Z'),
    ), { now: NOW });
    const at = (id: string) => r.find((d) => d.id === `ical:${id}`)!.dueAt;
    expect(at('a')).toBe('2026-10-24T21:30:00.000Z');
    expect(at('b')).toBe('2026-10-26T08:00:00.000Z');
    expect(at('c')).toBe('2026-10-26T08:00:00.000Z');
    expect(at('d')).toBe('2026-10-26T08:00:00.000Z');
  });

  it('puts all-day deadlines at the end of the local day, across DST', () => {
    const r = parseMerlinIcs(cal(
      ev(['UID:a', 'DTSTART;VALUE=DATE:20261025', 'DTEND;VALUE=DATE:20261026', 'SUMMARY:Praznik']),
      ev(['UID:b', 'DTSTART;VALUE=DATE:20261030', 'SUMMARY:Rok']),
    ), { now: NOW });
    // 25 Oct 2026 23:59 is CET (+1) after the change that night; 30 Oct 23:59 too.
    expect(r.find((d) => d.id === 'ical:a')!.dueAt).toBe('2026-10-25T22:59:00.000Z');
    expect(r.find((d) => d.id === 'ical:b')!.dueAt).toBe('2026-10-30T22:59:00.000Z');
  });

  it('drops events that ended more than a day before now, keeps recent ones', () => {
    const r = parseMerlinIcs(cal(
      ev(['UID:old', 'DTSTART:20261018T070000Z', 'SUMMARY:Stari']),     // 2 days ago
      ev(['UID:recent', 'DTSTART:20261019T120000Z', 'SUMMARY:Nedavni']), // 20h ago
      ev(['UID:longrun', 'DTSTART:20261010T120000Z', 'DTEND:20261025T120000Z', 'SUMMARY:Traje']),
    ), { now: NOW });
    expect(r.map((d) => d.id).sort()).toEqual(['ical:longrun', 'ical:recent']);
  });

  it('strips only clear suffixes', () => {
    const t = (s: string) => parseMerlinIcs(cal(ev(['UID:x', 'DTSTART:20261101T100000Z', `SUMMARY:${s}`])), { now: NOW })[0]!.title;
    expect(t('Zadaća 1 - rok za predaju')).toBe('Zadaća 1 -');
    expect(t('Domaća zadaća zatvara se')).toBe('Domaća zadaća');
    expect(t('Disclosure')).toBe('Disclosure');
    expect(t('Closes')).toBe('Closes');
    expect(t('Exam is due soon')).toBe('Exam is due soon');
  });

  it('drops "opens" events, which are not deadlines', () => {
    const r = parseMerlinIcs(cal(
      ev(['UID:o1', 'DTSTART:20261101T100000Z', 'SUMMARY:Kviz 1 opens']),
      ev(['UID:o2', 'DTSTART:20261101T100000Z', 'SUMMARY:Kviz 2 otvara se']),
      ev(['UID:c1', 'DTSTART:20261102T100000Z', 'SUMMARY:Kviz 1 closes']),
    ), { now: NOW });
    expect(r.map((d) => d.id)).toEqual(['ical:c1']);
  });

  it('reads TZID=UTC as UTC', () => {
    const r = parseMerlinIcs(cal(ev(['UID:u', 'DTSTART;TZID=UTC:20261101T100000', 'SUMMARY:X'])), { now: NOW });
    expect(r[0]!.dueAt).toBe('2026-11-01T10:00:00.000Z');
  });

  it('skips malformed events without throwing', () => {
    const r = parseMerlinIcs(cal(
      ev(['UID:nodate', 'SUMMARY:X']),
      ev(['UID:baddate', 'DTSTART:2026-11-01', 'SUMMARY:X']),
      ev(['UID:feb30', 'DTSTART:20260230T100000Z', 'SUMMARY:X']),
      ev(['DTSTART:20261101T100000Z', 'SUMMARY:no uid']),
      ev(['UID:nosummary', 'DTSTART:20261101T100000Z']),
      'garbage line without colon',
      ev(['UID:ok', 'DTSTART:20261101T100000Z', 'SUMMARY:Dobar']),
    ), { now: NOW });
    expect(r.map((d) => d.id)).toEqual(['ical:ok']);
    expect(parseMerlinIcs('', { now: NOW })).toEqual([]);
    expect(parseMerlinIcs('<html>nope</html>', { now: NOW })).toEqual([]);
  });

  it('ignores non-http URL values', () => {
    const r = parseMerlinIcs(cal(ev(['UID:u', 'DTSTART:20261101T100000Z', 'SUMMARY:A', 'URL:javascript:alert(1)'])), { now: NOW });
    expect(r[0]!.url).toBe('');
  });
});

describe('fetchMerlinCalendar', () => {
  const res = (body: string, status = 200) => ({ ok: status < 400, status, text: async () => body });
  const body = cal(ev(['UID:1@x', 'DTSTART:20261101T100000Z', 'SUMMARY:Zadaća is due', 'CATEGORIES:PRG1', 'URL:https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=1']));

  it('returns deadlines and sends a normalized GET with an ASCII User-Agent', async () => {
    const f = vi.fn(async () => res(body));
    const r = await fetchMerlinCalendar(URL_OK.replace('recentupcoming', 'weeknow'), f, { now: NOW });
    expect(r.ok && r.deadlines.length).toBe(1);
    const [url, init] = f.mock.calls[0] as unknown as [string, { method: string; headers: Record<string, string> }];
    expect(url).toBe(URL_OK);
    expect(init.method).toBe('GET');
    expect(init.headers['User-Agent']).toMatch(/^[\x20-\x7e]+$/);
  });
  it('bad_url without calling fetch', async () => {
    const f = vi.fn();
    expect(await fetchMerlinCalendar('https://evil.example/x', f)).toEqual({ ok: false, reason: 'bad_url' });
    expect(f).not.toHaveBeenCalled();
  });
  it('http error', async () => {
    expect(await fetchMerlinCalendar(URL_OK, async () => res('', 503))).toEqual({ ok: false, reason: 'http' });
  });
  it('HTML login page is not_calendar', async () => {
    expect(await fetchMerlinCalendar(URL_OK, async () => res('<!DOCTYPE html><html>login</html>'))).toEqual({ ok: false, reason: 'not_calendar' });
  });
  it('network error, with no token in the result', async () => {
    const r = await fetchMerlinCalendar(URL_OK, async () => { throw new Error(`boom ${TOKEN}`); });
    expect(r).toEqual({ ok: false, reason: 'network' });
    expect(JSON.stringify(r)).not.toContain(TOKEN);
  });
  it('body read failure is network', async () => {
    const r = await fetchMerlinCalendar(URL_OK, async () => ({ ok: true, status: 200, text: async () => { throw new Error('x'); } }));
    expect(r).toEqual({ ok: false, reason: 'network' });
  });
});

describe('real Croatian feed shapes (Merlin 2026/27)', () => {
  const ev = (uid: string, summary: string, start: string) =>
    ['BEGIN:VEVENT', `UID:${uid}`, `SUMMARY:${summary}`, `DTSTART:${start}`, 'CATEGORIES:2627-211959-5945', 'END:VEVENT'].join('\r\n');
  const feed = ['BEGIN:VCALENDAR', ev('a@x', 'Prisutnost', '20270105T000000Z'), ev('b@x', 'Rok za Predaja prvog projektnog zadatka', '20270105T225900Z'), 'END:VCALENDAR'].join('\r\n');
  it('drops attendance sessions and reads "Rok za" as an assignment', () => {
    const d = parseMerlinIcs(feed, { now: new Date('2026-12-15T12:00:00Z') });
    expect(d.map((x) => [x.title, x.kind])).toEqual([['Predaja prvog projektnog zadatka', 'assign']]);
    expect(d[0]!.courseShort).toBe('2627-211959-5945');
  });
});
