import { describe, expect, it } from 'vitest';
import { canPlanFrom, daysUntil, groupByDay, mergeRokovi, nextUp, urgentKey, type RokDeadline } from '../src/rokovi';
import { zagrebInstant } from '../src/time';

const z = (y: number, mo: number, d: number, h = 0, mi = 0) => zagrebInstant({ year: y, month: mo, day: d, hour: h, minute: mi });
const now = z(2026, 11, 18, 10);
const dl = (id: number, title: string, at: Date, kind: RokDeadline['kind'] = 'assign'): RokDeadline => ({
  id: `merlin:${id}`, courseShort: 'PK-DEMO', title, kind, dueAt: at.toISOString(), url: `https://moodle.srce.hr/x/${id}`,
});
const exam = (id: string, at: Date) => ({ id, name: id, examAt: at.toISOString() });

describe('mergeRokovi', () => {
  it('orders by time, passed exams last, passed deadlines dropped, a Merlin item planned as an exam shown once', () => {
    const items = mergeRokovi({
      now,
      exams: [exam('b', z(2026, 11, 20, 10)), exam('old', z(2026, 11, 1, 10))],
      deadlines: [dl(2, 'Zadaća', z(2026, 11, 19, 23, 59)), dl(3, 'Kviz', z(2026, 11, 20, 10), 'quiz'), dl(4, 'Prošla', z(2026, 11, 17, 9))],
      showMerlin: true,
    });
    expect(items.map((i) => i.key)).toEqual(['merlin:2', 'uci:b', 'uci:old']);
    expect(items[2]!.passed).toBe(true);
  });
  it('leaves Merlin out unless the Merlin UI is shown', () => {
    const items = mergeRokovi({ now, exams: [exam('a', z(2026, 11, 20, 10))], deadlines: [dl(1, 'Zadaća', z(2026, 11, 19, 9))], showMerlin: false });
    expect(items.map((i) => i.key)).toEqual(['uci:a']);
    expect(mergeRokovi({ now, exams: [], deadlines: null, showMerlin: true })).toEqual([]);
  });
  it('offers a plan for quizzes and for kolokvij, ispit, test titles', () => {
    expect(canPlanFrom('Zadaća 1', 'assign')).toBe(false);
    expect(canPlanFrom('Zadaća 1', 'quiz')).toBe(true);
    expect(canPlanFrom('Pismeni ISPIT', 'other')).toBe(true);
    expect(canPlanFrom('Kolokvij 2 zatvara se', 'assign')).toBe(true);
    expect(canPlanFrom('Test znanja', 'other')).toBe(true);
  });
});

describe('groupByDay', () => {
  it('labels Danas, Sutra, weekday and date, and Prošlo', () => {
    const items = mergeRokovi({
      now,
      exams: [exam('old', z(2026, 11, 1, 10))],
      deadlines: [dl(1, 'A', z(2026, 11, 18, 23, 59)), dl(2, 'B', z(2026, 11, 19, 8)), dl(3, 'C', z(2026, 11, 19, 20)), dl(4, 'D', z(2026, 11, 23, 12))],
      showMerlin: true,
    });
    const g = groupByDay(items, now);
    expect(g.map((x) => x.label)).toEqual(['Danas', 'Sutra', 'Ponedjeljak 23.11.', 'Prošlo']);
    expect(g[1]!.items).toHaveLength(2);
  });
  it('follows Zagreb midnight: 23:30 UTC on the 18th is already the 19th', () => {
    const items = mergeRokovi({ now, exams: [], deadlines: [dl(1, 'A', new Date('2026-11-18T23:30:00Z'))], showMerlin: true });
    expect(groupByDay(items, now)[0]!.label).toBe('Sutra');
  });
});

describe('urgentKey and nextUp', () => {
  const items = mergeRokovi({ now, exams: [exam('a', z(2026, 11, 25, 10))], deadlines: [dl(1, 'A', z(2026, 11, 19, 9)), dl(2, 'B', z(2026, 11, 19, 12))], showMerlin: true });
  it('is red only for the single nearest item within 24 h', () => {
    expect(urgentKey(items, now)).toBe('merlin:1');
    expect(urgentKey(items, z(2026, 11, 17, 8))).toBeNull(); // 25 h away
    expect(urgentKey([], now)).toBeNull();
  });
  it('is never red when the nearest item is just past or only passed items remain', () => {
    const passed = mergeRokovi({ now, exams: [exam('old', z(2026, 11, 1, 10))], deadlines: null, showMerlin: true });
    expect(urgentKey(passed, now)).toBeNull();
  });
  it('picks the nearest upcoming item that is not the countdown exam', () => {
    expect(nextUp(items, 'uci:a')!.key).toBe('merlin:1');
    expect(nextUp(items, 'merlin:1')!.key).toBe('merlin:2');
    expect(nextUp(items.filter((i) => i.key === 'uci:a'), 'uci:a')).toBeNull();
  });
  it('counts Zagreb days', () => {
    expect(daysUntil(z(2026, 11, 18, 23, 59).toISOString(), now)).toBe(0);
    expect(daysUntil(z(2026, 11, 21, 1).toISOString(), now)).toBe(3);
  });
});
