/* eslint-disable no-console */
// ===== IGRA faza 4/3 — dvoboj na isti set, kroz pravi put (PostgREST + JWT) =====
// Pokreni: `npm run test:igra-dvoboj`   (supabase/g4b-igra-dvoboj.sql mora biti primijenjen)
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Koristi SAMO jednokratne korisnike
//    (@sokrat-test.invalid, scripts/lib/staging-oauth.js): zajednički staging račun se NE dira.
//    Sve se pomete u `finally` i na prekid (SIGINT/SIGTERM), a na kraju se TVRDI da nije ostalo ništa.
//
//   D1  anon: svih 5 RPC-ova odbijeno; game_duels se ne čita kroz REST (ni anon ni prijavljeni)
//   D2  create: SAMO izazov dana (vježba → 22023); završen run → {dvoboj, novi:true}; isti run → isti dvoboj, novi:false;
//       nezavršen → 22023; tuđi i nepostojeći → P0002; run koji je odgovor na dvoboj → 22023
//   D3  view kao nesudionik: predmet, 'ceka_protivnika', izazivac, ja null, BEZ km/tocnih/pitanja; result prije prihvata 42501; sam sebi 22023
//   D4  accept: {run, dan = dan izazivačevog runa, nastavljen:false}; ponovno → isti run, nastavljen:true; treći → 42501;
//       B-ov run (baza): izazov=false, dvoboj_id = dvoboj
//   D5  ISTI SET: prvo pitanje protivnika = prvo pitanje izazivača
//   D6  dok protivnik igra: view 'igra_protivnik', result za izazivača bez km; poslije kraja: 'gotovo', oba km/tocnih/pitanja,
//       `ja` točno, pobjednik konzistentan s km; nesudionik 42501
//   D7  dvoboj-run ne ulazi na ljestvicu; game_start_run protivnika ne nastavlja dvoboj-run
//   D8  my_duels: oba sudionika vide, nesudionik ne
//   D9  brisanje računa protivnika: STVARNO ponašanje (mjereno), A-ov run ostaje
//   D11 game_my_progress: niz/zadnja po danu STVARNOG igranja, ne po danu popisa
//   D12 napušten dvoboj-run se zaključa pri prvom result-u (volatile); poslije toga next_question → igra_gotova
//   D10 20 create-ova dnevno: ⏭️ (traži 20 završenih igara)
//   Z   pometeno: nijednog retka u game_duels/runs/answers/league_* za ove korisnike, računi ne postoje

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
// .env u process.env PRIJE učitavanja lib-a (lib čita env pri require-u)
for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const so = require('./lib/staging-oauth');

const STAGING_REF = 'czljmvigkgiajzjxtndq';
if (!so.BASE || !so.ANON || !so.SERVICE || so.jeProdukcija() || so.ref() !== STAGING_REF) {
  console.error('❌ Odbijeno: test PIŠE u bazu i smije SAMO na staging (' + STAGING_REF + ', uz STAGING_SUPABASE_URL/ANON/SERVICE_KEY).');
  process.exit(2);
}
const SID = process.env.IGRA_PREDMET || 'te2';

let pal = 0, ukupno = 0;
const tvrdi = (uvjet, ime, detalj) => {
  ukupno++;
  if (uvjet) console.log('  ✅ ' + ime);
  else { pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + detalj : '')); }
};
const preskoci = (ime, razlog) => console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog);

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const DVOBOJ_RPC = ['game_duel_create', 'game_duel_view', 'game_duel_accept', 'game_duel_result', 'game_my_duels'];
const NULA = so.NULA;

const rpc = (tok, ime, tijelo) => so.rpc(tok, ime, tijelo || {});
const greska = (r, kod) => r.status >= 400 && r.tekst.includes(kod);
const odbijenoAnon = (r) => [401, 403].includes(r.status) || /42501/.test(r.tekst);
const svc = async (put, opt) => {
  const r = await so.http(put, Object.assign({ headers: so.svcHeaders() }, opt));
  const t = await r.text();
  let b = null; try { b = t ? JSON.parse(t) : null; } catch (e) { b = t; }
  return { status: r.status, b };
};
const inList = (ids) => '(' + ids.join(',') + ')';

/** Točan odgovor iz GRADIVA u bazi (javno), kao u igra-izazov-check.js. */
let gradivo = null;
async function tocanZa(pitanje) {
  if (!gradivo) {
    const r = await so.http('/rest/v1/subject_content?subject_id=eq.' + SID + '&select=payload', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + so.ANON } });
    gradivo = [];
    for (const red of (await r.json()) || []) for (const kat of Object.keys(red.payload || {})) {
      const l = (red.payload[kat] || {}).quiz;
      if (Array.isArray(l)) gradivo.push(...l);
    }
  }
  const q = gradivo.find((x) => x && x.question === pitanje);
  return q ? String(q.options[q.correct]) : null;
}

const stvoreni = { korisnici: [], dvoboji: [] };   // za provjeru pometenosti
let odgovoraUAgregat = 0;                           // koliko je odgovora test dodao u game_question_stats (ne da se pomesti)
async function novi(prefiks) {
  const k = await so.noviKorisnik({ prefiks });
  k.jwt = await so.prijava(k.email, k.password);
  stvoreni.korisnici.push(k.id);
  return k;
}

/** Jedan korak igre: dohvati pitanje i odgovori ('T' točno, 'K' krivo). Vraća { pitanje, o }. */
async function korak(k, run, kako) {
  const p = await rpc(k.jwt, 'game_next_question', { p_run: run });
  if (p.status !== 200 || !p.json || p.json.gotovo) return { p, pitanje: null, o: null };
  const t = await tocanZa(p.json.pitanje);
  if (t === null) throw new Error('točan odgovor nije u gradivu za: ' + p.json.pitanje.slice(0, 60));
  const odg = kako === 'T' ? t : p.json.opcije.find((x) => x !== t);
  const o = await rpc(k.jwt, 'game_answer', { p_run: run, p_odgovor: odg });
  if (o.status !== 200) throw new Error('answer ' + o.status + ' ' + o.tekst);
  odgovoraUAgregat++;
  return { p, pitanje: p.json.pitanje, o };
}
/** Igra po planu ('TKKK' = 1 točno + 3 krivo = kraj). Vraća prvo pitanje, zadnji odgovor, broj odgovora. */
async function igraj(k, run, plan) {
  let prvo = null, zadnji = null, n = 0;
  for (const kako of plan) {
    const s = await korak(k, run, kako);
    if (!s.o) break;
    if (prvo === null) prvo = s.pitanje;
    zadnji = s.o.json; n++;
    if (zadnji.gotovo) break;
  }
  return { prvo, zadnji, n };
}

async function glavno() {
  console.log('\n=== igra: dvoboj (STAGING, ' + SID + ') ===\n');

  const sc = await svc('/rest/v1/subject_content?subject_id=eq.' + SID + '&select=subject_id&limit=1', { method: 'GET' });
  if (!Array.isArray(sc.b) || !sc.b.length) { console.error('❌ Predmet ' + SID + ' ne postoji u subject_content na stagingu.'); process.exit(1); }

  // ---- D1 anon
  const argsZa = { game_duel_create: { p_run: NULA }, game_duel_view: { p_duel: NULA }, game_duel_accept: { p_duel: NULA },
    game_duel_result: { p_duel: NULA }, game_my_duels: {} };
  for (const f of DVOBOJ_RPC) {
    const r = await rpc(so.ANON, f, argsZa[f]);
    tvrdi(odbijenoAnon(r), 'D1 anon: ' + f + ' odbijen', r.status + ' ' + r.tekst.slice(0, 80));
  }
  const ra = await so.http('/rest/v1/game_duels?select=*&limit=1', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + so.ANON } });
  const rab = await ra.text();
  tvrdi(ra.status >= 400, 'D1 anon ne čita game_duels kroz REST (zatvoren, ne samo prazan)', ra.status + ' ' + rab.slice(0, 60));

  // ---- korisnici
  const A = await novi('duel-a');
  const B = await novi('duel-b');
  const C = await novi('duel-c');

  const rb = await so.http('/rest/v1/game_duels?select=*', { headers: { apikey: so.ANON, Authorization: 'Bearer ' + A.jwt } });
  const rbb = await rb.text();
  tvrdi(rb.status >= 400 || rbb === '[]', 'D1 prijavljeni ne čita game_duels izravno', rb.status + ' ' + rbb.slice(0, 60));

  // ---- A odigra izazov do kraja (1 točno + 3 krivo)
  const sA = await rpc(A.jwt, 'game_start_run', { p_subject: SID });
  if (sA.status !== 200 || !sA.json || !sA.json.run) throw new Error('A start ' + sA.status + ' ' + sA.tekst);
  const runA = sA.json.run;
  const igraA = await igraj(A, runA, 'TKKK');
  if (!igraA.zadnji || !igraA.zadnji.gotovo || !(igraA.zadnji.km > 0)) throw new Error('A-ova igra nije završena s km > 0: ' + JSON.stringify(igraA.zadnji));
  const kmA = igraA.zadnji.km;

  // ---- D2 create
  const sA2 = await rpc(A.jwt, 'game_start_run', { p_subject: SID });   // drugi run dana = vježba, NEZAVRŠEN
  tvrdi(sA2.status === 200 && sA2.json.run && sA2.json.run !== runA, 'D2 priprema: A ima drugi (nezavršen) run', sA2.tekst);
  const cNez = await rpc(A.jwt, 'game_duel_create', { p_run: sA2.json.run });
  tvrdi(greska(cNez, '22023'), 'D2 create iz NEZAVRŠENOG runa → 22023', cNez.status + ' ' + cNez.tekst);
  // (a) izaziva se SAMO iz izazova dana: druga (vježbovna) igra, i ZAVRŠENA, → 22023
  const vjezba = await igraj(A, sA2.json.run, 'KKK');
  tvrdi(vjezba.zadnji && vjezba.zadnji.gotovo === true, 'D2 priprema: A-ova druga igra dana (vježba) je ZAVRŠENA', JSON.stringify(vjezba.zadnji));
  const cVjezba = await rpc(A.jwt, 'game_duel_create', { p_run: sA2.json.run });
  tvrdi(greska(cVjezba, '22023') && cVjezba.tekst.includes('izazov'), 'D2 create iz ZAVRŠENE vježbe (druga igra dana) → 22023, samo izazov dana', cVjezba.status + ' ' + cVjezba.tekst);
  const cNep = await rpc(A.jwt, 'game_duel_create', { p_run: NULA });
  tvrdi(greska(cNep, 'P0002'), 'D2 create iz nepostojećeg runa → P0002', cNep.status + ' ' + cNep.tekst);

  const c1 = await rpc(A.jwt, 'game_duel_create', { p_run: runA });
  const duel = c1.json && c1.json.dvoboj;
  if (duel) stvoreni.dvoboji.push(duel);
  tvrdi(c1.status === 200 && UUID.test(duel || '') && c1.json.novi === true, 'D2 A izazove iz završene igre: {dvoboj uuid, novi:true}', c1.status + ' ' + c1.tekst);
  if (!duel) throw new Error('dvoboj nije stvoren, nastavak nema smisla');
  const c2 = await rpc(A.jwt, 'game_duel_create', { p_run: runA });
  tvrdi(c2.status === 200 && c2.json.dvoboj === duel && c2.json.novi === false, 'D2 ponovni create istim runom → isti dvoboj, novi:false', c2.tekst);

  // ---- D3 view kao nesudionik (B)
  const vB = await rpc(B.jwt, 'game_duel_view', { p_duel: duel });
  const V = vB.json || {};
  tvrdi(vB.status === 200 && V.dvoboj === duel && V.predmet === SID && V.stanje === 'ceka_protivnika' && V.ja === null && V.ima_protivnika === false
    && 'izazivac' in V && (V.izazivac === null || typeof V.izazivac === 'string') && V.protivnik === null,
    "D3 B (nesudionik) view: predmet, stanje 'ceka_protivnika', izazivac (handle ili null), ja null, bez protivnika", vB.tekst);
  const serV = JSON.stringify(V);
  tvrdi(!/"km"|tocnih|pitanja|"broj"/.test(serV) && !Object.keys(V).some((k) => /km|tocn|pitanj/.test(k)),
    'D3 view NEMA km/tocnih/pitanja nigdje u izlazu', serV);
  tvrdi(!/user_id/i.test(serV) && !UUID.test(serV.replace(duel, '')), 'D3 view nema user_id ni tuđi uuid', serV);
  const rBpr = await rpc(B.jwt, 'game_duel_result', { p_duel: duel });
  tvrdi(greska(rBpr, '42501'), 'D3 result kao B prije prihvata → 42501', rBpr.status + ' ' + rBpr.tekst);
  const aSam = await rpc(A.jwt, 'game_duel_accept', { p_duel: duel });
  tvrdi(greska(aSam, '22023'), 'D3 A ne može prihvatiti vlastiti dvoboj → 22023', aSam.status + ' ' + aSam.tekst);
  const vA = await rpc(A.jwt, 'game_duel_view', { p_duel: duel });
  tvrdi(vA.status === 200 && vA.json.ja === 'izazivac' && vA.json.stanje === 'ceka_protivnika', "D3 A view: ja 'izazivac'", vA.tekst);
  const rApr = await rpc(A.jwt, 'game_duel_result', { p_duel: duel });
  tvrdi(rApr.status === 200 && rApr.json.stanje === 'ceka_protivnika' && !('izazivac' in rApr.json) && !/"km"/.test(rApr.tekst),
    "D3 result kao A prije protivnika → samo {stanje:'ceka_protivnika'}, bez km", rApr.tekst);
  const vNep = await rpc(B.jwt, 'game_duel_view', { p_duel: NULA });
  tvrdi(greska(vNep, 'P0002'), 'D3 view nepostojećeg dvoboja → P0002', vNep.status + ' ' + vNep.tekst);

  // ---- D4 accept
  const runARed = (await svc('/rest/v1/game_runs?id=eq.' + runA + '&select=dan,izazov,gotovo', { method: 'GET' })).b[0];
  const ac1 = await rpc(B.jwt, 'game_duel_accept', { p_duel: duel });
  const runB = ac1.json && ac1.json.run;
  tvrdi(ac1.status === 200 && runB && ac1.json.dan === runARed.dan && ac1.json.predmet === SID && ac1.json.km === 0 && ac1.json.gotovo === false,
    'D4 B prihvati: {run, dan = dan A-ovog runa (' + runARed.dan + '), predmet, km 0, gotovo:false}', ac1.tekst);
  tvrdi(ac1.json && ac1.json.nastavljen === false, 'D4 prvi accept: nastavljen === false (boolean, ne null)', 'nastavljen=' + JSON.stringify(ac1.json && ac1.json.nastavljen));
  if (!runB) throw new Error('B nije dobio run');
  const ac2 = await rpc(B.jwt, 'game_duel_accept', { p_duel: duel });
  tvrdi(ac2.status === 200 && ac2.json.run === runB && ac2.json.nastavljen === true, 'D4 ponovni accept → isti run, nastavljen:true', ac2.tekst);
  const ac3 = await rpc(C.jwt, 'game_duel_accept', { p_duel: duel });
  tvrdi(greska(ac3, '42501'), 'D4 C prihvati zauzet dvoboj → 42501', ac3.status + ' ' + ac3.tekst);
  const runBRed = (await svc('/rest/v1/game_runs?id=eq.' + runB + '&select=user_id,izazov,dvoboj_id,dan,subject_id', { method: 'GET' })).b[0] || {};
  tvrdi(runBRed.user_id === B.id && runBRed.izazov === false && runBRed.dvoboj_id === duel && runBRed.subject_id === SID,
    'D4 (baza) B-ov run: izazov=false, dvoboj_id = dvoboj, user = B', JSON.stringify(runBRed));
  const dRed = (await svc('/rest/v1/game_duels?id=eq.' + duel + '&select=run_a,run_b,protivnik,izazivac', { method: 'GET' })).b[0] || {};
  tvrdi(dRed.run_a === runA && dRed.run_b === runB && dRed.protivnik === B.id && dRed.izazivac === A.id, 'D4 (baza) dvoboj: run_a, run_b, protivnik, izazivac', JSON.stringify(dRed));

  // create: tuđi run (B-ov) iz A-a → P0002; B iz vlastitog dvoboj-runa → 22023 (poslije kraja, niže)
  const cTudji = await rpc(A.jwt, 'game_duel_create', { p_run: runB });
  tvrdi(greska(cTudji, 'P0002'), 'D2 create iz TUĐEG runa (B-ova) → P0002', cTudji.status + ' ' + cTudji.tekst);

  // ---- D6 (dok B igra) + D5 isti set
  const vB2 = await rpc(B.jwt, 'game_duel_view', { p_duel: duel });
  tvrdi(vB2.status === 200 && vB2.json.stanje === 'igra_protivnik' && vB2.json.ja === 'protivnik' && vB2.json.ima_protivnika === true && !/"km"/.test(vB2.tekst),
    "D6 view kao B: 'igra_protivnik', ja 'protivnik', bez km", vB2.tekst);
  const stB = await korak(B, runB, 'K');                                   // B-ov prvi odgovor (kriv)
  tvrdi(stB.pitanje !== null && stB.pitanje === igraA.prvo, 'D5 ISTI SET: B-ovo prvo pitanje = A-ovo prvo pitanje',
    'A: ' + String(igraA.prvo).slice(0, 70) + ' | B: ' + String(stB.pitanje).slice(0, 70));
  const rA2 = await rpc(A.jwt, 'game_duel_result', { p_duel: duel });
  tvrdi(rA2.status === 200 && rA2.json.stanje === 'igra_protivnik' && !('izazivac' in rA2.json) && !/"km"|tocnih/.test(rA2.tekst),
    "D6 result kao A dok B igra → {stanje:'igra_protivnik'} bez km", rA2.tekst);
  const rB2 = await rpc(B.jwt, 'game_duel_result', { p_duel: duel });
  tvrdi(rB2.status === 200 && rB2.json.stanje === 'igra_protivnik' && !/"km"|tocnih/.test(rB2.tekst), "D6 result kao B dok igra → bez km", rB2.tekst);
  const vA3 = await rpc(A.jwt, 'game_duel_view', { p_duel: duel });
  tvrdi(vA3.status === 200 && vA3.json.stanje === 'igra_protivnik' && !/"km"/.test(vA3.tekst), "D6 view kao A dok B igra → bez km", vA3.tekst);

  // ---- D7 (dio 1): B usred dvoboja traži novu igru → NE smije nastaviti dvoboj-run
  const sBmid = await rpc(B.jwt, 'game_start_run', { p_subject: SID });
  tvrdi(sBmid.status === 200 && sBmid.json.run && sBmid.json.run !== runB && sBmid.json.nastavljen === false,
    'D7 game_start_run kao B usred dvoboja NE nastavlja dvoboj-run (novi run ≠ run_b, nastavljen:false)', sBmid.tekst);

  // B dovrši dvoboj: 2 kriva do kraja (jedan je već bio)
  let zadnjiB = stB.o.json, nB = 1;
  for (let i = 0; i < 5 && !zadnjiB.gotovo; i++) {
    const s = await korak(B, runB, 'K');
    if (!s.o) break;
    zadnjiB = s.o.json; nB++;
  }
  tvrdi(zadnjiB.gotovo === true, 'D6 priprema: B-ov dvoboj-run je završen', JSON.stringify(zadnjiB));
  const kmB = zadnjiB.km;

  // ---- D6 poslije kraja
  const rAk = await rpc(A.jwt, 'game_duel_result', { p_duel: duel });
  const rBk = await rpc(B.jwt, 'game_duel_result', { p_duel: duel });
  const R = rAk.json || {};
  const pob = kmA > kmB ? 'izazivac' : kmB > kmA ? 'protivnik' : 'nerijeseno';
  tvrdi(rAk.status === 200 && R.stanje === 'gotovo' && R.predmet === SID && R.izazivac && R.protivnik
    && R.izazivac.km === kmA && R.protivnik.km === kmB && R.izazivac.tocnih === 1 && R.protivnik.tocnih === 0
    && R.izazivac.pitanja === igraA.n && R.protivnik.pitanja === nB,
    "D6 result kao A: 'gotovo', izazivac " + kmA + ' km/1 točno/' + igraA.n + ' pitanja, protivnik ' + kmB + ' km/0/' + nB, rAk.tekst);
  tvrdi(R.pobjednik === pob, 'D6 pobjednik konzistentan s km (' + kmA + ' vs ' + kmB + ' → ' + pob + ')', String(R.pobjednik));
  tvrdi(R.izazivac && R.protivnik && R.izazivac.ja === true && R.protivnik.ja === false, 'D6 kao A: izazivac.ja=true, protivnik.ja=false', rAk.tekst);
  const RB = rBk.json || {};
  tvrdi(rBk.status === 200 && RB.stanje === 'gotovo' && RB.izazivac.km === kmA && RB.protivnik.km === kmB && RB.izazivac.ja === false && RB.protivnik.ja === true && RB.pobjednik === pob,
    'D6 kao B: isti ishod, `ja` obrnut (izazivac.ja=false, protivnik.ja=true)', rBk.tekst);
  const serR = JSON.stringify(R);
  tvrdi(!/user_id/i.test(serR) && !UUID.test(serR.replace(duel, '')), 'D6 result nema user_id ni tuđi uuid', serR);
  const rCk = await rpc(C.jwt, 'game_duel_result', { p_duel: duel });
  tvrdi(greska(rCk, '42501'), 'D6 result kao C (nesudionik) → 42501', rCk.status + ' ' + rCk.tekst);
  const vFin = await rpc(C.jwt, 'game_duel_view', { p_duel: duel });
  tvrdi(vFin.status === 200 && vFin.json.stanje === 'gotovo' && vFin.json.ja === null && !/"km"/.test(vFin.tekst),
    "D6 view kao C poslije kraja: 'gotovo', ja null, i dalje BEZ km", vFin.tekst);
  const cBvlast = await rpc(B.jwt, 'game_duel_create', { p_run: runB });
  tvrdi(greska(cBvlast, '22023'), 'D2 create iz runa koji je odgovor na dvoboj → 22023 (nema lanca dvoboja)', cBvlast.status + ' ' + cBvlast.tekst);

  // ---- D7 ljestvica
  const lj = await rpc(B.jwt, 'game_leaderboard', { p_subject: SID, p_razdoblje: 'dan' });
  tvrdi(lj.status === 200 && lj.json.ja === null && !(lj.json.redovi || []).some((x) => x.ja),
    'D7 B-ova igra dvoboja NE ulazi na ljestvicu „dan" (B nema `ja`)', JSON.stringify(lj.json && lj.json.ja));
  const ljA = await rpc(A.jwt, 'game_leaderboard', { p_subject: SID, p_razdoblje: 'dan' });
  tvrdi(ljA.status === 200 && ljA.json.ja && ljA.json.ja.km === kmA, 'D7 kontrola: A (izazov) JE na ljestvici s ' + kmA + ' km', JSON.stringify(ljA.json && ljA.json.ja));
  // B-ov izazov otvoren usred dvoboja (sBmid) je njegov NEZAVRŠENI izazov dana → nastavlja se TAJ, nikad dvoboj-run
  const sB2 = await rpc(B.jwt, 'game_start_run', { p_subject: SID });
  tvrdi(sB2.status === 200 && sB2.json.run === sBmid.json.run && sB2.json.run !== runB && sB2.json.izazov === true,
    'D7 game_start_run kao B poslije dvoboja: nastavlja B-ov vlastiti izazov (run iz sBmid), a NE dvoboj-run (run_b)', sB2.tekst);

  // ---- D8 my_duels
  const mA = await rpc(A.jwt, 'game_my_duels');
  const mB = await rpc(B.jwt, 'game_my_duels');
  const mC = await rpc(C.jwt, 'game_my_duels');
  const eA = (mA.json || []).find((x) => x.dvoboj === duel), eB = (mB.json || []).find((x) => x.dvoboj === duel);
  tvrdi(mA.status === 200 && eA && eA.ja === 'izazivac' && eA.stanje === 'gotovo' && eA.predmet === SID, "D8 A vidi dvoboj (ja 'izazivac', 'gotovo')", mA.tekst);
  tvrdi(mB.status === 200 && eB && eB.ja === 'protivnik' && eB.stanje === 'gotovo', "D8 B vidi dvoboj (ja 'protivnik', 'gotovo')", mB.tekst);
  tvrdi(mC.status === 200 && Array.isArray(mC.json) && mC.json.length === 0, 'D8 C (nesudionik) ima []', mC.tekst);
  tvrdi(!/user_id/i.test(mA.tekst + mB.tekst) && !/"km"/.test(JSON.stringify(mA.json) + JSON.stringify(mB.json)), 'D8 my_duels nema user_id ni km', mA.tekst);

  // ---- D11 napredak: dan se broji po tome kad je STVARNO igrano (g3b)
  // B-ov dvoboj-run dobiva dan popisa = jučer (simulacija: dvoboj na jučerašnjem popisu, igran danas) — niz NE smije
  // popuniti jučer. B-ov drugi run (izazov otvoren usred dvoboja) je današnji, pa je jedini dan niza danas.
  const juc = new Date(Date.parse(runARed.dan + 'T12:00:00Z') - 86400000).toISOString().slice(0, 10);   // dan popisa − 1 (HR dan, ne UTC)
  const pj = await svc('/rest/v1/game_runs?id=eq.' + runB, { method: 'PATCH', body: JSON.stringify({ dan: juc }) });
  tvrdi(pj.status < 300, 'D11 priprema: B-ov dvoboj-run ima dan popisa = jučer (service)', String(pj.status) + ' ' + JSON.stringify(pj.b).slice(0, 80));
  const np = await rpc(B.jwt, 'game_my_progress', { p_subject: null });
  const N = np.json || {};
  tvrdi(np.status === 200 && N.niz && N.niz.danas_igrao === true, 'D11 game_my_progress kao B: niz.danas_igrao = true', np.tekst);
  tvrdi(N.niz && N.niz.trenutni === 1 && N.niz.najdulji === 1, 'D11 niz = 1: jučer NIJE uključen jer B tad nije igrao (dan popisa ≠ dan igranja)', JSON.stringify(N.niz));
  const prB = (N.predmeti || []).find((x) => x.predmet === SID);
  tvrdi(prB && prB.zadnja === N.danas, 'D11 `zadnja` = danas (kad je igrano), ne jučerašnji `dan` popisa', JSON.stringify(prB) + ' danas=' + N.danas);

  // ---- D12 napušten dvoboj-run se ZAKLJUČA kad se ishod prvi put pročita (result je volatile)
  const sC = await rpc(C.jwt, 'game_start_run', { p_subject: SID });
  const igraC = await igraj(C, sC.json.run, 'KKK');
  tvrdi(sC.json.izazov === true && igraC.zadnji && igraC.zadnji.gotovo, 'D12 priprema: C-ov izazov dana završen', sC.tekst);
  const cd2 = await rpc(C.jwt, 'game_duel_create', { p_run: sC.json.run });
  const duel2 = cd2.json && cd2.json.dvoboj;
  if (duel2) stvoreni.dvoboji.push(duel2);
  tvrdi(cd2.status === 200 && duel2, 'D12 priprema: C izazove (dvoboj 2)', cd2.tekst);
  const acx = await rpc(A.jwt, 'game_duel_accept', { p_duel: duel2 });      // A prihvati i NE igra
  const runX = acx.json && acx.json.run;
  tvrdi(acx.status === 200 && runX, 'D12 priprema: A prihvati dvoboj 2 i ne igra', acx.tekst);
  const prijeR = await rpc(C.jwt, 'game_duel_result', { p_duel: duel2 });
  tvrdi(prijeR.status === 200 && prijeR.json.stanje === 'igra_protivnik', "D12 odmah poslije prihvata: result → 'igra_protivnik'", prijeR.tekst);
  const prije = (await svc('/rest/v1/game_runs?id=eq.' + runX + '&select=gotovo', { method: 'GET' })).b[0];
  tvrdi(prije && prije.gotovo === false, 'D12 (baza) run protivnika nije završen', JSON.stringify(prije));
  const staro = new Date(Date.now() - 2 * 3600000).toISOString();
  const pp = await svc('/rest/v1/game_runs?id=eq.' + runX, { method: 'PATCH', body: JSON.stringify({ pocetak: staro }) });
  tvrdi(pp.status < 300, 'D12 priprema: `pocetak` protivnikovog runa pomaknut 2 h unatrag (service)', String(pp.status));
  const sad = (await svc('/rest/v1/game_runs?id=eq.' + runX + '&select=gotovo', { method: 'GET' })).b[0];
  tvrdi(sad && sad.gotovo === false, 'D12 (baza) pomak vremena sam ne zaključava run (gotovo je još false)', JSON.stringify(sad));
  const rX = await rpc(C.jwt, 'game_duel_result', { p_duel: duel2 });
  tvrdi(rX.status === 200 && rX.json.stanje === 'gotovo' && rX.json.protivnik && rX.json.protivnik.km === 0 && rX.json.izazivac.ja === true,
    "D12 result poslije 2 h → stanje 'gotovo' s protivnikom 0 km", rX.tekst);
  const poslije = (await svc('/rest/v1/game_runs?id=eq.' + runX + '&select=gotovo,kraj', { method: 'GET' })).b[0];
  tvrdi(poslije && poslije.gotovo === true && poslije.kraj, 'D12 (baza) result je ZAKLJUČAO run (gotovo=true, kraj postavljen)', JSON.stringify(poslije));
  const nq = await rpc(A.jwt, 'game_next_question', { p_run: runX });
  tvrdi(greska(nq, '22023') && nq.tekst.includes('igra_gotova'), "D12 poslije otkrivanja protivnik NE može dalje: game_next_question → 22023 'igra_gotova'", nq.status + ' ' + nq.tekst);

  // ---- D10
  preskoci('D10 20 create-ova dnevno (53400)', 'traži 20 završenih igara jednog korisnika (~80 poziva + kvota 60 runova/h); granica je jedan `count >= 20` u SQL-u, nije mjerena ovdje');

  // ---- D9 brisanje računa B
  const del = await so.http('/auth/v1/admin/users/' + B.id, { method: 'DELETE', headers: so.svcHeaders() });
  tvrdi(del.ok, 'D9 račun protivnika B obrisan (auth admin)', String(del.status));
  const dPo = await svc('/rest/v1/game_duels?id=eq.' + duel + '&select=id,protivnik,run_b', { method: 'GET' });
  tvrdi(Array.isArray(dPo.b) && dPo.b.length === 0, 'D9 STVARNO: brisanje protivnika briše i dvoboj (FK protivnik on delete cascade)', JSON.stringify(dPo.b));
  const rAPo = await svc('/rest/v1/game_runs?id=eq.' + runA + '&select=id,km,gotovo,dvoboj_id', { method: 'GET' });
  tvrdi(Array.isArray(rAPo.b) && rAPo.b.length === 1 && rAPo.b[0].km === kmA && rAPo.b[0].gotovo === true, 'D9 A-ov run OSTAJE (km i gotovo netaknuti)', JSON.stringify(rAPo.b));
  const mAPo = await rpc(A.jwt, 'game_my_duels');
  tvrdi(mAPo.status === 200 && !(mAPo.json || []).some((x) => x.dvoboj === duel), 'D9 A više ne vidi dvoboj u my_duels', mAPo.tekst);
  const vPo = await rpc(A.jwt, 'game_duel_view', { p_duel: duel });
  tvrdi(greska(vPo, 'P0002'), 'D9 view obrisanog dvoboja → P0002', vPo.status + ' ' + vPo.tekst);

  console.log('\n  ℹ️  game_question_stats: test je dodao ' + odgovoraUAgregat + ' odgovora u agregat težine (ne da se pomesti)');
}

async function pometenost() {
  console.log('\n--- pometenost ---');
  await so.pometi();
  const ids = stvoreni.korisnici;
  if (!ids.length) { tvrdi(false, 'Z nijedan korisnik nije stvoren'); return; }
  for (const [t, kol] of [['game_duels', 'izazivac'], ['game_duels', 'protivnik'], ['game_runs', 'user_id'], ['game_answers', 'user_id'],
    ['game_league_members', 'user_id'], ['game_league_bans', 'user_id'], ['game_league_attempts', 'user_id'], ['game_leagues', 'owner_id']]) {
    const r = await svc('/rest/v1/' + t + '?' + kol + '=in.' + inList(ids) + '&select=' + kol, { method: 'GET' });
    tvrdi(Array.isArray(r.b) && r.b.length === 0, 'Z ' + t + '.' + kol + ': nema redaka za jednokratne korisnike', JSON.stringify(r.b).slice(0, 120));
  }
  if (stvoreni.dvoboji.length) {
    const r = await svc('/rest/v1/game_duels?id=in.' + inList(stvoreni.dvoboji) + '&select=id', { method: 'GET' });
    tvrdi(Array.isArray(r.b) && r.b.length === 0, 'Z game_duels: stvoreni dvoboji ne postoje', JSON.stringify(r.b).slice(0, 120));
  }
  for (const id of ids) {
    const r = await svc('/auth/v1/admin/users/' + id, { method: 'GET' });
    tvrdi(r.status === 404, 'Z račun ' + id.slice(0, 8) + '… ne postoji', String(r.status));
  }
}

let pometeno = false;
async function izlaz(kod) {
  if (!pometeno) { pometeno = true; await so.pometi().catch(() => {}); }
  process.exit(kod);
}
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { console.error('\n⚠️ prekid (' + sig + ') — pometam jednokratne korisnike'); izlaz(130); });

(async () => {
  let pao = null;
  try { await glavno(); } catch (e) { pao = e; console.error('❌', e); }
  finally { pometeno = true; try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e); } }
  console.log(`\n${pal || pao ? '❌' : '✅'} ${ukupno - pal}/${ukupno} prošlo`);
  process.exit(pal || pao ? 1 : 0);
})();
