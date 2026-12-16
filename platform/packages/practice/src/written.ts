// Written (column) addition and subtraction: the columns of a calculation, a walk-through in words,
// and the wrong answers a forgotten carry or borrow would give. Pure functions; the generators,
// the diagnosis and the lesson all use the same numbers, so they cannot disagree.
import { fmt } from './numbers';

/** "stupac jedinica", "stupac desetica", ... (genitive plural, index = power of ten). */
export const COLN = ['jedinica', 'desetica', 'stotica', 'tisućica', 'desettisućica', 'stotisućica', 'milijuna'] as const;

export const digitAt = (n: number, p: number): number => Math.floor(n / 10 ** p) % 10;
const len = (n: number) => String(n).length;

/** One column of a sum. `x`/`y` are the digits present (null = this number has no digit here). */
export interface AddCol { p: number; x: number | null; y: number | null; cin: number; sum: number; r: number; cout: number }
/** One column of a difference a − b (a ≥ b). `t` is the top digit, `s` the bottom one (null = none). */
export interface SubCol { p: number; t: number; s: number | null; bin: number; eff: number; r: number; bout: number }

/** `lost`: columns whose outgoing carry is forgotten (a pupil's slip). */
export function addCols(a: number, b: number, lost: number[] = []): AddCol[] {
  const out: AddCol[] = [];
  let cin = 0;
  for (let p = 0; p < Math.max(len(a), len(b)); p++) {
    const x = p < len(a) ? digitAt(a, p) : null, y = p < len(b) ? digitAt(b, p) : null;
    const sum = (x ?? 0) + (y ?? 0) + cin;
    const cout = sum >= 10 ? 1 : 0;
    out.push({ p, x, y, cin, sum, r: sum % 10, cout });
    cin = lost.includes(p) ? 0 : cout;
  }
  return out;
}

export function subCols(a: number, b: number, lost: number[] = []): SubCol[] {
  const out: SubCol[] = [];
  let bin = 0;
  for (let p = 0; p < len(a); p++) {
    const t = digitAt(a, p), s = p < len(b) ? digitAt(b, p) : null;
    const eff = t - bin;
    const bout = eff < (s ?? 0) ? 1 : 0;
    out.push({ p, t, s, bin, eff, r: eff + 10 * bout - (s ?? 0), bout });
    bin = lost.includes(p) ? 0 : bout;
  }
  return out;
}

/** Number written by the result digits of the columns (+ a carry that is left over at the top). */
function fromCols(rs: number[], top: number): number {
  let v = 0;
  rs.forEach((r, p) => { v += r * 10 ** p; });
  return v + top * 10 ** rs.length;
}
export const addValue = (a: number, b: number, lost: number[] = []): number => {
  const c = addCols(a, b, lost);
  return fromCols(c.map(x => x.r), lost.includes(c.length - 1) ? 0 : c[c.length - 1].cout);
};
export const subValue = (a: number, b: number, lost: number[] = []): number => fromCols(subCols(a, b, lost).map(x => x.r), 0);

export const carryCount = (a: number, b: number): number => addCols(a, b).filter(c => c.cout).length;
export const borrowCount = (a: number, b: number): number => subCols(a, b).filter(c => c.bout).length;

/** All non-empty sets of columns, smallest sets first. */
function masks(n: number): number[][] {
  const all: number[][] = [];
  for (let m = 1; m < 1 << n; m++) all.push([...Array(n).keys()].filter(i => m & (1 << i)));
  return all.sort((u, v) => u.length - v.length);
}

/** A forgotten carry (or borrow) that explains `k`: the first column where one was lost, or null. */
export function lostCarry(op: '+' | '-', a: number, b: number, k: number): { column: number; sum: number; many: boolean } | null {
  const n = op === '+' ? a + b : a - b;
  const L = len(a) > len(b) ? len(a) : len(b);
  for (const m of masks(L)) {
    const v = op === '+' ? addValue(a, b, m) : subValue(a, b, m);
    if (v !== k || v === n) continue;
    const cols = op === '+' ? addCols(a, b, m) : subCols(a, b, m);
    const real = m.filter(p => (op === '+' ? (cols as AddCol[])[p].cout : (cols as SubCol[])[p].bout));
    if (!real.length) continue;
    const p = real[0], c = cols[p] as AddCol & SubCol;
    return { column: p, sum: op === '+' ? c.sum : c.t, many: real.length > 1 };
  }
  return null;
}

/** Column-wise "bigger minus smaller digit", never borrowing; null when that equals the right answer. */
export function swappedDigits(a: number, b: number): { value: number; column: number } | null {
  let v = 0, first = -1;
  for (let p = 0; p < len(a); p++) {
    const t = digitAt(a, p), s = p < len(b) ? digitAt(b, p) : 0;
    if (t < s && first < 0) first = p;
    v += Math.abs(t - s) * 10 ** p;
  }
  return first < 0 ? null : { value: v, column: first };
}

/** The calculation in words, one line per column (shown in the mistake lesson). */
export function walk(op: '+' | '-', a: number, b: number): string[] {
  const lines: string[] = [];
  if (op === '+') {
    const cols = addCols(a, b);
    for (const c of cols) {
      const terms = [c.x, c.y].filter((v): v is number => v !== null).map(String);
      if (c.cin) terms.push('1');
      const head = `Stupac ${COLN[c.p]}: `;
      if (terms.length === 1) lines.push(`${head}ostaje ${c.r}. Piši ${c.r}.`);
      else lines.push(`${head}${terms.join(' + ')} = ${c.sum}. Piši ${c.r}${c.cout ? ', **prenosi 1**' : ''}.`);
    }
    if (cols[cols.length - 1].cout) lines.push('Na kraju je ostala prenesena 1. Piši je ispred ostalih znamenaka.');
    return lines;
  }
  for (const c of subCols(a, b)) {
    const head = `Stupac ${COLN[c.p]}: `;
    const s = c.s;
    if (c.bout === 0) {
      if (s === null) lines.push(c.bin ? `${head}${c.t} − 1 = ${c.eff}. Piši ${c.r}.` : `${head}dolje nema znamenke. Piši ${c.r}.`);
      else lines.push(`${head}${c.bin ? `${c.t} − 1 = ${c.eff}, pa ` : ''}${c.eff} − ${s} = ${c.r}.`);
    } else if (c.t === 0 && c.bin) {
      lines.push(`${head}gore je 0, a prethodni stupac je posudio 1. **Posudi** 1 iz sljedećeg stupca: 10 − 1 = 9${s === null ? `. Piši ${c.r}.` : `, pa 9 − ${s} = ${c.r}.`}`);
    } else {
      lines.push(`${head}${c.bin ? `${c.t} − 1 = ${c.eff}, a to je` : `${c.t} je`} manje od ${s}. **Posudi** 1 iz sljedećeg stupca: ${c.eff + 10} − ${s} = ${c.r}.`);
    }
  }
  return lines;
}

/** Check by the opposite operation, as text: "7 513 − 2 678 = 4 835". */
export function checkText(op: '+' | '-', a: number, b: number): string {
  return op === '+' ? `${fmt(a + b)} − ${fmt(b)} = ${fmt(a)}` : `${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}`;
}

/**
 * The small marks above the columns of a ± b, right to left, null = none (see ColumnBody in question.ts).
 * '+': 1 above the column that receives a carry. '-': the reduced top digit above every column whose top digit was lent from.
 * `width` columns, so a carry into a new place (99 999 + 1) gets its mark above the new leading digit.
 */
export function columnMarks(op: '+' | '-', a: number, b: number, width: number): (number | null)[] {
  const marks: (number | null)[] = Array(width).fill(null);
  if (op === '+') {
    for (const c of addCols(a, b)) if (c.cout && c.p + 1 < width) marks[c.p + 1] = 1;
  } else {
    for (const c of subCols(a, b)) if (c.bin && c.p < width) marks[c.p] = (c.t - 1 + 10) % 10;
  }
  return marks;
}

/** Number of columns of the grid for a ± b: widest of the operands and the answer. */
export function columnWidth(a: number, b: number, answer: number): number {
  return Math.max(len(a), len(b), len(answer));
}
