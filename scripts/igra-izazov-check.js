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
//   I9 napredak (`game_my_progress`): anon odbijen bez podataka; prijavljeni dobije sva polja prava tipa
//   I10 rekord predmeta ≥ km runa odigranog u ovoj skripti, `igre[0]` je taj zadnji run, niz je danas ≥ 1 i `danas_igrao`
//   I11 promašeno: krivi odgovor → ključ (sha256(tekst)[0..16]) JE u `promaseno`; točan na ISTO pitanje u novom runu → NIJE
//        (ako se isto pitanje ne dobije u nekoliko runova: ⏭️ uz razlog, ne tihi prolaz)
//   I11b `puta`: još jedan krivi odgovor na isto pitanje → puta = prije + 1 (točno, ne ≥)
//   I12 filter `p_subject`: nepostojeći predmet → prazne liste; '' ili > 100 znakova → 22023
//        (AI-token se ne testira: ne može se lako napraviti)
//   I13 naslovnica (`game_landing`, g3c): anon → 200 i sva polja prava tipa (danas, igraca_danas, predmet, igraca_predmet, top[≤3]);
//        u serijaliziranom izlazu NEMA `user_id` ni ničeg što liči na uuid; poslije izazova prijavljenog: igraca_danas ≥ 1,
//        a za p_subject = SID → predmet === SID i igraca_predmet ≥ 1; `ime` je string ILI null (null = bez nadimka → klijent „Igrač");
//        IME PO PRAVILU LJESTVICE (Leon 22.12., g3c): visibility se NE filtrira — staging račun dobiva PRIVREMEN nadimak service
//        ključem (vraća se u finally — račun dijeli test:authed), ostaje visibility='private', i AKO je u top 3 predmeta SID
//        (mjesto iz `game_leaderboard(SID,'dan').ja`), njegov nadimak JE u `top` s točnim mjestom/km; inače ⏭️ uz razlog;
//        nepostojeći p_subject → predmet pada na najigraniji (nije null, igraca_danas > 0);
//        '' ili 101 znak → 22023. Javni put (visibility='public') se kroz REST ne može postaviti → mjeri ga SQL, ne ova skripta.

const fs = require('fs');
const crypto = require('crypto');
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
/** Start runa prijavljenog: kvota je 60 runova/h (53400) → jasna poruka umjesto `undefined` dalje. */
async function startJwt(jwt) {
  const r = await rpc('game_start_run', { p_subject: SID }, jwt);
  if (r.status !== 200 || !r.b || !r.b.run) {
    console.error('❌ game_start_run nije uspio (' + r.status + ' ' + JSON.stringify(r.b) + ')' +
      (JSON.stringify(r.b).includes('igra_ucestalost') ? ' — kvota runova: pričekaj sat pa ponovi' : ''));
    process.exit(1);
  }
  return r;
}
/** Dovrši run krivim odgovorima (ne ostavljaj nedovršen vježbovni run). */
async function dovrsi(run, jwt) {
  for (let i = 0; i < 6; i++) {
    const p = await rpc('game_next_question', { p_run: run }, jwt);
    if (p.status !== 200 || p.b.gotovo) return;
    const t = await tocanZa(p.b.pitanje);
    const o = await rpc('game_answer', { p_run: run, p_odgovor: p.b.opcije.find((x) => x !== t) }, jwt);
    if (o.b.gotovo) return;
  }
}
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
  // 3/6: ugovor sa STVARNIM serverom (klijentski test ga laže) — gost nikad ne nastavlja, `tocnih` je broj
  tvrdi(s.b.nastavljen === false && s.b.tocnih === 0, 'I1 gost: nastavljen === false, tocnih === 0 (klijent po tome ne šalje drugi igra_start)', JSON.stringify(s.b));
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
    const a = await startJwt(jwt);
    const b = await startJwt(jwt);
    tvrdi(a.status === 200 && (a.b.izazov === true || a.b.izazov === false) && b.b.run === (a.b.izazov ? a.b.run : b.b.run),
      'I5 prijavljeni: nedovršen izazov se NASTAVLJA (isti run)', JSON.stringify({ a: a.b, b: b.b }));
    if (a.b.izazov) tvrdi(b.b.nastavljen === true && b.b.tocnih === a.b.tocnih && b.b.broj === a.b.broj,
      'I5 nastavak: nastavljen === true, tocnih i broj sa servera', JSON.stringify({ a: a.b, b: b.b }));
    // dovrši taj run (tri kriva)
    for (let i = 0; i < 6; i++) {
      const p = await rpc('game_next_question', { p_run: a.b.run }, jwt);
      if (p.status !== 200 || p.b.gotovo) break;
      const t = await tocanZa(p.b.pitanje);
      const o = await rpc('game_answer', { p_run: a.b.run, p_odgovor: i === 0 ? t : p.b.opcije.find((x) => x !== t) }, jwt);
      if (o.b.gotovo) break;
    }
    const c = await startJwt(jwt);
    tvrdi(c.status === 200 && c.b.izazov === false && c.b.run !== a.b.run, 'I5 poslije izazova dana nova igra = vježba (ne broji)', JSON.stringify(c.b));
    tvrdi(c.b.nastavljen === false, 'I5 nova vježba: nastavljen === false', JSON.stringify(c.b));
    if (c.b && c.b.run) await dovrsi(c.b.run, jwt);   // ne ostavljaj nedovršen run `c`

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

    // ===== I9–I12: napredak prijavljenog (game_my_progress) =====
    const kljuc = (t) => crypto.createHash('sha256').update(t, 'utf8').digest('hex').slice(0, 16);

    const anonNap = await rpc('game_my_progress', { p_subject: null });
    tvrdi([401, 403].includes(anonNap.status) || (anonNap.b && anonNap.b.code === '42501'),
      'I9 anon: game_my_progress odbijen', anonNap.status + ' ' + JSON.stringify(anonNap.b).slice(0, 100));
    tvrdi(!(anonNap.b && (anonNap.b.predmeti || anonNap.b.igre || anonNap.b.promaseno)), 'I9 anon ne dobije nikakve podatke');

    // run R1: prvo pitanje KRIVO (namjerno), drugo točno, pa kriva do kraja
    const r1 = await startJwt(jwt);
    let kmR1 = 0, Q1 = null, brojOdg = 0, zadnjaR1 = null;
    for (let i = 0; i < 40; i++) {
      const p = await rpc('game_next_question', { p_run: r1.b.run }, jwt);
      if (p.status !== 200 || p.b.gotovo) break;
      const t = await tocanZa(p.b.pitanje);
      const krivo = p.b.opcije.find((o) => o !== t);
      if (i === 0) Q1 = p.b.pitanje;
      const o = await rpc('game_answer', { p_run: r1.b.run, p_odgovor: (i === 1 ? t : krivo) }, jwt);
      brojOdg++; zadnjaR1 = o.b; kmR1 = o.b.km;
      if (o.b.gotovo) break;
    }
    tvrdi(Q1 && zadnjaR1 && zadnjaR1.gotovo === true, 'I10 priprema: run R1 odigran do kraja', JSON.stringify(zadnjaR1));

    const n1 = await rpc('game_my_progress', { p_subject: null }, jwt);
    const N = n1.b || {};
    const tipovi = n1.status === 200 && typeof N.danas === 'string' && Array.isArray(N.predmeti) && Array.isArray(N.igre) && Array.isArray(N.promaseno)
      && N.niz && typeof N.niz.trenutni === 'number' && typeof N.niz.najdulji === 'number' && typeof N.niz.danas_igrao === 'boolean';
    tvrdi(tipovi, 'I9 oblik odgovora: danas, predmeti[], niz{trenutni,najdulji,danas_igrao}, igre[], promaseno[]', JSON.stringify(N).slice(0, 160));
    const pr = (N.predmeti || []).find((x) => x.predmet === SID);
    tvrdi(pr && typeof pr.rekord === 'number' && typeof pr.igara === 'number' && typeof pr.zadnja === 'string',
      'I9 `predmeti` sadrži ' + SID + ' s poljima rekord/igara/zadnja', JSON.stringify(pr));
    tvrdi(pr && pr.rekord >= kmR1 && (N.igre || []).filter((g) => g.predmet === SID).every((g) => g.km <= pr.rekord),
      'I10 rekord = max km runova (≥ km runa R1, ≥ km svake prikazane igre)', JSON.stringify({ rekord: pr && pr.rekord, kmR1 }));
    const g0 = (N.igre || [])[0];
    tvrdi(g0 && g0.predmet === SID && g0.km === kmR1 && g0.pitanja === brojOdg && g0.gotovo === true,
      'I10 `igre[0]` je zadnji run (isti km i broj pitanja)', JSON.stringify(g0));
    tvrdi(N.niz && N.niz.danas_igrao === true && N.niz.trenutni >= 1 && N.niz.najdulji >= N.niz.trenutni,
      'I10 niz: danas_igrao, trenutni ≥ 1, najdulji ≥ trenutni', JSON.stringify(N.niz));
    tvrdi((N.igre || []).length <= 20 && (N.promaseno || []).length <= 100, 'I10 izlaz ograničen: igre ≤ 20, promašeno ≤ 100');

    // I11 promašeno
    const k1 = kljuc(Q1);
    const sad = (N.promaseno || []).find((x) => x.predmet === SID && x.kljuc === k1);
    tvrdi(!!sad && sad.puta >= 1, 'I11 pitanje na koje sam krivo odgovorio JE u `promaseno` (ključ ' + k1 + ')', JSON.stringify((N.promaseno || []).slice(0, 3)));

    // Nađi isto pitanje u NOVIM runovima (najviše 4) i odgovori na njega `kakoOdgovori`; ostala pitanja točno
    // (dublje u set), a run se na kraju dovrši krivima — ne ostavljamo nedovršen run.
    async function odgovoriNaQ1(tocno) {
      for (let pokusaj = 0; pokusaj < 4; pokusaj++) {
        const r = await startJwt(jwt);
        let nasao = false;
        for (let i = 0; i < 40 && !nasao; i++) {
          const p = await rpc('game_next_question', { p_run: r.b.run }, jwt);
          if (p.status !== 200 || p.b.gotovo) break;
          const t = await tocanZa(p.b.pitanje);
          let odg = t;
          if (p.b.pitanje === Q1) { nasao = true; if (!tocno) odg = p.b.opcije.find((x) => x !== t); }
          const o = await rpc('game_answer', { p_run: r.b.run, p_odgovor: odg }, jwt);
          if (o.b.gotovo) break;
        }
        await dovrsi(r.b.run, jwt);
        if (nasao) return true;
      }
      return false;
    }

    // I11b `puta`: još jedan KRIV odgovor na isto pitanje → puta = prije + 1 (razlika ne ovisi o staroj povijesti)
    const PUTA_RAZLIKA = 1;
    const prijePuta = sad && sad.puta;
    if (await odgovoriNaQ1(false)) {
      const nPuta = await rpc('game_my_progress', { p_subject: null }, jwt);
      const poslije = (nPuta.b.promaseno || []).find((x) => x.predmet === SID && x.kljuc === k1);
      tvrdi(!!poslije && poslije.puta === prijePuta + PUTA_RAZLIKA, 'I11 `puta`: novi krivi odgovor na isto pitanje → puta = prije + ' + PUTA_RAZLIKA,
        JSON.stringify({ prije: prijePuta, poslije: poslije && poslije.puta }));
    } else console.log('  ⏭️  I11 `puta` preskočeno: isto pitanje se nije pojavilo u 4 nova runa (slučajni redoslijed)');

    // I11 točan odgovor skida pitanje s popisa
    if (await odgovoriNaQ1(true)) {
      const n2 = await rpc('game_my_progress', { p_subject: null }, jwt);
      tvrdi(n2.status === 200 && !(n2.b.promaseno || []).some((x) => x.predmet === SID && x.kljuc === k1),
        'I11 poslije TOČNOG odgovora na isto pitanje više NIJE u `promaseno`');
    } else console.log('  ⏭️  I11 „točan odgovor skida promašeno" preskočeno: isto pitanje se nije pojavilo u 4 nova runa (slučajni redoslijed)');

    // I12 filter
    const nep = await rpc('game_my_progress', { p_subject: 'nema-takvog-predmeta' }, jwt);
    tvrdi(nep.status === 200 && nep.b.predmeti.length === 0 && nep.b.igre.length === 0 && nep.b.promaseno.length === 0,
      'I12 nepostojeći predmet → prazne liste', JSON.stringify(nep.b).slice(0, 120));
    const filtrirano = await rpc('game_my_progress', { p_subject: SID }, jwt);
    tvrdi(filtrirano.status === 200 && filtrirano.b.predmeti.every((x) => x.predmet === SID) && filtrirano.b.igre.every((x) => x.predmet === SID),
      'I12 filter na ' + SID + ' vraća samo taj predmet');
    const prazan = await rpc('game_my_progress', { p_subject: '' }, jwt);
    tvrdi(prazan.status >= 400 && JSON.stringify(prazan.b).includes('22023'), 'I12 prazan string = greška 22023', JSON.stringify(prazan.b).slice(0, 100));
    const dug = await rpc('game_my_progress', { p_subject: 'x'.repeat(101) }, jwt);
    tvrdi(dug.status >= 400 && JSON.stringify(dug.b).includes('22023'), 'I12 predmet > 100 znakova = greška 22023', JSON.stringify(dug.b).slice(0, 100));

    // ===== I13: naslovnica (game_landing) — poslije izazova danas, pa je igraca_danas ≥ 1 =====
    const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
    const an = await rpc('game_landing', { p_subject: null });
    const A = an.b || {};
    tvrdi(an.status === 200 && typeof A.danas === 'string' && typeof A.igraca_danas === 'number' && typeof A.igraca_predmet === 'number'
      && (A.predmet === null || typeof A.predmet === 'string') && Array.isArray(A.top) && A.top.length <= 3,
      'I13 anon game_landing: 200, polja danas/igraca_danas/predmet/igraca_predmet/top[≤3] prava tipa', an.status + ' ' + JSON.stringify(an.b).slice(0, 160));
    tvrdi(A.top.every((x) => typeof x.mjesto === 'number' && (typeof x.ime === 'string' || x.ime === null) && typeof x.km === 'number' && Object.keys(x).sort().join() === 'ime,km,mjesto'),
      'I13 svaka stavka `top` ima SAMO mjesto/ime/km', JSON.stringify(A.top));
    const ser = JSON.stringify(an.b);
    tvrdi(!/user_id/i.test(ser) && !UUID.test(ser), 'I13 izlaz nema `user_id` ni ičeg nalik uuid-u', ser.slice(0, 160));
    tvrdi(A.igraca_danas >= 1, 'I13 poslije izazova prijavljenog danas: igraca_danas ≥ 1', String(A.igraca_danas));
    const zaS = await rpc('game_landing', { p_subject: SID });
    tvrdi(zaS.status === 200 && zaS.b.predmet === SID && zaS.b.igraca_predmet >= 1,
      'I13 p_subject = ' + SID + ' (igran danas) → predmet === ' + SID + ', igraca_predmet ≥ 1', JSON.stringify(zaS.b).slice(0, 160));
    // PRIVATNOST (stvarna): račun MORA imati nadimak (inače bi ga `top` izostavio i zbog `handle is null`), a ostaje `private`.
    // ⚠️ Račun je ZAJEDNIČKI s `test:authed` (jedan staging račun): nadimak koji ostane ruši profilne authed testove
    // (21.12.: profile-shelf ⑤ i profile-jezik ③ pali čim je računu ostao nadimak). Zato se nadimak postavlja SAMO
    // privremeno, service ključem (RPC ga ne zna obrisati i ima 30 dana zabrane promjene), i u `finally` VRAĆA.
    const uid = (JSON.parse(Buffer.from(jwt.split('.')[1], 'base64').toString()) || {}).sub;
    const SERVIS = env.STAGING_SUPABASE_SERVICE_KEY;
    const servis = (put, opt) => fetch(URL + put, Object.assign({}, opt, {
      headers: { apikey: SERVIS, Authorization: 'Bearer ' + SERVIS, 'Content-Type': 'application/json', Prefer: 'return=representation' },
    })).then(async (r) => ({ status: r.status, b: await r.json().catch(() => null) }));
    if (!SERVIS) {
      console.log('  ⏭️  I13 PRIVATNOST preskočena: nema STAGING_SUPABASE_SERVICE_KEY (nadimak se ne smije ostaviti na zajedničkom računu)');
    } else {
      const prije = await servis('/rest/v1/profile_identity?select=handle,handle_changed_at,visibility&user_id=eq.' + uid, { method: 'GET' });
      const staro = Array.isArray(prije.b) && prije.b[0];
      const nadimak = (staro && staro.handle) || ('igra_' + crypto.randomBytes(4).toString('hex'));
      try {
        if (!staro || !staro.handle) {
          const up = await servis('/rest/v1/profile_identity?user_id=eq.' + uid, { method: 'PATCH', body: JSON.stringify({ handle: nadimak }) });
          tvrdi(up.status === 200 && Array.isArray(up.b) && up.b.length === 1, 'I13 priprema: privremeni nadimak ' + nadimak, JSON.stringify(up.b).slice(0, 120));
        }
        tvrdi(!staro || staro.visibility === 'private', 'I13 priprema: račun je visibility = private', JSON.stringify(staro));
        const zaPriv = await rpc('game_landing', { p_subject: SID });
        const lj = await rpc('game_leaderboard', { p_subject: SID, p_razdoblje: 'dan' }, jwt);
        const ja = lj.b && lj.b.ja;
        tvrdi(zaPriv.status === 200 && zaPriv.b.igraca_predmet >= 1 && ja && ja.mjesto >= 1,
          'I13 priprema: privatni račun je igrao SID i ima mjesto na ljestvici „dan"', JSON.stringify(lj.b && lj.b.ja));
        const ser2 = JSON.stringify(zaPriv.b);
        tvrdi(!/user_id/i.test(ser2) && !UUID.test(ser2), 'I13 izlaz s imenima nema `user_id` ni uuid', ser2.slice(0, 160));
        if (!ja || ja.mjesto > 3) {
          console.log('  ⏭️  I13 IME U TOP 3 preskočeno: račun je na mjestu ' + (ja && ja.mjesto) + ' (> 3) na ljestvici „dan" za ' + SID + ' — njegov nadimak legitimno nije u top 3');
        } else if (zaPriv.b.top.length === 3 && zaPriv.b.top.every((x) => x.mjesto === ja.mjesto) && !zaPriv.b.top.some((x) => x.ime === nadimak)) {
          // izjednačenje (recenzija 22.12.): više od tri igrača dijeli mjesto računa → `limit 3` ga legitimno izostavi
          console.log('  ⏭️  I13 IME U TOP 3 preskočeno: više od tri igrača dijeli mjesto ' + ja.mjesto + ' pa račun legitimno ne stane u top 3');
        } else {
          const stavka = zaPriv.b.top.find((x) => x.ime === nadimak);
          const km = ja.km;
          tvrdi(!!stavka && stavka.mjesto === ja.mjesto && typeof km === 'number' && stavka.km === km,
            'I13 IME PO PRAVILU LJESTVICE: privatni račun s nadimkom „' + nadimak + '" (mjesto ' + ja.mjesto + ') JE u `top` s točnim mjestom/km',
            JSON.stringify(zaPriv.b.top) + ' · ljestvica ja=' + JSON.stringify(ja) + ' km=' + km);
        }
      } finally {
        if (!staro || !staro.handle) {
          const vr = await servis('/rest/v1/profile_identity?user_id=eq.' + uid, { method: 'PATCH',
            body: JSON.stringify({ handle: null, handle_changed_at: staro ? staro.handle_changed_at : null }) });
          tvrdi(vr.status === 200, 'I13 pospremanje: nadimak vraćen na prazno (račun kakav je bio)', JSON.stringify(vr.b).slice(0, 120));
        }
      }
    }
    const nepL = await rpc('game_landing', { p_subject: 'nema-takvog-predmeta' });
    tvrdi(nepL.status === 200 && typeof nepL.b.predmet === 'string' && nepL.b.predmet !== 'nema-takvog-predmeta' && nepL.b.igraca_danas >= 1,
      'I13 nepostojeći p_subject → predmet pada na najigraniji dana (nije null)', JSON.stringify(nepL.b).slice(0, 160));
    const prL = await rpc('game_landing', { p_subject: '' });
    tvrdi(prL.status >= 400 && JSON.stringify(prL.b).includes('22023'), 'I13 prazan string = 22023', JSON.stringify(prL.b).slice(0, 100));
    const dugL = await rpc('game_landing', { p_subject: 'x'.repeat(101) });
    tvrdi(dugL.status >= 400 && JSON.stringify(dugL.b).includes('22023'), 'I13 predmet > 100 znakova = 22023', JSON.stringify(dugL.b).slice(0, 100));
  }

  console.log(`\n${pal ? '❌' : '✅'} ${ukupno - pal}/${ukupno} prošlo`);
  process.exit(pal ? 1 : 0);
})().catch((e) => { console.error('❌', e); process.exit(1); });
