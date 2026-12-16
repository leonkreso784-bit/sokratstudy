import { describe, expect, test } from 'vitest';
import { dueMistakes, emptyProgress, lessonDone, parseProgress, recordRound, mistakeId } from '../src/progress';
import { buildRound } from '../src/round';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { one, sol } from '../src/topics/common';
import type { Question } from '../src/question';

const q = (n: number, extra: Partial<Question> = {}): Question =>
  ({ skill: 'rijeci:wordsToNum', topic: 'rijeci', n, prompt: 'Napiši broj znamenkama.', body: one(n), solution: sol('x'), ...extra });
const wrong = (n: number) => ({ q: q(n), r: { kind: 'blanks' as const, values: ['1'] }, correct: false });
const DAY = 86400000;

describe('parseProgress', () => {
  test('bad or old storage gives a fresh state', () => {
    for (const s of [null, '', '{', '{"version":0}', '[]', '{"version":1}'])
      expect(parseProgress(s), String(s)).toEqual(emptyProgress);
  });
  test('round-trips', () => {
    const p = recordRound(emptyProgress, 'u', [wrong(5)], 1000);
    expect(parseProgress(JSON.stringify(p))).toEqual(p);
  });
});

describe('recordRound', () => {
  test('logs the round and skill counts', () => {
    const p = recordRound(emptyProgress, 'u', [wrong(5), { ...wrong(6), correct: true }], 1000);
    expect(p.rounds).toEqual([{ at: 1000, unit: 'u', correct: 1, total: 2 }]);
    expect(p.skills['rijeci:wordsToNum']).toEqual({ seen: 2, right: 1 });
  });
  test('the same mistake three times is one record', () => {
    let p = emptyProgress;
    for (let i = 0; i < 3; i++) p = recordRound(p, 'u', [wrong(5)], 1000 + i);
    expect(p.mistakes).toHaveLength(1);
    expect(p.mistakes[0].at).toBe(1002);
  });
  test('keeps the newest 100 mistakes', () => {
    let p = emptyProgress;
    for (let i = 0; i < 150; i++) p = recordRound(p, 'u', [wrong(1000 + i)], i);
    expect(p.mistakes).toHaveLength(100);
    expect(p.mistakes.some(m => m.q.n === 1149)).toBe(true);
    expect(p.mistakes.some(m => m.q.n === 1000)).toBe(false);
  });
  test('a right answer on a review question clears the old mistake', () => {
    let p = recordRound(emptyProgress, 'u', [wrong(5)], 1000);
    const id = mistakeId(q(5));
    p = recordRound(p, 'u', [{ q: q(9, { review: id }), r: { kind: 'blanks', values: ['9'] }, correct: true }], 2000);
    expect(p.mistakes).toEqual([]);
  });
});

describe('lessons and review', () => {
  test('lessonDone sets the state and the next due day', () => {
    const p = recordRound(emptyProgress, 'u', [wrong(5)], 1000);
    const id = p.mistakes[0].id;
    expect(lessonDone(p, id, true, 5000).mistakes[0]).toMatchObject({ state: 'learned', dueAt: 5000 + 3 * DAY });
    expect(lessonDone(p, id, false, 5000).mistakes[0]).toMatchObject({ state: 'tried', dueAt: 5000 + DAY });
  });
  test('dueMistakes: only due ones, oldest first', () => {
    let p = recordRound(emptyProgress, 'u', [wrong(5)], 3000);
    p = recordRound(p, 'u', [wrong(6)], 1000);
    p = lessonDone(p, mistakeId(q(6)), true, 1000);
    expect(dueMistakes(p, 4000).map(m => m.q.n)).toEqual([5]);
    expect(dueMistakes(p, 1000 + 3 * DAY).map(m => m.q.n)).toEqual([6, 5]);
  });
  test('buildRound puts up to 2 review questions first', () => {
    const rv = [q(11, { review: 'a' }), q(12, { review: 'b' }), q(13, { review: 'c' })];
    const r = buildRound(UNITS[0], 5, createRng(1), rv);
    expect(r).toHaveLength(5);
    expect(r.slice(0, 2).map(x => x.review)).toEqual(['a', 'b']);
    expect(r.slice(2).every(x => x.review === undefined)).toBe(true);
  });
});

describe('parseProgress drops unreadable saved mistakes', () => {
  const good = { id: 'a', at: 1, dueAt: 2, state: 'new', r: { kind: 'blanks', values: ['1'] },
    q: { skill: 'dek:fillUnits', topic: 'dek', prompt: 'p', body: { kind: 'blanks', parts: [null], answers: [5] }, solution: { text: 't' } } };
  test('keeps valid ones and the rest of the progress', () => {
    const bad = [
      { ...good, id: 'b', q: { ...good.q, body: { kind: 'blanks', parts: [null] } } },
      { ...good, id: 'c', r: { kind: 'mc', choice: 0 } },
      { ...good, id: 'd', q: { ...good.q, body: { kind: 'stari', x: 1 } } },
      { ...good, id: 'e', q: null },
      'x',
    ];
    const p = parseProgress(JSON.stringify({ version: 1, rounds: [{ at: 1, unit: 'u', correct: 1, total: 1 }], skills: { s: { seen: 1, right: 1 } }, mistakes: [good, ...bad] }));
    expect(p.mistakes.map(m => m.id)).toEqual(['a']);
    expect(p.rounds).toHaveLength(1);
    expect(p.skills.s.seen).toBe(1);
  });
});
