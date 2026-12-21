import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveScheme, paletteFor, forcedScheme, normalizeTheme, contrast, NOC, THEME_PREFS } from '../src/theme/scheme.ts';
import { tokens } from '../src/theme/tokens.ts';

test('resolveScheme: sustav follows the phone, the rest force', () => {
  assert.equal(resolveScheme('sustav', 'dark'), 'dark');
  assert.equal(resolveScheme('sustav', 'light'), 'light');
  assert.equal(resolveScheme('sustav', null), 'light');
  assert.equal(resolveScheme('svjetlo', 'dark'), 'light');
  assert.equal(resolveScheme('tamno', 'light'), 'dark');
  assert.equal(resolveScheme('noc', 'light'), 'dark');
});

test('forcedScheme: sustav removes the override', () => {
  assert.equal(forcedScheme('sustav'), 'auto');
  assert.equal(forcedScheme('svjetlo'), 'light');
  assert.equal(forcedScheme('tamno'), 'dark');
  assert.equal(forcedScheme('noc'), 'dark');
});

test('normalizeTheme falls back to sustav', () => {
  assert.equal(normalizeTheme(''), 'sustav');
  assert.equal(normalizeTheme('zeleno'), 'sustav');
  for (const p of THEME_PREFS) assert.equal(normalizeTheme(p), p);
});

test('paletteFor leaves light and dark values untouched', () => {
  const l = paletteFor('light', 'svjetlo');
  const d = paletteFor('dark', 'tamno');
  for (const k of Object.keys(tokens.light)) assert.equal(l[k], tokens.light[k]);
  for (const k of Object.keys(tokens.dark)) assert.equal(d[k], tokens.dark[k]);
  assert.equal(d.raised, tokens.dark.surface);
  assert.equal(d.tertiary, tokens.dark.secondary);
  assert.equal(l.edge, 'transparent');
  assert.equal(paletteFor('dark', 'sustav').background, '#000000');
});

test('paletteFor noc swaps the Noć tones and keeps tint, fill, urgent', () => {
  const n = paletteFor('dark', 'noc');
  assert.deepEqual(
    [n.background, n.surface, n.raised, n.field, n.ink, n.secondary, n.tertiary, n.hairline],
    ['#090909', '#111112', '#1a1a1c', '#242427', '#f2f2f3', '#a8a8ad', '#828289', '#2a2a2c'],
  );
  assert.equal(n.primary, '#9aa8ea');
  assert.equal(n.primaryFill, '#5a6bc4');
  assert.equal(n.urgent, '#ff6b6b');
  assert.equal(n.edge, 'rgba(255,255,255,0.05)');
  // noc only applies in the dark scheme
  assert.equal(paletteFor('light', 'noc').background, tokens.light.background);
});

test('contrast function matches known values', () => {
  assert.ok(Math.abs(contrast('#000000', '#ffffff') - 21) < 1e-9);
  assert.ok(Math.abs(contrast('#777777', '#ffffff') - 4.48) < 0.01);
});

test('Noć text pairs keep 4.5:1', () => {
  for (const [fgName, fg] of [['ink', NOC.ink], ['secondary', NOC.secondary], ['tertiary', NOC.tertiary]]) {
    for (const [bgName, bg] of [['background', NOC.background], ['surface', NOC.surface], ['raised', NOC.raised]]) {
      assert.ok(contrast(fg, bg) >= 4.5, `${fgName} on ${bgName}: ${contrast(fg, bg).toFixed(2)}`);
    }
  }
  assert.ok(contrast(tokens.dark.primary, NOC.surface) >= 4.5, 'tint on surface');
  assert.ok(contrast(tokens.dark.urgent, NOC.surface) >= 4.5, 'urgent on surface');
});
