// What exactly went wrong: names the misconception behind a wrong answer, so the lesson can start from it.
// Texts describe the answer, never the kid (gender-neutral, DECISIONS D10).
import type { Question, Rel, Response, Written } from './question';
import { calcText, calcValue } from './topics/zadatci';
import type { Calc } from './question';
import { digitsOf, fmt, parseNum, PLACE_NAMES, PLACE_VAL, PLACES, wordTokens, words } from './numbers';
import { columnCheck } from './check';
import { geoMistake } from './geo';
import { COLN, digitAt, lostCarry, swappedDigits } from './written';

export type MisconceptionId =
  | 'swap' | 'zeroMissing' | 'zeroShift' | 'digitNotValue' | 'valueOffTen' | 'tisuca'
  | 'cmpFromEnd' | 'cmpLength' | 'offByStep' | 'wrongDirection' | 'wrongOperation' | 'carry' | 'columnSlip'
  | 'borrow' | 'zeroBorrow' | 'subSwap' | 'boundary' | 'carryExtra'
  | 'otherRow' | 'countedGaps' | 'betweenLines'
  | 'angleKind' | 'pointPlace' | 'discLine' | 'acrossCircle' | 'triangleSide' | 'missingSide';

/** `column`: for a task in columns, the column (right to left, 0 = units) where the first wrong digit is. */
export interface Diagnosis { id: MisconceptionId; title: string; text: string; marks: number[]; column?: number }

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
  if (b.kind === 'pv' || b.kind === 'column') return b.answer;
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
  if (b.kind === 'column' && r.kind === 'column') {
    // Leading empty cells are no digits; an empty cell between digits or anything that is not a digit means "no number".
    const ds = r.digits.slice().reverse(), first = ds.findIndex(c => c !== '');
    if (first < 0) return null;
    const rest = ds.slice(first);
    return rest.every(c => /^\d$/.test(c)) ? Number(rest.join('')) : null;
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
  if (b.kind === 'column') return r.kind === 'column' ? columnMistake(q, r) : null;
  const geo = geoMistake(q, r);
  if (geo) return geo;

  if (q.calc && b.kind === 'blanks' && r.kind === 'blanks') {
    const k = parseNum(r.values[0] ?? '');
    return k === null ? null : calcMistake(q.calc, b.answers[0], k);
  }

  if ((q.written || q.rel) && b.kind === 'mc' && r.kind === 'mc' && r.choice !== null && r.choice !== b.correct) {
    const n0 = rightNumber(q), k0 = kidNumber(q, r);
    const d = n0 !== null && k0 !== null ? (q.written ? writtenMistake(q.written, n0, k0) : relMistake(q.rel!, n0, k0)) : null;
    if (d) return d;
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
  if ((q.written || q.rel) && n !== null && k !== null) {
    const d = q.written ? writtenMistake(q.written, n, k) : relMistake(q.rel!, n, k);
    if (d) return d;
  }
  if (n !== null && k !== null) return dataMistake(q, n, k) ?? numberMistake(q, n, k);
  return null;
}

/** Reading a table or a bar chart: the neighbour's number, the gaps counted as ones, or the top of the bar read off the wrong line. */
function dataMistake(q: Question, n: number, k: number): Diagnosis | null {
  const v = q.visual;
  if (k === n || (v?.type !== 'dataTable' && v?.type !== 'bars')) return null;
  const out = (id: MisconceptionId, title: string, text: string): Diagnosis => ({ id, title, text, marks: [] });
  if (v.type === 'bars' && q.look === undefined) return k === 2 * n
    ? out('betweenLines', 'Između dva broja su dva razmaka.', `Brojevi na osi stoje uz svaku drugu crtu. Od 0 do ${fmt(k)} su **2 razmaka**, pa jedan vrijedi **${fmt(n)}**.`)
    : null;
  if (q.look === undefined) return null;
  const items: { label: string; value: number | null }[] = v.type === 'bars' ? v.bars : v.rows;
  const want = items[q.look].label;
  const other = items.find((x, i) => i !== q.look && x.value === k);
  if (other) return out('otherRow', 'Pročitan je drugi podatak.', `Broj ${fmt(k)} pripada podatku „${other.label}”, a traži se „${want}”. Ondje je **${fmt(n)}**.`);
  if (v.type !== 'bars') return null;
  if (v.step > 1 && k === n / v.step) return out('countedGaps', 'Izbrojeni su razmaci.', `Stupac „${want}” visok je ${k}\u00a0${k === 1 ? 'razmak' : 'razmaka'}, ali jedan razmak ne vrijedi 1, nego **${fmt(v.step)}**. Zato je to ${fmt(n)}.`);
  if (Math.abs(k - n) <= v.step) return out('betweenLines', 'Vrh stupca je na drugom mjestu.', `Stupac „${want}” završava ${n % v.step ? `na pola puta između ${fmt(n - v.step / 2)} i ${fmt(n + v.step / 2)}` : `točno na crti ${fmt(n)}`}. Jedan razmak vrijedi ${fmt(v.step)}.`);
  return null;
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

/** The column of place value p (0 = jedinice) as an index into the six place-value cells (ST…J), or none. */
const cell = (p: number) => (p >= 0 && p <= 5 ? [5 - p] : []);

/** Written addition or subtraction: a forgotten carry or borrow, a borrow across a zero, digits turned round, or one column. */
function writtenMistake(w: Written, n: number, k: number): Diagnosis | null {
  if (k === n) return null;
  const { op, a, b } = w;
  const lost = lostCarry(op, a, b, k);
  if (lost) {
    const p = lost.column, next = COLN[p + 1];
    const more = lost.many ? ' (i još jedan koji je izostao)' : '';
    if (op === '+') return {
      id: 'carry', title: 'Zaboravljen je prijenos.', marks: cell(p + 1),
      text: `U stupcu ${COLN[p]} zbroj je ${lost.sum}. To je 10 ili više, pa se 1 **prenosi** u stupac ${next}. U tvom računu taj prijenos nedostaje${more}, zato je tvoj zbroj ${fmt(k)}, a točan je ${fmt(n)}.`,
    };
    if (digitAt(a, p + 1) === 0) return {
      id: 'zeroBorrow', title: 'Posuđivanje preko nule.', marks: cell(p + 1),
      text: `U stupcu ${COLN[p]} gornja znamenka je premala, pa treba posuditi. U stupcu ${next} gore je 0, a iz nule se ne može posuditi. Posudi iz prvog stupca slijeva koji nije 0: on postane za 1 manji, nule između postanu **9**. U tvom računu to je izostalo${more}, zato je tvoja razlika ${fmt(k)}, a točna je ${fmt(n)}.`,
    };
    return {
      id: 'borrow', title: 'Zaboravljeno je posuđivanje.', marks: cell(p + 1),
      text: `U stupcu ${COLN[p]} gornja znamenka (${lost.sum}) je premala, pa se posudi 1 iz stupca ${next}. Taj stupac zato postane **za 1 manji**. U tvom računu to je izostalo${more}, zato je tvoja razlika ${fmt(k)}, a točna je ${fmt(n)}.`,
    };
  }
  if (op === '-') {
    const sw = swappedDigits(a, b);
    if (sw && sw.value === k) {
      const t = digitAt(a, sw.column), s = digitAt(b, sw.column);
      return {
        id: 'subSwap', title: 'Manja znamenka je oduzeta od veće.', marks: cell(sw.column),
        text: `U stupcu ${COLN[sw.column]} gore je ${t}, a dolje ${s}. Gornja znamenka je manja, pa se ne računa ${s} − ${t}. Treba posuditi 1 iz sljedećeg stupca: ${t + 10} − ${s} = **${t + 10 - s}**.`,
      };
    }
  }
  const marks = differing(n, k);
  if (marks.length === 1) return {
    id: 'columnSlip', title: 'Greška u jednom stupcu.', marks,
    text: `Sve je dobro osim stupca **${COLN[5 - marks[0]]}**. Izračunaj taj stupac još jednom, zajedno s prijenosom ili posudbom.`,
  };
  return null;
}

/** Equations and inequalities: the wrong operation for the unknown, or the boundary taken as an answer. */
function relMistake(r: Rel, n: number, k: number): Diagnosis | null {
  if (k === n) return null;
  const { kind, a, b } = r;
  if (kind === 'add' && k === a + b) return {
    id: 'wrongOperation', title: 'Ovdje treba oduzeti.', marks: [],
    text: `Tvoj odgovor ${fmt(k)} dobije se zbrajanjem ${fmt(b)} + ${fmt(a)}. Ovdje je poznat zbroj ${fmt(b)}, a traži se jedan pribrojnik, pa se **oduzima**: ${fmt(b)} − ${fmt(a)} = **${fmt(n)}**.`,
  };
  if (kind === 'minuend' && (k === Math.abs(b - a))) return {
    id: 'wrongOperation', title: 'Ovdje treba zbrojiti.', marks: [],
    text: `Nepoznati umanjenik je veći od razlike. Razlika ${fmt(b)} i umanjitelj ${fmt(a)} se **zbrajaju**: ${fmt(b)} + ${fmt(a)} = **${fmt(n)}**.`,
  };
  if (kind === 'subtrahend' && k === a + b) return {
    id: 'wrongOperation', title: 'Ovdje treba oduzeti.', marks: [],
    text: `Tvoj odgovor ${fmt(k)} dobije se zbrajanjem ${fmt(a)} + ${fmt(b)}. Umanjitelj se dobije oduzimanjem: umanjenik − razlika, ${fmt(a)} − ${fmt(b)} = **${fmt(n)}**.`,
  };
  if ((kind === 'min' || kind === 'max') && k === b) return {
    id: 'boundary', title: 'Granica nije rješenje.', marks: [],
    text: `Broj ${fmt(k)} je granica: za njega se dobije jednakost, a ne nejednakost. Znak ${kind === 'min' ? '>' : '<'} granicu ne uključuje. ${kind === 'min' ? 'Najmanji prirodni broj veći od' : 'Najveći prirodni broj manji od'} ${fmt(b)} je **${fmt(n)}**.`,
  };
  return null;
}

/**
 * A task in columns: the first wrong column, and the likely cause there. The small marks the pupil wrote above the columns are a clue
 * (a carry that was written but not added), never a reason to blame the pupil. Never null for a wrong answer, never throws.
 */
function columnMistake(q: Question, r: Extract<Response, { kind: 'column' }>): Diagnosis | null {
  const b = q.body;
  if (b.kind !== 'column') return null;
  const cc = columnCheck(q, r), p = cc.firstWrong;
  if (p < 0) return null;
  const place = p < COLN.length ? COLN[p] : `${p + 1}. mjesta`;
  const kid = r.digits[p] !== undefined && /^\d$/.test(r.digits[p]) ? Number(r.digits[p]) : null;
  const want = digitAt(b.answer, p);
  const marks = p <= 5 ? [5 - p] : [];
  const out = (d: Omit<Diagnosis, 'column' | 'marks'>): Diagnosis => ({ ...d, marks, column: p });
  const w = q.written ?? { op: b.op, a: b.rows[0], b: b.rows[1] };
  const written = r.carries[p] !== undefined && /^\d$/.test(r.carries[p]);

  if (kid !== null && p >= 1) {
    const before = COLN[p - 1];
    if (b.op === '+') {
      if (b.carries[p] === 1 && kid === (want + 9) % 10) return out(written && r.carries[p] === '1'
        ? { id: 'carry', title: 'Prijenos je napisan, ali nije zbrojen.', text: `Iznad stupca ${place} stoji prijenos 1. Treba ga **zbrojiti** s ostalim znamenkama tog stupca, a ti si ga preskočio. Točna znamenka ovdje je **${want}**.` }
        : { id: 'carry', title: 'Zaboravljen je prijenos.', text: `Zbroj u stupcu ${before} je 10 ili više, pa se 1 **prenosi** u stupac ${place}. U tvom računu taj prijenos nedostaje. Točna znamenka u stupcu ${place} je **${want}**.` });
      if (b.carries[p] === null && kid === (want + 1) % 10) return out({
        id: 'carryExtra', title: 'Prijenos bez potrebe.',
        text: `Zbroj u stupcu ${before} je manji od 10, pa se ništa **ne prenosi**. U stupcu ${place} se zbrajaju samo znamenke tog stupca, a točna znamenka je **${want}**.`,
      });
    } else if (b.carries[p] === null && kid === (want + 9) % 10) return out({
      id: 'carryExtra', title: 'Posuđeno je bez potrebe.',
      text: `U stupcu ${before} gornja znamenka nije manja od donje, pa se **ne posuđuje**. Stupac ${place} ostaje kakav jest, a točna znamenka je **${want}**.`,
    });
  }

  const k = kidNumber(q, r);
  const d = k !== null ? writtenMistake(w, b.answer, k) : null;
  if (d) return { ...d, marks, column: p };
  return out({
    id: 'columnSlip', title: `Greška je u stupcu ${place}.`,
    text: `Računaj stupac po stupac, zdesna. Prva greška je u stupcu **${place}**. Izračunaj taj stupac još jednom, zajedno s prijenosom ili posudbom.`,
  });
}
