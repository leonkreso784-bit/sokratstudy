#!/usr/bin/env node
/* eslint-disable no-console */
// ===== pocetni-sadrzaj — PRAVI POČETNI MATERIJALI ZA PILOT (MREZA.md §8/4) =====
//
//   npm run pocetni                                     provjeri sve (bez mreže)
//   npm run pocetni -- --samo=<dio imena>               provjeri samo te datoteke
//   npm run pocetni -- --raspored                       što objaviti kojeg dana, s opisom za kopiranje
//   npm run pocetni -- --na-policu [--samo=…]           stavi ih na policu osobe koja se prijavi (STAGING)
//   npm run pocetni -- --na-policu --produkcija         isto na produkciji (uz Leonov OK)
//
// Skripta NE OBJAVLJUJE. Materijal dođe na policu kao privatan, a autor ga pregleda i objavi u aplikaciji pod svojim
// nadimkom (MREZA.md §0: bez lažnih objava). Zato ovdje nema servisnog ključa, a dnevna granica objava vrijedi za sve.
// Prijava: e-pošta i lozinka upisuju se u terminalu, ne spremaju se i ne ispisuju. Račun bez lozinke (samo Google)
// prvo je postavi kroz „Zaboravljena lozinka".
// Drugo pokretanje ne duplira: materijal istog imena u mapi „Početni materijali" se preskoči.
'use strict';

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { ucitaj, provjeri, predmetiPilota, zimskiPredmeti, poDanima } = require('./lib/pocetni-sadrzaj');
try { require('dotenv').config({ path: path.join(__dirname, '..', '.env') }); } catch (e) { /* dotenv optional */ }

const REF = { produkcija: 'naxjubnedhrbhsuasayu', staging: 'czljmvigkgiajzjxtndq' };
const POLICA = 'Početni materijali';
const PROD = process.argv.includes('--produkcija');
const SAMO = (process.argv.find((a) => a.startsWith('--samo=')) || '').slice(7);

function pitaj(tekst, skriveno) {
  return new Promise((r) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: !!process.stdin.isTTY });
    rl.question(tekst, (o) => { rl.close(); if (skriveno) process.stdout.write('\n'); r(o.trim()); });
    if (skriveno) rl._writeToOutput = () => {};           // lozinka se ne vidi na ekranu
  });
}

/** @param {{base:string, anon:string, jwt:string}} s @param {Array<{m:any}>} popis */
async function naPolicu(s, popis, ispis = console.log) {
  const zovi = async (put, tijelo) => {
    const r = await fetch(s.base + put, { method: tijelo ? 'POST' : 'GET', signal: AbortSignal.timeout(30000), body: tijelo && JSON.stringify(tijelo),
      headers: { apikey: s.anon, Authorization: 'Bearer ' + s.jwt, 'Content-Type': 'application/json' } });
    const t = await r.text();
    if (!r.ok) throw new Error(put.split('?')[0] + ': ' + r.status + ' ' + t.slice(0, 200));
    return t ? JSON.parse(t) : null;
  };
  const cvorovi = await zovi('/rest/v1/nodes?select=id,name,kind,parent_id&deleted_at=is.null&limit=1000');
  let polica = (cvorovi.find((c) => c.kind === 'folder' && !c.parent_id && c.name === POLICA) || {}).id;
  if (!polica) polica = await zovi('/rest/v1/rpc/create_node', { p_parent: null, p_kind: 'folder', p_name: POLICA });
  let novih = 0;
  for (const { m } of popis) {
    const ima = cvorovi.find((c) => c.parent_id === polica && c.name === m.naziv);
    let id = ima && ima.id;
    if (!id) id = await zovi('/rest/v1/rpc/create_node', { p_parent: polica, p_kind: 'study', p_name: m.naziv });
    const [red] = await zovi('/rest/v1/node_content?select=version,payload&node_id=eq.' + id);
    // prazan = prošlo pokretanje je stalo između dva koraka; pun se ne dira, možda ga je autor već doradio
    if (Object.keys(red.payload || {}).length) { ispis('  već na polici: ' + m.naziv); continue; }
    await zovi('/rest/v1/rpc/publish_node', { p_node_id: id, p_payload: m.sadrzaj, p_base_version: red.version });
    novih++;
    ispis('  ✅ ' + m.naziv + '  →  zajednica ' + m.predmet);
  }
  return novih;
}

async function glavno() {
  const { SokratCatalog } = require('../data/catalog.js');
  const predmeti = predmetiPilota(SokratCatalog);
  const popis = ucitaj().filter((x) => x.datoteka.includes(SAMO));
  let losih = 0;
  for (const { datoteka, m } of popis) {
    const g = provjeri(m, predmeti);
    if (g.length) { losih++; console.log('❌ ' + datoteka); g.forEach((x) => console.log('     ' + x)); }
  }
  const pokriveno = new Set(popis.map((x) => x.m.predmet));
  console.log(`Materijala: ${popis.length} · neispravnih: ${losih} · predmeta pokriveno: ${pokriveno.size} od ${predmeti.size}`);
  if (!popis.length || losih) return 1;
  if (process.argv.includes('--raspored')) {
    const ime = (id) => (SokratCatalog.getSubject(id) || {}).name || id;
    const val = poDanima(popis, zimskiPredmeti(SokratCatalog));
    for (const [kad, dani] of [['PRIJE POZIVA (zimski semestar)', val.zimski], ['PRIJE LJETNOG SEMESTRA', val.ljetni]]) dani.forEach((dan, i) => {
      console.log(`\n── ${kad}, ${i + 1}. dan ──`);
      dan.forEach(({ m }) => console.log(`\n${m.naziv}\n  zajednica: ${ime(m.predmet)}\n  opis: ${m.opis}`));
    });
  }
  if (!process.argv.includes('--na-policu')) return 0;

  const base = String((PROD ? process.env.SUPABASE_URL : process.env.STAGING_SUPABASE_URL) || '').replace(/\/+$/, '');
  // produkcijski javni ključ ima jedan izvor, aplikaciju
  const anon = PROD ? (fs.readFileSync(path.join(__dirname, '..', 'js', 'auth.js'), 'utf8').match(/sb_publishable_[\w-]+/) || [])[0] : process.env.STAGING_SUPABASE_ANON;
  if (!base.startsWith('https://' + REF[PROD ? 'produkcija' : 'staging'] + '.supabase.co') || !anon) {
    console.error('Treba ' + (PROD ? 'SUPABASE_URL' : 'STAGING_SUPABASE_URL i STAGING_SUPABASE_ANON') + ' u .env.');
    return 2;
  }
  console.log('\nPolica na: ' + (PROD ? 'PRODUKCIJI' : 'STAGINGU'));
  const email = await pitaj('E-pošta: ');
  const password = await pitaj('Lozinka (ne vidi se): ', true);
  const r = await fetch(base + '/auth/v1/token?grant_type=password', { method: 'POST', headers: { apikey: anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
  if (!r.ok) { console.error('Prijava nije uspjela (' + r.status + ').'); return 1; }
  const jwt = (await r.json()).access_token;
  const novih = await naPolicu({ base, anon, jwt }, popis);
  console.log(`\nNovih na polici „${POLICA}”: ${novih}. Ništa nije objavljeno: otvori materijal u aplikaciji, pregledaj ga i objavi (najviše 5 dnevno).`);
  return 0;
}

module.exports = { naPolicu, POLICA };
if (require.main === module) glavno().then((k) => process.exit(k), (e) => { console.error('❌ ' + e.message); process.exit(1); });
