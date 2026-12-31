/* eslint-disable no-console */
// ===== MREŽA 4/1 — baza rasprave (pitanja · savjeti · rokovi · komentari · prijave teksta), kroz PostgREST + JWT =====
// Pokreni: `npm run test:mreza-rasprava`   (supabase/m2-objave.sql, m4-rasprava.sql pa m6-rezultat.sql moraju biti primijenjeni)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m4-rasprava.sql`. Ovdje se NE potvrđuje SQL nego ugovor:
// gdje ga SQL ne drži, tvrdnja PADA dok se SQL ne popravi.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmeti `zz-test-<hex>` pometu se u `finally` i na prekid. `mod_actions` se NE briše.
//    Zajednički admin račun (STAGING_TEST_ADMIN_*) zove `admin_*` i, kao jedini račun stariji od 7 dana,
//    služi za granice „starog računa"; ti redovi su u testnom predmetu i brišu se s njim.
//
// GRANICE: obrnuta provjera nad SQL-om nije moguća odavde (nema DDL-a); utrke su uzorak, ne dokaz.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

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
const tvrdi = (uvjet, ime, detalj) => {
  if (uvjet) { red().ok++; console.log('  ✅ ' + ime); }
  else { red().pal++; pali.push('[' + grupa + '] ' + ime); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); }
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
  return { status: r.status, tekst, json };
}
const javni = [];   // sirovi tekstovi SVIH odgovora mrežnih RPC-ova pozvanih korisničkim tokenom ili anonimno
const MREZNI = ['rasprava_popis', 'rasprava_citaj', 'komentari_citaj', 'rasprava_objavi', 'komentiraj', 'povuci_raspravu',
  'povuci_komentar', 'prihvati_odgovor', 'prijavi_tekst', 'admin_prijave_teksta', 'admin_rijesi_tekst',
  'moje_rasprave', 'moji_komentari', 'moji_uklonjeni_komentari', 'rezultat_objavi'];
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (MREZNI.includes(ime) && tok !== so.SERVICE) javni.push({ ime, tekst: r.tekst });
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };
async function umetni(tablica, redovi) {
  const r = await svc('/rest/v1/' + tablica, { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(redovi) });
  if (!Array.isArray(r.json)) throw new Error('priprema: insert ' + tablica + ' → ' + r.status + ' ' + r.tekst);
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
const odbija = (r, kod, ime, sto) => tvrdi(greska(r, kod, ime), sto + ' → ' + ime + ' (' + kod + ')', opis(r));

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const PREDMET = 'zz-test-' + hex(5);
const PREDMET2 = 'zz-test-' + hex(5);   // samo straničenje, da brojke ne ovise o ostalim grupama
const stanje = { korisnici: [], mailovi: [], nadimci: [] };

/** Prijava uz strpljenje na 429: staging ograničava prijave po IP-u, a skripta ih treba stotinjak. */
async function prijava(email, password) {
  for (let i = 0; ; i++) {
    try { return await so.prijava(email, password); }
    catch (e) {
      if (i >= 20 || !/^signIn 429/.test(e.message)) throw e;
      console.log('     prijava: 429, čekam 30 s');
      await new Promise((ok) => setTimeout(ok, 30000));
    }
  }
}

async function novi(oznaka, { nadimak = true } = {}) {
  const k = await so.noviKorisnik({ prefiks: 'mreza-r-' + oznaka });
  stanje.korisnici.push(k.id);
  stanje.mailovi.push(k.email);
  k.jwt = await prijava(k.email, k.password);
  if (nadimak) {
    k.nadimak = 'mr' + hex(5);
    const r = await rpc(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
    if (!uspjeh(r)) throw new Error('set_profile_handle ' + opis(r));
    stanje.nadimci.push(k.nadimak);
  }
  return k;
}
const objaviR = (tok, extra) => rpc(tok, 'rasprava_objavi', Object.assign({ p_subject: PREDMET, p_vrsta: 'pitanje', p_naslov: 'Probno pitanje ' + hex(3) }, extra));
async function tema(k, extra) {
  const r = await objaviR(k.jwt, extra);
  if (!uspjeh(r)) throw new Error('priprema: rasprava_objavi ' + opis(r));
  return r.json.id;
}
const komentirajR = (tok, cilj, id, tekst, roditelj) => rpc(tok, 'komentiraj', Object.assign({ p_cilj: cilj, p_id: id, p_tekst: tekst }, roditelj ? { p_roditelj: roditelj } : {}));
async function kom(k, cilj, id, tekst, roditelj) {
  const r = await komentirajR(k.jwt, cilj, id, tekst, roditelj);
  if (!uspjeh(r)) throw new Error('priprema: komentiraj ' + opis(r));
  return r.json.id;
}
const citaj = (tok, id) => rpc(tok, 'rasprava_citaj', { p_id: id });
const popis = (tok, extra) => rpc(tok, 'rasprava_popis', Object.assign({ p_subject: PREDMET }, extra));
const objava = async (autor) => (await umetni('community_posts', [{ subject_id: PREDMET, author_id: autor.id, naslov: 'zz objava ' + hex(3), payload: {} }]))[0].id;
const poId = (odgovor, id) => ((odgovor.json && odgovor.json.komentari) || []).find((c) => c.id === id);
const idovi = (odgovor) => ((odgovor.json && odgovor.json.komentari) || []).map((c) => c.id);
/** Roditelji na koje se komentari pozivaju, a u istom ih odgovoru nema. */
const sirocad = (odgovor) => {
  const svi = new Set(idovi(odgovor));
  return ((odgovor.json && odgovor.json.komentari) || []).filter((c) => c.roditelj && !svi.has(c.roditelj));
};
const jedan = async (put) => (await redci('/rest/v1/' + put))[0] || null;

// ---- grupe ----------------------------------------------------------------------------------------
async function gost(A) {
  nova('2 gost');
  const t = await tema(A, { p_tekst: 'gost čita' });
  const k = await kom(A, 'rasprava', t, 'prvi');
  const o = await objava(A);
  await kom(A, 'objava', o, 'uz objavu');
  const l = await popis(so.ANON);
  tvrdi(uspjeh(l) && l.json.rasprave.some((r) => r.id === t && r.moja === false && r.autor === A.nadimak), 'gost: rasprava_popis radi, autor je nadimak, moja=false', opis(l));
  const c = await citaj(so.ANON, t);
  tvrdi(uspjeh(c) && c.json.tekst === 'gost čita' && c.json.moja === false && poId(c, k).moja === false, 'gost: rasprava_citaj radi s niti', opis(c));
  const kc = await rpc(so.ANON, 'komentari_citaj', { p_objava: o });
  tvrdi(uspjeh(kc) && kc.json.komentari.length === 1 && kc.json.komentari[0].autor === A.nadimak, 'gost: komentari_citaj radi', opis(kc));
  const PISANJE = [
    ['rasprava_objavi', { p_subject: PREDMET, p_vrsta: 'pitanje', p_naslov: 'gost piše ovo' }],
    ['komentiraj', { p_cilj: 'rasprava', p_id: t, p_tekst: 'gost' }],
    ['povuci_raspravu', { p_id: t }],
    ['povuci_komentar', { p_id: k }],
    ['prihvati_odgovor', { p_rasprava: t, p_komentar: k }],
    ['prijavi_tekst', { p_vrsta: 'rasprava', p_id: t, p_razlog: 'spam' }],
    ['admin_prijave_teksta', {}],
    ['admin_rijesi_tekst', { p_vrsta: 'rasprava', p_id: t, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' }]
  ];
  for (const [ime, args] of PISANJE) {
    const r = await rpc(so.ANON, ime, args);
    tvrdi(bezPrava(r), 'gost piše: ' + ime + ' odbijen (42501)', opis(r));
  }
  const poslije = await citaj(so.ANON, t);
  tvrdi(uspjeh(poslije) && idovi(poslije).length === 1 && poslije.json.prihvacen === null, 'poslije gostovih pokušaja ništa nije promijenjeno', opis(poslije));
}

async function unos() {
  nova('4 rasprava_objavi');
  const U = await novi('u');
  const bez = await novi('nn', { nadimak: false });
  odbija(await objaviR(bez.jwt), '42501', 'objava_nadimak', 'bez nadimka');
  const Z = await novi('zab');
  await umetni('community_bans', [{ user_id: Z.id, until: new Date(Date.now() + 3600000).toISOString() }]);
  odbija(await objaviR(Z.jwt), '42501', 'objava_zabrana', 'pod zabranom');
  const zivaT = await tema(U);
  odbija(await komentirajR(Z.jwt, 'rasprava', zivaT, 'x'), '42501', 'objava_zabrana', 'pod zabranom ni komentar');
  await zakrpaj('community_bans?user_id=eq.' + Z.id, { until: new Date(Date.now() - 60000).toISOString() });
  tvrdi(uspjeh(await objaviR(Z.jwt)), 'istekla zabrana više ne brani');

  odbija(await objaviR(U.jwt, { p_subject: 'zz-nema-' + hex(4) }), '22023', 'objava_predmet', 'nepoznat predmet');
  odbija(await objaviR(U.jwt, { p_subject: null }), '22023', 'objava_predmet', 'predmet null');
  odbija(await objaviR(U.jwt, { p_vrsta: 'oglas' }), '22023', 'rasprava_vrsta', 'kriva vrsta');
  odbija(await objaviR(U.jwt, { p_vrsta: null }), '22023', 'rasprava_vrsta', 'vrsta null');
  odbija(await objaviR(U.jwt, { p_naslov: 'abcd' }), '22023', 'rasprava_naslov', 'naslov 4 znaka');
  odbija(await objaviR(U.jwt, { p_naslov: '   abcd   ' }), '22023', 'rasprava_naslov', 'naslov 4 znaka uz razmake');
  odbija(await objaviR(U.jwt, { p_naslov: 'č'.repeat(151) }), '22023', 'rasprava_naslov', 'naslov 151 znak');
  odbija(await objaviR(U.jwt, { p_naslov: 'prvi red\ndrugi red' }), '22023', 'rasprava_naslov', 'naslov s novim retkom');
  odbija(await objaviR(U.jwt, { p_naslov: 'prvi red\r\ndrugi red' }), '22023', 'rasprava_naslov', 'naslov s CRLF');
  odbija(await objaviR(U.jwt, { p_tekst: 'x'.repeat(2001) }), '22023', 'rasprava_tekst', 'tekst 2001');
  odbija(await objaviR(U.jwt, { p_tekst: 'zvono\u0007' }), '22023', 'rasprava_tekst', 'kontrolni znak u tekstu');
  odbija(await objaviR(U.jwt, { p_naslov: 'naslov\u001b[31m' }), '22023', 'rasprava_naslov', 'kontrolni znak u naslovu');
  odbija(await objaviR(U.jwt, { p_tekst: 'del\u007f' }), '22023', 'rasprava_tekst', 'DEL u tekstu');
  odbija(await objaviR(U.jwt, { p_vrsta: 'rok' }), '22023', 'rasprava_rok', 'rok bez datuma');
  odbija(await objaviR(U.jwt, { p_vrsta: 'pitanje', p_rok: '2027-01-01' }), '22023', 'rasprava_rok', 'pitanje s datumom');
  odbija(await objaviR(U.jwt, { p_vrsta: 'savjet', p_rok: '2027-01-01' }), '22023', 'rasprava_rok', 'savjet s datumom');
  const dan = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
  odbija(await objaviR(U.jwt, { p_vrsta: 'rok', p_rok: dan(-2) }), '22023', 'rasprava_rok', 'rok prekjučer');
  odbija(await objaviR(U.jwt, { p_vrsta: 'rok', p_rok: dan(731) }), '22023', 'rasprava_rok', 'rok za 731 dan');
  odbija(await objaviR(U.jwt, { p_vrsta: 'rok', p_rok: 'infinity' }), '22023', 'rasprava_rok', 'rok infinity');
  for (const [sto, d] of [['jučer', dan(-1)], ['za 730 dana', dan(730)]]) {
    const K = await novi('rok');
    const r = await objaviR(K.jwt, { p_vrsta: 'rok', p_rok: d });
    const c = uspjeh(r) ? await citaj(so.ANON, r.json.id) : r;
    tvrdi(uspjeh(r) && c.json.rok === d && c.json.vrsta === 'rok', 'granica: rok ' + sto + ' prolazi i vraća se', opis(c));
  }

  const G = await novi('gr');
  const g1 = await objaviR(G.jwt, { p_naslov: 'č'.repeat(150), p_tekst: 'y'.repeat(2000) });
  const g2 = await objaviR(G.jwt, { p_naslov: 'abcde' });
  tvrdi(uspjeh(g1) && uspjeh(g2), 'granice: naslov 5 i 150 (višebajtnih), tekst 2000 prolaze', opis(g1) + ' | ' + opis(g2));
  const O = await novi('obr');
  const t = await tema(O, { p_naslov: '  \t<b>a < b</b> "x"  \n', p_tekst: ' \n\t<script>alert(1)</script> &amp;\r\n\n\n\n\nkraj  \n\n' });
  const c = await citaj(so.ANON, t);
  tvrdi(uspjeh(c) && c.json.naslov === '<b>a < b</b> "x"', 'naslov: obrezan, < > " ostaju doslovno', opis(c));
  tvrdi(uspjeh(c) && c.json.tekst === '<script>alert(1)</script> &amp;\n\nkraj', 'tekst: obrezan, CR maknut, <script> doslovan, niz praznih redaka stisnut na jedan', c.json && JSON.stringify(c.json.tekst));
  const O2 = await novi('obr2');
  const t2 = await tema(O2, { p_tekst: 'a\n\n\nb' });
  const c2 = await citaj(so.ANON, t2);
  tvrdi(uspjeh(c2) && c2.json.tekst === 'a\n\nb', 'dva prazna retka (tri \\n) postaju jedan prazan redak (kako kod radi)', c2.json && JSON.stringify(c2.json.tekst));
  opazi('r. 115/122: komentar kaže „stisni više od DVA prazna retka", kod stiskava već DVA prazna retka (\\n{3,}) na jedan');

  // tabulator i tvrdi razmak → razmak; nevidljivi i usmjeravajući znakovi → odbijeno
  const N = await novi('nev');
  const ocisti = () => svc('/rest/v1/community_threads?author_id=eq.' + N.id, { method: 'DELETE' });
  const prolazi = async (extra) => {
    await ocisti();
    const r = await objaviR(N.jwt, extra);
    if (!uspjeh(r)) return { r, c: null };
    return { r, c: (await citaj(so.ANON, r.json.id)).json };
  };
  const tab = await prolazi({ p_naslov: '\tprvi\tdrugi\u00a0treći\u00a0', p_tekst: 'for x:\n\tprint(x)' });
  tvrdi(!!tab.c && tab.c.naslov === 'prvi drugi treći' && tab.c.tekst === 'for x:\n print(x)', 'tabulator i U+00A0 postaju razmak (tab usred teksta prolazi)', tab.c ? JSON.stringify([tab.c.naslov, tab.c.tekst]) : opis(tab.r));
  odbija(await objaviR(N.jwt, { p_naslov: '\u00a0'.repeat(5) }), '22023', 'rasprava_naslov: duljina', 'naslov 5 × U+00A0 (poslije čišćenja prazan)');
  odbija(await objaviR(N.jwt, { p_naslov: '\t'.repeat(5) }), '22023', 'rasprava_naslov: duljina', 'naslov 5 × tab');
  odbija(await objaviR(N.jwt, { p_naslov: '\u200b'.repeat(5) }), '22023', 'rasprava_naslov: nedopušteni znakovi', 'naslov 5 × U+200B');
  const metaT = await (async () => { await ocisti(); return tema(N); })();
  for (const z of [0x200B, 0x200C, 0x200E, 0x200F, 0x2028, 0x2029, 0x202A, 0x202E, 0x2060, 0x2064, 0xFEFF]) {
    const ime = 'U+' + z.toString(16).toUpperCase().padStart(4, '0'), x = 'slovo' + String.fromCharCode(z) + 'slovo';
    const rr = [await objaviR(N.jwt, { p_naslov: x }), await objaviR(N.jwt, { p_tekst: x }), await komentirajR(N.jwt, 'rasprava', metaT, x)];
    tvrdi(rr.every((r) => greska(r, '22023', 'rasprava_naslov: nedopušteni') || greska(r, '22023', 'rasprava_tekst: nedopušteni') || greska(r, '22023', 'komentar_tekst: nedopušteni')),
      ime + ' odbijen u naslovu, tekstu i komentaru', rr.map(opis).join(' | '));
  }
  const HR = 'čćžšđ ČĆŽŠĐ: a < b > c & "d" 🎓👍❤️ 🇭🇷';
  const hr = await prolazi({ p_naslov: HR, p_tekst: HR });
  tvrdi(!!hr.c && hr.c.naslov === HR && hr.c.tekst === HR, 'kontrola: hrvatska slova, emoji i „a < b" prolaze netaknuti', hr.c ? JSON.stringify(hr.c.naslov) : opis(hr.r));
  const susjedi = 'a\u200ab\u2010c\u2027d\u202fe\u205ff';
  const su = await prolazi({ p_tekst: susjedi });
  tvrdi(!!su.c && su.c.tekst === susjedi, 'kontrola: susjedni znakovi izvan zabranjenih raspona prolaze (U+200A, 2010, 2027, 202F, 205F)', su.c ? JSON.stringify(su.c.tekst) : opis(su.r));
  // složeni emoji (U+200D, U+FE0F) prolaze bajt-isto, ali se ne broje u najmanju duljinu
  await ocisti();
  const te = await tema(N);
  for (const [ime, e] of [['🤷‍♀️', '🤷\u200d♀\ufe0f'], ['👩‍🎓 hvala', '👩\u200d🎓 hvala'], ['👨‍👩‍👧', '👨\u200d👩\u200d👧'], ['🏳️‍🌈', '🏳\ufe0f\u200d🌈']]) {
    const r = await komentirajR(N.jwt, 'rasprava', te, e);
    const c = uspjeh(r) ? await citaj(so.ANON, te) : null;
    const v = c && poId(c, r.json.id);
    tvrdi(!!v && Buffer.from(v.tekst).equals(Buffer.from(e)), 'komentar sa složenim emojijem prolazi i vraća se bajt-isti: ' + ime, v ? JSON.stringify(v.tekst) : opis(r));
  }
  odbija(await objaviR(N.jwt, { p_naslov: '\u200d'.repeat(5) }), '22023', 'rasprava_naslov: duljina', 'naslov 5 × U+200D');
  odbija(await objaviR(N.jwt, { p_naslov: '\ufe0f'.repeat(5) }), '22023', 'rasprava_naslov: duljina', 'naslov 5 × U+FE0F');
  odbija(await objaviR(N.jwt, { p_naslov: 'abcd\u200d\ufe0f' }), '22023', 'rasprava_naslov: duljina', 'naslov od 4 vidljiva znaka uz U+200D i U+FE0F');
  odbija(await komentirajR(N.jwt, 'rasprava', te, '\u200d\ufe0f'), '22023', 'komentar_tekst: duljina', 'komentar samo od spojnica');
  // NAJMANJA duljina broji samo VIDLJIVE znakove; dio nevidljivih je i izravno zabranjen
  const BEZ_VIDLJIVOG = [
    ['5 × U+2003 (široki razmak)', '\u2003'.repeat(5), 'duljina'], ['5 × U+3000', '\u3000'.repeat(5), 'duljina'],
    ['5 × U+3164 (Hangul filler)', '\u3164'.repeat(5), 'duljina'], ['5 × U+2800 (prazni Braille)', '\u2800'.repeat(5), 'duljina'],
    ['5 × U+115F', '\u115f'.repeat(5), 'duljina'], ['5 × U+034F', '\u034f'.repeat(5), 'duljina'],
    ['5 × U+202F', '\u202f'.repeat(5), 'duljina'], ['5 × U+205F', '\u205f'.repeat(5), 'duljina'], ['5 × U+FFA0', '\uffa0'.repeat(5), 'duljina'],
    ['U+200D + 5 razmaka + U+200D', '\u200d     \u200d', 'duljina'],
    ['5 × U+00AD (meki spoj)', '\u00ad'.repeat(5), 'nedopušteni'], ['5 × U+2066 (izolat smjera)', '\u2066'.repeat(5), 'nedopušteni'],
    ['s U+2067/U+2069', 'abcde\u2067fghij\u2069', 'nedopušteni'], ['s U+206F', 'abcde\u206f', 'nedopušteni'], ['s U+0085 (C1)', 'abcde\u0085fghij', 'nedopušteni'],
    ['4 vidljiva znaka s razmacima („a b c d")', 'a b c d', 'duljina']
  ];
  for (const [sto, naslov, zasto] of BEZ_VIDLJIVOG) {
    await ocisti();
    const r = await objaviR(N.jwt, { p_naslov: naslov });
    tvrdi(greska(r, '22023', 'rasprava_naslov: ' + zasto), 'naslov bez 5 vidljivih znakova je odbijen: ' + sto + ' (' + zasto + ')', opis(r));
  }
  await ocisti();
  const te2 = await tema(N);
  for (const [sto, tekst] of [['U+200D + razmak + U+200D', '\u200d \u200d'], ['U+2003', '\u2003'], ['U+2800', '\u2800'], ['U+3164', '\u3164']]) {
    odbija(await komentirajR(N.jwt, 'rasprava', te2, tekst), '22023', 'komentar_tekst: duljina', 'komentar bez ijednog vidljivog znaka: ' + sto);
  }
  for (const [sto, naslov] of [['točno 5 vidljivih s razmacima', 'a b c d e']]) {
    const r = await prolazi({ p_naslov: naslov });
    tvrdi(!!r.c && r.c.naslov === naslov, 'kontrola: naslov prolazi netaknut: ' + sto, r.c ? JSON.stringify(r.c.naslov) : opis(r.r));
  }
  // naslov mora imati barem jedno slovo ili brojku — ne ovisi o popisu nevidljivih znakova
  for (const [sto, naslov] of [['5 × U+061C (oznaka smjera)', '\u061c'.repeat(5)], ['5 × U+FFF9', '\ufff9'.repeat(5)], ['5 × U+E0020 (tag-znak)', '\u{e0020}'.repeat(5)],
    ['5 × U+1D173 (nevidljivi glazbeni)', '\u{1d173}'.repeat(5)], ['5 × U+0090 (C1)', '\u0090'.repeat(5)], ['5 × U+0301 (kombinirajući znak)', '\u0301'.repeat(5)],
    ['„?????"', '?????'], ['5 × 😀', '😀'.repeat(5)]]) {
    await ocisti();
    const r = await objaviR(N.jwt, { p_naslov: naslov });
    tvrdi(greska(r, '22023', 'rasprava_naslov: naslov mora imati'), 'naslov bez slova i brojke je odbijen: ' + sto, opis(r));
  }
  // „Čšžćđ" (samo naša slova) pada ako se postavka jezika baze promijeni: [[:alnum:]] ovisi o njoj
  for (const naslov of ['Što je BDP?', 'Čšžćđ', '\u0416中7 ispit', '5 + 5 = ?']) {
    const r = await prolazi({ p_naslov: naslov });
    tvrdi(!!r.c && r.c.naslov === naslov, 'naslov sa slovom ili brojkom prolazi netaknut: „' + naslov + '"', r.c ? JSON.stringify(r.c.naslov) : opis(r.r));
  }
  await ocisti();
  const te3 = await tema(N);
  const em = await komentirajR(N.jwt, 'rasprava', te3, '👍');
  const ce = uspjeh(em) ? poId(await citaj(so.ANON, te3), em.json.id) : null;
  tvrdi(!!ce && ce.tekst === '👍', 'komentar od samog emojija „👍" prolazi (pravilo o slovu vrijedi samo za naslov)', opis(em));
  await ocisti();
  const jedno = await objaviR(N.jwt, { p_naslov: 'a' + '\u061c'.repeat(4) });
  opazi('naslov „a" + 4 × U+061C (jedno vidljivo slovo) → ' + (uspjeh(jedno) ? 'PRIMLJEN' : 'odbijen ' + jedno.json.message));
  await ocisti();
}

async function brane(admin) {
  nova('5 brane učestalosti');
  const R = await novi('b1');
  const ids = [];
  for (let i = 0; i < 3; i++) ids.push(await tema(R));
  odbija(await objaviR(R.jwt), '53400', 'rasprava_limit', 'novi račun, 4. rasprava u 24 h');
  await rpc(R.jwt, 'povuci_raspravu', { p_id: ids[0] });
  odbija(await objaviR(R.jwt), '53400', 'rasprava_limit', 'povlačenje ne vraća mjesto');
  await zakrpaj('community_threads?id=eq.' + ids[1], { created_at: new Date(Date.now() - 25 * 3600000).toISOString() });
  tvrdi(uspjeh(await objaviR(R.jwt)), 'kontrola: čim jedna izađe iz 24 h, objava prolazi');

  const K = await novi('b2');
  const t = ids[2];
  const kk = [];
  for (let i = 0; i < 10; i++) kk.push(await kom(K, 'rasprava', t, 'komentar ' + i));
  odbija(await komentirajR(K.jwt, 'rasprava', t, '11.'), '53400', 'komentar_limit', 'novi račun, 11. komentar u 24 h');
  const o = await objava(R);
  odbija(await komentirajR(K.jwt, 'objava', o, '11.'), '53400', 'komentar_limit', 'granica vrijedi i za komentar uz objavu');
  await rpc(K.jwt, 'povuci_komentar', { p_id: kk[0] });
  odbija(await komentirajR(K.jwt, 'rasprava', t, '11.'), '53400', 'komentar_limit', 'povučen komentar se i dalje broji');

  const P = await novi('b3'), Q = await novi('b4');
  const pr = await Promise.all(Array.from({ length: 8 }, () => objaviR(P.jwt)));
  const nr = (await redci('/rest/v1/community_threads?author_id=eq.' + P.id + '&select=id')).length;
  tvrdi(pr.filter(uspjeh).length === 3 && nr === 3, '8 usporednih rasprava novog računa → točno 3', pr.map((r) => r.status).join(',') + ' redova ' + nr);
  const pk = await Promise.all(Array.from({ length: 16 }, () => komentirajR(Q.jwt, 'rasprava', t, 'utrka')));
  const nk = (await redci('/rest/v1/community_comments?author_id=eq.' + Q.id + '&select=id')).length;
  tvrdi(pk.filter(uspjeh).length === 10 && nk === 10, '16 usporednih komentara novog računa → točno 10', pk.map((r) => r.status).join(',') + ' redova ' + nk);

  // stari račun: jedini dostupan je zajednički admin
  const stari = await stariRacun(admin);
  if (!stari.ok) { preskoci('granice starog računa (10 rasprava, 40 komentara)', stari.razlog); return; }
  const od = new Date(Date.now() - 24 * 3600000).toISOString();
  const vec = async (tablica) => (await redci('/rest/v1/' + tablica + '?author_id=eq.' + stari.id + '&created_at=gt.' + od + '&select=id')).length;
  const imaR = await vec('community_threads'), imaK = await vec('community_comments');
  if (imaR >= 10 || imaK >= 40) { preskoci('granice starog računa', 'admin račun već ima ' + imaR + ' rasprava i ' + imaK + ' komentara u 24 h'); return; }
  try {
    const rr = [];
    for (let i = imaR; i < 10; i++) rr.push(await objaviR(admin));
    tvrdi(rr.every(uspjeh), 'stari račun (≥ 7 dana): do 10 rasprava u 24 h prolazi (' + rr.length + ' novih, ' + imaR + ' otprije)', rr.map((r) => r.status).join(','));
    odbija(await objaviR(admin), '53400', 'rasprava_limit', 'stari račun, 11. rasprava');
    const cilj = rr[0].json.id;
    const kr = [];
    for (let i = imaK; i < 40; i++) kr.push(await komentirajR(admin, 'rasprava', cilj, 'stari ' + i));
    tvrdi(kr.every(uspjeh), 'stari račun: do 40 komentara u 24 h prolazi (' + kr.length + ' novih, ' + imaK + ' otprije)', kr.map((r) => r.status).join(','));
    odbija(await komentirajR(admin, 'rasprava', cilj, '41.'), '53400', 'komentar_limit', 'stari račun, 41. komentar');
  } finally {
    await svc('/rest/v1/community_threads?author_id=eq.' + stari.id + '&subject_id=eq.' + PREDMET, { method: 'DELETE' });
  }
}
async function stariRacun(admin) {
  if (!admin) return { ok: false, razlog: 'nema admin računa (auth.users.created_at se ne da postaviti REST-om)' };
  const id = JSON.parse(Buffer.from(admin.split('.')[1], 'base64url').toString()).sub;
  const u = await svc('/auth/v1/admin/users/' + id);
  if (!u.json || !u.json.created_at || Date.now() - Date.parse(u.json.created_at) <= 7 * 86400000) return { ok: false, razlog: 'admin račun nije stariji od 7 dana' };
  const h = await jedan('profile_identity?user_id=eq.' + id + '&select=handle');
  if (!h || !h.handle) return { ok: false, razlog: 'admin račun nema nadimak (test ga ne mijenja)' };
  return { ok: true, id };
}

async function komentari() {
  nova('6 komentiraj');
  const A = await novi('k1'), B = await novi('k2');
  const t = await tema(A), t2 = await tema(A);
  const o = await objava(A), o2 = await objava(A);
  const nema = crypto.randomUUID();

  const c1 = await komentirajR(B.jwt, 'rasprava', t, 'na raspravu');
  const p1 = await komentirajR(B.jwt, 'objava', o, 'na objavu');
  tvrdi(uspjeh(c1) && uspjeh(p1), 'komentar na živu raspravu i na živu objavu prolazi', opis(c1) + ' | ' + opis(p1));
  const C1 = c1.json.id, P1 = p1.json.id;
  const d1 = await komentirajR(A.jwt, 'rasprava', t, 'druga razina', C1);
  const d2 = await komentirajR(A.jwt, 'objava', o, 'druga razina uz objavu', P1);
  tvrdi(uspjeh(d1) && uspjeh(d2), 'odgovor na komentar (2. razina) prolazi', opis(d1) + ' | ' + opis(d2));
  odbija(await komentirajR(B.jwt, 'rasprava', t, 'treća', d1.json.id), '22023', 'komentar_razina', '3. razina u raspravi');
  odbija(await komentirajR(B.jwt, 'objava', o, 'treća', d2.json.id), '22023', 'komentar_razina', '3. razina uz objavu');
  const citano = await citaj(so.ANON, t);
  tvrdi(poId(citano, d1.json.id).roditelj === C1 && poId(citano, C1).roditelj === null, 'nit nosi ispravnog roditelja', opis(citano));

  odbija(await komentirajR(B.jwt, 'rasprava', nema, 'x'), 'P0002', 'rasprava_nema', 'nepostojeća rasprava');
  odbija(await komentirajR(B.jwt, 'objava', nema, 'x'), 'P0002', 'objava_nema', 'nepostojeća objava');
  odbija(await komentirajR(B.jwt, 'rasprava', o, 'x'), 'P0002', 'rasprava_nema', "id objave uz cilj 'rasprava'");
  odbija(await komentirajR(B.jwt, 'predmet', t, 'x'), '22023', 'komentar_cilj', 'kriv cilj');
  odbija(await komentirajR(B.jwt, 'rasprava', t2, 'x', C1), 'P0002', 'komentar_roditelj', 'roditelj iz DRUGE rasprave');
  odbija(await komentirajR(B.jwt, 'objava', o2, 'x', P1), 'P0002', 'komentar_roditelj', 'roditelj iz DRUGE objave');
  odbija(await komentirajR(B.jwt, 'objava', o, 'x', C1), 'P0002', 'komentar_roditelj', 'roditelj iz rasprave uz objavu');
  odbija(await komentirajR(B.jwt, 'rasprava', t, 'x', P1), 'P0002', 'komentar_roditelj', 'roditelj uz objavu u raspravi');
  odbija(await komentirajR(B.jwt, 'rasprava', t, 'x', nema), 'P0002', 'komentar_roditelj', 'nepostojeći roditelj');
  odbija(await komentirajR(B.jwt, 'rasprava', t, ''), '22023', 'komentar_tekst', 'prazan komentar');
  odbija(await komentirajR(B.jwt, 'rasprava', t, ' \n\t '), '22023', 'komentar_tekst', 'samo praznine');
  odbija(await komentirajR(B.jwt, 'rasprava', t, 'x'.repeat(1501)), '22023', 'komentar_tekst', 'komentar 1501');
  odbija(await komentirajR(B.jwt, 'rasprava', t, 'a\u0001'), '22023', 'komentar_tekst', 'kontrolni znak');
  const g = await komentirajR(B.jwt, 'rasprava', t, 'č'.repeat(1500));
  const h = await komentirajR(B.jwt, 'rasprava', t, '<img src=x onerror=1>');
  const cg = await citaj(so.ANON, t);
  tvrdi(uspjeh(g) && uspjeh(h) && poId(cg, h.json.id).tekst === '<img src=x onerror=1>', '1500 znakova prolazi; HTML ostaje doslovan tekst', opis(g) + ' | ' + opis(h));

  await rpc(B.jwt, 'povuci_komentar', { p_id: C1 });
  odbija(await komentirajR(A.jwt, 'rasprava', t, 'x', C1), 'P0002', 'komentar_roditelj', 'povučen roditelj');
  await zakrpaj('community_comments?id=eq.' + P1, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  odbija(await komentirajR(A.jwt, 'objava', o, 'x', P1), 'P0002', 'komentar_roditelj', 'uklonjen roditelj');
  await rpc(A.jwt, 'povuci_raspravu', { p_id: t2 });
  odbija(await komentirajR(B.jwt, 'rasprava', t2, 'x'), 'P0002', 'rasprava_nema', 'povučena rasprava');
  const t3 = await tema(A);
  await zakrpaj('community_threads?id=eq.' + t3, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  odbija(await komentirajR(B.jwt, 'rasprava', t3, 'x'), 'P0002', 'rasprava_nema', 'uklonjena rasprava');
  for (const s of ['povucena', 'uklonjena']) {
    const ox = await objava(A);
    await zakrpaj('community_posts?id=eq.' + ox, { stanje: s });
    odbija(await komentirajR(B.jwt, 'objava', ox, 'x'), 'P0002', 'objava_nema', 'objava u stanju ' + s);
    odbija(await rpc(so.ANON, 'komentari_citaj', { p_objava: ox }), 'P0002', 'objava_nema', 'komentari_citaj, objava ' + s);
  }

  // zaglavlje r. 32: nova verzija objave zadržava id, pa i komentare (pravi put objave)
  const V = await novi('ver');
  const n = await rpc(V.jwt, 'create_node', { p_parent: null, p_kind: 'study', p_name: 'zz materijal' });
  const upisi = async (tekst) => {
    const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + n.json + '&select=version', { headers: zaglavlja(V.jwt) });
    const r = await rpc(V.jwt, 'publish_node', { p_node_id: n.json, p_base_version: v.json[0].version,
      p_payload: { schemaVersion: 2, prva: { name: 'P', flashcards: [{ id: 'k1', question: tekst, answer: 'a' }] } } });
    if (!uspjeh(r)) throw new Error('publish_node ' + opis(r));
  };
  await upisi('v1');
  const ob = await rpc(V.jwt, 'objavi_materijal', { p_node: n.json, p_subject: PREDMET });
  if (!uspjeh(ob)) throw new Error('priprema: objavi_materijal ' + opis(ob));
  const kv = await kom(B, 'objava', ob.json.id, 'ostaje poslije nove verzije');
  await upisi('v2');
  await zakrpaj('community_posts?id=eq.' + ob.json.id, { updated_at: new Date(Date.now() - 300000).toISOString() });
  const ob2 = await rpc(V.jwt, 'objavi_materijal', { p_node: n.json, p_subject: PREDMET });
  const kc = await rpc(so.ANON, 'komentari_citaj', { p_objava: ob.json.id });
  tvrdi(uspjeh(ob2) && ob2.json.verzija === 2 && ob2.json.id === ob.json.id && !!poId(kc, kv), 'nova verzija objave zadržava komentare', opis(ob2) + ' | ' + opis(kc));
}

async function nit(admin) {
  nova('7 nit');
  const A = await novi('n1'), B = await novi('n2'), C = await novi('n3');
  const t = await tema(A), o = await objava(A);
  for (const [cilj, id, ime] of [['rasprava', t, 'rasprava_citaj'], ['objava', o, 'komentari_citaj']]) {
    const read = (tok) => (cilj === 'objava' ? rpc(tok, ime, { p_objava: id }) : citaj(tok, id));
    const x1 = await kom(B, cilj, id, 'prvi ' + cilj);
    const x2 = await kom(C, cilj, id, 'drugi ' + cilj);
    const y1 = await kom(A, cilj, id, 'odgovor na prvi ' + cilj, x1);
    let r = await read(so.ANON);
    const vremena = r.json.komentari.map((c) => Date.parse(c.objavljeno));
    tvrdi(JSON.stringify(idovi(r)) === JSON.stringify([x1, x2, y1]) && vremena.every((v, i) => !i || v >= vremena[i - 1]),
      ime + ': ravan popis po vremenu nastanka (grupira klijent po „roditelj")', opis(r));

    await rpc(C.jwt, 'povuci_komentar', { p_id: x2 });
    await rpc(B.jwt, 'povuci_komentar', { p_id: x1 });
    for (const [tko, tok] of [['gost', so.ANON], ['autor povučenog', C.jwt]]) {
      r = await read(tok);
      tvrdi(uspjeh(r) && !poId(r, x2), ime + ' ' + tko + ': povučen BEZ živih odgovora se ne vraća', opis(r));
    }
    for (const [tko, tok, moja] of [['gost', so.ANON, false], ['autor', B.jwt, true]]) {
      r = await read(tok);
      const m = poId(r, x1);
      tvrdi(!!m && m.stanje === 'povucena' && m.tekst === null && m.autor === null && m.razlog === null && m.moja === moja && !!poId(r, y1),
        ime + ' ' + tko + ': povučen SA živim odgovorom = prazno mjesto bez teksta i autora', JSON.stringify(m));
    }

    const x3 = await kom(B, cilj, id, 'UKLONJEN-SAM-' + cilj);
    const x4 = await kom(B, cilj, id, 'UKLONJEN-S-DJECOM-' + cilj);
    const y4 = await kom(C, cilj, id, 'živ odgovor', x4);
    await zakrpaj('community_comments?id=in.(' + x3 + ',' + x4 + ')', { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
    r = await read(B.jwt);
    const a3 = poId(r, x3), a4 = poId(r, x4);
    tvrdi(!!a3 && a3.stanje === 'uklonjena' && a3.razlog === 'probno obrazloženje' && a3.tekst === null && a3.autor === null && a3.moja === true,
      ime + ': autoru se uklonjen vraća s razlogom, bez teksta', JSON.stringify(a3));
    tvrdi(!!a4 && a4.razlog === 'probno obrazloženje' && a4.tekst === null && !!poId(r, y4), ime + ': autor vidi razlog i kad ima odgovore', JSON.stringify(a4));
    for (const [tko, tok] of [['gost', so.ANON], ['drugi korisnik', C.jwt]]) {
      r = await read(tok);
      const m = poId(r, x4);
      tvrdi(!poId(r, x3), ime + ' ' + tko + ': uklonjen bez odgovora se ne vraća', opis(r));
      tvrdi(!!m && m.stanje === 'uklonjena' && m.tekst === null && m.autor === null && m.razlog === null && !!poId(r, y4),
        ime + ' ' + tko + ': uklonjen s odgovorom = prazno mjesto bez razloga', JSON.stringify(m));
    }
    tvrdi(sirocad(await read(so.ANON)).length === 0, ime + ' gost: nijedan komentar nema roditelja koji nije vraćen');
  }

  // vlastiti uklonjen ODGOVOR pod povučenim roditeljem bez živih odgovora — dva gledatelja
  const D = await novi('n4'), E = await novi('n5');
  const t2 = await tema(D), o2 = await objava(D);
  for (const [cilj, id, ime] of [['rasprava', t2, 'rasprava_citaj'], ['objava', o2, 'komentari_citaj']]) {
    const read = (tok) => (cilj === 'objava' ? rpc(tok, ime, { p_objava: id }) : citaj(tok, id));
    const rod = await kom(B, cilj, id, 'roditelj ' + cilj);
    const dij = await kom(C, cilj, id, 'dijete ' + cilj, rod);
    await zakrpaj('community_comments?id=eq.' + dij, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
    await rpc(B.jwt, 'povuci_komentar', { p_id: rod });
    let r = await read(C.jwt);
    const m = poId(r, rod), d = poId(r, dij);
    tvrdi(!!d && d.roditelj === rod && d.razlog === 'probno obrazloženje' && !!m && m.stanje === 'povucena' && m.tekst === null && m.autor === null && m.razlog === null && m.moja === false,
      ime + ' autor uklonjenog odgovora: dobiva i roditelja kao prazno mjesto', JSON.stringify(r.json && r.json.komentari));
    tvrdi(sirocad(r).length === 0, ime + ' autor uklonjenog odgovora: nijedan redak bez roditelja', opis(r));
    for (const [tko, tok] of [['gost', so.ANON], ['autor roditelja', B.jwt], ['vlasnik cilja', D.jwt], ['treći', E.jwt]]) {
      r = await read(tok);
      tvrdi(uspjeh(r) && !poId(r, rod) && !poId(r, dij), ime + ' ' + tko + ': ne dobiva ni roditelja ni uklonjeni odgovor', JSON.stringify(r.json && r.json.komentari));
    }
    // uklonjen roditelj: autor odgovora dobiva prazno mjesto BEZ tuđeg razloga
    await zakrpaj('community_comments?id=eq.' + rod, { stanje: 'uklonjena', razlog: 'razlog za roditelja' });
    r = await read(C.jwt);
    tvrdi(!!poId(r, rod) && poId(r, rod).razlog === null && sirocad(r).length === 0, ime + ': uklonjen roditelj vraća se autoru odgovora bez tuđeg razloga', JSON.stringify(r.json && r.json.komentari));
  }

  // duga nit: najviše 500 ŽIVIH po cilju, vraća se cijela
  const vrijeme = (i) => new Date(Date.now() - 48 * 3600000 + i * 1000).toISOString();
  const puni = (cilj, id, n, stanje, od = 0, extra) => umetni('community_comments', Array.from({ length: n }, (_, i) => Object.assign(
    { [cilj]: id, author_id: B.id, tekst: stanje === 'povucena' ? '' : 'punjenje ' + i, stanje, created_at: vrijeme(od + i) }, extra && extra(i))));
  const zivih = async (cilj, id) => (await redci('/rest/v1/community_comments?' + cilj + '=eq.' + id + '&stanje=eq.ziva&select=id')).length;
  const t3 = await tema(E);
  const punjenje = await puni('thread_id', t3, 499, 'ziva');
  const F = await novi('n6');
  const z = await komentirajR(F.jwt, 'rasprava', t3, '500. komentar, pravi odgovor');
  tvrdi(uspjeh(z), '500. živi komentar na raspravu prolazi', opis(z));
  const zadnji = z.json && z.json.id;
  opazi('granica po cilju mjerena s 499 redova upisanih servisnim ključem (mimo brane učestalosti) + 1 kroz komentiraj');
  odbija(await komentirajR(F.jwt, 'rasprava', t3, '501.'), '53400', 'komentar_puno', '501. komentar na raspravu');
  odbija(await komentirajR(F.jwt, 'rasprava', t3, '501. kao odgovor', zadnji), '53400', 'komentar_puno', '501. kao odgovor na komentar');
  const p = await rpc(E.jwt, 'prihvati_odgovor', { p_rasprava: t3, p_komentar: zadnji });
  const c = await citaj(so.ANON, t3);
  tvrdi(uspjeh(c) && c.json.komentari.length === 500 && c.json.odgovora === 500, 'duga nit se vraća CIJELA (500 od 500)', c.json && c.json.komentari.length + ' / ' + c.json.odgovora);
  tvrdi(uspjeh(p) && c.json.prihvacen === zadnji && idovi(c)[499] === zadnji, 'prihvaćen odgovor koji je zadnji u dugoj niti JEST u odgovoru', 'prihvacen=' + (c.json && c.json.prihvacen));
  opazi('rasprava_citaj s 500 kratkih komentara: ' + Math.round(c.tekst.length / 1024) + ' KB u jednom odgovoru');
  await rpc(F.jwt, 'povuci_komentar', { p_id: zadnji });
  const n1 = await komentirajR(F.jwt, 'rasprava', t3, 'na oslobođeno mjesto');
  tvrdi(uspjeh(n1), 'puna rasprava: povlačenje jednog komentara oslobađa mjesto', opis(n1));
  odbija(await komentirajR(F.jwt, 'rasprava', t3, 'opet puno'), '53400', 'komentar_puno', 'poslije popunjavanja je opet puno');
  if (admin) {
    const u = await rpc(admin, 'admin_rijesi_tekst', { p_vrsta: 'komentar', p_id: punjenje[0].id, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' });
    tvrdi(uspjeh(u), 'priprema: administrator uklanja jedan komentar iz pune rasprave', opis(u));
  } else await zakrpaj('community_comments?id=eq.' + punjenje[0].id, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  const n2 = await komentirajR(F.jwt, 'rasprava', t3, 'poslije uklanjanja');
  tvrdi(uspjeh(n2), 'puna rasprava: uklanjanje jednog komentara oslobađa mjesto', opis(n2));
  odbija(await komentirajR(F.jwt, 'rasprava', t3, 'opet puno'), '53400', 'komentar_puno', 'i poslije toga je opet puno');

  // objava: povučeni i uklonjeni se ne broje; utrka za zadnje mjesto
  const oP = await objava(E);
  await puni('post_id', oP, 100, 'povucena');
  await puni('post_id', oP, 100, 'uklonjena', 100);
  const zp = await puni('post_id', oP, 499, 'ziva', 200);
  const G = await Promise.all(Array.from({ length: 6 }, (_, i) => novi('n7' + i)));
  const utrka = await Promise.all(G.map((k) => komentirajR(k.jwt, 'objava', oP, 'utrka za zadnje mjesto')));
  const nz = await zivih('post_id', oP);
  tvrdi(utrka.filter(uspjeh).length === 1 && utrka.filter((x) => greska(x, '53400', 'komentar_puno')).length === 5 && nz === 500,
    'objava s 200 mrtvih redova: 6 računa na 499 živih → točno jedan prolazi (500 živih)', utrka.map((x) => x.status).join(',') + ' živih ' + nz);
  odbija(await komentirajR(G[0].jwt, 'objava', oP, '501.'), '53400', 'komentar_puno', '501. komentar na objavu');
  await zakrpaj('community_comments?id=eq.' + zp[0].id, { stanje: 'povucena', tekst: '' });
  tvrdi(uspjeh(await komentirajR(G[0].jwt, 'objava', oP, 'ima mjesta')), 'puna objava: mjesto se oslobađa i ondje');
  const drugi = await komentirajR(G[0].jwt, 'rasprava', t2, 'drugi cilj');
  tvrdi(uspjeh(drugi), 'kontrola: puna objava ne brani komentar drugdje', opis(drugi));

  // najgori slučaj koji komentar u SQL-u imenuje: 500 živih odgovora pod 500 različitih povučenih roditelja
  const H5 = await novi('n8');
  const t5 = await tema(H5);
  const rodit = await puni('thread_id', t5, 500, 'povucena');
  await puni('thread_id', t5, 500, 'ziva', 500, (i) => ({ parent_id: rodit[i].id }));
  let w = await citaj(so.ANON, t5);
  tvrdi(uspjeh(w) && idovi(w).length === 1000 && sirocad(w).length === 0, '500 živih pod 500 povučenih roditelja → 1000 redova, cijela, bez siročadi', w.json && idovi(w).length);
  // …i jedan gledateljev uklonjen komentar preko toga
  const [moj] = await puni('thread_id', t5, 1, 'uklonjena', 2000, () => ({ author_id: H5.id, razlog: 'probno obrazloženje' }));
  w = await citaj(H5.jwt, t5);
  opazi('isti slučaj + 1 gledateljev uklonjeni komentar (1001 redak): vraćeno ' + idovi(w).length + ', vlastiti uklonjeni ' + (poId(w, moj.id) ? 'JE' : 'NIJE') + ' u odgovoru (limit 1000 u _mreza_nit reže)');

  // nadimak maknut moderacijom (admin_clear_handle postavlja handle = null)
  const H = await novi('hn');
  const th = await tema(H);
  await zakrpaj('profile_identity?user_id=eq.' + H.id, { handle: null });
  const ch = await citaj(so.ANON, th);
  opazi('autor kojem je nadimak maknut: živa rasprava vraća autor=' + JSON.stringify(ch.json && ch.json.autor) + ' (klijent mora podnijeti null)');
}

async function prihvat() {
  nova('8 prihvati_odgovor');
  const A = await novi('p1'), B = await novi('p2');
  const q = await tema(A), s = await tema(A, { p_vrsta: 'savjet' }), q2 = await tema(B);
  const c1 = await kom(B, 'rasprava', q, 'odgovor'), c2 = await kom(A, 'rasprava', q, 'pod', c1), c3 = await kom(B, 'rasprava', q, 'drugi odgovor');
  const cs = await kom(B, 'rasprava', s, 'na savjet'), c9 = await kom(A, 'rasprava', q2, 'druga rasprava');
  const o = await objava(A), co = await kom(B, 'objava', o, 'uz objavu');
  const prihvati = (k, r, c) => rpc(k.jwt, 'prihvati_odgovor', { p_rasprava: r, p_komentar: c });

  odbija(await prihvati(B, q, c1), 'P0002', 'rasprava_nema', 'tuđi prihvat (nije autor pitanja)');
  odbija(await prihvati(B, q, null), 'P0002', 'rasprava_nema', 'tuđe poništavanje');
  odbija(await prihvati(A, s, cs), '22023', 'odgovor_vrsta', 'na savjetu');
  odbija(await prihvati(A, q, c2), 'P0002', 'komentar_nema', 'komentar druge razine');
  odbija(await prihvati(A, q, c9), 'P0002', 'komentar_nema', 'komentar druge rasprave');
  odbija(await prihvati(A, q, co), 'P0002', 'komentar_nema', 'komentar uz objavu');
  odbija(await prihvati(A, q, crypto.randomUUID()), 'P0002', 'komentar_nema', 'nepostojeći komentar');
  let r = await citaj(so.ANON, q);
  tvrdi(r.json.prihvacen === null && r.json.rijeseno === false, 'poslije odbijenih pokušaja ništa nije prihvaćeno', opis(r));
  const ok = await prihvati(A, q, c1);
  r = await citaj(so.ANON, q);
  const l = await popis(so.ANON);
  tvrdi(uspjeh(ok) && r.json.prihvacen === c1 && r.json.rijeseno === true && l.json.rasprave.find((x) => x.id === q).rijeseno === true,
    'autor prihvati → prihvacen + rijeseno (i u popisu)', opis(ok) + ' | ' + opis(r));
  await prihvati(A, q, c3);
  r = await citaj(so.ANON, q);
  tvrdi(r.json.prihvacen === c3, 'drugi prihvat zamjenjuje prvi', opis(r));
  await prihvati(A, q, null);
  r = await citaj(so.ANON, q);
  tvrdi(r.json.prihvacen === null && r.json.rijeseno === false, 'null poništava', opis(r));
  await prihvati(A, q, c1);
  await rpc(B.jwt, 'povuci_komentar', { p_id: c1 });
  r = await citaj(so.ANON, q);
  tvrdi(r.json.prihvacen === null && r.json.rijeseno === false, 'povučen prihvaćen odgovor → rijeseno=false, prihvacen=null', opis(r));
  odbija(await prihvati(A, q, c1), 'P0002', 'komentar_nema', 'povučen komentar se ne da prihvatiti');
  await prihvati(A, q, c3);
  await zakrpaj('community_comments?id=eq.' + c3, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  r = await citaj(so.ANON, q);
  tvrdi(r.json.prihvacen === null && r.json.rijeseno === false, 'uklonjen prihvaćen odgovor → rijeseno=false, prihvacen=null', opis(r));
  await rpc(A.jwt, 'povuci_raspravu', { p_id: q });
  odbija(await prihvati(A, q, null), 'P0002', 'rasprava_nema', 'na povučenom pitanju');
}

async function popisGrupa() {
  nova('9 rasprava_popis');
  const A = await novi('l1'), B = await novi('l2');
  const baza = Date.now() - 72 * 3600000;
  const redovi = Array.from({ length: 25 }, (_, i) => ({ subject_id: PREDMET2, author_id: A.id, vrsta: i % 5 === 0 ? 'savjet' : 'pitanje',
    naslov: 'straničenje ' + i, tekst: 'č'.repeat(200), created_at: new Date(baza + i * 60000).toISOString() }));
  const ids = (await umetni('community_threads', redovi)).sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).map((x) => x.id);
  const P = (extra) => popis(so.ANON, Object.assign({ p_subject: PREDMET2 }, extra));
  const s1 = await P(), s2 = await P({ p_offset: 20 });
  const dobiveni = (s) => s.json.rasprave.map((x) => x.id);
  tvrdi(uspjeh(s1) && s1.json.ukupno === 25 && s1.json.od === 0 && s1.json.rasprave.length === 20, 'stranica 20, ukupno 25', opis(s1));
  tvrdi(uspjeh(s2) && s2.json.od === 20 && JSON.stringify(dobiveni(s1).concat(dobiveni(s2))) === JSON.stringify(ids), 'druga stranica 5; bez preklapanja, najnovije prvo', opis(s2));
  tvrdi(s1.json.rasprave.every((x) => x.pocetak === 'č'.repeat(160) && !('tekst' in x)), 'pocetak = prvih 160 znakova, bez cijelog teksta', JSON.stringify(s1.json.rasprave[0]).slice(0, 300));
  const sav = await P({ p_vrsta: 'savjet' });
  tvrdi(sav.json.ukupno === 5 && sav.json.rasprave.every((x) => x.vrsta === 'savjet'), 'filtar po vrsti', opis(sav));
  tvrdi((await P({ p_vrsta: 'rok' })).json.ukupno === 0, 'filtar vrste bez pogodaka → 0');
  odbija(await P({ p_vrsta: 'oglas' }), '22023', 'rasprava_vrsta', 'kriv filtar');
  odbija(await P({ p_subject: 'zz-nema-' + hex(4) }), '22023', 'objava_predmet', 'nepoznat predmet');
  const neg = await P({ p_offset: -5 }), nul = await P({ p_offset: null }), daleko = await P({ p_offset: 10000 });
  tvrdi(neg.json.od === 0 && nul.json.od === 0 && daleko.json.rasprave.length === 0 && daleko.json.ukupno === 25, 'p_offset: negativan i null → 0; 10000 → prazno', opis(neg) + ' | ' + opis(daleko));
  odbija(await P({ p_offset: 10001 }), '22023', 'neispravno', 'p_offset 10001');

  const [t1, t2, t3] = ids;
  const k1 = await kom(B, 'rasprava', t1, 'živ');
  await kom(B, 'rasprava', t1, 'odgovor', k1);
  const k3 = await kom(B, 'rasprava', t1, 'povučen');
  const k4 = await kom(B, 'rasprava', t1, 'uklonjen');
  const k5 = await kom(B, 'rasprava', t2, 'samo povučen');
  await rpc(B.jwt, 'povuci_komentar', { p_id: k3 });
  await rpc(B.jwt, 'povuci_komentar', { p_id: k5 });
  await zakrpaj('community_comments?id=eq.' + k4, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  const s3 = await P();
  const po = (id) => s3.json.rasprave.find((x) => x.id === id);
  tvrdi(po(t1).odgovora === 2 && po(t2).odgovora === 0 && po(t3).odgovora === 0, 'odgovora broji samo žive (obje razine)', JSON.stringify([po(t1), po(t2)].map((x) => x.odgovora)));
  const bez = await P({ p_bez_odgovora: true });
  tvrdi(bez.json.ukupno === 24 && !dobiveni(bez).includes(t1) && dobiveni(bez).includes(t2), 'p_bez_odgovora: rasprava samo s povučenim komentarom je bez odgovora', opis(bez));
  tvrdi((await P({ p_bez_odgovora: null })).json.ukupno === 25, 'p_bez_odgovora null = bez filtra');
  await rpc(A.jwt, 'povuci_raspravu', { p_id: t3 });
  await zakrpaj('community_threads?id=eq.' + t2, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  for (const [tko, tok] of [['gost', so.ANON], ['autor', A.jwt]]) {
    const s4 = await popis(tok, { p_subject: PREDMET2 });
    tvrdi(s4.json.ukupno === 23 && !dobiveni(s4).includes(t2) && !dobiveni(s4).includes(t3), tko + ': popis nema povučenu ni uklonjenu', opis(s4));
  }
}

async function povlacenje() {
  nova('10 povlačenje');
  const A = await novi('w1'), B = await novi('w2');
  const t = await tema(A, { p_naslov: 'Naslov koji povlačim', p_tekst: 'TAJNA-TEMA' });
  const k = await kom(B, 'rasprava', t, 'TAJNA-KOMENTARA');
  const d = await kom(A, 'rasprava', t, 'živ odgovor', k);
  odbija(await rpc(B.jwt, 'povuci_raspravu', { p_id: t }), 'P0002', 'rasprava_nema', 'tuđa rasprava');
  odbija(await rpc(A.jwt, 'povuci_komentar', { p_id: k }), 'P0002', 'komentar_nema', 'tuđi komentar (ni autor rasprave)');
  let r = await citaj(so.ANON, t);
  tvrdi(r.json.tekst === 'TAJNA-TEMA' && poId(r, k).tekst === 'TAJNA-KOMENTARA', 'tuđi pokušaji nisu ništa promijenili', opis(r));
  const pk = await rpc(B.jwt, 'povuci_komentar', { p_id: k });
  const red1 = await jedan('community_comments?id=eq.' + k + '&select=tekst,stanje');
  tvrdi(uspjeh(pk) && red1.tekst === '' && red1.stanje === 'povucena', 'povučen komentar: tekst u BAZI je prazan, red ostaje', JSON.stringify(red1));
  odbija(await rpc(B.jwt, 'povuci_komentar', { p_id: k }), 'P0002', 'komentar_nema', 'već povučen');
  await rpc(A.jwt, 'prihvati_odgovor', { p_rasprava: t, p_komentar: null });
  const pt = await rpc(A.jwt, 'povuci_raspravu', { p_id: t });
  const red2 = await jedan('community_threads?id=eq.' + t + '&select=tekst,stanje,naslov,prihvacen');
  tvrdi(uspjeh(pt) && red2.tekst === '' && red2.stanje === 'povucena' && red2.prihvacen === null, 'povučena rasprava: tekst u BAZI je prazan, red ostaje', JSON.stringify(red2));
  tvrdi((await jedan('community_comments?id=eq.' + d + '&select=id')) !== null, 'komentari ispod ostaju u bazi (roditelji ne nestaju)');
  odbija(await citaj(so.ANON, t), 'P0002', 'rasprava_nema', 'gost čita povučenu');
  odbija(await citaj(B.jwt, t), 'P0002', 'rasprava_nema', 'drugi čita povučenu');
  r = await citaj(A.jwt, t);
  tvrdi(uspjeh(r) && r.json.stanje === 'povucena' && !('tekst' in r.json) && !('komentari' in r.json), 'autor: stanje povucena, bez teksta i niti', opis(r));
  tvrdi(uspjeh(r) && r.json.naslov === '' && !r.tekst.includes('Naslov koji povlačim'), 'autor poslije povlačenja dobiva prazan naslov', opis(r));
  tvrdi(red2.naslov === '', 'povučena rasprava: NASLOV u bazi je prazan', JSON.stringify(red2));
  const gp = await popis(so.ANON);
  tvrdi(uspjeh(gp) && !gp.tekst.includes('Naslov koji povlačim'), 'povučen naslov nije ni u popisu', opis(gp));
  odbija(await rpc(A.jwt, 'povuci_raspravu', { p_id: t }), 'P0002', 'rasprava_nema', 'već povučena');
  // živa rasprava i dalje traži naslov 5–150 (ograničenje u bazi, mimo RPC-a)
  for (const [sto, naslov] of [['prazan', ''], ['od 4 znaka', 'abcd'], ['od 151 znaka', 'a'.repeat(151)]]) {
    const i = await svc('/rest/v1/community_threads', { method: 'POST', body: JSON.stringify({ subject_id: PREDMET, author_id: A.id, vrsta: 'pitanje', naslov }) });
    tvrdi(!uspjeh(i) && !!i.json && i.json.code === '23514', 'ograničenje: živa rasprava s naslovom ' + sto + ' ne ulazi u bazu (23514)', opis(i));
  }
  const ozivi = await svc('/rest/v1/community_threads?id=eq.' + t, { method: 'PATCH', body: JSON.stringify({ stanje: 'ziva' }) });
  tvrdi(!uspjeh(ozivi) && !!ozivi.json && ozivi.json.code === '23514', 'ograničenje: povučena (bez naslova) se ne da vratiti u živu', opis(ozivi));
}

async function prijave() {
  nova('11 prijava');
  const A = await novi('j1'), B = await novi('j2');
  const t = await tema(A), k = await kom(A, 'rasprava', t, 'komentar za prijavu');
  const prijavi = (tok, vrsta, id, razlog = 'spam', napomena) => rpc(tok, 'prijavi_tekst', Object.assign({ p_vrsta: vrsta, p_id: id, p_razlog: razlog }, napomena === undefined ? {} : { p_napomena: napomena }));
  odbija(await prijavi(A.jwt, 'rasprava', t), '22023', 'prijava_vlastita', 'vlastita rasprava');
  odbija(await prijavi(A.jwt, 'komentar', k), '22023', 'prijava_vlastita', 'vlastiti komentar');
  odbija(await prijavi(B.jwt, 'rasprava', t, 'autorska_prava'), '22023', 'prijava_razlog', 'razlog koji postoji samo za objave');
  odbija(await prijavi(B.jwt, 'rasprava', t, null), '22023', 'prijava_razlog', 'razlog null');
  odbija(await prijavi(B.jwt, 'objava', t), '22023', 'neispravno', 'kriva vrsta');
  odbija(await prijavi(B.jwt, 'rasprava', t, 'spam', 'n'.repeat(301)), '22023', 'prijava_napomena', 'napomena 301');
  odbija(await prijavi(B.jwt, 'rasprava', k), 'P0002', 'prijava_nema', 'id komentara uz vrstu rasprava');
  odbija(await prijavi(B.jwt, 'komentar', crypto.randomUUID()), 'P0002', 'prijava_nema', 'nepostojeći');
  const p1 = await prijavi(B.jwt, 'rasprava', t, 'netocno', '  Probna  ');
  const p2 = await prijavi(B.jwt, 'rasprava', t, 'spam');
  const p3 = await prijavi(B.jwt, 'komentar', k);
  tvrdi(p1.json.nova === true && p2.json.nova === false && p3.json.nova === true, 'prva nova:true, ista ponovno nova:false, komentar zasebno', [p1, p2, p3].map(opis).join(' | '));
  const rr = await redci('/rest/v1/community_text_reports?reporter_id=eq.' + B.id + '&target_id=eq.' + t + '&select=razlog,napomena,stanje');
  tvrdi(rr.length === 1 && rr[0].razlog === 'netocno' && rr[0].napomena === 'Probna' && rr[0].stanje === 'otvorena', 'u bazi jedan red, napomena obrezana', JSON.stringify(rr));
  const t2 = await tema(A);
  const par = await Promise.all(Array.from({ length: 6 }, () => prijavi(B.jwt, 'rasprava', t2)));
  tvrdi(par.every(uspjeh) && par.filter((x) => x.json.nova).length === 1, '6 usporednih istih prijava → jedna nova, bez greške', par.map(opis).join(' | '));
  await rpc(A.jwt, 'povuci_komentar', { p_id: k });
  odbija(await prijavi((await novi('j3')).jwt, 'komentar', k), 'P0002', 'prijava_nema', 'povučen komentar');
  const t3 = await tema(A), k3 = await kom(A, 'rasprava', t3, 'ispod povučene');
  await rpc(A.jwt, 'povuci_raspravu', { p_id: t3 });
  odbija(await prijavi(B.jwt, 'komentar', k3), 'P0002', 'prijava_nema', 'komentar pod povučenom raspravom');
  const V = await novi('j9');
  const tv = await tema(V), kv = await kom(A, 'rasprava', tv, 'pod uklonjenom');
  await zakrpaj('community_threads?id=eq.' + tv, { stanje: 'uklonjena', razlog: 'probno obrazloženje' });
  odbija(await prijavi(B.jwt, 'komentar', kv), 'P0002', 'prijava_nema', 'komentar pod uklonjenom raspravom');
  for (const st of ['povucena', 'uklonjena']) {
    const ox = await objava(V), kx = await kom(A, 'objava', ox, 'uz objavu');
    await zakrpaj('community_posts?id=eq.' + ox, { stanje: st });
    odbija(await prijavi(B.jwt, 'komentar', kx), 'P0002', 'prijava_nema', 'komentar pod objavom u stanju ' + st);
  }
  const oz = await objava(V), kz = await kom(A, 'objava', oz, 'uz živu objavu');
  const rod = await kom(A, 'objava', oz, 'roditelj'), dij = await kom(V, 'objava', oz, 'odgovor', rod);
  await rpc(A.jwt, 'povuci_komentar', { p_id: rod });
  const z1 = await prijavi(B.jwt, 'komentar', kz), z2 = await prijavi(B.jwt, 'komentar', dij);
  tvrdi(uspjeh(z1) && z1.json.nova === true && uspjeh(z2) && z2.json.nova === true, 'kontrola: komentar pod živom objavom (i živ odgovor pod povučenim roditeljem) se prijavljuje', opis(z1) + ' | ' + opis(z2));

  // zajednička granica 20
  const L = await novi('j4');
  await umetni('community_text_reports', Array.from({ length: 19 }, () => ({ vrsta: 'komentar', target_id: crypto.randomUUID(), reporter_id: L.id, razlog: 'spam' })));
  const a20 = await prijavi(L.jwt, 'rasprava', t);
  tvrdi(uspjeh(a20) && a20.json.nova === true, 'kontrola: 20. prijava prolazi', opis(a20));
  odbija(await prijavi(L.jwt, 'rasprava', t2), '53400', 'prijava_limit', '21. prijava teksta');
  const opet = await prijavi(L.jwt, 'rasprava', t);
  tvrdi(uspjeh(opet) && opet.json.nova === false, 'na granici ista prijava i dalje nova:false, bez greške', opis(opet));
  const o = await objava(A);
  odbija(await rpc(L.jwt, 'prijavi_objavu', { p_id: o, p_razlog: 'spam' }), '53400', 'prijava_limit', 'ZAJEDNIČKA granica: 20 prijava teksta pa prijava objave');
  const M = await novi('j5');
  const objave = await umetni('community_posts', Array.from({ length: 20 }, (_, i) => ({ subject_id: PREDMET, author_id: A.id, naslov: 'punjenje ' + i, payload: {}, stanje: 'povucena', created_at: '2026-01-01T00:00:00Z' })));
  await umetni('community_reports', objave.map((q) => ({ post_id: q.id, reporter_id: M.id, razlog: 'spam' })));
  odbija(await prijavi(M.jwt, 'rasprava', t), '53400', 'prijava_limit', 'ZAJEDNIČKA granica: 20 prijava objava pa prijava teksta');

  // mješavina: 7 prijava objava + 12 prijava teksta
  const punjenje = async (autor, n) => umetni('community_posts', Array.from({ length: n }, (_, i) => ({ subject_id: PREDMET, author_id: autor.id, naslov: 'punjenje ' + i, payload: {}, stanje: 'povucena', created_at: '2026-01-01T00:00:00Z' })));
  const mijesaj = async (k, objava7, teksta) => {
    await umetni('community_reports', (await punjenje(A, objava7)).map((q) => ({ post_id: q.id, reporter_id: k.id, razlog: 'spam' })));
    await umetni('community_text_reports', Array.from({ length: teksta }, () => ({ vrsta: 'komentar', target_id: crypto.randomUUID(), reporter_id: k.id, razlog: 'spam' })));
  };
  const S = await novi('j6');
  await mijesaj(S, 7, 12);
  const o2 = await objava(A), o3 = await objava(A);
  const s20 = await rpc(S.jwt, 'prijavi_objavu', { p_id: o2, p_razlog: 'spam' });
  tvrdi(uspjeh(s20) && s20.json.nova === true, 'mješavina 7 + 12: 20. prijava (objava) prolazi', opis(s20));
  odbija(await rpc(S.jwt, 'prijavi_objavu', { p_id: o3, p_razlog: 'spam' }), '53400', 'prijava_limit', 'mješavina: 21. preko prijavi_objavu');
  odbija(await prijavi(S.jwt, 'rasprava', t), '53400', 'prijava_limit', 'mješavina: 21. preko prijavi_tekst');
  const stara = await jedan('community_text_reports?reporter_id=eq.' + S.id + '&select=id&limit=1');
  await zakrpaj('community_text_reports?id=eq.' + stara.id, { created_at: new Date(Date.now() - 25 * 3600000).toISOString() });
  tvrdi(uspjeh(await prijavi(S.jwt, 'rasprava', t)), 'kontrola: prijava starija od 24 h ne broji se');

  // utrka preko oba RPC-a na 19
  const U = await novi('j7');
  await mijesaj(U, 9, 10);
  const meteO = [await objava(A), await objava(A), await objava(A)], meteT = [await tema(await novi('j8')), await kom(A, 'rasprava', t2, 'meta 1'), await kom(A, 'rasprava', t2, 'meta 2')];
  const utrka = await Promise.all(meteO.map((id) => rpc(U.jwt, 'prijavi_objavu', { p_id: id, p_razlog: 'spam' }))
    .concat(meteT.map((id, i) => prijavi(U.jwt, i ? 'komentar' : 'rasprava', id))));
  tvrdi(utrka.filter(uspjeh).length === 1 && utrka.filter((x) => greska(x, '53400', 'prijava_limit')).length === 5, 'utrka preko oba RPC-a na 19 prijava → točno jedna prolazi', utrka.map((x) => x.status).join(','));
}

async function administrator(admin) {
  nova('12 administrator');
  const A = await novi('m1'), B = await novi('m2');
  const t = await tema(A, { p_tekst: 'UKLONI-TEKST-TEME' }), tk = await tema(A), tp = await tema(A, { p_tekst: 'POVUCI-DOKAZ' });
  const k = await kom(A, 'rasprava', tk, 'UKLONI-TEKST-KOMENTARA'), kd = await kom(B, 'rasprava', tk, 'živ odgovor', k);
  const o = await objava(B), ko = await kom(A, 'objava', o, 'UKLONI-TEKST-UZ-OBJAVU');
  const prijavi = async (vrsta, id, razlog = 'uvredljivo') => {
    const r = await rpc(B.jwt, 'prijavi_tekst', { p_vrsta: vrsta, p_id: id, p_razlog: razlog, p_napomena: 'Probna napomena' });
    if (!uspjeh(r)) throw new Error('priprema: prijavi ' + opis(r));
  };
  await prijavi('rasprava', t); await prijavi('komentar', k); await prijavi('komentar', ko); await prijavi('rasprava', tp);
  odbija(await rpc(B.jwt, 'admin_prijave_teksta'), '42501', 'zabranjeno', 'ne-administrator: admin_prijave_teksta');
  for (const odluka of ['ukloni', 'ostavi']) {
    odbija(await rpc(B.jwt, 'admin_rijesi_tekst', { p_vrsta: 'rasprava', p_id: t, p_odluka: odluka, p_razlog: 'probno obrazloženje' }), '42501', 'zabranjeno', 'ne-administrator: admin_rijesi_tekst ' + odluka);
  }
  tvrdi((await jedan('community_threads?id=eq.' + t + '&select=stanje')).stanje === 'ziva', 'poslije ne-administratora ništa nije uklonjeno');
  if (!admin) { preskoci('administratorske odluke', 'nema STAGING_TEST_ADMIN_EMAIL/PASSWORD'); return; }

  const red0 = await rpc(admin, 'admin_prijave_teksta');
  const st = (odg, id) => Array.isArray(odg.json) && odg.json.find((x) => x.id === id);
  const s1 = st(red0, t), s2 = st(red0, k), s3 = st(red0, ko);
  tvrdi(!!s1 && s1.tekst === 'UKLONI-TEKST-TEME' && s1.autor === A.nadimak && s1.prijava === 1 && s1.predmet === PREDMET && s1.napomene.includes('Probna napomena'), 'red prijava: rasprava s tekstom, nadimkom, predmetom', JSON.stringify(s1));
  tvrdi(!!s2 && s2.rasprava === tk && s2.objava === null && !!s2.naslov && !!s3 && s3.objava === o && s3.rasprava === null && !!s3.naslov, 'red prijava: komentar kaže gdje je (rasprava ili objava)', JSON.stringify([s2, s3]));

  const rijesi = (vrsta, id, odluka, razlog) => rpc(admin, 'admin_rijesi_tekst', Object.assign({ p_vrsta: vrsta, p_id: id, p_odluka: odluka }, razlog === undefined ? {} : { p_razlog: razlog }));
  odbija(await rijesi('rasprava', t, 'ukloni'), '22023', 'razlog_obavezan', 'ukloni bez obrazloženja');
  odbija(await rijesi('rasprava', t, 'ukloni', '   kratko   '), '22023', 'razlog_obavezan', 'obrazloženje prekratko');
  odbija(await rijesi('rasprava', t, 'ukloni', 'x'.repeat(501)), '22023', 'razlog_obavezan', 'obrazloženje 501');
  odbija(await rijesi('rasprava', t, 'obrisi', 'probno obrazloženje'), '22023', 'neispravno', 'kriva odluka');
  odbija(await rijesi('rasprava', k, 'ukloni', 'probno obrazloženje'), 'P0002', 'prijava_nema', 'id komentara uz vrstu rasprava');

  const RAZLOG = 'Uvredljivo, probno uklanjanje';
  await rpc(A.jwt, 'prihvati_odgovor', { p_rasprava: tk, p_komentar: k });
  const u1 = await rijesi('rasprava', t, 'ukloni', RAZLOG), u2 = await rijesi('komentar', k, 'ukloni', RAZLOG), u3 = await rijesi('komentar', ko, 'ukloni', RAZLOG);
  tvrdi([u1, u2, u3].every((x) => uspjeh(x) && x.json.prijava === 1), 'ukloni → {ok, prijava:1}', [u1, u2, u3].map(opis).join(' | '));
  const citanja = [];
  for (const [tko, tok] of [['gost', so.ANON], ['prijavitelj', B.jwt], ['autor', A.jwt], ['admin', admin]]) {
    for (const r of [await popis(tok), await popis(tok, { p_bez_odgovora: true }), await citaj(tok, t), await citaj(tok, tk), await rpc(tok, 'komentari_citaj', { p_objava: o })]) citanja.push([tko, r.tekst]);
  }
  citanja.push(['admin red prijava', (await rpc(admin, 'admin_prijave_teksta')).tekst]);
  const procurilo = citanja.filter(([, x]) => x.includes('UKLONI-TEKST'));
  tvrdi(citanja.length === 21 && procurilo.length === 0, 'uklonjen tekst ne vraća NIJEDAN RPC čitanja (' + citanja.length + ' odgovora, 4 uloge)', procurilo.map(([tko, x]) => tko + ': ' + x.slice(0, 200)).join(' | '));
  odbija(await citaj(so.ANON, t), 'P0002', 'rasprava_nema', 'gost čita uklonjenu raspravu');
  odbija(await citaj(B.jwt, t), 'P0002', 'rasprava_nema', 'drugi čita uklonjenu raspravu');
  const au = await citaj(A.jwt, t);
  tvrdi(uspjeh(au) && au.json.stanje === 'uklonjena' && au.json.razlog === RAZLOG && !('tekst' in au.json) && !('komentari' in au.json), 'autor: uklonjena + razlog, bez teksta i niti', opis(au));
  const r = await citaj(so.ANON, tk);
  tvrdi(r.json.prihvacen === null && r.json.rijeseno === false && !!poId(r, kd), 'uklonjen prihvaćen odgovor više nije rješenje; odgovor ispod njega ostaje', opis(r));
  const d1 = await jedan('community_threads?id=eq.' + t + '&select=tekst,stanje'), d2 = await jedan('community_comments?id=eq.' + k + '&select=tekst,stanje');
  tvrdi(d1.tekst === 'UKLONI-TEKST-TEME' && d2.tekst === 'UKLONI-TEKST-KOMENTARA' && d1.stanje === 'uklonjena' && d2.stanje === 'uklonjena', 'u bazi tekst uklonjenog ostaje kao dokaz', JSON.stringify([d1, d2]));
  const rp = await redci('/rest/v1/community_text_reports?target_id=in.(' + [t, k, ko].join(',') + ')&select=stanje');
  tvrdi(rp.length === 3 && rp.every((x) => x.stanje === 'prihvacena'), 'prijave → prihvacena', JSON.stringify(rp));
  const ma = await redci('/rest/v1/mod_actions?target_id=in.(' + [t, k].join(',') + ')&select=action,target_kind,target_user,reason,actor_id&order=id.asc');
  tvrdi(ma.length === 2 && ma.every((x) => x.action === 'text_removed' && x.target_user === A.id && x.reason === RAZLOG && x.actor_id) && ma.map((x) => x.target_kind).join() === 'thread,comment',
    'mod_actions: text_removed za raspravu i komentar', JSON.stringify(ma));
  odbija(await rpc(B.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: t, p_razlog: 'spam' }), 'P0002', 'prijava_nema', 'uklonjena se ne prijavljuje');
  odbija(await rpc(A.jwt, 'povuci_raspravu', { p_id: t }), 'P0002', 'rasprava_nema', 'autor povlači uklonjenu (dokaz ostaje)');
  odbija(await rpc(A.jwt, 'povuci_komentar', { p_id: k }), 'P0002', 'komentar_nema', 'autor povlači uklonjen komentar');

  // ostavi
  const t4 = await tema(B);
  const A4 = await rpc(A.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: t4, p_razlog: 'spam' });
  const os = await rijesi('rasprava', t4, 'ostavi');
  const r4 = await redci('/rest/v1/community_text_reports?target_id=eq.' + t4 + '&select=stanje');
  const q4 = await rpc(admin, 'admin_prijave_teksta');
  tvrdi(uspjeh(A4) && uspjeh(os) && os.json.prijava === 1 && r4[0].stanje === 'odbacena' && uspjeh(await citaj(so.ANON, t4)) && !st(q4, t4), 'ostavi → odbacena, rasprava živa, van reda', opis(os) + ' ' + JSON.stringify(r4));
  const bezPrijave = await tema(B);
  const ub = await rijesi('rasprava', bezPrijave, 'ukloni', RAZLOG);
  tvrdi(uspjeh(ub) && ub.json.prijava === 0 && (await jedan('community_threads?id=eq.' + bezPrijave + '&select=stanje')).stanje === 'uklonjena', 'ukloni smije i bez prijave', opis(ub));

  // povlačenje prije odluke administratora: povlačenje nije izlaz iz moderacije
  await rpc(A.jwt, 'povuci_raspravu', { p_id: tp });
  const prije = st(await rpc(admin, 'admin_prijave_teksta'), tp);
  tvrdi(!!prije && prije.stanje === 'povucena', 'prijavljena pa povučena rasprava ostaje u redu prijava', JSON.stringify(prije));
  opazi('prijavljena pa povučena rasprava u redu: naslov=' + JSON.stringify(prije && prije.naslov) + ', tekst=' + JSON.stringify(prije && prije.tekst) + ' (autor povlačenjem briše dokaz prije moderacije; admin sudi o praznom)');
  const up = await rijesi('rasprava', tp, 'ukloni', RAZLOG);
  const poslije = await citaj(A.jwt, tp);
  tvrdi(uspjeh(up) && up.json.prijava === 1 && (await jedan('community_threads?id=eq.' + tp + '&select=stanje')).stanje === 'uklonjena', 'ukloni na POVUČENOJ raspravi → uklonjena', opis(up));
  tvrdi(uspjeh(poslije) && poslije.json.stanje === 'uklonjena' && poslije.json.razlog === RAZLOG && poslije.json.naslov === '', 'autor povučene pa uklonjene rasprave dobiva razlog', opis(poslije));
  odbija(await citaj(so.ANON, tp), 'P0002', 'rasprava_nema', 'gost čita povučenu pa uklonjenu');
  const mp = await jedan('mod_actions?target_id=eq.' + tp + '&select=action,detail');
  tvrdi(!!mp && mp.action === 'text_removed' && mp.detail.bilo === 'povucena', "mod_actions bilježi bilo='povucena'", JSON.stringify(mp));

  const t5 = await tema(B);
  const sam = await kom(A, 'rasprava', t5, 'povučen pa uklonjen, bez odgovora'), sDj = await kom(A, 'rasprava', t5, 'povučen pa uklonjen, s odgovorom');
  await kom(B, 'rasprava', t5, 'živ odgovor', sDj);
  await prijavi('komentar', sam);
  for (const id of [sam, sDj]) await rpc(A.jwt, 'povuci_komentar', { p_id: id });
  const u5 = await rijesi('komentar', sam, 'ukloni', RAZLOG), u6 = await rijesi('komentar', sDj, 'ukloni', RAZLOG);
  tvrdi(uspjeh(u5) && uspjeh(u6) && (await redci('/rest/v1/community_comments?id=in.(' + sam + ',' + sDj + ')&select=stanje')).every((x) => x.stanje === 'uklonjena'), 'ukloni na POVUČENOM komentaru → uklonjena', opis(u5) + ' | ' + opis(u6));
  const za = await citaj(A.jwt, t5), zg = await citaj(so.ANON, t5);
  tvrdi([sam, sDj].every((id) => !!poId(za, id) && poId(za, id).stanje === 'uklonjena' && poId(za, id).razlog === RAZLOG && poId(za, id).tekst === null), 'autor povučenog pa uklonjenog komentara dobiva razlog', opis(za));
  tvrdi(!poId(zg, sam) && !!poId(zg, sDj) && poId(zg, sDj).razlog === null && poId(zg, sDj).tekst === null, 'gost: bez odgovora ga nema, s odgovorom prazno mjesto bez razloga', opis(zg));
}

// `cilj_ziv` = je li stranica na kojoj prijavljeni tekst stoji još javna (bez toga „Otvori" vodi u „nema").
async function ciljZiv(admin) {
  nova('12b cilj_ziv');
  if (!admin) { preskoci('cilj_ziv u redu prijava', 'nema STAGING_TEST_ADMIN_EMAIL/PASSWORD'); return; }
  const A = await novi('cz1'), B = await novi('cz2'), V = await novi('cz3');
  const tZiva = await tema(A), tKom = await tema(A), tPov = await tema(A);
  const kZiva = await kom(B, 'rasprava', tZiva, 'pod živom raspravom'), kPov = await kom(B, 'rasprava', tKom, 'pod raspravom koju autor povuče');
  const oZiva = await objava(V), oPov = await objava(V);
  const koZiva = await kom(B, 'objava', oZiva, 'pod živom objavom'), koPov = await kom(B, 'objava', oPov, 'pod objavom koju autor povuče');
  const SVI = [
    ['rasprava', tZiva, true, 'prijavljena živa rasprava'],
    ['komentar', kZiva, true, 'komentar pod živom raspravom'],
    ['komentar', koZiva, true, 'komentar pod živom objavom'],
    ['komentar', kPov, false, 'komentar pod raspravom koju autor poslije prijave povuče'],
    ['komentar', koPov, false, 'komentar pod objavom koju autor poslije prijave povuče'],
    ['rasprava', tPov, false, 'prijavljena rasprava koju autor povuče']
  ];
  const prijavitelj = await novi('cz4');
  for (const [vrsta, id, , ime] of SVI) {
    const r = await rpc(prijavitelj.jwt, 'prijavi_tekst', { p_vrsta: vrsta, p_id: id, p_razlog: 'spam' });
    if (!uspjeh(r)) throw new Error('priprema: prijavi ' + ime + ' ' + opis(r));
  }
  const red = async () => {
    const r = await rpc(admin, 'admin_prijave_teksta');
    if (!Array.isArray(r.json)) throw new Error('admin_prijave_teksta ' + opis(r));
    return r.json;
  };
  const prije = await red();
  tvrdi(SVI.every(([, id]) => (prije.find((x) => x.id === id) || {}).cilj_ziv === true), 'kontrola: prije povlačenja svih 6 ima cilj_ziv=true',
    JSON.stringify(SVI.map(([, id]) => (prije.find((x) => x.id === id) || {}).cilj_ziv)));
  for (const [tok, ime, args] of [[A.jwt, 'povuci_raspravu', { p_id: tKom }], [A.jwt, 'povuci_raspravu', { p_id: tPov }], [V.jwt, 'povuci_objavu', { p_id: oPov }]]) {
    const r = await rpc(tok, ime, args);
    if (!uspjeh(r)) throw new Error('priprema: ' + ime + ' ' + opis(r));
  }
  const poslije = await red();
  for (const [, id, zeli, ime] of SVI) {
    const x = poslije.find((y) => y.id === id);
    tvrdi(!!x && x.cilj_ziv === zeli, ime + ' → cilj_ziv ' + zeli, JSON.stringify(x));
  }
}

async function aiToken(admin) {
  nova('13 AI-token');
  const A = await novi('ai1'), B = await novi('ai2');
  const t = await tema(A), k = await kom(B, 'rasprava', t, 'odgovor'), o = await objava(B);
  const ai = await so.oauthToken(A.jwt);
  tvrdi(ai.claims.client_id === ai.client_id && ai.claims.sub === A.id, 'pravi OAuth token korisnika (client_id, uloga ' + ai.claims.role + ')', JSON.stringify(ai.claims).slice(0, 200));
  const SVI = [
    ['rasprava_popis', { p_subject: PREDMET }, uspjeh],
    ['rasprava_citaj', { p_id: t }, uspjeh],
    ['komentari_citaj', { p_objava: o }, uspjeh],
    ['rasprava_objavi', { p_subject: PREDMET, p_vrsta: 'pitanje', p_naslov: 'preko AI tokena' }, uspjeh],
    ['komentiraj', { p_cilj: 'rasprava', p_id: t, p_tekst: 'preko AI' }, uspjeh],
    ['prihvati_odgovor', { p_rasprava: t, p_komentar: k }, uspjeh],
    ['prijavi_tekst', { p_vrsta: 'komentar', p_id: k, p_razlog: 'spam' }, uspjeh],
    ['povuci_komentar', { p_id: k }, (r) => greska(r, 'P0002', 'komentar_nema')],
    ['povuci_raspravu', { p_id: t }, uspjeh],
    ['admin_prijave_teksta', {}, (r) => greska(r, '42501', 'zabranjeno')],
    ['admin_rijesi_tekst', { p_vrsta: 'komentar', p_id: k, p_odluka: 'ostavi' }, (r) => greska(r, '42501', 'zabranjeno')]
  ];
  for (const [ime, args, kontrola] of SVI) {
    const z = await rpc(ai.token, ime, args);
    const obican = await rpc(A.jwt, ime, args);
    const brava = z.status === 403 && !!z.json && z.json.code === '42501' && /^(permission denied for function|mreza_zabranjeno)/.test(z.json.message);
    tvrdi(brava && kontrola(obican), ime + ': AI odbijen bravom, običan token daje drugi ishod', 'AI ' + opis(z) + ' | običan ' + opis(obican));
  }
  return { token: ai.token };
}

async function zatvorenost(admin) {
  nova('1 izolacija tablica i pomoćnih');
  const A = await novi('z1'), B = await novi('z2');
  const t = await tema(A), k = await kom(A, 'rasprava', t, 'netaknut');
  await rpc(B.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: t, p_razlog: 'spam' });
  const ai = (await so.oauthToken(A.jwt)).token;
  const uloge = [['anon', so.ANON], ['authenticated (autor)', A.jwt], ['AI-token', ai]];
  if (admin) uloge.push(['admin', admin]); else preskoci('admin izravno nad tablicama', 'nema admin računa');
  const TABLICE = {
    community_threads: { ins: { subject_id: PREDMET, author_id: A.id, vrsta: 'pitanje', naslov: 'mimo RPC-a' }, filtar: 'id=eq.' + t, upd: { naslov: 'prepisano' } },
    community_comments: { ins: { thread_id: t, author_id: A.id, tekst: 'mimo RPC-a' }, filtar: 'id=eq.' + k, upd: { tekst: 'prepisano' } },
    community_text_reports: { ins: { vrsta: 'rasprava', target_id: t, reporter_id: A.id, razlog: 'spam' }, filtar: 'target_id=eq.' + t, upd: { stanje: 'odbacena' } }
  };
  for (const [ime, m] of Object.entries(TABLICE)) {
    const prije = await redci('/rest/v1/' + ime + '?' + m.filtar + '&select=*');
    tvrdi(prije.length === 1, 'kontrola: servisni ključ vidi red u ' + ime, JSON.stringify(prije));
    for (const [tko, tok] of uloge) {
      const put = '/rest/v1/' + ime + '?' + m.filtar;
      const odg = [
        ['SELECT', await zahtjev(put + '&select=*', { headers: zaglavlja(tok) })],
        ['INSERT', await zahtjev('/rest/v1/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(m.ins) })],
        ['UPDATE', await zahtjev(put, { method: 'PATCH', headers: zaglavlja(tok), body: JSON.stringify(m.upd) })],
        ['DELETE', await zahtjev(put, { method: 'DELETE', headers: zaglavlja(tok) })]
      ];
      for (const [op, r] of odg) tvrdi(bezPrava(r), 'izolacija: ' + ime + ' ' + tko + ' ' + op + ' odbijen (42501)', opis(r));
    }
    const poslije = await redci('/rest/v1/' + ime + '?' + m.filtar + '&select=*');
    tvrdi(JSON.stringify(poslije) === JSON.stringify(prije), ime + ': red je nepromijenjen', JSON.stringify(poslije));
  }
  const tRed = await jedan('community_threads?id=eq.' + t + '&select=*'), kRed = await jedan('community_comments?id=eq.' + k + '&select=*');
  const POMOCNE = {
    _mreza_tekst: { p: 'abc', p_min: 1, p_max: 5, p_ime: 'x' },
    _mreza_pisac: { p_uid: B.id },
    _mreza_komentar_van: { c: kRed, p_handle: 'x', p_uid: A.id },
    _mreza_nit: { p_post: null, p_thread: t, p_uid: A.id },
    _mreza_rasprava_van: { r: tRed, p_handle: 'x', p_uid: A.id },
    _mreza_prijava_danas: { p_uid: A.id },
    _mreza_rasprava_granica: { p_uid: A.id, p_nov: true }
  };
  for (const [ime, args] of Object.entries(POMOCNE)) {
    const s = await rpc(so.SERVICE, ime, args);
    tvrdi(s.status !== 404, 'kontrola: ' + ime + ' postoji pod tim potpisom (servisni ključ HTTP ' + s.status + ')', opis(s));
    for (const [tko, tok] of uloge) {
      const r = await rpc(tok, ime, args);
      tvrdi(bezPrava(r), ime + ' ' + tko + ': nije pozivljiva (42501)', opis(r));
    }
  }
}

async function brisanje() {
  nova('14 brisanje računa');
  const X = await novi('x'), Y = await novi('y');
  const tx = await tema(X), ty = await tema(Y);
  const yNaX = await kom(Y, 'rasprava', tx, 'tuđi ispod njegove rasprave');
  const xNaY = await kom(X, 'rasprava', ty, 'njegov odgovor koji je prihvaćen');
  const yPodX = await kom(Y, 'rasprava', ty, 'tuđi odgovor ispod njegovog komentara', xNaY);
  const yOstaje = await kom(Y, 'rasprava', ty, 'ostaje');
  const o = await objava(Y);
  const xUz = await kom(X, 'objava', o, 'njegov uz tuđu objavu');
  const p = await rpc(Y.jwt, 'prihvati_odgovor', { p_rasprava: ty, p_komentar: xNaY });
  await rpc(X.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: ty, p_razlog: 'spam' });
  await rpc(Y.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: tx, p_razlog: 'spam' });
  const Z = await novi('d3');
  for (const id of [xNaY, yPodX, yOstaje]) await rpc(Z.jwt, 'prijavi_tekst', { p_vrsta: 'komentar', p_id: id, p_razlog: 'spam' });
  tvrdi((await redci('/rest/v1/community_text_reports?target_id=in.(' + [tx, xNaY, yPodX, yOstaje].join(',') + ')&select=id')).length === 4, 'priprema: četiri prijave postoje');
  tvrdi(uspjeh(p) && (await citaj(so.ANON, ty)).json.prihvacen === xNaY, 'priprema: X-ov odgovor je prihvaćen', opis(p));
  const del = await zahtjev('/functions/v1/delete-account', { method: 'POST', headers: zaglavlja(X.jwt), body: '{}' });
  tvrdi(del.status === 200 && !!del.json && del.json.ok === true, 'delete-account → ok', opis(del));
  const br = async (put) => (await redci('/rest/v1/' + put)).length;
  tvrdi(await br('community_threads?author_id=eq.' + X.id + '&select=id') === 0 && await br('community_threads?id=eq.' + tx + '&select=id') === 0, 'njegova rasprava je nestala');
  tvrdi(await br('community_comments?author_id=eq.' + X.id + '&select=id') === 0 && await br('community_comments?id=eq.' + xUz + '&select=id') === 0, 'njegovi komentari su nestali (rasprava i objava)');
  tvrdi(await br('community_comments?id=eq.' + yNaX + '&select=id') === 0, 'tuđi komentar ispod njegove rasprave nestaje s njom');
  tvrdi(await br('community_comments?id=eq.' + yPodX + '&select=id') === 0, 'tuđi odgovor ispod njegovog komentara nestaje s njim (zaglavlje r. 27–28)');
  const r = await citaj(so.ANON, ty);
  tvrdi(uspjeh(r) && r.json.prihvacen === null && r.json.rijeseno === false && JSON.stringify(idovi(r)) === JSON.stringify([yOstaje]), 'tuđe pitanje ostaje živo, prihvacen null, ostali odgovori ostaju', opis(r));
  tvrdi((await jedan('community_threads?id=eq.' + ty + '&select=prihvacen')).prihvacen === null, 'i stupac prihvacen u bazi je null (FK set null)');
  tvrdi(await br('community_text_reports?reporter_id=eq.' + X.id + '&select=id') === 0, 'njegove prijave su nestale');
  tvrdi(await br('community_text_reports?target_id=in.(' + tx + ',' + xNaY + ',' + yPodX + ')&select=id') === 0, 'tuđe prijave na njegov tekst, i na odgovor obrisan kaskadno, nestale su s tekstom');
  tvrdi(await br('community_text_reports?target_id=eq.' + yOstaje + '&select=id') === 1, 'prijava na tuđi tekst koji ostaje je ostala');
}

// Oba „moje" RPC-a: gost i AI-token stoje, običan token istim pozivom prolazi (inače zabrana ne razlikuje).
async function samoVlasnik(ime, k) {
  const g = await rpc(so.ANON, ime);
  tvrdi(bezPrava(g), 'gost: ' + ime + ' odbijen (42501)', opis(g));
  const ai = await rpc((await so.oauthToken(k.jwt)).token, ime);
  tvrdi(ai.status === 403 && !!ai.json && ai.json.code === '42501' && /^(permission denied for function|mreza_zabranjeno)/.test(ai.json.message),
    'AI-token: ' + ime + ' odbijen (42501)', opis(ai));
  const o = await rpc(k.jwt, ime);
  tvrdi(uspjeh(o) && Array.isArray(o.json && o.json.komentari ? o.json.komentari : o.json), 'kontrola: ' + ime + ' običnim tokenom istog korisnika prolazi', opis(o));
}
const skup = (niz) => JSON.stringify(niz.slice().sort());

async function mojeRasprave() {
  nova('16 moje_rasprave');
  const A = await novi('m1'), B = await novi('m2'), C = await novi('m3');
  const ziva = await tema(A, { p_naslov: 'MOJA-ZIVA pitanje', p_tekst: 'TEKST-MOJE-ZIVE' });
  const pov = await tema(A, { p_vrsta: 'savjet', p_naslov: 'MOJA-POVUCENA savjet' });
  const ukl = await tema(A, { p_vrsta: 'rok', p_rok: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10), p_naslov: 'MOJA-UKLONJENA rok' });
  const tudaZiva = await tema(B, { p_naslov: 'TUDA-ZIVA rasprava' });
  const tudaUkl = await tema(B, { p_naslov: 'TUDA-UKLONJENA rasprava' });
  await rpc(A.jwt, 'povuci_raspravu', { p_id: pov });
  await zakrpaj('community_threads?id=eq.' + ukl, { stanje: 'uklonjena', razlog: 'razlog moje uklonjene' });
  await zakrpaj('community_threads?id=eq.' + tudaUkl, { stanje: 'uklonjena', razlog: 'TUDI-RAZLOG uklanjanja' });
  await samoVlasnik('moje_rasprave', A);
  const r = await rpc(A.jwt, 'moje_rasprave');
  const niz = Array.isArray(r.json) ? r.json : [];
  const po = (id) => niz.find((x) => x.id === id) || {};
  tvrdi(skup(niz.map((x) => x.id)) === skup([ziva, pov, ukl]), 'autor dobiva TOČNO svoje tri rasprave, svih stanja', opis(r));
  tvrdi(!niz.some((x) => x.id === tudaZiva || x.id === tudaUkl) && !/TUDA-|TUDI-RAZLOG/.test(r.tekst), 'tuđe rasprave se ne pojavljuju (ni id, ni naslov, ni razlog)', opis(r));
  tvrdi(po(ziva).stanje === 'ziva' && po(ziva).razlog === null && po(ziva).naslov === 'MOJA-ZIVA pitanje' && po(ziva).moja === true, 'živa: stanje, bez razloga, naslov, moja', JSON.stringify(po(ziva)));
  tvrdi(po(pov).stanje === 'povucena' && po(pov).naslov === '' && po(pov).razlog === null, 'povučena: stanje i PRAZAN naslov', JSON.stringify(po(pov)));
  tvrdi(po(ukl).stanje === 'uklonjena' && po(ukl).razlog === 'razlog moje uklonjene' && po(ukl).naslov === 'MOJA-UKLONJENA rok', 'uklonjena: stanje, razlog i naslov', JSON.stringify(po(ukl)));
  tvrdi(JSON.stringify(niz.map((x) => x.id)) === JSON.stringify([ukl, pov, ziva]), 'najnovija prva', JSON.stringify(niz.map((x) => x.naslov)));
  tvrdi(niz.length === 3 && !/"(user_id|author_id)"/.test(r.tekst) && !r.tekst.includes(A.id), 'odgovor nema user_id ni UUID autora', opis(r));
  const rb = await rpc(B.jwt, 'moje_rasprave');
  tvrdi(uspjeh(rb) && skup(rb.json.map((x) => x.id)) === skup([tudaZiva, tudaUkl]) && !/MOJA-/.test(rb.tekst), 'drugi autor dobiva samo svoje dvije', opis(rb));
  const rc = await rpc(C.jwt, 'moje_rasprave');
  tvrdi(uspjeh(rc) && JSON.stringify(rc.json) === '[]', 'bez ijedne rasprave → []', opis(rc));
}

async function mojiUklonjeni() {
  nova('17 moji_uklonjeni_komentari');
  const A = await novi('mu1'), B = await novi('mu2'), C = await novi('mu3');
  const t = await tema(A, { p_naslov: 'Rasprava s uklonjenim' });
  const o = (await umetni('community_posts', [{ subject_id: PREDMET, author_id: A.id, naslov: 'zz objava s uklonjenim', payload: {} }]))[0].id;
  const cR = await kom(B, 'rasprava', t, 'SKRIVENI-TEKST u raspravi');
  const cO = await kom(B, 'objava', o, 'SKRIVENI-TEKST uz objavu');
  const cP = await kom(B, 'rasprava', t, 'povukao sam ga sam');
  const cZ = await kom(B, 'rasprava', t, 'živ komentar');
  const cC = await kom(C, 'rasprava', t, 'tuđi uklonjen');
  await rpc(B.jwt, 'povuci_komentar', { p_id: cP });
  const vr = (s) => new Date(Date.now() - s * 1000).toISOString();
  await zakrpaj('community_comments?id=eq.' + cR, { stanje: 'uklonjena', razlog: 'razlog za raspravni', updated_at: vr(20) });
  await zakrpaj('community_comments?id=eq.' + cO, { stanje: 'uklonjena', razlog: 'razlog za objavni', updated_at: vr(10) });
  await zakrpaj('community_comments?id=eq.' + cC, { stanje: 'uklonjena', razlog: 'TUDI-RAZLOG komentara' });
  // kontrola: uklonjen komentar ČUVA tekst u bazi — inače „tekst se ne vraća" ne mjeri ništa
  tvrdi(String((await jedan('community_comments?id=eq.' + cR + '&select=tekst')).tekst).startsWith('SKRIVENI-TEKST'), 'kontrola: tekst uklonjenog komentara i dalje je u bazi');
  await samoVlasnik('moji_uklonjeni_komentari', B);
  const citajB = async () => {
    const r = await rpc(B.jwt, 'moji_uklonjeni_komentari');
    const niz = Array.isArray(r.json) ? r.json : [];
    return { r, niz, po: (id) => niz.find((x) => x.id === id) || {} };
  };
  let m = await citajB();
  tvrdi(JSON.stringify(m.niz.map((x) => x.id)) === JSON.stringify([cO, cR]), 'samo vlastiti uklonjeni (ne povučen, ne živ, ne tuđi), zadnje uklonjen prvi', opis(m.r));
  tvrdi(m.niz.length === 2 && !/SKRIVENI-TEKST|"tekst"/.test(m.r.tekst), 'TEKST uklonjenog komentara se ne vraća', opis(m.r));
  tvrdi(!m.r.tekst.includes('TUDI-RAZLOG') && !/"(user_id|author_id)"/.test(m.r.tekst) && !m.r.tekst.includes(B.id), 'bez tuđeg razloga i bez user_id', opis(m.r));
  tvrdi(m.niz.every((x) => JSON.stringify(Object.keys(x).sort()) === JSON.stringify(['id', 'naslov', 'objava', 'objavljeno', 'predmet', 'rasprava', 'razlog', 'uklonjeno'])), 'točan skup polja', JSON.stringify(m.niz[0]));
  const R = () => m.po(cR), O = () => m.po(cO);
  tvrdi(R().razlog === 'razlog za raspravni' && R().rasprava === t && R().objava === null && R().naslov === 'Rasprava s uklonjenim' && R().predmet === PREDMET, 'pod živom raspravom: razlog, id i naslov rasprave', JSON.stringify(R()));
  tvrdi(O().razlog === 'razlog za objavni' && O().objava === o && O().rasprava === null && O().naslov === 'zz objava s uklonjenim' && O().predmet === PREDMET, 'uz živu objavu: razlog, id i naslov objave', JSON.stringify(O()));
  await rpc(A.jwt, 'povuci_raspravu', { p_id: t });
  await zakrpaj('community_posts?id=eq.' + o, { stanje: 'povucena' });
  m = await citajB();
  tvrdi(R().razlog === 'razlog za raspravni' && R().rasprava === null && R().naslov === null && R().predmet === PREDMET, 'povučena rasprava: cilj i naslov null, razlog i dalje stiže', JSON.stringify(R()));
  tvrdi(O().razlog === 'razlog za objavni' && O().objava === null && O().naslov === null && O().predmet === PREDMET, 'povučena objava: cilj i naslov null, razlog i dalje stiže', JSON.stringify(O()));
  await zakrpaj('community_threads?id=eq.' + t, { stanje: 'uklonjena', razlog: 'razlog rasprave' });
  await zakrpaj('community_posts?id=eq.' + o, { stanje: 'uklonjena' });
  m = await citajB();
  tvrdi(R().rasprava === null && R().naslov === null && O().objava === null && O().naslov === null && !/razlog rasprave|Rasprava s uklonjenim/.test(m.r.tekst), 'uklonjen cilj: isto null, bez naslova i razloga cilja', opis(m.r));
  const ra = await rpc(A.jwt, 'moji_uklonjeni_komentari');
  tvrdi(uspjeh(ra) && JSON.stringify(ra.json) === '[]', 'vlasnik rasprave i objave ne dobiva tuđe uklonjene komentare', opis(ra));
}

async function mojiKomentari() {
  nova('17b moji_komentari');
  const A = await novi('mk1'), B = await novi('mk2');
  const t = await tema(A, { p_naslov: 'Rasprava za moje' });
  const o = (await umetni('community_posts', [{ subject_id: PREDMET, author_id: A.id, naslov: 'zz objava za moje', payload: {} }]))[0].id;
  const cR = await kom(B, 'rasprava', t, 'MOJ pod raspravom');
  const cO = await kom(B, 'objava', o, 'MOJ pod objavom');
  const cP = await kom(B, 'rasprava', t, 'MOJ povučen');
  const cU = await kom(B, 'rasprava', t, 'MOJ uklonjen');
  await kom(A, 'rasprava', t, 'TUDI komentar');
  await rpc(B.jwt, 'povuci_komentar', { p_id: cP });
  await zakrpaj('community_comments?id=eq.' + cU, { stanje: 'uklonjena', razlog: 'razlog' });
  await samoVlasnik('moji_komentari', B);
  const citaj = async (od) => { const r = await rpc(B.jwt, 'moji_komentari', od === undefined ? {} : { p_offset: od }); return { r, j: r.json || {}, niz: (r.json && r.json.komentari) || [] }; };
  let m = await citaj();
  tvrdi(JSON.stringify(m.niz.map((x) => x.id)) === JSON.stringify([cO, cR]) && m.j.ukupno === 2 && m.j.od === 0, 'samo vlastiti ŽIVI, najnoviji prvi, s brojem', opis(m.r));
  tvrdi(!/TUDI|povučen|uklonjen/.test(m.r.tekst) && !/"(user_id|author_id)"/.test(m.r.tekst) && !m.r.tekst.includes(B.id), 'bez tuđih, povučenih, uklonjenih i bez user_id', opis(m.r));
  tvrdi(m.niz.length === 2 && m.niz.every((x) => JSON.stringify(Object.keys(x).sort()) === JSON.stringify(['id', 'naslov', 'objava', 'objavljeno', 'predmet', 'rasprava', 'tekst'])), 'točan skup polja', JSON.stringify(m.niz[0]));
  const po = (id) => m.niz.find((x) => x.id === id) || {};
  tvrdi(po(cR).rasprava === t && po(cR).objava === null && po(cR).naslov === 'Rasprava za moje' && po(cO).objava === o && po(cO).rasprava === null && po(cO).naslov === 'zz objava za moje' && po(cO).tekst === 'MOJ pod objavom', 'živ cilj: id i naslov, i tekst komentara', opis(m.r));
  await rpc(A.jwt, 'povuci_raspravu', { p_id: t });
  await zakrpaj('community_posts?id=eq.' + o, { stanje: 'uklonjena', razlog: 'TUDI-RAZLOG' });
  m = await citaj();
  tvrdi(m.niz.length === 2 && m.niz.every((x) => x.rasprava === null && x.objava === null && x.naslov === null && x.predmet === PREDMET && /^MOJ pod/.test(x.tekst)) && !/TUDI-RAZLOG|zz objava/.test(m.r.tekst), 'nestao cilj: komentar i dalje stiže, bez naslova i razloga cilja', opis(m.r));
  const pov = await rpc(B.jwt, 'povuci_komentar', { p_id: cO });
  tvrdi(uspjeh(pov) && (await jedan('community_comments?id=eq.' + cO + '&select=tekst,stanje')).tekst === '', 'ispod nestale objave se MOŽE povući i tekst je obrisan', opis(pov));
  await umetni('community_comments', Array.from({ length: 21 }, (_, i) => ({ thread_id: t, author_id: B.id, tekst: 'MOJ ' + i, created_at: new Date(Date.now() - (i + 1) * 60000).toISOString() })));
  const [s1, s2, s3] = [await citaj(0), await citaj(20), await citaj(40)];
  const svi = s1.niz.concat(s2.niz).map((x) => x.id);
  tvrdi(s1.niz.length === 20 && s2.niz.length === 2 && s3.niz.length === 0 && s1.j.ukupno === 22 && new Set(svi).size === 22, 'stranice po 20, bez ponavljanja i rupa', [s1, s2, s3].map((x) => x.niz.length).join());
  for (const od of [-1, 10001, null]) {
    const r = await rpc(B.jwt, 'moji_komentari', { p_offset: od });
    tvrdi(!uspjeh(r) && r.json.code === '22023', 'pomak ' + od + ' se odbija', opis(r));
  }
}

// M6: rezultat igre. Igre se upisuju servisnim ključem (vrijednosti su poznate), objavljuje ih korisnikov token.
async function rezultatIgre(admin) {
  nova('18 rezultat_objavi');
  const A = await novi('ri1'), B = await novi('ri2');
  const danZg = (n) => new Date(Date.now() + n * 86400000).toLocaleDateString('sv-SE', { timeZone: 'Europe/Zagreb' });
  const igra = async (k, extra) => (await umetni('game_runs', [Object.assign({ subject_id: PREDMET, dan: danZg(0), user_id: k && k.id,
    izazov: true, km: 1240, zivoti: 0, broj: 15, tocnih: 12, gotovo: true, kraj: new Date().toISOString() }, extra)]))[0].id;
  const R = (tok, run, extra) => rpc(tok, 'rezultat_objavi', Object.assign({ p_run: run }, extra));
  const run = await igra(A);

  tvrdi(bezPrava(await R(so.ANON, run)), 'gost odbijen (42501)');
  const ai = await R((await so.oauthToken(A.jwt)).token, run);
  tvrdi(ai.status === 403 && /^(permission denied for function|mreza_zabranjeno)/.test(ai.json.message), 'AI-token odbijen bravom', opis(ai));
  const N = await novi('ri3', { nadimak: false });
  odbija(await R(N.jwt, await igra(N)), '42501', 'objava_nadimak', 'bez nadimka');
  const tuda = await R(B.jwt, run), nema = await R(B.jwt, crypto.randomUUID());
  tvrdi(greska(tuda, 'P0002', 'rezultat_nema') && tuda.tekst === nema.tekst, 'tuđa i nepostojeća igra: ista greška', opis(tuda) + ' | ' + opis(nema));
  odbija(await R(B.jwt, await igra(null, { izazov: false })), 'P0002', 'rezultat_nema', 'gostova igra');
  odbija(await R(B.jwt, await igra(B, { izazov: false })), '22023', 'rezultat_neispravno', 'vježba');
  odbija(await R(B.jwt, await igra(B, { gotovo: false, kraj: null })), '22023', 'rezultat_neispravno', 'nedovršena');
  odbija(await R(B.jwt, await igra(B, { dan: danZg(-1), broj: 0, tocnih: 0, km: 0 })), '22023', 'rezultat_neispravno', 'bez ijednog odgovora');
  odbija(await R(B.jwt, await igra(B, { dan: danZg(-2) })), '22023', 'rezultat_star', 'prekjučerašnja');
  odbija(await R(A.jwt, run, { p_tekst: 'x'.repeat(501) }), '22023', 'rasprava_tekst', 'komentar 501 znak');
  odbija(await objaviR(A.jwt, { p_vrsta: 'rezultat', p_naslov: '99999 km · 99/99' }), '22023', 'rasprava_vrsta', 'rezultat se ne može upisati mimo igre');

  const par = await Promise.all([R(A.jwt, run, { p_tekst: 'tko će bolje?' }), R(A.jwt, run, { p_tekst: 'tko će bolje?' })]);
  tvrdi(par.every(uspjeh) && par[0].json.id === par[1].json.id && par.filter((x) => x.json.nova).length === 1, 'dva istodobna klika = jedna objava', par.map(opis).join(' | '));
  const id = par[0].json.id;
  const ponovo = await R(A.jwt, run, { p_tekst: 'drugi tekst' });
  tvrdi(uspjeh(ponovo) && ponovo.json.id === id && ponovo.json.nova === false && ponovo.json.predmet === PREDMET, 'ponovni klik vraća postojeću', opis(ponovo));
  const c = await citaj(so.ANON, id);
  tvrdi(uspjeh(c) && c.json.vrsta === 'rezultat' && c.json.naslov === '1240 km · 12/15' && c.json.tekst === 'tko će bolje?' && c.json.autor === A.nadimak
    && JSON.stringify(Object.entries(c.json.rezultat).sort()) === JSON.stringify([['dan', danZg(0)], ['km', 1240], ['pitanja', 15], ['tocnih', 12]]),
    'gost čita brojke iz igre, komentar i nadimak', opis(c));
  tvrdi(!c.tekst.includes(run), 'id igre ne izlazi');

  const pitanje = await tema(B);
  const ids = async (extra) => (await popis(so.ANON, extra)).json.rasprave.map((x) => x.id);
  const samo = await popis(so.ANON, { p_vrsta: 'rezultat' });
  tvrdi(uspjeh(samo) && samo.json.rasprave.length > 0 && samo.json.rasprave.every((x) => x.vrsta === 'rezultat' && x.rezultat) && samo.json.rasprave.some((x) => x.id === id), 'filtar „rezultat"', opis(samo));
  const bez = await ids({ p_bez_odgovora: true });
  tvrdi(bez.includes(pitanje) && !bez.includes(id), '„Bez odgovora": pitanje da, rezultat ne', JSON.stringify(bez));
  const toci = async (p) => (await rpc(so.ANON, 'pocetna_popis', { p_prikaz: p, p_predmeti: [PREDMET] })).json.stavke.map((x) => x.id);
  const novo = await toci('novo'), pit = await toci('pitanja');
  tvrdi(novo.includes(id) && !pit.includes(id) && pit.includes(pitanje), 'Početna: u „Novo" da, u „Pitanja" ne');
  tvrdi(uspjeh(await komentirajR(B.jwt, 'rasprava', id, 'bravo')), 'drugi komentira rezultat');
  odbija(await rpc(A.jwt, 'prihvati_odgovor', { p_rasprava: id, p_komentar: (await citaj(A.jwt, id)).json.komentari[0].id }), '22023', 'odgovor_vrsta', 'na rezultatu nema prihvaćenog odgovora');

  tvrdi(uspjeh(await rpc(A.jwt, 'povuci_raspravu', { p_id: id })), 'autor povlači');
  const red = await jedan('community_threads?id=eq.' + id + '&select=*');
  tvrdi(red.stanje === 'povucena' && red.rezultat === null && red.naslov === '' && red.tekst === '', 'povlačenje briše i brojke', JSON.stringify(red));
  const opet = await R(A.jwt, run);
  tvrdi(uspjeh(opet) && opet.json.nova === true && opet.json.id !== id, 'povučen rezultat smije se objaviti opet', opis(opet));
  if (admin) {
    const uk = await rpc(B.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: opet.json.id, p_razlog: 'spam' });
    const rj = await rpc(admin, 'admin_rijesi_tekst', { p_vrsta: 'rasprava', p_id: opet.json.id, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' });
    tvrdi(uspjeh(uk) && uspjeh(rj), 'administrator uklanja rezultat', opis(rj));
    odbija(await R(A.jwt, run), '42501', 'rezultat_uklonjen', 'uklonjen se ne objavljuje opet');

    // Povlačenje nije izlaz iz moderacije: prijavljen pa povučen rezultat čeka odluku, i tek „ostavi" oslobađa igru.
    for (const odluka of ['ukloni', 'ostavi']) {
      const P = await novi(odluka === 'ukloni' ? 'ri5' : 'ri6');
      const igraP = await igra(P), prva = (await R(P.jwt, igraP, { p_tekst: 'ružan komentar' })).json.id;
      tvrdi(uspjeh(await rpc(B.jwt, 'prijavi_tekst', { p_vrsta: 'rasprava', p_id: prva, p_razlog: 'uvredljivo' }))
        && uspjeh(await rpc(P.jwt, 'povuci_raspravu', { p_id: prva })), odluka + ': prijavljen, pa povučen');
      odbija(await R(P.jwt, igraP, { p_tekst: 'ružan komentar' }), '42501', 'rezultat_prijavljen', odluka + ': dok prijava čeka, ista igra se ne objavljuje opet');
      const sud = await rpc(admin, 'admin_rijesi_tekst', { p_vrsta: 'rasprava', p_id: prva, p_odluka: odluka, p_razlog: 'probno obrazloženje' });
      tvrdi(uspjeh(sud) && sud.json.prijava === 1 && (await jedan('community_threads?id=eq.' + prva + '&select=stanje')).stanje === (odluka === 'ukloni' ? 'uklonjena' : 'povucena'),
        odluka + ': odluka o povučenom rezultatu prolazi', opis(sud));
      const poslije = await R(P.jwt, igraP);
      if (odluka === 'ukloni') odbija(poslije, '42501', 'rezultat_uklonjen', 'poslije uklanjanja igra je zatvorena');
      else tvrdi(uspjeh(poslije) && poslije.json.nova === true, 'poslije „ostavi" smije se objaviti opet', opis(poslije));
    }
  } else preskoci('uklanjanje', 'nema admin računa');

  const G = await novi('ri4');
  for (let i = 0; i < 3; i++) await tema(G);
  odbija(await R(G.jwt, await igra(G)), '53400', 'rasprava_limit', 'troši istu granicu kao rasprave (nov račun 3)');
  const izravno = await zahtjev('/rest/v1/community_threads?id=eq.' + opet.json.id, { method: 'PATCH', headers: zaglavlja(A.jwt), body: JSON.stringify({ rezultat: { km: 1 } }) });
  tvrdi(bezPrava(izravno), 'brojke se ne mogu prepisati izravno', opis(izravno));
}

function identitet() {
  nova('3 bez user_id i maila');
  const sve = javni.map((j) => j.tekst).join('\n').toLowerCase();
  const imena = [...new Set(javni.map((j) => j.ime))];
  const fali = MREZNI.filter((i) => !imena.includes(i));
  tvrdi(fali.length === 0, 'pretraženi su odgovori svih ' + MREZNI.length + ' RPC-ova (' + javni.length + ' odgovora)', 'fali ' + fali.join(', '));
  tvrdi(stanje.nadimci.filter((n) => sve.includes(n)).length > 10, 'kontrola: pretraga vidi nadimke testnih korisnika');
  const curi = stanje.korisnici.concat(stanje.mailovi).filter((x) => sve.includes(x.toLowerCase()));
  const tko = javni.filter((j) => curi.some((x) => j.tekst.toLowerCase().includes(x.toLowerCase()))).map((j) => j.ime);
  tvrdi(curi.length === 0, 'user_id u odgovoru: nijedan od ' + stanje.korisnici.length + ' UUID-ova ni mailova', curi.length + ' u ' + [...new Set(tko)].join(','));
  tvrdi(!/"(user_id|author_id|reporter_id|actor_id|target_user)"/.test(sve), 'nijedan odgovor nema ključ user_id/author_id');
}

// ---- čišćenje -------------------------------------------------------------------------------------
let adminId = null;
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  const predmeti = 'in.(' + PREDMET + ',' + PREDMET2 + ')';
  if (stanje.korisnici.length) await d('/rest/v1/community_text_reports?reporter_id=in.(' + stanje.korisnici.join(',') + ')');
  await d('/rest/v1/community_threads?subject_id=' + predmeti);
  await d('/rest/v1/community_posts?subject_id=' + predmeti);
  await d('/rest/v1/game_runs?subject_id=' + predmeti);   // gostova igra nema korisnika s kojim bi nestala
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=in.(' + stanje.nadimci.join(',') + ')');
  await d('/rest/v1/community_subjects?subject_id=' + predmeti);
}
async function pometenost() {
  nova('15 pometenost');
  await pometi();
  const prazno = async (ime, put) => { const r = await svc(put); tvrdi(Array.isArray(r.json) && r.json.length === 0, ime, opis(r)); };
  const predmeti = 'in.(' + PREDMET + ',' + PREDMET2 + ')';
  await prazno('nema rasprava testnih predmeta', '/rest/v1/community_threads?subject_id=' + predmeti + '&select=id');
  await prazno('nema objava testnih predmeta', '/rest/v1/community_posts?subject_id=' + predmeti + '&select=id');
  await prazno('nema igara testnih predmeta', '/rest/v1/game_runs?subject_id=' + predmeti + '&select=id');
  if (stanje.korisnici.length) {
    const k = 'in.(' + stanje.korisnici.join(',') + ')';
    await prazno('nema komentara testnih korisnika', '/rest/v1/community_comments?author_id=' + k + '&select=id');
    await prazno('nema prijava teksta testnih korisnika', '/rest/v1/community_text_reports?reporter_id=' + k + '&select=id');
  }
  await prazno('testni predmeti obrisani', '/rest/v1/community_subjects?subject_id=' + predmeti + '&select=subject_id');
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  tvrdi(stanje.korisnici.length > 0 && ostalo === 0, 'svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', ostalo + ' ostalo');
}

async function glavno() {
  console.log('\n=== mreža: rasprava (STAGING), predmet ' + PREDMET + ' ===');
  await umetni('community_subjects', [{ subject_id: PREDMET }, { subject_id: PREDMET2 }]);
  let admin = null;
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) {
    admin = await prijava(em, pw);
    const ja = await rpc(admin, 'is_admin');
    if (ja.json !== true) throw new Error('STAGING_TEST_ADMIN nije is_admin(): ' + opis(ja));
    adminId = JSON.parse(Buffer.from(admin.split('.')[1], 'base64url').toString()).sub;
  }
  // svaka grupa za sebe: pad pripreme u jednoj ne smije sakriti ostale
  const grupeRedom = [
    () => zatvorenost(admin),
    async () => gost(await novi('gost')),
    unos,
    () => brane(admin),
    komentari, () => nit(admin), prihvat, popisGrupa, povlacenje, prijave,
    () => administrator(admin),
    () => ciljZiv(admin),
    () => aiToken(admin),
    brisanje,
    mojeRasprave, mojiUklonjeni, mojiKomentari,
    () => rezultatIgre(admin)
  ];
  for (const g of grupeRedom) {
    try { await g(); } catch (e) { tvrdi(false, 'grupa prekinuta: ' + e.message); }
  }
  identitet();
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
  for (const [ime, g] of [...grupe].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]))) {
    console.log('  ' + ime.padEnd(34) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal; sum.skip += g.skip;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + [...new Set(opazanja)].join('\n  • '));
  if (preskoceni.length) console.log('\nPreskočeno:\n  • ' + preskoceni.join('\n  • '));
  if (pali.length) console.log('\nPalo:\n  • ' + pali.join('\n  • '));
  console.log('\ndotaknuto tvrdnji: ' + (sum.ok + sum.pal) + ' (+ ' + sum.skip + ' preskočeno)');
  console.log(`${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
