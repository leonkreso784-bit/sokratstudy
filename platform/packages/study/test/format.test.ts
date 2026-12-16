import { describe, expect, it } from 'vitest';
import { deriveCardId, importSubject, validateSubject } from '../src';

const cat = (over: Record<string, unknown> = {}) => ({
  a: {
    title: 'A',
    flashcards: [{ question: 'Q1', answer: 'A1' }],
    quiz: [{ question: 'Q2', options: ['x', 'y'], correct: 1 }],
    fillBlanks: [{ sentence: 'Foo ___ bar', answer: 'baz' }],
    ...over,
  },
});

describe('validateSubject', () => {
  it('accepts a minimal subject and counts items', () => {
    const v = validateSubject(cat());
    expect(v).toMatchObject({ ok: true, counts: { categories: 1, flash: 1, quiz: 1, fill: 1, items: 3 } });
  });
  it('accepts the web app shape (name instead of title, learn object, extra keys) and the {subject, categories} wrapper', () => {
    const web = { a: { id: 'x', name: 'A', icon: 'fa-x', color: '#fff', learn: { title: 'L', content: '<p>x</p>', image: null } } };
    expect(validateSubject(web).ok).toBe(true);
    expect(validateSubject({ subject: 'S', categories: cat() }).ok).toBe(true);
  });
  it('rejects non-objects and categories without a title', () => {
    expect(validateSubject(null).ok).toBe(false);
    expect(validateSubject([]).ok).toBe(false);
    expect(validateSubject({ a: { flashcards: [] } }).errors[0]).toMatchObject({ path: 'a.title' });
  });
  it('quiz: options 2..6 and correct index in range', () => {
    const bad = (options: unknown, correct: unknown) => validateSubject(cat({ quiz: [{ question: 'q', options, correct }] }));
    expect(bad(['x'], 0).ok).toBe(false);
    expect(bad(['1', '2', '3', '4', '5', '6', '7'], 0).ok).toBe(false);
    expect(bad(['1', '2', '3', '4', '5', '6'], 5).ok).toBe(true);
    expect(bad(['x', 'y'], 2).errors[0]).toMatchObject({ path: 'a.quiz[0].correct' });
    expect(bad(['x', 'y'], -1).ok).toBe(false);
    expect(bad(['x', 'y'], 0.5).ok).toBe(false);
  });
  it('fill: sentence needs a blank, answers must be strings', () => {
    const f = (item: object) => validateSubject(cat({ fillBlanks: [item] }));
    expect(f({ sentence: 'no blank', answer: 'x' }).ok).toBe(false);
    expect(f({ sentence: 'a _______ b', answer: 'x', answers: ['y', 'z'], hint: 'h' }).ok).toBe(true);
    expect(f({ sentence: 'a ___', answer: 'x', answers: [1] }).ok).toBe(false);
  });
  it('answer length: 300 is fine, 301 warns, 500 passes, 501 fails (trimmed)', () => {
    const ans = (n: number, pad = '') => validateSubject(cat({ flashcards: [{ question: 'q', answer: pad + 'x'.repeat(n) + pad }] }));
    expect(ans(300)).toMatchObject({ ok: true, warnings: [] });
    expect(ans(301).warnings).toHaveLength(1);
    expect(ans(500).ok).toBe(true);
    expect(ans(501).ok).toBe(false);
    expect(ans(500, '   ').ok).toBe(true);
  });
  it('src {file, page} and chapter', () => {
    const s = (src: unknown) => validateSubject(cat({ flashcards: [{ question: 'q', answer: 'a', src, chapter: 'Uvod' }] }));
    expect(s({ file: '2 Uloge.pdf', page: 9 }).ok).toBe(true);
    expect(s({ file: '2 Uloge.pdf' }).ok).toBe(true);
    expect(s({ page: 9 }).ok).toBe(false);
    expect(s({ file: 'x', page: -1 }).ok).toBe(false);
  });
  it('duplicate authored ids are an error', () => {
    const v = validateSubject(cat({ flashcards: [{ id: 'k', question: 'a', answer: 'b' }, { id: 'k', question: 'c', answer: 'd' }] }));
    expect(v.ok).toBe(false);
    expect(v.errors[0]!.message).toMatch(/duplicate id/);
  });
  it('requires empty text to fail', () => {
    expect(validateSubject(cat({ flashcards: [{ question: '  ', answer: 'a' }] })).ok).toBe(false);
  });
});

describe('card ids', () => {
  it('uses the authored id', () => {
    const r = importSubject(cat({ flashcards: [{ id: 'agrq0w', question: 'q', answer: 'a' }] }), 'c1');
    expect(r.deck!.cards[0]!.id).toBe('agrq0w');
  });
  it('derives a stable id from course+category+kind+question', () => {
    const a = importSubject(cat(), 'c1').deck!.cards.map((c) => c.id);
    const b = importSubject(cat(), 'c1').deck!.cards.map((c) => c.id);
    expect(a).toEqual(b);
    expect(new Set(a).size).toBe(3);
    expect(a[0]).toBe(deriveCardId('c1', 'a', 'flash', 'Q1'));
    expect(deriveCardId('c1', 'a', 'flash', '  Q1  ')).toBe(deriveCardId('c1', 'a', 'flash', 'Q1'));
    expect(deriveCardId('c2', 'a', 'flash', 'Q1')).not.toBe(a[0]);
    expect(deriveCardId('c1', 'b', 'flash', 'Q1')).not.toBe(a[0]);
    expect(deriveCardId('c1', 'a', 'fill', 'Q1')).not.toBe(a[0]);
  });
  it('keeps ids unique when the same question repeats', () => {
    const r = importSubject(cat({ flashcards: [{ question: 'same', answer: '1' }, { question: 'same', answer: '2' }] }), 'c1');
    const ids = r.deck!.cards.filter((c) => c.kind === 'flash').map((c) => c.id);
    expect(new Set(ids).size).toBe(2);
  });
  it('quiz card answer is the correct option; fill card carries answers and hint; src and chapter pass through', () => {
    const r = importSubject(
      cat({
        flashcards: [{ question: 'q', answer: 'a', src: { file: 'f.pdf', page: 3 }, chapter: 'C' }],
        quiz: [{ question: 'q', options: ['no', 'yes'], correct: 1 }],
        fillBlanks: [{ sentence: 's ___', answer: 'x', answers: ['y'], hint: 'h' }],
      }),
      'c1',
    );
    const [f, q, b] = r.deck!.cards;
    expect(f).toMatchObject({ kind: 'flash', src: { file: 'f.pdf', page: 3 }, chapter: 'C' });
    expect(q).toMatchObject({ kind: 'quiz', answer: 'yes', correct: 1, options: ['no', 'yes'] });
    expect(b).toMatchObject({ kind: 'fill', question: 's ___', answers: ['y'], hint: 'h' });
  });
});

describe('undash', () => {
  it('removes em and en dashes from display text', async () => {
    const { undash } = await import('../src/format');
    expect(undash('cjelinu — sklop dijelova')).toBe('cjelinu, sklop dijelova');
    expect(undash('str. 5–10')).toBe('str. 5-10');
    expect(undash('1990 – 2000')).toBe('1990-2000');
    expect(undash('— prva stavka\n— druga')).toBe('prva stavka\ndruga');
    expect(undash('kraj —')).toBe('kraj');
    expect(undash('bez crtica')).toBe('bez crtica');
  });
  it('keeps card ids from the original text', async () => {
    const { normalizeSubject } = await import('../src/format');
    const a = normalizeSubject({ c: { title: 'A — B', flashcards: [{ question: 'Što je X — Y?', answer: 'Z — W' }] } }, 'k');
    const b = normalizeSubject({ c: { title: 'A', flashcards: [{ question: 'Što je X — Y?', answer: 'Z' }] } }, 'k');
    expect(a.cards[0]!.id).toBe(b.cards[0]!.id);
    expect(a.cards[0]!.question).toBe('Što je X, Y?');
    expect(a.categories[0]!.title).toBe('A, B');
  });
});
