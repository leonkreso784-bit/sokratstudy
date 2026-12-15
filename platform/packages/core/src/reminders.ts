import { pluralHr } from './plural';
import { formatClock, zagrebDayIndex, zagrebInstant, zagrebParts } from './time';

export interface ReminderExam { courseId: string; name: string; at: Date }
export interface ReminderDeadline { id: string; courseShort: string; title: string; dueAt: string }
export interface ReminderInput {
  now: Date;
  exams: ReminderExam[];
  /** Merlin deadlines; pass none unless the Merlin UI is shown. */
  deadlines?: ReminderDeadline[];
  /** Cards still to do today, summed over all courses. */
  remainingToday: number;
  /** 'HH:MM' in Zagreb. */
  studyTime: string;
  hasMealRight: boolean;
  prefs: { study: boolean; exam: boolean; subsidy: boolean; deadline: boolean };
}
export interface PlannedReminder { id: string; at: Date; title: string; body: string }

export const REMINDER_HORIZON_DAYS = 30;
/** Hours before `dueAt`, with the Croatian words for what is left. */
export const DEADLINE_LEAD_HOURS = [72, 24, 3] as const;

const pad = (n: number) => String(n).padStart(2, '0');
const dateOf = (p: { year: number; month: number; day: number }) => `${p.year}-${pad(p.month)}-${pad(p.day)}`;

/** Quiet hours in Zagreb: 22:00 to 08:00. */
const isNight = (hour: number) => hour >= 22 || hour < 8;

/**
 * Moves a reminder that would land in quiet hours to 20:00 that evening (before midnight) or the evening before (after
 * midnight). With `due` (the 3 h deadline ping) it moves only while the result stays at least `minLeadMs` before it.
 */
function outOfNight(at: Date, due?: Date, minLeadMs = 0): Date {
  const p = zagrebParts(at);
  if (!isNight(p.hour)) return at;
  const moved = zagrebInstant({ ...p, day: p.hour >= 22 ? p.day : p.day - 1, hour: 20, minute: 0 });
  if (due && due.getTime() - moved.getTime() < minLeadMs) return at;
  return moved;
}

/** Local reminders as a pure plan: stable ids, Zagreb wall clock, nothing in the past or beyond 30 days. */
export function planReminders(input: ReminderInput): PlannedReminder[] {
  const { now, exams, deadlines = [], remainingToday, studyTime, hasMealRight, prefs } = input;
  const out: PlannedReminder[] = [];
  const nowMs = now.getTime();
  const limit = nowMs + REMINDER_HORIZON_DAYS * 86_400_000;
  const add = (r: PlannedReminder) => {
    const t = r.at.getTime();
    if (t > nowMs && t <= limit) out.push(r);
  };
  const today = zagrebParts(now);

  if (prefs.study) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(studyTime);
    if (m) {
      const at = (day: number) => zagrebInstant({ ...today, day, hour: Number(m[1]), minute: Number(m[2]) });
      if (remainingToday > 0) {
        add({
          id: `study:${dateOf(today)}`,
          at: at(today.day),
          title: 'Sokrat',
          body: `Još ${remainingToday} ${pluralHr(remainingToday, ['kartica', 'kartice', 'kartica'])} za danas.`,
        });
      }
      // With an exam ahead, also nudge on the next 6 days, so a skipped day still gets a "come back" ping.
      if (exams.some((e) => e.at.getTime() > nowMs)) {
        for (let i = 1; i <= 6; i++) {
          const when = at(today.day + i);
          add({ id: `study:${dateOf(zagrebParts(when))}`, at: when, title: 'Sokrat', body: 'Vrijeme je za učenje. Plan te čeka.' });
        }
      }
    }
  }

  if (prefs.exam) {
    for (const e of exams) {
      if (e.at.getTime() <= nowMs) continue;
      const p = zagrebParts(e.at);
      add({
        id: `exam:${e.courseId}:${dateOf(p)}`,
        at: outOfNight(zagrebInstant({ ...p, day: p.day - 1, hour: 18, minute: 0 })),
        title: 'Sokrat',
        body: `Sutra je ${e.name}. Ponovi ono što je ostalo.`,
      });
    }
  }

  if (prefs.deadline) {
    for (const d of deadlines) {
      const due = new Date(d.dueAt);
      if (Number.isNaN(due.getTime())) continue;
      for (const h of DEADLINE_LEAD_HOURS) {
        const planned = new Date(due.getTime() - h * 3_600_000);
        const at = outOfNight(planned, due, h === 3 ? 3 * 3_600_000 : 0);
        // A moved reminder no longer matches its lead time, so name the day instead.
        const days = zagrebDayIndex(due) - zagrebDayIndex(at);
        const when =
          at.getTime() === planned.getTime()
            ? h === 72 ? 'za 3 dana' : h === 24 ? `sutra u ${formatClock(due)}` : 'za 3 sata'
            : days <= 0 ? `danas u ${formatClock(due)}` : days === 1 ? `sutra u ${formatClock(due)}` : `za ${days} ${pluralHr(days, ['dan', 'dana', 'dana'])} u ${formatClock(due)}`;
        add({
          id: `deadline:${d.id}:${h}`,
          at,
          title: 'Sokrat',
          body: `${d.title} (${d.courseShort}) ističe ${when}.`,
        });
      }
    }
  }

  if (prefs.subsidy && hasMealRight) {
    // Next 1st or 15th at 08:00 that is still ahead (today counts while 08:00 has not passed).
    const candidates = [
      zagrebInstant({ ...today, day: 1, hour: 8, minute: 0 }),
      zagrebInstant({ ...today, day: 15, hour: 8, minute: 0 }),
      zagrebInstant({ ...today, month: today.month + 1, day: 1, hour: 8, minute: 0 }),
    ];
    const at = outOfNight(candidates.find((c) => c.getTime() > nowMs)!);
    add({
      id: `subsidy:${dateOf(zagrebParts(at))}`,
      at,
      title: 'Sokrat',
      body: 'Danas počinje novo razdoblje potpore za prehranu.',
    });
  }

  return out.sort((a, b) => a.at.getTime() - b.at.getTime());
}
