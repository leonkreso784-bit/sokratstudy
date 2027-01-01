/* eslint-disable no-console */
// ===== KLJUČEVI ZA EDGE FUNCTIONS — `_shared/kljucevi.ts`. BEZ mreže =====
// Pokreni: node tests/unit/edge-kljucevi.test.js  (uključeno u `npm run test:unit`)
//
// ZAŠTO POSTOJI: legacy `service_role`/`anon` ključevi se gase. Funkcija koja i dalje čita
// `SUPABASE_SERVICE_ROLE_KEY` radi sve do tog časa i onda padne na produkciji, pa se ovdje brani
// i čitanje rječnika i to da se nijedna funkcija ne vrati na stari ključ.

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const FUNKCIJE = path.join(__dirname, '..', '..', 'supabase', 'functions');
let pao = 0;
let proslo = 0;
const test = (ime, fn) => {
  try { fn(); proslo++; console.log('  ✓ ' + ime); }
  catch (e) { pao++; console.log('  ✗ ' + ime + '\n      ' + e.message); }
};

function tsDatoteke(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? tsDatoteke(p) : (d.name.endsWith('.ts') ? [p] : []);
  });
}

(async () => {
  console.log('\n=== edge-kljucevi ===\n');
  const M = await import(pathToFileURL(path.join(FUNKCIJE, '_shared', 'kljucevi.ts')).href);
  const S = 'sb_secret_';

  test('uzima ključ imena `default` i kad nije prvi', () => {
    assert.strictEqual(M.izRjecnika(JSON.stringify({ lokalno: S + 'a', default: S + 'b' }), S), S + 'b');
  });
  test('bez `default` uzima prvi upotrebljiv', () => {
    assert.strictEqual(M.izRjecnika(JSON.stringify({ x: '', lokalno: S + 'a' }), S), S + 'a');
  });
  test('ključ krive vrste se ne prihvaća (legacy JWT, javni umjesto tajnog)', () => {
    assert.strictEqual(M.izRjecnika(JSON.stringify({ default: 'eyJhbGciOi.x.y' }), S), null);
    assert.strictEqual(M.izRjecnika(JSON.stringify({ default: 'sb_publishable_a' }), S), null);
  });
  test('nema ga, prazan ili nečitljiv rječnik = null, bez iznimke', () => {
    for (const v of [undefined, '', '{', 'null', '[]', '"a"', '{}', JSON.stringify({ default: S })]) {
      assert.strictEqual(M.izRjecnika(v, S), null, 'ulaz: ' + v);
    }
  });
  test('tajni i javni ključ čitaju svaki SVOJU varijablu; legacy se ne koristi ni kao rezerva', () => {
    const env = { SUPABASE_SERVICE_ROLE_KEY: 'eyJstari', SUPABASE_ANON_KEY: 'eyJstari' };
    globalThis.Deno = { env: { get: (k) => env[k] } };
    try {
      assert.strictEqual(M.tajniKljuc(), null);
      assert.strictEqual(M.javniKljuc(), null);
      env.SUPABASE_SECRET_KEYS = JSON.stringify({ default: S + 'a' });
      env.SUPABASE_PUBLISHABLE_KEYS = JSON.stringify({ default: 'sb_publishable_b' });
      assert.strictEqual(M.tajniKljuc(), S + 'a');
      assert.strictEqual(M.javniKljuc(), 'sb_publishable_b');
    } finally { delete globalThis.Deno; }
  });
  test('nijedna funkcija ne čita legacy ključeve iz okoline', () => {
    const sve = tsDatoteke(FUNKCIJE);
    assert.ok(sve.length >= 8, 'pregledano premalo datoteka: ' + sve.length);
    const krive = sve.filter((p) => /env\.get\(\s*['"`]SUPABASE_(SERVICE_ROLE|ANON)_KEY/.test(fs.readFileSync(p, 'utf8')));
    assert.deepStrictEqual(krive.map((p) => path.relative(FUNKCIJE, p)), []);
  });

  console.log(`\n${proslo} prošlo, ${pao} palo\n`);
  process.exit(pao ? 1 : 0);
})();
