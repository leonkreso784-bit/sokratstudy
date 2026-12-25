/* eslint-disable no-console */
// ===== MREŽA 7/1 — baza obavijesti, kroz PostgREST + JWT =====
// Pokreni: `npm run test:mreza-m7`   (m2, m3, m4, m5 pa m7-obavijesti.sql moraju biti primijenjeni)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m7-obavijesti.sql`: gdje ga SQL ne drži, tvrdnja PADA.
// Obavijesti nastaju PRAVIM putem (`komentiraj`, `prihvati_odgovor`, `spremi_objavu`); izravan upis
// komentara servisnim ključem (okidač radi i ondje) samo za straničenje i mikrosekunde.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i predmeti
//    `zz-test-<hex>` pometu se u `finally` i na prekid. Admin-moderacija ostavlja red u `mod_actions` (audit).
//
// OBRNUTA PROVJERA: `M7_KVAR=<ime>` namjerno pokvari PRIPREMU ili mjerenje, pa imenovana tvrdnja MORA pasti:
//   isti-covjek (drugi spremitelj = prvi) · bez-blokade · bez-povlacenja · do-skraceno (`do` na milisekunde) ·
//   curenje (tuđi id u odgovoru) · bez-vidjenih · jedan-spremitelj (usporedno).
// `M7_SAMO=4,6` vrti samo te grupe.
//
// GRANICE: utrke su uzorak, ne dokaz; DDL-a nema pa se okidači ne mogu pokvariti odavde; 90 dana se
// postiže pomicanjem `created_at`; `p_offset` iznad 10000 mjeri se samo kao odbijen.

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

const KVAR = process.env.M7_KVAR || '';
const KVAROVI = ['isti-covjek', 'bez-blokade', 'bez-povlacenja', 'do-skraceno', 'curenje', 'bez-vidjenih', 'jedan-spremitelj'];
if (KVAR && !KVAROVI.includes(KVAR)) { console.error('❌ nepoznat M7_KVAR: ' + KVAR); process.exit(2); }
const SAMO = (process.env.M7_SAMO || '').split(',').filter(Boolean);

// ---- mjerač ---------------------------------------------------------------------------------------
const grupe = new Map();
const pali = [], preskoceni = [], opazanja = [];
let grupa = '?';
const red = () => { if (!grupe.has(grupa)) grupe.set(grupa, { ok: 0, pal: 0, skip: 0 }); return grupe.get(grupa); };
const nova = (ime) => { grupa = ime; console.log('\n— ' + ime); red(); };
const record = (ime, uvjet, detalj) => {
  if (uvjet) { red().ok++; console.log('  ✅ ' + ime); }
  else { red().pal++; pali.push('[' + grupa + '] ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 700) : '')); }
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
async function pomakni(tablica, filter, tijelo) {
  const r = await svc('/rest/v1/' + tablica + '?' + filter, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(tijelo) });
  if (!Array.isArray(r.json) || !r.json.length) throw new Error('priprema: PATCH ' + tablica + ' → ' + r.status + ' ' + r.tekst.slice(0, 300));
}

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));
const jeIste = (a, b) => isDeepStrictEqual(a, b);
const skup = (a) => a.slice().sort();
const inUpit = (a) => 'in.(' + a.join(',') + ')';
const unatrag = (sati) => new Date(Date.now() - sati * 3600000).toISOString();

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const S = 'zz-test-' + hex(5);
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
async function novi(oznaka) {
  const k = await so.noviKorisnik({ prefiks: 'm7-' + oznaka });
  stanje.korisnici.push(k.id);
  stanje.mailovi.push(k.email);
  k.jwt = await prijava(k.email, k.password);
  k.nadimak = 'm7' + hex(5);
  await mora(k, 'set_profile_handle', { p_handle: k.nadimak });
  stanje.nadimci.push(k.nadimak);
  return k;
}
async function mora(k, ime, args) {
  const r = await rpc(k.jwt, ime, args);
  if (!uspjeh(r)) throw new Error('priprema: ' + ime + ' ' + opis(r));
  return r.json;
}

const gradivo = (oznaka) => ({
  schemaVersion: 2,
  prva: { name: 'Prva ' + oznaka, flashcards: [{ id: 'k1', question: 'Pojam ' + oznaka, answer: 'Objašnjenje' }],
    learn: { title: 'Učenje', blocks: [{ id: 'b1', type: 'paragraph', text: 'Tekst ' + oznaka }] } }
});
let sat = 30;
const vrijeme = () => unatrag(sat -= 0.01);
const objava = async (autor, oznaka = 'o') => {
  const naslov = oznaka + ' ' + hex(3);
  const id = (await umetni('community_posts', [{ subject_id: S, author_id: autor.id, naslov, payload: gradivo(oznaka), created_at: vrijeme() }]))[0].id;
  return { id, naslov, cilj: 'objava' };
};
const tema = async (autor, oznaka = 't') => {
  const naslov = oznaka + ' ' + hex(3);
  const id = (await umetni('community_threads', [{ subject_id: S, author_id: autor.id, vrsta: 'pitanje', naslov, created_at: vrijeme() }]))[0].id;
  return { id, naslov, cilj: 'rasprava' };
};
/** PRAVI put: RPC `komentiraj`. */
const kom = async (k, c, tekst, roditelj) => (await mora(k, 'komentiraj',
  Object.assign({ p_cilj: c.cilj, p_id: c.id, p_tekst: tekst }, roditelj ? { p_roditelj: roditelj } : {}))).id;
const prihvati = (k, t, komentar) => mora(k, 'prihvati_odgovor', { p_rasprava: t.id, p_komentar: komentar || null });
const polica = async (k, ime = 'Polica') => mora(k, 'create_node', { p_parent: null, p_kind: 'folder', p_name: ime + ' ' + hex(2) });
const spremiR = (k, o, pol, extra) => rpc(k.jwt, 'spremi_objavu', Object.assign({ p_id: o.id, p_polica: pol }, extra));
const spremi = async (k, o, pol) => { const r = await spremiR(k, o, pol || await polica(k)); if (!uspjeh(r)) throw new Error('priprema: spremi_objavu ' + opis(r)); return r.json; };
const blok = (k, koga, da) => mora(k, 'blokiraj', { p_handle: koga.nadimak, p_blokiraj: da });

// ---- sandučić -------------------------------------------------------------------------------------
const brojR = async (k) => (await mora(k, 'obavijesti_broj', {})).novih;
const popisS = (k, od) => mora(k, 'obavijesti_popis', od === undefined ? {} : { p_offset: od });
async function sanduk(k) {
  const stavke = [];
  for (let od = 0; od < 200; od += 20) {
    const p = await popisS(k, od);
    stavke.push(...p.stavke);
    if (!p.ima) break;
  }
  return { novih: await brojR(k), stavke };
}
const vidjene = (k, p_do) => rpc(k.jwt, 'obavijesti_vidjene', { p_do });
const redovi = (k) => redci('/rest/v1/community_notifications?user_id=eq.' + k.id + '&select=*&order=created_at.desc,id');

const oznaka = (s) => s.vrsta + ' ' + (s.komentar || s.cilj_id) + ' ' + (s.autor || '-');
const O = (vrsta, komentarIliCilj, autor) => vrsta + ' ' + komentarIliCilj + ' ' + (autor ? autor.nadimak : '-');
/** Sandučić == očekivano, i BROJ se slaže s popisom (sve novo, do 100). */
async function ocekuj(sto, k, ocekivano) {
  const s = await sanduk(k);
  const dob = skup(s.stavke.map(oznaka)), oc = skup(ocekivano);
  const ime = (x) => x.replace(/([0-9a-f]{8})-[0-9a-f-]{27}/g, '$1');
  record(sto + ': popis = ' + oc.length + ' očekivanih', jeIste(dob, oc), 'dobiveno [' + dob.map(ime).join(' | ') + '] očekivano [' + oc.map(ime).join(' | ') + ']');
  const nov = s.stavke.filter((x) => x.novo).length;
  record(sto + ': broj i popis se slažu', s.novih === Math.min(nov, 100), 'broj ' + s.novih + ', novih na popisu ' + nov);
  return s;
}

// ---- 1 ovlasti ------------------------------------------------------------------------------------
async function ovlasti() {
  nova('1 gost, AI-token, pomoćna, tablica');
  const V = await novi('ov'), A = await novi('ova');
  const o = await objava(V);
  await kom(A, o, 'komentar za ovlasti');
  const POZIVI = [['obavijesti_broj', {}], ['obavijesti_popis', { p_offset: 0 }], ['obavijesti_vidjene', { p_do: new Date(Date.now() + 3600000).toISOString() }]];
  const ai = (await so.oauthToken(V.jwt)).token;
  const brava = (ime, r) => r.status === 403 && !!r.json && r.json.code === '42501'
    && (r.json.message === 'permission denied for function ' + ime || /^mreza_zabranjeno:/.test(r.json.message));
  for (const [ime, args] of POZIVI) {
    const g = await rpc(so.ANON, ime, args);
    record('gost: ' + ime + ' odbijen (42501)', bezPrava(g), opis(g));
    const a = await rpc(ai, ime, args);
    record('AI-token: ' + ime + ' odbijen potpisom brave (403/42501)', brava(ime, a), opis(a));
  }
  record('poslije gostovih i AI pokušaja obavijest je i dalje nova', (await brojR(V)) === 1);
  for (const [ime, args] of POZIVI) {
    const r = await rpc(V.jwt, ime, args);
    record('kontrola: isti poziv običnim tokenom prolazi: ' + ime, uspjeh(r), opis(r));
  }
  for (const [ime, args] of [['_mreza_obavijesti', { p_uid: V.id }]]) {
    const s = await rpc(so.SERVICE, ime, args);
    record('kontrola: ' + ime + ' postoji pod tim potpisom (servisni ključ ne dobiva 404)', s.status !== 404, opis(s));
    for (const [tko, t] of [['anon', so.ANON], ['prijavljeni', V.jwt], ['AI-token', ai]]) {
      const r = await rpc(t, ime, args);
      record(ime + ' nije pozivna: ' + tko + ' (42501)', bezPrava(r), opis(r));
    }
  }
  for (const ime of ['_mreza_obavijesti_komentar', '_mreza_obavijesti_prihvacen', '_mreza_obavijesti_spremljeno']) {
    const r = await rpc(V.jwt, ime, {});
    record('okidač ' + ime + ' nije ruta za prijavljenog', !uspjeh(r), opis(r));
  }
  const prije = await redovi(V);
  record('kontrola: servisni ključ čita tablicu (1 red)', prije.length === 1, prije.length);
  const put = '/rest/v1/community_notifications', f = '?user_id=eq.' + V.id;
  const laz = { user_id: V.id, vrsta: 'komentar', akter_id: A.id, post_id: o.id, comment_id: prije[0] && prije[0].comment_id };
  for (const [tko, t] of [['anon', so.ANON], ['authenticated', V.jwt], ['AI-token', ai]]) {
    for (const [sto, r] of [
      ['čitanje', await zahtjev(put + '?select=*', { headers: zaglavlja(t) })],
      ['umetanje', await zahtjev(put, { method: 'POST', headers: zaglavlja(t), body: JSON.stringify(laz) })],
      ['izmjena', await zahtjev(put + f, { method: 'PATCH', headers: zaglavlja(t), body: JSON.stringify({ vidjeno: false, broj: 99 }) })],
      ['brisanje', await zahtjev(put + f, { method: 'DELETE', headers: zaglavlja(t) })]]) {
      record('tablica: ' + tko + ' ' + sto + ' odbijeno (42501)', bezPrava(r), opis(r));
    }
  }
  record('poslije pokušaja red je netaknut', jeIste(await redovi(V), prije));
}

// ---- 2–3 komentari --------------------------------------------------------------------------------
async function komentari(naziv, napravi) {
  nova(naziv);
  const V = await novi('kv'), A = await novi('ka'), B = await novi('kb'), T = await novi('kt');
  const c = await napravi(V);
  const a1 = await kom(A, c, 'Prvi   komentar\n\n  s prazninama ' + 'x'.repeat(200));
  let s = await ocekuj('A komentira: vlasnik dobiva `komentar`', V, [O('komentar', a1, A)]);
  const x = s.stavke[0] || {};
  record('stavka nosi točne ključeve i vrijednosti', jeIste(skup(Object.keys(x)), skup(['id', 'vrsta', 'kad', 'novo', 'autor', 'broj', 'cilj', 'cilj_id', 'predmet', 'naslov', 'komentar', 'isjecak']))
    && x.novo === true && x.broj === 1 && x.cilj === c.cilj && x.cilj_id === c.id && x.predmet === S && x.naslov === c.naslov, JSON.stringify(x));
  record('isječak: praznine stisnute, najviše 140 znakova', typeof x.isjecak === 'string' && x.isjecak.startsWith('Prvi komentar s prazninama x') && x.isjecak.length === 140 && !/\s{2}|\n/.test(x.isjecak), JSON.stringify(x.isjecak));
  await ocekuj('autor komentara o vlastitom komentaru nema ništa', A, []);
  const r1 = await kom(V, c, 'vlasnik odgovara A-u', a1);
  await ocekuj('vlasnik odgovara na A-ov komentar: A dobiva `odgovor`', A, [O('odgovor', r1, V)]);
  await ocekuj('vlastita radnja vlasniku ne javlja ništa', V, [O('komentar', a1, A)]);
  const r2 = await kom(B, c, 'B odgovara A-u', a1);
  await ocekuj('B odgovara na A-ov komentar pod mojom objavom: ja dobivam `komentar`', V, [O('komentar', a1, A), O('komentar', r2, B)]);
  await ocekuj('isti događaj: A dobiva `odgovor`', A, [O('odgovor', r1, V), O('odgovor', r2, B)]);
  const v1 = await kom(V, c, 'vlasnikov komentar na svoje');
  const a2 = await kom(A, c, 'A odgovara vlasniku', v1);
  await ocekuj('odgovor na komentar vlasnika = samo jedna obavijest (`odgovor`)', V, [O('komentar', a1, A), O('komentar', r2, B), O('odgovor', a2, A)]);
  record('u tablici za taj komentar točno jedan red', (await redci('/rest/v1/community_notifications?comment_id=eq.' + a2 + '&select=id')).length === 1);
  const a3 = await kom(A, c, 'A odgovara sam sebi', a1);
  await ocekuj('odgovor na vlastiti komentar: vlasnik dobiva `komentar`', V, [O('komentar', a1, A), O('komentar', r2, B), O('odgovor', a2, A), O('komentar', a3, A)]);
  await ocekuj('odgovor na vlastiti komentar: sebi ništa; vlasnikov komentar mu ne javlja', A, [O('odgovor', r1, V), O('odgovor', r2, B)]);
  await ocekuj('B (samo odgovorio) nema ništa', B, []);
  await ocekuj('treći koji nije sudjelovao nema ništa', T, []);
}

// ---- 4 prihvaćanje --------------------------------------------------------------------------------
async function prihvacanje() {
  nova('4 prihvaćen odgovor');
  const V = await novi('pv'), A = await novi('pa'), B = await novi('pb');
  const t = await tema(V);
  const a = await kom(A, t, 'A-ov odgovor'), b = await kom(B, t, 'B-ov odgovor'), v = await kom(V, t, 'moj komentar');
  await ocekuj('prije prihvaćanja A nema ništa', A, []);
  await prihvati(V, t, a);
  let s = await ocekuj('prihvaćen: A dobiva `prihvacen` od autora pitanja', A, [O('prihvacen', a, V)]);
  record('`prihvacen` nosi isječak MOG odgovora i cilj raspravu', !!s.stavke[0] && s.stavke[0].isjecak === 'A-ov odgovor' && s.stavke[0].cilj === 'rasprava' && s.stavke[0].cilj_id === t.id, JSON.stringify(s.stavke[0]));
  await ocekuj('B nema ništa', B, []);
  record('vidjeno prije poništavanja', uspjeh(await vidjene(A, s.stavke[0] && s.stavke[0].kad)) && (await brojR(A)) === 0);
  await prihvati(V, t, null);
  await ocekuj('poništeno prihvaćanje: nestaje', A, []);
  await prihvati(V, t, a);
  s = await sanduk(A);
  record('isto prihvaćanje ponovno: vraća se ista obavijest, ne javlja drugi put', s.stavke.length === 1 && s.stavke[0].novo === false && s.novih === 0 && (await redovi(A)).length === 1, JSON.stringify(s));
  await prihvati(V, t, b);
  await ocekuj('prihvaćen B: B dobiva', B, [O('prihvacen', b, V)]);
  s = await sanduk(A);
  record('prihvaćen B: A-ov `prihvacen` nestaje', s.stavke.length === 0 && s.novih === 0, JSON.stringify(s));
  const prije = (await redovi(V)).length;
  await prihvati(V, t, v);
  record('prihvaćanje vlastitog komentara ne javlja ništa', (await redovi(V)).length === prije && (await redci('/rest/v1/community_notifications?comment_id=eq.' + v + '&vrsta=eq.prihvacen&select=id')).length === 0);
}

// ---- 5 spremanje ----------------------------------------------------------------------------------
async function spremanje() {
  nova('5 spremljeno (bez imena)');
  const V = await novi('sv'), A = await novi('sa'), B = await novi('sb'), C = await novi('sc');
  const o = await objava(V, 'sprema');
  const polA = await polica(A);
  await spremi(A, o, polA);
  let s = await ocekuj('netko spremi: autor dobiva `spremljeno` bez aktera', V, [O('spremljeno', o.id, null)]);
  const x = s.stavke[0] || {};
  record('autor=null, komentar=null, isječak=null, broj=1, cilj objava', x.autor === null && x.komentar === null && x.isjecak === null && x.broj === 1 && x.cilj === 'objava' && x.cilj_id === o.id && x.naslov === o.naslov, JSON.stringify(x));
  const sirovo = JSON.stringify(await popisS(V));
  record('u odgovoru ni id ni nadimak spremitelja', !sirovo.includes(A.id) && !sirovo.includes(A.nadimak), sirovo);
  record('ni u samom redu nema aktera', (await redovi(V)).every((r) => r.akter_id === null && r.comment_id === null && !JSON.stringify(r).includes(A.id)), JSON.stringify(await redovi(V)));
  await ocekuj('spremitelj sam nema ništa', A, []);
  await vidjene(V, x.kad);
  record('vidjeno gasi broj', (await brojR(V)) === 0);
  const drugi = KVAR === 'isti-covjek' ? A : B;
  await spavaj(50);
  await spremi(drugi, o);
  s = await sanduk(V);
  record('druga osoba: broj=2, opet `novo`, brojka na zvonu 1, i dalje jedan red', s.stavke.length === 1 && s.stavke[0].broj === 2 && s.stavke[0].novo === true && s.novih === 1 && (await redovi(V)).length === 1, JSON.stringify(s));
  record('druga osoba: vrijeme obavijesti pomaknuto naprijed', !!s.stavke[0] && Date.parse(s.stavke[0].kad) > Date.parse(x.kad), x.kad + ' → ' + (s.stavke[0] && s.stavke[0].kad));
  await vidjene(V, s.stavke[0] && s.stavke[0].kad);
  const ponovo = await spremiR(A, o, polA);
  record('ista osoba ponovno (ista polica): uspjeh, nova:false', uspjeh(ponovo) && ponovo.json.nova === false, opis(ponovo));
  const druga = await spremiR(A, o, await polica(A, 'Druga'));
  record('ista osoba na drugu policu: uspjeh', uspjeh(druga), opis(druga));
  await pomakni('community_posts', 'id=eq.' + o.id, { verzija: 2 });
  const v2 = await spremiR(A, o, polA);
  record('ista osoba, nova verzija: nastaje nova kopija', uspjeh(v2) && v2.json.nova === true && v2.json.verzija === 2, opis(v2));
  s = await sanduk(V);
  record('ista osoba nikad ne diže broj ni `novo`', s.stavke.length === 1 && s.stavke[0].broj === 2 && s.stavke[0].novo === false && s.novih === 0, JSON.stringify(s));

  // neuspjeli pokušaj kakav ostavlja Edge, pa njegovo popunjavanje
  const polC = await polica(C), cvor = crypto.randomUUID();
  const p = await rpc(so.SERVICE, 'mreza_spremi_pripremi', { p_user: C.id, p_post: o.id, p_polica: polC, p_node: cvor });
  const red_ = await redci('/rest/v1/community_saves?user_id=eq.' + C.id + '&select=node_id,pokusaj');
  record('kontrola: pokušaj je red s `pokusaj` i bez čvora', uspjeh(p) && red_.length === 1 && red_[0].node_id === null && red_[0].pokusaj === cvor, opis(p) + ' ' + JSON.stringify(red_));
  s = await sanduk(V);
  record('neuspjeli pokušaj ne stvara ništa', s.stavke.length === 1 && s.stavke[0].broj === 2 && s.stavke[0].novo === false && s.novih === 0, JSON.stringify(s));
  const pp = await spremiR(C, o, polC, { p_node: cvor });
  const red2 = await redci('/rest/v1/community_saves?user_id=eq.' + C.id + '&select=node_id');
  record('kontrola: uspjeh popunjava ISTI red pokušaja', uspjeh(pp) && red2.length === 1 && red2[0].node_id === cvor, opis(pp) + ' ' + JSON.stringify(red2));
  s = await sanduk(V);
  record('popunjen pokušaj stvara: broj=3, `novo`', s.stavke.length === 1 && s.stavke[0].broj === 3 && s.stavke[0].novo === true && s.novih === 1, JSON.stringify(s));

  const o2 = await objava(V, 'pokusaj-prvi'), polC2 = await polica(C), cvor2 = crypto.randomUUID();
  await rpc(so.SERVICE, 'mreza_spremi_pripremi', { p_user: C.id, p_post: o2.id, p_polica: polC2, p_node: cvor2 });
  record('objava samo s pokušajem: nema reda obavijesti', (await redci('/rest/v1/community_notifications?post_id=eq.' + o2.id + '&select=id')).length === 0);
  const vl = await spremiR(V, o, await polica(V));
  record('autor svoju ne sprema (spremi_vlastita), broj ostaje 3', greska(vl, '22023', 'spremi_vlastita') && (await sanduk(V)).stavke[0].broj === 3, opis(vl));
}

// ---- 6–7 nestajanje -------------------------------------------------------------------------------
let admin = null;
async function ukloni(vrsta, id) {
  if (admin) {
    const r = vrsta === 'objava'
      ? await rpc(admin, 'admin_rijesi_prijave', { p_objava: id, p_odluka: 'ukloni', p_razlog: 'uklonjeno radi provjere M7' })
      : await rpc(admin, 'admin_rijesi_tekst', { p_vrsta: vrsta, p_id: id, p_odluka: 'ukloni', p_razlog: 'uklonjeno radi provjere M7' });
    if (!uspjeh(r)) throw new Error('priprema: uklanjanje ' + vrsta + ' ' + opis(r));
  } else {
    preskoceni.push('admin RPC za uklanjanje (' + vrsta + '): nema STAGING_TEST_ADMIN_*, stanje postavljeno servisnim ključem');
    await pomakni({ objava: 'community_posts', rasprava: 'community_threads', komentar: 'community_comments' }[vrsta], 'id=eq.' + id, { stanje: 'uklonjena' });
  }
}

async function nestajanjeKomentara() {
  nova('6 povučen i uklonjen komentar');
  const V = await novi('nv'), A = await novi('na'), B = await novi('nb');
  for (const nacin of ['povučen', 'uklonjen']) {
    for (const c of [await objava(V), await tema(V)]) {
      const prije = (await sanduk(V)).stavke.map(oznaka), prijeB = (await sanduk(B)).stavke.map(oznaka);
      const b = await kom(B, c, 'B-ov komentar');
      const a = await kom(A, c, 'A odgovara B-u', b);
      const t = c.cilj + ', ' + nacin;
      await ocekuj(t + ': kontrola, vlasnik ima oba', V, prije.concat(O('komentar', b, B), O('komentar', a, A)));
      await ocekuj(t + ': kontrola, B ima `odgovor`', B, prijeB.concat(O('odgovor', a, A)));
      if (nacin === 'povučen') { if (KVAR !== 'bez-povlacenja') await mora(A, 'povuci_komentar', { p_id: a }); } else await ukloni('komentar', a);
      await ocekuj(t + ': vlasniku nestaje', V, prije.concat(O('komentar', b, B)));
      await ocekuj(t + ': i autoru komentara nestaje `odgovor`', B, prijeB);
    }
  }
}

async function nestajanjeCilja() {
  nova('7 povučena i uklonjena objava / rasprava');
  const V = await novi('cv'), A = await novi('ca'), B = await novi('cb');
  for (const nacin of ['povučena', 'uklonjena']) {
    for (const vrsta of ['objava', 'rasprava']) {
      const c = vrsta === 'objava' ? await objava(V) : await tema(V);
      const t = vrsta + ' ' + nacin;
      const prije = (await sanduk(V)).stavke.map(oznaka), prijeA = (await sanduk(A)).stavke.map(oznaka);
      const a = await kom(A, c, 'A-ov komentar');
      const b = await kom(B, c, 'B odgovara A-u', a);
      const ocV = [O('komentar', a, A), O('komentar', b, B)], ocA = [O('odgovor', b, B)];
      if (vrsta === 'objava') { await spremi(A, c); ocV.push(O('spremljeno', c.id, null)); }
      else { await prihvati(V, c, a); ocA.push(O('prihvacen', a, V)); }
      await ocekuj(t + ': kontrola vlasnik', V, prije.concat(ocV));
      await ocekuj(t + ': kontrola komentator', A, prijeA.concat(ocA));
      if (nacin === 'povučena') await mora(V, vrsta === 'objava' ? 'povuci_objavu' : 'povuci_raspravu', { p_id: c.id });
      else await ukloni(vrsta, c.id);
      await ocekuj(t + ': vlasniku nestaje sve od toga', V, prije);
      await ocekuj(t + ': komentatoru nestaje sve od toga', A, prijeA);
    }
  }
}

// ---- 8 blokada ------------------------------------------------------------------------------------
async function blokada() {
  nova('8 blokiran akter');
  const V = await novi('bv'), X = await novi('bx'), T = await novi('bt');
  const o = await objava(V, 'blok'), o2 = await objava(V, 'blok-poslije');
  const vr = await tema(V, 'vr');
  const qx = await tema(X, 'qx'), qx2 = await tema(X, 'qx2');
  const x1 = await kom(X, o, 'X komentar');
  const t1 = await kom(T, o, 'T komentar');
  const v1 = await kom(V, vr, 'V pod svojom');
  const x2 = await kom(X, vr, 'X odgovara V-u', v1);
  const va = await kom(V, qx, 'V odgovara na X-ovo pitanje');
  const va2 = await kom(V, qx2, 'V drugi odgovor');
  await prihvati(X, qx, va);
  await spremi(X, o);
  const odX = [O('komentar', x1, X), O('odgovor', x2, X), O('prihvacen', va, X)];
  const ostalo = [O('komentar', t1, T), O('spremljeno', o.id, null)];
  await ocekuj('kontrola prije blokade', V, odX.concat(ostalo));
  // X ima svoju obavijest od V-a: blokada je ne smije dirati
  const xPrije = (await sanduk(X)).stavke.map(oznaka);
  if (KVAR !== 'bez-blokade') await blok(V, X, true);
  await ocekuj('blokada: ono od blokiranog se ne vidi, ostalo stoji', V, ostalo);
  await ocekuj('blokirani svoje obavijesti vidi kao i prije', X, xPrije);
  opazi('`spremljeno` je bez imena: obavijest nastala od kasnije blokiranog ostaje vidljiva (ne da se pripisati)');

  // događaji ZA VRIJEME blokade
  await prihvati(X, qx2, va2);
  record('za vrijeme blokade: prihvaćanje od blokiranog NE stvara red', (await redci('/rest/v1/community_notifications?comment_id=eq.' + va2 + '&vrsta=eq.prihvacen&select=id')).length === 0);
  await spremi(X, o2);
  const r2 = await redci('/rest/v1/community_notifications?post_id=eq.' + o2.id + '&vrsta=eq.spremljeno&select=user_id,broj,vidjeno');
  record('za vrijeme blokade: spremanje od blokiranog NE stvara obavijest („od blokiranog ne nastaje obavijest")', r2.length === 0, 'u bazi: ' + JSON.stringify(r2.map((x) => ({ broj: x.broj, vidjeno: x.vidjeno }))));
  const kr = await rpc(X.jwt, 'komentiraj', { p_cilj: 'objava', p_id: o.id, p_tekst: 'ne smije' });
  record('za vrijeme blokade: komentar blokiranog odbijen (komentar_nedostupan)', greska(kr, '42501', 'komentar_nedostupan'), opis(kr));
  const s = await sanduk(V);
  record('za vrijeme blokade: popis ne pokazuje ništa novo od blokiranog (ni bez imena)', jeIste(skup(s.stavke.map(oznaka)), skup(ostalo)) && s.novih === ostalo.length, JSON.stringify(s.stavke.map((x) => [x.vrsta, x.cilj_id === o2.id ? 'o2' : '', x.autor])));

  await spavaj(2500);   // blokada i odblokiranje u 2 s → odnos_prebrzo (M5)
  if (KVAR !== 'bez-blokade') await blok(V, X, false);
  const po = await sanduk(V);
  const bezO2 = po.stavke.filter((x) => x.cilj_id !== o2.id);
  record('poslije odblokiranja stare obavijesti su opet tu', jeIste(skup(bezO2.map(oznaka)), skup(odX.concat(ostalo))), JSON.stringify(bezO2.map((x) => [x.vrsta, x.autor])));
  record('poslije odblokiranja broj i popis se slažu', po.novih === po.stavke.filter((x) => x.novo).length, po.novih + ' / ' + po.stavke.length);
  record('događaj iz vremena blokade (prihvaćanje) ne pojavljuje se naknadno', !po.stavke.some((x) => x.komentar === va2), JSON.stringify(po.stavke.map((x) => x.vrsta)));
}

// ---- 9 brisanje računa ----------------------------------------------------------------------------
async function brisanje() {
  nova('9 brisanje računa aktera');
  const V = await novi('dv'), A = await novi('da'), T = await novi('dt');
  const o = await objava(V, 'del'), vr = await tema(V, 'del-vr'), qa = await tema(A, 'del-qa');
  const a1 = await kom(A, o, 'A komentar');
  const t1 = await kom(T, o, 'T komentar');
  const v1 = await kom(V, vr, 'V pod svojom');
  const a2 = await kom(A, vr, 'A odgovara', v1);
  const va = await kom(V, qa, 'V odgovara A-u');
  await prihvati(A, qa, va);
  await spremi(A, o);
  await ocekuj('kontrola prije brisanja', V, [O('komentar', a1, A), O('komentar', t1, T), O('odgovor', a2, A), O('prihvacen', va, A), O('spremljeno', o.id, null)]);
  const d = await svc('/auth/v1/admin/users/' + A.id, { method: 'DELETE' });
  record('brisanje računa aktera uspijeva', uspjeh(d), opis(d));
  const s = await ocekuj('poslije brisanja aktera', V, [O('komentar', t1, T), O('spremljeno', o.id, null)]);
  record('u tablici nijedan red s obrisanim akterom ni njemu', (await redci('/rest/v1/community_notifications?or=(akter_id.eq.' + A.id + ',user_id.eq.' + A.id + ')&select=id')).length === 0);
  const sp = s.stavke.find((x) => x.vrsta === 'spremljeno');
  opazi('obrisani spremitelj: `spremljeno.broj` ostaje ' + (sp && sp.broj) + ' (red je bez aktera, broj se ne smanjuje; brisao se jedini spremitelj)');
  await kom(V, o, 'V odgovara T-u', t1);
  record('kontrola: T ima obavijest prije brisanja', (await redovi(T)).length === 1);
  const d2 = await svc('/auth/v1/admin/users/' + T.id, { method: 'DELETE' });
  record('brisanje računa primatelja nosi njegove obavijesti', uspjeh(d2) && (await redovi(T)).length === 0, opis(d2));
}

// ---- 10 vidjene -----------------------------------------------------------------------------------
async function vidjeneGrupa() {
  nova('10 vidjene · mikrosekunde · 90 dana');
  const V = await novi('vv'), A = await novi('va'), W = await novi('vw');
  const o = await objava(V), ow = await objava(W);
  const k = [];
  for (let i = 0; i < 3; i++) k.push(await kom(A, o, 'komentar ' + i));
  await kom(A, ow, 'kod W-a');
  const baza = new Date(Date.now() - 3600000).toISOString().slice(0, 19);
  const T1 = baza + '.123456+00:00', T2 = baza + '.123457+00:00', T3 = baza + '.123999+00:00';
  for (const [i, t] of [[0, T1], [1, T2], [2, T3]]) await pomakni('community_notifications', 'comment_id=eq.' + k[i], { created_at: t });
  const p = await popisS(V);
  record('`do` je niz s mikrosekundama, jednak `kad` najnovije', typeof p.do === 'string' && p.do === p.stavke[0].kad && p.do.includes('.123999'), JSON.stringify([p.do, p.stavke.map((x) => x.kad)]));
  record('`kad` svih triju bez gubitka preciznosti', jeIste(p.stavke.map((x) => x.kad.slice(19, 26)), ['.123999', '.123457', '.123456']), JSON.stringify(p.stavke.map((x) => x.kad)));
  const srednji = KVAR === 'do-skraceno' ? p.stavke[2].kad.replace(/\.(\d{3})\d{3}/, '.$1') : p.stavke[2].kad;
  let r = await vidjene(V, srednji);
  record('vidjene(do=najstarija) vraća {novih:2}: mikrosekundu noviju NE gasi', uspjeh(r) && jeIste(r.json, { novih: 2 }), opis(r));
  let q = await popisS(V);
  record('`novo` po stavci: dvije novije nove, najstarija viđena', jeIste(q.stavke.map((x) => x.novo), [true, true, false]), JSON.stringify(q.stavke.map((x) => x.novo)));
  const kW = await brojR(W);
  r = await vidjene(V, null);
  record('p_do null → 22023 neispravno, ništa se ne mijenja', greska(r, '22023', 'neispravno') && (await brojR(V)) === 2, opis(r));
  if (KVAR !== 'bez-vidjenih') { r = await vidjene(V, p.do); record('vidjene(do s prve stranice) gasi broj', uspjeh(r) && jeIste(r.json, { novih: 0 }), opis(r)); }
  else record('vidjene(do s prve stranice) gasi broj', (await brojR(V)) === 0, 'KVAR: poziv preskočen');
  const poslije = await popisS(V);
  record('viđene ostaju na popisu', poslije.stavke.length === 3 && poslije.stavke.every((x) => x.novo === false), JSON.stringify(poslije.stavke.map((x) => x.novo)));
  record('tuđe obavijesti netaknute', kW === 1 && (await brojR(W)) === 1, kW);
  const nova_ = await kom(A, o, 'stigla dok popis stoji');
  r = await vidjene(V, p.do);
  record('obavijest novija od `do` ostaje nova', uspjeh(r) && r.json.novih === 1, opis(r));
  r = await vidjene(V, new Date(Date.now() + 86400000).toISOString());
  record('`do` u budućnosti gasi sve moje, ne tuđe', uspjeh(r) && r.json.novih === 0 && (await brojR(W)) === 1, opis(r));

  const dan = 86400000;
  await pomakni('community_notifications', 'comment_id=eq.' + k[0], { created_at: new Date(Date.now() - 91 * dan).toISOString(), vidjeno: false });
  await pomakni('community_notifications', 'comment_id=eq.' + k[1], { created_at: new Date(Date.now() - 89 * dan).toISOString(), vidjeno: false });
  await pomakni('community_notifications', 'user_id=eq.' + W.id, { created_at: new Date(Date.now() - 91 * dan).toISOString() });
  const s = await sanduk(V);
  record('91 dan: ne prikazuje se i ne broji; 89 dana: da', s.stavke.length === 3 && !s.stavke.some((x) => x.komentar === k[0]) && s.stavke.some((x) => x.komentar === k[1] && x.novo) && s.novih === 1, JSON.stringify([s.novih, s.stavke.length]));
  record('prije poziva `vidjene` stari red još postoji', (await redovi(V)).length === 4, (await redovi(V)).length);
  r = await vidjene(V, '2000-01-01T00:00:00Z');
  record('poslije `vidjene` stari red je obrisan, noviji ostaju', uspjeh(r) && (await redovi(V)).length === 3 && !(await redovi(V)).some((x) => x.comment_id === k[0]), (await redovi(V)).length);
  record('`do` prije svega ne gasi ništa', uspjeh(r) && r.json.novih === 1 && nova_.length > 0, opis(r));
  record('tuđi stari red se ne briše', (await redovi(W)).length === 1);
  const prazno = await popisS(W);
  record('prazan popis: {od:0, ima:false, do:null, stavke:[]}', jeIste(prazno, { od: 0, ima: false, do: null, stavke: [] }), JSON.stringify(prazno));
}

// ---- 11 straničenje -------------------------------------------------------------------------------
async function stranice() {
  nova('11 straničenje i granica 100');
  const V = await novi('sw'), A = await novi('sx');
  const o = await objava(V);
  const umetniK = (n, od) => umetni('community_comments', Array.from({ length: n }, (_, i) => ({ post_id: o.id, author_id: A.id, tekst: 'str ' + (od + i), created_at: vrijeme() })));
  await umetniK(45, 0);
  const sve = await redovi(V);
  record('kontrola: 45 redova u tablici', sve.length === 45, sve.length);
  const baza = Date.now() - 48 * 3600000;
  for (let i = 0; i < sve.length; i++) await pomakni('community_notifications', 'id=eq.' + sve[i].id, { created_at: new Date(baza - Math.floor(i / 4) * 60000).toISOString() });   // po 4 dijele vrijeme
  const ocekivano = (await redovi(V)).map((x) => x.id);
  const str = [];
  for (const od of [0, 20, 40]) str.push(await popisS(V, od));
  const spoj = str.flatMap((p) => p.stavke.map((x) => x.id));
  record('stranice 20+20+5; ima = true,true,false; od = offset', jeIste(str.map((p) => p.stavke.length), [20, 20, 5]) && jeIste(str.map((p) => p.ima), [true, true, false]) && jeIste(str.map((p) => p.od), [0, 20, 40]),
    JSON.stringify(str.map((p) => [p.od, p.stavke.length, p.ima])));
  record('spojeno = svih 45, bez ponavljanja, po vremenu silazno pa id', new Set(spoj).size === 45 && jeIste(spoj, ocekivano), spoj.length + '/' + new Set(spoj).size);
  const rub = await popisS(V, 25), iza = await popisS(V, 45), neg = await popisS(V, -5);
  record('točno 20 preostalih (offset 25) → ima=false', rub.stavke.length === 20 && rub.ima === false, rub.stavke.length + ' ' + rub.ima);
  record('offset iza kraja → prazno, ima=false, do=null', iza.stavke.length === 0 && iza.ima === false && iza.do === null, JSON.stringify(iza));
  record('negativan offset → 0', neg.od === 0 && jeIste(neg.stavke.map((x) => x.id), ocekivano.slice(0, 20)), neg.od);
  const g = await rpc(V.jwt, 'obavijesti_popis', { p_offset: 10001 });
  record('offset 10001 → 22023 neispravno', greska(g, '22023', 'neispravno'), opis(g));
  record('broj = 45', (await brojR(V)) === 45);
  await umetniK(60, 45);
  record('kontrola: 105 nepročitanih redova', (await redci('/rest/v1/community_notifications?user_id=eq.' + V.id + '&vidjeno=is.false&select=id')).length === 105);
  record('broj ograničen na 100', (await brojR(V)) === 100, await brojR(V));
  const zadnja = await popisS(V, 100);
  record('popis iza 100. i dalje ide (5 stavki)', zadnja.stavke.length === 5 && zadnja.ima === false, zadnja.stavke.length);
}

// ---- 12 usporedno ---------------------------------------------------------------------------------
async function usporedno() {
  nova('12 usporedno spremanje');
  const V = await novi('uv');
  const ljudi = [];
  for (let i = 0; i < 5; i++) ljudi.push(await novi('u' + i));
  const police = [];
  for (const k of ljudi) police.push(await polica(k));
  for (let runda = 1; runda <= 3; runda++) {
    const o = await objava(V, 'utrka' + runda);
    const tko = KVAR === 'jedan-spremitelj' ? ljudi.map(() => 0) : ljudi.map((_, i) => i);
    const rez = await Promise.all(tko.map((i) => spremiR(ljudi[i], o, police[i])));
    record('runda ' + runda + ': svih 5 poziva uspjelo', rez.every(uspjeh), rez.filter((r) => !uspjeh(r)).map(opis).join(' | '));
    const r = await redci('/rest/v1/community_notifications?post_id=eq.' + o.id + '&select=broj,vrsta,vidjeno');
    record('runda ' + runda + ': jedan red, broj = 5', r.length === 1 && r[0].broj === 5 && r[0].vrsta === 'spremljeno', JSON.stringify(r));
  }
  const o = await objava(V, 'dvoklik');
  const rez = await Promise.all([0, 1, 2, 3, 4].map(() => spremiR(ljudi[0], o, police[0])));
  const r = await redci('/rest/v1/community_notifications?post_id=eq.' + o.id + '&select=broj');
  record('ista osoba 5 puta istodobno → broj 1', rez.every(uspjeh) && r.length === 1 && r[0].broj === 1, JSON.stringify(r) + ' ' + rez.filter((x) => !uspjeh(x)).map(opis).join(' | '));
}

async function identitet() {
  nova('13 bez tuđeg identiteta');
  if (KVAR === 'curenje') javni.push({ ime: 'kvar', tekst: '{"user_id":"' + stanje.korisnici[0] + '"}' });
  const sve = javni.map((x) => x.tekst).join('\n').toLowerCase();
  const imena = new Set(javni.map((x) => x.ime));
  record('kontrola: pretraženo je ' + javni.length + ' odgovora, među njima sva tri nova RPC-a',
    ['obavijesti_broj', 'obavijesti_popis', 'obavijesti_vidjene'].every((i) => imena.has(i)) && stanje.nadimci.some((n) => sve.includes(n)));
  const izvor = (uvjet) => [...new Set(javni.filter((x) => uvjet(x.tekst.toLowerCase())).map((x) => x.ime))].join(',');
  const curi = stanje.korisnici.concat(stanje.mailovi).filter((x) => sve.includes(x.toLowerCase()));
  record('nijedan id ni mail od ' + stanje.korisnici.length + ' testnih računa ni u jednom odgovoru', curi.length === 0, izvor((t) => curi.some((c) => t.includes(c.toLowerCase()))));
  const kljuc = sve.match(/"(user_id|author_id|akter_id|owner_id|blocker_id|blocked_id)"\s*:/);
  record('nijedan odgovor nema ključ s tuđim id-em', !kljuc, kljuc && kljuc[1] + ' u ' + izvor((t) => t.includes(kljuc[0])));
}

// ---- čišćenje -------------------------------------------------------------------------------------
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  await d('/rest/v1/community_threads?subject_id=eq.' + S);
  await d('/rest/v1/community_posts?subject_id=eq.' + S);
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=eq.' + S);
}
async function pometenost() {
  nova('14 pometenost');
  await pometi();
  const prazno = async (n, put) => { const r = await svc(put); record(n, Array.isArray(r.json) && r.json.length === 0, opis(r)); };
  await prazno('nema testnih objava', '/rest/v1/community_posts?subject_id=eq.' + S + '&select=id');
  await prazno('nema testnih rasprava', '/rest/v1/community_threads?subject_id=eq.' + S + '&select=id');
  await prazno('testni predmet obrisan', '/rest/v1/community_subjects?subject_id=eq.' + S + '&select=subject_id');
  if (stanje.korisnici.length) {
    const u = inUpit(stanje.korisnici);
    await prazno('nema obavijesti testnih korisnika', '/rest/v1/community_notifications?user_id=' + u + '&select=id');
    await prazno('nema spremanja testnih korisnika', '/rest/v1/community_saves?user_id=' + u + '&select=id');
  }
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  record('svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', stanje.korisnici.length > 0 && ostalo === 0, ostalo + ' ostalo');
}

async function glavno() {
  console.log('\n=== mreža M7: obavijesti (STAGING), predmet ' + S + (KVAR ? ' · ⚠️ KVAR=' + KVAR + ' (mora pasti)' : '') + ' ===');
  await umetni('community_subjects', [{ subject_id: S }]);
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) admin = await prijava(em, pw);
  const G = [['1', ovlasti], ['2', () => komentari('2 komentari pod objavom', objava)], ['3', () => komentari('3 komentari pod raspravom', tema)],
    ['4', prihvacanje], ['5', spremanje], ['6', nestajanjeKomentara], ['7', nestajanjeCilja], ['8', blokada], ['9', brisanje],
    ['10', vidjeneGrupa], ['11', stranice], ['12', usporedno], ['13', identitet]];
  for (const [n, g] of G) {
    if (SAMO.length && !SAMO.includes(n)) continue;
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
  const sum = { ok: 0, pal: 0 };
  for (const [n, g] of [...grupe].sort((a, z) => parseFloat(a[0]) - parseFloat(z[0]))) {
    console.log('  ' + n.padEnd(46) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + opazanja.join('\n  • '));
  if (preskoceni.length) console.log('\nPreskočeno:\n  • ' + preskoceni.join('\n  • '));
  if (pali.length) console.log('\nPalo:\n  • ' + pali.join('\n  • '));
  console.log('\ndotaknuto tvrdnji: ' + (sum.ok + sum.pal) + ' (+ ' + preskoceni.length + ' zamjenskih/preskočenih)');
  console.log(`${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${preskoceni.length}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
