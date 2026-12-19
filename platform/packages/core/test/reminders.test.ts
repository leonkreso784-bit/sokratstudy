import { describe, expect, it } from 'vitest';
import { planReminders, type ReminderInput } from '../src/reminders';
import { zagrebInstant, zagrebParts } from '../src/time';

const z = (y: number, mo: number, d: number, h = 0, mi = 0) => zagrebInstant({ year: y, month: mo, day: d, hour: h, minute: mi });
const base = (over: Partial<ReminderInput> = {}): ReminderInput => ({
  now: z(2026, 11, 18, 10),
  exams: [],
  remainingToday: 12,
  studyTime: '19:00',
  hasMealRight: true,
  prefs: { study: true, exam: true, subsidy: true, deadline: true },
  ...over,
});

describe('planReminders', () => {
  it('plans the study reminder today with the card count', () => {
    const [r] = planReminders(base({ prefs: { study: true, exam: false, subsidy: false, deadline: false } }));
    expect(r).toMatchObject({ id: 'study:2026-11-18', title: 'Sokrat', body: 'Još 12 kartica za danas.' });
    expect(r!.at).toEqual(z(2026, 11, 18, 19));
  });
  it.each([[1, 'Još 1 kartica za danas.'], [2, 'Još 2 kartice za danas.'], [5, 'Još 5 kartica za danas.'], [21, 'Još 21 kartica za danas.']])(
    'plural form for %i',
    (n, body) => {
      expect(planReminders(base({ remainingToday: n, prefs: { study: true, exam: false, subsidy: false, deadline: false } }))[0]!.body).toBe(body);
    },
  );
  it('skips study when nothing is left, the time has passed, or the pref is off', () => {
    const only = { study: true, exam: false, subsidy: false, deadline: false };
    expect(planReminders(base({ remainingToday: 0, prefs: only }))).toEqual([]);
    expect(planReminders(base({ now: z(2026, 11, 18, 19, 30), prefs: only }))).toEqual([]);
    expect(planReminders(base({ prefs: { study: false, exam: false, subsidy: false, deadline: false } }))).toEqual([]);
  });
  it('plans exams at 18:00 the day before, and drops past exams and past reminder times', () => {
    const exams = [
      { courseId: 'a', name: 'Fizika', at: z(2026, 11, 24, 10) },
      { courseId: 'b', name: 'Prošao', at: z(2026, 11, 10, 10) },
      { courseId: 'c', name: 'Danas', at: z(2026, 11, 18, 12) },
    ];
    const r = planReminders(base({ exams, prefs: { study: false, exam: true, subsidy: false, deadline: false } }));
    // Exam c is today: its 18:00 reminder was yesterday, so it is dropped.
    expect(r).toHaveLength(1);
    expect(r[0]).toMatchObject({ id: 'exam:a:2026-11-24', body: 'Sutra je Fizika. Ponovi ono što je ostalo.' });
    expect(r[0]!.at).toEqual(z(2026, 11, 23, 18));
  });
  it('plans an exam on the 1st with the reminder on the last day of the month', () => {
    const r = planReminders(base({ now: z(2026, 11, 25, 10), exams: [{ courseId: 'a', name: 'X', at: z(2026, 12, 1, 9) }], prefs: { study: false, exam: true, subsidy: false, deadline: false } }));
    expect(r[0]!.at).toEqual(z(2026, 11, 30, 18));
  });
  it('plans the subsidy on the next 1st or 15th at 08:00, only with a meal right', () => {
    const only = { study: false, exam: false, subsidy: true, deadline: false };
    expect(planReminders(base({ prefs: only }))[0]).toMatchObject({ id: 'subsidy:2026-12-01', body: 'Danas počinje novo razdoblje potpore za prehranu.' });
    expect(planReminders(base({ now: z(2026, 11, 3, 10), prefs: only }))[0]!.at).toEqual(z(2026, 11, 15, 8));
    expect(planReminders(base({ now: z(2026, 11, 15, 7), prefs: only }))[0]!.at).toEqual(z(2026, 11, 15, 8));
    expect(planReminders(base({ now: z(2026, 11, 15, 9), prefs: only }))[0]!.at).toEqual(z(2026, 12, 1, 8));
    expect(planReminders(base({ now: z(2026, 12, 20, 9), prefs: only }))[0]!.at).toEqual(z(2027, 1, 1, 8));
    expect(planReminders(base({ hasMealRight: false, prefs: only }))).toEqual([]);
  });
  it('keeps wall-clock times across the 25 Oct 2026 DST change', () => {
    const now = z(2026, 10, 22, 9);
    const r = planReminders(base({ now, exams: [{ courseId: 'a', name: 'X', at: z(2026, 10, 27, 10) }], prefs: { study: true, exam: true, subsidy: false, deadline: false } }));
    const exam = r.find((x) => x.id.startsWith('exam'))!;
    expect(exam.at.toISOString()).toBe('2026-10-26T17:00:00.000Z'); // 18:00 CET (UTC+1)
    expect(r.find((x) => x.id.startsWith('study'))!.at.toISOString()).toBe('2026-10-22T17:00:00.000Z'); // 19:00 CEST (UTC+2)
  });
  it('drops anything more than 30 days ahead', () => {
    const exams = [{ courseId: 'a', name: 'X', at: z(2026, 12, 30, 10) }, { courseId: 'b', name: 'Y', at: z(2026, 12, 10, 10) }];
    const r = planReminders(base({ exams, prefs: { study: false, exam: true, subsidy: false, deadline: false } }));
    expect(r.map((x) => x.id)).toEqual(['exam:b:2026-12-10']);
  });
  describe('deadlines', () => {
    const only = { study: false, exam: false, subsidy: false, deadline: true };
    const dl = (id: string, dueAt: Date) => ({ id, courseShort: 'PK-DEMO', title: 'Zadaća 1', dueAt: dueAt.toISOString() });
    it('plans 72, 24 and 3 h before in Croatian words', () => {
      const r = planReminders(base({ prefs: only, deadlines: [dl('merlin:9001', z(2026, 11, 25, 23, 59))] }));
      expect(r.map((x) => x.id)).toEqual(['deadline:merlin:9001:72', 'deadline:merlin:9001:24', 'deadline:merlin:9001:3']);
      expect(r.map((x) => x.body)).toEqual([
        'Zadaća 1 (PK-DEMO) ističe za 3 dana u 23:59.',
        'Zadaća 1 (PK-DEMO) ističe sutra u 23:59.',
        'Zadaća 1 (PK-DEMO) ističe za 3 sata.',
      ]);
      expect(r[2]!.at).toEqual(z(2026, 11, 25, 20, 59));
      expect(r[0]!.at).toEqual(z(2026, 11, 22, 20)); // 23:59 minus 72 h is night, so 20:00 the same evening
    });
    it('moves night reminders to 20:00 the evening before', () => {
      // Due Fri 27 Nov 00:00: 72 h is Tue 00:00, 24 h is Thu 00:00, 3 h is Thu 21:00 (not night).
      const r = planReminders(base({ prefs: only, deadlines: [dl('m:1', z(2026, 11, 27, 0))] }));
      expect(r.map((x) => x.at)).toEqual([z(2026, 11, 23, 20), z(2026, 11, 25, 20), z(2026, 11, 26, 21)]);
      expect(r[1]!.body).toBe('Zadaća 1 (PK-DEMO) ističe za 2 dana u 00:00.');
    });
    it('moves the 3 h reminder earlier only while it stays 3 h before the deadline', () => {
      // Due 01:00: 3 h before is 22:00 (night), 20:00 is 5 h before, so it moves.
      const a = planReminders(base({ prefs: only, deadlines: [dl('m:1', z(2026, 11, 26, 1))] }));
      expect(a.find((x) => x.id.endsWith(':3'))!.at).toEqual(z(2026, 11, 25, 20));
      // Due 06:00: 3 h before is 03:00, moved to 20:00 is 10 h before, so it moves too.
      const b = planReminders(base({ prefs: only, deadlines: [dl('m:2', z(2026, 11, 26, 6))] }));
      expect(b.find((x) => x.id.endsWith(':3'))!.at).toEqual(z(2026, 11, 25, 20));
    });
    it('moves night reminders in the DST week (25 Oct 2026) by Zagreb wall clock', () => {
      // Due Mon 26 Oct 00:00 (after the clocks went back). 72 h earlier is Fri 23 Oct 01:00 CEST, so it moves to Thu 20:00 CEST.
      const r = planReminders(base({ now: z(2026, 10, 20, 10), prefs: only, deadlines: [dl('m:1', z(2026, 10, 26, 0))] }));
      for (const x of r) expect(zagrebParts(x.at).hour).toBeGreaterThanOrEqual(8);
      for (const x of r) expect(zagrebParts(x.at).hour).toBeLessThan(22);
      expect(r.find((x) => x.id.endsWith(':72'))!.at.toISOString()).toBe('2026-10-22T18:00:00.000Z'); // Thu 20:00 CEST
    });
    it('drops reminder times already past and deadlines beyond 30 days', () => {
      const r = planReminders(base({ prefs: only, deadlines: [dl('merlin:1', z(2026, 11, 18, 20)), dl('merlin:2', z(2027, 1, 20, 12))] }));
      expect(r.map((x) => x.id)).toEqual(['deadline:merlin:1:3']);
    });
    it('is off with the pref, and the 72 h reminder keeps 3 days across the DST change', () => {
      expect(planReminders(base({ prefs: { ...only, deadline: false }, deadlines: [dl('merlin:1', z(2026, 11, 25, 12))] }))).toEqual([]);
      const r = planReminders(base({ now: z(2026, 10, 20, 10), prefs: only, deadlines: [dl('merlin:1', z(2026, 10, 27, 12))] }));
      expect(r[0]!.body).toBe('Zadaća 1 (PK-DEMO) ističe za 3 dana.');
    });
  });
  it('plans the study reminder for the next 6 days when an exam is ahead', () => {
    const only = { study: true, exam: false, subsidy: false, deadline: false };
    const r = planReminders(base({ exams: [{ courseId: 'a', name: 'X', at: z(2026, 12, 3, 10) }], prefs: only }));
    expect(r.map((x) => x.id)).toEqual(['study:2026-11-18', 'study:2026-11-19', 'study:2026-11-20', 'study:2026-11-21', 'study:2026-11-22', 'study:2026-11-23', 'study:2026-11-24']);
    expect(r[1]).toMatchObject({ body: 'Vrijeme je za učenje. Plan te čeka.' });
    expect(r[1]!.at).toEqual(z(2026, 11, 19, 19));
    expect(planReminders(base({ exams: [], prefs: only }))).toHaveLength(1);
    expect(planReminders(base({ exams: [{ courseId: 'a', name: 'X', at: z(2026, 11, 1, 10) }], prefs: only }))).toHaveLength(1);
  });
  it('moves a night exam or subsidy reminder out of quiet hours', () => {
    // Subsidy and exam times are fixed in daytime; nothing fires between 22:00 and 08:00.
    const r = planReminders(base({ exams: [{ courseId: 'a', name: 'X', at: z(2026, 11, 24, 0, 30) }] }));
    for (const x of r) expect(zagrebParts(x.at).hour >= 8 && zagrebParts(x.at).hour < 22 || x.id.startsWith('study')).toBe(true);
  });
});
