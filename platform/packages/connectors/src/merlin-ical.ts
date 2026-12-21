import { zagrebInstant } from '@sokrat/core';
import type { Deadline } from './merlin';

/**
 * Merlin calendar-link connector. A student pastes the personal "Export calendar" URL from Merlin; it returns an
 * iCalendar feed. The authtoken in that URL is a secret: it is never put in an error, a return value other than the
 * normalized URL itself, or a log line.
 */

const HOST = 'moodle.srce.hr';
const USER_AGENT = 'Sokrat/1.0 (student deadline reader)'; // ASCII only: a non-ASCII UA broke fetches on Android.

/** Validates a pasted calendar export link and returns it normalized (forced preset_what/preset_time). */
export function parseMerlinCalendarUrl(input: string): { url: string; year: string } | null {
  if (typeof input !== 'string') return null;
  let u: URL;
  try {
    u = new URL(input.trim());
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' || u.hostname !== HOST || u.port !== '' || u.username || u.password) return null;
  const m = /^\/(\d{4}-\d{4})\/calendar\/export_execute\.php$/.exec(u.pathname);
  if (!m) return null;
  const year = m[1]!;
  const [a, b] = year.split('-').map(Number) as [number, number];
  if (b !== a + 1) return null;
  const userid = u.searchParams.get('userid') ?? '';
  const authtoken = u.searchParams.get('authtoken') ?? '';
  if (!/^\d+$/.test(userid) || !/^[A-Za-z0-9]+$/.test(authtoken)) return null;
  const q = new URLSearchParams({ userid, authtoken, preset_what: 'all', preset_time: 'recentupcoming' });
  return { url: `https://${HOST}/${year}/calendar/export_execute.php?${q.toString()}`, year };
}

interface Prop { name: string; params: Record<string, string>; value: string }

function unfold(text: string): string[] {
  return text.replace(/\r\n|\r/g, '\n').replace(/\n[ \t]/g, '').split('\n');
}

function parseLine(line: string): Prop | null {
  // The first ':' outside double quotes ends name+params.
  let inQ = false;
  let colon = -1;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') inQ = !inQ;
    else if (c === ':' && !inQ) { colon = i; break; }
  }
  if (colon < 1) return null;
  const head = line.slice(0, colon);
  const value = line.slice(colon + 1);
  const parts: string[] = [];
  let cur = '';
  inQ = false;
  for (const c of head) {
    if (c === '"') inQ = !inQ;
    if (c === ';' && !inQ) { parts.push(cur); cur = ''; } else cur += c;
  }
  parts.push(cur);
  const params: Record<string, string> = {};
  for (const p of parts.slice(1)) {
    const eq = p.indexOf('=');
    if (eq > 0) params[p.slice(0, eq).toUpperCase()] = p.slice(eq + 1).replace(/^"|"$/g, '');
  }
  return { name: parts[0]!.toUpperCase(), params, value };
}

const unescapeText = (s: string) =>
  s.replace(/\\([nN\\;,])/g, (_, c: string) => (c === 'n' || c === 'N' ? '\n' : c));

/** Splits a CATEGORIES value on unescaped commas. */
function splitList(s: string): string[] {
  const out: string[] = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && i + 1 < s.length) { cur += s[i]! + s[i + 1]!; i++; }
    else if (s[i] === ',') { out.push(cur); cur = ''; }
    else cur += s[i];
  }
  out.push(cur);
  return out.map((x) => unescapeText(x).trim()).filter(Boolean);
}

/** Returns the instant, and whether it was an all-day date. Null if malformed. */
function parseTime(p: Prop): { at: Date; allDay: boolean } | null {
  const v = p.value.trim();
  let m = /^(\d{4})(\d{2})(\d{2})$/.exec(v);
  if (m && (p.params.VALUE ?? 'DATE').toUpperCase() === 'DATE') {
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (!validDate(y, mo, d)) return null;
    // A deadline on a date means "by the end of that day", so it is not shown as overdue all day.
    return { at: zagrebInstant({ year: y, month: mo, day: d, hour: 23, minute: 59 }), allDay: true };
  }
  m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/.exec(v);
  if (!m) return null;
  const [y, mo, d, h, mi, s] = [1, 2, 3, 4, 5, 6].map((i) => Number(m![i]));
  if (!validDate(y!, mo!, d!) || h! > 23 || mi! > 59 || s! > 60) return null;
  if (m[7] === 'Z') return { at: new Date(Date.UTC(y!, mo! - 1, d!, h!, mi!, s!)), allDay: false };
  const tz = (p.params.TZID ?? '').toUpperCase();
  if (tz === 'UTC' || tz === 'ETC/UTC' || tz === 'GMT') return { at: new Date(Date.UTC(y!, mo! - 1, d!, h!, mi!, s!)), allDay: false };
  // Floating or any other TZID: treated as Europe/Zagreb (Merlin's zone).
  return { at: zagrebInstant({ year: y!, month: mo!, day: d!, hour: h!, minute: mi! }), allDay: false };
}

function validDate(y: number, mo: number, d: number): boolean {
  if (mo < 1 || mo > 12 || d < 1) return false;
  return d <= new Date(Date.UTC(y, mo, 0)).getUTCDate();
}

/**
 * Suffixes Moodle appends to event names. English: "X is due", "X closes", "X opens". Croatian variants are a best
 * guess (unverified against a real hr feed). Stripped only when preceded by whitespace and something remains.
 */
const SUFFIX = /\s+(?:is due|closes|opens|rok za predaju|zatvara se|otvara se|treba biti predan[aoe]?|istječe)\s*$/i;
const OPENS = /\s+(?:opens|otvara se)\s*$/i;
/** Merlin's Croatian feed puts the marker first: "Rok za Predaja prvog projektnog zadatka" (seen in a real 2026/27 feed). */
const DUE_PREFIX = /^rok za\s+/i;
/** Attendance sessions (mod_attendance) are in the feed as "Prisutnost" at midnight. They are not deadlines. */
const ATTENDANCE = /^(?:prisutnost|attendance)$/i;
const cleanTitle = (s: string) => {
  const t = s.trim();
  const c = t.replace(SUFFIX, '').replace(DUE_PREFIX, '').trim();
  return c || t;
};

const MOD_URL = /^https?:\/\/[^\s]+$/;

function kindOf(url: string, description: string, rawTitle: string): Deadline['kind'] {
  const hay = `${url}\n${description}`;
  if (/\/mod\/assign\//.test(hay)) return 'assign';
  if (/\/mod\/quiz\//.test(hay)) return 'quiz';
  if (DUE_PREFIX.test(rawTitle.trim())) return 'assign';
  return 'other';
}

const DAY = 86_400_000;

export function parseMerlinIcs(text: string, opts?: { now?: Date }): Deadline[] {
  const now = (opts?.now ?? new Date()).getTime();
  const out: Deadline[] = [];
  let ev: Prop[] | null = null;
  for (const line of unfold(String(text ?? ''))) {
    if (line === 'BEGIN:VEVENT') { ev = []; continue; }
    if (line === 'END:VEVENT') {
      const d = ev ? toDeadline(ev, now) : null;
      if (d) out.push(d);
      ev = null;
      continue;
    }
    if (ev) {
      const p = parseLine(line);
      if (p) ev.push(p);
    }
  }
  const seen = new Set<string>();
  return out
    .filter((d) => (seen.has(d.id) ? false : (seen.add(d.id), true)))
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}

function toDeadline(props: Prop[], now: number): Deadline | null {
  const get = (n: string) => props.find((p) => p.name === n);
  const uid = get('UID')?.value.trim();
  const summary = get('SUMMARY');
  const dtstart = get('DTSTART');
  if (!uid || !summary || !dtstart) return null;
  const start = parseTime(dtstart);
  if (!start) return null;
  const dtend = get('DTEND');
  const parsedEnd = dtend ? parseTime(dtend) : null;
  const end = parsedEnd ? parsedEnd.at.getTime() : start.at.getTime();
  if (Math.max(end, start.at.getTime()) < now - DAY) return null;
  const rawTitle = unescapeText(summary.value);
  // "X opens" is not a deadline: reminders would fire for the opening. Only due and close events are kept.
  if (OPENS.test(rawTitle)) return null;
  if (ATTENDANCE.test(rawTitle.trim())) return null;
  const title = cleanTitle(rawTitle);
  if (!title) return null;
  const rawUrl = unescapeText(get('URL')?.value.trim() ?? '');
  const url = MOD_URL.test(rawUrl) ? rawUrl : '';
  const description = unescapeText(get('DESCRIPTION')?.value ?? '');
  const course = splitList(get('CATEGORIES')?.value ?? '')[0] ?? '';
  if (/\/mod\/attendance\//.test(`${url}\n${description}`)) return null;
  const kind = kindOf(url, description, rawTitle);
  return {
    id: `ical:${uid}`,
    courseShort: course,
    courseName: course,
    title,
    kind,
    dueAt: start.at.toISOString(),
    url,
    actionable: kind !== 'other',
  };
}

export interface MerlinIcsResponse { ok: boolean; status: number; text(): Promise<string> }
export type MerlinIcsFetch = (
  url: string, init: { method: 'GET'; headers: Record<string, string> },
) => Promise<MerlinIcsResponse>;

export type MerlinCalendarResult =
  | { ok: true; deadlines: Deadline[] }
  | { ok: false; reason: 'bad_url' | 'http' | 'not_calendar' | 'network' };

export async function fetchMerlinCalendar(
  url: string, fetchFn: MerlinIcsFetch, opts?: { now?: Date },
): Promise<MerlinCalendarResult> {
  const parsed = parseMerlinCalendarUrl(url);
  if (!parsed) return { ok: false, reason: 'bad_url' };
  let res: MerlinIcsResponse;
  try {
    res = await fetchFn(parsed.url, { method: 'GET', headers: { 'User-Agent': USER_AGENT, Accept: 'text/calendar' } });
  } catch {
    return { ok: false, reason: 'network' };
  }
  if (!res.ok) return { ok: false, reason: 'http' };
  let body: string;
  try {
    body = await res.text();
  } catch {
    return { ok: false, reason: 'network' };
  }
  if (!/^\s*BEGIN:VCALENDAR/i.test(body.replace(/^﻿/, ''))) return { ok: false, reason: 'not_calendar' };
  return { ok: true, deadlines: parseMerlinIcs(body, opts) };
}
