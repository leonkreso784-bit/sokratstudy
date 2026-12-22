#!/usr/bin/env node
/* eslint-disable no-console */
// igra-pocetni-igraci.js — 20 POČETNIH IGRAČA igre (privremeno, Leonova odluka 22.12.).
// Pokreni: npm run igra:pocetni              (idempotentno: postojeći račun se ne stvara ponovno)
//          npm run igra:pocetni -- --ukloni  (obriše SVE početne igrače; cascade odnese runove i članstva)
//
// ZAŠTO: Leon 22.12. — *„ovo je moja odluka privremena"* — da ljestvica pri prvom dolasku nije prazna.
// Svjesna, PRIVREMENA iznimka od ADR-045 (DECISIONS). Računi su biljegom zapisani u `game_seed_users`
// (supabase/g4s-igra-pocetni.sql), pa ih mjerenje pilota izuzima, a uklanjanje je jedna naredba.
// Igre im upisuje satni pg_cron posao `_igra_pocetni_sat()` (isti SQL), ne ova skripta.
//
// Cilj: STAGING po defaultu. PRODUKCIJA samo izričitom zastavicom `--produkcija` (3/7, Leonov OK 22.12.):
//   npm run igra:pocetni -- --produkcija   (SUPABASE_URL + SUPABASE_SERVICE_KEY iz .env, mora biti PROD ref)
// Lozinke su slučajne i NIGDJE se ne spremaju: na te se račune nitko ne prijavljuje.
// Nadimci su provjereni protiv `.imena-zabrana.txt` (check:names) i `reserved_handles`.

const crypto = require('crypto');
const S = require('./lib/staging-oauth');

// Bez zastavice NIŠTA se ne mijenja: staging, a staging koji gađa produkciju se odbija.
const PROD = process.argv.includes('--produkcija');
const BASE = PROD ? (process.env.SUPABASE_URL || '').replace(/\/+$/, '') : S.BASE;
const SERVICE = PROD ? process.env.SUPABASE_SERVICE_KEY : S.SERVICE;
const ANON = PROD ? 'nije-potreban' : S.ANON;
const ref = () => (BASE.match(/https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1] || '';
const svcHeaders = () => ({ apikey: SERVICE, Authorization: 'Bearer ' + SERVICE, 'Content-Type': 'application/json' });
const http = (put, opts) => fetch(BASE + put, Object.assign({ signal: AbortSignal.timeout(30000) }, opts));
const cilj = () => (PROD ? 'PRODUKCIJA ' : 'staging ') + ref();

const DOMENA = '@sokrat-pocetni.invalid';
const HR = ['business-informatics-hr', 'statistics-hr', 'microeconomics-hr', 'academic-writing-hr', 'math-hr',
  'macroeconomics-hr', 'management-hr', 'sit-hr', 'traffic-hr'];
const EN = ['math', 'microeconomics', 'statistics', 'business-informatics', 'management', 'macroeconomics'];

// nadimak · razina (1 slabiji · 2 srednji · 3 jaki) · predmeti
const IGRACI = [
  ['lucija_k', 3, [HR[1], HR[4], HR[2], HR[5]]], ['ivan_p', 2, [HR[0], HR[2], HR[6]]],
  ['dora22', 2, [HR[4], HR[7], HR[8]]],          ['matej_ri', 1, [HR[1], HR[3]]],
  ['karlo_m', 2, [HR[2], HR[5], HR[6], HR[0]]],  ['ema_ok', 3, [HR[3], HR[7], HR[1]]],
  ['vito_st', 1, [HR[8], HR[0], HR[4]]],         ['nika_b', 2, [HR[6], HR[5]]],
  ['filip_92', 3, [EN[0], EN[2], EN[1]]],        ['lana_v', 2, [HR[4], HR[1], HR[2], HR[3]]],
  ['dino_zd', 1, [HR[7], HR[8]]],                ['mia_h', 2, [EN[3], EN[4], EN[5]]],
  ['roko_s', 2, [HR[0], HR[5], HR[8]]],          ['tea_m', 3, [HR[2], HR[6], HR[4]]],
  ['borna_k', 1, [HR[1], HR[5], HR[7]]],         ['sara_r', 2, [EN[0], EN[1], EN[5]]],
  ['toni_f', 1, [HR[3], HR[0]]],                 ['jana_g', 2, [HR[8], HR[2], HR[6], HR[1]]],
  ['bruno_p', 3, [HR[5], HR[4], HR[0]]],         ['marta_o', 2, [HR[7], HR[3], HR[2]]],
];

async function sviPocetni() {
  const out = [];
  for (let s = 1; s < 50; s++) {
    const r = await http('/auth/v1/admin/users?page=' + s + '&per_page=100', { headers: svcHeaders() });
    if (!r.ok) throw new Error('popis korisnika ' + r.status);
    const users = (await r.json()).users || [];
    users.filter((u) => (u.email || '').endsWith(DOMENA)).forEach((u) => out.push(u));
    if (users.length < 100) break;
  }
  return out;
}

async function rest(put, method, tijelo, prefer) {
  const r = await http(put, { method, headers: Object.assign(svcHeaders(), prefer ? { Prefer: prefer } : {}), body: tijelo ? JSON.stringify(tijelo) : undefined });
  if (!r.ok) throw new Error(method + ' ' + put + ' → ' + r.status + ': ' + (await r.text()).slice(0, 160));
  return r;
}

(async () => {
  if (!BASE || !ANON || !SERVICE) {
    console.log(PROD ? '❌ Treba SUPABASE_URL / SUPABASE_SERVICE_KEY u .env.' : '❌ Treba STAGING_SUPABASE_URL / _ANON / _SERVICE_KEY u .env.');
    process.exit(2);
  }
  if (PROD && ref() !== S.PROD_REF) { console.log('❌ ODBIJENO: --produkcija, a SUPABASE_URL nije produkcija (' + ref() + ').'); process.exit(2); }
  if (!PROD && S.jeProdukcija()) { console.log('❌ ODBIJENO: staging-varijable gađaju produkciju; za nju je potrebna zastavica --produkcija.'); process.exit(2); }
  const postojeci = await sviPocetni();

  if (process.argv.includes('--ukloni')) {
    for (const u of postojeci) await rest('/auth/v1/admin/users/' + u.id, 'DELETE');
    const ostalo = await sviPocetni();
    console.log((ostalo.length ? '❌' : '✅') + ' uklonjeno ' + postojeci.length + ', ostalo ' + ostalo.length + ' (' + cilj() + ')');
    process.exit(ostalo.length ? 1 : 0);
  }

  console.log('\n=== početni igrači === (' + cilj() + ')\n');
  let novih = 0;
  for (const [nadimak, razina, predmeti] of IGRACI) {
    const email = 'pocetni-' + nadimak.replace(/_/g, '-') + DOMENA;
    let u = postojeci.find((x) => x.email === email);
    if (!u) {
      const r = await rest('/auth/v1/admin/users', 'POST',
        { email, password: crypto.randomBytes(32).toString('base64url'), email_confirm: true });
      u = await r.json();
      novih++;
    }
    await rest('/rest/v1/profile_identity?on_conflict=user_id', 'POST',
      { user_id: u.id, handle: nadimak, handle_changed_at: new Date().toISOString() }, 'resolution=merge-duplicates');
    await rest('/rest/v1/game_seed_users?on_conflict=user_id', 'POST',
      { user_id: u.id, razina, predmeti }, 'resolution=merge-duplicates');
    console.log('  ✅ ' + nadimak.padEnd(10) + ' razina ' + razina + ' · ' + predmeti.join(', '));
  }
  const r = await http('/rest/v1/game_seed_users?select=user_id', { headers: svcHeaders() });
  const n = (await r.json()).length;
  console.log('\n' + (n === IGRACI.length ? '✅' : '❌') + ' ' + n + '/' + IGRACI.length + ' u game_seed_users · novih računa ' + novih);
  process.exit(n === IGRACI.length ? 0 : 1);
})().catch((e) => { console.error('❌', e.message); process.exit(1); });
