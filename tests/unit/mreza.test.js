/* eslint-disable no-console */
// ===== Node unit test za čistu logiku js/mreza.js (MREŽA M2) =====
// Pokreni: node tests/unit/mreza.test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { failed++; console.error('  ✗ ' + name + '\n      ' + e.message); }
}

const win = { t: (k) => ({ 'mreza.cards': 'Kartice: {n}', 'mreza.questions': 'Pitanja: {n}', 'mreza.fills': 'Dopune: {n}' }[k] || k) };
new Function('window', fs.readFileSync(path.join(__dirname, '..', '..', 'js', 'mreza.js'), 'utf8'))(win);
const Z = win.SokratMreza._;

console.log('\n=== mreža ===\n');

test('brojke: nule se preskaču, sve nule = prazno', () => {
  assert.strictEqual(Z.brojkeTekst({ kartica: 12, pitanja: 0, dopuna: 3 }), 'Kartice: 12 · Dopune: 3');
  assert.strictEqual(Z.brojkeTekst({}), '');
  assert.strictEqual(Z.brojkeTekst(null), '');
});

test('načini učenja samo za postojeće stavke; meta-ključ se ne broji', () => {
  assert.deepStrictEqual(Z.nacini({ schemaVersion: 2, a: { flashcards: [{}], quiz: [] }, b: { learn: { blocks: [{}] } } }),
    { learn: true, flashcards: true, quiz: false, fill: false });
});

test('vrste grešaka: brana, nema objave, nema predmeta, mreža', () => {
  assert.strictEqual(Z.vrstaGreske({ code: '53400' }), 'limit');
  assert.strictEqual(Z.vrstaGreske({ code: 'P0002', message: 'objava_nema' }), 'nemaObjave');
  assert.strictEqual(Z.vrstaGreske({ code: '22023', message: 'objava_predmet: nepoznat' }), 'nemaPredmeta');
  assert.strictEqual(Z.vrstaGreske(new Error('rok')), 'mreza');
});

test('UUID oblik', () => {
  assert.ok(Z.UUID.test('11111111-1111-4111-8111-111111111111'));
  assert.ok(!Z.UUID.test('11111111-1111-4111-8111-11111111111'));
  assert.ok(!Z.UUID.test('../x'));
});

test('slike: samo točan `post-img:` oblik daje adresu; quiz.image se zamjenjuje, ostalo se prazni', () => {
  global.SokratAuth = { getClient: () => ({ storage: { from: (b) => ({ getPublicUrl: (p) => ({ data: { publicUrl: 'U/' + b + '/' + p } }) }) } }) };
  const k = '22222222-2222-4222-8222-222222222222';
  try {
    assert.strictEqual(win.SokratMreza.slikaUrl(`post-img:${k}/3.webp`), `U/post-images/${k}/3.webp`);
    ['post-img:../x', 'post-img:https://zlo.example/a.png', `post-img:${k}/1.svg`, `post-img:${k}/123.png`, `post-img:${k}/1.png?x`,
      `node-img:${k}/${k}/a.png`, 'https://zlo.example/a.png', '', null].forEach((s) => assert.strictEqual(win.SokratMreza.slikaUrl(s), '', String(s)));
    const ulaz = { t: { quiz: [{ image: `post-img:${k}/0.png` }, { image: 'https://zlo.example/a.png' }] } };
    assert.deepStrictEqual(Z.pripremiSlike(ulaz).t.quiz.map((q) => q.image), [`U/post-images/${k}/0.png`, '']);
    assert.strictEqual(ulaz.t.quiz[1].image, 'https://zlo.example/a.png', 'izvorni odgovor ostaje netaknut');
  } finally { delete global.SokratAuth; }
});

console.log(`\n${passed} prošlo, ${failed} palo`);
process.exit(failed ? 1 : 0);
