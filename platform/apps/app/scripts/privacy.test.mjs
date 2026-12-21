import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CONTACT_PLACEHOLDER, PRIVACY, forScreen, toMarkdown } from '../src/content/privacy.ts';

// The Markdown copies live in Simon's docs folder, which is not part of this repo; without them that one test is skipped.
const legalDir = new URL('../../../docs/legal/', import.meta.url);
const skipDocs = existsSync(legalDir) ? false : 'docs/legal is not in this repo';
const doc = (f) => readFileSync(new URL(`../../../docs/legal/${f}`, import.meta.url), 'utf8');

test('the Markdown policies match the in-app text (run pnpm --filter @sokrat/app privacy:docs after editing)', { skip: skipDocs }, () => {
  assert.equal(doc('politika-privatnosti.md'), toMarkdown(PRIVACY.hr));
  assert.equal(doc('privacy-policy.md'), toMarkdown(PRIVACY.en));
});

test('both languages have the same sections and the same contact blocks', () => {
  const shape = (p) => p.sections.map((s) => s.blocks.map((b) => ('ul' in b ? `ul${b.ul.length}` : b.contact ? 'contact' : 'p')).join(','));
  assert.deepEqual(shape(PRIVACY.hr), shape(PRIVACY.en));
});

test('without a contact email the contact blocks vanish; with one the placeholder is filled', () => {
  for (const lang of ['hr', 'en']) {
    const none = JSON.stringify(forScreen(PRIVACY[lang], null));
    assert.ok(!none.includes(CONTACT_PLACEHOLDER) && !none.includes('KONTAKT'));
    const some = JSON.stringify(forScreen(PRIVACY[lang], 'a@b.hr'));
    assert.ok(some.includes('a@b.hr') && !some.includes(CONTACT_PLACEHOLDER));
  }
});

test('no wording the stores reject', () => {
  const all = JSON.stringify(PRIVACY).toLowerCase();
  // Merlin was banned here while it was dev-only; since the closed beta (DECISIONS.md, 2026-11-26) testers can turn it on,
  // so the policy has to describe it. "beta" stays banned: the store-facing text says "zatvoreno testiranje".
  for (const w of ['beta', 'uskoro', 'coming soon']) assert.ok(!all.includes(w), w);
});
