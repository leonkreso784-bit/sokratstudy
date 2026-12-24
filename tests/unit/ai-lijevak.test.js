/* eslint-disable no-console */
// ===== AI lijevak (MREŽA 1/2) — čista logika brojanja, scripts/lib/ai-lijevak.js =====
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { neprazan, broji } = require('../../scripts/lib/ai-lijevak');

assert.strictEqual(neprazan({}), false);
assert.strictEqual(neprazan({ schemaVersion: 1, a: { name: 'L', flashcards: [], learn: { blocks: [] } } }), false);
assert.strictEqual(neprazan({ a: { name: 'L', flashcards: [{}] } }), true);
assert.strictEqual(neprazan({ a: { name: 'L', learn: { blocks: [{}] } } }), true);

const puno = { a: { flashcards: [1] } };
const cvor = (id, owner_id, created_at, deleted_at = null) => ({ id, owner_id, kind: 'study', created_at, deleted_at });
const r = broji({
  profiles: [{ user_id: 'adm', role: 'admin' }, { user_id: 'u1', role: 'user' }],
  seed: [{ user_id: 'bot' }],
  upisi: [{ owner_id: 'u1' }, { owner_id: 'u1' }, { owner_id: 'adm' }],
  nacrti: [{ owner_id: 'u2' }, { owner_id: 'bot' }],
  predani: [
    { owner_id: 'u1', node_id: 'n1', created_at: 't1' },   // nov, neprazan
    { owner_id: 'u3', node_id: 'n2', created_at: 't9' },   // IZMJENA starijeg materijala
    { owner_id: 'u4', node_id: 'n3', created_at: 't3' },   // obrisan
    { owner_id: 'adm', node_id: 'n4', created_at: 't4' }   // admin
  ],
  cvorovi: [cvor('n1', 'u1', 't1'), cvor('n2', 'u3', 't2'), cvor('n3', 'u4', 't3', 'x'), cvor('n4', 'adm', 't4'), cvor('n5', 'u5', 't5')],
  sadrzaj: [{ node_id: 'n1', payload: puno }, { node_id: 'n4', payload: puno }, { node_id: 'n5', payload: {} }]
});
assert.deepStrictEqual(r.iskljuceno, { admini: 1, pocetni: 1, ukupno: 2 });
assert.deepStrictEqual(r.koraci, { nacrt: 4, materijalIzNacrta: 1, nepraznIzNacrta: 1, nepraznBiloKoji: 1 });

// Skripta smije SAMO čitati: nijedna druga HTTP metoda u njoj ne postoji.
const skripta = fs.readFileSync(path.join(__dirname, '..', '..', 'scripts', 'ai-lijevak.js'), 'utf8');
const metode = [...skripta.matchAll(/method:\s*'([A-Z]+)'/g)].map((m) => m[1]);
assert.ok(metode.length > 0 && metode.every((m) => m === 'GET'), 'metoda koja nije GET: ' + metode.join(','));
assert.strictEqual((skripta.match(/\bfetch\(/g) || []).length, metode.length, 'fetch bez izričite metode (zadana bi bila GET, ali tvrdnja mora vidjeti svaki)');
// Jedina funkcija koju smije zvati je `stable` izvještaj o pristancima (GET); nijedan drugi RPC.
assert.deepStrictEqual([...skripta.matchAll(/\/rpc\/([a-z_]+)/g)].map((m) => m[1]), ['ai_lijevak_pristanci']);
const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'supabase', 'm1-ai-lijevak.sql'), 'utf8');
assert.ok(/function public\.ai_lijevak_pristanci\(\)[\s\S]*?\bstable\b[\s\S]*?security definer set search_path = ''/.test(sql), 'funkcija mora ostati stable (inače GET ne radi) i zatvorenog search_patha');
assert.ok(/revoke execute on function public\.ai_lijevak_pristanci\(\) from public, anon, authenticated;/.test(sql), 'funkcija mora biti zatvorena za public/anon/authenticated');
assert.ok(!/\b(insert|update|delete)\s/i.test(sql.replace(/--.*$/gm, '')), 'SQL izvještaja ne smije ništa pisati');
console.log('  ✓ AI lijevak: brojanje, isključenja, neprazan materijal, samo GET');
