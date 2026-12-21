import type { ColumnBody, Question, Response } from './question';
import { digitsOf, fmt, parseNum } from './numbers';
import { digitAt } from './written';

export function emptyResponse(q: Question): Response {
  const b = q.body;
  switch (b.kind) {
    case 'blanks': return { kind: 'blanks', values: b.answers.map(() => '') };
    case 'mc': return { kind: 'mc', choice: null };
    case 'tiles': return { kind: 'tiles', picked: [] };
    case 'order': return { kind: 'order', picked: [] };
    case 'pv': return { kind: 'pv', cells: ['', '', '', '', '', ''] };
    case 'column': return { kind: 'column', digits: b.carries.map(() => ''), carries: b.carries.map(() => '') };
  }
}

type ColumnResponse = Extract<Response, { kind: 'column' }>;
const isDigit = (s: unknown): s is string => typeof s === 'string' && /^\d$/.test(s);
const colLen = (n: number) => String(n).length;

/**
 * Per-cell verdict of a column answer, right to left (index 0 = units), for the screen to mark exactly the column that went wrong.
 * `digits[p]`: true = right. A place the answer does not reach (a leading cell) is right when it is empty or 0.
 * `carries[p]`: null = nothing to judge (left empty, or a 0 where none is needed); true/false = the small mark matches the written method or not.
 * A wrong small mark is only a clue for the diagnosis, never a reason to fail the answer (`check` ignores it).
 * `firstWrong` = the lowest column with a wrong result digit, -1 when all are right.
 */
export function columnCheck(q: Question, r: Response): { digits: boolean[]; carries: (boolean | null)[]; firstWrong: number } {
  const b = q.body;
  if (b.kind !== 'column' || r.kind !== 'column') return { digits: [], carries: [], firstWrong: -1 };
  const w = b.carries.length, n = colLen(b.answer);
  const digits: boolean[] = [], carries: (boolean | null)[] = [];
  for (let p = 0; p < w; p++) {
    const d = r.digits[p];
    digits.push(p < n ? isDigit(d) && Number(d) === digitAt(b.answer, p) : d === undefined || d === '' || d === '0');
    const c = r.carries[p], want = b.carries[p] ?? null;
    carries.push(c === undefined || c === '' || (c === '0' && want === null) ? null : isDigit(c) && want !== null && Number(c) === want);
  }
  return { digits, carries, firstWrong: digits.indexOf(false) };
}

function columnComplete(b: ColumnBody, r: ColumnResponse): boolean {
  const w = b.carries.length, n = colLen(b.answer);
  if (r.digits.length !== w || r.carries.length !== w) return false;
  return r.digits.every((d, p) => (p < n ? isDigit(d) : d === '' || isDigit(d)));
}

const uniqueInRange = (idx: number[], len: number) =>
  new Set(idx).size === idx.length && idx.every(i => Number.isInteger(i) && i >= 0 && i < len);

/** Ready to submit. Says nothing about right or wrong. */
export function isComplete(q: Question, r: Response): boolean {
  const b = q.body;
  if (b.kind !== r.kind) return false;
  switch (b.kind) {
    case 'blanks': {
      const v = (r as Extract<Response, { kind: 'blanks' }>).values;
      return v.length === b.answers.length && v.every(s => s.trim() !== '');
    }
    case 'mc': return (r as Extract<Response, { kind: 'mc' }>).choice !== null;
    case 'tiles': return (r as Extract<Response, { kind: 'tiles' }>).picked.length > 0;
    case 'order': return (r as Extract<Response, { kind: 'order' }>).picked.length === b.items.length;
    case 'pv': {
      // J must be filled, and no gaps after the first filled cell.
      const c = (r as Extract<Response, { kind: 'pv' }>).cells;
      const first = c.findIndex(s => s !== '');
      return c.length === 6 && first >= 0 && c[5] !== '' && c.slice(first).every(s => s !== '');
    }
    case 'column': return columnComplete(b, r as ColumnResponse);
  }
}

export function check(q: Question, r: Response): boolean {
  if (!isComplete(q, r)) return false;
  const b = q.body;
  switch (b.kind) {
    case 'blanks': {
      const v = (r as Extract<Response, { kind: 'blanks' }>).values;
      return v.every((s, i) => parseNum(s) === b.answers[i]);
    }
    case 'mc': return (r as Extract<Response, { kind: 'mc' }>).choice === b.correct;
    case 'tiles': {
      const p = (r as Extract<Response, { kind: 'tiles' }>).picked;
      if (!uniqueInRange(p, b.tiles.length) || p.length !== b.answer.length) return false;
      return p.every((i, k) => b.tiles[i] === b.answer[k]);
    }
    case 'order': {
      const p = (r as Extract<Response, { kind: 'order' }>).picked;
      if (!uniqueInRange(p, b.items.length)) return false;
      const vals = p.map(i => b.items[i]);
      return vals.every((v, k) => k === 0 || (b.dir === 'asc' ? vals[k - 1] < v : vals[k - 1] > v));
    }
    case 'pv': {
      const c = (r as Extract<Response, { kind: 'pv' }>).cells;
      const d = digitsOf(b.answer);
      return c.every((s, i) => (s === '' ? 0 : Number(s)) === d[i] && (s === '' || /^\d$/.test(s)));
    }
    case 'column': return columnCheck(q, r).digits.every(Boolean);
  }
}

export function correctResponse(q: Question): Response {
  const b = q.body;
  switch (b.kind) {
    case 'blanks': return { kind: 'blanks', values: b.answers.map(String) };
    case 'mc': return { kind: 'mc', choice: b.correct };
    case 'tiles': {
      const used = new Set<number>();
      const picked = b.answer.map(w => {
        const i = b.tiles.findIndex((t, k) => t === w && !used.has(k));
        used.add(i);
        return i;
      });
      return { kind: 'tiles', picked };
    }
    case 'order': {
      const idx = b.items.map((_, i) => i);
      idx.sort((x, y) => (b.dir === 'asc' ? b.items[x] - b.items[y] : b.items[y] - b.items[x]));
      return { kind: 'order', picked: idx };
    }
    case 'pv': {
      const d = digitsOf(b.answer);
      const first = d.findIndex(x => x !== 0);
      return { kind: 'pv', cells: d.map((x, i) => (i < first ? '' : String(x))) };
    }
    case 'column': {
      const n = colLen(b.answer);
      return { kind: 'column', digits: b.carries.map((_, p) => (p < n ? String(digitAt(b.answer, p)) : '')), carries: b.carries.map(c => (c === null ? '' : String(c))) };
    }
  }
}

const fmtTyped = (s: string) => { const n = parseNum(s); return n === null ? s.trim() : fmt(n); };

/** What the kid answered, as one line. */
export function responseText(q: Question, r: Response): string {
  const b = q.body;
  switch (r.kind) {
    case 'blanks': return r.values.map(fmtTyped).join(', ');
    case 'mc': return b.kind === 'mc' && r.choice !== null ? b.options[r.choice] ?? '' : '';
    case 'tiles': return b.kind === 'tiles' ? r.picked.map(i => b.tiles[i]).join(b.sep ?? ' ') : '';
    case 'order': {
      if (b.kind !== 'order') return '';
      return r.picked.map(i => fmt(b.items[i])).join(b.dir === 'asc' ? ' < ' : ' > ');
    }
    case 'pv': {
      const s = r.cells.map(c => c || '0').join('');
      return fmtTyped(s);
    }
    case 'column': {
      // Leading empty cells are not zeros: "  4835" reads 4 835.
      const s = r.digits.slice().reverse().map(c => (isDigit(c) ? c : c === '' ? '' : '?')).join('').replace(/^0+(?=.)/, '');
      return s.includes('?') ? s.replace(/\?/g, '_') : s === '' ? '' : fmtTyped(s);
    }
  }
}

/** The right answer, as one line. */
export function correctText(q: Question): string {
  const b = q.body;
  if (b.kind === 'blanks') return b.answers.map(fmt).join(', ');
  if (b.kind === 'pv' || b.kind === 'column') return fmt(b.answer);
  return responseText(q, correctResponse(q));
}
