#!/usr/bin/env node
/* eslint-disable no-console */
// ===== ai-lijevak — GDJE LJUDI ODUSTAJU PRI SPAJANJU AI-ja, iz BAZE (MREŽA 1/2) =====
//
// Pokreni: npm run ai:lijevak                    → STAGING
//          npm run ai:lijevak -- --produkcija    → produkcija, isključivo GET
//
// READ-ONLY: jedini zahtjev koji postoji je GET (REST, servisni ključ iz .env). Ispis su SAMO brojevi —
// bez imena, mailova i id-eva. Administratori i početni igrači (`game_seed_users`) su izuzeti.
//
// GRANICE (brojke su donje): `mcp_upisi` se čisti poslije 24 h, a `node_drafts_predani` poslije 7 dana, ali
// tek pri SLJEDEĆEM upisu istog korisnika — zato „ijedan po korisniku" ostaje, dok broj predaja nije povijest.
// Obrisan račun ili materijal nosi i svoju bilješku. Korak (a), OAuth pristanak, živi u shemi `auth`: vraća ga
// funkcija `ai_lijevak_pristanci()` (supabase/m1-ai-lijevak.sql; samo `service_role`, zove se GET-om jer je
// `stable`). Ona izuzima i ispitne račune (`@sokrat-test.invalid`), REST-brojke ispod ne — na stagingu se
// zato (a) i (b)–(d) ne smiju dijeliti jedno s drugim; na produkciji ispitnih računa nema.
// Uz to pri SVAKOM pokretanju provjeri da funkciju NE smije zvati anon (kad je anon ključ u .env).

'use strict';

const path = require('path');
const { broji } = require('./lib/ai-lijevak');
try { require('dotenv').config({ path: path.join(__dirname, '..', '.env') }); } catch (e) { /* dotenv optional */ }

const PROD_REF = 'naxjubnedhrbhsuasayu';
const PROD = process.argv.includes('--produkcija');
const BASE = String((PROD ? process.env.SUPABASE_URL : process.env.STAGING_SUPABASE_URL) || '').replace(/\/+$/, '');
const KLJUC = PROD ? process.env.SUPABASE_SERVICE_KEY : process.env.STAGING_SUPABASE_SERVICE_KEY;
const STRANICA = 1000;

async function sve(tablica, stupci, red, stranica = STRANICA) {
  const redci = [];
  for (let od = 0; ;) {
    const r = await fetch(`${BASE}/rest/v1/${tablica}?select=${stupci}&order=${red}`, {
      method: 'GET',
      headers: { apikey: KLJUC, Authorization: 'Bearer ' + KLJUC, 'Range-Unit': 'items', Range: `${od}-${od + stranica - 1}`, Prefer: 'count=exact' },
      signal: AbortSignal.timeout(60000)
    });
    if (r.status === 416) return redci;
    if (!r.ok) throw new Error(`${tablica}: HTTP ${r.status}`);
    const dio = await r.json();
    redci.push(...dio);
    const ukupno = Number((r.headers.get('content-range') || '').split('/')[1]);
    if (!Number.isFinite(ukupno)) throw new Error(`${tablica}: nema ukupnog broja`);
    if (!dio.length || redci.length >= ukupno) return redci;
    od += dio.length;
  }
}

/** GET na `stable` funkciju. `null` = funkcije nema na projektu (SQL nije primijenjen). */
async function pristanci(kljuc) {
  const r = await fetch(`${BASE}/rest/v1/rpc/ai_lijevak_pristanci`, {
    method: 'GET', headers: { apikey: kljuc, Authorization: 'Bearer ' + kljuc }, signal: AbortSignal.timeout(60000)
  });
  if (r.status === 404) return { status: 404, json: null };
  return { status: r.status, json: r.ok ? await r.json() : null };
}

(async () => {
  if (!BASE || !KLJUC) {
    console.error(PROD ? 'Treba SUPABASE_URL i SUPABASE_SERVICE_KEY u .env.' : 'Treba STAGING_SUPABASE_URL i STAGING_SUPABASE_SERVICE_KEY u .env.');
    process.exit(2);
  }
  if (BASE.includes(PROD_REF) !== PROD) {
    console.error(PROD ? 'ODBIJENO: --produkcija, a SUPABASE_URL nije produkcija.' : 'ODBIJENO: staging-varijable gađaju produkciju.');
    process.exit(2);
  }
  const t = {
    profiles: await sve('profiles', 'user_id,role', 'user_id'),
    seed: await sve('game_seed_users', 'user_id', 'user_id'),
    upisi: await sve('mcp_upisi', 'owner_id', 'id'),
    nacrti: await sve('node_drafts', 'owner_id', 'id'),
    predani: await sve('node_drafts_predani', 'owner_id,node_id,created_at', 'draft_id'),
    cvorovi: await sve('nodes', 'id,owner_id,kind,created_at,deleted_at', 'id'),
    sadrzaj: await sve('node_content', 'node_id,payload', 'node_id', 100)
  };
  const r = broji(t);
  console.log('\n=== AI lijevak — ' + (PROD ? 'PRODUKCIJA' : 'staging') + ' (samo čitanje) ===\n');
  console.log('Pročitano redaka: ' + Object.entries(t).map(([k, v]) => k + ' ' + v.length).join(' · '));
  console.log(`Isključeno korisnika: ${r.iskljuceno.ukupno} (administratori ${r.iskljuceno.admini}, početni igrači ${r.iskljuceno.pocetni})\n`);
  console.log('Korisnika s:');
  const a = await pristanci(KLJUC);
  if (!a.json) {
    console.log('  (a) ijednom OAuth vezom/pristankom     nije izmjereno: ' + (a.status === 404
      ? 'na ovom projektu nema funkcije (primijeni supabase/m1-ai-lijevak.sql)' : 'HTTP ' + a.status));
  } else {
    const p = a.json;
    console.log(`  (a) pristankom svom AI-ju, ikad         ${p.s_pristankom} od ${p.korisnika} računa (izuzeto ${p.iskljuceno}, uklj. ispitne)`);
    console.log(`      od toga i danas aktivnim            ${p.s_aktivnim_pristankom}`);
    console.log(`      po AI-ju                            Claude ${p.po_aplikaciji.claude} · ChatGPT ${p.po_aplikaciji.chatgpt} · ostalo ${p.po_aplikaciji.ostalo}`);
    console.log(`      s pristankom I predanim nacrtom     ${p.s_pristankom_i_predajom} (donja granica)`);
    console.log(`      zahtjevi koje Auth još čuva (od ${p.zahtjevi_od || '—'}): ` +
      (Object.entries(p.zahtjevi || {}).map(([k, n]) => k + ' ' + n).join(' · ') || 'nijedan'));
  }
  console.log('  (b) ijednim nacrtom / upisom AI-ja     ' + r.koraci.nacrt);
  console.log('  (c) materijalom nastalim iz nacrta     ' + r.koraci.materijalIzNacrta);
  console.log('  (d) NEPRAZNIM materijalom iz nacrta    ' + r.koraci.nepraznIzNacrta);
  console.log('      NEPRAZNIM materijalom bilo kojim   ' + r.koraci.nepraznBiloKoji);
  console.log(`\nBilješke predaja: ${r.predaje.redaka}, od toga novih materijala ${r.predaje.novih} (ostalo: izmjene i obrisani).`);
  const ANON = PROD ? process.env.SUPABASE_ANON : process.env.STAGING_SUPABASE_ANON;
  if (a.json && ANON) {
    const n = await pristanci(ANON);
    if (n.json || n.status < 400) { console.error('\n❌ ai_lijevak_pristanci() je izvršiva ANON ključem (HTTP ' + n.status + ') — zatvori je odmah.'); process.exit(1); }
    console.log('Brava: anon ne smije zvati ai_lijevak_pristanci() (HTTP ' + n.status + ').');
  } else if (a.json) console.log('Brava: anon ključ nije u .env — pristup funkciji NIJE provjeren.');
  console.log('');
})().catch((e) => { console.error('ai:lijevak pao: ' + e.message); process.exit(1); });
