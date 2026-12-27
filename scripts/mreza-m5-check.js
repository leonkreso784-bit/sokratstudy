/* eslint-disable no-console */
// ===== MREŽA 5/1 — baza praćenja, blokiranja i prikaza `pratim`, kroz PostgREST + JWT =====
// Pokreni: `npm run test:mreza-m5`   (m2, m3, m4, m5-pracenje.sql pa w1-pocetna.sql moraju biti primijenjeni)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m5-pracenje.sql` i `w1-pocetna.sql`. Ovdje se NE potvrđuje SQL nego
// ugovor: gdje ga SQL ne drži, tvrdnja PADA dok se SQL ne popravi.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmeti `zz-test-<hex>` pometu se u `finally` i na prekid.
//
// ⚠️ Ugovor promijenjen poslije recenzije (25.12.): `blokiraj` gasi samo MOJE praćenje, blokirani me i dalje smije
//    pratiti; `profil_javni` blokatoru vraća praznu ljusku; prebrza promjena = `odnos_prebrzo`. Jedini svjesni znak
//    blokade prema blokiranom je `komentar_nedostupan`.
//
// GRANICE: brane 500/100 (ljudi, blokirani) se ne pune; utrke su uzorak, ne dokaz; obrnuta provjera nad SQL-om
// nije moguća odavde (nema DDL-a).

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { isDeepStrictEqual } = require('util');

const ROOT = path.join(__dirname, '..');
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

// ---- mjerač ---------------------------------------------------------------------------------------
const grupe = new Map();
const pali = [], preskoceni = [], opazanja = [];
let grupa = '?';
const red = () => { if (!grupe.has(grupa)) grupe.set(grupa, { ok: 0, pal: 0, skip: 0 }); return grupe.get(grupa); };
const nova = (ime) => { grupa = ime; console.log('\n— ' + ime); red(); };
const record = (ime, uvjet, detalj) => {
  if (uvjet) { red().ok++; console.log('  ✅ ' + ime); }
  else { red().pal++; pali.push('[' + grupa + '] ' + ime); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 500) : '')); }
  return !!uvjet;
};
const opazi = (t) => { opazanja.push(t); console.log('  ℹ️  ' + t); };

// ---- pozivi ---------------------------------------------------------------------------------------
const zaglavlja = (tok, extra) => Object.assign({ apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, extra);
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
// Izuzeta su samo dva starija RPC-a koji vlasniku vraćaju NJEGOV vlastiti redak identiteta (i njegov `user_id`).
const VRACA_SVOJ_REDAK = ['set_profile_handle', 'set_profile_identity'];
const javni = [];   // sirovi tekstovi SVIH mrežnih odgovora pozvanih anonimno ili korisničkim tokenom
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (tok !== so.SERVICE && !VRACA_SVOJ_REDAK.includes(ime)) javni.push({ ime, tekst: r.tekst });
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };
async function umetni(tablica, redovi) {
  const r = await svc('/rest/v1/' + tablica, { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(redovi) });
  if (!Array.isArray(r.json)) throw new Error('priprema: insert ' + tablica + ' → ' + r.status + ' ' + r.tekst.slice(0, 300));
  return r.json;
}

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));
const RAZMAK = 2500;
const jeIste = (a, b) => isDeepStrictEqual(a, b);
const skup = (a) => a.slice().sort();
const inUpit = (a) => 'in.(' + a.join(',') + ')';

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const predmet = () => 'zz-test-' + hex(5);
const S1 = predmet();   // praćen predmet
const S2 = predmet();   // nepraćen
const S3 = predmet();   // straničenje
const BL = predmet();   // blokiranje
const PREDMETI = [S1, S2, S3, BL];
const stanje = { korisnici: [], mailovi: [], nadimci: [] };

async function prijava(email, password) {
  for (let i = 0; ; i++) {
    try { return await so.prijava(email, password); }
    catch (e) {
      if (i >= 20 || !/^signIn 429/.test(e.message)) throw e;
      console.log('     prijava: 429, čekam 30 s');
      await spavaj(30000);
    }
  }
}
/** Nov profil je po zadanom PRIVATAN; `vidljivost` ga otvara kroz korisnikov RPC. */
async function novi(oznaka, vidljivost = 'public') {
  const k = await so.noviKorisnik({ prefiks: 'm5-' + oznaka });
  stanje.korisnici.push(k.id);
  stanje.mailovi.push(k.email);
  k.jwt = await prijava(k.email, k.password);
  k.nadimak = 'm5' + hex(5);
  await mora(k, 'set_profile_handle', { p_handle: k.nadimak });
  stanje.nadimci.push(k.nadimak);
  if (vidljivost !== 'private') await mora(k, 'set_profile_visibility', { p_vidljivost: vidljivost });
  return k;
}
async function mora(k, ime, args) {
  const r = await rpc(k.jwt, ime, args);
  if (!uspjeh(r)) throw new Error('priprema: ' + ime + ' ' + opis(r));
  return r.json;
}

const pratiP = (k, subject, da) => rpc(k.jwt, 'prati_predmet', { p_subject: subject, p_prati: da });
const pratiO = (k, handle, da) => rpc(k.jwt, 'prati_osobu', { p_handle: handle, p_prati: da });
const blok = (k, handle, da) => rpc(k.jwt, 'blokiraj', { p_handle: handle, p_blokiraj: da });
const moje = async (k) => mora(k, 'moje_pracenje', {});
const odnos = (k, handle) => rpc(k.jwt, 'profil_odnos', { p_handle: handle });
const mojiOdnosi = async (k) => (await moje(k)).osobe.map((o) => o.nadimak);

const prije = (h) => new Date(Date.now() - h * 3600000).toISOString();
let sat = 30;   // svaka stavka nešto novija od prethodne, da je poredak jednoznačan
const vrijeme = () => prije(sat -= 0.01);
const objava = async (autor, subject, oznaka) => (await umetni('community_posts',
  [{ subject_id: subject, author_id: autor.id, naslov: oznaka + ' ' + hex(3), payload: {}, created_at: vrijeme() }]))[0].id;
const tema = async (autor, subject, oznaka) => (await umetni('community_threads',
  [{ subject_id: subject, author_id: autor.id, vrsta: 'pitanje', naslov: oznaka + ' ' + hex(3), created_at: vrijeme() }]))[0].id;
/** Komentar mimo RPC-a i star 48 h: ne troši dnevnu kvotu testnog računa. */
const komentar = async (autor, cilj, id, tekst, roditelj) => (await umetni('community_comments', [{
  post_id: cilj === 'objava' ? id : null, thread_id: cilj === 'rasprava' ? id : null,
  parent_id: roditelj || null, author_id: autor.id, tekst, created_at: vrijeme()
}]))[0].id;
const komentiraj = (k, cilj, id, tekst, roditelj) => rpc(k.jwt, 'komentiraj',
  Object.assign({ p_cilj: cilj, p_id: id, p_tekst: tekst }, roditelj ? { p_roditelj: roditelj } : {}));

const tok = (token, prikaz, extra) => rpc(token, 'pocetna_popis', Object.assign({ p_prikaz: prikaz }, extra));
const idevi = (r, kljuc = 'stavke') => (r.json && Array.isArray(r.json[kljuc]) ? r.json[kljuc].map((x) => x.id) : null);

const pracenjeOsoba = (a, b) => redci('/rest/v1/community_follows_people?follower_id=eq.' + a.id + '&followed_id=eq.' + b.id + '&select=aktivan');
const blokada = (a, b) => redci('/rest/v1/community_blocks?blocker_id=eq.' + a.id + '&blocked_id=eq.' + b.id + '&select=aktivan');
const zivo = (r) => r.length === 1 && r[0].aktivan === true;
const ugaseno = (r) => r.length === 1 && r[0].aktivan === false;

// ---- 1 ovlasti ------------------------------------------------------------------------------------
async function ovlasti() {
  nova('1 gost i AI-token');
  const V = await novi('ov'), C = await novi('ovc');
  const POZIVI = [
    ['prati_predmet', { p_subject: S1, p_prati: true }],
    ['prati_osobu', { p_handle: C.nadimak, p_prati: true }],
    ['blokiraj', { p_handle: C.nadimak, p_blokiraj: true }],
    ['moje_pracenje', {}],
    ['profil_odnos', { p_handle: C.nadimak }]
  ];
  const ai = (await so.oauthToken(V.jwt)).token;
  const brava = (ime, r) => r.status === 403 && !!r.json && r.json.code === '42501'
    && (r.json.message === 'permission denied for function ' + ime || /^mreza_zabranjeno:/.test(r.json.message));
  for (const [ime, args] of POZIVI) {
    const g = await rpc(so.ANON, ime, args);
    record('gost: ' + ime + ' odbijen (42501)', bezPrava(g), opis(g));
    const a = await rpc(ai, ime, args);
    record('AI-token: ' + ime + ' odbijen potpisom brave (403/42501)', brava(ime, a), opis(a));
  }
  const g = await tok(so.ANON, 'pratim');
  record('gost: prikaz `pratim` → 42501 auth_required', bezPrava(g) && g.json.message === 'auth_required', opis(g));
  const kg = await tok(so.ANON, 'novo');
  record('kontrola: gost ostale prikaze i dalje dobiva', uspjeh(kg), opis(kg));
  const a = await tok(ai, 'pratim');
  record('AI-token: prikaz `pratim` odbijen potpisom brave', brava('pocetna_popis', a), opis(a));
  const p = await moje(V);
  record('poslije gostovih i AI pokušaja nijedan red nije nastao', jeIste(p, { predmeti: [], osobe: [], blokirani: [] }), JSON.stringify(p));
  for (const [ime, args] of POZIVI) {
    if (ime === 'blokiraj') continue;
    const r = await rpc(V.jwt, ime, args);
    record('kontrola: isti poziv običnim tokenom prolazi: ' + ime, uspjeh(r), opis(r));
  }
  const kb = await blok(V, C.nadimak, true);
  record('kontrola: isti poziv običnim tokenom prolazi: blokiraj', uspjeh(kb) && jeIste(kb.json, { nadimak: C.nadimak, blokiran: true }), opis(kb));
  const kp = await tok(V.jwt, 'pratim');
  record('kontrola: `pratim` običnim tokenom prolazi', uspjeh(kp) && kp.json.prikaz === 'pratim', opis(kp));

  const POMOCNE = [
    ['_mreza_skriven', { p_uid: so.NULA, p_autor: so.NULA }],
    ['_mreza_pratim', { p_uid: so.NULA, p_subject: S1, p_autor: so.NULA }],
    ['_mreza_osoba', { p_handle: C.nadimak }]
  ];
  for (const [ime, args] of POMOCNE) {
    const s = await rpc(so.SERVICE, ime, args);
    record('kontrola: ' + ime + ' postoji pod tim potpisom (servisni ključ ne dobiva 404)', s.status !== 404, opis(s));
    for (const [tko, t] of [['anon', so.ANON], ['prijavljeni', V.jwt], ['AI-token', ai]]) {
      const r = await rpc(t, ime, args);
      record(ime + ' nije pozivna kroz REST: ' + tko + ' (42501)', bezPrava(r), opis(r));
    }
  }
}

async function tablice() {
  nova('2 tablice zatvorene');
  const A = await novi('tb'), B = await novi('tbb');
  await umetni('community_follows_subjects', [{ user_id: A.id, subject_id: S1 }]);
  await umetni('community_follows_people', [{ follower_id: A.id, followed_id: B.id }]);
  await umetni('community_blocks', [{ blocker_id: B.id, blocked_id: A.id }]);
  const T = [
    ['community_follows_subjects', 'user_id', { user_id: A.id, subject_id: S2 }],
    ['community_follows_people', 'follower_id', { follower_id: A.id, followed_id: B.id }],
    ['community_blocks', 'blocker_id', { blocker_id: A.id, blocked_id: B.id }]
  ];
  for (const [ime, kljuc, redak] of T) {
    const s = await svc('/rest/v1/' + ime + '?select=*&limit=1');
    record('kontrola: ' + ime + ' postoji i servisni ključ ju čita', uspjeh(s) && s.json.length === 1, opis(s));
    for (const [tko, t] of [['anon', so.ANON], ['authenticated', A.jwt]]) {
      const put = '/rest/v1/' + ime, f = '?' + kljuc + '=eq.' + A.id;
      const pokusaji = [
        ['čitanje', await zahtjev(put + '?select=*', { headers: zaglavlja(t) })],
        ['umetanje', await zahtjev(put, { method: 'POST', headers: zaglavlja(t), body: JSON.stringify(redak) })],
        ['izmjena', await zahtjev(put + f, { method: 'PATCH', headers: zaglavlja(t), body: JSON.stringify({ aktivan: false }) })],
        ['brisanje', await zahtjev(put + f, { method: 'DELETE', headers: zaglavlja(t) })]
      ];
      for (const [sto, r] of pokusaji) record(ime + ': ' + tko + ' ' + sto + ' odbijeno (42501)', bezPrava(r), opis(r));
    }
  }
  record('poslije pokušaja redovi su netaknuti',
    zivo(await pracenjeOsoba(A, B)) && zivo(await blokada(B, A)) && (await blokada(A, B)).length === 0);
}

// ---- 3–5 praćenje ---------------------------------------------------------------------------------
async function praceenjePredmeta() {
  nova('3 prati predmet');
  const V = await novi('pp');
  const redovi = () => redci('/rest/v1/community_follows_subjects?user_id=eq.' + V.id + '&select=subject_id,aktivan');
  let r = await pratiP(V, S1, false);
  record('prekid nikad praćenog predmeta prolazi i ne stvara red', uspjeh(r) && (await redovi()).length === 0, opis(r));
  r = await pratiP(V, S1, true);
  record('uključi: {predmet, pratim:true}', uspjeh(r) && jeIste(r.json, { predmet: S1, pratim: true }), opis(r));
  r = await pratiP(V, S1, true);
  record('ponovljeno uključivanje odmah prolazi (idempotentno)', uspjeh(r) && r.json.pratim === true, opis(r));
  record('jedan red, predmet jednom u moje_pracenje', (await redovi()).length === 1 && jeIste((await moje(V)).predmeti, [S1]));
  r = await pratiP(V, S1, false);
  record('isključivanje unutar 2 s → 53400 odnos_prebrzo', greska(r, '53400', 'odnos_prebrzo'), opis(r));
  record('odbijena promjena nije provedena', zivo(await redovi()));
  await spavaj(RAZMAK);
  r = await pratiP(V, S1, false);
  record('poslije 2 s isključi', uspjeh(r) && jeIste(r.json, { predmet: S1, pratim: false }), opis(r));
  r = await pratiP(V, S1, false);
  record('ponovljeno isključivanje prolazi (idempotentno)', uspjeh(r), opis(r));
  record('red ostaje ugašen, popis prazan', ugaseno(await redovi()) && jeIste((await moje(V)).predmeti, []));
  r = await pratiP(V, S1, true);
  record('ponovno uključivanje unutar 2 s → odnos_prebrzo', greska(r, '53400', 'odnos_prebrzo'), opis(r));
  await spavaj(RAZMAK);
  r = await pratiP(V, S1, true);
  record('poslije 2 s opet uključi, i dalje jedan red', uspjeh(r) && zivo(await redovi()), opis(r));
  r = await pratiP(V, S2, true);
  record('drugi predmet ima svoj razmak; popis je složen po id-u', uspjeh(r) && jeIste((await moje(V)).predmeti, skup([S1, S2])), opis(r));
  r = await pratiP(V, 'zz-nema-' + hex(4), true);
  record('nepoznat predmet → 22023 objava_predmet', greska(r, '22023', 'objava_predmet'), opis(r));
  r = await pratiP(V, null, true);
  record('predmet null → 22023 objava_predmet', greska(r, '22023', 'objava_predmet'), opis(r));
  r = await pratiP(V, S1, null);
  record('p_prati null → 22023 neispravno', greska(r, '22023', 'neispravno'), opis(r));
}

async function praceenjeOsobe() {
  nova('4 prati osobu · nadimci · sebe');
  const V = await novi('po'), X = await novi('pox'), L = await novi('pol', 'link'), P = await novi('pop', 'private');
  let r = await pratiO(V, X.nadimak, false);
  record('prekid nikad praćene osobe prolazi i ne stvara red', uspjeh(r) && (await pracenjeOsoba(V, X)).length === 0, opis(r));
  r = await pratiO(V, X.nadimak, true);
  record('uključi: {nadimak, pratim:true}', uspjeh(r) && jeIste(r.json, { nadimak: X.nadimak, pratim: true }), opis(r));
  r = await pratiO(V, '  ' + X.nadimak.toUpperCase() + ' ', true);
  record('ponovljeno (i s velikim slovima i razmacima) prolazi: isti odnos', uspjeh(r) && r.json.nadimak === X.nadimak && zivo(await pracenjeOsoba(V, X)), opis(r));
  r = await pratiO(V, X.nadimak, false);
  record('isključivanje unutar 2 s → 53400 odnos_prebrzo', greska(r, '53400', 'odnos_prebrzo'), opis(r));
  await spavaj(RAZMAK);
  r = await pratiO(V, X.nadimak, false);
  record('poslije 2 s isključi', uspjeh(r) && ugaseno(await pracenjeOsoba(V, X)), opis(r));
  r = await pratiO(V, X.nadimak, false);
  record('ponovljeno isključivanje prolazi', uspjeh(r), opis(r));
  r = await pratiO(V, X.nadimak, true);
  record('ponovno uključivanje unutar 2 s → odnos_prebrzo', greska(r, '53400', 'odnos_prebrzo'), opis(r));
  await spavaj(RAZMAK);
  r = await pratiO(V, X.nadimak, true);
  record('poslije 2 s opet uključi', uspjeh(r) && zivo(await pracenjeOsoba(V, X)), opis(r));
  r = await pratiO(V, L.nadimak, true);
  record('profil „samo link" nije privatan: smije se pratiti', uspjeh(r), opis(r));
  r = await pratiO(V, P.nadimak, true);
  record('privatan profil → 42501 pracenje_nedostupno, bez reda', greska(r, '42501', 'pracenje_nedostupno') && (await pracenjeOsoba(V, P)).length === 0, opis(r));
  r = await pratiO(V, X.nadimak, null);
  record('p_prati null → 22023', greska(r, '22023', 'neispravno'), opis(r));
  r = await blok(V, X.nadimak, null);
  record('p_blokiraj null → 22023', greska(r, '22023', 'neispravno'), opis(r));

  const p = await moje(V);
  record('moje_pracenje: ključevi i oblik', jeIste(skup(Object.keys(p)), ['blokirani', 'osobe', 'predmeti'])
    && jeIste(p.osobe, skup([X.nadimak, L.nadimak]).map((n) => ({ nadimak: n, privatan: false }))), JSON.stringify(p));
  record('praćenje je privatno: praćeni ga nigdje ne vidi', jeIste(await moje(X), { predmeti: [], osobe: [], blokirani: [] }));
  let o = await odnos(V, X.nadimak);
  record('profil_odnos (praćen): točan oblik', uspjeh(o) && jeIste(o.json, { nadimak: X.nadimak, moj: false, pratim: true, blokiran: false, moze_pratiti: true }), opis(o));
  o = await odnos(V, V.nadimak);
  record('profil_odnos (svoj): moj=true, moze_pratiti=false', uspjeh(o) && o.json.moj === true && o.json.moze_pratiti === false && o.json.pratim === false, opis(o));
  o = await odnos(V, P.nadimak);
  record('profil_odnos (privatan): moze_pratiti=false', uspjeh(o) && o.json.moze_pratiti === false, opis(o));

  for (const [sto, poziv] of [['prati', () => pratiO(V, V.nadimak, true)], ['prestani pratiti', () => pratiO(V, V.nadimak, false)],
    ['blokiraj', () => blok(V, V.nadimak, true)], ['odblokiraj', () => blok(V, V.nadimak, false)],
    ['prati (velikim slovima)', () => pratiO(V, V.nadimak.toUpperCase(), true)]]) {
    const q = await poziv();
    record('sebe: ' + sto + ' → 22023 odnos_sebe', greska(q, '22023', 'odnos_sebe'), opis(q));
  }
  record('nijedan red „sam sebe" nije nastao', (await pracenjeOsoba(V, V)).length === 0 && (await blokada(V, V)).length === 0);

  for (const [sto, h] of [['nepostojeći', 'nema' + hex(5)], ['prekratak', 'ab'], ['predug', 'a'.repeat(21)], ['s razmakom', 'a b c'],
    ['s navodnikom', "x' or 1=1--"], ['prazan', ''], ['null', null], ['s dijakritikom', 'čćžšđ'], ['džoker', '%%%']]) {
    const rr = [await pratiO(V, h, true), await blok(V, h, true), await odnos(V, h)];
    record('nadimak ' + sto + ' → P0002 profil_nema (prati, blokiraj, profil_odnos)', rr.every((x) => greska(x, 'P0002', 'profil_nema')), rr.map(opis).join(' | '));
  }
}

const greskaTijelo = (r) => JSON.stringify([r.status, r.json && r.json.code, r.json && r.json.message, r.json && r.json.details, r.json && r.json.hint]);

async function nerazlucivo() {
  nova('5 privatan = moja blokada · tuđa blokada se ne vidi');
  const V = await novi('nr'), P = await novi('nrp', 'private'), B = await novi('nrb'), M = await novi('nrm'), J = await novi('nrj');
  await mora(B, 'blokiraj', { p_handle: V.nadimak, p_blokiraj: true });
  await mora(V, 'blokiraj', { p_handle: M.nadimak, p_blokiraj: true });
  const bez = (o) => Object.assign({}, o, { nadimak: null });
  const ob = (await odnos(V, B.nadimak)).json, oj = (await odnos(V, J.nadimak)).json;
  record('profil_odnos osobe koja me blokirala = kao javnog profila koji nije (moze_pratiti=true, blokiran=false)',
    !!ob && !!oj && jeIste(bez(ob), bez(oj)) && ob.blokiran === false && ob.moze_pratiti === true, JSON.stringify([ob, oj]));
  const priv = await pratiO(V, P.nadimak, true), blokMe = await pratiO(V, B.nadimak, true), mojBlok = await pratiO(V, M.nadimak, true);
  record('privatan profil → 42501 pracenje_nedostupno', greska(priv, '42501', 'pracenje_nedostupno'), opis(priv));
  record('osobu koja me blokirala smijem pratiti: odgovor kao za svaku drugu', uspjeh(blokMe) && jeIste(blokMe.json, { nadimak: B.nadimak, pratim: true }) && zivo(await pracenjeOsoba(V, B)), opis(blokMe));
  record('osoba koju sam ja blokirao → potpuno ista greška kao privatan (status, kod, tekst, details, hint)', greskaTijelo(mojBlok) === greskaTijelo(priv), greskaTijelo(mojBlok) + ' vs ' + greskaTijelo(priv));
  record('za privatan i moju blokadu nije nastao red praćenja', (await pracenjeOsoba(V, P)).length + (await pracenjeOsoba(V, M)).length === 0);
  const bp = await blok(V, P.nadimak, true), bb = await blok(V, B.nadimak, true);
  record('privatan profil i onaj tko je mene blokirao smiju se blokirati', uspjeh(bp) && uspjeh(bb), opis(bp) + ' | ' + opis(bb));
  record('moja blokada gasi moje praćenje i kad je ta osoba prije blokirala mene', ugaseno(await pracenjeOsoba(V, B)));
}

// ---- 6 prikaz pratim ------------------------------------------------------------------------------
async function prikazPratim() {
  nova('6 prikaz `pratim`');
  const V = await novi('tv'), X = await novi('tx'), Y = await novi('ty'), T = await novi('tt');
  const w = {
    xo1: await objava(X, S1, 'x-s1'), xt1: await tema(X, S1, 'x-s1'), xo2: await objava(X, S2, 'x-s2'), xt2: await tema(X, S2, 'x-s2'),
    yo1: await objava(Y, S1, 'y-s1'), yt1: await tema(Y, S1, 'y-s1'), yo2: await objava(Y, S2, 'y-s2'), yt2: await tema(Y, S2, 'y-s2'),
    vo1: await objava(V, S1, 'v-s1'), vt1: await tema(V, S1, 'v-s1'), vo2: await objava(V, S2, 'v-s2'), vt2: await tema(V, S2, 'v-s2')
  };
  const provjeri = async (sto, kljucevi, extra) => {
    const r = await tok(V.jwt, 'pratim', extra);
    const redom = Object.keys(w).reverse().filter((k) => kljucevi.includes(k)).map((k) => w[k]);
    record(sto, uspjeh(r) && r.json.prikaz === 'pratim' && r.json.ukupno === redom.length && jeIste(idevi(r), redom),
      r.json && r.json.stavke ? 'ukupno ' + r.json.ukupno + ' [' + idevi(r).map((i) => Object.keys(w).find((k) => w[k] === i) || '?').join(',') + ']' : opis(r));
    return r;
  };
  await provjeri('ne pratim ništa → prazno (ni vlastite stavke)', []);
  await mora(V, 'prati_predmet', { p_subject: S1, p_prati: true });
  await provjeri('praćen predmet: sve iz njega (i vlastito), ništa izvan', ['xo1', 'xt1', 'yo1', 'yt1', 'vo1', 'vt1']);
  await spavaj(RAZMAK);
  await mora(V, 'prati_predmet', { p_subject: S1, p_prati: false });
  await mora(V, 'prati_osobu', { p_handle: X.nadimak, p_prati: true });
  await provjeri('praćena osoba: njezine stavke iz svih predmeta, ništa drugo', ['xo1', 'xt1', 'xo2', 'xt2']);
  await spavaj(RAZMAK);
  await mora(V, 'prati_predmet', { p_subject: S1, p_prati: true });
  const oboje = ['xo1', 'xt1', 'xo2', 'xt2', 'yo1', 'yt1', 'vo1', 'vt1'];
  const r = await provjeri('predmet i osoba: unija bez duplikata, najnovije prvo', oboje);
  record('nijedan id dvaput; vlastite stavke izvan praćenog predmeta ne ulaze',
    !!idevi(r) && new Set(idevi(r)).size === idevi(r).length && ![w.vo2, w.vt2].some((i) => idevi(r).includes(i)), JSON.stringify(idevi(r)));
  await provjeri('`pratim` + filtar predmeta [S2]: samo praćena osoba', ['xo2', 'xt2'], { p_predmeti: [S2] });
  await provjeri('prazno polje predmeta = bez filtra', oboje, { p_predmeti: [] });
  const tr = await tok(T.jwt, 'pratim');
  record('tuđe praćenje ne utječe: korisnik koji ništa ne prati dobiva prazno', uspjeh(tr) && tr.json.ukupno === 0, opis(tr));

  await mora(X, 'set_profile_visibility', { p_vidljivost: 'private' });
  await provjeri('praćeni postane privatan: ispada (ostaje samo ono iz praćenog predmeta)', ['xo1', 'xt1', 'yo1', 'yt1', 'vo1', 'vt1']);
  let p = await moje(V);
  record('moje_pracenje: praćenje ostaje, uz privatan=true', jeIste(p.osobe, [{ nadimak: X.nadimak, privatan: true }]), JSON.stringify(p));
  record('privatnost ne briše red praćenja', zivo(await pracenjeOsoba(V, X)));
  await mora(X, 'set_profile_visibility', { p_vidljivost: 'link' });
  await provjeri('opet nije privatan („link"): vraća se bez novog praćenja', oboje);
  await mora(X, 'set_profile_visibility', { p_vidljivost: 'public' });
  p = await moje(V);
  record('moje_pracenje: privatan=false', jeIste(p.osobe, [{ nadimak: X.nadimak, privatan: false }]), JSON.stringify(p));
  await spavaj(RAZMAK);
  await mora(V, 'prati_osobu', { p_handle: X.nadimak, p_prati: false });
  await provjeri('prestanak praćenja osobe: njezine stavke izvan praćenog predmeta nestaju', ['xo1', 'xt1', 'yo1', 'yt1', 'vo1', 'vt1']);
}

async function stranice() {
  nova('7 `pratim` — straničenje');
  const W = await novi('sw'), X = await novi('sx');
  const baza = Date.now() - 48 * 3600000;
  const vr = (i) => new Date(baza - Math.floor(i / 4) * 60000).toISOString();   // po 4 stavke dijele vrijeme
  const p = await umetni('community_posts', Array.from({ length: 25 }, (_, i) => ({ subject_id: S3, author_id: X.id, naslov: 'str ' + i, payload: {}, created_at: vr(i * 2) })));
  const t = await umetni('community_threads', Array.from({ length: 20 }, (_, i) => ({ subject_id: S3, author_id: X.id, vrsta: 'pitanje', naslov: 'str tema ' + i, created_at: vr(i * 2 + 1) })));
  const svi = p.concat(t).sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || (a.id < b.id ? -1 : 1)).map((x) => x.id);
  await mora(W, 'prati_predmet', { p_subject: S3, p_prati: true });
  await mora(W, 'prati_osobu', { p_handle: X.nadimak, p_prati: true });   // svaka stavka odgovara i predmetu i osobi
  const str = [];
  for (const od of [0, 20, 40]) str.push(await tok(W.jwt, 'pratim', { p_offset: od }));
  const spoj = str.flatMap((r) => idevi(r) || []);
  record('stranice 20+20+5, ukupno=45 (bez dvostrukog brojanja), od=offset',
    jeIste(str.map((r) => (idevi(r) || []).length), [20, 20, 5]) && str.every((r, i) => r.json.ukupno === 45 && r.json.od === i * 20),
    JSON.stringify(str.map((r) => [(idevi(r) || []).length, r.json && r.json.ukupno])));
  record('spojene stranice = svih 45 po created_at silazno pa id, bez rupa i preklapanja', jeIste(spoj, svi), spoj.length + ' / ' + new Set(spoj).size);
  const iza = await tok(W.jwt, 'pratim', { p_offset: 45 });
  record('offset iza kraja → prazno, ukupno 45', uspjeh(iza) && iza.json.ukupno === 45 && iza.json.stavke.length === 0, opis(iza));
  const neg = await tok(W.jwt, 'pratim', { p_offset: -3 });
  record('negativan offset → 0', uspjeh(neg) && neg.json.od === 0 && jeIste(idevi(neg), svi.slice(0, 20)), opis(neg));
  const g = await tok(W.jwt, 'pratim', { p_offset: 2001 });
  record('offset 2001 → 22023 neispravno', greska(g, '22023', 'neispravno'), opis(g));
}

// ---- 8–10 blokiranje ------------------------------------------------------------------------------
const b = {};   // svijet blokiranja

/** Svi popisi i niti kako ih vidi jedan gledatelj. */
async function pogled(token) {
  const poziv = async (ime, args) => {
    const r = await rpc(token, ime, args);
    if (!uspjeh(r)) throw new Error('pogled: ' + ime + ' ' + opis(r));
    return r.json;
  };
  const v = {
    zaj2: await poziv('zajednica_popis', { p_subject: BL, p_offset: 0 }),
    zajNovo: await poziv('zajednica_popis', { p_subject: BL, p_offset: 0, p_poredak: 'novo', p_upit: null }),
    zajNajbolje: await poziv('zajednica_popis', { p_subject: BL, p_offset: 0, p_poredak: 'najbolje', p_upit: null }),
    zajUpit: await poziv('zajednica_popis', { p_subject: BL, p_offset: 0, p_poredak: 'novo', p_upit: b.X.nadimak }),
    rasprave: await poziv('rasprava_popis', { p_subject: BL }),
    za_tebe: await poziv('pocetna_popis', { p_prikaz: 'za_tebe', p_predmeti: [BL] }),
    novo: await poziv('pocetna_popis', { p_prikaz: 'novo', p_predmeti: [BL] }),
    pitanja: await poziv('pocetna_popis', { p_prikaz: 'pitanja', p_predmeti: [BL] }),
    nitR: await poziv('rasprava_citaj', { p_id: b.tt }),
    nitO: await poziv('komentari_citaj', { p_objava: b.to })
  };
  if (token !== so.ANON) v.pratim = await poziv('pocetna_popis', { p_prikaz: 'pratim', p_predmeti: [BL] });
  return v;
}
const stavkeIz = (v, ime) => v[ime].objave || v[ime].rasprave || v[ime].stavke;
const POPISI_OBJAVA = ['zaj2', 'zajNovo', 'zajNajbolje'];
/** Očekivani id-evi po popisu; `skriven` je autor kojeg gledatelj ne smije vidjeti. */
function ocekivano(ime, skriven) {
  const o = [b.xo, b.to, b.vo].filter((i) => i !== (skriven && b.xo));
  const t = [b.xt, b.tt, b.vt].filter((i) => i !== (skriven && b.xt));
  if (POPISI_OBJAVA.includes(ime)) return o;
  if (ime === 'zajUpit') return skriven ? [] : [b.xo];
  if (ime === 'rasprave' || ime === 'pitanja') return t;
  return o.concat(t);
}
function provjeriPopise(tko, v, skriven) {
  for (const ime of ['zaj2', 'zajNovo', 'zajNajbolje', 'zajUpit', 'rasprave', 'za_tebe', 'novo', 'pitanja', 'pratim']) {
    if (!v[ime]) continue;
    const dob = stavkeIz(v, ime).map((x) => x.id), oc = ocekivano(ime, skriven);
    record(tko + ': ' + ime + (skriven ? ' bez blokiranog' : ' sa svime') + ' i ukupno=' + oc.length,
      jeIste(skup(dob), skup(oc)) && v[ime].ukupno === oc.length, 'ukupno ' + v[ime].ukupno + ', stavki ' + dob.length + ', ima X: ' + [b.xo, b.xt].filter((i) => dob.includes(i)).length);
  }
}
const komentari = (v, ime) => v[ime].komentari;

function provjeriNit(tko, v, ime) {
  const sto = ime === 'nitR' ? 'nit rasprave' : 'komentari objave';
  const k = b.nit[ime], lista = komentari(v, ime), po = (id) => lista.find((c) => c.id === id);
  const skriven = (c) => !!c && c.stanje === 'skriven' && c.autor === null && c.tekst === null && c.razlog === null && c.moja === false;
  record(tko + ', ' + sto + ': blokiranikov komentar s vidljivim tuđim odgovorom ostaje kao `skriven` bez autora i teksta', skriven(po(k.xSOdgT)), JSON.stringify(po(k.xSOdgT)));
  record(tko + ', ' + sto + ': isto kad je vidljivi odgovor moj vlastiti', skriven(po(k.xSOdgV)), JSON.stringify(po(k.xSOdgV)));
  record(tko + ', ' + sto + ': vidljivi odgovori ispod skrivenog ostaju s tekstom', [k.odgT, k.odgV].every((i) => po(i) && po(i).stanje === 'ziva' && !!po(i).tekst), JSON.stringify([po(k.odgT), po(k.odgV)]));
  record(tko + ', ' + sto + ': blokiranikov komentar bez odgovora nema ga', !po(k.xBez), JSON.stringify(po(k.xBez)));
  record(tko + ', ' + sto + ': blokiranikov komentar kojem odgovara samo on sam nema ga (ni odgovora)', !po(k.xSamX) && !po(k.odgX), JSON.stringify([po(k.xSamX), po(k.odgX)]));
  record(tko + ', ' + sto + ': blokiranikov odgovor pod tuđim komentarom nema ga, tuđi korijen ostaje', !po(k.xOdgNaT) && !!po(k.tKorijen) && po(k.tKorijen).tekst !== null, JSON.stringify([po(k.tKorijen), po(k.xOdgNaT)]));
  record(tko + ', ' + sto + ': točno 5 redaka (2 skrivena, 2 odgovora, 1 tuđi korijen)', lista.length === 5, lista.length);
}

async function pripremaBlokiranja() {
  b.V = await novi('bv'); b.X = await novi('bx'); b.T = await novi('bt');
  b.xo = await objava(b.X, BL, 'XOBJAVA'); b.to = await objava(b.T, BL, 'TOBJAVA'); b.vo = await objava(b.V, BL, 'VOBJAVA');
  b.xt = await tema(b.X, BL, 'XTEMA'); b.tt = await tema(b.T, BL, 'TTEMA'); b.vt = await tema(b.V, BL, 'VTEMA');
  b.nit = {};
  for (const [ime, cilj, id] of [['nitR', 'rasprava', b.tt], ['nitO', 'objava', b.to]]) {
    const k = {};
    k.xSOdgT = await komentar(b.X, cilj, id, 'XTAJNA jedan'); k.odgT = await komentar(b.T, cilj, id, 'T odgovara', k.xSOdgT);
    k.xSOdgV = await komentar(b.X, cilj, id, 'XTAJNA dva'); k.odgV = await komentar(b.V, cilj, id, 'V odgovara', k.xSOdgV);
    k.xBez = await komentar(b.X, cilj, id, 'XTAJNA tri');
    k.xSamX = await komentar(b.X, cilj, id, 'XTAJNA četiri'); k.odgX = await komentar(b.X, cilj, id, 'XTAJNA pet', k.xSamX);
    k.tKorijen = await komentar(b.T, cilj, id, 'T korijen'); k.xOdgNaT = await komentar(b.X, cilj, id, 'XTAJNA šest', k.tKorijen);
    b.nit[ime] = k;
  }
  // T-ovi komentari na V-ovu raspravu i objavu: za odgovaranje blokiranog na TREĆEG ispod blokatora
  b.vtT = await komentar(b.T, 'rasprava', b.vt, 'T pod V');
  // V-ovi komentari pod T-om: za odgovaranje blokiranog na komentar BLOKATORA
  b.vKomR = await komentar(b.V, 'rasprava', b.xt, 'V pod X raspravom');
  b.vKomT = {};
  const T2 = await tema(b.T, S2, 'T tema za odgovore'), O2 = await objava(b.T, S2, 'T objava za odgovore');
  b.t2 = T2; b.o2 = O2;
  b.vKomT.rasprava = await komentar(b.V, 'rasprava', T2, 'V komentar pod T raspravom');
  b.vKomT.objava = await komentar(b.V, 'objava', O2, 'V komentar pod T objavom');
  b.tKomT = await komentar(b.T, 'rasprava', T2, 'T komentar pod T raspravom');
  await mora(b.V, 'prati_predmet', { p_subject: BL, p_prati: true });
  await mora(b.V, 'prati_osobu', { p_handle: b.X.nadimak, p_prati: true });
  await mora(b.X, 'prati_osobu', { p_handle: b.V.nadimak, p_prati: true });
  await mora(b.X, 'set_profile_identity', { p_display_name: 'XIME Prezime', p_bio: 'XOPIS o sebi' });
  await mora(b.T, 'oznaci_korisno', { p_id: b.xo, p_korisno: true });
}

const javniProfil = (token, handle) => rpc(token, 'profil_javni', { p_handle: handle });
/** Četiri odgovora koja blokirani dobiva o blokatoru; blokada ih ne smije promijeniti ni za slovo. */
async function pogledBlokiranog() {
  const van = {};
  for (const [ime, f] of [['prati_osobu', () => pratiO(b.X, b.V.nadimak, true)], ['profil_odnos', () => odnos(b.X, b.V.nadimak)],
    ['profil_javni', () => javniProfil(b.X.jwt, b.V.nadimak)], ['moje_pracenje', () => rpc(b.X.jwt, 'moje_pracenje', {})]]) {
    const r = await f();
    van[ime] = { status: r.status, json: r.json };
  }
  return van;
}

async function blokiranje() {
  nova('8 blokiranje — vidljivost i praćenje');
  await pripremaBlokiranja();
  const prijeV = await pogled(b.V.jwt), prijeT = await pogled(b.T.jwt), prijeG = await pogled(so.ANON), prijeX = await pogled(b.X.jwt);
  provjeriPopise('kontrola prije blokade, blokator', prijeV, false);
  record('kontrola prije blokade: blokator vidi svih 9 komentara u obje niti', komentari(prijeV, 'nitR').length === 9 && komentari(prijeV, 'nitO').length === 9, komentari(prijeV, 'nitR').length + '/' + komentari(prijeV, 'nitO').length);
  record('kontrola: prije blokade praćenje živi u oba smjera', zivo(await pracenjeOsoba(b.V, b.X)) && zivo(await pracenjeOsoba(b.X, b.V)));

  const xPrije = await pogledBlokiranog();
  const pV = await javniProfil(b.V.jwt, b.X.nadimak), pT = await javniProfil(b.T.jwt, b.X.nadimak), pG = await javniProfil(so.ANON, b.X.nadimak);
  record('kontrola: prije blokade profil_javni blokatoru daje ime, opis, objavu i korisno', uspjeh(pV) && pV.json.ime === 'XIME Prezime' && pV.json.opis === 'XOPIS o sebi'
    && pV.json.ukupno === 1 && pV.json.korisno === 1 && pV.json.objave.length === 1 && !('blokiran' in pV.json), opis(pV));
  const xPratim = await tok(b.X.jwt, 'pratim', { p_predmeti: [BL] });
  record('kontrola: blokirani u `pratim` ima stavke osobe koju prati', jeIste(skup(idevi(xPratim) || []), skup([b.vo, b.vt])), opis(xPratim));
  const r = await blok(b.V, b.X.nadimak, true);
  record('blokiraj: {nadimak, blokiran:true}', uspjeh(r) && jeIste(r.json, { nadimak: b.X.nadimak, blokiran: true }), opis(r));
  const r2 = await blok(b.V, b.X.nadimak, true);
  record('ponovljeno blokiranje prolazi (idempotentno)', uspjeh(r2) && zivo(await blokada(b.V, b.X)), opis(r2));

  const poV = await pogled(b.V.jwt);
  provjeriPopise('blokator', poV, true);
  provjeriNit('blokator', poV, 'nitR');
  provjeriNit('blokator', poV, 'nitO');
  const sirovo = JSON.stringify(poV).replace('"upit":"' + b.X.nadimak + '"', '');
  record('ni u jednom popisu ni niti blokatora nema blokiranikova nadimka ni teksta', !sirovo.includes(b.X.nadimak) && !sirovo.includes('XTAJNA') && !sirovo.includes('XOBJAVA') && !sirovo.includes('XTEMA'), (sirovo.match(/XTAJNA|XOBJAVA|XTEMA/) || [b.X.nadimak])[0]);

  const poT = await pogled(b.T.jwt), poG = await pogled(so.ANON), poX = await pogled(b.X.jwt);
  record('treći korisnik vidi točno isto kao prije', jeIste(poT, prijeT), Object.keys(poT).filter((k) => !jeIste(poT[k], prijeT[k])).join(','));
  record('gost vidi točno isto kao prije', jeIste(poG, prijeG), Object.keys(poG).filter((k) => !jeIste(poG[k], prijeG[k])).join(','));
  provjeriPopise('gost', poG, false);
  record('gost i treći: sve niti cijele (9 komentara, nijedan skriven)', [poG, poT].every((v) => ['nitR', 'nitO'].every((n) => komentari(v, n).length === 9 && komentari(v, n).every((c) => c.stanje === 'ziva'))));
  provjeriPopise('blokirani (i dalje vidi blokatora)', Object.assign({}, poX, { pratim: undefined }), false);
  record('blokirani: niti cijele, s komentarima blokatora', ['nitR', 'nitO'].every((n) => jeIste(poX[n], prijeX[n]) && komentari(poX, n).some((c) => c.autor === b.V.nadimak && !!c.tekst)));
  for (const [t, ime] of [[b.V.jwt, 'blokator'], [b.X.jwt, 'blokirani']]) {
    const c = await rpc(t, 'objava_citaj', { p_id: ime === 'blokator' ? b.xo : b.vo });
    record('izravno otvorena objava druge strane i dalje se čita: ' + ime, uspjeh(c) && c.json.stanje === 'ziva', opis(c));
  }

  record('blokada prekida praćenje: blokator → blokirani', ugaseno(await pracenjeOsoba(b.V, b.X)) && !(await mojiOdnosi(b.V)).includes(b.X.nadimak));
  record('blokada NE dira praćenje blokiranog prema blokatoru (red ostaje aktivan)', zivo(await pracenjeOsoba(b.X, b.V)) && (await mojiOdnosi(b.X)).includes(b.V.nadimak));
  const xPoslije = await pogledBlokiranog();
  for (const ime of Object.keys(xPrije)) {
    record('blokirani: odgovor ' + ime + ' jednak je prije i poslije blokade', xPrije[ime].status === 200 && jeIste(xPrije[ime], xPoslije[ime]), JSON.stringify([xPrije[ime], xPoslije[ime]]));
  }
  const xPratim2 = await tok(b.X.jwt, 'pratim', { p_predmeti: [BL] });
  record('blokirani: `pratim` jednak prije i poslije blokade', uspjeh(xPratim2) && jeIste(xPratim.json, xPratim2.json), opis(xPratim2));
  const q = await javniProfil(b.V.jwt, b.X.nadimak);
  record('profil_javni blokatoru: točno {nadimak, privatan:false, moj:false, blokiran:true, ukupno:0, korisno:0, od, objave:[]}, bez ime i opis',
    uspjeh(q) && jeIste(q.json, { nadimak: b.X.nadimak, privatan: false, moj: false, blokiran: true, ukupno: 0, korisno: 0, od: 0, objave: [] }), opis(q));
  const qT = await javniProfil(b.T.jwt, b.X.nadimak), qG = await javniProfil(so.ANON, b.X.nadimak);
  record('profil_javni trećemu i gostu nepromijenjen, bez ključa `blokiran`', uspjeh(qT) && uspjeh(qG) && jeIste(qT.json, pT.json) && jeIste(qG.json, pG.json)
    && !('blokiran' in qT.json) && !('blokiran' in qG.json), opis(qT) + ' | ' + opis(qG));
  const mv = await moje(b.V), mx = await moje(b.X), mt = await moje(b.T);
  record('popis blokiranih vidi samo blokator', jeIste(mv.blokirani, [b.X.nadimak]) && mx.blokirani.length === 0 && mt.blokirani.length === 0, JSON.stringify([mv.blokirani, mx.blokirani]));
  record('blokada ne dira praćenje predmeta', jeIste(mv.predmeti, [BL]), JSON.stringify(mv.predmeti));
  const ov = (await odnos(b.V, b.X.nadimak)).json, ox = (await odnos(b.X, b.V.nadimak)).json;
  record('profil_odnos blokatora: blokiran=true, pratim=false, moze_pratiti=false', jeIste(ov, { nadimak: b.X.nadimak, moj: false, pratim: false, blokiran: true, moze_pratiti: false }), JSON.stringify(ov));
  record('profil_odnos blokiranog: blokiran=false, pratim i moze_pratiti ne ovise o tuđoj blokadi', jeIste(ox, { nadimak: b.V.nadimak, moj: false, pratim: true, blokiran: false, moze_pratiti: true }), JSON.stringify(ox));
  await spavaj(RAZMAK);
  const f2 = await pratiO(b.V, b.X.nadimak, true);
  record('blokator ne može pratiti blokiranog (pracenje_nedostupno)', greska(f2, '42501', 'pracenje_nedostupno'), opis(f2));
  const u = await pratiO(b.X, b.V.nadimak, false);
  await spavaj(RAZMAK);
  const f1 = await pratiO(b.X, b.V.nadimak, true);
  record('blokirani smije iznova početi pratiti blokatora', uspjeh(u) && uspjeh(f1) && f1.json.pratim === true && zivo(await pracenjeOsoba(b.X, b.V)), opis(u) + ' | ' + opis(f1));

  const ob = (await odnos(b.V, b.X.nadimak)).json;
  record('kontrola: blokada i dalje stoji poslije pokušaja praćenja', !!ob && ob.blokiran === true && zivo(await blokada(b.V, b.X)));
  const brojevi = stavkeIz(poV, 'novo').find((x) => x.id === b.to);
  const uNiti = komentari(poV, 'nitO').filter((c) => c.stanje === 'ziva').length;
  if (brojevi && brojevi.komentara !== uNiti) opazi('blokatoru popis kaže komentara=' + brojevi.komentara + ', a u niti vidi ' + uNiti + ' živih (brojači broje i blokiranog; isto `odgovora` i filtar „bez odgovora")');
}

async function pisanje() {
  nova('9 blokirani ne piše pod blokatorom');
  const broj = async () => (await redci('/rest/v1/community_comments?author_id=eq.' + b.X.id + '&select=id')).length;
  const prije_ = await broj();
  const NE = [
    ['komentar na objavu blokatora', () => komentiraj(b.X, 'objava', b.vo, 'ne smije')],
    ['komentar na raspravu blokatora', () => komentiraj(b.X, 'rasprava', b.vt, 'ne smije')],
    ['odgovor na tuđi komentar ispod rasprave blokatora', () => komentiraj(b.X, 'rasprava', b.vt, 'ne smije', b.vtT)],
    ['odgovor na komentar blokatora pod tuđom raspravom', () => komentiraj(b.X, 'rasprava', b.t2, 'ne smije', b.vKomT.rasprava)],
    ['odgovor na komentar blokatora pod tuđom objavom', () => komentiraj(b.X, 'objava', b.o2, 'ne smije', b.vKomT.objava)],
    ['odgovor na komentar blokatora pod vlastitom raspravom', () => komentiraj(b.X, 'rasprava', b.xt, 'ne smije', b.vKomR)]
  ];
  for (const [sto, f] of NE) {
    const r = await f();
    record('blokirani: ' + sto + ' → 42501 komentar_nedostupan', greska(r, '42501', 'komentar_nedostupan'), opis(r));
  }
  record('nijedan odbijeni komentar nije upisan', (await broj()) === prije_, (await broj()) - prije_);
  for (const [sto, f] of [['treći komentira objavu blokatora', () => komentiraj(b.T, 'objava', b.vo, 'smijem')],
    ['treći komentira raspravu blokatora', () => komentiraj(b.T, 'rasprava', b.vt, 'smijem')],
    ['treći odgovara na komentar blokatora', () => komentiraj(b.T, 'rasprava', b.t2, 'smijem', b.vKomT.rasprava)],
    ['blokirani smije pod trećim (rasprava)', () => komentiraj(b.X, 'rasprava', b.t2, 'smijem')],
    ['blokirani smije odgovoriti trećem', () => komentiraj(b.X, 'rasprava', b.t2, 'smijem', b.tKomT)],
    ['blokirani smije pod trećom objavom', () => komentiraj(b.X, 'objava', b.o2, 'smijem')]]) {
    const r = await f();
    record('kontrola: ' + sto, uspjeh(r), opis(r));
  }
}

async function odblokiranje() {
  nova('10 odblokiranje');
  await blok(b.V, b.X.nadimak, false);
  await spavaj(RAZMAK);
  let r = await blok(b.V, b.X.nadimak, false);
  record('odblokiraj (i ponovljeno) prolazi: {blokiran:false}, red ostaje ugašen', uspjeh(r) && r.json.blokiran === false && ugaseno(await blokada(b.V, b.X)), opis(r));
  const po = await pogled(b.V.jwt);
  provjeriPopise('poslije odblokiranja', po, false);
  record('poslije odblokiranja niti su cijele, nijedan skriven', ['nitR', 'nitO'].every((n) => komentari(po, n).length >= 9 && komentari(po, n).every((c) => c.stanje === 'ziva' && !!c.tekst)));
  record('odblokiranje NE vraća blokatorovo praćenje; praćenje blokiranog stoji kao i prije', ugaseno(await pracenjeOsoba(b.V, b.X)) && zivo(await pracenjeOsoba(b.X, b.V))
    && (await mojiOdnosi(b.V)).length === 0 && (await moje(b.V)).blokirani.length === 0);
  const pj = await javniProfil(b.V.jwt, b.X.nadimak);
  record('poslije odblokiranja profil_javni opet daje ime i objave, bez ključa `blokiran`', uspjeh(pj) && pj.json.ime === 'XIME Prezime' && pj.json.ukupno === 1 && !('blokiran' in pj.json), opis(pj));
  const k = await komentiraj(b.X, 'rasprava', b.vt, 'opet smijem');
  record('odblokirani opet smije komentirati', uspjeh(k), opis(k));
  const f = await pratiO(b.V, b.X.nadimak, true);
  record('praćenje se poslije odblokiranja može ponovno uključiti', uspjeh(f) && zivo(await pracenjeOsoba(b.V, b.X)), opis(f));

  r = await blok(b.V, b.X.nadimak, true);
  record('blokiranje odmah nakon odblokiranja prolazi (i prekida svježe praćenje)', uspjeh(r) && zivo(await blokada(b.V, b.X)) && ugaseno(await pracenjeOsoba(b.V, b.X)), opis(r));
  r = await blok(b.V, b.X.nadimak, false);
  record('odblokiranje unutar 2 s od blokade → 53400 odnos_prebrzo, blokada ostaje', greska(r, '53400', 'odnos_prebrzo') && zivo(await blokada(b.V, b.X)), opis(r));
  await spavaj(RAZMAK);
  await mora(b.V, 'blokiraj', { p_handle: b.X.nadimak, p_blokiraj: false });
  r = await blok(b.V, b.X.nadimak, true);
  record('blokiraj → odblokiraj → odmah blokiraj: bez čekanja', uspjeh(r) && zivo(await blokada(b.V, b.X)), opis(r));
  const n = await blok(b.T, b.X.nadimak, false);
  record('odblokiranje nikad blokiranog prolazi i ne stvara red', uspjeh(n) && (await blokada(b.T, b.X)).length === 0, opis(n));
}

// ---- 11 utrke -------------------------------------------------------------------------------------
async function utrke() {
  nova('11 usporedno prati i blokiraj');
  const RUNDI = 8;
  for (const [sto, smjer] of [['blokator istodobno prati i blokira', 'isti'], ['blokirani prati dok ga blokiraju', 'obrnuti']]) {
    const A = await novi('ua'), B = await novi('ub');
    const losi = [], ostalo = [];
    let prosaoPrati = 0;
    for (let i = 0; i < RUNDI; i++) {
      const [kto, koga] = smjer === 'isti' ? [A, B] : [B, A];
      if (i) {
        await spavaj(RAZMAK);
        if (smjer === 'obrnuti') await mora(B, 'prati_osobu', { p_handle: A.nadimak, p_prati: false });
        await mora(A, 'blokiraj', { p_handle: B.nadimak, p_blokiraj: false });
        if (smjer === 'obrnuti') await spavaj(RAZMAK);
      }
      // blokada kasni 0–300 ms po rundi: bez toga mreža zna svaki put dati prednost istom pozivu
      const prati = () => pratiO(kto, koga.nadimak, true), blokiraj_ = () => spavaj([0, 40, 120, 300][i % 4]).then(() => blok(A, B.nadimak, true));
      const [r1, r2] = i % 2 ? (await Promise.all([blokiraj_(), prati()])).reverse() : await Promise.all([prati(), blokiraj_()]);
      if (uspjeh(r1)) prosaoPrati++;
      else if (smjer === 'obrnuti' || !greska(r1, '42501', 'pracenje_nedostupno')) ostalo.push('prati ' + opis(r1));
      if (!uspjeh(r2)) ostalo.push('blokiraj ' + opis(r2));
      const f = await pracenjeOsoba(kto, koga), bl = await blokada(A, B);
      const dobro = zivo(bl) && (smjer === 'isti' ? !f.some((x) => x.aktivan) : zivo(f));
      if (!dobro) losi.push('runda ' + i + ': blokada ' + JSON.stringify(bl) + ' praćenje ' + JSON.stringify(f));
    }
    record(sto + ' (' + RUNDI + ' rundi): ' + (smjer === 'isti' ? 'nikad aktivno praćenje uz aktivnu blokadu' : 'blokada i praćenje blokiranog oboje ostaju aktivni'), losi.length === 0, losi.join(' · '));
    record(sto + ': nijedan poziv nije pao neočekivanom greškom', ostalo.length === 0, ostalo.join(' · '));
    if (smjer === 'isti') opazi(sto + ': praćenje je prošlo prije blokade u ' + prosaoPrati + '/' + RUNDI + ' rundi');
  }
}

// ---- 12 brisanje računa ---------------------------------------------------------------------------
async function brisanje() {
  nova('12 brisanje računa');
  const D = await novi('d'), A = await novi('da'), B = await novi('db'), C = await novi('dc'), E = await novi('de');
  await mora(D, 'prati_predmet', { p_subject: S1, p_prati: true });
  await mora(A, 'prati_predmet', { p_subject: S1, p_prati: true });
  await mora(D, 'prati_osobu', { p_handle: A.nadimak, p_prati: true });
  await mora(B, 'prati_osobu', { p_handle: D.nadimak, p_prati: true });
  await mora(B, 'prati_osobu', { p_handle: A.nadimak, p_prati: true });
  await mora(D, 'blokiraj', { p_handle: C.nadimak, p_blokiraj: true });
  await mora(E, 'blokiraj', { p_handle: D.nadimak, p_blokiraj: true });
  const UPITI = [
    ['praćeni predmeti', 'community_follows_subjects?user_id=eq.' + D.id, 1],
    ['praćenje (on prati i njega prate)', 'community_follows_people?or=(follower_id.eq.' + D.id + ',followed_id.eq.' + D.id + ')', 2],
    ['blokade (on blokirao i njega blokirali)', 'community_blocks?or=(blocker_id.eq.' + D.id + ',blocked_id.eq.' + D.id + ')', 2]
  ];
  for (const [sto, q, n] of UPITI) {
    const r = await redci('/rest/v1/' + q + '&select=*');
    record('kontrola prije brisanja: ' + sto + ' = ' + n, r.length === n, r.length);
  }
  const d = await svc('/auth/v1/admin/users/' + D.id, { method: 'DELETE' });
  record('brisanje računa uspijeva', uspjeh(d), opis(d));
  for (const [sto, q] of UPITI) {
    const r = await redci('/rest/v1/' + q + '&select=*');
    record('poslije brisanja nema redova: ' + sto, r.length === 0, r.length);
  }
  record('tuđi redovi ostaju', zivo(await pracenjeOsoba(B, A)) && jeIste((await moje(A)).predmeti, [S1]));
  record('obrisani nestaje iz tuđih popisa', jeIste(await mojiOdnosi(B), [A.nadimak]) && (await moje(E)).blokirani.length === 0);
}

// ---- 12b čišćenje završenih odnosa ------------------------------------------------------------------
async function ciscenjeOdnosa() {
  nova('12b čišćenje završenih odnosa');
  const A = await novi('ca'), B = await novi('cb'), C = await novi('cc'), D = await novi('cd');
  await mora(A, 'prati_predmet', { p_subject: S1, p_prati: true });
  for (const x of [B, C, D]) await mora(A, 'prati_osobu', { p_handle: x.nadimak, p_prati: true });
  await mora(D, 'blokiraj', { p_handle: A.nadimak, p_blokiraj: true });
  await mora(D, 'blokiraj', { p_handle: B.nadimak, p_blokiraj: true });
  await spavaj(RAZMAK);
  await mora(A, 'prati_predmet', { p_subject: S1, p_prati: false });
  await mora(A, 'prati_osobu', { p_handle: B.nadimak, p_prati: false });
  await mora(A, 'prati_osobu', { p_handle: C.nadimak, p_prati: false });
  await mora(D, 'blokiraj', { p_handle: A.nadimak, p_blokiraj: false });
  const FP = '/rest/v1/community_follows_people?follower_id=eq.' + A.id, FS = '/rest/v1/community_follows_subjects?user_id=eq.' + A.id;
  const BL = '/rest/v1/community_blocks?blocker_id=eq.' + D.id;
  const star = new Date(Date.now() - 25 * 3600000).toISOString();
  // C je završen, ali svjež; D i blokada B-a su stari, ali aktivni
  for (const p of [FS, FP + '&followed_id=in.(' + B.id + ',' + D.id + ')', BL]) {
    const r = await svc(p, { method: 'PATCH', body: JSON.stringify({ created_at: star, updated_at: star }) });
    if (!uspjeh(r)) throw new Error('starenje → ' + opis(r));
  }
  // „korisno": star povučen se briše; svjež povučen i star aktivan ostaju
  const glasovi = [];
  for (const n of ['star povučen', 'svjež povučen', 'star aktivan']) glasovi.push(await objava(B, S2, 'glas ' + n));
  for (const o of glasovi) await mora(A, 'oznaci_korisno', { p_id: o, p_korisno: true });
  await spavaj(RAZMAK);
  for (const o of glasovi.slice(0, 2)) await mora(A, 'oznaci_korisno', { p_id: o, p_korisno: false });
  const GL = '/rest/v1/community_votes?user_id=eq.' + A.id;
  const sg = await svc(GL + '&post_id=in.(' + glasovi[0] + ',' + glasovi[2] + ')', { method: 'PATCH', body: JSON.stringify({ created_at: star, updated_at: star }) });
  if (!uspjeh(sg)) throw new Error('starenje glasova → ' + opis(sg));
  const g = await rpc(A.jwt, 'mreza_odnosi_pocisti');
  record('korisnik ne smije zvati čišćenje', bezPrava(g), opis(g));
  const p = await rpc(so.SERVICE, 'mreza_odnosi_pocisti');
  record('čišćenje prolazi i obrisalo je barem ova četiri reda', uspjeh(p) && p.json >= 4, opis(p));
  record('star završen predmet je obrisan', (await redci(FS + '&select=*')).length === 0);
  record('obrisan je samo star završen odnos; svjež završen i star aktivan ostaju',
    jeIste((await redci(FP + '&select=followed_id,aktivan')).map((x) => x.followed_id + x.aktivan).sort(), [C.id + false, D.id + true].sort()));
  record('obrisana je samo završena blokada, aktivna ostaje', jeIste((await redci(BL + '&select=blocked_id,aktivan')), [{ blocked_id: B.id, aktivan: true }]));
  record('od oznaka „korisno" obrisana je samo stara povučena',
    jeIste((await redci(GL + '&select=post_id,aktivan')).map((x) => x.post_id + x.aktivan).sort(), [glasovi[1] + false, glasovi[2] + true].sort()));
  await mora(A, 'oznaci_korisno', { p_id: glasovi[0], p_korisno: true });
  record('poslije čišćenja se ista objava može ponovno označiti', (await redci(GL + '&post_id=eq.' + glasovi[0] + '&aktivan=eq.true&select=post_id')).length === 1);
  await mora(A, 'prati_osobu', { p_handle: B.nadimak, p_prati: true });
  await mora(A, 'prati_predmet', { p_subject: S1, p_prati: true });
  const m = await moje(A);
  record('poslije čišćenja se isto može ponovno zapratiti', jeIste(m.predmeti, [S1]) && jeIste(await mojiOdnosi(A), [B.nadimak, D.nadimak].sort()), JSON.stringify(m));
}

async function identitet() {
  nova('13 bez tuđeg identiteta');
  const sve = javni.map((x) => x.tekst).join('\n').toLowerCase();
  const imena = new Set(javni.map((x) => x.ime));
  record('kontrola: pretraženo je ' + javni.length + ' odgovora, među njima svih pet novih RPC-ova',
    ['prati_predmet', 'prati_osobu', 'blokiraj', 'moje_pracenje', 'profil_odnos', 'pocetna_popis'].every((i) => imena.has(i)) && sve.includes(b.X.nadimak));
  const izvor = (uvjet) => [...new Set(javni.filter((x) => uvjet(x.tekst.toLowerCase())).map((x) => x.ime))].join(',');
  const curi = stanje.korisnici.concat(stanje.mailovi).filter((x) => sve.includes(x.toLowerCase()));
  record('nijedan id ni mail od ' + stanje.korisnici.length + ' testnih računa ni u jednom odgovoru', curi.length === 0, izvor((t) => curi.some((c) => t.includes(c.toLowerCase()))));
  const kljuc = sve.match(/"(user_id|author_id|follower_id|followed_id|blocker_id|blocked_id|owner_id)"\s*:/);
  record('nijedan odgovor nema ključ s tuđim id-em', !kljuc, kljuc && kljuc[1] + ' u ' + izvor((t) => t.includes(kljuc[0])));
}

// ---- čišćenje -------------------------------------------------------------------------------------
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  await d('/rest/v1/community_threads?subject_id=' + inUpit(PREDMETI));
  await d('/rest/v1/community_posts?subject_id=' + inUpit(PREDMETI));
  await d('/rest/v1/community_follows_subjects?subject_id=' + inUpit(PREDMETI));
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=' + inUpit(PREDMETI));
}
async function pometenost() {
  nova('14 pometenost');
  await pometi();
  const prazno = async (n, put) => { const r = await svc(put); record(n, Array.isArray(r.json) && r.json.length === 0, opis(r)); };
  await prazno('nema testnih objava', '/rest/v1/community_posts?subject_id=' + inUpit(PREDMETI) + '&select=id');
  await prazno('nema testnih rasprava', '/rest/v1/community_threads?subject_id=' + inUpit(PREDMETI) + '&select=id');
  await prazno('testni predmeti obrisani', '/rest/v1/community_subjects?subject_id=' + inUpit(PREDMETI) + '&select=subject_id');
  if (stanje.korisnici.length) {
    const u = inUpit(stanje.korisnici);
    await prazno('nema praćenih predmeta', '/rest/v1/community_follows_subjects?user_id=' + u + '&select=user_id');
    await prazno('nema praćenja ljudi', '/rest/v1/community_follows_people?follower_id=' + u + '&select=follower_id');
    await prazno('nema blokada', '/rest/v1/community_blocks?blocker_id=' + u + '&select=blocker_id');
    await prazno('nema komentara testnih korisnika', '/rest/v1/community_comments?author_id=' + u + '&select=id');
  }
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  record('svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', stanje.korisnici.length > 0 && ostalo === 0, ostalo + ' ostalo');
}

async function glavno() {
  console.log('\n=== mreža M5: praćenje i blokiranje (STAGING) ===');
  await umetni('community_subjects', PREDMETI.map((p) => ({ subject_id: p })));
  // svaka grupa za sebe: pad jedne ne smije sakriti ostale (9 i 10 nastavljaju svijet grupe 8)
  for (const g of [ovlasti, tablice, praceenjePredmeta, praceenjeOsobe, nerazlucivo, prikazPratim, stranice,
    blokiranje, pisanje, odblokiranje, utrke, brisanje, ciscenjeOdnosa, identitet]) {
    try { await g(); } catch (e) { record('grupa prekinuta: ' + e.message, false); }
  }
}

let prekinut = false;
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    if (prekinut) return;
    prekinut = true;
    console.error('\n⚠️ prekid (' + sig + ') — pometam');
    pometi().finally(() => process.exit(130));
  });
}

(async () => {
  let pao = null;
  try { await glavno(); } catch (e) { pao = e; console.error('❌ prekinuto na grupi „' + grupa + '":', e.message); }
  finally { try { await pometenost(); } catch (e) { pao = pao || e; console.error('❌ pometenost', e.message); } }
  console.log('\n--- po grupama (prošlo/palo/preskočeno) ---');
  const sum = { ok: 0, pal: 0, skip: 0 };
  for (const [n, g] of [...grupe].sort((a, z) => parseFloat(a[0]) - parseFloat(z[0]))) {
    console.log('  ' + n.padEnd(42) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal; sum.skip += g.skip;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + opazanja.join('\n  • '));
  if (preskoceni.length) console.log('\nPreskočeno:\n  • ' + preskoceni.join('\n  • '));
  if (pali.length) console.log('\nPalo:\n  • ' + pali.join('\n  • '));
  console.log('\ndotaknuto tvrdnji: ' + (sum.ok + sum.pal) + ' (+ ' + sum.skip + ' preskočeno)');
  console.log(`${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
