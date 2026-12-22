/* eslint-disable no-console */
// ===== IGRA faza 2 „PRAVA TEŽINA" — RPC kroz pravi put (PostgREST, anon i prijavljen) =====
// Pokreni: `npm run test:igra-tezina`   (supabase/g2-igra-tezina.sql mora biti primijenjen)
//
// ZAŠTO kroz REST, a ne SQL-om: SQL u MCP-u/dashboardu ide kao vlasnik baze i ZAOBILAZI granove i
// RLS — upravo ono što ova brana mjeri. Gost (anon) je ovdje jedina svjesna iznimka od „anon ne piše
// ništa" (plan/IGRA.md §2 faza 2), pa se mjeri da piše SAMO ono što baza sama provjeri.
//
// ⚠️ PIŠE u bazu (odgovore i agregat) → TVRDO odbija sve osim STAGING-a. Gostovi redovi se sami
// brišu nakon 24 h (RPC), agregat za `te2` na stagingu je testni i smije rasti.
//
// Tvrdnje:
//   T1 točan odgovor → { tocno: true, zabiljezeno: true }; netočan → tocno: false; isteklo (null) → false
//   T2 pitanje kojeg nema u gradivu → greška, ništa upisano
//   T3 gost NE čita ni ne piše tablice izravno (game_answers, game_question_stats)
//   T4 ključ iz preglednika (SHA-256 teksta, 16 hex) == ključ baze (agregat se pojavi pod njim)
//   T5 gostova brana: 121. odgovor na isto pitanje u satu se vrati, ali se NE broji
//   T6 game_tezina vraća samo pitanja s ≥ 30 pokušaja
//   T7 prijavljeni: prvi odgovor u danu se bilježi pod user_id (pokušaj +1)
//   T8 prijavljeni: drugi odgovor na ISTO pitanje u danu se bilježi, ali težinu NE pomiče (4/H)

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const env = {};
for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const STAGING_REF = 'czljmvigkgiajzjxtndq';
const URL = env.STAGING_SUPABASE_URL;
const ANON = env.STAGING_SUPABASE_ANON;
if (!URL || !ANON || !URL.includes(STAGING_REF)) {
  console.error('❌ Odbijeno: test PIŠE u bazu i smije SAMO na staging (' + STAGING_REF + '). Provjeri STAGING_* u .env.');
  process.exit(2);
}
const SID = process.env.IGRA_PREDMET || 'te2';   // npr. IGRA_PREDMET=macroeconomics-hr

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};

async function rest(put, opt, token) {
  const r = await fetch(URL + put, Object.assign({}, opt, {
    headers: Object.assign({ apikey: ANON, Authorization: 'Bearer ' + (token || ANON), 'Content-Type': 'application/json' }, (opt || {}).headers || {}),
  }));
  const tekst = await r.text();
  let tijelo = null;
  try { tijelo = tekst ? JSON.parse(tekst) : null; } catch (e) { tijelo = tekst; }
  return { status: r.status, tijelo };
}
const rpc = (ime, args, token) => rest('/rest/v1/rpc/' + ime, { method: 'POST', body: JSON.stringify(args) }, token);
const kljuc = (tekst) => crypto.createHash('sha256').update(tekst, 'utf8').digest('hex').slice(0, 16);

(async () => {
  console.log('\n=== igra: prava težina (STAGING, ' + SID + ') ===\n');
  // pitanje iz GRADIVA u bazi (isti izvor koji RPC čita)
  const sc = await rest('/rest/v1/subject_content?subject_id=eq.' + SID + '&select=payload', { method: 'GET' });
  let q = null;
  for (const red of sc.tijelo || []) {
    for (const kat of Object.keys(red.payload || {})) {
      const lista = (red.payload[kat] || {}).quiz;
      if (Array.isArray(lista)) q = q || lista.find((x) => x && x.question && Array.isArray(x.options) && typeof x.correct === 'number');
    }
  }
  if (!q) { console.error('❌ ' + SID + ' nema kviz pitanja u subject_content na stagingu (seed-staging.js).'); process.exit(1); }
  const tocan = String(q.options[q.correct]);
  const kriv = String(q.options.find((_, i) => i !== q.correct));
  console.log('  pitanje: ' + q.question.slice(0, 70) + '…');

  // T1
  const a = await rpc('game_record_answer', { p_subject: SID, p_pitanje: q.question, p_odgovor: tocan, p_ms: 3000 });
  tvrdi(a.status === 200 && a.tijelo && a.tijelo.tocno === true, 'T1 točan odgovor → tocno: true', JSON.stringify(a));
  const b = await rpc('game_record_answer', { p_subject: SID, p_pitanje: q.question, p_odgovor: kriv, p_ms: 3000 });
  tvrdi(b.status === 200 && b.tijelo && b.tijelo.tocno === false, 'T1 netočan → tocno: false', JSON.stringify(b));
  const c = await rpc('game_record_answer', { p_subject: SID, p_pitanje: q.question, p_odgovor: null, p_ms: 25000 });
  tvrdi(c.status === 200 && c.tijelo && c.tijelo.tocno === false, 'T1 isteklo vrijeme (null) → tocno: false', JSON.stringify(c));

  // T2
  const d = await rpc('game_record_answer', { p_subject: SID, p_pitanje: 'Pitanje koje ne postoji ' + Date.now(), p_odgovor: 'x', p_ms: 1000 });
  tvrdi(d.status >= 400 && JSON.stringify(d.tijelo).includes('igra_nema_pitanja'), 'T2 nepostojeće pitanje → odbijeno', JSON.stringify(d));

  // T3
  const e1 = await rest('/rest/v1/game_answers?select=*&limit=1', { method: 'GET' });
  const e2 = await rest('/rest/v1/game_question_stats?select=*&limit=1', { method: 'GET' });
  tvrdi(e1.status >= 400 || (Array.isArray(e1.tijelo) && e1.tijelo.length === 0), 'T3 gost ne čita game_answers', e1.status + ' ' + JSON.stringify(e1.tijelo).slice(0, 80));
  tvrdi(e2.status >= 400 || (Array.isArray(e2.tijelo) && e2.tijelo.length === 0), 'T3 gost ne čita game_question_stats', e2.status + ' ' + JSON.stringify(e2.tijelo).slice(0, 80));
  const e3 = await rest('/rest/v1/game_question_stats', { method: 'POST', body: JSON.stringify({ subject_id: SID, kljuc: 'lazni', pokusaja: 999, tocnih: 0 }) });
  tvrdi(e3.status >= 400, 'T3 gost ne piše game_question_stats izravno', String(e3.status));

  // T5 + T4 + T6: dogura do brane (120/h po pitanju) — tek tada agregat sigurno ima ≥ 30 pokušaja
  let zadnji = null, zabiljezenih = 0;
  for (let i = 0; i < 125; i++) {
    zadnji = await rpc('game_record_answer', { p_subject: SID, p_pitanje: q.question, p_odgovor: i % 3 ? tocan : kriv, p_ms: 4000 });
    if (zadnji.tijelo && zadnji.tijelo.zabiljezeno) zabiljezenih++;
  }
  tvrdi(zadnji.status === 200 && zadnji.tijelo.zabiljezeno === false && zadnji.tijelo.tocno !== undefined,
    'T5 preko 120/h po pitanju: odgovor se vrati, ali se NE broji', JSON.stringify(zadnji.tijelo) + ' (zabilježeno u petlji: ' + zabiljezenih + ')');
  const t = await rpc('game_tezina', { p_subject: SID });
  const red = Array.isArray(t.tijelo) ? t.tijelo.find((x) => x.kljuc === kljuc(q.question)) : null;
  tvrdi(!!red, 'T4 ključ iz preglednika (SHA-256, 16 hex) == ključ baze', JSON.stringify(t.tijelo).slice(0, 120));
  tvrdi(Array.isArray(t.tijelo) && t.tijelo.every((x) => x.pokusaja >= 30), 'T6 game_tezina vraća samo ≥ 30 pokušaja');

  // T7 prijavljeni — JEDNOKRATNI korisnik (zajednički admin je pitanje već mogao odgovoriti danas, a 4/H
  // broji samo PRVI odgovor prijavljenog na pitanje u danu → s njim mjera ne bi razlikovala +1 od +0)
  if (env.STAGING_SUPABASE_SERVICE_KEY) {
    for (const [k, v] of Object.entries(env)) if (process.env[k] === undefined) process.env[k] = v;
    const so = require('./lib/staging-oauth');
    try {
      const k = await so.noviKorisnik({ prefiks: 'igra-tezina' });
      const jwt = await so.prijava(k.email, k.password);
      const pokusaja = async () => {
        const t2 = await rpc('game_tezina', { p_subject: SID });
        const r = (t2.tijelo || []).find((x) => x.kljuc === kljuc(q.question));
        return r ? r.pokusaja : 0;
      };
      const prije = await pokusaja();
      const f = await rpc('game_record_answer', { p_subject: SID, p_pitanje: q.question, p_odgovor: tocan, p_ms: 2000 }, jwt);
      const poslije1 = await pokusaja();
      tvrdi(f.status === 200 && f.tijelo.zabiljezeno === true && poslije1 === prije + 1,
        'T7 prijavljeni: prvi odgovor u danu se broji (pokušaj +1)', JSON.stringify(f.tijelo) + ' ' + prije + '→' + poslije1);
      const g = await rpc('game_record_answer', { p_subject: SID, p_pitanje: q.question, p_odgovor: kriv, p_ms: 2000 }, jwt);
      const poslije2 = await pokusaja();
      tvrdi(g.status === 200 && g.tijelo.zabiljezeno === true && poslije2 === poslije1,
        'T8 prijavljeni: drugi odgovor na isto pitanje u danu NE pomiče težinu (4/H)', JSON.stringify(g.tijelo) + ' ' + poslije1 + '→' + poslije2);
    } finally {
      await so.pometi();
    }
  } else {
    console.log('  ⏭️  T7/T8 preskočeni: nema STAGING_SUPABASE_SERVICE_KEY u .env');
  }

  console.log(`\n${pal ? '❌' : '✅'} ${ukupno - pal}/${ukupno} prošlo`);
  process.exit(pal ? 1 : 0);
})().catch((e) => { console.error('❌', e); process.exit(1); });
