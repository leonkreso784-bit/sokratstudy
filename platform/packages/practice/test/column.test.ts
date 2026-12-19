// Written calculation in columns (body kind 'column'): the body is recomputed with a column algorithm that shares nothing with
// written.ts (plain digit arrays), then every generator is fuzzed: check accepts the right grid and rejects every single wrong digit,
// the per-cell verdict points at the wrong column, and the diagnosis names it without ever throwing.
import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { fmt } from '../src/numbers';
import { createRng } from '../src/rng';
import { check, columnCheck, correctResponse, correctText, emptyResponse, isComplete, responseText } from '../src/check';
import { diagnose } from '../src/diagnose';
import { buildLesson } from '../src/lesson';
import { parseProgress, recordRound, emptyProgress } from '../src/progress';
import type { ColumnBody, Question, Response } from '../src/question';
import { asQ } from './helpers';

type Col = Extract<Response, { kind: 'column' }>;
const unit = UNITS.find(u => u.id === 'pisano-zbrajanje-oduzimanje')!;
const SEEDS = 1500;

/** Plain right-to-left digit arrays. */
const dig = (n: number) => String(n).split('').reverse().map(Number);

/** Independent column algorithm: result digits and the small marks, as the exercise book writes them. */
function bookWay(op: '+' | '-', a: number, b: number, width: number): { digits: number[]; marks: (number | null)[] } {
  const x = dig(a), y = dig(b), digits: number[] = [], marks: (number | null)[] = Array(width).fill(null);
  let c = 0;
  for (let p = 0; p < width; p++) {
    const t = x[p] ?? 0, s = y[p] ?? 0;
    if (op === '+') {
      if (c) marks[p] = 1;
      const sum = t + s + c;
      digits.push(sum % 10);
      c = sum >= 10 ? 1 : 0;
    } else {
      if (c) marks[p] = (t + 9) % 10;       // the reduced top digit: t - 1, and a 0 that lends on becomes 9
      const top = t - c;
      if (top < s) { digits.push(top + 10 - s); c = 1; } else { digits.push(top - s); c = 0; }
    }
  }
  expect(c, `${a} ${op} ${b} left a carry or borrow over the top`).toBe(0);
  return { digits, marks };
}

function* columnQuestions(): Generator<{ name: string; seed: number; q: Question }> {
  for (const topic of unit.topics.filter(t => t.id === 'pzb' || t.id === 'poo'))
    for (const g of [...topic.gens, ...topic.fixed])
      for (let seed = 1; seed <= SEEDS; seed++) {
        const q = asQ(topic.id, g.name, g.make(createRng(seed)));
        if (q.body.kind === 'column') yield { name: g.name, seed, q };
      }
}
const col = (q: Question) => q.body as ColumnBody;
const where = (x: { name: string; seed: number; q: Question }) => `${x.q.topic}:${x.name}#${x.seed} ${col(x.q).rows.join(` ${col(x.q).op} `)}`;
const asCol = (r: Response) => r as Col;

describe('the body of a column task', () => {
  test('the written tasks of pzb and poo are column tasks; the pick tasks stay multiple choice', () => {
    const kinds = new Map<string, Set<string>>();
    for (const topic of unit.topics.filter(t => t.id === 'pzb' || t.id === 'poo'))
      for (const g of [...topic.gens, ...topic.fixed]) kinds.set(`${topic.id}:${g.name}`, new Set([g.make(createRng(1)).body.kind]));
    const mc = [...kinds].filter(([, k]) => k.has('mc')).map(([n]) => n);
    expect(mc).toEqual(['pzb:pickSum', 'poo:pickDiff']);
    expect([...kinds].filter(([n]) => !mc.includes(n)).every(([, k]) => k.has('column'))).toBe(true);
  });

  test('answer = a ± b, rows and marks match the column algorithm, width at most 7, nothing above a million', () => {
    let n = 0, withMarks = 0, newPlace = 0;
    const bad: string[] = [];
    for (const x of columnQuestions()) {
      n++;
      const b = col(x.q), [a, c] = b.rows;
      const v = b.op === '+' ? a + c : a - c;
      const w = Math.max(String(a).length, String(c).length, String(v).length);
      const way = bookWay(b.op, a, c, w);
      const msgs: string[] = [];
      if (b.op !== (x.q.topic === 'pzb' ? '+' : '-')) msgs.push('op');
      if (b.answer !== v || x.q.n !== v) msgs.push(`answer ${b.answer} vs ${v}`);
      if ((b.op === '-' && a <= c) || a > 999999 || c > 999999 || v < 0 || v > 1000000) msgs.push('range');
      if (b.carries.length !== w || w > 7) msgs.push(`width ${b.carries.length} vs ${w}`);
      if (JSON.stringify(b.carries) !== JSON.stringify(way.marks)) msgs.push(`marks ${JSON.stringify(b.carries)} vs ${JSON.stringify(way.marks)}`);
      if (way.digits.map(String).reverse().join('').replace(/^0+(?=.)/, '') !== String(v)) msgs.push('digits of the algorithm disagree with the answer');
      if (b.carries[0] !== null) msgs.push('marks above the units');
      if (b.carries.some(m => m !== null)) withMarks++;
      if (b.op === '+' && String(v).length > String(a).length) newPlace++;
      if (msgs.length && bad.length < 10) bad.push(`${where(x)}: ${msgs.join('; ')}`);
    }
    expect(bad).toEqual([]);
    expect(n).toBeGreaterThan(20000);
    expect(withMarks).toBeGreaterThan(5000);
    expect(newPlace).toBeGreaterThan(100);
  });

  test('a carry into a new place gets its mark above the new leading digit (99 999 + 1)', () => {
    const q = asQ('pzb', 'fixed-1', unit.topics[0].fixed[0].make(createRng(1)));
    expect(col(q)).toEqual({ kind: 'column', op: '+', rows: [99999, 1], answer: 100000, carries: [null, 1, 1, 1, 1, 1] });
  });

  test('the borrow is written as the reduced digit; a zero that lends on becomes 9 (50 000 − 23 476)', () => {
    const q = asQ('poo', 'fixed-1', unit.topics[1].fixed[0].make(createRng(1)));
    expect(col(q)).toMatchObject({ rows: [50000, 23476], answer: 26524, carries: [null, 9, 9, 9, 4] });
  });
});

describe('check', () => {
  test('accepts the right grid, with or without the small marks, and leading zeros', () => {
    for (const x of columnQuestions()) {
      if (x.seed > 300) continue;
      const ok = asCol(correctResponse(x.q));
      expect(check(x.q, ok), where(x)).toBe(true);
      expect(check(x.q, { ...ok, carries: ok.carries.map(() => '') }), where(x)).toBe(true);
      expect(check(x.q, { ...ok, carries: ok.carries.map(() => '7') }), `${where(x)} wrong marks are no error`).toBe(true);
      const lead = ok.digits.map((d, p) => (d === '' ? '0' : d));
      expect(check(x.q, { ...ok, digits: lead }), where(x)).toBe(true);
    }
  });

  test('rejects every single wrong digit, and names exactly that column in the per-cell verdict', () => {
    let tried = 0;
    for (const x of columnQuestions()) {
      if (x.seed > 120) continue;
      const ok = asCol(correctResponse(x.q)), n = String(col(x.q).answer).length;
      for (let p = 0; p < ok.digits.length; p++) for (let d = 0; d <= 9; d++) {
        const mine = String(d);
        const same = p < n ? mine === ok.digits[p] : d === 0;
        const r: Col = { ...ok, digits: ok.digits.map((c, i) => (i === p ? mine : c)) };
        tried++;
        expect(check(x.q, r), `${where(x)} col ${p} = ${d}`).toBe(same);
        const cc = columnCheck(x.q, r);
        expect(cc.digits.map((v, i) => (v ? -1 : i)).filter(i => i >= 0), `${where(x)} col ${p} = ${d}`).toEqual(same ? [] : [p]);
        expect(cc.firstWrong).toBe(same ? -1 : p);
      }
    }
    expect(tried).toBeGreaterThan(5000);
  });

  test('an unfilled needed cell is not complete and not right; a leading cell may stay empty', () => {
    for (const x of columnQuestions()) {
      if (x.seed > 100) continue;
      const ok = asCol(correctResponse(x.q)), n = String(col(x.q).answer).length;
      expect(isComplete(x.q, emptyResponse(x.q))).toBe(false);
      for (let p = 0; p < n; p++) {
        const r: Col = { ...ok, digits: ok.digits.map((c, i) => (i === p ? '' : c)) };
        expect(isComplete(x.q, r)).toBe(false);
        expect(check(x.q, r)).toBe(false);
      }
      expect(isComplete(x.q, ok), where(x)).toBe(true);
    }
  });

  test('garbage in the cells is wrong, never a throw', () => {
    const x = columnQuestions().next().value!;
    const ok = asCol(correctResponse(x.q));
    for (const bad of ['x', '12', '-', ' ', '٣', '1.5', '\n']) {
      const r: Col = { ...ok, digits: ok.digits.map((c, i) => (i === 1 ? bad : c)), carries: ok.carries.map(() => bad) };
      expect(() => { check(x.q, r); columnCheck(x.q, r); diagnose(x.q, r); responseText(x.q, r); isComplete(x.q, r); }).not.toThrow();
      expect(check(x.q, r)).toBe(false);
    }
    expect(check(x.q, { kind: 'column', digits: ['1'], carries: [] })).toBe(false);
    expect(check(x.q, { kind: 'blanks', values: ['1'] })).toBe(false);
  });

  test('the answer line reads as a number, leading empty cells are not zeros', () => {
    const q = asQ('poo', 'x', { n: 4835, prompt: 'p', body: { kind: 'column', op: '-', rows: [7513, 2678], answer: 4835, carries: [null, 2, 4, 6] }, written: { op: '-', a: 7513, b: 2678 }, solution: { text: 't' } });
    expect(responseText(q, { kind: 'column', digits: ['5', '3', '8', '4'], carries: ['', '', '', ''] })).toBe(fmt(4835));
    expect(responseText(q, { kind: 'column', digits: ['5', '3', '8', '0'], carries: ['', '', '', ''] })).toBe('835');
    expect(correctText(q)).toBe(fmt(4835));
  });
});

describe('diagnosis', () => {
  const task = (op: '+' | '-', a: number, b: number): Question => {
    const v = op === '+' ? a + b : a - b;
    const g = op === '+' ? unit.topics[0] : unit.topics[1];
    const base = g.gens[1].make(createRng(1));
    return asQ(g.id, 'carry4', { ...base, n: v, written: { op, a, b }, body: { kind: 'column', op, rows: [a, b], answer: v, carries: bookWay(op, a, b, Math.max(String(a).length, String(b).length, String(v).length)).marks } });
  };
  const grid = (q: Question, over: Record<number, string>, carries: string[] = []): Col => {
    const ok = asCol(correctResponse(q));
    return { kind: 'column', digits: ok.digits.map((d, p) => over[p] ?? d), carries: ok.carries.map((c, p) => carries[p] ?? '') };
  };

  test('forgot the carry: the column that should have received it is named', () => {
    const q = task('+', 4835, 2678);                         // 7 513
    const d = diagnose(q, grid(q, { 1: '1', 2: '4', 3: '7' }))!;   // 7 413 reads: tens column ok? 3+7=10 -> 0, carry... see below
    expect(d).not.toBeNull();
    const d2 = diagnose(q, grid(q, { 2: '4' }))!;             // hundreds 8 + 6 + 1 = 15 -> 5 written as 4: not a lost carry, a slip
    expect(d2.column).toBe(2);
    const lost = diagnose(q, grid(q, { 1: '1', 2: '5', 3: '6' }))!;   // 6 513 is not 7 513: thousands lost its carry
    expect(lost).toMatchObject({ id: 'carry', column: 3 });
    expect(lost.title).toBe('Zaboravljen je prijenos.');
  });

  test('carry written but not added is told apart from a forgotten carry', () => {
    const q = task('+', 4835, 2678);
    const written = diagnose(q, grid(q, { 3: '6' }, ['', '', '', '1']))!;
    expect(written).toMatchObject({ id: 'carry', column: 3, title: 'Prijenos je napisan, ali nije zbrojen.' });
    const forgotten = diagnose(q, grid(q, { 3: '6' }))!;
    expect(forgotten).toMatchObject({ id: 'carry', column: 3, title: 'Zaboravljen je prijenos.' });
  });

  test('carried without need', () => {
    const q = task('+', 1111, 2222);                          // 3 333
    const d = diagnose(q, grid(q, { 2: '4' }))!;
    expect(d).toMatchObject({ id: 'carryExtra', column: 2, title: 'Prijenos bez potrebe.' });
  });

  test('forgot the borrow, borrow across a zero, bottom subtracted from top', () => {
    const q = task('-', 7513, 2678);                          // 4 835
    expect(diagnose(q, grid(q, { 1: '4', 2: '8', 3: '4' }))).toMatchObject({ id: 'borrow' });
    const z = task('-', 50000, 23476);                        // 26 524
    expect(diagnose(z, grid(z, { 1: '3', 2: '5', 3: '6', 4: '2' }))).toMatchObject({ id: 'zeroBorrow', column: 1 });
    // 3 − 8 read as 8 − 3 and so on in every column: 5 165. The first wrong digit is in the tens, the cause is named from the units.
    const sw = diagnose(q, grid(q, { 1: '6', 2: '1', 3: '5' }))!;
    expect(sw).toMatchObject({ id: 'subSwap', column: 1 });
    expect(sw.text).toContain('stupcu jedinica');
  });

  test('borrowed without need', () => {
    const q = task('-', 7513, 2412);                          // 5 101
    expect(diagnose(q, grid(q, { 2: '0' }))).toMatchObject({ id: 'carryExtra', column: 2, title: 'Posuđeno je bez potrebe.' });
  });

  test('several wrong columns: the first one from the right is named; the units can be the culprit', () => {
    const q = task('+', 4835, 2678);
    expect(diagnose(q, grid(q, { 0: '9', 2: '9' }))).toMatchObject({ column: 0 });
    expect(diagnose(q, grid(q, { 2: '9', 3: '9' }))).toMatchObject({ column: 2 });
  });

  test('a right answer has no diagnosis; every wrong single digit of every task gets one that names the column', () => {
    let named = 0, total = 0;
    for (const x of columnQuestions()) {
      if (x.seed > 80) continue;
      const ok = asCol(correctResponse(x.q));
      expect(diagnose(x.q, ok), where(x)).toBeNull();
      for (let p = 0; p < String(col(x.q).answer).length; p++) {
        const r: Col = { ...ok, digits: ok.digits.map((c, i) => (i === p ? String((Number(c) + 1 + (x.seed % 8)) % 10) : c)) };
        const d = diagnose(x.q, r);
        total++;
        expect(d, `${where(x)} col ${p}`).not.toBeNull();
        expect(d!.column, `${where(x)} col ${p}`).toBe(p);
        expect(d!.title.length).toBeGreaterThan(5);
        if (/^(carry|borrow|zeroBorrow|subSwap|carryExtra)$/.test(d!.id)) named++;
      }
    }
    expect(total).toBeGreaterThan(2000);
    expect(named).toBeGreaterThan(200);
  });

  test('never crashes on random grids, and a lesson can always be built from them', () => {
    const rng = createRng(99);
    let k = 0;
    for (const x of columnQuestions()) {
      if (x.seed > 25) continue;
      const w = col(x.q).carries.length;
      const pool = ['', '0', '1', '5', '9', 'x', '12'];
      const r: Col = { kind: 'column', digits: Array.from({ length: w }, () => pool[Math.floor(rng() * pool.length)]), carries: Array.from({ length: w }, () => pool[Math.floor(rng() * pool.length)]) };
      expect(() => diagnose(x.q, r)).not.toThrow();
      if (isComplete(x.q, r) && !check(x.q, r)) {
        const L = buildLesson(x.q, r, createRng(++k));
        const m = L.steps[0];
        expect(m.kind === 'mistake' && m.diagnosis?.column !== undefined).toBe(true);
        expect(L.tryIt.body.kind).toBe('column');
      }
    }
    expect(k).toBeGreaterThan(20);
  });
});

describe('lesson and progress', () => {
  test('the mistake lesson carries the wrong column, and "Sad ti!" is a fresh column task of the same kind', () => {
    const x = [...columnQuestions()].find(y => y.name === 'carry4' && y.seed === 7)!;
    const ok = asCol(correctResponse(x.q));
    const r: Col = { ...ok, digits: ok.digits.map((c, i) => (i === 1 ? String((Number(c) + 1) % 10) : c)) };
    const L = buildLesson(x.q, r, createRng(3));
    const m = L.steps[0];
    expect(m.kind).toBe('mistake');
    if (m.kind === 'mistake') {
      expect(m.diagnosis?.column).toBe(1);
      expect(m.correct).toBe(correctText(x.q));
      expect(m.your).not.toBe(m.correct);
    }
    expect(L.tryIt.body.kind).toBe('column');
    expect(JSON.stringify(L.tryIt.body)).not.toBe(JSON.stringify(x.q.body));
  });

  test('a wrong column answer survives a trip through saved progress; a damaged one is dropped', () => {
    const x = columnQuestions().next().value!;
    const ok = asCol(correctResponse(x.q));
    const wrong: Col = { ...ok, digits: ok.digits.map((c, i) => (i === 0 ? String((Number(c) + 1) % 10) : c)) };
    const p = recordRound(emptyProgress, 'u', [{ q: x.q, r: wrong, correct: false }], 1000);
    expect(p.mistakes).toHaveLength(1);
    const back = parseProgress(JSON.stringify(p));
    expect(back.mistakes).toHaveLength(1);
    const broken = JSON.parse(JSON.stringify(p));
    broken.mistakes[0].r.digits = [1, 2];
    expect(parseProgress(JSON.stringify(broken)).mistakes).toHaveLength(0);
  });
});
