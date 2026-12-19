// Exam dates are instants (UTC ISO strings) shown as Europe/Zagreb wall-clock time. No imports, so node can test it.
const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Zagreb',
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
});

export type Wall = { year: number; month: number; day: number; hour: number; minute: number };

export function zagrebWall(d: Date): Wall {
  const get = (t: string) => Number(fmt.formatToParts(d).find((p) => p.type === t)?.value);
  return { year: get('year'), month: get('month'), day: get('day'), hour: get('hour'), minute: get('minute') };
}

const asUtcMs = (w: Wall) => Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);

/** The instant at which Zagreb shows this wall-clock time. */
export function zagrebInstant(w: Wall): Date {
  let guess = asUtcMs(w) - 3_600_000;
  for (let i = 0; i < 2; i++) guess += asUtcMs(w) - asUtcMs(zagrebWall(new Date(guess)));
  return new Date(guess);
}

const DOW = ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'];
const pad = (n: number) => String(n).padStart(2, '0');

/** 'YYYY-MM-DD' to 'Pon'. */
export function weekdayOfDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return DOW[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

export function clockOf(iso: string): string {
  const w = zagrebWall(new Date(iso));
  return `${pad(w.hour)}:${pad(w.minute)}`;
}

/** 'Pon 23.11.' */
export function dayLabel(iso: string): string {
  const w = zagrebWall(new Date(iso));
  const dow = DOW[new Date(Date.UTC(w.year, w.month - 1, w.day)).getUTCDay()];
  return `${dow} ${w.day}.${w.month}.`;
}

/** 'Pon 23.11. u 10:00' */
export function examLabel(iso: string): string {
  return `${dayLabel(iso)} u ${clockOf(iso)}`;
}

/** A device-local Date carrying the Zagreb wall-clock parts of an instant, for the native pickers. */
export function toPickerDate(d: Date): Date {
  const w = zagrebWall(d);
  return new Date(w.year, w.month - 1, w.day, w.hour, w.minute);
}

/** Inverse of toPickerDate: reads the picker's local parts as Zagreb wall-clock time. */
export function fromPickerDate(d: Date): Date {
  return zagrebInstant({ year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), minute: d.getMinutes() });
}

/** A sensible start value for a new exam: a week ahead at 10:00 Zagreb. */
export function defaultExam(now: Date): Date {
  const w = zagrebWall(new Date(now.getTime() + 7 * 86_400_000));
  return zagrebInstant({ ...w, hour: 10, minute: 0 });
}

/** The course whose exam is nearest and still in the future (instant after now). Passed exams are skipped. */
export function nearestFutureExam<T extends { examAt: string | null }>(items: T[], nowMs: number): T | null {
  let best: T | null = null;
  for (const it of items) {
    if (!it.examAt) continue;
    const t = Date.parse(it.examAt);
    if (t > nowMs && (!best || t < Date.parse(best.examAt!))) best = it;
  }
  return best;
}

/** Red only for an exam that is still ahead and at most two Zagreb days away. */
export function isUrgentExam(examMs: number, nowMs: number, daysLeft: number): boolean {
  return examMs > nowMs && daysLeft >= 0 && daysLeft <= 2;
}

/** Exams in display order: the nearest future one first, instants that have passed last. */
export function orderExams<T extends { at: string }>(items: T[], nowMs: number): T[] {
  const passed = (x: T) => Date.parse(x.at) <= nowMs;
  return [...items].sort((a, b) => Number(passed(a)) - Number(passed(b)) || Date.parse(a.at) - Date.parse(b.at));
}

/** Milliseconds from `nowMs` to the next 00:00 Europe/Zagreb. DST days are 25 h and 23 h long, so it is computed, not 24 h. */
export function msUntilNextZagrebMidnight(nowMs: number): number {
  const w = zagrebWall(new Date(nowMs));
  // Day 32 etc. roll over inside Date.UTC, so month and year ends need no special case.
  return zagrebInstant({ ...w, day: w.day + 1, hour: 0, minute: 0 }).getTime() - nowMs;
}
