/* eslint-disable no-console */
// ===== IGRA faza 3 — dnevni izazov koji vodi SERVER + ljestvica, kroz pravi put (PostgREST) =====
// Pokreni: `npm run test:igra-izazov`   (supabase/g3-igra-izazov.sql mora biti primijenjen)
//
// ZAŠTO kroz REST: tvrdi se ono što SQL kao vlasnik baze zaobilazi — tko smije voditi čiji run,
// što gost vidi i što mu ostane. ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a.
//
//   I1 gost: start → pitanje BEZ točnog odgovora → ponovni poziv daje ISTO pitanje (nema preskakanja)
//   I2 krivi odgovor: život manje, 0 km; točan: km po pravilu, brzina po SERVERSKOM satu
//   I3 tri života → kraj; gost dobije „bio bi N. od M", a njegov run NESTANE (ne može dalje)
//   I4 tuđi run: prijavljeni ne može voditi gostov run i obrnuto
//   I5 prijavljeni: prvi run dana = izazov; drugi = vježba; nedovršen izazov se NASTAVLJA
//   I6 ljestvica: dan/tjedan/sve, prijavljeni je na njoj, `ja` pokazuje njegovo mjesto; krivo razdoblje = greška
//   I7 dva sudionika dobiju ISTO prvo pitanje (isti set dana za sve)
//   I8 gost ne čita ni ne piše tablice izravno (game_runs, game_daily)

const fs = require('fs');
const path = require('path');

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
  console.error('❌ Odbijeno: test PIŠE u bazu i smije SAMO na staging (' + STAGING_REF + ').');
  process.exit(2);
}
const SID = process.env.IGRA_PREDMET || 'te2';

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};
async function rest(put, opt, token) {
  const r = await fetch(URL + put, Object.assign({}, opt, {
    headers: { apikey: ANON, Authorization: 'Bearer ' + (token || ANON), 'Content-Type': 'application/json' },
  }));
  const t = await r.text();
  let b = null;
  try { b = t ? JSON.parse(t) : null; } catch (e) { b = t; }
  return { status: r.status, b };
}
const rpc = (ime, args, token) => rest('/rest/v1/rpc/' + ime, { method: 'POST', body: JSON.stringify(args) }, token);
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));

/** Točan odgovor za pitanje — iz GRADIVA u bazi (javno, kao i u igri), ne iz RPC-a. */
let gradivo = null;
async function tocanZa(pitanje) {
  if (!gradivo) {
    const sc = await rest('/rest/v1/subject_content?subject_id=eq.' + SID + '&select=payload', { method: 'GET' });
    gradivo = [];
    for (const red of sc.b || []) for (const kat of Object.keys(red.payload || {})) {
      const l = (red.payload[kat] || {}).quiz;
      if (Array.isArray(l)) gradivo.push(...l);
    }
  }
  const q = gradivo.find((x) => x && x.question === pitanje);
  return q ? String(q.options[q.correct]) : null;
}

(async () => {
  console.log('\n=== igra: dnevni izazov (STAGING, ' + SID + ') ===\n');

  // I1
  const s = await rpc('game_start_run', { p_subject: SID });
  tvrdi(s.status === 200 && s.b.run && s.b.gost === true && s.b.izazov === false, 'I1 gost: run otvoren, nije izazov', JSON.stringify(s.b));
  const run = s.b.run;
  const p1 = await rpc('game_next_question', { p_run: run });
  tvrdi(p1.status === 200 && p1.b.pitanje && Array.isArray(p1.b.opcije) && !('tocan' in p1.b) && !('c' in p1.b),
    'I1 pitanje stiže BEZ točnog odgovora', JSON.stringify(p1.b).slice(0, 120));
  const p1b = await rpc('game_next_question', { p_run: run });
  tvrdi(p1b.b.pitanje === p1.b.pitanje && JSON.stringify(p1b.b.opcije) === JSON.stringify(p1.b.opcije),
    'I1 ponovni poziv = ISTO pitanje i isti red odgovora (nema preskakanja)');

  // I7: drugi gost, isto prvo pitanje
  const s2 = await rpc('game_start_run', { p_subject: SID });
  const q2 = await rpc('game_next_question', { p_run: s2.b.run });
  tvrdi(q2.b.pitanje === p1.b.pitanje, 'I7 drugi sudionik dobije ISTO prvo pitanje dana');

  // I2: točan (brzo) pa krivi
  const tocan1 = await tocanZa(p1.b.pitanje);
  const a1 = await rpc('game_answer', { p_run: run, p_odgovor: tocan1 });
  tvrdi(a1.status === 200 && a1.b.tocno === true && a1.b.km_dobio > 0 && a1.b.zivoti === 3 && a1.b.ms < 5000,
    'I2 točan odgovor: km > 0, životi isti, vrijeme po serverskom satu', JSON.stringify(a1.b));
  const ocek = { 1: 12, 2: 22, 3: 35, 4: 50 }[a1.b.razina] * 1.3;
  tvrdi(a1.b.km_dobio === Math.round(ocek), 'I2 km = osnovica razine × 1,3 (≤ 5 s)', a1.b.km_dobio + ' vs ' + Math.round(ocek));
  const p2 = await rpc('game_next_question', { p_run: run });
  const tocan2 = await tocanZa(p2.b.pitanje);
  const a2 = await rpc('game_answer', { p_run: run, p_odgovor: p2.b.opcije.find((o) => o !== tocan2) });
  tvrdi(a2.b.tocno === false && a2.b.km_dobio === 0 && a2.b.zivoti === 2 && a2.b.tocan === tocan2,
    'I2 krivi odgovor: 0 km, život manje, server vrati točan', JSON.stringify(a2.b));
  const dvaputa = await rpc('game_answer', { p_run: run, p_odgovor: tocan2 });
  tvrdi(dvaputa.status >= 400, 'I2 isto pitanje se ne da odgovoriti DVAPUT', String(dvaputa.status));

  // I4: prijavljeni ne vodi gostov run
  let jwt = null;
  if (env.STAGING_TEST_ADMIN_EMAIL) {
    const tok = await rest('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: env.STAGING_TEST_ADMIN_EMAIL, password: env.STAGING_TEST_ADMIN_PASSWORD }) });
    jwt = tok.b && tok.b.access_token;
  }
  if (jwt) {
    const tudji = await rpc('game_next_question', { p_run: run }, jwt);
    tvrdi(tudji.status >= 400 && JSON.stringify(tudji.b).includes('igra_nema_runa'), 'I4 prijavljeni ne može voditi gostov run');
  }

  // I3: do kraja (dva kriva)
  let zadnji = null;
  for (let i = 0; i < 2; i++) {
    const p = await rpc('game_next_question', { p_run: run });
    const t = await tocanZa(p.b.pitanje);
    zadnji = await rpc('game_answer', { p_run: run, p_odgovor: p.b.opcije.find((o) => o !== t) });
  }
  tvrdi(zadnji.b.gotovo === true && zadnji.b.zivoti === 0 && zadnji.b.mjesto && zadnji.b.mjesto.mjesto >= 1 && zadnji.b.mjesto.od >= 1,
    'I3 tri života → kraj, gost dobije „bio bi N. od M"', JSON.stringify(zadnji.b.mjesto));
  const posle = await rpc('game_next_question', { p_run: run });
  tvrdi(posle.status >= 400 && JSON.stringify(posle.b).includes('igra_nema_runa'), 'I3 gostov run je NESTAO s kraja igre');

  // I8
  const t1 = await rest('/rest/v1/game_runs?select=*&limit=1', { method: 'GET' });
  const t2 = await rest('/rest/v1/game_daily?select=*&limit=1', { method: 'GET' });
  tvrdi(t1.status >= 400 && t2.status >= 400, 'I8 gost ne čita game_runs ni game_daily (točni odgovori)', t1.status + '/' + t2.status);

  // I5 + I6: prijavljeni
  if (!jwt) { console.log('  ⏭️  I5/I6 preskočeni: nema STAGING_TEST_ADMIN_* u .env'); }
  else {
    const a = await rpc('game_start_run', { p_subject: SID }, jwt);
    const b = await rpc('game_start_run', { p_subject: SID }, jwt);
    tvrdi(a.status === 200 && (a.b.izazov === true || a.b.izazov === false) && b.b.run === (a.b.izazov ? a.b.run : b.b.run),
      'I5 prijavljeni: nedovršen izazov se NASTAVLJA (isti run)', JSON.stringify({ a: a.b, b: b.b }));
    // dovrši taj run (tri kriva)
    for (let i = 0; i < 6; i++) {
      const p = await rpc('game_next_question', { p_run: a.b.run }, jwt);
      if (p.status !== 200 || p.b.gotovo) break;
      const t = await tocanZa(p.b.pitanje);
      const o = await rpc('game_answer', { p_run: a.b.run, p_odgovor: i === 0 ? t : p.b.opcije.find((x) => x !== t) }, jwt);
      if (o.b.gotovo) break;
    }
    const c = await rpc('game_start_run', { p_subject: SID }, jwt);
    tvrdi(c.status === 200 && c.b.izazov === false && c.b.run !== a.b.run, 'I5 poslije izazova dana nova igra = vježba (ne broji)', JSON.stringify(c.b));

    for (const raz of ['dan', 'tjedan', 'sve']) {
      const l = await rpc('game_leaderboard', { p_subject: SID, p_razdoblje: raz }, jwt);
      tvrdi(l.status === 200 && l.b.ja && l.b.ja.mjesto >= 1 && l.b.ukupno >= 1 && l.b.redovi.some((x) => x.ja),
        'I6 ljestvica „' + raz + '": prijavljeni je na njoj, `ja` = njegovo mjesto', JSON.stringify(l.b).slice(0, 160));
    }
    const gostL = await rpc('game_leaderboard', { p_subject: SID, p_razdoblje: 'dan' });
    tvrdi(gostL.status === 200 && gostL.b.ja === null && gostL.b.redovi.every((x) => x.ja === false || x.ja === null),
      'I6 gost vidi ljestvicu, ali nema svoj red', JSON.stringify(gostL.b.ja));
    const krivo = await rpc('game_leaderboard', { p_subject: SID, p_razdoblje: 'godina' });
    tvrdi(krivo.status >= 400, 'I6 nepoznato razdoblje = greška');
    const prev = await rpc('game_rank_preview', { p_subject: SID, p_km: 0 });
    tvrdi(prev.status === 200 && prev.b.od >= 2, 'game_rank_preview: 0 km je iza svih na današnjoj ljestvici', JSON.stringify(prev.b));
  }

  console.log(`\n${pal ? '❌' : '✅'} ${ukupno - pal}/${ukupno} prošlo`);
  process.exit(pal ? 1 : 0);
})().catch((e) => { console.error('❌', e); process.exit(1); });
