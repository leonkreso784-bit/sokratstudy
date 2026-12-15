/** Sokrat content format (docs/study/CARD-FORMAT.md): subject = object of categories. */

export interface Src {
  file: string;
  page?: number;
}

/** Fields every authored item may carry. `id`, `src` and `chapter` are Sokrat Study additions, ignored by the web app. */
export interface ItemExtras {
  id?: string;
  src?: Src;
  chapter?: string;
}

export interface Flashcard extends ItemExtras {
  question: string;
  answer: string;
  explanation?: string;
}

export interface QuizItem extends ItemExtras {
  question: string;
  options: string[];
  /** 0-based index into options */
  correct: number;
  explanation?: string;
}

export interface FillBlank extends ItemExtras {
  /** contains at least one run of underscores (`___`) */
  sentence: string;
  answer: string;
  answers?: string[];
  hint?: string;
}

export interface LearnNote {
  title?: string;
  /** HTML as authored by Sokrat Study */
  content: string;
  image?: string | null;
}

export interface Category {
  /** the web app uses `name`; both are accepted */
  title?: string;
  name?: string;
  learn?: LearnNote | string;
  flashcards?: Flashcard[];
  quiz?: QuizItem[];
  fillBlanks?: FillBlank[];
  [extra: string]: unknown;
}

export type Subject = Record<string, Category>;

export type CardKind = 'flash' | 'quiz' | 'fill';

/** One normalized, schedulable card. */
export interface Card {
  /** stable: authored `id`, else deterministic hash */
  id: string;
  courseId: string;
  category: string;
  kind: CardKind;
  /** flash: question; quiz: question; fill: the sentence with blanks */
  question: string;
  /** flash: answer; quiz: the correct option text; fill: the main answer */
  answer: string;
  explanation?: string;
  options?: string[];
  correct?: number;
  answers?: string[];
  hint?: string;
  src?: Src;
  chapter?: string;
}

export interface DeckNote {
  category: string;
  title?: string;
  content: string;
}

export interface Deck {
  courseId: string;
  title?: string;
  categories: { key: string; title: string }[];
  cards: Card[];
  notes: DeckNote[];
}

export interface Issue {
  path: string;
  message: string;
}
