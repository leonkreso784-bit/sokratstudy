import type { Question, Response } from './question';
import { digitsOf, fmt, parseNum } from './numbers';

export function emptyResponse(q: Question): Response {
  const b = q.body;
  switch (b.kind) {
    case 'blanks': return { kind: 'blanks', values: b.answers.map(() => '') };
    case 'mc': return { kind: 'mc', choice: null };
    case 'tiles': return { kind: 'tiles', picked: [] };
    case 'order': return { kind: 'order', picked: [] };
    case 'pv': return { kind: 'pv', cells: ['', '', '', '', '', ''] };
  }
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
  }
}

const fmtTyped = (s: string) => { const n = parseNum(s); return n === null ? s.trim() : fmt(n); };

/** What the kid answered, as one line. */
export function responseText(q: Question, r: Response): string {
  const b = q.body;
  switch (r.kind) {
    case 'blanks': return r.values.map(fmtTyped).join(', ');
    case 'mc': return b.kind === 'mc' && r.choice !== null ? b.options[r.choice] ?? '' : '';
    case 'tiles': return b.kind === 'tiles' ? r.picked.map(i => b.tiles[i]).join(' ') : '';
    case 'order': {
      if (b.kind !== 'order') return '';
      return r.picked.map(i => fmt(b.items[i])).join(b.dir === 'asc' ? ' < ' : ' > ');
    }
    case 'pv': {
      const s = r.cells.map(c => c || '0').join('');
      return fmtTyped(s);
    }
  }
}

/** The right answer, as one line. */
export function correctText(q: Question): string {
  const b = q.body;
  if (b.kind === 'blanks') return b.answers.map(fmt).join(', ');
  if (b.kind === 'pv') return fmt(b.answer);
  return responseText(q, correctResponse(q));
}
