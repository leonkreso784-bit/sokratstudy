import { useMemo, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';
import {
  addReport as storeAddReport,
  courseSummary,
  deleteCourse as storeDeleteCourse,
  getCategories,
  getNotes,
  deckVersion,
  zagrebDay,
  importDeck,
  listCourses,
  recordReview as storeRecordReview,
  setExam as storeSetExam,
  upsertDeck as storeUpsertDeck,
  type CourseRow,
  type CourseSummary,
  type Deck,
  type CourseMeta,
  type Rating,
} from '@sokrat/study';

import { BUNDLED_DECKS } from '../../assets/decks/manifest';
import { db, openAndMigrate } from './db';
import { msUntilNextZagrebMidnight } from './exam-time';

// --- version counter: every write bumps it, hooks re-read through useSyncExternalStore -----------------------------
let version = 0;
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const bumpStudy = () => bump();
const bump = () => {
  version++;
  listeners.forEach((l) => l());
};
export const useStudyVersion = (): number => useSyncExternalStore(subscribe, () => version, () => version);

// --- write wrappers (later tasks never call the store's writes directly) -------------------------------------------
export function recordReview(cardId: string, rating: Rating, elapsedMs: number, now: Date = new Date()) {
  const s = storeRecordReview(db(), cardId, rating, now, elapsedMs);
  bump();
  return s;
}
export function setExam(courseId: string, at: Date | null): void {
  storeSetExam(db(), courseId, at);
  bump();
}
export function addReport(cardId: string, note: string, now: Date = new Date()): void {
  storeAddReport(db(), cardId, note, now);
  bump();
}
export function upsertDeck(deck: Deck, meta: CourseMeta) {
  const r = storeUpsertDeck(db(), deck, meta);
  bump();
  return r;
}
export function deleteCourse(courseId: string): void {
  storeDeleteCourse(db(), courseId);
  bump();
}

/**
 * True once any card of a public, non-file course has been graded (the Uči offer to save progress waits for it).
 * Pass the study version from useStudyVersion so the React Compiler re-runs it after each write.
 */
export function hasPublicProgress(_version: number): boolean {
  return (
    db().all(
      `SELECT 1 FROM card_state s JOIN card c ON c.id = s.card_id JOIN course k ON k.id = c.course_id
       WHERE k.visibility = 'public' AND k.source != 'file' LIMIT 1`,
    ).length > 0
  );
}

// --- seeding -----------------------------------------------------------------------------------------------------
/** Imports every bundled deck whose content hash differs from the stored `course.version`. Never throws. */
export function seedBundled(): void {
  const t0 = Date.now();
  const d = openAndMigrate();
  const have = new Map(listCourses(d).map((c) => [c.id, c.version]));
  let changed = 0;
  for (const b of BUNDLED_DECKS) {
    try {
      const text = JSON.stringify(b.json);
      const ver = deckVersion(text);
      if (have.get(b.id) === ver) continue;
      const res = importDeck(text, { courseId: b.id, format: 'json' });
      if (!res.ok || !res.deck) {
        if (__DEV__) console.warn(`[study] bundled deck ${b.id} failed import`, res.errors.slice(0, 3));
        continue;
      }
      storeUpsertDeck(d, res.deck, {
        id: b.id,
        name: b.name,
        institution: b.institution,
        source: 'bundled',
        visibility: 'public',
        version: ver,
      });
      changed++;
    } catch (e) {
      if (__DEV__) console.warn(`[study] bundled deck ${b.id} threw`, e);
    }
  }
  if (changed) bump();
  if (__DEV__) console.log(`[study] seedBundled: ${changed} imported, ${Date.now() - t0} ms`);
}

// --- hooks -------------------------------------------------------------------------------------------------------
let coursesCache: { v: number; rows: CourseRow[] } | null = null;
function coursesSnapshot(): CourseRow[] {
  if (!coursesCache || coursesCache.v !== version) coursesCache = { v: version, rows: listCourses(db()) };
  return coursesCache.rows;
}
export function useCourses(): CourseRow[] {
  return useSyncExternalStore(subscribe, coursesSnapshot, coursesSnapshot);
}

// Keyed on the version and the Zagreb day, so a screen left open across midnight recomputes.
const summaryCache = new Map<string, { v: number; day: number; s: CourseSummary | null }>();
function summarySnapshot(id: string): CourseSummary | null {
  const day = zagrebDay(Date.now());
  const hit = summaryCache.get(id);
  if (hit && hit.v === version && hit.day === day) return hit.s;
  // A deleted or unknown course has no summary; callers render nothing.
  const s = coursesSnapshot().some((c) => c.id === id) ? courseSummary(db(), id, new Date()) : null;
  summaryCache.set(id, { v: version, day, s });
  return s;
}
export function useCourseSummary(id: string): CourseSummary | null {
  const get = useMemo(() => () => summarySnapshot(id), [id]);
  return useSyncExternalStore(subscribe, get, get);
}

// --- clock: ticks at the next 00:00 Zagreb and when the app returns to the foreground ------------------------------
// The React Compiler memoizes values read from plain functions during render, so a screen must take "now" and the
// Zagreb day from these hooks. A tick bumps the version too, so the summary cache above refreshes.
let tickMs = Date.now();
let clockUsers = 0;
let clockTimer: ReturnType<typeof setTimeout> | undefined;
let appSub: { remove: () => void } | undefined;
function scheduleMidnight() {
  clearTimeout(clockTimer);
  // +1 s so the timer never fires just before the day flips.
  clockTimer = setTimeout(tick, msUntilNextZagrebMidnight(Date.now()) + 1000);
}
function tick() {
  tickMs = Date.now();
  scheduleMidnight();
  bump();
}
function subscribeClock(l: () => void) {
  if (clockUsers++ === 0) {
    tickMs = Date.now();
    scheduleMidnight();
    appSub = AppState.addEventListener('change', (st) => {
      if (st === 'active') tick();
    });
  }
  const off = subscribe(l);
  return () => {
    off();
    if (--clockUsers === 0) {
      clearTimeout(clockTimer);
      appSub?.remove();
      appSub = undefined;
    }
  };
}
/** The instant of the last clock tick (mount, midnight in Zagreb, app foreground). Changes only on a tick. */
export function useNow(): number {
  return useSyncExternalStore(subscribeClock, () => tickMs, () => tickMs);
}
/** Today's Zagreb day number; re-renders the screen when the day changes or the app comes back to the foreground. */
export function useZagrebDay(): number {
  return zagrebDay(useNow());
}

/** Current instant in ms, read fresh on every call. Only for event handlers and initial state, never bare in render. */
export const nowMs = (): number => Date.now();

// --- course outline: categories with card counts and notes ---------------------------------------------------------
export type OutlineCategory = { key: string; title: string; count: number; hasNote: boolean };
const outlineCache = new Map<string, { v: number; rows: OutlineCategory[] }>();
function outlineSnapshot(id: string): OutlineCategory[] {
  const hit = outlineCache.get(id);
  if (hit && hit.v === version) return hit.rows;
  const d = db();
  const counts = new Map(d.all<{ category: string; n: number }>('SELECT category, COUNT(*) AS n FROM card WHERE course_id = ? GROUP BY category', [id]).map((r) => [r.category, r.n]));
  const titles = getCategories(d, id);
  const noted = new Set(getNotes(d, id).map((n) => n.category));
  // A course imported before schema v2 has no titles yet: fall back to the category keys.
  const keys = titles.length > 0 ? titles : [...counts.keys()].map((key) => ({ key, title: key }));
  const rows = keys.map((k) => ({ key: k.key, title: k.title, count: counts.get(k.key) ?? 0, hasNote: noted.has(k.key) }));
  outlineCache.set(id, { v: version, rows });
  return rows;
}
export function useCourseOutline(id: string): OutlineCategory[] {
  const get = useMemo(() => () => outlineSnapshot(id), [id]);
  return useSyncExternalStore(subscribe, get, get);
}

/** The learn notes of one category, in deck order. */
export function useCategoryNotes(id: string, category: string): { title?: string; content: string }[] {
  const v = useStudyVersion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => getNotes(db(), id).filter((n) => n.category === category), [id, category, v]);
}

// --- reminder inputs (read fresh, for syncReminders; not a hook) ---------------------------------------------------
/** Exams that are still ahead, with course names. */
export function upcomingExams(now: Date = new Date()): { courseId: string; name: string; at: Date }[] {
  return listCourses(db())
    .filter((c) => c.examAt && Date.parse(c.examAt) > now.getTime())
    .map((c) => ({ courseId: c.id, name: c.name, at: new Date(c.examAt!) }));
}
/** Cards still to do today, summed over all courses (what the Počni buttons show). */
export function remainingTodayAll(now: Date = new Date()): number {
  return listCourses(db()).reduce((n, c) => n + courseSummary(db(), c.id, now).today.remaining, 0);
}
