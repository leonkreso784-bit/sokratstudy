import { describe, expect, it } from 'vitest';
import { checkAnswer, nextQueue, suggestRating, type Card } from '../src';

const base = { courseId: 'c', category: 'k' } as const;
const quiz: Card = { ...base, id: 'c::q', kind: 'quiz', question: 'Q?', answer: 'B', options: ['A', 'B', 'C'], correct: 1 };
const fill: Card = { ...base, id: 'c::f', kind: 'fill', question: 'Mreža ima ___.', answer: 'Čvorište', answers: ['čvor'] };
const flash: Card = { ...base, id: 'c::a', kind: 'flash', question: 'Q?', answer: 'A' };

describe('checkAnswer', () => {
  it('quiz compares the option index', () => {
    expect(checkAnswer(quiz, 1)).toBe(true);
    expect(checkAnswer(quiz, 0)).toBe(false);
  });
  it('fill uses matchFill: diacritics, alternatives', () => {
    expect(checkAnswer(fill, 'cvoriste')).toBe(true);
    expect(checkAnswer(fill, ' ČVOR. ')).toBe(true);
    expect(checkAnswer(fill, 'sabirnica')).toBe(false);
    expect(checkAnswer(fill, '')).toBe(false);
  });
  it('flash never auto-checks; wrong input types are false', () => {
    expect(checkAnswer(flash, 'A')).toBe(false);
    expect(checkAnswer(quiz, 'B')).toBe(false);
    expect(checkAnswer(fill, 3)).toBe(false);
  });
});

describe('suggestRating', () => {
  it('quiz and fill: wrong 1, right 3', () => {
    expect(suggestRating('quiz', false)).toBe(1);
    expect(suggestRating('quiz', true)).toBe(3);
    expect(suggestRating('fill', false)).toBe(1);
    expect(suggestRating('fill', true, true)).toBe(2);
    expect(suggestRating('fill', false, true)).toBe(1);
    expect(suggestRating('fill', true)).toBe(3);
  });
  it('flash and unknown result give null', () => {
    expect(suggestRating('flash', null)).toBeNull();
    expect(suggestRating('flash', true)).toBeNull();
    expect(suggestRating('quiz', null)).toBeNull();
  });
});

describe('nextQueue', () => {
  it('drops the graded card from the front and keeps order', () => {
    expect(nextQueue(['b', 'c'], ['b', 'c'], 'a')).toEqual(['b', 'c']);
  });
  it('appends new ids (a card graded Opet comes back) at the end, never immediately', () => {
    expect(nextQueue(['b', 'c'], ['b', 'c', 'a'], 'a')).toEqual(['b', 'c', 'a']);
  });
  it('shows another card first when the graded one would be next and another exists', () => {
    expect(nextQueue([], ['a'], 'a')).toEqual(['a']);
    expect(nextQueue(['b'], ['a', 'b'], 'a')).toEqual(['b', 'a']);
  });
  it('drops ahead ids the store no longer queues', () => {
    expect(nextQueue(['b', 'c'], ['c'], 'a')).toEqual(['c']);
  });
  it('is empty when the store has nothing left', () => {
    expect(nextQueue(['b'], [], 'a')).toEqual([]);
  });
});
