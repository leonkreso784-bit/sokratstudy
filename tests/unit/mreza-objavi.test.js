/* eslint-disable no-console */
// ===== Node unit test za čistu logiku js/mreza-objavi.js (MREŽA 2/4) =====
// Pokreni: node tests/unit/mreza-objavi.test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { failed++; console.error('  ✗ ' + name + '\n      ' + e.message); }
}
const rd = (p) => fs.readFileSync(path.join(__dirname, '..', '..', p), 'utf8');

const win = {};
new Function('window', rd('js/mreza-objavi.js'))(win);
const O = win.SokratObjave._;

console.log('\n=== mreža: objava ===\n');

test('kod greške: baza „kod: tekst", Edge {error}, mreža i rok', () => {
  assert.strictEqual(O.kodGreske({ message: 'objava_limit: najviše 5 objava u 24 sata' }), 'objava_limit');
  assert.strictEqual(O.kodGreske(new Error('priprema_pala')), 'priprema_pala');
  assert.strictEqual(O.kodGreske({ error: 'node_denied' }), 'node_denied');
  assert.strictEqual(O.kodGreske(new Error('rok')), 'mreza');
  assert.strictEqual(O.kodGreske({ message: 'TypeError: Failed to fetch' }), 'mreza');
});

test('svaki kod pokazuje na ključ koji postoji u rječniku', () => {
  const rjecnik = rd('js/i18n.js');
  const nema = Object.values(O.GRESKE).concat('mreza.objavi.errOpca').filter((k) => rjecnik.indexOf("'" + k + "':") === -1);
  assert.deepStrictEqual(nema, []);
});

test('svaki imenovani kod iz SQL-a i Edge funkcije ima svoju poruku', () => {
  ['objava_nadimak', 'objava_zabrana', 'objava_predmet', 'objava_uklonjena', 'objava_prazna', 'objava_prevelika', 'objava_opis',
    'objava_slike', 'objava_poveznice', 'objava_limit', 'objava_nije_materijal', 'node_denied', 'node_deleted', 'auth_required',
    'ai_token_forbidden'].forEach((k) => assert.ok(O.GRESKE[k], k));
});

test('pretraga predmeta: bez dijakritika, sve riječi, i po smjeru', () => {
  const p = [{ ime: 'Računovodstvo', smjer: 'Menadžment', fakultet: 'FMTU' }, { ime: 'Marketing', smjer: 'Pravo', fakultet: 'PFRI' }];
  assert.strictEqual(O.filtriraj(p, 'racun').length, 1);
  assert.strictEqual(O.filtriraj(p, 'market pfri')[0].ime, 'Marketing');
  assert.strictEqual(O.filtriraj(p, 'menadzment')[0].ime, 'Računovodstvo');
  assert.strictEqual(O.filtriraj(p, '').length, 2);
  assert.strictEqual(O.filtriraj(p, 'xyz').length, 0);
});

test('sažetak: video blok bilo gdje u sadržaju = vanjski sadržaj (isto pravilo kao SQL)', () => {
  const s = (blok) => O.sazmi({ a: { learn: { blocks: [{ type: 'callout', nested: [blok] }] } } }).vanjske;
  assert.strictEqual(s({ type: 'video', videoId: 'dQw4w9WgXcQ' }), true);
  assert.strictEqual(s({ type: 'paragraph', text: 'video' }), false);
});

console.log('\nmreža objava: ' + passed + ' prošlo, ' + failed + ' palo\n');
process.exit(failed ? 1 : 0);
