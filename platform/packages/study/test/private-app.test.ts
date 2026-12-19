import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { importDeck } from '../src';

/**
 * Lecturer-derived private set. NEVER copy it into the repo. Runs only when SOKRAT_PRIVATE_APP points to the file:
 *   SOKRAT_PRIVATE_APP=/path/to/_materials/sokrat-local/data/app/midterm-1.js pnpm --filter @sokrat/study test
 * Prints counts only, never content.
 */
const path = process.env.SOKRAT_PRIVATE_APP;

describe.skipIf(!path)('private APP set (env SOKRAT_PRIVATE_APP)', () => {
  it('imports and validates every item', () => {
    const r = importDeck(readFileSync(path!, 'utf8'), { courseId: 'private-app' });
    expect(r.errors).toEqual([]);
    expect(r.ok).toBe(true);
    const cards = r.deck!.cards;
    const by = { flash: 0, quiz: 0, fill: 0 };
    cards.forEach((c) => by[c.kind]++);
    console.log(`private APP: ${cards.length} items (flash ${by.flash}, quiz ${by.quiz}, fill ${by.fill}), ${r.warnings.length} warnings`);
    expect(cards.length).toBeGreaterThan(0);
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
  });
});
