#!/usr/bin/env node
/* eslint-disable no-console */
// ===== mreza-spremnost — ŠTO OD MREŽE PRODUKCIJA IMA, A ŠTO JOŠ NEDOSTAJE (i kojim redom) =====
//
// Pokreni: npm run mreza:spremnost            (treba SUPABASE_* i STAGING_SUPABASE_* u .env)
//
// READ-ONLY: GET na opis baze (PostgREST OpenAPI), GET na popis zajednica, OPTIONS na Edge funkcije. Ništa ne primjenjuje.
// Uzor je STAGING, jer je ondje sve izmjereno: što repozitorij stvara i STAGING ima, mora imati i produkcija.
// Uz to ispiše RAZLIKE U POTPISU (argumenti RPC-a, stupci tablica) za ono što obje baze već imaju.
//
// NE VIDI: okidače, raspored (pg_cron), Vault, bucket, prava i TIJELO funkcije — popis za ručnu provjeru je na kraju.
// Funkcija koju servisna uloga ne smije zvati nije u opisu ni jedne baze; takve se broje kao „nevidljive".
//
// Izlaz: 0 = ništa ne nedostaje · 1 = nešto nedostaje (očekivano prije objave) · 2 = ne može se izmjeriti.

'use strict';

const fs = require('fs');
const path = require('path');
const { projekt } = require('./lib/rest-citaj');
const { stvara, usporedi, raspored } = require('./lib/mreza-spremnost');
const { idZajednica } = require('./lib/mreza-zajednice');
try { require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true }); } catch (e) { /* dotenv optional */ }

const KORIJEN = path.join(__dirname, '..');
// Redoslijed primjene; obrazloženje je u zaglavljima datoteka, a mjeri ga `npm run mreza:proba`.
// w1 zove `_mreza_pratim` iz m5, a m7b traži g5c.
// Prva dva su PREDUVJETI izvan mreže: m6 čita dnevni izazov (g3), a nadimak bez g5c nema moderaciju.
const REDOM = ['g3-igra-izazov', 'g5c-moderacija-nadimka', 'm1-ai-lijevak', 'm2-objave', 'm3-korisnost', 'm4-rasprava', 'm5-pracenje', 'm6-rezultat', 'm7-obavijesti', 'm7b-prijava-profila', 'm7c-prijava-mail', 'w1-pocetna', 'w2-naslovnica', 'm8-prekidac', 'm9-mail-sazetak'];
const EDGE = ['objava-slike', 'spremi-objavu', 'delete-account', 'prijava-mail', 'mail-sazetak', 'mail-unsubscribe'];

async function opisBaze(p) {
  const r = await fetch(p.baza + '/rest/v1/', { headers: { apikey: p.kljuc, Authorization: 'Bearer ' + p.kljuc, Accept: 'application/openapi+json' }, signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw new Error('opis baze: HTTP ' + r.status);
  const j = await r.json();
  const rpc = {}, tablice = {};
  for (const [put, m] of Object.entries(j.paths || {})) {
    if (!put.startsWith('/rpc/')) continue;
    const tijelo = ((m.post || {}).parameters || []).find((x) => x.in === 'body');
    rpc[put.slice(5)] = Object.keys(((tijelo || {}).schema || {}).properties || {}).sort();
  }
  for (const [ime, d] of Object.entries(j.definitions || {})) tablice[ime] = Object.keys(d.properties || {}).sort();
  if (!Object.keys(rpc).length || !Object.keys(tablice).length) throw new Error('opis baze je prazan');
  return { rpc, tablice };
}
async function edgeIma(p, ime) {
  const r = await fetch(p.baza + '/functions/v1/' + ime, { method: 'OPTIONS', headers: { Origin: 'https://www.sokratstudy.com', 'Access-Control-Request-Method': 'POST' }, signal: AbortSignal.timeout(30000) });
  await r.arrayBuffer();
  return r.status !== 404;
}
async function zajednice(p) {
  const r = await fetch(p.baza + '/rest/v1/community_subjects?select=subject_id', { headers: { apikey: p.kljuc, Authorization: 'Bearer ' + p.kljuc }, signal: AbortSignal.timeout(30000) });
  return r.ok ? (await r.json()).map((x) => x.subject_id) : null;
}

(async () => {
  const prod = projekt(true), proba = projekt(false);
  if (prod.greska || proba.greska) { console.error(prod.greska || proba.greska); process.exit(2); }
  const [cilj, uzor] = await Promise.all([opisBaze(prod), opisBaze(proba)]);
  let nedostaje = 0;
  console.log('\n=== mreža: spremnost PRODUKCIJE (uzor: staging; samo čitanje) ===\n\nBaza, redom primjene:');
  for (const f of REDOM) {
    const r = usporedi(stvara(fs.readFileSync(path.join(KORIJEN, 'supabase', f + '.sql'), 'utf8')), cilj, uzor);
    nedostaje += r.fali.length;
    const stanje = !r.fali.length ? '✅ sve vidljivo postoji' : r.ima ? '🟠 dio postoji (možda iz starije datoteke), fali ' + r.fali.length + ': ' + r.fali.slice(0, 6).join(', ') + (r.fali.length > 6 ? ' …' : '') : '⬜ nije primijenjeno (' + r.fali.length + ')';
    console.log('  ' + (f + '.sql').padEnd(28) + stanje + (r.nevidljivo ? '   [nevidljivo ' + r.nevidljivo + ']' : ''));
    if (r.niUzor.length) { console.log('     ⚠️ nema ni na stagingu: ' + r.niUzor.join(', ')); }
  }
  console.log('\nEdge funkcije:');
  for (const e of EDGE) {
    const ima = await edgeIma(prod, e);
    if (!ima) nedostaje++;
    console.log('  ' + e.padEnd(22) + (ima ? '✅ postoji' + (e === 'delete-account' ? ' (⚠️ nova inačica briše i slike objava — treba je ponovno objaviti)' : '') : '⬜ nije objavljena'));
  }
  const { SokratCatalog } = require(path.join(KORIJEN, 'data', 'catalog.js'));
  const katalog = idZajednica(SokratCatalog).valjani;
  const ima = await zajednice(prod);
  const bez = ima ? katalog.filter((x) => !ima.includes(x)) : katalog;
  if (bez.length) nedostaje++;
  console.log('\nZajednice (predmeti):   ' + (ima ? ima.length : 0) + ' od ' + katalog.length + (bez.length ? '   → npm run mreza:zajednice -- --produkcija' : ' ✅'));

  // Najavljeno na produkciji (`izmjene-uvjeta.html`, PR #98): novi uvjeti ne vrijede prije ovog dana, pa ni mreža ne ide prije.
  const NAJAVA = '2027-01-18', danas = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Zagreb' });
  if (danas < NAJAVA) nedostaje++;
  console.log('Najavljeni dan uvjeta:  ' + NAJAVA + (danas < NAJAVA ? '   ⬜ mreža ne smije na produkciju prije tog dana' : ' ✅'));

  const razlike = [];
  for (const [ime, a] of Object.entries(uzor.rpc)) if (cilj.rpc[ime] && cilj.rpc[ime].join() !== a.join()) razlike.push(`RPC ${ime}: staging (${a.join(', ')}) · produkcija (${cilj.rpc[ime].join(', ')})`);
  for (const [ime, a] of Object.entries(uzor.tablice)) {
    const b = cilj.tablice[ime];
    if (!b) continue;
    const plus = a.filter((x) => !b.includes(x)), minus = b.filter((x) => !a.includes(x));
    if (plus.length || minus.length) razlike.push(`tablica ${ime}: samo staging [${plus.join(', ')}] · samo produkcija [${minus.join(', ')}]`);
  }
  console.log('\nRazlike u potpisu onoga što obje baze imaju: ' + (razlike.length || 'nema'));
  razlike.forEach((x) => console.log('  • ' + x));
  const poslovi = REDOM.flatMap((f) => raspored(fs.readFileSync(path.join(KORIJEN, 'supabase', f + '.sql'), 'utf8')));
  console.log(`
Ručno (odavde se ne vidi):
  • PRIJE svega: npm run backup, pa npm run mreza:proba:podaci (isti SQL nad tom kopijom, na tvom računalu)
  • odmah poslije m8-prekidac.sql mrežu ZATVORI (update u zaglavlju te datoteke); otvori je tek uz klijenta
  • Vault: mreza_edge_url i mreza_edge_key — bez njih raspored tiho ne čisti slike i ne javlja prijave
  • tajne Edge funkcija: RESEND_API_KEY i MAIL_UNSUB_SECRET postoje, a MAIL_REDIRECT_TO NE (inače svi mailovi idu na tu adresu)
  • pg_cron: ${poslovi.join(', ')} · bucket post-images je javan
  • „Zadnja izmjena" u terms.html, privacy.html i pravila-zajednice.html = dan objave
  • klijent ide ZADNJI (tek kad je gore sve ✅), a poslije: npm run check:functions`);
  console.log(nedostaje ? `\n⬜ Nedostaje stavki: ${nedostaje}\n` : '\n✅ Ništa vidljivo ne nedostaje.\n');
  process.exit(nedostaje ? 1 : 0);
})().catch((e) => { console.error('mreza:spremnost ne može izmjeriti: ' + e.message); process.exit(2); });
