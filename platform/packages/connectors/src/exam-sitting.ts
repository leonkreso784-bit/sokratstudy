import { zagrebParts } from '@sokrat/core';

/**
 * "Tvoj termin" (docs/plan/EXAM-SITTING.md): the student's group, time and room from a "Popis grupa" PDF that a teacher
 * posted in the course. Ported from Simon's exam_watch.py (course_list_files, rows, find_me, my_sitting, facts) and
 * its tests. Pure logic plus readSitting, which parses one PDF page in memory with unpdf. Nothing here stores, caches or
 * logs the file, its text or any name: callers get a result for one student and nothing else.
 */

// ---------- text helpers ----------

/** Diacritics removed, đ to d. */
export function fold(s: string): string {
  return (s || '').replace(/đ/g, 'd').replace(/Đ/g, 'D').normalize('NFKD').replace(/[̀-ͯ]/g, '');
}

/** Folded, lowercase, single spaces: the form every regex below runs on. */
export function low(s: string): string {
  return fold(s).toLowerCase().replace(/\s+/g, ' ').trim();
}

const hhmm = (h: string | number, m?: string | number | null): string => `${String(Number(h)).padStart(2, '0')}:${String(Number(m ?? 0)).padStart(2, '0')}`;
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ---------- dates (schedule_watch.parse_dates) ----------

const DATE_RE = /(?<![\d.])(\d{1,2})\.\s*(\d{1,2})\.(?:\s*(\d{4})\.?)?/g;
// "5.11 nema vjezbi" (no closing dot), but not a time: "u 10.05", "10.05 sati"
const BARE_DATE_RE = /(?<![\d./])(?<!\bu )(\d{1,2})[./](\d{1,2})(?![\d.:/])(?!\s*(?:h\b|sat|min))/g;
const MONTHS: Record<string, number> = {
  sijecanj: 1, sijecnj: 1, veljac: 2, ozuj: 3, trav: 4, svib: 5, lipan: 6, lipnj: 6, srpan: 7, srpnj: 7,
  kolovoz: 8, ruj: 9, listopad: 10, studen: 11, prosin: 12,
};
const MONTH_RE = new RegExp(`(?<![\\d.])(\\d{1,2})\\.\\s*(${Object.keys(MONTHS).join('|')})\\w*(?:\\s*(\\d{4})\\.?)?`, 'g');

const pad2 = (n: number) => String(n).padStart(2, '0');

/** Croatian d.m.[yyyy.] dates as YYYY-MM-DD; a missing year comes from the academic year ("2026-2027": Sep to Dec = first year). */
export function parseDates(text: string, year: string): string[] {
  const start = Number(year.slice(0, 4));
  const t = fold(text).toLowerCase();
  const found: [number, number, string | undefined][] = [
    ...[...t.matchAll(DATE_RE)].map((m): [number, number, string | undefined] => [Number(m[1]), Number(m[2]), m[3]]),
    ...[...t.matchAll(BARE_DATE_RE)].map((m): [number, number, string | undefined] => [Number(m[1]), Number(m[2]), undefined]),
    ...[...t.matchAll(MONTH_RE)].map((m): [number, number, string | undefined] => [Number(m[1]), MONTHS[m[2]!]!, m[3]]),
  ];
  const out: string[] = [];
  for (const [d, mo, yy] of found) {
    const y = yy ? Number(yy) : mo >= 9 ? start : start + 1;
    const dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d) out.push(`${y}-${pad2(mo)}-${pad2(d)}`);
  }
  return out;
}

// ---------- the regexes of exam_watch ----------

const DASH = String.raw`(?:-|\u2013|do)`;
/** 10:00, or 10.00 only before h / sati / a dash ("23.11." is a date, never a time). */
const T = String.raw`([01]?\d|2[0-3])(?::|\.(?=[0-5]\d\s*(?:h\b|sat|-|\u2013|do\b)))([0-5]\d)`;
const H = String.raw`([01]?\d|2[0-3])`;
const TIME = new RegExp(String.raw`(?<![\d.:])${T}(?![\d])`, 'g');
const HOUR = new RegExp(String.raw`\bu\s+${H}\s*(?:h\b|sat)`, 'g');
const RANGE = new RegExp(String.raw`(?<![\d.:])${T}\s*${DASH}\s*${T}(?![\d])`, 'g');
const ORD: Record<string, number> = { prv: 1, drug: 2, trec: 3, cetvrt: 4 };
const GROUP_TIME = new RegExp(String.raw`\b(prv|drug|trec|cetvrt)\w*\s+grup\w*[^.;]{0,60}?(?:${T}|\bu\s+${H}\s*(?:h\b|sat))`, 'g');
const GROUP_TIME2 = new RegExp(String.raw`\bgrup\w*\s+([1-4a-d])\b[^.;]{0,60}?(?:${T}|\bu\s+${H}\s*(?:h\b|sat))`, 'g');
/** List headers: "G3 11:20 - 12:40". */
const GROUP_SLOT = new RegExp(String.raw`\bg\s?([1-4])\b\s*:?\s*${T}(?:\s*${DASH}\s*${T})?`, 'g');
const TWO_SITTINGS = /\b(?:dvije|tri|cetiri|vise)\s+grup|\bu grupama\b|po grupama|\bprema popisu/;
const LABEL = new RegExp(String.raw`${T}|\bgrup\w*|\btermin\w*`);
const ROOM_CODE = /\b[os]-?\d{2,3}\b/g;
const GROUP_IN_LABEL = /\bgrup\w*\s+([1-4a-d])\b|\b([1-4])\.\s*grup/;

const sentences = (text: string): string[] =>
  text.split(/(?<=[.!?])\s+(?=[A-ZČĆŠŽĐ])|\n+/).map((s) => s.trim()).filter(Boolean);

const groupNo = (g: string) => (/^\d$/.test(g) ? Number(g) : 'abcd'.indexOf(g) + 1);
const normRoom = (r: string) => r.toUpperCase().replace(/^([OS])-?/, '$1-');

export interface Facts {
  ranges: [string, string][];
  times: string[];
  groups: Record<number, string>;
  groupEnds: Record<number, string>;
  rooms: string[];
  sittings: boolean;
}

/**
 * Times, rooms and sittings from text. With a date, sentences naming another date are left out and sentences naming
 * no date count when `onlyDate` is true; without a date only date-free sentences count (a list's header lines).
 */
export function facts(text: string, opts: { date?: string; year?: string; onlyDate?: boolean } = {}): Facts {
  const year = opts.year ?? '2026-2027';
  const mine = sentences(text).filter((s) => {
    const ds = parseDates(s, year);
    return (opts.date !== undefined && ds.includes(opts.date)) || (ds.length === 0 && (opts.onlyDate ?? true));
  });
  const t = low(mine.join(' '));
  const ranges = [...t.matchAll(RANGE)].map((m): [string, string] => [hhmm(m[1]!, m[2]), hhmm(m[3]!, m[4])]);
  const singles = [...[...t.matchAll(TIME)].map((m) => hhmm(m[1]!, m[2])), ...[...t.matchAll(HOUR)].map((m) => hhmm(m[1]!, 0))];
  const groups: Record<number, string> = {};
  const setOnce = (n: number, v: string) => { if (!(n in groups)) groups[n] = v; };
  for (const m of t.matchAll(GROUP_TIME)) setOnce(ORD[m[1]!]!, m[2] ? hhmm(m[2], m[3]) : hhmm(m[4]!, 0));
  for (const m of t.matchAll(GROUP_TIME2)) setOnce(groupNo(m[1]!), m[2] ? hhmm(m[2], m[3]) : hhmm(m[4]!, 0));
  const groupEnds: Record<number, string> = {};
  for (const m of t.matchAll(GROUP_SLOT)) {
    setOnce(Number(m[1]), hhmm(m[2]!, m[3]));
    if (m[4] && !(Number(m[1]) in groupEnds)) groupEnds[Number(m[1])] = hhmm(m[4], m[5]);
  }
  const rooms = [...new Set([...t.matchAll(ROOM_CODE)].map((m) => normRoom(m[0])))].sort();
  return {
    ranges, times: [...new Set(singles)].sort(), groups, groupEnds, rooms,
    sittings: Object.keys(groups).length > 1 || TWO_SITTINGS.test(t),
  };
}

/** Every room code in the text, normalised ("o366" and "O-366" both give "O-366"). */
export function roomsIn(text: string): string[] {
  return [...new Set([...low(text).matchAll(ROOM_CODE)].map((m) => normRoom(m[0])))].sort();
}

// ---------- which course file may be the list (course_list_files) ----------

const EXAM = /kolokvij|ispit|\btest\w*|provjer\w* znanja|nadoknad\w*|popravn\w*/;
const LIST_NAME = /grup|popis|raspored|termin/;
/** Exams this close get their course lists read; a list must be uploaded at most this many days before. */
export const LIST_DAYS = 14;
/** A deadline title that may be an exam (folded: "medjuispit" contains "ispit"). */
const EXAM_TITLE = /kolokvij|ispit|test/;

export const isExamTitle = (title: string): boolean => EXAM_TITLE.test(low(title));

export interface ExamFile {
  fileName: string;
  fileUrl: string;
  /** Moodle `timemodified`, seconds. */
  modified: number;
  /** The module page in Merlin, where the student can open the list. */
  moduleUrl: string;
  isPdf: boolean;
}

const dayNumber = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000);
export const zagrebIsoDate = (ms: number): string => {
  const p = zagrebParts(new Date(ms));
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
};

interface RawModule { id?: unknown; name?: unknown; modname?: unknown; url?: unknown; contents?: unknown }
interface RawFile { type?: unknown; filename?: unknown; fileurl?: unknown; timemodified?: unknown; mimetype?: unknown }
const s = (v: unknown) => (typeof v === 'string' ? v : '');

/**
 * Files of a course (`core_course_get_contents`) that may list the sittings of the exam on `examDate` (YYYY-MM-DD):
 * the newest file of each resource or folder whose section, module name or file name says exam + group list, uploaded
 * within LIST_DAYS before the exam, and naming no other date. Newest first.
 */
export function examFiles(contents: unknown, examDate: string, year: string): ExamFile[] {
  const out: ExamFile[] = [];
  for (const sec of Array.isArray(contents) ? (contents as { name?: unknown; modules?: unknown }[]) : []) {
    for (const m of (Array.isArray(sec?.modules) ? sec.modules : []) as RawModule[]) {
      if (m.modname !== 'resource' && m.modname !== 'folder') continue;
      const files = (Array.isArray(m.contents) ? (m.contents as RawFile[]) : [])
        .filter((c) => (c.type === undefined || c.type === 'file') && s(c.fileurl) && s(c.filename));
      if (files.length === 0) continue;
      const modified = (c: RawFile) => (typeof c.timemodified === 'number' ? c.timemodified : 0);
      const f = files.reduce((a, b) => (modified(b) > modified(a) ? b : a));
      const name = `${s(m.name)} ${s(f.filename)}`;
      const where = low(`${s(sec.name)} ${name}`);
      if (!(LIST_NAME.test(where) && EXAM.test(where))) continue;
      const up = dayNumber(zagrebIsoDate(modified(f) * 1000));
      const d = dayNumber(examDate);
      if (up < d - LIST_DAYS || up > d) continue; // last time's list, or one for a later exam
      const named = parseDates(name, year);
      if (named.length && !named.includes(examDate)) continue; // a date in the name must be the exam's
      out.push({
        fileName: s(f.filename), fileUrl: s(f.fileurl), modified: modified(f),
        moduleUrl: /^https:\/\/[^\s]+$/.test(s(m.url)) ? s(m.url) : '',
        isPdf: /\.pdf$/i.test(s(f.filename)) || s(f.mimetype) === 'application/pdf',
      });
    }
  }
  return out.sort((a, b) => b.modified - a.modified);
}

/** One stored result per deadline: the student's own sitting, or "the list is posted, open it". Nothing about the file's other names. */
export interface StoredSitting {
  group?: string | null;
  from?: string | null;
  to?: string | null;
  room?: string | null;
  /** Set when a list is posted but gave no sitting (a scan, or it does not name the student). */
  listPosted?: true;
  /** The module page in Merlin, only with listPosted. */
  url?: string;
  fileName: string;
  /** ISO instant the file was last modified in Merlin. */
  postedAt: string;
  deadlineUid: string;
}

/** 3 = a time, 2 = a group or a room, 1 = only "the list is posted". */
export function sittingRank(d: StoredSitting): 1 | 2 | 3 {
  if (d.from) return 3;
  if (d.group || d.room) return 2;
  return 1;
}

/** What to keep when a new reading arrives: a confirmed sitting is never replaced by a vaguer result. */
export function keepSitting(existing: StoredSitting | null, incoming: StoredSitting): StoredSitting {
  return existing && sittingRank(incoming) < sittingRank(existing) ? existing : incoming;
}

/** sha-256 of (event id + file url + timemodified), so each version of a file is processed once. */
export async function sittingFileKey(eventId: string, fileUrl: string, modified: number): Promise<string> {
  const bytes = new TextEncoder().encode(`${eventId}\n${fileUrl}\n${modified}`);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ---------- rows from positioned text, and the student in them ----------

/** One piece of text with its box. y grows downwards (top of the page is small). */
export interface TextItem { p: number; x0: number; y0: number; x1: number; y1: number; t: string }

/** Items joined into row segments: same page, same line (tops within 3 pt), gap under 15 pt. */
export function rows(items: TextItem[]): TextItem[] {
  const sorted = [...items].sort((a, b) => a.p - b.p || a.y0 - b.y0 || a.x0 - b.x0);
  const lines: TextItem[][] = [];
  for (const w of sorted) {
    const last = lines[lines.length - 1];
    if (last && last[0]!.p === w.p && Math.abs(last[0]!.y0 - w.y0) <= 3) last.push(w);
    else lines.push([w]);
  }
  const segs: TextItem[] = [];
  for (const line of lines) {
    let cur: TextItem | null = null;
    for (const w of [...line].sort((a, b) => a.x0 - b.x0)) {
      if (cur && w.x0 - cur.x1 < 15) {
        cur.t += ` ${w.t}`;
        cur.x1 = Math.max(cur.x1, w.x1);
      } else {
        cur = { ...w };
        segs.push(cur);
      }
    }
  }
  return segs;
}

export interface Student { firstName: string; lastName: string; jmbag?: string }

const wholeWords = (text: string, phrase: string) => new RegExp(String.raw`\b${escapeRe(phrase)}\b`).test(text);

/**
 * The student's row segment. Folded and case-insensitive. Surname (every word of it) and first name (its first word)
 * as whole words in either order in one segment; or the surname in one segment and the first name in another on the
 * same line (a wide gap between the "Ime" and "Prezime" columns); or the JMBAG.
 */
export function findStudent(segs: TextItem[], student: Student): TextItem | null {
  const sur = low(student.lastName);
  const first = low(student.firstName).split(' ')[0] ?? '';
  const jmbag = (student.jmbag ?? '').replace(/\D/g, '');
  if (!sur && !jmbag) return null;
  if (jmbag.length >= 8) {
    const hit = segs.find((g) => g.t.replace(/\s/g, '').includes(jmbag));
    if (hit) return hit;
  }
  if (!sur || !first) return null;
  const hasSur = (t: string) => sur.split(' ').every((w) => wholeWords(t, w));
  for (const g of segs) {
    const t = low(g.t);
    if (hasSur(t) && wholeWords(t, first)) return g;
  }
  for (const g of segs) {
    if (!hasSur(low(g.t))) continue;
    if (segs.some((o) => o !== g && o.p === g.p && Math.abs(o.y0 - g.y0) <= 3 && wholeWords(low(o.t), first))) return g;
  }
  return null;
}

export interface FoundSitting { label: string; start: string | null; end: string | null; col: number | null; cols: number; page: number }

/** The sitting label for the student's row, or null if the student is not on the page(s). */
export function mySitting(items: TextItem[], student: Student): FoundSitting | null {
  const segs = rows(items);
  const me = findStudent(segs, student);
  if (!me) return null;
  const labels = segs.filter((g) => g.p === me.p && g !== me && LABEL.test(low(g.t)));
  // every label row on the page, as columns left to right (for "left column = 1st group")
  const cols = [...new Set(labels.map((g) => Math.round(g.x0 / 40)))].sort((a, b) => a - b);
  const over = (g: TextItem) => g.x0 <= me.x1 + 20 && me.x0 - 20 <= g.x1;
  const above = labels.filter((g) => g.y0 < me.y0 && over(g));
  let pick: TextItem | null = above.reduce<TextItem | null>((best, g) => (!best || g.y0 > best.y0 ? g : best), null);
  if (!pick) { // labels in a header/footer row off to the side: the horizontally nearest one
    const cx = (me.x0 + me.x1) / 2;
    pick = labels.reduce<TextItem | null>((best, g) => {
      const d = Math.abs((g.x0 + g.x1) / 2 - cx);
      return !best || d < Math.abs((best.x0 + best.x1) / 2 - cx) ? g : best;
    }, null);
  }
  const out: FoundSitting = { label: pick?.t.trim() ?? '', start: null, end: null, col: null, cols: cols.length, page: me.p };
  if (pick) {
    const t = low(pick.t);
    const rg = new RegExp(RANGE.source).exec(t);
    const tm = new RegExp(TIME.source).exec(t);
    if (rg) { out.start = hhmm(rg[1]!, rg[2]); out.end = hhmm(rg[3]!, rg[4]); }
    else if (tm) out.start = hhmm(tm[1]!, tm[2]);
    const g = GROUP_IN_LABEL.exec(t);
    if (g) out.col = groupNo(g[1] ?? g[2]!);
    if (out.col === null && cols.length > 1) out.col = cols.indexOf(Math.round(pick.x0 / 40)) + 1;
  }
  return out;
}

export interface Sitting { group: string | null; from: string | null; to: string | null; room: string | null }

/** Words of a page's rows as plain text, one row segment per line. */
const rowsText = (items: TextItem[]) => rows(items).map((g) => g.t).join('\n');

/**
 * The student's sitting from text items, or `{ notListed: true }`. A time missing next to the student's column comes
 * from the page's header ("G1 08:30 - 09:50", "Vrijeme: G1 12:00 / G2 13:05").
 */
export function sittingFromItems(items: TextItem[], student: Student): Sitting | { notListed: true } {
  const found = mySitting(items, student);
  if (!found) return { notListed: true };
  const text = rowsText(items.filter((i) => i.p === found.page));
  let { start, end } = found;
  if (found.col && !start) {
    const hdr = facts(text, { onlyDate: true });
    start = hdr.groups[found.col] ?? null;
    end = end ?? hdr.groupEnds[found.col] ?? null;
  }
  const own = facts(text, { onlyDate: true }).rooms;
  const rooms = own.length ? own : roomsIn(text);
  return { group: found.col ? `G${found.col}` : null, from: start, to: end, room: rooms.length === 1 ? rooms[0]! : null };
}

// ---------- the PDF ----------

/** Files above this are not read at all. */
export const MAX_PDF_BYTES = 5 * 1024 * 1024;
/** A page with fewer words than this is a scan (no text layer): there is no OCR in the cloud. */
export const MIN_WORDS = 20;

export type SittingRead = Sitting | { notListed: true } | { unreadable: true };

/**
 * Reads page 1 (or the first `pages` pages) of a group-list PDF in memory with unpdf and finds the student. Returns
 * only the student's own result. The bytes and the text never leave this function.
 */
export async function readSitting(pdfBytes: Uint8Array, student: Student, opts: { pages?: number } = {}): Promise<SittingRead> {
  if (pdfBytes.length === 0 || pdfBytes.length > MAX_PDF_BYTES) return { unreadable: true };
  if (!(pdfBytes[0] === 0x25 && pdfBytes[1] === 0x50 && pdfBytes[2] === 0x44 && pdfBytes[3] === 0x46)) return { unreadable: true };
  let items: TextItem[] = [];
  try {
    const { getDocumentProxy } = await import('unpdf');
    // pdf.js takes ownership of the array it is given, and one Uint8Array cannot be handed to it twice: pass a copy.
    const pdf = await getDocumentProxy(new Uint8Array(pdfBytes));
    try {
      const last = Math.min(pdf.numPages, Math.max(1, opts.pages ?? 1));
      for (let p = 1; p <= last; p++) {
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        // Device space: the page's own rotation (/Rotate) is applied, so a landscape list laid out sideways reads upright.
        const vt = page.getViewport({ scale: 1 }).transform as number[];
        for (const it of content.items) {
          if (!('str' in it) || !it.str.trim()) continue;
          const tr = it.transform as number[];
          const x = vt[0]! * tr[4]! + vt[2]! * tr[5]! + vt[4]!;
          const y = vt[1]! * tr[4]! + vt[3]! * tr[5]! + vt[5]!;
          // Text that does not run left to right on the rotated page is not a list row.
          if (Math.abs(vt[0]! * tr[0]! + vt[2]! * tr[1]!) < Math.abs(vt[1]! * tr[0]! + vt[3]! * tr[1]!)) continue;
          const w = Math.max(it.width, 1);
          // Split into words, each placed in proportion to its character offset, so wide gaps between columns survive.
          for (const m of it.str.matchAll(/\S+/g)) {
            const a = x + (w * m.index) / it.str.length;
            items.push({ p, x0: a, y0: y, x1: a + (w * m[0].length) / it.str.length, y1: y + (it.height || 10), t: m[0] });
          }
        }
        page.cleanup();
      }
    } finally {
      await pdf.cleanup();
    }
  } catch {
    return { unreadable: true };
  }
  if (items.length < MIN_WORDS) return { unreadable: true };
  const result = sittingFromItems(items, student);
  items = [];
  return result;
}
