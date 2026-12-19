// Unit "Pisano zbrajanje i oduzimanje": every generator run thousands of times. The checks read the task
// back from its own TEXT (visual, parts, options) and recompute it with code that shares nothing with
// the generators, so a wrong answer cannot hide behind a helper that is wrong the same way.
import { describe, expect, test } from 'vitest';
import { UNITS } from '../src/units';
import { createRng } from '../src/rng';
import { check, correctResponse } from '../src/check';
import { diagnose } from '../src/diagnose';
import { buildLesson } from '../src/lesson';
import { walk } from '../src/written';
import type { Question } from '../src/question';
import { fmt } from '../src/numbers';
import { asQ } from './helpers';

const unit = UNITS.find(u => u.id === 'pisano-zbrajanje-oduzimanje')!;
const SEEDS = 3000;
const blanks = (...v: string[]) => ({ kind: 'blanks' as const, values: v });

// ---------- independent recomputation ----------
const NUM = /\d+(?: \d{3})*/;
const toNum = (s: string) => Number(s.replace(/ /g, ''));
/** "4 835 + 2 678 − 100" left to right; throws on anything else. */
function evalExpr(s: string): number {
  const toks = s.match(new RegExp(`${NUM.source}|[+−]`, 'g')) ?? [];
  if (toks.join('').length === 0 || s.replace(new RegExp(`${NUM.source}|[+−\\s]`, 'g'), '') !== '') throw new Error(`cannot read "${s}"`);
  let v = toNum(toks[0]!);
  for (let i = 1; i < toks.length; i += 2) v = toks[i] === '+' ? v + toNum(toks[i + 1]!) : v - toNum(toks[i + 1]!);
  return v;
}
const carries = (a: number, b: number) => { let c = 0, n = 0; while (a > 0 || b > 0 || c > 0) { const s = (a % 10) + (b % 10) + c; c = s >= 10 ? 1 : 0; n += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return n; };
const borrows = (a: number, b: number) => { let c = 0, n = 0; while (a > 0) { const t = (a % 10) - c, s = b % 10; c = t < s ? 1 : 0; n += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return n; };
const digits = (n: number) => String(n).length;
/** Answer of a blanks or mc question as a number, and how many options equal it. */
function answerOf(q: Question): { v: number; same: number } {
  const b = q.body;
  if (b.kind === 'blanks') return { v: b.answers[0], same: 1 };
  if (b.kind === 'mc') { const v = toNum(b.options[b.correct]); return { v, same: b.options.filter(o => toNum(o) === v).length }; }
  if (b.kind === 'column') return { v: b.answer, same: 1 };
  throw new Error('shape');
}
const allText = (q: Question) => [q.prompt, q.solution.text, q.solution.tip ?? '',
  q.visual?.type === 'big' ? q.visual.text : '', q.visual?.type === 'compare' ? `${q.visual.left} | ${q.visual.right}` : '',
  ...(q.body.kind === 'blanks' ? q.body.parts.filter((p): p is string => p !== null) : []), ...(q.body.kind === 'mc' ? q.body.options : [])];

function* questions(topic: string, names?: string[]): Generator<{ name: string; seed: number; q: Question }> {
  const t = unit.topics.find(x => x.id === topic)!;
  for (const g of [...t.gens, ...t.fixed]) {
    if (names && !names.includes(g.name)) continue;
    for (let seed = 1; seed <= SEEDS; seed++) yield { name: g.name, seed, q: asQ(topic, g.name, g.make(createRng(seed))) };
  }
}
const where = (x: { name: string; seed: number; q: Question }) => `${x.q.topic}:${x.name}#${x.seed} "${x.q.visual?.type === 'big' ? x.q.visual.text : x.q.prompt}"`;

function collect(run: () => Generator<{ name: string; seed: number; q: Question }>, test_: (q: Question, name: string) => string | null): string[] {
  const bad: string[] = [];
  for (const x of run()) {
    let msg: string | null;
    try { msg = test_(x.q, x.name); } catch (e) { msg = String(e); }
    if (msg && bad.length < 10) bad.push(`${where(x)}: ${msg}`);
  }
  return bad;
}

describe('the unit', () => {
  test('exists after the word problems, with five topics', () => {
    expect(UNITS.map(u => u.id).slice(0, 3)).toEqual(['brojevi-do-milijun', 'zadatci-rijecima', 'pisano-zbrajanje-oduzimanje']);
    expect(unit).toMatchObject({ grade: 4, title: 'Pisano zbrajanje i oduzimanje' });
    expect(unit.topics.map(t => t.id)).toEqual(['pzb', 'poo', 'veza', 'jed', 'nej']);
  });
  test('every topic has generators and 2 to 4 fixed tasks; names unique', () => {
    for (const t of unit.topics) {
      expect(t.gens.length, t.id).toBeGreaterThanOrEqual(4);
      expect(t.fixed.length, t.id).toBeGreaterThanOrEqual(2);
      expect(t.fixed.length, t.id).toBeLessThanOrEqual(4);
      const names = [...t.gens, ...t.fixed].map(g => g.name);
      expect(new Set(names).size).toBe(names.length);
    }
  });
  test('no text anywhere says undefined, NaN, Infinity, [object, a negative number or a double space', () => {
    const bad = [...unit.topics.flatMap(t => [...questions(t.id)])].filter(x => allText(x.q).some(s => /undefined|NaN|Infinity|\[object|(^|[\s(])-\d|  /.test(s))).slice(0, 5).map(where);
    expect(bad).toEqual([]);
  });
  test('no em or en dash, and no plain space inside a number of three digits', () => {
    const bad = [...unit.topics.flatMap(t => [...questions(t.id)])].filter(x => allText(x.q).some(s => /[\u2013\u2014]/.test(s) || /\d \d{3}(?!\d)/.test(s))).slice(0, 5).map(where);
    expect(bad).toEqual([]);
  });
  test('every question is solvable by its own correct response,  (check accepts it)', () => {
    const bad = [...unit.topics.flatMap(t => [...questions(t.id)])].filter(x => !check(x.q, correctResponse(x.q))).slice(0, 5).map(where);
    expect(bad).toEqual([]);
  });
});

describe('written addition and subtraction', () => {
  const shape: Record<string, (a: number, b: number) => boolean> = {
    noCarry4: (a, b) => digits(a) === 4 && digits(b) === 4 && carries(a, b) === 0 && a + b <= 9999,
    carry4: (a, b) => digits(a) === 4 && digits(b) === 4 && carries(a, b) >= 1,
    noCarryBig: (a, b) => digits(a) >= 5 && digits(b) >= 4 && carries(a, b) === 0,
    carryBig: (a, b) => digits(a) >= 5 && digits(b) >= 4 && carries(a, b) >= 2,
    chain: (a, b) => digits(a) >= 4 && a % 100 === 99 && carries(a, b) >= 2,
    pickSum: (a, b) => digits(a) >= 4 && carries(a, b) >= 1,
    noBorrow4: (a, b) => digits(a) === 4 && digits(b) === 4 && borrows(a, b) === 0,
    borrow4: (a, b) => digits(a) === 4 && digits(b) === 4 && borrows(a, b) >= 1,
    noBorrowBig: (a, b) => digits(a) >= 5 && digits(b) >= 4 && borrows(a, b) === 0,
    borrowBig: (a, b) => digits(a) >= 5 && digits(b) >= 4 && borrows(a, b) >= 2,
    zeros: (a, b) => /0/.test(String(a).slice(1)) && borrows(a, b) >= 2,
    pickDiff: (a, b) => digits(a) >= 4 && borrows(a, b) >= 1,
  };
  for (const topic of ['pzb', 'poo']) {
    test(`${topic}: the answer is a ± b read back from the text; positive, within a million; right kind of numbers`, () => {
      const bad = collect(() => questions(topic), (q, name) => {
        if (!q.written) return 'no written calculation';
        const { op, a, b } = q.written;
        // The text of the task: the big line of a pick task, the two rows of a task in columns.
        const text = q.visual?.type === 'big' ? q.visual.text : q.body.kind === 'column' ? `${fmt(q.body.rows[0])} ${q.body.op === '+' ? '+' : '−'} ${fmt(q.body.rows[1])}` : null;
        if (text === null) return 'no text of the calculation';
        if (op !== (topic === 'pzb' ? '+' : '-')) return 'wrong operation for the topic';
        if (evalExpr(text) !== (op === '+' ? a + b : a - b)) return `text ${text} disagrees with ${a} ${op} ${b}`;
        const v = op === '+' ? a + b : a - b;
        const { v: given, same } = answerOf(q);
        if (given !== v) return `answer ${given}, recomputed ${v}`;
        if (same !== 1) return `${same} options equal the answer`;
        if (v <= 0 || v > 1000000 || a > 999999 || b > 999999) return `range ${a} ${op} ${b} = ${v}`;
        if (op === '-' && a <= b) return 'minuend not larger';
        if (q.n !== v) return 'n differs from the answer';
        if (shape[name] && !shape[name](a, b)) return `not a ${name} task`;
        if (!q.solution.text.includes(`**${fmt(v)}**`)) return 'solution does not state the answer';
        return null;
      });
      expect(bad).toEqual([]);
    });
  }
  test('mc options are real mistakes: each wrong option differs from the answer, none is negative or above a million', () => {
    const bad = collect(() => questions('pzb', ['pickSum']), q => (q.body.kind === 'mc' && q.body.options.every(o => toNum(o) > 0 && toNum(o) <= 999999)) ? null : 'option range');
    expect(bad).toEqual([]);
  });
  test('the sum 99 999 + 1 and the borrow over zeros are in the fixed tasks, with the right answers', () => {
    const f = (t: string, i: number) => answerOf(asQ(t, `fixed-${i}`, unit.topics.find(x => x.id === t)!.fixed[i - 1].make(createRng(1)))).v;
    expect([f('pzb', 1), f('pzb', 2), f('pzb', 3)]).toEqual([100000, 800000, 11110]);
    expect([f('poo', 1), f('poo', 2), f('poo', 3)]).toEqual([26524, 354322, 9999]);
  });
  test('the walk-through has one line per column and names every carry and borrow', () => {
    expect(walk('+', 4835, 2678)).toEqual([
      'Stupac jedinica: 5 + 8 = 13. Piši 3, **prenosi 1**.',
      'Stupac desetica: 3 + 7 + 1 = 11. Piši 1, **prenosi 1**.',
      'Stupac stotica: 8 + 6 + 1 = 15. Piši 5, **prenosi 1**.',
      'Stupac tisućica: 4 + 2 + 1 = 7. Piši 7.',
    ]);
    expect(walk('-', 50000, 23476)).toEqual([
      'Stupac jedinica: 0 je manje od 6. **Posudi** 1 iz sljedećeg stupca: 10 − 6 = 4.',
      'Stupac desetica: gore je 0, a prethodni stupac je posudio 1. **Posudi** 1 iz sljedećeg stupca: 10 − 1 = 9, pa 9 − 7 = 2.',
      'Stupac stotica: gore je 0, a prethodni stupac je posudio 1. **Posudi** 1 iz sljedećeg stupca: 10 − 1 = 9, pa 9 − 4 = 5.',
      'Stupac tisućica: gore je 0, a prethodni stupac je posudio 1. **Posudi** 1 iz sljedećeg stupca: 10 − 1 = 9, pa 9 − 3 = 6.',
      'Stupac desettisućica: 5 − 1 = 4, pa 4 − 2 = 2.',
    ]);
    for (const x of questions('pzb', ['carry4'])) {
      if (x.seed > 300) break;
      const w = x.q.written!;
      const lines = walk('+', w.a, w.b);
      // the digits written in the lines, read from the right, spell the answer
      const wrote = lines.map(l => /Piši (\d)/.exec(l)?.[1] ?? '').filter(Boolean).reverse().join('');
      const v = w.a + w.b;
      expect(wrote === String(v) || wrote === String(v).slice(1) || `1${wrote}` === String(v), where(x)).toBe(true);
    }
  });
});

describe('veza zbrajanja i oduzimanja', () => {
  test('missing number: put the answer back into the equation and both sides are equal', () => {
    const bad = collect(() => questions('veza', ['addend', 'minuend', 'subtrahend', 'fixed-1', 'fixed-2', 'fixed-3']), q => {
      const body = q.body;
      if (body.kind !== 'blanks') return 'shape';
      const eq = body.parts.map(p => (p === null ? String(body.answers[0]) : p)).join('');
      const [l, r] = eq.split('=');
      if (evalExpr(l) !== evalExpr(r)) return `${eq} is not true`;
      if (body.answers[0] <= 0) return 'not positive';
      return null;
    });
    expect(bad).toEqual([]);
  });
  test('check by the opposite operation: exactly one option is a real check', () => {
    const bad = collect(() => questions('veza', ['checkSub', 'checkAdd']), (q, name) => {
      if (q.body.kind !== 'mc' || q.visual?.type !== 'big') return 'shape';
      const [lhs, rhs] = q.visual.text.split(' = ');
      const [x, y] = lhs.split(/ [+−] /).map(toNum), z = toNum(rhs);
      const op = lhs.includes('+') ? '+' : '−';
      if ((name === 'checkSub') !== (op === '−')) return 'wrong operation';
      if (evalExpr(lhs) !== z) return 'the calculation shown is false';
      const valid = q.body.options.map(o => {
        const [p, r] = o.split(/ [+−] /).map(toNum), oo = o.includes('+') ? '+' : '−';
        // a − b = c is checked by c + b (either order); a + b = c by c − a or c − b
        return op === '−' ? oo === '+' && ((p === z && r === y) || (p === y && r === z)) : oo === '−' && p === z && (r === x || r === y);
      });
      if (valid.filter(Boolean).length !== 1 || !valid[q.body.correct]) return `valid options ${valid}`;
      if (new Set(q.body.options).size !== q.body.options.length) return 'dup';
      return null;
    });
    expect(bad).toEqual([]);
  });
  test('verdict: the right one of three statements, decided by adding back', () => {
    let right = 0, more = 0, less = 0;
    const bad = collect(() => questions('veza', ['verdict']), q => {
      if (q.body.kind !== 'mc' || q.visual?.type !== 'big') return 'shape';
      const [lhs, rhs] = q.visual.text.split(' = ');
      const [a, b] = lhs.split(' − ').map(toNum), shown = toNum(rhs);
      const real = a - b;
      const want = shown === real ? 0 : shown + b < a ? 1 : 2;
      if (q.body.correct !== want) return `correct ${q.body.correct}, wanted ${want}`;
      if (want === 0) right++; else if (want === 1) more++; else less++;
      if (shown <= 0) return 'shown result not positive';
      return null;
    });
    expect(bad).toEqual([]);
    expect(right).toBeGreaterThan(500); expect(more).toBeGreaterThan(500); expect(less).toBeGreaterThan(500);
  });
});

describe('jednakost i nejednakost', () => {
  test('equation with a letter: the answer makes both sides equal', () => {
    const bad = collect(() => questions('jed', ['xPlus', 'plusX', 'xMinus', 'minusX', 'bothSides', 'fixed-1', 'fixed-2', 'fixed-3']), q => {
      const body = q.body, vis = q.visual;
      if (body.kind !== 'blanks' || vis?.type !== 'big') return 'shape';
      const L = /([a-z]) =/.exec(body.parts[0] as string)![1];
      const [l, r] = vis.text.replace(new RegExp(L, 'g'), String(body.answers[0])).split(' = ');
      if (evalExpr(l) !== evalExpr(r)) return `${vis.text} with ${L} = ${body.answers[0]} is not true`;
      if (body.answers[0] <= 0) return 'not positive';
      // ... and it is the ONLY value: the equation is linear with exactly one occurrence of the letter
      if ((vis.text.match(new RegExp(L, 'g')) ?? []).length !== 1) return 'letter occurs more than once';
      if (!q.prompt.includes(`**${L}**`)) return 'prompt does not name the letter';
      return null;
    });
    expect(bad).toEqual([]);
  });
  test('pickRoot: exactly one option solves the equation', () => {
    const bad = collect(() => questions('jed', ['pickRoot']), q => {
      const body = q.body, vis = q.visual;
      if (body.kind !== 'mc' || vis?.type !== 'big') return 'shape';
      const L = /[a-z]/.exec(vis.text)![0];
      const ok = body.options.map(o => { const [l, r] = vis.text.replace(L, String(toNum(o))).split(' = '); return evalExpr(l) === evalExpr(r); });
      return ok.filter(Boolean).length === 1 && ok[body.correct] ? null : `solutions ${ok}`;
    });
    expect(bad).toEqual([]);
  });
  test('comparing expressions: the symbol follows from the two values; all three symbols occur', () => {
    const seen: Record<string, number> = { '<': 0, '=': 0, '>': 0 };
    const bad = collect(() => questions('nej', ['cmpExpr', 'fixed-1']), q => {
      if (q.body.kind !== 'mc' || q.visual?.type !== 'compare') return 'shape';
      const l = evalExpr(q.visual.left), r = evalExpr(q.visual.right);
      const sym = l < r ? '<' : l > r ? '>' : '=';
      seen[sym]++;
      if (q.body.options[q.body.correct] !== sym) return `symbol ${q.body.options[q.body.correct]}, wanted ${sym}`;
      if (q.body.options.join('') !== '<=>' || q.body.layout !== 'cmp') return 'options';
      if (l <= 0 || r <= 0) return 'value not positive';
      return null;
    });
    expect(bad).toEqual([]);
    expect(seen['<']).toBeGreaterThan(500); expect(seen['>']).toBeGreaterThan(500); expect(seen['=']).toBeGreaterThan(500);
  });
  /** "x + 2 300 > 5 000" → function x ↦ true/false, or undefined when x − a would not be a natural number. */
  const parseIneq = (text: string) => {
    const m = /^([a-z]) ([+−]) (\S+) ([<>]) (\S+)$/.exec(text.replace(/ /g, ''));
    if (!m) throw new Error(`cannot read ${text}`);
    const [, , o, a, rel, b] = m;
    return (x: number): boolean | undefined => {
      const left = o === '+' ? x + Number(a) : x - Number(a);
      if (left < 0) return undefined;
      return rel === '<' ? left < Number(b) : left > Number(b);
    };
  };
  test('pickIneq uses both < and >, and the plus and the minus form', () => {
    const seen = new Set<string>();
    for (const x of questions('nej', ['pickIneq'])) if (x.q.visual?.type === 'big') seen.add(x.q.visual.text.replace(/[^+−<>]/g, ''));
    expect([...seen].sort()).toEqual(['+<', '+>', '−<', '−>'].sort());
  });
  test('pickIneq: exactly one option satisfies the inequality, found by trying every option', () => {
    const bad = collect(() => questions('nej', ['pickIneq']), q => {
      if (q.body.kind !== 'mc' || q.visual?.type !== 'big') return 'shape';
      const holds = parseIneq(q.visual.text);
      const res = q.body.options.map(o => holds(toNum(o)));
      if (res.some(r => r === undefined)) return 'an option makes x − a negative';
      if (res.filter(Boolean).length !== 1 || !res[q.body.correct]) return `results ${res}`;
      if (q.body.options.length !== 4) return 'not four options';
      return null;
    });
    expect(bad).toEqual([]);
  });
  test('smallest / largest: the answer holds, its neighbour towards the other side does not, no natural number before it does', () => {
    const bad = collect(() => questions('nej', ['smallest', 'largest', 'fixed-2', 'fixed-3']), (q, name) => {
      if (q.body.kind !== 'blanks' || q.visual?.type !== 'big') return 'shape';
      const holds = parseIneq(q.visual.text), x = q.body.answers[0];
      const smallest = q.visual.text.includes('>');
      const wantSmallest = name === 'smallest' || name === 'fixed-2';
      if (smallest !== wantSmallest) return `${name} should be ${wantSmallest ? '>' : '<'}`;
      if (x < 1) return 'not a natural number';
      if (holds(x) !== true) return `${x} does not satisfy ${q.visual.text}`;
      if (holds(smallest ? x - 1 : x + 1) === true) return 'the neighbour satisfies it too';
      for (let d = 1; d <= 50; d++) { const y = smallest ? x - d : x + d; if (y >= 1 && holds(y) === true) return `${y} satisfies it too`; }
      // far away on the other side nothing flips back (monotone)
      if (smallest ? holds(x + 5000) !== true : holds(Math.max(1, x - 5000)) === false) return 'not monotone';
      if (!q.prompt.includes(smallest ? 'najmanji prirodni broj' : 'najveći prirodni broj')) return 'prompt says the wrong extreme';
      return null;
    });
    expect(bad).toEqual([]);
  });
  test('howMany counts the integers strictly between', () => {
    const bad = collect(() => questions('nej', ['howMany']), q => {
      if (q.body.kind !== 'blanks' || q.visual?.type !== 'big') return 'shape';
      const m = /^(\S+) < ([a-z]) < (\S+)$/.exec(q.visual.text.replace(/ /g, ''));
      if (!m) return 'cannot read';
      let n = 0;
      for (let x = Number(m[1]) + 1; x < Number(m[3]); x++) n++;
      return n === q.body.answers[0] && n >= 3 ? null : `counted ${n}, answer ${q.body.answers[0]}`;
    });
    expect(bad).toEqual([]);
  });
});

describe('diagnosis and lesson', () => {
  const written = (op: '+' | '-', a: number, b: number, skill = 'noCarry4'): Question =>
    asQ(op === '+' ? 'pzb' : 'poo', skill, { n: op === '+' ? a + b : a - b, prompt: 'p', body: { kind: 'blanks', parts: [null], answers: [op === '+' ? a + b : a - b] }, written: { op, a, b }, solution: { text: 't' } });
  test('a forgotten carry in addition', () => {
    expect(diagnose(written('+', 4835, 2678), blanks('7413'))).toMatchObject({ id: 'carry' });
    expect(diagnose(written('+', 4835, 2678), blanks('7503'))?.id).toBe('carry');
    expect(diagnose(written('+', 4835, 2678), blanks('7413'))?.text).toContain('stupac');
  });
  test('a forgotten borrow, a borrow over a zero, and digits subtracted the wrong way round', () => {
    expect(diagnose(written('-', 7513, 2678), blanks('4845'))?.id).toBe('borrow');
    expect(diagnose(written('-', 50000, 23476), blanks('26534'))?.id).toBe('zeroBorrow');
    expect(diagnose(written('-', 7513, 2678), blanks('5165'))?.id).toBe('subSwap');
    expect(diagnose(written('-', 7513, 2678), blanks('4835'))).toBeNull();
  });
  test('one wrong column is named', () => {
    expect(diagnose(written('+', 1111, 2222), blanks('3313'))?.id).toBe('columnSlip');
  });
  test('the mistake lesson shows the column walk-through and the finished column', () => {
    const q = written('+', 4835, 2678);
    const L = buildLesson(q, blanks('7413'), createRng(5));
    const hows = L.steps.filter(s => s.kind === 'how');
    expect(hows).toHaveLength(2);
    expect(hows[0].kind === 'how' && hows[0].text).toContain('prenosi 1');
    expect(hows[1].kind === 'how' && hows[1].visual).toEqual({ type: 'column', top: 4835, bottom: 2678, op: '+', result: 7513 });
    expect(L.tryIt.topic).toBe('pzb');
  });
  test('the wrong operation for the unknown, and the boundary taken as the answer', () => {
    const add = asQ('veza', 'addend', { n: 5544, prompt: 'p', body: { kind: 'blanks', parts: [null], answers: [5544] }, rel: { kind: 'add', a: 3456, b: 9000 }, solution: { text: 't' } });
    expect(diagnose(add, blanks('12456'))?.id).toBe('wrongOperation');
    const min = asQ('nej', 'smallest', { n: 2701, prompt: 'p', body: { kind: 'blanks', parts: [null], answers: [2701] }, rel: { kind: 'min', a: 2300, b: 2700 }, solution: { text: 't' } });
    expect(diagnose(min, blanks('2700'))?.id).toBe('boundary');
    expect(diagnose(min, blanks('2700'))?.text).toContain('2 701');
  });
  test('every wrong answer gets a lesson that does not throw, over many tasks', () => {
    let k = 0, named = 0, total = 0;
    for (const t of unit.topics) for (const x of questions(t.id)) {
      if (x.seed > 150) continue;
      const q = x.q, b = q.body;
      const r = b.kind === 'blanks' ? blanks(String(b.answers[0] + 10)) : b.kind === 'mc' ? { kind: 'mc' as const, choice: (b.correct + 1) % b.options.length } : null;
      if (!r) continue;
      const L = buildLesson(q, r, createRng(++k));
      total++;
      if (L.steps[0].kind === 'mistake' && L.steps[0].diagnosis) named++;
      expect(L.steps.at(-1)?.kind).toBe('reminder');
    }
    expect(total).toBeGreaterThan(3000);
    expect(named).toBeGreaterThan(300);
  });
});
