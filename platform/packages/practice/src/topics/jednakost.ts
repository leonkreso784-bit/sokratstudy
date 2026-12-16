// Jednakost i nejednakost (MAT OŠ B.4.1): an unknown in an equation (a letter stands for a number),
// comparing expressions with <, > and =, and the smallest / largest natural number that makes an
// inequality true. The answers come from the numbers in the task, and every inequality is checked
// with its own `holds` function, so "exactly one option is right" is a computed fact.
import { fmt } from '../numbers';
import { pick, rnd, shuffle, type Rng } from '../rng';
import type { Rel } from '../question';
import { fixedGens, gen, one, sol, type Made, type Topic } from './common';
import { expr, resultOptions, subPair, until } from './pisano';

const LETTERS = ['x', 'y', 'n', 'm', 'a', 'b', 'c'];
const letter = (rng: Rng) => pick(rng, LETTERS);

// ---------- jednakosti s nepoznatim brojem ----------

type EqForm = 'add' | 'plusFirst' | 'minuend' | 'subtrahend';

/** One equation with a letter and its unknown. `b` is the right-hand side (a value), `rhs` how it is written. */
function equationQ(form: EqForm, L: string, a: number, b: number, rhs?: string, swap = false): Made {
  const x = form === 'minuend' ? a + b : form === 'subtrahend' ? a - b : b - a;
  const left = form === 'add' ? `${L} + ${fmt(a)}` : form === 'plusFirst' ? `${fmt(a)} + ${L}` : form === 'minuend' ? `${L} − ${fmt(a)}` : `${fmt(a)} − ${L}`;
  const right = rhs ?? fmt(b);
  const text = swap ? `${right} = ${left}` : `${left} = ${right}`;
  const kind: Rel['kind'] = form === 'minuend' ? 'minuend' : form === 'subtrahend' ? 'subtrahend' : 'add';
  const how = form === 'minuend'
    ? `Nepoznati umanjenik: ${fmt(b)} + ${fmt(a)} = **${fmt(x)}**.`
    : form === 'subtrahend'
      ? `Nepoznati umanjitelj: ${fmt(a)} − ${fmt(b)} = **${fmt(x)}**.`
      : `Nepoznati pribrojnik: ${fmt(b)} − ${fmt(a)} = **${fmt(x)}**.`;
  const check = form === 'minuend' ? `${fmt(x)} − ${fmt(a)}` : form === 'subtrahend' ? `${fmt(a)} − ${fmt(x)}` : form === 'add' ? `${fmt(x)} + ${fmt(a)}` : `${fmt(a)} + ${fmt(x)}`;
  return {
    n: x, prompt: `Slovo **${L}** znači neki broj. Koliki je ${L}?`,
    visual: { type: 'big', text }, body: { kind: 'blanks', parts: [`${L} = `, null], answers: [x] }, rel: { kind, a, b },
    solution: sol(`${rhs ? `Desna strana: ${rhs} = ${fmt(b)}.\n` : ''}${how}\nProvjera: ${check} = ${fmt(b)}.`, undefined, true,
      'Slovo je samo mjesto za broj. Kad ga zamijeniš brojem, jednakost mora biti točna.'),
  };
}

/** The right side as a calculation with the given value: "3 000 + 1 250" or "5 000 − 2 750". */
function rhsOf(rng: Rng, v: number): string {
  if (rng() < 0.5) { const c = rnd(rng, 200, v - 200); return expr(c, '+', v - c); }
  const d = rnd(rng, 200, 9000);
  return expr(v + d, '-', d);
}

function pickRoot(rng: Rng): Made {
  const L = letter(rng);
  const form = pick(rng, ['add', 'minuend', 'subtrahend'] as const);
  let a: number, b: number, x: number, r: { options: string[]; correct: number };
  if (form === 'add') { [b, a] = subPair(rng); x = b - a; r = resultOptions(rng, '-', b, a, [a + b]); }
  else if (form === 'minuend') { const [big, s] = subPair(rng); a = s; b = big - s; x = a + b; r = resultOptions(rng, '+', a, b, [Math.abs(a - b)]); }
  else { [a, x] = subPair(rng); b = a - x; r = resultOptions(rng, '-', a, b, [a + b]); }
  const q = equationQ(form, L, a, b);
  return {
    n: x, prompt: 'Koji je od ovih brojeva rješenje jednakosti? Zamijeni slovo brojem i provjeri.',
    visual: q.visual, body: { kind: 'mc', options: r.options, correct: r.correct }, rel: q.rel, solution: q.solution,
  };
}

export const jed: Topic = {
  id: 'jed', title: 'Nepoznati broj u jednakosti',
  gens: [
    gen('xPlus', rng => { const [b, a] = subPair(rng); return equationQ('add', letter(rng), a, b); }),
    gen('plusX', rng => { const [b, a] = subPair(rng); return equationQ('plusFirst', letter(rng), a, b); }),
    gen('xMinus', rng => { const [big, a] = subPair(rng); return equationQ('minuend', letter(rng), a, big - a); }),
    gen('minusX', rng => { const [a, x] = subPair(rng); return equationQ('subtrahend', letter(rng), a, a - x); }),
    gen('bothSides', rng => {
      // x + 1 250 = 3 000 + 1 000: the right side is a calculation, so work it out first.
      const [b, a] = until(() => subPair(rng), ([b0]) => b0 >= 2000);
      const form = pick(rng, ['add', 'minuend'] as const);
      if (form === 'add') return equationQ('add', letter(rng), a, b, rhsOf(rng, b), rng() < 0.3);
      const v = until(() => rnd(rng, 1000, 60000), w => w % 10 !== 0 && w > 0);
      return equationQ('minuend', letter(rng), a, v, rhsOf(rng, v), rng() < 0.3);
    }),
    gen('pickRoot', pickRoot),
  ],
  fixed: fixedGens([
    () => equationQ('add', 'x', 1250, 4000),
    () => equationQ('subtrahend', 'n', 7600, 2950),
    () => equationQ('minuend', 'y', 3500, 6500),
  ]),
};

// ---------- nejednakosti ----------

type IKind = 'plusLess' | 'plusMore' | 'minusMore' | 'minusLess';
interface Ineq { plus: boolean; dir: '<' | '>'; a: number; b: number; g: number; lo: number; left: (x: number) => number; holds: (x: number) => boolean; text: (L: string) => string }

/** x ± a  <  or  >  b. `g` is the boundary: x < g or x > g. Domain: x ≥ lo (so x − a is still a natural number). */
function ineq(kind: IKind, a: number, b: number): Ineq {
  const plus = kind.startsWith('plus'), dir = kind.endsWith('Less') ? '<' : '>';
  const left = (x: number) => (plus ? x + a : x - a);
  return {
    plus, dir, a, b, g: plus ? b - a : a + b, lo: plus ? 1 : a, left,
    holds: x => (dir === '<' ? left(x) < b : left(x) > b),
    text: L => `${L} ${plus ? '+' : '−'} ${fmt(a)} ${dir} ${fmt(b)}`,
  };
}

function ineqParams(rng: Rng, kind: IKind): [number, number] {
  if (kind.startsWith('plus')) {
    const b = rng() < 0.6 ? rnd(rng, 2, 99) * 1000 : rnd(rng, 2000, 99999);
    return [until(() => rnd(rng, 300, b - 300), a => a % 10 !== 0 || rng() < 0.3), b];
  }
  return [rnd(rng, 500, 60000), rnd(rng, 300, 40000)];
}

const IKINDS: IKind[] = ['plusLess', 'plusMore', 'minusMore', 'minusLess'];
const boundaryCalc = (q: Ineq) => (q.plus ? expr(q.b, '-', q.a) : expr(q.a, '+', q.b));
const moreLess = (q: Ineq) => (q.dir === '<' ? 'manji' : 'veći');

/** "Za koji broj vrijedi nejednakost?": four numbers, exactly one makes it true (checked with `holds`). */
function pickIneq(rng: Rng, q: Ineq, L: string): Made {
  const { holds, g, lo } = q;
  const opts = until(() => {
    const ok = q.dir === '<' ? rnd(rng, Math.max(lo, g - 4000), g - 1) : rnd(rng, g + 1, g + 4000);
    const wrongs = new Set<number>([g]);
    for (let i = 0; i < 40 && wrongs.size < 3; i++) wrongs.add(q.dir === '<' ? g + rnd(rng, 1, 4000) : g - rnd(rng, 1, Math.min(4000, g - lo)));
    return { ok, all: shuffle(rng, [ok, ...wrongs]) };
  }, ({ ok, all }) => new Set(all).size === all.length && all.length === 4 && all.every(v => v >= lo && v >= 1 && v <= 999999) && all.filter(holds).length === 1 && holds(ok));
  const rel: Rel = { kind: q.dir === '<' ? 'max' : 'min', a: q.a, b: q.g };
  return {
    n: opts.ok, prompt: 'Za koji od ovih brojeva vrijedi nejednakost? Zamijeni slovo brojem.',
    visual: { type: 'big', text: q.text(L) },
    body: { kind: 'mc', options: opts.all.map(fmt), correct: opts.all.indexOf(opts.ok) }, rel,
    solution: sol(`Granica je ${boundaryCalc(q)} = ${fmt(g)}: ${L} mora biti ${moreLess(q)} od ${fmt(g)}.\nOd ponuđenih brojeva to vrijedi samo za **${fmt(opts.ok)}**. Broj ${fmt(g)} nije rješenje.`,
      undefined, true, 'Znak < ili > ne uključuje granicu.'),
  };
}

/** Smallest (dir ">") or largest (dir "<") natural number that makes the inequality true. */
function extremeQ(q: Ineq, L: string): Made {
  const min = q.dir === '>';
  const x = min ? q.g + 1 : q.g - 1;
  return {
    n: x, prompt: `Koji je **${min ? 'najmanji' : 'najveći'} prirodni broj** ${L} za koji vrijedi ova nejednakost?`,
    visual: { type: 'big', text: q.text(L) }, body: { kind: 'blanks', parts: [`${L} = `, null], answers: [x] },
    rel: { kind: min ? 'min' : 'max', a: q.a, b: q.g },
    solution: sol(`Granica je ${boundaryCalc(q)} = ${fmt(q.g)}: ${L} mora biti ${moreLess(q)} od ${fmt(q.g)}.\n${min ? 'Najmanji' : 'Najveći'} prirodni broj ${moreLess(q)} od ${fmt(q.g)} je **${fmt(x)}**.`,
      undefined, true, `Sam broj ${fmt(q.g)} nije rješenje: ${q.plus ? expr(q.g, '+', q.a) : expr(q.g, '-', q.a)} = ${fmt(q.left(q.g))}, a to nije ${min ? 'veće' : 'manje'} od ${fmt(q.b)}.`),
  };
}

/** An expression (a sum or a difference) worth exactly v. */
function exprOf(rng: Rng, v: number): string {
  if (v >= 2000 && rng() < 0.5) { const c = rnd(rng, 300, v - 300); return expr(c, '+', v - c); }
  const d = rnd(rng, 100, 9000);
  return expr(v + d, '-', d);
}

function cmpExprQ(left: { text: string; v: number }, right: { text: string; v: number }): Made {
  const r = left.v < right.v ? '<' : left.v > right.v ? '>' : '=';
  const options = ['<', '=', '>'];
  const plain = (t: string) => /^[\d ]+$/.test(t);
  const shown = [left, right].filter(e => !plain(e.text));
  const calc = shown.map(e => `${e.text} = ${fmt(e.v)}`).join('\n');
  return {
    prompt: 'Usporedi izraze.', visual: { type: 'compare', left: left.text, right: right.text },
    body: { kind: 'mc', options, correct: options.indexOf(r), layout: 'cmp' },
    solution: sol(`Prvo izračunaj ${shown.length === 2 ? 'oba izraza' : 'izraz'}:\n${calc}\n${fmt(left.v)} ${r} ${fmt(right.v)}, zato je ${left.text} **${r}** ${right.text}.`, undefined, true,
      'Prvo izračunaj svaki izraz, pa tek onda usporedi.'),
  };
}

export const nej: Topic = {
  id: 'nej', title: 'Nejednakosti',
  gens: [
    gen('cmpExpr', rng => {
      const mode = rng();
      const v = rnd(rng, 3000, 80000);
      const near = pick(rng, [1, 10, 100, 1000, rnd(rng, 2, 99)]);
      const w = mode < 0.3 ? v : mode < 0.8 ? v + pick(rng, [-1, 1]) * near : rnd(rng, 3000, 80000);
      const lt = exprOf(rng, v);
      const rt = rng() < 0.2 ? fmt(w) : exprOf(rng, w);
      return lt === rt ? cmpExprQ({ text: lt, v }, { text: fmt(w), v: w }) : cmpExprQ({ text: lt, v }, { text: rt, v: w });
    }),
    gen('pickIneq', rng => { const k = pick(rng, IKINDS); return pickIneq(rng, ineq(k, ...ineqParams(rng, k)), letter(rng)); }),
    gen('smallest', rng => { const k = pick(rng, ['plusMore', 'minusMore'] as const); return extremeQ(ineq(k, ...ineqParams(rng, k)), letter(rng)); }),
    gen('largest', rng => { const k = pick(rng, ['plusLess', 'minusLess'] as const); return extremeQ(ineq(k, ...ineqParams(rng, k)), letter(rng)); }),
    gen('howMany', rng => {
      // 1 997 < x < 2 003: the numbers cross a thousand, and the ends do not count.
      const L = letter(rng), m = rnd(rng, 3, 9);
      const a = rnd(rng, 2, 99) * 1000 - rnd(rng, 1, m), b = a + m + 1;
      const list = Array.from({ length: m }, (_, i) => fmt(a + 1 + i)).join(', ');
      return {
        n: m, prompt: `Koliko ima prirodnih brojeva ${L} za koje vrijedi ova nejednakost?`,
        visual: { type: 'big', text: `${fmt(a)} < ${L} < ${fmt(b)}` }, body: one(m),
        solution: sol(`To su brojevi ${list}.\nUkupno ih je **${m}**.`, undefined, true, `Ni ${fmt(a)} ni ${fmt(b)} nisu među njima: znak < ne uključuje granicu.`),
      };
    }),
  ],
  fixed: fixedGens([
    () => cmpExprQ({ text: expr(3999, '+', 1), v: 4000 }, { text: expr(4001, '-', 2), v: 3999 }),
    () => extremeQ(ineq('plusMore', 4500, 10000), 'x'),
    () => extremeQ(ineq('plusLess', 3800, 9000), 'x'),
  ]),
};
