/* eslint-disable no-console */
// ===== Koje zajednice nastaju iz kataloga (scripts/lib/mreza-zajednice.js) =====
// Pokreni: node tests/unit/mreza-zajednice.test.js  (uključeno u `npm run test:unit`)

const fs = require('fs');
const path = require('path');
const { FORMAT, idZajednica } = require('../../scripts/lib/mreza-zajednice.js');
const { SokratCatalog } = require('../../data/catalog.js');

let passed = 0;
let failed = 0;
function test(ime, fn) {
  try { fn(); passed++; console.log('  ✓ ' + ime); }
  catch (e) { failed++; console.error('  ✗ ' + ime + '\n      ' + e.message); }
}
function tvrdi(uvjet, poruka) { if (!uvjet) throw new Error(poruka); }

console.log('\n=== mreža: zajednice iz kataloga ===\n');

test('krivi format ide u `nevaljani`, duplikat se broji jednom', () => {
  const r = idZajednica({ all: () => ['te2', 'te2', 'A-veliko', '-crtica', 'x', 'a'.repeat(61), 'ab_c', 'b2'].map((id) => ({ id })) });
  tvrdi(JSON.stringify(r.valjani) === '["b2","te2"]', 'valjani: ' + JSON.stringify(r.valjani));
  tvrdi(r.nevaljani.length === 5, 'nevaljani: ' + JSON.stringify(r.nevaljani));
});

test('format je isti izraz kao CHECK u supabase/m2-objave.sql', () => {
  const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'supabase', 'm2-objave.sql'), 'utf8');
  tvrdi(sql.includes("check (subject_id ~ '" + FORMAT.source + "')"), 'CHECK u SQL-u se razišao s FORMAT: ' + FORMAT.source);
});

test('pravi katalog: svi predmeti prolaze i nijedan se ne gubi', () => {
  const svi = SokratCatalog.all();
  const r = idZajednica(SokratCatalog);
  tvrdi(svi.length > 0, 'katalog je prazan — mjera ne mjeri ništa');
  tvrdi(r.nevaljani.length === 0, 'ne prolaze format: ' + r.nevaljani.join(', '));
  tvrdi(r.valjani.length === svi.length, `${r.valjani.length} zajednica za ${svi.length} predmeta`);
});

console.log(`\n${failed ? '❌' : '✅'} ${passed}/${passed + failed} prošlo`);
process.exit(failed ? 1 : 0);
