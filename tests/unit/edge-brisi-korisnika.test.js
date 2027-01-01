/* eslint-disable no-console */
// ===== BRISANJE KORISNIKA S JEDNIM PONAVLJANJEM — `_shared/brisi-korisnika.ts`. BEZ mreže =====
// Pokreni: node tests/unit/edge-brisi-korisnika.test.js  (uključeno u `npm run test:unit`)

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const FUNKCIJE = path.join(__dirname, '..', '..', 'supabase', 'functions');
let pao = 0;
let proslo = 0;
const test = async (ime, fn) => {
  try { await fn(); proslo++; console.log('  ✓ ' + ime); }
  catch (e) { pao++; console.log('  ✗ ' + ime + '\n      ' + e.message); }
};

(async () => {
  console.log('\n=== edge-brisi-korisnika ===\n');
  const { obrisiKorisnika } = await import(pathToFileURL(path.join(FUNKCIJE, '_shared', 'brisi-korisnika.ts')).href);
  const PAD = { message: 'Database error deleting user', status: 500 };
  const VEZA = { message: 'fetch failed', status: 0 };
  const NEMA = { message: 'User not found', status: 404 };
  const ODBIJENO = { message: 'not allowed', status: 403 };

  /** Vraća [ishod, broj poziva, čekanja]. */
  async function vrti(...odgovori) {
    let n = 0;
    const cekanja = [];
    const g = await obrisiKorisnika(async () => ({ error: odgovori[n++] }), async (ms) => { cekanja.push(ms); });
    return [g, n, cekanja];
  }

  await test('uspjeh iz prve: jedan poziv, bez čekanja', async () => assert.deepStrictEqual(await vrti(null), [null, 1, []]));
  await test('pad pa uspjeh: ponovi jednom, uz stanku', async () => assert.deepStrictEqual(await vrti(PAD, null), [null, 2, [500]]));
  await test('prekinuta veza se ponavlja, i bez statusa', async () => {
    assert.strictEqual((await vrti(VEZA, null))[1], 2);
    assert.strictEqual((await vrti({ message: 'x' }, null))[1], 2);
  });
  await test('trajan pad vraća drugu grešku i ne vrti se dalje', async () => {
    const drugi = { message: 'i dalje', status: 500 };
    assert.deepStrictEqual(await vrti(PAD, drugi, null), [drugi, 2, [500]]);
  });
  await test('404 poslije pada = prvi poziv je ipak prošao', async () => assert.deepStrictEqual((await vrti(PAD, NEMA)).slice(0, 2), [null, 2]));
  await test('404 i 403 iz prve su greška bez ponavljanja', async () => {
    assert.deepStrictEqual(await vrti(NEMA, null), [NEMA, 1, []]);
    assert.deepStrictEqual(await vrti(ODBIJENO, null), [ODBIJENO, 1, []]);
  });
  await test('`delete-account` briše korisnika samo kroz ovaj put', () => {
    const s = fs.readFileSync(path.join(FUNKCIJE, 'delete-account', 'index.ts'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
    assert.strictEqual((s.match(/\.deleteUser\(/g) || []).length, 1);
    assert.match(s, /obrisiKorisnika\(\(\) => admin\.auth\.admin\.deleteUser\(uid\)\)/);
  });

  console.log(`\n${proslo} prošlo, ${pao} palo`);
  process.exit(pao ? 1 : 0);
})();
