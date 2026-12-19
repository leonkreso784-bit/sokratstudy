import { undash } from '@sokrat/core';
import type { Card, CardKind, Deck, DeckNote, Issue, Subject } from './types';
import { deriveCardId } from './hash';

/** Length limits from CARD-FORMAT.md (Sokrat card-limits.js): soft warns, hard blocks. Measured on the trimmed text. */
export const LIMITS = { answerSoft: 300, answerHard: 500, questionHard: 500, optionsMin: 2, optionsMax: 6 } as const;

export interface ValidationResult {
  ok: boolean;
  errors: Issue[];
  warnings: Issue[];
  counts: { categories: number; flash: number; quiz: number; fill: number; items: number };
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const len = (s: string) => s.trim().length;

/**
 * If `input` is the wrapper `{ subject, source, categories: {...} }` return the inner categories, else `input` itself.
 * A real category always has flashcards/quiz/fillBlanks/learn, so a `categories` key whose value does not look like
 * one is a wrapper.
 */
export function unwrapSubject(input: unknown): { subject: unknown; title?: string } {
  if (isObj(input) && isObj(input.categories) && !('flashcards' in input.categories) && !('quiz' in input.categories)) {
    return { subject: input.categories, title: isStr(input.subject) ? input.subject : undefined };
  }
  return { subject: input };
}

function checkSrc(v: unknown, path: string, errors: Issue[]): void {
  if (v === undefined) return;
  if (isStr(v)) return; // old drill shape: src was a plain string, mapped on import
  if (!isObj(v) || !isStr(v.file) || v.file.trim() === '') return void errors.push({ path, message: 'src must be {file, page?}' });
  if (v.page !== undefined && !(Number.isInteger(v.page) && (v.page as number) >= 0)) {
    errors.push({ path: `${path}.page`, message: 'src.page must be a non-negative integer' });
  }
}

function checkText(v: unknown, path: string, errors: Issue[], opts: { required?: boolean; hard?: number; soft?: number }, warnings: Issue[]): void {
  if (v === undefined || v === null) {
    if (opts.required) errors.push({ path, message: 'required text is missing' });
    return;
  }
  if (!isStr(v)) return void errors.push({ path, message: 'must be a string' });
  const n = len(v);
  if (opts.required && n === 0) errors.push({ path, message: 'must not be empty' });
  if (opts.hard !== undefined && n > opts.hard) errors.push({ path, message: `too long (${n} > hard limit ${opts.hard})` });
  else if (opts.soft !== undefined && n > opts.soft) warnings.push({ path, message: `long (${n} > soft limit ${opts.soft})` });
}

/** Dependency-free validator for a Sokrat subject (object of categories) or the `{subject, categories}` wrapper. */
export function validateSubject(input: unknown): ValidationResult {
  const errors: Issue[] = [];
  const warnings: Issue[] = [];
  const counts = { categories: 0, flash: 0, quiz: 0, fill: 0, items: 0 };
  const { subject } = unwrapSubject(input);
  if (!isObj(subject)) {
    errors.push({ path: '', message: 'subject must be an object of categories' });
    return { ok: false, errors, warnings, counts };
  }
  const seenIds = new Map<string, string>();
  const claimId = (id: unknown, path: string) => {
    if (id === undefined) return;
    if (!isStr(id) || id.trim() === '') return void errors.push({ path: `${path}.id`, message: 'id must be a non-empty string' });
    const prev = seenIds.get(id);
    if (prev) errors.push({ path: `${path}.id`, message: `duplicate id "${id}" (also at ${prev})` });
    else seenIds.set(id, path);
  };
  const common = (item: Record<string, unknown>, path: string) => {
    claimId(item.id, path);
    checkSrc(item.src, `${path}.src`, errors);
    if (item.chapter !== undefined && !isStr(item.chapter)) errors.push({ path: `${path}.chapter`, message: 'chapter must be a string' });
  };

  for (const [key, cat] of Object.entries(subject)) {
    const cp = key;
    if (!isObj(cat)) {
      errors.push({ path: cp, message: 'category must be an object' });
      continue;
    }
    counts.categories++;
    const title = cat.title ?? cat.name;
    if (!isStr(title) || title.trim() === '') errors.push({ path: `${cp}.title`, message: 'category needs a title (or name)' });
    if (cat.learn !== undefined && !isStr(cat.learn)) {
      if (!isObj(cat.learn) || !(isStr(cat.learn.content) || Array.isArray(cat.learn.blocks))) errors.push({ path: `${cp}.learn`, message: 'learn must be a string, {title?, content} or {title?, blocks[]}' });
    }
    for (const field of ['flashcards', 'quiz', 'fillBlanks'] as const) {
      if (cat[field] !== undefined && !Array.isArray(cat[field])) errors.push({ path: `${cp}.${field}`, message: 'must be an array' });
    }

    (Array.isArray(cat.flashcards) ? cat.flashcards : []).forEach((raw: unknown, i: number) => {
      const p = `${cp}.flashcards[${i}]`;
      if (!isObj(raw)) return void errors.push({ path: p, message: 'flashcard must be an object' });
      counts.flash++;
      common(raw, p);
      checkText(raw.question, `${p}.question`, errors, { required: true, hard: LIMITS.questionHard }, warnings);
      checkText(raw.answer, `${p}.answer`, errors, { required: true, hard: LIMITS.answerHard, soft: LIMITS.answerSoft }, warnings);
      checkText(raw.explanation, `${p}.explanation`, errors, {}, warnings);
    });

    (Array.isArray(cat.quiz) ? cat.quiz : []).forEach((raw: unknown, i: number) => {
      const p = `${cp}.quiz[${i}]`;
      if (!isObj(raw)) return void errors.push({ path: p, message: 'quiz item must be an object' });
      counts.quiz++;
      common(raw, p);
      checkText(raw.question, `${p}.question`, errors, { required: true, hard: LIMITS.questionHard }, warnings);
      checkText(raw.explanation, `${p}.explanation`, errors, {}, warnings);
      const opts = raw.options;
      if (!Array.isArray(opts) || opts.length < LIMITS.optionsMin || opts.length > LIMITS.optionsMax) {
        errors.push({ path: `${p}.options`, message: `options must be an array of ${LIMITS.optionsMin}..${LIMITS.optionsMax} strings` });
      } else {
        opts.forEach((o, j) => checkText(o, `${p}.options[${j}]`, errors, { required: true, hard: LIMITS.answerHard, soft: LIMITS.answerSoft }, warnings));
        if (new Set(opts.map((o) => (isStr(o) ? o.trim().toLowerCase() : o))).size !== opts.length) {
          warnings.push({ path: `${p}.options`, message: 'duplicate options' });
        }
      }
      const max = Array.isArray(opts) ? opts.length : LIMITS.optionsMax;
      if (!Number.isInteger(raw.correct) || (raw.correct as number) < 0 || (raw.correct as number) >= max) {
        errors.push({ path: `${p}.correct`, message: `correct must be an integer index 0..${max - 1}` });
      }
    });

    (Array.isArray(cat.fillBlanks) ? cat.fillBlanks : []).forEach((raw: unknown, i: number) => {
      const p = `${cp}.fillBlanks[${i}]`;
      if (!isObj(raw)) return void errors.push({ path: p, message: 'fill-in item must be an object' });
      counts.fill++;
      common(raw, p);
      checkText(raw.sentence, `${p}.sentence`, errors, { required: true, hard: LIMITS.questionHard }, warnings);
      if (isStr(raw.sentence) && !/_{3,}/.test(raw.sentence)) errors.push({ path: `${p}.sentence`, message: 'sentence needs a blank (___)' });
      checkText(raw.answer, `${p}.answer`, errors, { required: true, hard: LIMITS.answerHard, soft: LIMITS.answerSoft }, warnings);
      checkText(raw.hint, `${p}.hint`, errors, {}, warnings);
      if (raw.answers !== undefined && (!Array.isArray(raw.answers) || !raw.answers.every((a) => isStr(a) && a.trim() !== ''))) {
        errors.push({ path: `${p}.answers`, message: 'answers must be an array of non-empty strings' });
      }
    });
  }
  counts.items = counts.flash + counts.quiz + counts.fill;
  return { ok: errors.length === 0, errors, warnings, counts };
}

function srcOf(v: unknown): Card['src'] {
  if (isStr(v)) return { file: v };
  if (isObj(v) && isStr(v.file)) return v.page === undefined ? { file: v.file } : { file: v.file, page: v.page as number };
  return undefined;
}

/** Build normalized cards from an already validated subject. Throws nothing; call `validateSubject` first. */
export { undash };

export function normalizeSubject(input: unknown, courseId: string): Deck {
  const { subject, title } = unwrapSubject(input);
  const cards: Card[] = [];
  const notes: DeckNote[] = [];
  const categories: Deck['categories'] = [];
  const taken = new Set<string>();
  const uniq = (id: string) => {
    let out = id;
    for (let n = 2; taken.has(out); n++) out = `${id}~${n}`;
    taken.add(out);
    return out;
  };
  for (const [key, c] of Object.entries(subject as Subject)) {
    categories.push({ key, title: undash(String(c.title ?? c.name ?? key).trim()) });
    if (c.learn) {
      const l = (typeof c.learn === 'string' ? { content: c.learn } : c.learn) as { title?: string; content?: string; blocks?: unknown[] };
      // Newer Sokrat files use {title, blocks:[{text|heading|items...}]}: flatten the text parts to one note.
      const content = l.content ?? (l.blocks ?? []).map((b) => (typeof b === 'string' ? b : Object.values(b as Record<string, unknown>).flat().filter((v) => typeof v === 'string').join('\n'))).join('\n\n');
      notes.push({ category: key, title: l.title === undefined ? undefined : undash(l.title), content: undash(content) });
    }
    const push = (kind: CardKind, item: Record<string, unknown>, base: Pick<Card, 'question' | 'answer'> & Partial<Card>) => {
      const id = isStr(item.id) && item.id.trim() !== '' ? item.id.trim() : deriveCardId(courseId, key, kind, base.question);
      const card: Card = { id: uniq(id), courseId, category: key, kind, ...base, question: undash(base.question), answer: undash(base.answer) };
      if (card.explanation) card.explanation = undash(card.explanation);
      if (card.options) card.options = card.options.map(undash);
      if (card.answers) card.answers = card.answers.map(undash);
      if (card.hint) card.hint = undash(card.hint);
      const src = srcOf(item.src);
      if (src) card.src = src;
      if (isStr(item.chapter)) card.chapter = item.chapter;
      cards.push(card);
    };
    for (const f of c.flashcards ?? []) {
      push('flash', f as never, { question: f.question.trim(), answer: f.answer.trim(), ...(f.explanation ? { explanation: f.explanation } : {}) });
    }
    for (const q of c.quiz ?? []) {
      push('quiz', q as never, {
        question: q.question.trim(),
        answer: q.options[q.correct]!.trim(),
        options: q.options,
        correct: q.correct,
        ...(q.explanation ? { explanation: q.explanation } : {}),
      });
    }
    for (const b of c.fillBlanks ?? []) {
      push('fill', b as never, {
        question: b.sentence.trim(),
        answer: b.answer.trim(),
        ...(b.answers?.length ? { answers: b.answers } : {}),
        ...(b.hint ? { hint: b.hint } : {}),
      });
    }
  }
  return { courseId, title: title === undefined ? undefined : undash(title), categories, cards, notes };
}
