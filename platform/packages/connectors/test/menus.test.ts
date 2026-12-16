import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseMenuPage, menuAgeDays, splitLine, sentenceCaseHr } from '../src/menus';

const dir = join(import.meta.dirname, 'fixtures/menus');
const load = (f: string) => readFileSync(join(dir, f), 'utf8');

describe('parseMenuPage on the 11 Nov 2026 snapshot', () => {
  it('Restoran Mini: lunch and dinner with sections and lines', () => {
    const p = parseMenuPage(load('43-2026-11-11.html'));
    expect(p.name).toBe('Restoran Mini');
    expect(p.blocks.map((b) => [b.meal, b.date, b.notCreated])).toEqual([
      ['rucak', '2026-11-10', false],
      ['vecera', '2026-11-10', false],
    ]);
    const lunch = p.blocks[0]!;
    expect(lunch.sections.map((s) => s.title)).toEqual(['MENI 1', 'MENI 2', 'MENI 3 (VEGE)', 'PRILOG', 'SLOBODNA PRODAJA']);
    expect(lunch.sections[0]!.lines.map((l) => l.hr)).toEqual([
      'JUHA OD JUNEĆEG MESA', 'KUHANA JUNETINA', 'PIRE KRUMPIR', 'ZELENA SALATA', 'KRUH (3ŠNITE)', 'VOĆNI JOGURT',
    ]);
  });
  it('Restoran Kampus: lunch not created yet, dinner present', () => {
    const p = parseMenuPage(load('42-2026-11-11.html'));
    expect(p.blocks[0]).toMatchObject({ meal: 'rucak', notCreated: true, sections: [] });
    expect(p.blocks[1]!.meal).toBe('vecera');
    expect(p.blocks[1]!.sections[0]!.lines[0]).toEqual({ raw: 'JUHA OD GLJIVA - MUSHROOM SOUP', hr: 'JUHA OD GLJIVA', en: 'MUSHROOM SOUP' });
  });
  it('Bistro Mul is the only one dated today; Bistro Riteh is 8 days old', () => {
    const today = '2026-11-11';
    const age = (f: string) => menuAgeDays(parseMenuPage(load(f)).blocks[0]!.date, today);
    expect(age('44-2026-11-11.html')).toBe(0);
    expect(age('41-2026-11-11.html')).toBe(1);
    expect(age('46-2026-11-11.html')).toBe(8);
  });
  it('keeps source typos and never invents prices or hours', () => {
    const p = parseMenuPage(load('47-2026-11-11.html'));
    const all = p.blocks.flatMap((b) => b.sections.flatMap((s) => s.lines.map((l) => l.raw)));
    expect(all).toContain('PEČENII KRUMPIR');
    expect(JSON.stringify(p)).not.toMatch(/€|radno vrijeme/i);
  });
});

describe('every saved page parses', () => {
  const files = readdirSync(dir).filter((f) => f.endsWith('.html'));
  it.each(files)('%s', (f) => {
    const p = parseMenuPage(load(f));
    expect(p.name).toBeTruthy();
    expect(p.blocks.length).toBeGreaterThan(0);
    for (const b of p.blocks) {
      expect(b.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(b.notCreated || b.sections.length > 0).toBe(true);
    }
  });
  it('parses all of them fast enough for a phone (rough budget)', () => {
    const htmls = files.map(load);
    const t0 = performance.now();
    for (let i = 0; i < 10; i++) htmls.forEach(parseMenuPage);
    const perPage = (performance.now() - t0) / (10 * htmls.length);
    console.log(`menu parse: ${perPage.toFixed(2)} ms per page (Node; Hermes is slower)`);
    expect(perPage).toBeLessThan(50);
  });
});

describe('helpers', () => {
  it('splits HR-EN only when the English half is plain ASCII', () => {
    expect(splitLine('PIRE KROMPIR-MASHED POTATO')).toMatchObject({ hr: 'PIRE KROMPIR', en: 'MASHED POTATO' });
    expect(splitLine('ŠPAGETI ˝BOLOGNESE˝-PASTA ˝BOLOGNESE˝').en).toBeUndefined();
    expect(splitLine('KILER PLOŠKA/QU BUENO').en).toBeUndefined();
  });
  it('sentence-cases Croatian', () => {
    expect(sentenceCaseHr('JUHA OD ŠPAROGA')).toBe('Juha od šparoga');
    expect(sentenceCaseHr('ĐUVEČ')).toBe('Đuveč');
  });
});
