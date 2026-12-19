import { pluralHr } from './plural';

export const TZ = 'Europe/Zagreb';

export interface ZonedParts { year: number; month: number; day: number; hour: number; minute: number }

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

/** Calendar parts of an instant in Europe/Zagreb. Store instants in UTC; show them with this. */
export function zagrebParts(d: Date): ZonedParts {
  const get = (t: string) => Number(fmt.formatToParts(d).find((p) => p.type === t)?.value);
  return { year: get('year'), month: get('month'), day: get('day'), hour: get('hour'), minute: get('minute') };
}

const pad = (n: number) => String(n).padStart(2, '0');

export function formatClock(d: Date): string {
  const p = zagrebParts(d);
  return `${pad(p.hour)}:${pad(p.minute)}`;
}

/** Day number in Zagreb, for "today/yesterday" checks across midnight and DST. */
export function zagrebDayIndex(d: Date): number {
  const p = zagrebParts(d);
  return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86_400_000);
}

/** "upravo", "prije 12 min", "prije 2 sata", "jučer u 21:10", "03.11. u 10:00". */
export function formatAge(at: Date, now: Date): string {
  const mins = Math.floor((now.getTime() - at.getTime()) / 60_000);
  const sameDay = zagrebDayIndex(at) === zagrebDayIndex(now);
  if (mins < 1) return 'upravo';
  if (sameDay && mins < 60) return `prije ${mins} min`;
  if (sameDay) {
    const h = Math.floor(mins / 60);
    return `prije ${h} ${pluralHr(h, ['sat', 'sata', 'sati'])}`;
  }
  if (zagrebDayIndex(now) - zagrebDayIndex(at) === 1) return `jučer u ${formatClock(at)}`;
  const p = zagrebParts(at);
  return `${pad(p.day)}.${pad(p.month)}. u ${formatClock(at)}`;
}

/** The instant at which Zagreb shows this wall-clock time. Day and month may overflow (day 32 rolls into the next month). */
export function zagrebInstant(w: ZonedParts): Date {
  const asUtc = (p: ZonedParts) => Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  const target = asUtc(w);
  let guess = target - 3_600_000;
  for (let i = 0; i < 2; i++) guess += target - asUtc(zagrebParts(new Date(guess)));
  return new Date(guess);
}
