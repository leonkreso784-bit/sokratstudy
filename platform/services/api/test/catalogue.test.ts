import { describe, expect, it } from 'vitest';
import { deckVersion } from '@sokrat/study';
import { build } from '../scripts/build-catalogue';
import bundled from '../../../apps/app/assets/decks/business-informatics-hr/businessInformaticsHrM1.json';

describe('catalogue build on the real content', () => {
  const { catalogue, files, failures } = build();
  const courses = catalogue.institutions.flatMap((i) => i.programmes.flatMap((p) => p.courses));
  it('validates every lesson', () => {
    expect(failures).toEqual([]);
    expect(files.size).toBeGreaterThanOrEqual(144);
  });
  it('one file per course id, every listed course has a file', () => {
    for (const c of courses) expect(files.has(c.id), c.id).toBe(true);
    expect(new Set(courses.map((c) => c.id)).size).toBe(files.size);
  });
  it('ids are safe file names and never contain the card id separator', () => {
    for (const c of courses) expect(c.id).toMatch(/^[a-z0-9-]+$/);
  });
  it('the bundled Poslovna informatika course keeps its id and version', () => {
    const c = courses.find((x) => x.id === 'fmtu-pi-m1')!;
    expect(c.version).toBe(deckVersion(JSON.stringify(bundled)));
  });
});

describe('Merlin links in the catalogue', () => {
  const { catalogue } = build();
  it('are optional, and well formed when present', () => {
    for (const i of catalogue.institutions) {
      if (i.merlinCategoryIds) expect(i.merlinCategoryIds.every((n) => Number.isInteger(n) && n > 0)).toBe(true);
      for (const c of i.programmes.flatMap((p) => p.courses)) if (c.isvu) expect(c.isvu.every((x) => /^\d+$/.test(x))).toBe(true);
    }
  });
});
