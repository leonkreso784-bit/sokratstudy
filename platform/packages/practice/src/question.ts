// Structured questions: no HTML, the app renders them. Text fields use **bold** markup.

export type TopicId = 'dek' | 'rijeci' | 'mv' | 'usp' | 'niz' | 'zbr' | 'odu' | 'raz' | 'nep' | 'dva'
  | 'pzb' | 'poo' | 'veza' | 'jed' | 'nej';

/** The calculation behind a word problem: nums[0] op[0] nums[1] op[1] nums[2] … */
export interface Calc {
  nums: number[];
  ops: ('+' | '-')[];
  /** The words in the story that decide the operation, e.g. "ostalo". */
  keyword: string;
  /** What the story tells us, one short line each. */
  facts: string[];
  /** What is asked, in a few words. */
  asks: string;
  /** The answer as a full sentence. */
  answer: string;
}

/** A written calculation a ± b done column by column (a ≥ b for "-"). Lets the lesson and the diagnosis see the columns. */
export interface Written { op: '+' | '-'; a: number; b: number }

/**
 * How the unknown relates to the numbers in the task, so a wrong answer can be named.
 * add: x + a = b · minuend: x − a = b · subtrahend: a − x = b · min / max: the smallest / largest natural x
 * of an inequality whose boundary (x > b or x < b) is `b`.
 */
export interface Rel { kind: 'add' | 'minuend' | 'subtrahend' | 'min' | 'max'; a: number; b: number }

export type Visual =
  | { type: 'big'; text: string; words?: boolean }
  | { type: 'placeCards'; values: number[] }
  | { type: 'digitCards'; digits: number[] }
  | { type: 'numberLine'; start: number; step: number; arrowAt: number }
  | { type: 'compare'; left: string; right: string };

export type Body =
  | { kind: 'blanks'; parts: (string | null)[]; answers: number[] }
  | { kind: 'mc'; options: string[]; correct: number; layout?: 'cmp' | 'wide' }
  | { kind: 'tiles'; tiles: string[]; answer: string[] }
  | { kind: 'order'; items: number[]; dir: 'asc' | 'desc' }
  | { kind: 'pv'; answer: number };

export interface Solution {
  pvTable?: { n: number; highlightZeros: boolean };
  text: string;
  tip?: string;
}

export interface Question {
  skill: string;
  topic: TopicId;
  src?: 'book' | 'web';
  n?: number;
  prompt: string;
  visual?: Visual;
  body: Body;
  solution: Solution;
  calc?: Calc;
  written?: Written;
  rel?: Rel;
  /** Set on a review question: the id of the old mistake it brings back. */
  review?: string;
}

export type Response =
  | { kind: 'blanks'; values: string[] }
  | { kind: 'mc'; choice: number | null }
  | { kind: 'tiles'; picked: number[] }
  | { kind: 'order'; picked: number[] }
  | { kind: 'pv'; cells: string[] };
