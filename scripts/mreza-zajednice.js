#!/usr/bin/env node
/* eslint-disable no-console */
// ===== mreza-zajednice — PUNI `community_subjects` IZ KATALOGA (MREŽA 2/1) =====
//
// Pokreni: npm run mreza:zajednice                       → STAGING
//          npm run mreza:zajednice -- --dry              → samo ispiše, bez ijednog zahtjeva
//          npm run mreza:zajednice -- --produkcija       → produkcija (uz Leonov OK)
//
// Zajednica = predmet iz `data/catalog.js`; baza katalog ne zna cijelog (supabase/m2-objave.sql).
// Samo DODAJE (`resolution=ignore-duplicates`), NIKAD ne briše: predmet koji nestane iz kataloga
// ostaje zajednica jer njegove objave i dalje postoje (FK). Ponovno pokretanje je bezopasno.
'use strict';

const path = require('path');
const { idZajednica } = require('./lib/mreza-zajednice');
try { require('dotenv').config({ path: path.join(__dirname, '..', '.env') }); } catch (e) { /* dotenv optional */ }

const PROD_REF = 'naxjubnedhrbhsuasayu';
const STAGING_REF = 'czljmvigkgiajzjxtndq';
const PROD = process.argv.includes('--produkcija');
const DRY = process.argv.includes('--dry');
const BASE = String((PROD ? process.env.SUPABASE_URL : process.env.STAGING_SUPABASE_URL) || '').replace(/\/+$/, '');
const KLJUC = PROD ? process.env.SUPABASE_SERVICE_KEY : process.env.STAGING_SUPABASE_SERVICE_KEY;

async function zahtjev(put, opcije) {
  const r = await fetch(BASE + put, Object.assign({ signal: AbortSignal.timeout(60000) }, opcije, {
    headers: Object.assign({ apikey: KLJUC, Authorization: 'Bearer ' + KLJUC, 'Content-Type': 'application/json' }, (opcije || {}).headers)
  }));
  const t = await r.text();
  if (!r.ok) throw new Error(`${put.split('?')[0]}: HTTP ${r.status} ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}

(async () => {
  const { SokratCatalog } = require(path.join(__dirname, '..', 'data', 'catalog.js'));
  const { valjani, nevaljani } = idZajednica(SokratCatalog);
  console.log('\n=== mreža: zajednice iz kataloga — ' + (DRY ? 'DRY' : PROD ? 'PRODUKCIJA' : 'staging') + ' ===\n');
  console.log('U katalogu:            ' + (valjani.length + nevaljani.length));
  console.log('Ne prolaze format:     ' + (nevaljani.length ? nevaljani.length + ' → ' + nevaljani.join(', ') : '0'));
  if (DRY) {
    console.log('Zajednice (' + valjani.length + '): ' + valjani.join(' '));
    process.exit(nevaljani.length ? 1 : 0);
  }
  if (!BASE || !KLJUC) {
    console.error(PROD ? 'Treba SUPABASE_URL i SUPABASE_SERVICE_KEY u .env.' : 'Treba STAGING_SUPABASE_URL i STAGING_SUPABASE_SERVICE_KEY u .env.');
    process.exit(2);
  }
  if (!BASE.startsWith('https://' + (PROD ? PROD_REF : STAGING_REF) + '.supabase.co')) {
    console.error('ODBIJENO: adresa nije ' + (PROD ? 'produkcijski' : 'staging') + ' projekt.');
    process.exit(2);
  }
  const prije = (await zahtjev('/rest/v1/community_subjects?select=subject_id&limit=1000')).map((r) => r.subject_id);
  const dodano = await zahtjev('/rest/v1/community_subjects?on_conflict=subject_id&select=subject_id', {
    method: 'POST',
    headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify(valjani.map((id) => ({ subject_id: id })))
  });
  const poslije = new Set((await zahtjev('/rest/v1/community_subjects?select=subject_id&limit=1000')).map((r) => r.subject_id));
  const fali = valjani.filter((id) => !poslije.has(id));
  console.log('Dodano:                ' + dodano.length);
  console.log('Već bilo:              ' + valjani.filter((id) => prije.includes(id)).length);
  console.log('U bazi ukupno:         ' + poslije.size);
  const visak = [...poslije].filter((id) => !valjani.includes(id));
  if (visak.length) console.log('U bazi, a ne u katalogu (ne briše se): ' + visak.join(', '));
  if (fali.length) console.error('\n❌ Nisu u bazi poslije upisa: ' + fali.join(', '));
  process.exit(fali.length || nevaljani.length ? 1 : 0);
})().catch((e) => { console.error('mreza:zajednice pao: ' + e.message); process.exit(1); });
