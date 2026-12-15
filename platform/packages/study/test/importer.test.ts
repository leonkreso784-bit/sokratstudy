import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { extractObjectLiteral, importDeck, parseSokratJs } from '../src';

const fx = (name: string) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');

describe('parseSokratJs', () => {
  it.each([
    ['window.x = {"a": 1};', 1],
    ['const x = {a: 1};\nif (typeof window !== "undefined") { window.x = x; }', 1],
    ['var x = { a: 1, };', 1],
    ['export default { a: 1 }', 1],
    ['// comment\nwindow.someName = { a: 1 /* c */ }', 1],
  ])('reads %j', (src, a) => {
    expect((parseSokratJs(src) as { a: number }).a).toBe(a);
  });
  it('handles braces, quotes and escapes inside strings', () => {
    const o = parseSokratJs(`window.x = { a: "}{ \\" ] // not a comment", b: 'it\\'s', c: [1, -2.5e1, true, null] };`) as Record<string, unknown>;
    expect(o).toEqual({ a: '}{ " ] // not a comment', b: "it's", c: [1, -25, true, null] });
  });
  it.each([
    ['call', 'window.x = { a: require("fs").readFileSync("/etc/passwd") }'],
    ['iife', 'window.x = { a: (() => 1)() }'],
    ['function', 'window.x = { a: function () { return 1 } }'],
    ['template', 'window.x = { a: `${process.env.HOME}` }'],
    ['free identifier', 'window.x = { a: process }'],
    ['spread', 'window.x = { ...other }'],
    ['assignment', 'window.x = { a: b = 1 }'],
    ['unbalanced', 'window.x = { a: 1 '],
    ['no assignment', 'console.log(1)'],
  ])('refuses code: %s', (_n, src) => {
    expect(() => parseSokratJs(src)).toThrow();
  });
  it('extractObjectLiteral returns only the literal', () => {
    expect(extractObjectLiteral('const q = {a: [1, {b: 2}]}; foo()')).toBe('{a: [1, {b: 2}]}');
  });
});

describe('importDeck', () => {
  it('imports plain JSON (the {subject, categories} wrapper)', () => {
    const r = importDeck(fx('fmtu-poslovna-informatika-sample.json'), { courseId: 'fmtu-pi' });
    expect(r.ok).toBe(true);
    expect(r.deck!.title).toBe('Poslovna informatika (FMTU, 1. kolokvij)');
    expect(r.deck!.cards).toHaveLength(60);
    expect(r.deck!.cards.filter((c) => c.kind === 'flash')).toHaveLength(24);
    expect(r.deck!.cards.filter((c) => c.kind === 'quiz')).toHaveLength(18);
    expect(r.deck!.cards.filter((c) => c.kind === 'fill')).toHaveLength(18);
    expect(r.deck!.categories).toHaveLength(6);
    expect(new Set(r.deck!.cards.map((c) => c.id)).size).toBe(60);
  });
  it('imports the real public Sokrat data file (window.x / const x, with learn notes)', () => {
    const r = importDeck(fx('business-informatics-hr-midterm-1.js'), { courseId: 'bi-hr' });
    expect(r.errors).toEqual([]);
    expect(r.deck!.cards).toHaveLength(105);
    expect(r.deck!.categories).toHaveLength(6);
    expect(r.deck!.notes).toHaveLength(6);
    expect(r.deck!.cards[0]).toMatchObject({ id: 'agrq0w', kind: 'flash', question: 'Što je sustavni pristup?' });
    for (const c of r.deck!.cards) {
      expect(c.question.length).toBeGreaterThan(0);
      if (c.kind === 'quiz') expect(c.options).toContain(c.answer);
    }
  });
  it('reports parse and validation problems instead of throwing', () => {
    expect(importDeck('window.x = { a: process.exit(1) }', { courseId: 'c' })).toMatchObject({ ok: false });
    expect(importDeck('{"a": {"flashcards": []}}', { courseId: 'c' }).errors[0]!.path).toBe('a.title');
    expect(importDeck('{bad json', { courseId: 'c', format: 'json' }).ok).toBe(false);
  });
});
