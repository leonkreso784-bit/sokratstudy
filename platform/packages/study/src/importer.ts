import JSON5 from 'json5';
import { normalizeSubject, unwrapSubject, validateSubject } from './format';
import type { Deck, Issue } from './types';

export class DeckParseError extends Error {}

const ASSIGN = /(?:window\s*\.\s*[\w$]+|globalThis\s*\.\s*[\w$]+|(?:const|let|var)\s+[\w$]+|module\s*\.\s*exports|export\s+default)\s*(?:=\s*)?\{/g;
const IDENT_VALUES = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);

/**
 * Pull the object literal out of a Sokrat data file (`window.x = {...}`, `const x = {...}`, `export default {...}`).
 * The literal is tokenised first and only data tokens are allowed (strings, numbers, `{}[],:`, bare keys, true/false/null,
 * comments). Calls, assignments, template strings, spreads, arrow functions and free identifiers are refused, so evaluating
 * the literal can be parsed as data by JSON5 (never evaluated).
 */
export function extractObjectLiteral(source: string): string {
  ASSIGN.lastIndex = 0;
  const m = ASSIGN.exec(source);
  if (!m) throw new DeckParseError('no object assignment found (expected window.x = {...} or similar)');
  const start = m.index + m[0].length - 1;
  const s = source;
  const n = s.length;
  const tokens: { kind: 'ident' | 'punct' | 'other'; text: string }[] = [];
  let depth = 0;
  let i = start;
  while (i < n) {
    const ch = s[i]!;
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\uFEFF') { i++; continue; }
    if (ch === '/' && s[i + 1] === '/') { while (i < n && s[i] !== '\n') i++; continue; }
    if (ch === '/' && s[i + 1] === '*') {
      const end = s.indexOf('*/', i + 2);
      if (end < 0) throw new DeckParseError('unterminated comment');
      i = end + 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      i++;
      while (i < n && s[i] !== ch) {
        if (s[i] === '\\') i++;
        else if (s[i] === '\n') throw new DeckParseError('newline in string literal');
        i++;
      }
      if (i >= n) throw new DeckParseError('unterminated string');
      i++;
      tokens.push({ kind: 'other', text: 'str' });
      continue;
    }
    if ('{[,:]}'.includes(ch)) {
      if (ch === '{' || ch === '[') depth++;
      if (ch === '}' || ch === ']') depth--;
      tokens.push({ kind: 'punct', text: ch });
      i++;
      if (depth === 0) break;
      continue;
    }
    const num = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(s.slice(i, i + 40));
    if (num) { i += num[0].length; tokens.push({ kind: 'other', text: 'num' }); continue; }
    const id = /^[A-Za-z_$][\w$]*/.exec(s.slice(i, i + 80));
    if (id) { i += id[0].length; tokens.push({ kind: 'ident', text: id[0] }); continue; }
    throw new DeckParseError(`unsupported character "${ch}" in data literal (code is not allowed)`);
  }
  if (depth !== 0) throw new DeckParseError('unbalanced braces in data literal');
  tokens.forEach((t, k) => {
    if (t.kind === 'ident' && tokens[k + 1]?.text !== ':' && !IDENT_VALUES.has(t.text)) {
      throw new DeckParseError(`unsupported identifier "${t.text}" in data literal`);
    }
  });
  return s.slice(start, i);
}

/** Parse a Sokrat `.js` data file to a plain object with a data-only JSON5 parser (no eval, no Function). */
export function parseSokratJs(source: string): unknown {
  const literal = extractObjectLiteral(source);
  try {
    return JSON5.parse(literal);
  } catch (e) {
    throw new DeckParseError(`could not read data literal: ${(e as Error).message}`);
  }
}

/** JSON when the text starts with `{`/`[` and parses; otherwise a Sokrat data `.js` file. */
export function parseDeckText(text: string, format: 'auto' | 'json' | 'js' = 'auto'): unknown {
  const t = text.replace(/^\uFEFF/, '').trim();
  if (format === 'json' || (format === 'auto' && (t.startsWith('{') || t.startsWith('[')))) {
    try {
      return JSON.parse(t);
    } catch (e) {
      if (format === 'json') throw new DeckParseError(`invalid JSON: ${(e as Error).message}`);
    }
  }
  return parseSokratJs(t);
}

export interface ImportResult {
  ok: boolean;
  deck?: Deck;
  errors: Issue[];
  warnings: Issue[];
}

export interface ImportOptions {
  courseId: string;
  format?: 'auto' | 'json' | 'js';
}

/** Parse + validate + normalize. `deck` is only set when there are no errors. */
export function importDeck(text: string, opts: ImportOptions): ImportResult {
  let data: unknown;
  try {
    data = parseDeckText(text, opts.format ?? 'auto');
  } catch (e) {
    return { ok: false, errors: [{ path: '', message: (e as Error).message }], warnings: [] };
  }
  return importSubject(data, opts.courseId);
}

/** Validate + normalize an already parsed object. */
export function importSubject(data: unknown, courseId: string): ImportResult {
  const v = validateSubject(data);
  if (!v.ok) return { ok: false, errors: v.errors, warnings: v.warnings };
  const deck = normalizeSubject(data, courseId);
  deck.title ??= unwrapSubject(data).title;
  return { ok: true, deck, errors: [], warnings: v.warnings };
}
