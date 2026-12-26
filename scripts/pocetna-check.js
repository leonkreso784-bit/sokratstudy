/* eslint-disable no-console */
// ===== WIDGETI W1 — `pocetna_popis` (objave i rasprave KROZ SVE PREDMETE), kroz PostgREST + JWT =====
// Pokreni: `npm run test:pocetna`   (m2-objave.sql, m3-korisnost.sql, m4-rasprava.sql, pa w1-pocetna.sql)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/w1-pocetna.sql`. Ovdje se NE potvrđuje SQL nego ugovor:
// gdje ga SQL ne drži, tvrdnja PADA dok se SQL ne popravi.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmeti `zz-test-<hex>` pometu se u `finally` i na prekid. `mod_actions` se NE briše.
//    Admin račun (STAGING_TEST_ADMIN_*) uklanja jednu objavu i jednu raspravu u testnom predmetu.
//
// ⚠️ Tok je ZAJEDNIČKI svim predmetima, pa se sve brojke i poreci mjere s `p_predmeti` nad testnim
//    predmetima; bez filtra se tvrdi samo ono što vrijedi i uz tuđe podatke na stagingu.
//
// GRANICE: točan eksponent ranga se ne dokazuje (samo ishod dviju usporedbi); „nedostupno" za tuđi
// `user_id` mjeri se nad odgovorima ove vrtnje.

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
const preskoci = (ime, razlog) => { red().skip++; preskoceni.push(ime + ' — ' + razlog); console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog); };
const opazi = (t) => { opazanja.push(t); console.log('  ℹ️  ' + t); };

// ---- pozivi ---------------------------------------------------------------------------------------
const zaglavlja = (tok, extra) => Object.assign({ apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, extra);
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json, raspon: r.headers.get('content-range') };
}
const javni = [];   // sirovi tekstovi SVIH odgovora `pocetna_popis` pozvanih anonimno ili korisničkim tokenom
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (ime === 'pocetna_popis' && tok !== so.SERVICE) javni.push(r.tekst);
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };
const brojZivih = async (tablica) => {
  const r = await svc('/rest/v1/' + tablica + '?stanje=eq.ziva&select=id&limit=1', { headers: { Prefer: 'count=exact' } });
  const n = Number(String(r.raspon).split('/')[1]);
  if (!Number.isFinite(n)) throw new Error('broj ' + tablica + ' → ' + r.status + ' ' + r.raspon);
  return n;
};
async function umetni(tablica, redovi) {
  const r = await svc('/rest/v1/' + tablica, { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(redovi) });
  if (!Array.isArray(r.json)) throw new Error('priprema: insert ' + tablica + ' → ' + r.status + ' ' + r.tekst.slice(0, 300));
  return r.json;
}
async function zakrpaj(put, tijelo) {
  const r = await svc('/rest/v1/' + put, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(tijelo) });
  if (!Array.isArray(r.json) || !r.json.length) throw new Error('priprema: patch ' + put + ' → ' + r.status + ' ' + r.tekst);
  return r.json;
}

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const ime = () => 'zz-test-' + hex(5);
const G = ime();      // glavni: prave objave i rasprave
const D = ime();      // drugi predmet (filtar)
const S = ime();      // straničenje
const R = ime();      // rang `za_tebe`
const K = ime();      // rubovi kartice
const C = ime();      // granica 400 najnovijih
const PREDMETI = [G, D, S, R, K, C];
const stanje = { korisnici: [], mailovi: [], nadimci: [], kljucevi: [] };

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
async function novi(oznaka, { nadimak = true } = {}) {
  const k = await so.noviKorisnik({ prefiks: 'pocetna-' + oznaka });
  stanje.korisnici.push(k.id);
  stanje.mailovi.push(k.email);
  k.jwt = await prijava(k.email, k.password);
  if (nadimak) {
    k.nadimak = 'pc' + hex(5);
    const r = await rpc(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
    if (!uspjeh(r)) throw new Error('set_profile_handle ' + opis(r));
    stanje.nadimci.push(k.nadimak);
  }
  return k;
}
async function mora(k, ime_, args) {
  const r = await rpc(k.jwt, ime_, args);
  if (!uspjeh(r)) throw new Error('priprema: ' + ime_ + ' ' + opis(r));
  return r.json;
}
const odlomak = (id, text) => ({ id, type: 'paragraph', text });
const lekcija = (naziv, kartice) => ({ name: naziv, flashcards: kartice, learn: { title: 'T', blocks: [odlomak('b1', 'Tekst ' + naziv)] } });
async function objavi(k, predmet, payload, naziv) {
  const node = await mora(k, 'create_node', { p_parent: null, p_kind: 'study', p_name: naziv });
  const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + node + '&select=version', { headers: zaglavlja(k.jwt) });
  await mora(k, 'publish_node', { p_node_id: node, p_payload: payload, p_base_version: v.json[0].version });
  return (await mora(k, 'objavi_materijal', { p_node: node, p_subject: predmet, p_opis: 'opis ' + naziv })).id;
}
const tema = async (k, predmet, vrsta, extra) => (await mora(k, 'rasprava_objavi',
  Object.assign({ p_subject: predmet, p_vrsta: vrsta, p_naslov: 'Tema ' + vrsta + ' ' + hex(3) }, extra))).id;
const kom = async (k, cilj, id, tekst, roditelj) => (await mora(k, 'komentiraj',
  Object.assign({ p_cilj: cilj, p_id: id, p_tekst: tekst }, roditelj ? { p_roditelj: roditelj } : {}))).id;

const satiPrije = (h) => new Date(Date.now() - h * 3600000).toISOString();
const uuidS = (prefiks) => prefiks + crypto.randomUUID().slice(prefiks.length);

/** `args` = undefined → poziv bez ijednog argumenta (zadane vrijednosti). */
const popis = (tok, args) => rpc(tok, 'pocetna_popis', args || {});
const stavke = (r) => (r.json && Array.isArray(r.json.stavke) ? r.json.stavke : []);
const idevi = (r) => stavke(r).map((x) => x.id);
const po = (r, id) => stavke(r).find((x) => x.id === id);
const jeIste = (a, b) => isDeepStrictEqual(a, b);
const skup = (a) => a.slice().sort();

const KLJUCEVI_OBJAVE = ['tip', 'id', 'predmet', 'naslov', 'opis', 'autor', 'brojke', 'ima_poveznice', 'verzija',
  'objavljeno', 'izmijenjeno', 'naslovnica', 'moja', 'korisno', 'moj_glas', 'komentara', 'kartica'];
const KLJUCEVI_RASPRAVE = ['tip', 'id', 'predmet', 'vrsta', 'naslov', 'autor', 'rok', 'rezultat', 'objavljeno', 'odgovora',
  'rijeseno', 'moja', 'pocetak'];

// ---- svijet ---------------------------------------------------------------------------------------
const w = {};

async function priprema() {
  nova('0 priprema');
  await umetni('community_subjects', PREDMETI.map((p) => ({ subject_id: p })));
  w.A1 = await novi('a1'); w.A2 = await novi('a2'); w.A3 = await novi('a3');
  w.R1 = await novi('r1'); w.R2 = await novi('r2');
  w.V1 = await novi('v1'); w.V2 = await novi('v2'); w.V3 = await novi('v3');

  // dvije lekcije upisane obrnutim redom: kartica dolazi iz prve PO KLJUČU
  w.O1 = await objavi(w.A1, G, { schemaVersion: 2,
    zeta: lekcija('Zeta', [{ id: 'k2', question: 'Pitanje ZETA', answer: 'Odgovor ZETA' }]),
    alfa: lekcija('Alfa', [{ id: 'k1', question: 'Pitanje ALFA prvo', answer: 'Odgovor ALFA' }, { id: 'k3', question: 'Pitanje ALFA drugo', answer: 'x' }]) }, 'Objava jedan');
  w.O2 = await objavi(w.A2, G, { schemaVersion: 2, prva: lekcija('Prva', [{ id: 'k1', question: 'Q dva', answer: 'A dva' }]) }, 'Objava dva');
  w.O3 = await objavi(w.A3, D, { schemaVersion: 2, prva: lekcija('Prva', [{ id: 'k1', question: 'Q tri', answer: 'A tri' }]) }, 'Objava tri');
  w.tekstT1 = 'č'.repeat(300);
  w.T1 = await tema(w.R1, G, 'pitanje', { p_tekst: w.tekstT1 });
  w.T2 = await tema(w.R1, G, 'savjet', { p_tekst: 'savjet tekst' });
  w.T3 = await tema(w.R1, G, 'rok', { p_rok: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10) });
  w.T4 = await tema(w.R2, D, 'pitanje', { p_tekst: 'drugi predmet' });

  // O2 nosi naslovnicu: ključ javne kopije je JEDINI UUID koji uz id stavke smije van (grupa 11). Datoteka
  // se ne prenosi (put slike mjeri `test:naslovnica`), ali ključ je izdan kao i pravi.
  w.kljuc = crypto.randomUUID();
  stanje.kljucevi.push(w.kljuc);
  await umetni('community_post_keys', [{ kljuc: w.kljuc, user_id: w.A2.id, stanje: 'u_objavi' }]);
  w.naslovnica = w.kljuc + '/0.png';
  await zakrpaj('community_posts?id=eq.' + w.O2, { slike_kljuc: w.kljuc, naslovnica: w.naslovnica });

  // vremena: razmaknuta, da je `novo` jednoznačan
  for (const [t, id, h] of [['community_posts', w.O1, 6], ['community_posts', w.O2, 5], ['community_threads', w.T1, 4],
    ['community_threads', w.T2, 3], ['community_threads', w.T3, 2], ['community_posts', w.O3, 1], ['community_threads', w.T4, 0.5]]) {
    await zakrpaj(t + '?id=eq.' + id, { created_at: satiPrije(h) });
  }

  // O1: 2 živa komentara (jedan odgovor), 1 povučen, 1 uklonjen → 2
  const c1 = await kom(w.V1, 'objava', w.O1, 'živ');
  await kom(w.V2, 'objava', w.O1, 'odgovor', c1);
  const c3 = await kom(w.V1, 'objava', w.O1, 'povučen ću biti');
  await mora(w.V1, 'povuci_komentar', { p_id: c3 });
  const c4 = await kom(w.V2, 'objava', w.O1, 'uklonjen ću biti');
  await zakrpaj('community_comments?id=eq.' + c4, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  // T1: 1 živ odgovor, prihvaćen + jedan povučen
  const t1c = await kom(w.V1, 'rasprava', w.T1, 'rješenje');
  const t1p = await kom(w.V2, 'rasprava', w.T1, 'povučen');
  await mora(w.V2, 'povuci_komentar', { p_id: t1p });
  await mora(w.R1, 'prihvati_odgovor', { p_rasprava: w.T1, p_komentar: t1c });
  // O1: glas V1 ostaje, glas V2 povučen
  await mora(w.V1, 'oznaci_korisno', { p_id: w.O1, p_korisno: true });
  await mora(w.V2, 'oznaci_korisno', { p_id: w.O1, p_korisno: true });
  await spavaj(2500);
  await mora(w.V2, 'oznaci_korisno', { p_id: w.O1, p_korisno: false });
  console.log('  svijet stvoren: 3 prave objave, 4 rasprave, komentari i glasovi');
}

async function oblik() {
  nova('1 oblik stavke i brojke');
  const sve = [w.T3, w.T2, w.T1, w.O2, w.O1];
  const r = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [G] });
  record('gost: poziv uspijeva (200)', uspjeh(r), opis(r));
  record('ključevi odgovora: točno prikaz, od, ukupno, stavke', !!r.json && jeIste(skup(Object.keys(r.json)), skup(['prikaz', 'od', 'ukupno', 'stavke'])), opis(r));
  record('prikaz=novo, od=0, ukupno=5', !!r.json && r.json.prikaz === 'novo' && r.json.od === 0 && r.json.ukupno === 5, opis(r));
  record('`novo`: redoslijed je created_at silazno kroz obje vrste', jeIste(idevi(r), sve), JSON.stringify(idevi(r)));
  record('`tip` točan po stavci', jeIste(stavke(r).map((x) => x.tip), ['rasprava', 'rasprava', 'rasprava', 'objava', 'objava']), JSON.stringify(stavke(r).map((x) => x.tip)));
  for (const x of stavke(r)) {
    const ocek = x.tip === 'objava' ? KLJUCEVI_OBJAVE : KLJUCEVI_RASPRAVE;
    record('ključevi stavke (' + x.tip + ' ' + (x.vrsta || x.naslov) + ') točno po ugovoru', jeIste(skup(Object.keys(x)), skup(ocek)), JSON.stringify(Object.keys(x)));
  }

  const o1 = po(r, w.O1) || {}, t1 = po(r, w.T1) || {}, o2 = po(r, w.O2) || {}, t2 = po(r, w.T2) || {};
  record('objava: komentara = stvaran broj ŽIVIH (2 od 4, povučen i uklonjen se ne broje)', o1.komentara === 2, o1.komentara);
  record('objava s naslovnicom: putanja javne kopije; bez nje null', o2.naslovnica === w.naslovnica && o1.naslovnica === null, JSON.stringify([o1.naslovnica, o2.naslovnica]));
  record('objava bez komentara: komentara = 0', o2.komentara === 0, o2.komentara);
  record('objava: korisno = stvaran broj aktivnih glasova (1; povučen glas se ne broji)', o1.korisno === 1, o1.korisno);
  record('objava bez glasa: korisno = 0', o2.korisno === 0, o2.korisno);
  record('rasprava: odgovora=1 (povučen ne ulazi), rijeseno=true', t1.odgovora === 1 && t1.rijeseno === true, JSON.stringify(t1));
  record('rasprava bez odgovora: odgovora=0, rijeseno=false', t2.odgovora === 0 && t2.rijeseno === false, JSON.stringify(t2));
  record('rasprava: pocetak = prvih 160 znakova teksta', t1.pocetak === 'č'.repeat(160), (t1.pocetak || '').length);

  // „isti oblik kao u popisima predmeta": uspoređuje se s popisom predmeta, polje po polje
  const zaj = await rpc(so.ANON, 'zajednica_popis', { p_subject: G, p_offset: 0, p_poredak: 'novo', p_upit: null });
  const ras = await rpc(so.ANON, 'rasprava_popis', { p_subject: G });
  const bez = (x, kljucevi) => Object.fromEntries(Object.entries(x).filter(([k]) => !kljucevi.includes(k)));
  for (const id of [w.O1, w.O2]) {
    const a = po(r, id), b = ((zaj.json || {}).objave || []).find((x) => x.id === id);
    record('objava = stavka iz zajednica_popis (uz tip, komentara, kartica)', !!a && !!b && jeIste(bez(a, ['tip', 'komentara', 'kartica']), b), JSON.stringify([a, b]));
  }
  for (const id of [w.T1, w.T2, w.T3]) {
    const a = po(r, id), b = ((ras.json || {}).rasprave || []).find((x) => x.id === id);
    record('rasprava = stavka iz rasprava_popis (uz tip)', !!a && !!b && jeIste(bez(a, ['tip']), b), JSON.stringify([a, b]));
  }
  record('kartica = prva kartica prve lekcije materijala (po ključu, ne po redu upisa)',
    jeIste(o1.kartica, { pitanje: 'Pitanje ALFA prvo', odgovor: 'Odgovor ALFA' }), JSON.stringify(o1.kartica));
}

async function osobno() {
  nova('2 moj_glas · moja · gost');
  const args = { p_prikaz: 'novo', p_predmeti: [G] };
  const gost = await popis(so.ANON, args);
  const glasac = await popis(w.V1.jwt, args);
  const povukao = await popis(w.V2.jwt, args);
  const treci = await popis(w.V3.jwt, args);
  const autor = await popis(w.A1.jwt, args);
  const raspr = await popis(w.R1.jwt, args);
  record('glasač: moj_glas=true na glasanoj objavi', (po(glasac, w.O1) || {}).moj_glas === true, opis(glasac));
  record('glasač: moj_glas=false na objavi bez njegova glasa', (po(glasac, w.O2) || {}).moj_glas === false);
  record('povučen glas: moj_glas=false', (po(povukao, w.O1) || {}).moj_glas === false, opis(povukao));
  record('gost: moj_glas=false (ne true) i moja=false na svakoj stavci',
    stavke(gost).length === 5 && stavke(gost).every((x) => x.moja === false && (x.tip !== 'objava' || x.moj_glas === false)), opis(gost));
  record('autor objave: moja=true samo na svojoj', stavke(autor).filter((x) => x.moja).map((x) => x.id).join() === w.O1, JSON.stringify(stavke(autor).map((x) => x.moja)));
  record('autor rasprava: moja=true točno na svoje tri', jeIste(skup(stavke(raspr).filter((x) => x.moja).map((x) => x.id)), skup([w.T1, w.T2, w.T3])), JSON.stringify(stavke(raspr).map((x) => x.moja)));
  record('gost dobiva ISTI popis kao prijavljeni koji nije glasao ni pisao', uspjeh(gost) && jeIste(gost.json, treci.json), JSON.stringify([gost.json, treci.json]).slice(0, 400));
  record('autor je nadimak, ne id', po(gost, w.O1).autor === w.A1.nadimak && po(gost, w.T1).autor === w.R1.nadimak);
}

async function prikazi() {
  nova('3 prikaz i filtar predmeta');
  const pit = await popis(so.ANON, { p_prikaz: 'pitanja', p_predmeti: [G, D] });
  record('`pitanja`: samo rasprave vrste pitanje, iz oba predmeta, najnovije prvo',
    jeIste(idevi(pit), [w.T4, w.T1]) && stavke(pit).every((x) => x.tip === 'rasprava' && x.vrsta === 'pitanje') && pit.json.ukupno === 2, opis(pit));
  const pitG = await popis(so.ANON, { p_prikaz: 'pitanja', p_predmeti: [G] });
  record('`pitanja` + predmet: savjet i rok iz istog predmeta ne ulaze', jeIste(idevi(pitG), [w.T1]) && pitG.json.ukupno === 1, opis(pitG));
  const jedan = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [D] });
  record('filtar na JEDAN predmet: samo njegove stavke', jeIste(idevi(jedan), [w.T4, w.O3]) && jedan.json.ukupno === 2 && stavke(jedan).every((x) => x.predmet === D), opis(jedan));
  const dva = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [G, D] });
  record('filtar na dva predmeta = unija', jeIste(idevi(dva), [w.T4, w.O3, w.T3, w.T2, w.T1, w.O2, w.O1]) && dva.json.ukupno === 7, opis(dva));
  for (const prikaz of ['novo', 'za_tebe', 'pitanja']) {
    const n = await popis(so.ANON, { p_prikaz: prikaz, p_predmeti: ['zz-nema-' + hex(4)] });
    record('nepoznat predmet → prazno, ukupno 0 (' + prikaz + ')', uspjeh(n) && n.json.ukupno === 0 && jeIste(n.json.stavke, []), opis(n));
  }
  const mij = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: ['zz-nema-' + hex(4), D, null] });
  record('nepoznat i null element uz poznat predmet: samo poznati', jeIste(idevi(mij), [w.T4, w.O3]), opis(mij));

  const bez = await popis(so.ANON, { p_prikaz: 'novo' });
  const prazno = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [] });
  const nul = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: null });
  record('prazno polje predmeta = bez filtra (isti odgovor kao bez argumenta i kao null)',
    uspjeh(prazno) && bez.json.ukupno >= 7 && jeIste(prazno.json, bez.json) && jeIste(nul.json, bez.json), [prazno, bez].map((x) => x.json && x.json.ukupno).join('/'));
  record('bez filtra vidi stavke iz oba predmeta (najnovije: T4, O3 prije T3)',
    [w.T4, w.O3, w.T3].every((id) => idevi(bez).includes(id)) && idevi(bez).indexOf(w.T4) < idevi(bez).indexOf(w.O3) && idevi(bez).indexOf(w.O3) < idevi(bez).indexOf(w.T3), JSON.stringify(idevi(bez).slice(0, 6)));

  const s60 = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: Array.from({ length: 59 }, () => 'zz-nema-' + hex(4)).concat(D) });
  record('60 predmeta prolazi i filtrira', uspjeh(s60) && jeIste(idevi(s60), [w.T4, w.O3]), opis(s60));
  const s61 = await popis(so.ANON, { p_predmeti: Array.from({ length: 60 }, () => 'zz-nema-' + hex(4)).concat(D) });
  record('61 predmet → 400/22023 neispravno', s61.status === 400 && greska(s61, '22023', 'neispravno'), opis(s61));
  const d2 = await popis(so.ANON, { p_predmeti: [[G], [D]] });
  record('dvodimenzionalno polje → greška (400)', d2.status === 400, opis(d2));

  const def = await popis(so.ANON);
  record('bez argumenata: prikaz za_tebe, od 0', uspjeh(def) && def.json.prikaz === 'za_tebe' && def.json.od === 0, opis(def));
  const nulP = await popis(so.ANON, { p_prikaz: null });
  record('p_prikaz null → za_tebe', uspjeh(nulP) && nulP.json.prikaz === 'za_tebe', opis(nulP));
  for (const k of ['najbolje', '', 'NOVO', 'pitanje']) {
    const r = await popis(so.ANON, { p_prikaz: k, p_predmeti: [G] });
    record('nepoznat prikaz ' + JSON.stringify(k) + ' → 400/22023', r.status === 400 && greska(r, '22023', 'neispravno'), opis(r));
  }
  const zt = await popis(so.ANON, { p_prikaz: 'za_tebe', p_predmeti: [G] });
  record('`za_tebe` sadrži iste stavke kao `novo` (drukčiji samo poredak)', jeIste(skup(idevi(zt)), skup([w.T3, w.T2, w.T1, w.O2, w.O1])) && zt.json.ukupno === 5, opis(zt));
}

async function rang() {
  nova('4 rang za_tebe');
  // isti created_at i id-jevi koji bi BEZ ranga stavili stavku s glasom/odgovorom IZA one bez (tie = id uzlazno)
  const sad10 = satiPrije(10), sad20 = satiPrije(20);
  const OG = uuidS('ffffffff'), OB = uuidS('00000000'), TK = uuidS('ffffffff'), TB = uuidS('00000000');
  const obj = (id, created_at, naslov) => ({ id, subject_id: R, author_id: w.A1.id, naslov, payload: {}, created_at });
  const pop = crypto.randomUUID(), svj = crypto.randomUUID();
  await umetni('community_posts', [obj(OG, sad10, 's glasom'), obj(OB, sad10, 'bez glasa'), obj(pop, satiPrije(3), 'starija popularna'), obj(svj, satiPrije(1), 'svježa')]);
  await umetni('community_threads', [TK, TB].map((id) => ({ id, subject_id: R, author_id: w.R2.id, vrsta: 'pitanje', naslov: 'rang ' + id.slice(0, 8), created_at: sad20 })));
  await umetni('community_comments', [{ thread_id: TK, author_id: w.V1.id, tekst: 'odgovor' }]);
  await mora(w.V1, 'oznaci_korisno', { p_id: OG, p_korisno: true });
  for (const v of [w.V1, w.V2, w.V3]) await mora(v, 'oznaci_korisno', { p_id: pop, p_korisno: true });

  const n = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [R] });
  const z = await popis(so.ANON, { p_prikaz: 'za_tebe', p_predmeti: [R] });
  const prije = (r, a, b) => idevi(r).indexOf(a) >= 0 && idevi(r).indexOf(b) >= 0 && idevi(r).indexOf(a) < idevi(r).indexOf(b);
  record('kontrola `novo`: uz isto vrijeme objava bez glasa stoji ispred (tie po id)', prije(n, OB, OG), JSON.stringify(idevi(n)));
  record('`za_tebe`: objava s glasom ispred jednako stare bez glasa', prije(z, OG, OB), JSON.stringify(idevi(z)));
  record('kontrola `novo`: rasprava bez odgovora ispred (tie po id)', prije(n, TB, TK), JSON.stringify(idevi(n)));
  record('`za_tebe`: rasprava s odgovorom ispred jednako stare bez odgovora', prije(z, TK, TB), JSON.stringify(idevi(z)));
  record('kontrola `novo`: svježa ispred starije popularne', prije(n, svj, pop), JSON.stringify(idevi(n)));
  record('`za_tebe`: 3 sata stara s 3 glasa ispred sat stare bez glasa', prije(z, pop, svj), JSON.stringify(idevi(z)));
  record('`za_tebe`: puni redoslijed po formuli', jeIste(idevi(z), [pop, svj, OG, OB, TK, TB]), JSON.stringify(idevi(z)));
}

async function stranice() {
  nova('5 straničenje');
  const baza = Date.now() - 48 * 3600000;
  // 25 objava + 20 rasprava, isprepletene; po 4 stavke dijele isto vrijeme (tie-break mora držati stranice)
  const vr = (i) => new Date(baza - Math.floor(i / 4) * 60000).toISOString();
  const p = await umetni('community_posts', Array.from({ length: 25 }, (_, i) => ({ subject_id: S, author_id: w.A1.id, naslov: 'str ' + i, payload: {}, created_at: vr(i * 2 % 47) })));
  const t = await umetni('community_threads', Array.from({ length: 20 }, (_, i) => ({ subject_id: S, author_id: w.R2.id, vrsta: i % 2 ? 'savjet' : 'pitanje', naslov: 'str rasprava ' + i, created_at: vr(i * 2 + 1) })));
  const svi = p.concat(t).sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || (a.id < b.id ? -1 : 1)).map((x) => x.id);
  for (const prikaz of ['novo', 'za_tebe']) {
    const str = [];
    for (const od of [0, 20, 40]) str.push(await popis(so.ANON, { p_prikaz: prikaz, p_predmeti: [S], p_offset: od }));
    const spoj = str.flatMap(idevi);
    record(prikaz + ': stranice 20+20+5, svaka ukupno=45 i od=offset',
      jeIste(str.map((r) => stavke(r).length), [20, 20, 5]) && str.every((r, i) => r.json.ukupno === 45 && r.json.od === i * 20), JSON.stringify(str.map((r) => [stavke(r).length, r.json && r.json.ukupno])));
    record(prikaz + ': bez preklapanja i bez rupa (45 različitih = svih 45)', new Set(spoj).size === 45 && jeIste(skup(spoj), skup(svi)), new Set(spoj).size);
    if (prikaz === 'novo') record('novo: spojene stranice = created_at silazno, pa id', jeIste(spoj, svi), JSON.stringify(spoj.slice(0, 8)) + ' očekivano ' + JSON.stringify(svi.slice(0, 8)));
    const iza = await popis(so.ANON, { p_prikaz: prikaz, p_predmeti: [S], p_offset: 45 });
    record(prikaz + ': offset iza kraja → prazno, ukupno 45', uspjeh(iza) && iza.json.ukupno === 45 && jeIste(iza.json.stavke, []), opis(iza));
  }
  const pit = await popis(so.ANON, { p_prikaz: 'pitanja', p_predmeti: [S] });
  record('pitanja nad 20 rasprava: 10 pitanja, bez savjeta i objava', pit.json.ukupno === 10 && stavke(pit).length === 10 && stavke(pit).every((x) => x.vrsta === 'pitanje'), opis(pit));
  const neg = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [S], p_offset: -5 });
  const nul = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [S], p_offset: null });
  record('offset negativan i null → 0', neg.json.od === 0 && nul.json.od === 0 && jeIste(idevi(neg), svi.slice(0, 20)) && jeIste(idevi(nul), svi.slice(0, 20)), opis(neg));
  const g2000 = await popis(so.ANON, { p_predmeti: [S], p_offset: 2000 });
  record('offset 2000 prolazi (prazno)', uspjeh(g2000) && g2000.json.od === 2000 && jeIste(g2000.json.stavke, []), opis(g2000));
  const g2001 = await popis(so.ANON, { p_predmeti: [S], p_offset: 2001 });
  record('offset 2001 → 400/22023 neispravno', g2001.status === 400 && greska(g2001, '22023', 'neispravno'), opis(g2001));
}

async function granica400() {
  nova('6 400 najnovijih po vrsti');
  const baza = Date.now() - 100 * 3600000;
  const p = await umetni('community_posts', Array.from({ length: 405 }, (_, i) => ({ subject_id: C, author_id: w.A1.id, naslov: 'cap ' + i, payload: {}, created_at: new Date(baza - i * 60000).toISOString() })));
  await umetni('community_threads', Array.from({ length: 3 }, (_, i) => ({ subject_id: C, author_id: w.R2.id, vrsta: 'pitanje', naslov: 'cap rasprava ' + i, created_at: new Date(baza + (i + 1) * 60000).toISOString() })));
  const poRedu = p.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).map((x) => x.id);
  const zadnja = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [C], p_offset: 400 });
  record('405 objava + 3 rasprave: ukupno = 403 (objave odrezane na 400, rasprave zasebno)', uspjeh(zadnja) && zadnja.json.ukupno === 403, opis(zadnja));
  record('zadnja stranica = 3 najstarije od 400 NAJNOVIJIH (5 najstarijih ispada)', jeIste(idevi(zadnja), poRedu.slice(397, 400)), JSON.stringify(idevi(zadnja)));
}

async function kartice() {
  nova('7 kartica — rubovi');
  const redak = async (naslov, payload) => (await umetni('community_posts', [{ subject_id: K, author_id: w.A1.id, naslov, payload }]))[0].id;
  const l = (cards) => ({ name: 'L', flashcards: cards });
  const dugo = await redak('duga', { schemaVersion: 2, a: l([{ id: 'k', question: 'č'.repeat(200), answer: 'ž'.repeat(300) }]) });
  const prljavo = await redak('prljava', { schemaVersion: 2, a: { name: 'A', flashcards: { nije: 'polje' } },
    b: l([{ id: '1', question: '   ', answer: 'prazno' }, { id: '2', question: 7, answer: 'broj' }, { id: '3', question: 'PRAVA', answer: 'DA' }]) });
  const bez = await redak('bez kartica', { schemaVersion: 2, a: { name: 'A', learn: { blocks: [] } } });
  const praznaP = await redak('prazan payload', {});
  const deset = await redak('deset lekcija', { schemaVersion: 2, l1: l([]), l2: l([{ id: 'x', question: 'IZ-L2', answer: 'a' }]), l10: l([{ id: 'y', question: 'IZ-L10', answer: 'b' }]) });
  const r = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [K] });
  record('kartica skraćena: pitanje 160, odgovor 240 znakova', jeIste((po(r, dugo) || {}).kartica, { pitanje: 'č'.repeat(160), odgovor: 'ž'.repeat(240) }), JSON.stringify((po(r, dugo) || {}).kartica).slice(0, 100));
  record('preskače ne-polje, prazno i ne-tekstualno pitanje', jeIste((po(r, prljavo) || {}).kartica, { pitanje: 'PRAVA', odgovor: 'DA' }), JSON.stringify((po(r, prljavo) || {}).kartica));
  record('bez kartica → kartica null (ključ postoji), i za prazan payload', [bez, praznaP].every((id) => { const x = po(r, id); return !!x && 'kartica' in x && x.kartica === null; }), JSON.stringify([po(r, bez), po(r, praznaP)]));
  const kd = ((po(r, deset) || {}).kartica || {}).pitanje;
  const zn = await rpc(w.V1.jwt, 'objava_citaj', { p_id: deset });
  const redKlijenta = Object.keys((zn.json || {}).payload || {}).filter((k) => k !== 'schemaVersion');
  record('deset i više lekcija: kartica iz prve lekcije redom kojim ih klijent dobiva (l2, ne l10)', kd === 'IZ-L2' && redKlijenta.join(',') === 'l1,l2,l10', kd + ' · ' + redKlijenta.join(','));
}

async function ovlasti() {
  nova('8 ovlasti');
  const ai = (await so.oauthToken(w.V3.jwt)).token;
  const z = await rpc(ai, 'pocetna_popis', {});
  const ob = await rpc(w.V3.jwt, 'pocetna_popis', {});
  record('AI-token odbijen (403/42501); isti korisnik običnim tokenom prolazi',
    z.status === 403 && !!z.json && z.json.code === '42501' && /^(permission denied for function|mreza_zabranjeno)/.test(z.json.message) && uspjeh(ob), opis(z) + ' | ' + ob.status);
  const uloge = [['anon', so.ANON], ['prijavljeni', w.V3.jwt], ['AI-token', ai]];
  const args = { p: { a: { flashcards: [{ question: 'q', answer: 'a' }] } } };
  const s = await rpc(so.SERVICE, '_mreza_prva_kartica', args);
  record('kontrola: _mreza_prva_kartica postoji pod tim potpisom (servisni ključ ne dobiva 404)', s.status !== 404, opis(s));
  for (const [tko, tok] of uloge) {
    const r = await rpc(tok, '_mreza_prva_kartica', args);
    record('_mreza_prva_kartica nije pozivna kroz REST: ' + tko + ' (42501)', bezPrava(r), opis(r));
  }
}

async function nestajanje(admin) {
  nova('9 povučeno i uklonjeno');
  const sviPrikazi = async () => {
    const van = [];
    for (const prikaz of ['novo', 'za_tebe', 'pitanja']) {
      for (const [, tok] of [['gost', so.ANON], ['autor objave', w.A1.jwt], ['autor rasprava', w.R1.jwt]]) van.push({ prikaz, r: await popis(tok, { p_prikaz: prikaz, p_predmeti: [G] }) });
    }
    return van;
  };
  const nema = (van, id) => van.every((x) => uspjeh(x.r) && !idevi(x.r).includes(id));
  const prije = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [G] });
  record('kontrola: prije povlačenja svih 5 je u popisu', prije.json.ukupno === 5, opis(prije));

  await mora(w.A1, 'povuci_objavu', { p_id: w.O1 });
  let v = await sviPrikazi();
  record('povučena objava nestaje iz svih prikaza (gost i autor)', nema(v, w.O1), JSON.stringify(v.map((x) => idevi(x.r).includes(w.O1))));
  await mora(w.R1, 'povuci_raspravu', { p_id: w.T1 });
  v = await sviPrikazi();
  record('povučena rasprava nestaje iz svih prikaza', nema(v, w.T1), JSON.stringify(v.map((x) => idevi(x.r).includes(w.T1))));
  const n = await popis(so.ANON, { p_prikaz: 'novo', p_predmeti: [G] });
  record('ukupno se smanjio na 3', n.json.ukupno === 3 && jeIste(idevi(n), [w.T3, w.T2, w.O2]), opis(n));

  if (!admin) { preskoci('uklonjena objava i rasprava (admin)', 'nema STAGING_TEST_ADMIN_EMAIL/PASSWORD'); return; }
  const a = await rpc(admin, 'admin_rijesi_prijave', { p_objava: w.O2, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' });
  const b = await rpc(admin, 'admin_rijesi_tekst', { p_vrsta: 'rasprava', p_id: w.T2, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' });
  record('priprema: administrator uklanja objavu i raspravu', uspjeh(a) && uspjeh(b), opis(a) + ' | ' + opis(b));
  v = await sviPrikazi();
  record('uklonjena objava nestaje', nema(v, w.O2), JSON.stringify(v.map((x) => idevi(x.r).includes(w.O2))));
  record('uklonjena rasprava nestaje', nema(v, w.T2), JSON.stringify(v.map((x) => idevi(x.r).includes(w.T2))));
  const ad = await popis(admin, { p_prikaz: 'novo', p_predmeti: [G] });
  record('ni administratoru se povučeno i uklonjeno ne vraća: ostaje samo T3', jeIste(idevi(ad), [w.T3]) && ad.json.ukupno === 1, opis(ad));
}

async function bezFiltra() {
  nova('10 bez filtra');
  const p = await brojZivih('community_posts'), t = await brojZivih('community_threads');
  const r = await popis(so.ANON, { p_prikaz: 'novo' });
  record('ukupno bez filtra = min(živih objava,400) + min(živih rasprava,400) (' + p + '/' + t + ')', uspjeh(r) && r.json.ukupno === Math.min(p, 400) + Math.min(t, 400), r.json && r.json.ukupno);
  record('bez filtra: 20 po stranici, created_at silazno', stavke(r).length === 20 && stavke(r).every((x, i, a) => !i || Date.parse(a[i - 1].objavljeno) >= Date.parse(x.objavljeno)), stavke(r).length);
}

const NASLOVNICA = /^([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\/[0-9]{1,2}\.(?:png|jpg|webp|gif)$/;
const stavkeIz = (tekst) => { try { return JSON.parse(tekst).stavke || []; } catch (e) { return []; /* greška, ne popis */ } };
const naslovnice = (tekst) => stavkeIz(tekst).map((x) => x.naslovnica).filter((n) => typeof n === 'string');
/** UUID-i koji nisu id stavke; ključ se oprašta samo u `naslovnica`, samo u točnom obliku i samo ako je izdan. */
function visakUuida(odgovori, izdani) {
  const idovi = new Set(), svi = new Set();
  for (const t of odgovori) {
    const popis_ = stavkeIz(t);
    for (const x of popis_) idovi.add(x.id);
    const ostatak = popis_.length ? JSON.stringify(JSON.parse(t), (k, v) => (k === 'naslovnica' && izdani.has((NASLOVNICA.exec(v) || [])[1]) ? null : v)) : t;
    for (const u of ostatak.toLowerCase().match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g) || []) svi.add(u);
  }
  return { idova: idovi.size, visak: [...svi].filter((u) => !idovi.has(u)) };
}

async function identitet() {
  nova('11 bez tuđeg identiteta');
  const sve = javni.join('\n').toLowerCase();
  record('kontrola: pretraga vidi poznate nadimke i id-eve stavki (' + javni.length + ' odgovora)',
    javni.length > 40 && [w.A1.nadimak, w.R1.nadimak].every((n) => sve.includes(n)) && sve.includes(w.O1), javni.length);
  const curi = stanje.korisnici.concat(stanje.mailovi).filter((x) => sve.includes(x.toLowerCase()));
  record('nijedan id ni mail od ' + stanje.korisnici.length + ' testnih računa u ijednom odgovoru', curi.length === 0, curi.join(','));
  record('nijedan odgovor nema ključ user_id/author_id/node_id/payload', !/"(user_id|author_id|reporter_id|owner_id|node_id|payload)"\s*:/.test(sve), (sve.match(/"(user_id|author_id|reporter_id|owner_id|node_id|payload)"/) || [])[0]);

  // Van smiju samo id stavke i ključ javne kopije u `naslovnica`; svaki drugi UUID je curenje (čvor, autor).
  const putevi = [...new Set(javni.flatMap((t) => naslovnice(t)))];
  const trazeni = [...new Set(putevi.map((p) => (NASLOVNICA.exec(p) || [])[1]).filter(Boolean))];
  const izdani = new Set(trazeni.length ? (await redci('/rest/v1/community_post_keys?kljuc=' + inUpit(trazeni) + '&select=kljuc')).map((x) => x.kljuc) : []);
  const { idova, visak } = visakUuida(javni, izdani);
  record('svaki UUID u odgovorima je id neke stavke ili izdan ključ u putanji naslovnice (' + putevi.length + ' naslovnica)',
    idova > 0 && izdani.has(w.kljuc) && visak.length === 0, visak.slice(0, 5).join(','));
  // obrnuto: ista mjera nad podmetnutim odgovorom mora naći curenje
  const cvor = crypto.randomUUID(), lazni = (x) => [JSON.stringify({ stavke: [Object.assign({ tip: 'objava', id: w.O2, naslovnica: w.naslovnica }, x)] })];
  const nade = (x, u) => visakUuida(lazni(x), izdani).visak.includes(u);
  record('kontrola: ispravna naslovnica prolazi', visakUuida(lazni({}), izdani).visak.length === 0);
  record('kontrola: privatna putanja (vlasnik/čvor) u naslovnici je curenje', nade({ naslovnica: w.A2.id + '/' + cvor + '/a.png' }, cvor));
  record('kontrola: neizdan ključ u naslovnici je curenje', nade({ naslovnica: cvor + '/0.png' }, cvor));
  record('kontrola: izdan ključ izvan naslovnice je curenje', nade({ slike_kljuc: w.kljuc }, w.kljuc));
}

// ---- čišćenje -------------------------------------------------------------------------------------
const inUpit = (a) => 'in.(' + a.join(',') + ')';
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  await d('/rest/v1/community_threads?subject_id=' + inUpit(PREDMETI));
  await d('/rest/v1/community_posts?subject_id=' + inUpit(PREDMETI));
  for (const k of stanje.kljucevi) await d('/rest/v1/community_post_keys?kljuc=eq.' + k);
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=' + inUpit(PREDMETI));
}
async function pometenost() {
  nova('12 pometenost');
  await pometi();
  const prazno = async (n, put) => { const r = await svc(put); record(n, Array.isArray(r.json) && r.json.length === 0, opis(r)); };
  await prazno('nema testnih objava', '/rest/v1/community_posts?subject_id=' + inUpit(PREDMETI) + '&select=id');
  await prazno('nema testnih rasprava', '/rest/v1/community_threads?subject_id=' + inUpit(PREDMETI) + '&select=id');
  await prazno('testni ključ naslovnice obrisan', '/rest/v1/community_post_keys?kljuc=' + inUpit(stanje.kljucevi) + '&select=kljuc');
  await prazno('testni predmeti obrisani', '/rest/v1/community_subjects?subject_id=' + inUpit(PREDMETI) + '&select=subject_id');
  if (stanje.korisnici.length) {
    await prazno('nema komentara testnih korisnika', '/rest/v1/community_comments?author_id=' + inUpit(stanje.korisnici) + '&select=id');
    await prazno('nema čvorova testnih korisnika', '/rest/v1/nodes?owner_id=' + inUpit(stanje.korisnici) + '&select=id');
  }
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  record('svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', stanje.korisnici.length > 0 && ostalo === 0, ostalo + ' ostalo');
}

async function glavno() {
  console.log('\n=== početna: pocetna_popis (STAGING) ===');
  await priprema();
  let admin = null;
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) admin = await prijava(em, pw);
  // svaka grupa za sebe: pad jedne ne smije sakriti ostale. `nestajanje` mijenja svijet, pa ide iza čitanja.
  for (const g of [oblik, osobno, prikazi, rang, stranice, granica400, kartice, ovlasti, () => nestajanje(admin), bezFiltra]) {
    try { await g(); } catch (e) { record('grupa prekinuta: ' + e.message, false); }
  }
  try { await identitet(); } catch (e) { record('grupa prekinuta: ' + e.message, false); }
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
  for (const [n, g] of [...grupe].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]))) {
    console.log('  ' + n.padEnd(34) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal; sum.skip += g.skip;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + opazanja.join('\n  • '));
  if (preskoceni.length) console.log('\nPreskočeno:\n  • ' + preskoceni.join('\n  • '));
  if (pali.length) console.log('\nPalo:\n  • ' + pali.join('\n  • '));
  console.log('\ndotaknuto tvrdnji: ' + (sum.ok + sum.pal) + ' (+ ' + sum.skip + ' preskočeno)');
  console.log(`${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
