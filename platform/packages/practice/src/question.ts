// Structured questions: no HTML, the app renders them. Text fields use **bold** markup.

export type TopicId = 'dek' | 'rijeci' | 'mv' | 'usp' | 'niz' | 'zbr' | 'odu' | 'raz' | 'nep' | 'dva'
  | 'pzb' | 'poo' | 'veza' | 'jed' | 'nej'
  /** Priroda i društvo, Prošlost moje domovine: the four lessons. */
  | 'dom' | 'kra' | 'eur' | 'svj'
  /** Podatci i vjerojatnost. */
  | 'tab' | 'gra' | 'vje' | 'vrj'
  /** Kut, krug i trokut. */
  | 'kut' | 'kru' | 'tro' | 'ops';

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

/** A two-column table; a `null` value is the missing one, drawn as "?". `mark` = the row to highlight (lesson). */
export interface TableVisual { type: 'dataTable'; title: string; head: [string, string]; rows: { label: string; value: number | null }[]; mark?: number }
/** A bar chart: an axis from 0 to `steps` × `step` with a line per step and a number on every SECOND line. `mark` = the bar to highlight. */
export interface BarsVisual { type: 'bars'; title: string; step: number; steps: number; bars: { label: string; value: number }[]; mark?: number }
export type BallColor = 'crvena' | 'plava' | 'zelena' | 'žuta';
export interface BagVisual { type: 'bag'; balls: { color: BallColor; count: number }[] }

/** One drawn angle: its opening and the direction of its first leg in degrees (counterclockwise), and how long the legs are drawn. */
export interface Angle { deg: number; rot: number; legs: [number, number]; right?: boolean }
/** Points are in the picture's own units, y upwards: for an angle from its vertex, for a circle from its centre with radius 1. */
export interface Point { label: string; x: number; y: number }
/** One to three angles; more than one are numbered 1, 2, 3. `names` writes V at the vertex and a, b at the legs. */
export interface AnglesVisual { type: 'angles'; angles: Angle[]; points?: Point[]; names?: boolean }
/** `fill`: a disc (krug), else only the line (kružnica). `radius`: its length on a grid of 1 cm squares. `spoke`: the radius S to T is drawn. */
export interface CircleVisual { type: 'circle'; fill: boolean; radius?: number; spoke?: boolean; center?: boolean; points?: Point[] }
/** Vertices A, B, C counterclockwise. `sides`: what is written at a, b, c. `mark`: the part to highlight, i = 0 for A or a. */
export interface TriangleVisual { type: 'triangle'; pts: [number, number][]; sides?: [string, string, string]; mark?: { part: 'vertex' | 'side' | 'angle'; i: number } }

export type Visual =
  | AnglesVisual | CircleVisual | TriangleVisual
  | TableVisual | BarsVisual | BagVisual
  | { type: 'big'; text: string; words?: boolean }
  | { type: 'placeCards'; values: number[] }
  | { type: 'digitCards'; digits: number[] }
  | { type: 'numberLine'; start: number; step: number; arrowAt: number }
  | { type: 'compare'; left: string; right: string };

export type Body =
  | { kind: 'blanks'; parts: (string | null)[]; answers: number[] }
  | { kind: 'mc'; options: string[]; correct: number; layout?: 'cmp' | 'wide' }
  /** `sep` joins the picked tiles when the answer is read out (default a space; ' → ' for putting things in order). */
  | { kind: 'tiles'; tiles: string[]; answer: string[]; sep?: string }
  | { kind: 'order'; items: number[]; dir: 'asc' | 'desc' }
  | { kind: 'pv'; answer: number }
  | ColumnBody;

/**
 * Written addition or subtraction in columns, as in the exercise book. Everything is indexed RIGHT TO LEFT:
 * index 0 = units, 1 = tens, ... The grid has `carries.length` columns (the widest of the operands and the answer, at most 7).
 * `carries[p]` is the small digit written ABOVE column p, or null when none is needed:
 *  - '+': the carry (always 1) that column p - 1 passes on to column p;
 *  - '-': the borrow shown as the REDUCED top digit. When column p - 1 borrows, the top digit of column p is crossed out and the
 *    smaller one written above it (7 becomes 6; a 0 that lends on becomes 9). Column p - 1 itself just reads "10 + its top digit".
 * The marks are optional help for the pupil: a wrong or missing one is never an error by itself, only a clue for the diagnosis.
 */
export interface ColumnBody { kind: 'column'; op: '+' | '-'; rows: [number, number]; answer: number; carries: (number | null)[] }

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
  /** Reading a table or a chart: the index of the row or bar the task asks about. */
  look?: number;
  /** Fact questions: which way of asking the fact this is, so "Sad ti!" asks it another way. */
  variant?: number;
  /** Set on a review question: the id of the old mistake it brings back. */
  review?: string;
}

export type Response =
  | { kind: 'blanks'; values: string[] }
  | { kind: 'mc'; choice: number | null }
  | { kind: 'tiles'; picked: number[] }
  | { kind: 'order'; picked: number[] }
  | { kind: 'pv'; cells: string[] }
  /** `digits[p]` is the result digit of column p, `carries[p]` the small mark above it ('' = nothing). Right to left, like the body. */
  | { kind: 'column'; digits: string[]; carries: string[] };
