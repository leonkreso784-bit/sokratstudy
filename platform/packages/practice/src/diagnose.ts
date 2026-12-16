// What exactly went wrong: names the misconception behind a wrong answer, so the lesson can start from it.
// Texts describe the answer, never the kid (gender-neutral, DECISIONS D10).
import type { Question, Response } from './question';
import { calcText, calcValue } from './topics/zadatci';
import type { Calc } from './question';
import { digitsOf, fmt, parseNum, PLACE_NAMES, PLACE_VAL, PLACES, wordTokens, words } from './numbers';

export type MisconceptionId =
  | 'swap' | 'zeroMissing' | 'zeroShift' | 'digitNotValue' | 'valueOffTen' | 'tisuca'
  | 'cmpFromEnd' | 'cmpLength' | 'offByStep' | 'wrongDirection' | 'wrongOperation' | 'carry' | 'columnSlip';

export interface Diagnosis { id: MisconceptionId; title: string; text: string; marks: number[] }

const MAX = 999999;
const nDigits = (n: number) => String(n).length;
const znamenaka = (k: number) => (k >= 2 && k <= 4 ? `${k}\u00a0znamenke` : `${k}\u00a0znamenaka`);
const differing = (a: number, b: number) => {
  if (a > MAX || b > MAX) return [];
  const x = digitsOf(a), y = digitsOf(b);
  return x.map((_, i) => i).filter(i => x[i] !== y[i]);
};

/** Neighbouring-digit swaps of n, as [result, index of the left digit]. */
function swaps(n: number): [number, number][] {
  const d = digitsOf(n), out: [number, number][] = [];
  for (let i = 0; i < 5; i++) if (d[i] !== d[i + 1]) {
    const e = d.slice(); [e[i], e[i + 1]] = [e[i + 1], e[i]];
    out.push([Number(e.join('')), i]);
  }
  return out;
}
/** One non-zero digit moved one place into a neighbouring zero, as [result, from, to]. */
function shifts(n: number): [number, number, number][] {
  const d = digitsOf(n), out: [number, number, number][] = [];
  for (let i = 0; i < 6; i++) if (d[i]) for (const j of [i - 1, i + 1]) if (j >= 0 && j < 6 && !d[j]) {
    const e = d.slice(); e[j] = e[i]; e[i] = 0;
    out.push([Number(e.join('')), i, j]);
  }
  return out;
}
/** k's digits are n's digits with some inner zeros left out (402007 → 427, 4207). */
function zerosDropped(n: number, k: number): boolean {
  const a = String(n), b = String(k);
  if (b.length >= a.length || a[a.length - 1] !== b[b.length - 1]) return false;
  let j = 0;
  for (let i = 0; i < a.length; i++) {
    if (j < b.length && a[i] === b[j]) j++;
    else if (a[i] !== '0') return false;
  }
  return j === b.length;
}

/** The number the task wants, when there is one. */
export function rightNumber(q: Question): number | null {
  const b = q.body;
  if (b.kind === 'blanks' && b.answers.length === 1) return b.answers[0];
  if (b.kind === 'pv') return b.answer;
  if (b.kind === 'mc' && b.layout !== 'cmp') return parseNum(b.options[b.correct]) ?? q.n ?? null;
  return null;
}

/** The number the kid gave, when it can be read as one. */
export function kidNumber(q: Question, r: Response): number | null {
  const b = q.body;
  if (b.kind === 'blanks' && r.kind === 'blanks' && b.answers.length === 1) return parseNum(r.values[0] ?? '');
  if (b.kind === 'pv' && r.kind === 'pv') {
    if (!r.cells.some(c => c !== '')) return null;
    return parseNum(r.cells.map(c => (c === '' ? '0' : c)).join(''));
  }
  if (b.kind === 'mc' && r.kind === 'mc' && b.layout !== 'cmp' && r.choice !== null) {
    const opt = b.options[r.choice];
    const v = parseNum(opt);
    if (v !== null) return v;
    if (q.n === undefined) return null;
    if (opt === words(q.n)) return q.n;
    for (const [m] of [...swaps(q.n), ...shifts(q.n).map(([m]) => [m] as [number])]) if (m > 0 && words(m) === opt) return m;
  }
  return null;
}

function numberMistake(q: Question, n: number, k: number): Diagnosis | null {
  if (k === n) return null;
  const marks = differing(n, k);
  if (q.skill === 'mv:digitValue') {
    const i = PLACE_VAL.findIndex(v => n % v === 0 && n / v < 10);
    const dg = n / PLACE_VAL[i];
    if (k === dg) return {
      id: 'digitNotValue', title: 'Napisana je znamenka, a ne njezina vrijednost.', marks: [],
      text: `Znamenka ${dg} je na mjestu **${PLACE_NAMES[i]}**, pa ne vrijedi samo ${dg}, nego **${fmt(n)}**.`,
    };
    const j = PLACE_VAL.findIndex(v => k % v === 0 && k / v === dg);
    if (j >= 0) return {
      id: 'valueOffTen', title: 'Znamenka je na drugom mjestu.', marks: [],
      text: `U broju ${fmt(q.n ?? n)} znamenka ${dg} stoji na mjestu **${PLACE_NAMES[i]}**, pa vrijedi **${fmt(n)}**. Na mjestu ${PLACE_NAMES[j]} vrijedila bi ${fmt(k)}.`,
    };
  }
  const placePatterns = q.skill !== 'mv:conversions';
  // A shorter number with only zeros missing reads best as a missing zero, even when it is also a swap.
  if (placePatterns && zerosDropped(n, k)) return {
    id: 'zeroMissing', title: 'Nedostaje nula koja čuva mjesto.', marks,
    text: `Broj ${fmt(n)} ima ${znamenaka(nDigits(n))}. Gdje neke jedinice nema, piše se **0**. Bez nule se znamenke pomaknu i ispadne ${fmt(k)}, sasvim drugi broj.`,
  };
  if (placePatterns) for (const [m, i] of swaps(n)) if (m === k) {
    const kd = digitsOf(k);
    return {
      id: 'swap', title: 'Dvije znamenke su zamijenile mjesta.', marks: [i, i + 1],
      text: `U tvom broju ${kd[i]} stoji na mjestu **${PLACES[i]}**, a ${kd[i + 1]} na mjestu **${PLACES[i + 1]}**. Točno je obrnuto: ${kd[i + 1]} ide u ${PLACES[i]}, a ${kd[i]} u ${PLACES[i + 1]}.`,
    };
  }
  if (placePatterns) for (const [m, i, j] of shifts(n)) if (m === k) {
    const d = digitsOf(n)[i];
    return {
      id: 'zeroShift', title: 'Znamenka je na krivom mjestu.', marks: [i, j],
      text: `Znamenka ${d} treba biti na mjestu **${PLACES[i]}**, a u tvom broju je na mjestu **${PLACES[j]}**. Na ${PLACES[j]} ide 0.`,
    };
  }
  if (q.topic === 'niz') {
    const b = q.body;
    const step = q.visual?.type === 'numberLine' ? q.visual.step
      : q.skill === 'niz:neighbours' ? 1
      : b.kind === 'blanks' && b.answers.length > 1 ? Math.abs(b.answers[1] - b.answers[0]) : 0;
    if (step && Math.abs(k - n) === step) return {
      id: 'offByStep', title: `Jedan korak ${k > n ? 'previše' : 'premalo'}.`, marks,
      text: `Tvoj broj ${fmt(k)} je za ${fmt(step)} ${k > n ? 'veći' : 'manji'} od točnog. Jedan korak je **${fmt(step)}**. Broji korake polako, jedan po jedan, od početnog broja.`,
    };
  }
  const ratio = k > n ? k / n : n / k;
  if (n > 0 && k > 0 && [10, 100, 1000, 10000, 100000].includes(ratio)) return {
    id: 'valueOffTen', title: `Broj je ${fmt(ratio)} puta ${k > n ? 'veći' : 'manji'}.`, marks: [],
    text: `Znamenke su dobre, ali su na krivim mjestima. Tvoj broj ${fmt(k)} je ${fmt(ratio)} puta ${k > n ? 'veći' : 'manji'} od ${fmt(n)}.`,
  };
  return null;
}

export function diagnose(q: Question, r: Response): Diagnosis | null {
  const b = q.body;
  if (q.calc && b.kind === 'blanks' && r.kind === 'blanks') {
    const k = parseNum(r.values[0] ?? '');
    return k === null ? null : calcMistake(q.calc, b.answers[0], k);
  }

  if (b.kind === 'mc' && r.kind === 'mc' && r.choice !== null && r.choice !== b.correct) {
    if (b.layout === 'cmp' && q.visual?.type === 'compare') {
      const a = parseNum(q.visual.left), c = parseNum(q.visual.right);
      if (a === null || c === null || a === c) return null;
      const sym = a < c ? '<' : '>';
      if (nDigits(a) !== nDigits(c)) return {
        id: 'cmpLength', title: 'Prvo prebroji znamenke.', marks: [],
        text: `${fmt(a)} ima ${znamenaka(nDigits(a))}, a ${fmt(c)} ima ${znamenaka(nDigits(c))}. Broj s više znamenaka je veći, pa je ${fmt(a)} **${sym}** ${fmt(c)}.`,
      };
      const da = digitsOf(a), dc = digitsOf(c);
      const i = da.findIndex((x, j) => x !== dc[j]);
      const lead = 6 - nDigits(a);
      return {
        id: 'cmpFromEnd', title: 'Uspoređuje se s lijeva.', marks: [i],
        text: `${i > lead ? 'Znamenke s lijeva su iste sve do mjesta' : 'Već na prvom mjestu,'} **${PLACES[i]}**${i > lead ? '. Tamo' : ','} je ${da[i]} ${sym} ${dc[i]}. To odlučuje: ${fmt(a)} **${sym}** ${fmt(c)}. Ostale znamenke više ne odlučuju.`,
      };
    }
    if (q.n !== undefined && b.options[r.choice] !== words(q.n)) {
      const right = wordTokens(q.n), chosen = b.options[r.choice].split(' ');
      const diff = right.map((t, i) => (t !== chosen[i] ? i : -1)).filter(i => i >= 0);
      if (right.length === chosen.length && diff.length === 1 && /^tisuć[ae]$/.test(right[diff[0]]) && /^tisuć[ae]$/.test(chosen[diff[0]])) return {
        id: 'tisuca', title: 'Tisuća ili tisuće?', marks: [],
        text: `Odlučuje zadnja riječ ispred: kad je to dvije, tri ili četiri, kaže se **tisuće** (dvadeset dvije tisuće). Inače se kaže **tisuća** (pet tisuća, dvanaest tisuća, dvadeset jedna tisuća). Ovdje je točno „${right.slice(0, diff[0] + 1).join(' ')}”.`,
      };
    }
  }

  if (b.kind === 'order' && r.kind === 'order' && r.picked.length === b.items.length) {
    const sorted = b.items.map((_, i) => i).sort((x, y) => (b.dir === 'asc' ? b.items[x] - b.items[y] : b.items[y] - b.items[x]));
    if (r.picked.every((p, i) => p === sorted[sorted.length - 1 - i])) return {
      id: 'wrongDirection', title: 'Redoslijed je obrnut.', marks: [],
      text: `Traži se redom **${b.dir === 'asc' ? 'od najmanjeg do najvećeg' : 'od najvećeg do najmanjeg'}**, a tvoj red ide obrnuto. Pročitaj zadatak još jednom prije prvog dodira.`,
    };
  }

  if (b.kind === 'blanks' && r.kind === 'blanks' && b.answers.length > 1 && q.topic === 'niz') {
    const i = b.answers.findIndex((a, j) => parseNum(r.values[j] ?? '') !== a);
    const k = i >= 0 ? parseNum(r.values[i] ?? '') : null;
    return i >= 0 && k !== null ? numberMistake(q, b.answers[i], k) : null;
  }

  const n = rightNumber(q), k = kidNumber(q, r);
  return n !== null && k !== null ? numberMistake(q, n, k) : null;
}

const opWord = (op: '+' | '-') => (op === '+' ? 'zbrojiti' : 'oduzeti');

/** Word problems: the wrong operation, a forgotten carry or borrow, or a slip in one column. */
function calcMistake(c: Calc, n: number, k: number): Diagnosis | null {
  if (k === n) return null;
  for (let i = 0; i < c.ops.length; i++) {
    const ops = c.ops.slice();
    ops[i] = ops[i] === '+' ? '-' : '+';
    const alt = { ...c, ops };
    if (calcValue(alt) === k) return {
      id: 'wrongOperation', title: `Ovdje je trebalo ${opWord(c.ops[i])}.`, marks: [],
      text: `Tvoj odgovor ${fmt(k)} dobije se računom ${calcText(alt)}. Pazi na „${c.keyword}”: ovdje treba ${opWord(c.ops[i])}. ${calcText(c)} = **${fmt(n)}**.`,
    };
  }
  const marks = differing(n, k);
  const diff = Math.abs(k - n);
  const p = [10, 100, 1000, 10000, 100000].indexOf(diff);
  if (p >= 0 && c.ops.length === 1) {
    const place = PLACES[4 - p];
    if (c.ops[0] === '+' && k < n) return {
      id: 'carry', title: 'Zaboravljen je prijenos.', marks,
      text: `Tvoj zbroj je za ${fmt(diff)} premalen. Kad je zbroj u stupcu 10 ili više, 1 se **prenosi** u sljedeći stupac. Ovdje je trebao doći u stupac **${place}**.`,
    };
    if (c.ops[0] === '-' && k > n) return {
      id: 'carry', title: 'Zaboravljeno je posuđivanje.', marks,
      text: `Tvoja razlika je za ${fmt(diff)} prevelika. Kad se posudi 1 iz susjednog stupca, taj stupac postane **za 1 manji**. Ovdje je to stupac **${place}**.`,
    };
  }
  if (marks.length === 1) return {
    id: 'columnSlip', title: 'Greška u jednom stupcu.', marks,
    text: `Sve je dobro osim stupca **${PLACES[marks[0]]}**. Izračunaj taj stupac još jednom, zajedno s prijenosom ili posudbom.`,
  };
  return null;
}
