#!/usr/bin/env node
'use strict';
/**
 * check:practice — js/vendor/practice-engine.js se ne smije tiho razlikovati od izvora.
 *
 * ZAŠTO: stranica nema build-korak (CLAUDE.md), pa je paket vježbi `platform/packages/practice`
 * zapakiran esbuildom u JEDAN ES modul koji se commita kao vendorana biblioteka. Ručna izmjena
 * izvora bez ponovnog pakiranja (ili obrnuto, ručna izmjena generirane datoteke) znači da
 * produkcija vrti drugačiji kod od onog koji testovi pokrivaju.
 *
 * KAKO: zaglavlje generirane datoteke nosi `source hash` = sha256 nad izvornim datotekama
 * (isti algoritam kao `platform/packages/practice/build.mjs`). Ova brana ga računa iznova i
 * uspoređuje, bez esbuilda i bez `pnpm install` (CI ovog repoa ne instalira `platform/`).
 * Puna usporedba bajt-po-bajt (ponovno pakiranje) je `pnpm -r test` u `platform/`
 * (test skripta paketa završava s `build.mjs --check`).
 *
 * Ispravak kad pada: `cd platform && pnpm --filter @sokrat/practice build`, pa commit.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const PKG = path.join(ROOT, 'platform', 'packages', 'practice');
const OUT = path.join(ROOT, 'js', 'vendor', 'practice-engine.js');

function sourceHash() {
  const files = [];
  const walk = (d) => {
    const ents = fs.readdirSync(d, { withFileTypes: true })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const e of ents) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p); else files.push(p);
    }
  };
  walk(path.join(PKG, 'src'));
  const h = crypto.createHash('sha256');
  for (const f of files) {
    h.update(path.relative(PKG, f).split(path.sep).join('/')).update('\0').update(fs.readFileSync(f)).update('\0');
  }
  return h.digest('hex').slice(0, 16);
}

function fail(msg) { console.error('check:practice ✗ ' + msg); process.exit(1); }

if (!fs.existsSync(OUT)) fail('nema js/vendor/practice-engine.js (cd platform && pnpm --filter @sokrat/practice build)');
const head = fs.readFileSync(OUT, 'utf8').slice(0, 800);
if (!/GENERATED FILE, DO NOT EDIT BY HAND/.test(head)) fail('zaglavlje „GENERATED FILE" nedostaje u js/vendor/practice-engine.js');
const m = /source hash ([0-9a-f]{16})/.exec(head);
if (!m) fail('zaglavlje nema `source hash`');
const want = sourceHash();
if (m[1] !== want) {
  fail(`vendorana datoteka je za izvorom (zaglavlje ${m[1]}, izvor ${want}). `
    + 'Pokreni: cd platform && pnpm --filter @sokrat/practice build, pa commit js/vendor/practice-engine.js');
}
const cijelo = fs.readFileSync(OUT, 'utf8');
const t = /\/\* body hash ([0-9a-f]{16}) \*\/\n$/.exec(cijelo);
if (!t) fail('na kraju js/vendor/practice-engine.js nema `body hash` (cd platform && pnpm --filter @sokrat/practice build)');
const tijelo = cijelo.slice(0, cijelo.length - t[0].length);
if (crypto.createHash('sha256').update(tijelo).digest('hex').slice(0, 16) !== t[1]) {
  fail('js/vendor/practice-engine.js je mijenjan rukom (body hash se ne slaže). Pokreni: cd platform && pnpm --filter @sokrat/practice build');
}
console.log(`check:practice ✓ js/vendor/practice-engine.js prati izvor (hash ${want})`);
