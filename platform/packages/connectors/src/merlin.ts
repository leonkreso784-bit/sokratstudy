import { zagrebParts } from '@sokrat/core';

/**
 * Read-only Moodle (Merlin) client. The rules are copied from merlin-mcp (src/lib.ts, docs/aai-eduhr-login-2026-10-24.md):
 * one site per academic year, an allow-list of read functions, credential fields stripped, and a token that never
 * reaches an error message. No call here marks anything read or logs a view.
 */

const HOST = 'https://moodle.srce.hr';

/** Academic year site. The year rolls over on 1 October, Zagreb time (merlin-mcp academicYearStart). */
export function merlinYearSite(now: Date): string {
  const { year, month } = zagrebParts(now);
  const start = month >= 10 ? year : year - 1;
  return `${HOST}/${start}-${start + 1}`;
}

const trimSlash = (s: string) => s.replace(/\/+$/, '');

export function launchUrl(site: string, passport: string, scheme = 'sokrat'): string {
  const q = new URLSearchParams({ service: 'moodle_mobile_app', passport, urlscheme: scheme });
  return `${trimSlash(site)}/admin/tool/mobile/launch.php?${q.toString()}`;
}

/**
 * Moodle redirects to `<scheme>://token=<base64(md5(wwwroot + passport):::token[:::privatetoken])>`. The scheme can be
 * whatever Merlin forces, so any scheme is accepted. The private token is dropped. The passport check must pass.
 */
export function parseTokenRedirect(
  url: string, site: string, passport: string, md5: (s: string) => string,
): { token: string } | { error: 'mismatch' | 'malformed' } {
  const m = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/token=([^\s]+)$/.exec(url);
  if (!m || /^https?:\/\//i.test(url)) return { error: 'malformed' };
  let decoded: string;
  try {
    decoded = atob(decodeURIComponent(m[1]!));
  } catch {
    return { error: 'malformed' };
  }
  const [hash, token] = decoded.split(':::');
  if (!hash || !token || !/^[\x21-\x7e]+$/.test(token)) return { error: 'malformed' };
  if (hash !== md5(trimSlash(site) + passport)) return { error: 'mismatch' };
  return { token };
}

/** Srce maintains Merlin 00:00 to 05:00 daily and Thursday 05:00 to 08:00, Zagreb wall-clock (so DST needs no special case). */
export function inQuietHours(now: Date): boolean {
  const p = zagrebParts(now);
  if (p.hour < 5) return true;
  const weekday = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
  return weekday === 4 && p.hour < 8;
}

export const MERLIN_ALLOWED_FUNCTIONS: ReadonlySet<string> = new Set([
  'core_webservice_get_site_info',
  'core_calendar_get_action_events_by_timesort',
  'core_course_get_enrolled_courses_by_timeline_classification',
  'core_enrol_get_users_courses',
  'core_course_get_categories',
  // The student's own groups in every course (courseid 0), read-only and not shown to teachers. Used to pick the
  // student's own copy of a per-group activity ("Kolokvij - G3").
  'core_group_get_course_user_groups',
  // "Tvoj termin" (docs/plan/EXAM-SITTING.md): a course's file list, and whether anything in a course changed, so a
  // posted group list is found and read once. All three only read; no *_view_* function is ever allowed.
  'core_course_get_contents',
  'core_course_get_updates_since',
  'core_course_check_updates',
]);

/** `code` is Moodle's errorcode, or 'notallowed', 'network', 'http', 'malformed'. The message never carries server text or the token. */
export class MerlinError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(`Merlin: ${code}`);
    this.name = 'MerlinError';
    this.code = code;
  }
}

export interface Deadline {
  id: string;
  courseShort: string;
  courseName: string;
  title: string;
  kind: 'assign' | 'quiz' | 'other';
  /** ISO instant (UTC). */
  dueAt: string;
  url: string;
  actionable: boolean;
  /** Merlin course id (valid only inside this year's site). */
  courseId?: number;
}

export interface MerlinFetchResponse { ok: boolean; status: number; json(): Promise<unknown> }
export type MerlinFetch = (url: string, init: { method: 'POST'; headers: Record<string, string>; body: string }) => Promise<MerlinFetchResponse>;

const CREDENTIAL_FIELDS = new Set(['userprivateaccesskey', 'privatetoken', 'token', 'wstoken']);

/** Drops credential fields at any depth and token parts of tokenpluginfile.php paths and token= query strings. */
function withoutCredentials<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replace(/(tokenpluginfile\.php(?:\/|\\\/|%2f))[^/\\"'\s?#&%]+/gi, '$1[redacted]')
      .replace(/((?:[?&]|&amp;|&#0*38;|%26)(?:ws)?token(?:=|%3d))[^&"'\s#<>\\]+/gi, '$1[redacted]') as T;
  }
  if (Array.isArray(value)) return value.map((v) => withoutCredentials(v)) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (!CREDENTIAL_FIELDS.has(k.toLowerCase())) out[k] = withoutCredentials(v);
    }
    return out as T;
  }
  return value;
}

const PAGE = 50;
const MAX_PAGES = 5;

interface RawEvent {
  id?: unknown; name?: unknown; modulename?: unknown; timesort?: unknown; url?: unknown;
  course?: { id?: unknown; shortname?: unknown; fullname?: unknown } | null;
  action?: { actionable?: unknown } | null;
}

const str = (v: unknown) => (typeof v === 'string' ? v : '');
/** Moodle event names read "<activity> is due", "<activity> closes" (English interface). */
const cleanTitle = (n: string) => n.replace(/\s+(?:is due|is closing|closes|closing)$/i, '').trim();

function toDeadline(e: RawEvent): Deadline | null {
  const id = typeof e.id === 'number' ? e.id : NaN;
  const sec = typeof e.timesort === 'number' ? e.timesort : NaN;
  const url = str(e.url);
  if (!Number.isFinite(id) || !Number.isFinite(sec) || !/^https:\/\/[^\s]+$/.test(url)) return null;
  const mod = str(e.modulename);
  const title = cleanTitle(str(e.name));
  if (!title) return null;
  return {
    id: `merlin:${id}`,
    courseShort: str(e.course?.shortname),
    courseName: str(e.course?.fullname),
    title,
    kind: mod === 'assign' ? 'assign' : mod === 'quiz' ? 'quiz' : 'other',
    dueAt: new Date(sec * 1000).toISOString(),
    url,
    actionable: e.action?.actionable === true,
    ...(typeof e.course?.id === 'number' ? { courseId: e.course.id } : {}),
  };
}

/** One course the student is enrolled in, as far as Sokrat cares. `isvu` is null for courses that are not study courses. */
export interface StudyCourse { merlinId: number; name: string; isvu: string | null; categoryId: number; groups?: string[] }

/** `core_group_get_course_user_groups` (courseid 0) to group names per Merlin course id. Tolerates any shape. */
export function parseUserGroups(raw: unknown): Map<number, string[]> {
  const out = new Map<number, string[]>();
  const list = (raw as { groups?: unknown } | null)?.groups;
  if (!Array.isArray(list)) return out;
  for (const g of list) {
    const x = (g ?? {}) as { courseid?: unknown; name?: unknown };
    if (typeof x.courseid !== 'number' || typeof x.name !== 'string' || !x.name.trim()) continue;
    out.set(x.courseid, [...(out.get(x.courseid) ?? []), x.name.trim()]);
  }
  return out;
}

export interface MyStudies {
  university: string | null;
  faculty: string | null;
  /** Merlin category id of the faculty (level 2 of the path), or null when no category could be read. */
  facultyId: number | null;
  /** Category names below the faculty, top down (level, programme, ...). */
  programmePath: string[];
  courses: StudyCourse[];
}

export interface MerlinCategory { id: number; name: string; path: string }

/** Moodle `core_enrol_get_users_courses` row. Only the fields we read. */
interface RawEnrolled { id?: unknown; fullname?: unknown; shortname?: unknown; idnumber?: unknown; category?: unknown }

/**
 * The ISVU code is the middle number: idnumber `269906-5941`, shortname `2425-269906-5941`. Referada, Brucosi and
 * similar spaces (`2425-REF-RITEH`, `DOP-RITEH-SNRS`) carry no number there and are not study courses.
 */
export function isvuOf(idnumber: string, shortname: string): string | null {
  const a = /^(\d{3,})-\d+$/.exec(idnumber.trim());
  if (a) return a[1]!;
  const b = /^\d{4}-(\d{3,})-\d+$/.exec(shortname.trim());
  return b ? b[1]! : null;
}

export function parseEnrolledCourses(raw: unknown): StudyCourse[] {
  if (!Array.isArray(raw)) return [];
  const out: StudyCourse[] = [];
  for (const r of raw as RawEnrolled[]) {
    if (!r || typeof r !== 'object') continue;
    const id = typeof r.id === 'number' ? r.id : NaN;
    const name = str(r.fullname).trim();
    if (!Number.isFinite(id) || !name) continue;
    const category = typeof r.category === 'number' ? r.category : Number(r.category);
    out.push({ merlinId: id, name, isvu: isvuOf(str(r.idnumber), str(r.shortname)), categoryId: Number.isFinite(category) ? category : 0 });
  }
  return out;
}

export function parseCategories(raw: unknown): MerlinCategory[] {
  if (!Array.isArray(raw)) return [];
  const out: MerlinCategory[] = [];
  for (const r of raw as { id?: unknown; name?: unknown; path?: unknown }[]) {
    if (r && typeof r.id === 'number' && typeof r.name === 'string' && typeof r.path === 'string') out.push({ id: r.id, name: r.name.trim(), path: r.path });
  }
  return out;
}

const pathIds = (path: string): number[] => path.split('/').filter(Boolean).map(Number).filter(Number.isFinite);

/** The id that most items share; the lowest id wins a tie, so the answer never depends on input order. */
function mostCommon(ids: number[]): number | null {
  const n = new Map<number, number>();
  for (const i of ids) n.set(i, (n.get(i) ?? 0) + 1);
  let best: number | null = null;
  for (const [id, c] of n) if (best === null || c > n.get(best)! || (c === n.get(best)! && id < best)) best = id;
  return best;
}

/**
 * Works out university, faculty and programme from the enrolled courses and the category tree. Path level 1 is the
 * university, level 2 the faculty, the rest the programme path. Only study courses (with an ISVU code) vote; the
 * faculty most of them belong to wins. Pure: no network.
 */
export function inferStudies(courses: StudyCourse[], categories: MerlinCategory[]): MyStudies {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const pathOf = (courseCat: number) => {
    const c = byId.get(courseCat);
    return c ? pathIds(c.path) : [];
  };
  const study = courses.filter((c) => c.isvu !== null);
  const voters = (study.length ? study : courses).filter((c) => pathOf(c.categoryId).length >= 2);
  const facultyId = mostCommon(voters.map((c) => pathOf(c.categoryId)[1]!));
  if (facultyId === null) return { university: null, faculty: null, facultyId: null, programmePath: [], courses };
  const inFaculty = voters.filter((c) => pathOf(c.categoryId)[1] === facultyId).map((c) => pathOf(c.categoryId));
  const universityId = mostCommon(inFaculty.map((p) => p[0]!));
  const programmeId = mostCommon(inFaculty.filter((p) => p.length > 2).map((p) => p[2]!));
  let programmeIds: number[] = [];
  if (programmeId !== null) {
    // The longest stretch every course under that programme shares, so a semester level does not leak into the path.
    const group = inFaculty.filter((p) => p[2] === programmeId);
    let prefix = group[0]!.slice(2);
    for (const p of group) {
      let k = 0;
      while (k < prefix.length && p[2 + k] === prefix[k]) k++;
      prefix = prefix.slice(0, k);
    }
    programmeIds = prefix;
  }
  const name = (id: number | null) => (id === null ? null : byId.get(id)?.name ?? null);
  return {
    university: name(universityId),
    faculty: name(facultyId),
    facultyId,
    programmePath: programmeIds.map((i) => name(i)).filter((n): n is string => n !== null),
    courses,
  };
}

export function createMerlinClient(opts: { site: string; token: string; fetch: MerlinFetch }) {
  const endpoint = `${trimSlash(opts.site)}/webservice/rest/server.php`;

  async function call(fn: string, params: Record<string, string | number> = {}): Promise<unknown> {
    if (!MERLIN_ALLOWED_FUNCTIONS.has(fn)) throw new MerlinError('notallowed');
    const body = new URLSearchParams({ wstoken: opts.token, wsfunction: fn, moodlewsrestformat: 'json' });
    for (const [k, v] of Object.entries(params)) body.set(k, String(v));
    let res: MerlinFetchResponse;
    try {
      res = await opts.fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
    } catch {
      throw new MerlinError('network');
    }
    if (!res.ok) throw new MerlinError('http');
    let data: unknown;
    try {
      data = await res.json();
    } catch {
      throw new MerlinError('malformed');
    }
    const code = (data as { errorcode?: unknown } | null)?.errorcode;
    if (typeof code === 'string') throw new MerlinError(/^[a-z0-9_]{1,60}$/i.test(code) ? code : 'unknown');
    return withoutCredentials(data);
  }

  async function deadlines(now: Date, days = 60): Promise<Deadline[]> {
    const from = Math.floor(now.getTime() / 1000);
    const out = new Map<string, Deadline>();
    let after: number | null = null;
    for (let page = 0; page < MAX_PAGES; page++) {
      const params: Record<string, number> = { timesortfrom: from, timesortto: from + days * 86400, limitnum: PAGE };
      if (after !== null) params.aftereventid = after;
      const data = (await call('core_calendar_get_action_events_by_timesort', params)) as { events?: unknown; lastid?: unknown } | null;
      const events = Array.isArray(data?.events) ? (data.events as RawEvent[]) : [];
      for (const e of events) {
        const d = e && typeof e === 'object' ? toDeadline(e) : null;
        if (d) out.set(d.id, d);
      }
      const last = typeof data?.lastid === 'number' ? data.lastid : (events[events.length - 1]?.id as number | undefined);
      if (events.length < PAGE || typeof last !== 'number') break;
      after = last;
    }
    return [...out.values()].sort((a, b) => a.dueAt.localeCompare(b.dueAt) || a.id.localeCompare(b.id));
  }

  /** Category rows for these ids, in as few calls as possible. `ids` takes a comma list; a failed batch falls back to one id per call. */
  async function categoriesByIds(ids: number[]): Promise<MerlinCategory[]> {
    const out = new Map<number, MerlinCategory>();
    const unique = [...new Set(ids)].filter((i) => i > 0);
    for (let i = 0; i < unique.length; i += 40) {
      const batch = unique.slice(i, i + 40);
      let rows: MerlinCategory[] | null = null;
      try {
        rows = parseCategories(await call('core_course_get_categories', { 'criteria[0][key]': 'ids', 'criteria[0][value]': batch.join(','), addsubcategories: 0 }));
      } catch (e) {
        if (e instanceof MerlinError && (e.code === 'invalidtoken' || e.code === 'network')) throw e;
      }
      if (!rows || rows.length === 0) {
        rows = [];
        for (const id of batch) {
          try {
            rows.push(...parseCategories(await call('core_course_get_categories', { 'criteria[0][key]': 'id', 'criteria[0][value]': id, addsubcategories: 0 })));
          } catch (e) {
            if (e instanceof MerlinError && (e.code === 'invalidtoken' || e.code === 'network')) throw e;
          }
        }
      }
      for (const r of rows) out.set(r.id, r);
    }
    return [...out.values()];
  }

  let siteInfoOnce: Promise<{ userid?: unknown; firstname?: unknown; lastname?: unknown } | null> | null = null;
  /** One site-info call per client, shared by myStudies and identity. */
  const siteInfo = () => (siteInfoOnce ??= call('core_webservice_get_site_info') as Promise<{ userid?: unknown; firstname?: unknown; lastname?: unknown } | null>);

  /** The signed-in student's name as Merlin has it. Held in memory for matching a list, never stored or logged. */
  async function identity(): Promise<{ firstName: string; lastName: string } | null> {
    const info = await siteInfo();
    const firstName = str(info?.firstname).trim();
    const lastName = str(info?.lastname).trim();
    return firstName && lastName ? { firstName, lastName } : null;
  }

  /** `core_course_get_contents`: the sections, modules and files of one course (file urls carry no token). */
  async function courseContents(courseId: number): Promise<unknown> {
    return call('core_course_get_contents', { courseid: courseId });
  }

  /**
   * Whether anything in the course changed since `since` (unix seconds). `core_course_get_updates_since` checks every
   * activity in one pass, so one activity whose own query fails makes Moodle answer `dmlreadexception` for the whole
   * course. With module ids the same read-only check is run for just those through `core_course_check_updates`, in
   * batches (merlin-mcp src/app.ts); without them, or when that fails too, the answer is "changed" so nothing is missed.
   */
  async function courseChanged(courseId: number, since: number, moduleIds: number[] = []): Promise<boolean> {
    const has = (d: unknown) => Array.isArray((d as { instances?: unknown } | null)?.instances) && ((d as { instances: unknown[] }).instances.length > 0);
    const dmlError = (e: unknown) => e instanceof MerlinError && e.code === 'dmlreadexception';
    try {
      return has(await call('core_course_get_updates_since', { courseid: courseId, since }));
    } catch (e) {
      if (!dmlError(e)) throw e;
      if (moduleIds.length === 0) return true;
    }
    const params: Record<string, string | number> = { courseid: courseId };
    moduleIds.slice(0, 300).forEach((id, i) => {
      params[`tocheck[${i}][contextlevel]`] = 'module';
      params[`tocheck[${i}][id]`] = id;
      params[`tocheck[${i}][since]`] = since;
    });
    try {
      return has(await call('core_course_check_updates', params));
    } catch (e) {
      if (dmlError(e)) return true;
      throw e;
    }
  }

  /** University, faculty, programme and courses of the signed-in student on this year's site. Read-only. */
  async function myStudies(): Promise<MyStudies> {
    const info = await siteInfo();
    const userid = typeof info?.userid === 'number' ? info.userid : NaN;
    if (!Number.isFinite(userid)) throw new MerlinError('malformed');
    const courses = parseEnrolledCourses(await call('core_enrol_get_users_courses', { userid }));
    const first = await categoriesByIds(courses.map((c) => c.categoryId));
    const ancestors = first.flatMap((c) => pathIds(c.path));
    const known = new Set(first.map((c) => c.id));
    const more = await categoriesByIds(ancestors.filter((i) => !known.has(i)));
    const studies = inferStudies(courses, [...first, ...more]);
    try {
      const byCourse = parseUserGroups(await call('core_group_get_course_user_groups', { courseid: 0, userid }));
      for (const c of studies.courses) {
        const g = byCourse.get(c.merlinId);
        if (g?.length) c.groups = g;
      }
    } catch (e) {
      // Groups are a bonus: a site that refuses the call still gives studies, but a dead token must still surface.
      if (e instanceof MerlinError && (e.code === 'invalidtoken' || e.code === 'network')) throw e;
    }
    return studies;
  }

  return { call, deadlines, myStudies, identity, courseContents, courseChanged };
}
