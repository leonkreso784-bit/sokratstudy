// Structured questions: no HTML, the app renders them. Text fields use **bold** markup.

export type TopicId = 'dek' | 'rijeci' | 'mv' | 'usp' | 'niz' | 'zbr' | 'odu' | 'raz' | 'nep' | 'dva';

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
  /** Set on a review question: the id of the old mistake it brings back. */
  review?: string;
}

export type Response =
  | { kind: 'blanks'; values: string[] }
  | { kind: 'mc'; choice: number | null }
  | { kind: 'tiles'; picked: number[] }
  | { kind: 'order'; picked: number[] }
  | { kind: 'pv'; cells: string[] };
