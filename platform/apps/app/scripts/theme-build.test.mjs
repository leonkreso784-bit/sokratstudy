import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { buildTokens } from './theme-build.mjs';

// The design tokens live in Simon's design folder, which is not part of this repo (platform/ only carries the code).
// When the file is absent these tests are skipped, not silently passed.
const dtcgUrl = new URL('../../../designs/tokens/tokens.dtcg.json', import.meta.url);
const skip = existsSync(dtcgUrl) ? false : 'designs/tokens/tokens.dtcg.json is not in this repo';
const t = skip ? null : buildTokens(JSON.parse(readFileSync(dtcgUrl, 'utf8')));

test('palette pairing', { skip }, () => {
  assert.equal(t.light.primary, '#37457f');
  assert.equal(t.dark.primary, '#9aa8ea');
  assert.equal(t.dark.primaryFill, '#5a6bc4');
  assert.equal(t.light.primaryFill, '#37457f');
  assert.equal(t.light.primaryPressed, '#2b3664');
  assert.equal(t.dark.primaryPressed, '#4a5ab0');
  assert.equal(t.light.background, '#f2f2f7');
  assert.equal(t.dark.surface, '#1c1c1e');
  assert.equal(t.light.urgent, '#c8202f');
  assert.equal(t.dark.urgent, '#ff6b6b');
});

test('light and dark have identical keys', { skip }, () => {
  assert.deepEqual(Object.keys(t.light), Object.keys(t.dark));
  assert.equal(Object.keys(t.light).length, 12);
});

test('space, radius, type', { skip }, () => {
  assert.deepEqual(Object.keys(t.space), ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', 'tap']);
  assert.deepEqual(Object.keys(t.radius), ['badge', 'field', 'card', 'full']);
  assert.deepEqual(t.type.largeTitle, { size: 34, weight: '700' });
  assert.deepEqual(t.type.caption2, { size: 11, weight: '600' });
  assert.deepEqual(Object.keys(t.type), ['largeTitle', 'title', 'title2', 'title3', 'headline', 'body', 'subheadline', 'footnote', 'caption', 'caption2']);
});
