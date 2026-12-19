import { zagrebDayIndex, zagrebParts } from './time';

/** What Rokovi needs from a Merlin deadline (structurally a `Deadline` from @sokrat/connectors). */
export interface RokDeadline { id: string; courseShort: string; title: string; kind: 'assign' | 'quiz' | 'other'; dueAt: string; url: string }
export interface RokExam { id: string; name: string; examAt: string }

export interface RokItem {
  /** `uci:<courseId>` or the Merlin id (`merlin:<eventid>`). */
  key: string;
  source: 'uci' | 'merlin';
  title: string;
  /** ISO instant. */
  at: string;
  /** Uči only. */
  courseId?: string;
  /** Merlin only: opened in the in-app browser. */
  url?: string;
  /** "Napravi plan" is offered: a Merlin quiz, or a title naming a kolokvij, ispit or test. */
  canPlan: boolean;
  passed: boolean;
}

export interface RokGroup { label: string; items: RokItem[] }

const PLAN_WORDS = /\b(kolokvij|ispit|test)/i;
export const canPlanFrom = (title: string, kind: RokDeadline['kind']): boolean => kind === 'quiz' || PLAN_WORDS.test(title);

/**
 * Uči exam dates and Merlin deadlines as one list: upcoming first by time (ties: Uči before Merlin, then key), instants
 * that have passed last. Merlin deadlines that have passed are dropped (only exams stay, as before). Merlin items are
 * left out entirely unless `showMerlin`.
 */
export function mergeRokovi(input: { exams: RokExam[]; deadlines: RokDeadline[] | null; showMerlin: boolean; now: Date }): RokItem[] {
  const nowMs = input.now.getTime();
  const items: RokItem[] = input.exams.map((e) => ({
    key: `uci:${e.id}`,
    source: 'uci',
    title: `Kolokvij: ${e.name}`,
    at: e.examAt,
    courseId: e.id,
    canPlan: false,
    passed: Date.parse(e.examAt) <= nowMs,
  }));
  // A Merlin item at the exact instant of a Uči exam is that exam, planned with "Napravi plan": show it once.
  const examInstants = new Set(input.exams.map((e) => Date.parse(e.examAt)));
  if (input.showMerlin) {
    for (const d of input.deadlines ?? []) {
      if (Date.parse(d.dueAt) <= nowMs || examInstants.has(Date.parse(d.dueAt))) continue;
      items.push({
        key: d.id,
        source: 'merlin',
        title: `${d.title} (${d.courseShort})`,
        at: d.dueAt,
        url: d.url,
        canPlan: canPlanFrom(d.title, d.kind),
        passed: false,
      });
    }
  }
  const rank = (i: RokItem) => (i.source === 'uci' ? 0 : 1);
  return items.sort(
    (a, b) => Number(a.passed) - Number(b.passed) || Date.parse(a.at) - Date.parse(b.at) || rank(a) - rank(b) || a.key.localeCompare(b.key),
  );
}

const WEEKDAYS = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** "Danas", "Sutra", "Ponedjeljak 23.11."; instants that have passed go under "Prošlo". Input order is kept. */
export function groupByDay(items: RokItem[], now: Date): RokGroup[] {
  const today = zagrebDayIndex(now);
  const out: RokGroup[] = [];
  for (const it of items) {
    const at = new Date(it.at);
    let label: string;
    if (it.passed) label = 'Prošlo';
    else {
      const diff = zagrebDayIndex(at) - today;
      if (diff <= 0) label = 'Danas';
      else if (diff === 1) label = 'Sutra';
      else {
        const p = zagrebParts(at);
        label = `${cap(WEEKDAYS[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()]!)} ${p.day}.${p.month}.`;
      }
    }
    const last = out[out.length - 1];
    if (last && last.label === label) last.items.push(it);
    else out.push({ label, items: [it] });
  }
  return out;
}

/** The one item that is red: the nearest upcoming one, only when it is due within 24 h. */
export function urgentKey(items: RokItem[], now: Date): string | null {
  const first = items.find((i) => !i.passed);
  if (!first) return null;
  const d = Date.parse(first.at) - now.getTime();
  return d > 0 && d <= 86_400_000 ? first.key : null;
}

/** Danas "Uskoro ističe": the nearest upcoming item that is not the countdown's exam. */
export function nextUp(items: RokItem[], excludeKey: string | null): RokItem | null {
  return items.find((i) => !i.passed && i.key !== excludeKey) ?? null;
}

/** Zagreb calendar days from now to the item's day (0 today), for "za 3 dana". */
export function daysUntil(at: string, now: Date): number {
  return zagrebDayIndex(new Date(at)) - zagrebDayIndex(now);
}
