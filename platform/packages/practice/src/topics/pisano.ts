// Pisano zbrajanje i oduzimanje (MAT OŠ A.4.2): column addition and subtraction up to a million, and the
// link between the two. Every answer is computed from the operands (a + b, a − b), never typed in.
import { fmt } from '../numbers';
import { pick, rnd, shuffle, type Rng } from '../rng';
import { addValue, borrowCount, carryCount, checkText, columnMarks, columnWidth, digitAt, subValue, swappedDigits } from '../written';
import { fixedGens, gen, one, sol, type Made, type Topic } from './common';

/** Draws until `ok` accepts. A generator that can never succeed fails loudly instead of hanging. */
export function until<T>(make: () => T, ok: (t: T) => boolean): T {
  for (let i = 0; i < 20000; i++) { const t = make(); if (ok(t)) return t; }
  throw new Error('generator found no valid draw');
}

export const sign = (op: '+' | '-') => (op === '+' ? '+' : '−');
export const expr = (a: number, op: '+' | '-', b: number) => `${fmt(a)} ${sign(op)} ${fmt(b)}`;

/**
 * A written calculation done in columns, as in the exercise book (body kind 'column'). The grid draws the operands itself, so there is
 * no separate visual. The answer and the small marks above the columns are always computed here, from the operands.
 */
export function writtenQ(op: '+' | '-', a: number, b: number): Made {
  const v = op === '+' ? a + b : a - b;
  const width = columnWidth(a, b, v);
  if (width > 7 || v < 0 || v > 1000000) throw new Error(`written ${a} ${op} ${b} does not fit the grid`);
  return {
    n: v, prompt: op === '+' ? 'Zbroji pisano.' : 'Oduzmi pisano.',
    body: { kind: 'column', op, rows: [a, b], answer: v, carries: columnMarks(op, a, b, width) }, written: { op, a, b },
    solution: sol(`${expr(a, op, b)} = **${fmt(v)}**`, undefined, true, `Provjera: ${checkText(op, a, b)}.`),
  };
}

/** n-digit numbers a (n digits) and b (m digits, m ≤ n) where no column of a + b reaches 10. */
function noCarryPair(rng: Rng, n: number, m: number): [number, number] {
  let a = 0, b = 0;
  for (let p = n - 1; p >= 0; p--) {
    const lead = p === n - 1, hasB = p < m, bLead = p === m - 1;
    const x = rnd(rng, lead ? 1 : 0, hasB && bLead ? 8 : 9);
    const y = hasB ? rnd(rng, bLead ? 1 : 0, 9 - x) : 0;
    a = a * 10 + x; b = b * 10 + y;
  }
  return [a, b];
}

/** Minuend and subtrahend (a > b) where in no column the top digit is smaller than the bottom one. */
function noBorrowPair(rng: Rng, n: number, m: number): [number, number] {
  return until(() => {
    let a = 0, b = 0;
    for (let p = n - 1; p >= 0; p--) {
      const x = rnd(rng, p === n - 1 ? 2 : p === m - 1 ? 1 : 0, 9);
      const y = p < m ? rnd(rng, p === m - 1 ? 1 : 0, x) : 0;
      a = a * 10 + x; b = b * 10 + y;
    }
    return [a, b] as [number, number];
  }, ([a, b]) => a > b && String(b).length === m);
}

const lo = (d: number) => 10 ** (d - 1);
const hi = (d: number) => 10 ** d - 1;

const sumPair = (rng: Rng, n: number, m: number, carries: [number, number]): [number, number] =>
  until(() => [rnd(rng, lo(n), hi(n)), rnd(rng, lo(m), hi(m))] as [number, number],
    ([a, b]) => a + b <= 999999 && carryCount(a, b) >= carries[0] && carryCount(a, b) <= carries[1] && (a % 10 !== 0 || b % 10 !== 0));
const diffPair = (rng: Rng, n: number, m: number, borrows: [number, number]): [number, number] =>
  until(() => [rnd(rng, lo(n), hi(n)), rnd(rng, lo(m), hi(m))] as [number, number],
    ([a, b]) => a > b && borrowCount(a, b) >= borrows[0] && borrowCount(a, b) <= borrows[1] && (a % 10 !== 0 || b % 10 !== 0));

/** The right result and wrong ones a pupil could really get: a forgotten carry or borrow, digits subtracted the wrong way round, a slip of one place value. */
export function resultOptions(rng: Rng, op: '+' | '-', a: number, b: number, extra: number[] = []): { options: string[]; correct: number } {
  const v = op === '+' ? a + b : a - b;
  const L = Math.max(String(a).length, String(b).length);
  const lost = new Set<number>();
  for (let p = 0; p < L; p++) {
    const w = op === '+' ? addValue(a, b, [p]) : subValue(a, b, [p]);
    if (w !== v) lost.add(w);
  }
  const sw = op === '-' ? swappedDigits(a, b) : null;
  if (sw && sw.value !== v && sw.value > 0) lost.add(sw.value);
  const wrong = new Set<number>(extra.filter(w => w > 0 && w <= 999999 && w !== v));
  for (const w of shuffle(rng, [...lost])) if (wrong.size < 3) wrong.add(w);
  for (let i = 0; wrong.size < 3 && i < 200; i++) {
    const w = v + pick(rng, [-1, 1]) * pick(rng, [10, 100, 1000]) * (i > 100 ? 10 : 1);
    if (w > 0 && w <= 999999 && w !== v) wrong.add(w);
  }
  const all = shuffle(rng, [v, ...wrong]);
  return { options: all.map(fmt), correct: all.indexOf(v) };
}

function pickResult(rng: Rng, op: '+' | '-', a: number, b: number): Made {
  const v = op === '+' ? a + b : a - b;
  const { options, correct } = resultOptions(rng, op, a, b);
  return {
    n: v, prompt: op === '+' ? 'Koji je zbroj točan?' : 'Koja je razlika točna?',
    visual: { type: 'big', text: expr(a, op, b) },
    body: { kind: 'mc', options, correct }, written: { op, a, b },
    solution: sol(`${expr(a, op, b)} = **${fmt(v)}**`, undefined, true, `Provjera: ${checkText(op, a, b)}.`),
  };
}

export const pzb: Topic = {
  id: 'pzb', title: 'Pisano zbrajanje',
  gens: [
    gen('noCarry4', rng => { const [a, b] = noCarryPair(rng, 4, 4); return writtenQ('+', a, b); }),
    gen('carry4', rng => { const [a, b] = sumPair(rng, 4, 4, [1, 3]); return writtenQ('+', a, b); }),
    gen('noCarryBig', rng => { const n = rnd(rng, 5, 6); const [a, b] = noCarryPair(rng, n, rnd(rng, 4, n)); return writtenQ('+', a, b); }),
    gen('carryBig', rng => {
      const n = rnd(rng, 5, 6);
      const [a, b] = sumPair(rng, n, rnd(rng, 4, n), [2, 5]);
      return writtenQ('+', a, b);
    }),
    gen('chain', rng => {
      // 4 999 + 1 347: the carry runs through several nines.
      const k = rnd(rng, 2, 3), n = rnd(rng, 4, 6);
      const a = until(() => rnd(rng, lo(n - k), hi(n - k)) * 10 ** k + (10 ** k - 1), a0 => digitAt(a0, k) !== 9);
      const b = until(() => rnd(rng, 10 ** (k - 1), Math.min(10 ** (k + 1) - 1, 999999 - a)), b0 => b0 % 10 !== 0 && a + b0 <= 999999);
      return writtenQ('+', a, b);
    }),
    gen('pickSum', rng => { const [a, b] = sumPair(rng, rnd(rng, 4, 5), 4, [1, 4]); return pickResult(rng, '+', a, b); }),
  ],
  fixed: fixedGens([
    () => writtenQ('+', 99999, 1),
    () => writtenQ('+', 457289, 342711),
    () => writtenQ('+', 9876, 1234),
  ]),
};

export const poo: Topic = {
  id: 'poo', title: 'Pisano oduzimanje',
  gens: [
    gen('noBorrow4', rng => { const [a, b] = noBorrowPair(rng, 4, 4); return writtenQ('-', a, b); }),
    gen('borrow4', rng => { const [a, b] = diffPair(rng, 4, 4, [1, 3]); return writtenQ('-', a, b); }),
    gen('noBorrowBig', rng => { const n = rnd(rng, 5, 6); const [a, b] = noBorrowPair(rng, n, rnd(rng, 4, n)); return writtenQ('-', a, b); }),
    gen('borrowBig', rng => { const n = rnd(rng, 5, 6); const [a, b] = diffPair(rng, n, rnd(rng, 4, n), [2, 5]); return writtenQ('-', a, b); }),
    gen('zeros', rng => {
      // 50 000 − 23 476: borrowing has to pass over zeros.
      const [a, b] = until(() => {
        const k = rnd(rng, 3, 5);
        const a0 = rnd(rng, 1, 9) * 10 ** k + (rng() < 0.5 ? 0 : rnd(rng, 1, 9) * 10 ** rnd(rng, 0, 1));
        return [a0, rnd(rng, 10 ** (k - 1), a0 - 1)] as [number, number];
      }, ([a0, b0]) => a0 > b0 && borrowCount(a0, b0) >= 2 && b0 % 10 !== 0);
      return writtenQ('-', a, b);
    }),
    gen('pickDiff', rng => { const [a, b] = diffPair(rng, rnd(rng, 4, 5), 4, [1, 4]); return pickResult(rng, '-', a, b); }),
  ],
  fixed: fixedGens([
    () => writtenQ('-', 50000, 23476),
    () => writtenQ('-', 700000, 345678),
    () => writtenQ('-', 10000, 1),
  ]),
};

// ---------- Veza zbrajanja i oduzimanja ----------

/** Minuend and a smaller number whose difference is non-trivial; the minuend is often a round number. */
export function subPair(rng: Rng): [number, number] {
  return until(() => {
    const big = rng() < 0.6 ? rnd(rng, 2, 99) * 1000 : rnd(rng, 2000, 99999);
    return [big, rnd(rng, 500, big - 500)] as [number, number];
  }, ([a, b]) => a - b >= 500 && b % 10 !== 0 && (a - b) % 10 !== 0);
}

const blankQ = (parts: (string | null)[], x: number, prompt: string, rel: NonNullable<Made['rel']>, text: string, tip?: string): Made => ({
  n: x, prompt, body: { kind: 'blanks', parts, answers: [x] }, rel, solution: sol(text, undefined, true, tip),
});

const MISSING = 'Koji broj nedostaje?';

export const veza: Topic = {
  id: 'veza', title: 'Veza zbrajanja i oduzimanja',
  gens: [
    gen('addend', rng => {
      const [b, a] = subPair(rng), x = b - a;
      const left = rng() < 0.5;
      return blankQ(left ? [null, ` + ${fmt(a)} = ${fmt(b)}`] : [`${fmt(a)} + `, null, ` = ${fmt(b)}`], x, MISSING, { kind: 'add', a, b },
        `Nepoznati pribrojnik je zbroj − poznati pribrojnik: ${fmt(b)} − ${fmt(a)} = **${fmt(x)}**.\nProvjera: ${fmt(x)} + ${fmt(a)} = ${fmt(b)}.`);
    }),
    gen('minuend', rng => {
      const [bigger, a] = subPair(rng), b = bigger - a, x = a + b;
      return blankQ([null, ` − ${fmt(a)} = ${fmt(b)}`], x, MISSING, { kind: 'minuend', a, b },
        `Umanjenik je razlika + umanjitelj: ${fmt(b)} + ${fmt(a)} = **${fmt(x)}**.\nProvjera: ${fmt(x)} − ${fmt(a)} = ${fmt(b)}.`);
    }),
    gen('subtrahend', rng => {
      const [a, x] = subPair(rng), b = a - x;
      return blankQ([`${fmt(a)} − `, null, ` = ${fmt(b)}`], x, MISSING, { kind: 'subtrahend', a, b },
        `Umanjitelj je umanjenik − razlika: ${fmt(a)} − ${fmt(b)} = **${fmt(x)}**.\nProvjera: ${fmt(a)} − ${fmt(x)} = ${fmt(b)}.`);
    }),
    gen('checkSub', rng => {
      const [a, b] = subPair(rng), c = a - b;
      const good = rng() < 0.5 ? expr(c, '+', b) : expr(b, '+', c);
      const wrong = [expr(a, '+', b), expr(a, '+', c), expr(c, '-', b)];
      const options = shuffle(rng, [good, ...wrong]);
      return {
        prompt: 'Oduzimanje provjeravamo zbrajanjem. Koji račun provjerava ovo oduzimanje?',
        visual: { type: 'big', text: `${expr(a, '-', b)} = ${fmt(c)}` },
        body: { kind: 'mc', options, correct: options.indexOf(good), layout: 'wide' },
        solution: sol(`Razlika i umanjitelj zbrojeni daju umanjenik: ${good} = **${fmt(a)}**.`, undefined, true, 'Provjera oduzimanja: razlika + umanjitelj = umanjenik.'),
      };
    }),
    gen('checkAdd', rng => {
      const [c, a] = subPair(rng), b = c - a;
      const used = rng() < 0.5 ? a : b, other = used === a ? b : a;
      const good = expr(c, '-', used);
      const wrong = [expr(c, '+', a), expr(a, '-', b), expr(a, '+', c)];
      const options = shuffle(rng, [good, ...wrong]);
      return {
        prompt: 'Zbrajanje provjeravamo oduzimanjem. Koji račun provjerava ovo zbrajanje?',
        visual: { type: 'big', text: `${expr(a, '+', b)} = ${fmt(c)}` },
        body: { kind: 'mc', options, correct: options.indexOf(good), layout: 'wide' },
        solution: sol(`Od zbroja oduzmemo jedan pribrojnik i moramo dobiti drugi: ${good} = **${fmt(other)}**.`, undefined, true, 'Provjera zbrajanja: zbroj − pribrojnik = drugi pribrojnik.'),
      };
    }),
    gen('verdict', rng => {
      const [a, b] = subPair(rng), c = a - b;
      const right = rng() < 0.34;
      const shown = right ? c : until(() => c + pick(rng, [-1, 1]) * pick(rng, [10, 100, 1000]), w => w > 0 && w !== c);
      const total = shown + b;
      const options = ['Račun je točan.', 'Račun nije točan: razlika mora biti veća.', 'Račun nije točan: razlika mora biti manja.'];
      const correct = total === a ? 0 : total < a ? 1 : 2;
      const why = total === a
        ? `${fmt(shown)} + ${fmt(b)} = ${fmt(total)}, a to je umanjenik. Račun je **točan**.`
        : `${fmt(shown)} + ${fmt(b)} = ${fmt(total)}, a umanjenik je ${fmt(a)}. Račun **nije točan**: razlika mora biti ${total < a ? 'veća' : 'manja'}. Točno je ${expr(a, '-', b)} = **${fmt(c)}**.`;
      return {
        prompt: 'Je li oduzimanje točno? Provjeri ga zbrajanjem.',
        visual: { type: 'big', text: `${expr(a, '-', b)} = ${fmt(shown)}` },
        body: { kind: 'mc', options, correct, layout: 'wide' },
        solution: sol(why, undefined, true, 'Ako razlika + umanjitelj nije umanjenik, negdje je pogreška.'),
      };
    }),
  ],
  fixed: fixedGens([
    () => blankQ([null, ' + 3 456 = 9 000'], 9000 - 3456, MISSING, { kind: 'add', a: 3456, b: 9000 },
      `Nepoznati pribrojnik je zbroj − poznati pribrojnik: ${fmt(9000)} − ${fmt(3456)} = **${fmt(9000 - 3456)}**.\nProvjera: ${fmt(9000 - 3456)} + ${fmt(3456)} = ${fmt(9000)}.`),
    () => blankQ([null, ` − ${fmt(2718)} = ${fmt(6282)}`], 2718 + 6282, MISSING, { kind: 'minuend', a: 2718, b: 6282 },
      `Umanjenik je razlika + umanjitelj: ${fmt(6282)} + ${fmt(2718)} = **${fmt(2718 + 6282)}**.\nProvjera: ${fmt(2718 + 6282)} − ${fmt(2718)} = ${fmt(6282)}.`),
    () => blankQ([`${fmt(12000)} − `, null, ` = ${fmt(4350)}`], 12000 - 4350, MISSING, { kind: 'subtrahend', a: 12000, b: 4350 },
      `Umanjitelj je umanjenik − razlika: ${fmt(12000)} − ${fmt(4350)} = **${fmt(12000 - 4350)}**.\nProvjera: ${fmt(12000)} − ${fmt(12000 - 4350)} = ${fmt(4350)}.`),
  ]),
};
