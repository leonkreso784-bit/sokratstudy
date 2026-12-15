import { createHash } from 'node:crypto';
import type { FetchFn } from '../src/merlin-cloud';

export const YEAR = '2026-2027';
export const SECRET_AUTH = 'AUTHTOKENsecret123';
export const TOKEN = 'ab12'.repeat(8); // 32 hex chars, the Merlin app token
export const calUrl = (year = YEAR, auth = SECRET_AUTH) =>
  `https://moodle.srce.hr/${year}/calendar/export_execute.php?userid=7&authtoken=${auth}&preset_what=all&preset_time=recentupcoming`;

/** What launch.php redirects to: sokrat://token=base64(md5(site + passport):::token). */
export function launchAnswer(passport: string, token = TOKEN, year = YEAR) {
  const sig = createHash('md5').update(`https://moodle.srce.hr/${year}${passport}`).digest('hex');
  return `sokrat://token=${encodeURIComponent(Buffer.from(`${sig}:::${token}`).toString('base64'))}`;
}

const day = (n: number) => new Date(Date.now() + n * 86_400_000);
const ics = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export interface FakeEvent { uid: string; title: string; due: Date }

/** A fake Merlin: the ICS export, and the web service for one student (user 7, one course). */
export function fakeMerlin() {
  const state = {
    /** Calendar events. */
    events: [{ uid: 'e1', title: 'Zadaca 1 is due', due: day(3) }, { uid: 'e2', title: 'Kolokvij closes', due: day(5) }] as FakeEvent[],
    /** Web service action events (ids). */
    actions: [{ id: 101, title: 'Projekt is due', due: day(4) }] as { id: number; title: string; due: Date }[],
    /** Force an HTTP status for every request, or a Moodle errorcode for web service calls. */
    status: 0,
    errorcode: '',
    token: TOKEN,
    /** Called at the start of every request (after it is recorded), e.g. to erase the student's data mid-sync. */
    hook: undefined as undefined | ((fn: string) => Promise<void> | void),
    /** When set, every request answers 302 to this URL. */
    redirect: '',
    /** The signed-in student's name (web service site info). */
    student: { firstname: 'Lara', lastname: 'Žagar' },
    /** core_course_get_contents of course 11. */
    contents: [] as unknown[],
    /** Files by URL path (pluginfile). */
    files: new Map<string, Uint8Array>(),
    /** Instances that core_course_get_updates_since reports; or a Moodle errorcode to fail it with. */
    updates: [] as unknown[],
    updatesError: '',
  };
  const calls: { url: string; fn: string; at: number; redirect?: string; body?: string; method?: string }[] = [];
  const ok = (v: unknown) => new Response(JSON.stringify(v), { status: 200 });

  const fetchFn: FetchFn = async (url, init) => {
    const body = typeof init.body === 'string' ? new URLSearchParams(init.body) : null;
    const fn = body?.get('wsfunction') ?? (url.includes('export_execute') ? 'ics' : url.includes('/webservice/pluginfile.php/') ? 'pluginfile' : '');
    calls.push({ url, fn, at: Date.now(), redirect: init.redirect, ...(fn === 'pluginfile' ? { body: String(init.body ?? ''), method: init.method } : {}) });
    await state.hook?.(fn);
    if (state.redirect) {
      // Like fetch: 'error' fails, 'manual' hands back the 302 unfollowed, anything else follows the Location onward.
      if (init.redirect === 'error') throw new TypeError('redirect');
      if (init.redirect === 'manual') return new Response('', { status: 302, headers: { Location: state.redirect } });
      calls.push({ url: state.redirect, fn: 'followed', at: Date.now() });
      return new Response('', { status: 200 });
    }
    if (state.status) return new Response('no', { status: state.status });
    if (url.includes('/calendar/export_execute.php')) {
      if (!url.includes(`authtoken=${SECRET_AUTH}`)) return new Response('<html>nope</html>', { status: 200 });
      const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0'];
      for (const e of state.events) {
        lines.push('BEGIN:VEVENT', `UID:${e.uid}@moodle.srce.hr`, `SUMMARY:${e.title}`, `DTSTART:${ics(e.due)}`,
          'CATEGORIES:Programiranje', 'URL:https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=9', 'END:VEVENT');
      }
      lines.push('END:VCALENDAR');
      return new Response(lines.join('\r\n'), { status: 200 });
    }
    if (fn === 'pluginfile') {
      if (!body || body.get('token') !== state.token) return new Response('{"error":"invalidtoken"}', { status: 200 });
      const file = state.files.get(new URL(url).pathname);
      return file ? new Response(file, { status: 200, headers: { 'content-type': 'application/pdf' } }) : new Response('', { status: 404 });
    }
    if (!url.endsWith('/webservice/rest/server.php') || !body) return new Response('', { status: 404 });
    if (state.errorcode || body.get('wstoken') !== state.token) {
      return ok({ exception: 'moodle_exception', errorcode: state.errorcode || 'invalidtoken', message: 'Invalid token' });
    }
    switch (fn) {
      case 'core_webservice_get_site_info':
        return ok({ userid: 7, username: 'x', ...state.student });
      case 'core_enrol_get_users_courses':
        return ok([{ id: 11, fullname: 'Programiranje', shortname: '2627-269906-5941', idnumber: '269906-5941', category: 5 }]);
      case 'core_course_get_categories': {
        const all = [
          { id: 1, name: 'Sveuciliste u Rijeci', path: '/1' }, { id: 2, name: 'Tehnicki fakultet', path: '/1/2' },
          { id: 3, name: 'Racunarstvo', path: '/1/2/3' }, { id: 5, name: 'Semestar 1', path: '/1/2/3/5' },
        ];
        const want = new Set((body.get('criteria[0][value]') ?? '').split(',').map(Number));
        return ok(all.filter((c) => want.has(c.id)));
      }
      case 'core_calendar_get_action_events_by_timesort':
        return ok({
          events: state.actions.map((a) => ({
            id: a.id, name: a.title, modulename: 'assign', timesort: Math.floor(a.due.getTime() / 1000),
            url: 'https://moodle.srce.hr/2026-2027/mod/assign/view.php?id=5',
            course: { id: 11, shortname: 'PRG', fullname: 'Programiranje' }, action: { actionable: true },
          })),
        });
      case 'core_course_get_contents':
        return ok(body.get('courseid') === '11' ? state.contents : []);
      case 'core_course_get_updates_since':
        if (state.updatesError) return ok({ exception: 'moodle_exception', errorcode: state.updatesError, message: 'x' });
        return ok({ instances: state.updates, warnings: [] });
      default:
        return ok({ exception: 'moodle_exception', errorcode: 'accessexception', message: 'no' });
    }
  };
  return { state, calls, fetch: fetchFn };
}
