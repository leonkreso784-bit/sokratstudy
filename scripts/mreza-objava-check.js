/* eslint-disable no-console */
// ===== MREŽA 2/1 + 2/2 — baza objava i slike u objavi, kroz pravi put (PostgREST + Storage + JWT) =====
// Pokreni: `npm run test:mreza-objava`   (supabase/m2-objave.sql mora biti primijenjen)
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmet `zz-test-<hex>` pometu se u `finally` i na prekid. Zajednički admin račun
//    (STAGING_TEST_ADMIN_*) se samo PRIJAVLJUJE i zove `admin_*` nad objavama jednokratnih korisnika.
//
// GRANICE: brana „5 novih objava u 24 h" (račun stariji od 7 dana) i objava s poveznicama sa starog
// računa (`ima_poveznice=true` kroz RPC; samu funkciju mjerimo servisnim ključem) se NE mjere (`auth.users.created_at` se ne da mijenjati REST-om). Obrnuta provjera nad SQL-om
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
let grupa = '?';
const red = () => { if (!grupe.has(grupa)) grupe.set(grupa, { pal: 0, ok: 0, skip: 0 }); return grupe.get(grupa); };
const nova = (ime) => { grupa = ime; console.log('\n— ' + ime); red(); };
const tvrdi = (uvjet, ime, detalj) => {
  if (uvjet) { red().ok++; console.log('  ✅ ' + ime); }
  else { red().pal++; console.log('  ❌ ' + ime + (detalj ? '  → ' + String(detalj).slice(0, 400) : '')); }
  return !!uvjet;
};
const preskoci = (ime, razlog) => { red().skip++; console.log('  ⏭️  ' + ime + ' preskočeno: ' + razlog); };
const opazanja = [];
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
const javni = [];   // sirovi tekstovi svih odgovora popisa/čitanja/mojih/admina (grupa 3)
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (['zajednica_popis', 'objava_citaj', 'moje_objave', 'admin_prijave'].includes(ime)) javni.push({ ime, tekst: r.tekst });
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
/** Poslovna greška: SQLSTATE i ime poruke — oboje. */
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const odbija = (r, kod, ime, sto) => tvrdi(greska(r, kod, ime), sto + ' → ' + ime + ' (' + kod + ')', opis(r));

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const PREDMET = 'zz-test-' + hex(5);
const stanje = { korisnici: [], nadimci: [], objave: [] };
const BUCKET = 'node-images';

async function novi(oznaka, { nadimak = true } = {}) {
  const k = await so.noviKorisnik({ prefiks: 'mreza-' + oznaka });
  stanje.korisnici.push(k.id);
  k.jwt = await so.prijava(k.email, k.password);
  if (nadimak) {
    k.nadimak = 'mz' + hex(5);
    const r = await rpc(k.jwt, 'set_profile_handle', { p_handle: k.nadimak });
    if (!uspjeh(r)) throw new Error('set_profile_handle ' + opis(r));
    stanje.nadimci.push(k.nadimak);
  }
  return k;
}
async function cvor(k, ime, kind = 'study') {
  const r = await rpc(k.jwt, 'create_node', { p_parent: null, p_kind: kind, p_name: ime });
  if (!uspjeh(r)) throw new Error('create_node ' + opis(r));
  return r.json;
}
async function upisi(k, node, payload) {
  const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + node + '&select=version', { headers: zaglavlja(k.jwt) });
  const r = await rpc(k.jwt, 'publish_node', { p_node_id: node, p_payload: payload, p_base_version: v.json[0].version });
  if (!uspjeh(r)) throw new Error('publish_node ' + opis(r));
}
async function materijal(k, ime, payload) {
  const id = await cvor(k, ime);
  if (payload) await upisi(k, id, payload);
  return id;
}
async function objavi(k, node, extra) {
  const r = await rpc(k.jwt, 'objavi_materijal', Object.assign({ p_node: node, p_subject: PREDMET }, extra));
  if (r.json && r.json.id && !stanje.objave.includes(r.json.id)) stanje.objave.push(r.json.id);
  return r;
}
/** Kao `objavi`, ali pad je kvar pripreme — bez objave sljedeće tvrdnje ne mjere ništa. */
async function objaviMora(k, node, extra) {
  const r = await objavi(k, node, extra);
  if (!uspjeh(r)) throw new Error('priprema: objavi_materijal ' + opis(r));
  return r.json;
}
const pomakni = (post, stupac, msUnatrag) => svc('/rest/v1/community_posts?id=eq.' + post, {
  method: 'PATCH', body: JSON.stringify({ [stupac]: new Date(Date.now() - msUnatrag).toISOString() })
});

const odlomak = (id, text) => ({ id, type: 'paragraph', text });
/** 2 lekcije · 3 kartice · 1 pitanje · 1 dopuna · 3 bloka */
function gradivo(oznaka) {
  const kartica = (id) => ({ id, question: 'Pojam ' + id + ' ' + oznaka, answer: 'Objašnjenje' });
  return {
    schemaVersion: 2,
    prva: {
      name: 'Prva ' + oznaka,
      flashcards: [kartica('k1'), kartica('k2')],
      quiz: [{ id: 'q1', question: 'Pitanje?', options: ['da', 'ne'], correct: 0 }],
      fillBlanks: [{ id: 'f1', sentence: 'Ovo je ___ rečenica', answer: 'probna' }],
      learn: { title: 'Učenje', blocks: [{ id: 'b1', type: 'heading', level: 2, text: 'Naslov' }, odlomak('b2', 'Tekst ' + oznaka), odlomak('b3', 'Još teksta')] }
    },
    druga: { name: 'Druga', flashcards: [kartica('k3')] }
  };
}
const BROJKE = { lekcija: 2, kartica: 3, pitanja: 1, dopuna: 1, blokova: 3 };
const sPoveznicom = (href) => ({ prva: { name: 'P', learn: { blocks: [odlomak('b1', [href ? { text: 'veza', href } : { text: 'veza' }])] } } });

// ---- Storage (kalup: storage-check.js) ------------------------------------------------------------
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const putanjaSlike = (k, node) => k.id + '/' + node + '/' + crypto.randomUUID() + '.png';
async function upload(k, put) {
  const r = await so.http('/storage/v1/object/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(k.jwt, { 'Content-Type': 'image/png' }), body: PNG });
  if (r.status !== 200) throw new Error('upload ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
async function potpisi(tok, put, expiresIn = 600) {
  const r = await zahtjev('/storage/v1/object/sign/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ expiresIn }) });
  return { status: r.status, tekst: r.tekst.slice(0, 200), url: r.status === 200 && r.json && r.json.signedURL ? '/storage/v1' + r.json.signedURL : null };
}
/** GET potpisanog URL-a BEZ ijednog zaglavlja; `ista` = vraćeni su bajtovi slike. */
async function dohvati(url) {
  if (!url) return { status: 0, ista: false };
  const r = await so.http(url, { method: 'GET' });
  const b = Buffer.from(await r.arrayBuffer());
  return { status: r.status, ista: r.status === 200 && b.equals(PNG) };
}
async function listaj(tok, prefix) {
  const r = await zahtjev('/storage/v1/object/list/' + BUCKET, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ prefix, limit: 100 }) });
  return { status: r.status, imena: Array.isArray(r.json) ? r.json.map((x) => x.name) : null, tekst: r.tekst.slice(0, 200) };
}
/** Sve putanje u korisnikovom prefiksu, servisnim ključem. */
async function sveSlike(uid) {
  const list = async (prefix) => (await svc('/storage/v1/object/list/' + BUCKET, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) })).json || [];
  const van = [];
  for (const m of await list(uid)) {
    if (m.id) van.push(uid + '/' + m.name);
    else for (const f of await list(uid + '/' + m.name)) van.push(uid + '/' + m.name + '/' + f.name);
  }
  return van;
}
const slikaBlokovi = (putanje, tekst = 'sa slikom') => ({
  prva: { name: 'Slike', learn: { blocks: [odlomak('t1', tekst)].concat(putanje.map((p, i) => ({ id: 's' + i, type: 'image', src: 'node-img:' + p }))) } }
});
const slikeObjave = async (post) => (await redci('/rest/v1/community_post_images?post_id=eq.' + post + '&select=path')).map((q) => q.path).sort();

/** Materijal s jednom pravom slikom, objavljen. */
async function objavaSaSlikom(oznaka) {
  const k = await novi(oznaka);
  const node = await materijal(k, 'Materijal ' + oznaka);
  const put = putanjaSlike(k, node);
  await upload(k, put);
  await upisi(k, node, slikaBlokovi([put]));
  const o = await objaviMora(k, node);
  return { k, node, put, post: o.id };
}

async function slike(B, admin) {
  nova('14 slike (2/2)');
  const S = await novi('s');
  const node = await materijal(S, 'Materijal sa slikom');
  const put = putanjaSlike(S, node), privatna = putanjaSlike(S, node);
  await upload(S, put);
  await upload(S, privatna);
  await upisi(S, node, slikaBlokovi([put]));
  tvrdi(!(await potpisi(B.jwt, put)).url && !(await potpisi(so.ANON, put)).url, 'prije objave: anon i B ne mogu potpisati');
  const o = await objavi(S, node);
  tvrdi(uspjeh(o) && o.json.nova === true, 'materijal sa slikom se objavi', opis(o));
  if (!o.json || !o.json.id) { tvrdi(false, 'bez objave sa slikom nema daljnjih tvrdnji'); return; }
  const post = o.json.id;
  tvrdi(isDeepStrictEqual(await slikeObjave(post), [put]), 'community_post_images: točno ta putanja', JSON.stringify(await slikeObjave(post)));

  const ime = (p) => p.split('/').pop();
  const citaci = [['anon', so.ANON], ['B', B.jwt]];
  for (const [tko, tok] of citaci) {
    const p = await potpisi(tok, put);
    const g = await dohvati(p.url);
    tvrdi(!!p.url, tko + ': potpisani URL objavljene slike', p.status + ' ' + p.tekst);
    tvrdi(g.status === 200 && g.ista, tko + ': GET potpisanog URL-a vraća bajtove slike', 'GET ' + g.status);
    const n = await potpisi(tok, privatna);
    tvrdi(!n.url && n.status >= 400, tko + ': NEOBJAVLJENA slika se ne da potpisati', n.status + ' ' + n.tekst);
    const l = await listaj(tok, S.id + '/' + node);
    console.log('     ' + tko + ' list(<autor>/<materijal>) → HTTP ' + l.status + ', ' + (l.imena ? l.imena.length + ' stavki' : l.tekst));
    tvrdi(!!l.imena && l.imena.includes(ime(put)) && !l.imena.includes(ime(privatna)), tko + ': list vidi objavljenu, NE vidi neobjavljenu', JSON.stringify(l.imena) + ' ' + l.tekst);
    const korijen = await listaj(tok, '');
    if (korijen.imena && korijen.imena.includes(S.id)) opazi(tko + ': list("") nabraja prefikse (user_id) autora s objavljenom slikom (' + korijen.imena.length + ' prefiksa) — objavljene slike se mogu nabrojati bez znanja objave');
  }
  const vlasnik = await potpisi(S.jwt, privatna);
  tvrdi(!!vlasnik.url, 'kontrola: autor svoju neobjavljenu sliku potpisuje (objekt postoji)', vlasnik.status + ' ' + vlasnik.tekst);
  const j1 = await svc('/rest/v1/rpc/_mreza_slika_javna', { method: 'POST', body: JSON.stringify({ p_name: put }) });
  const j2 = await rpc(so.ANON, '_mreza_slika_javna', { p_name: privatna });
  tvrdi(j1.json === true && j2.json === false, '_mreza_slika_javna: objavljena true, neobjavljena false (anon)', opis(j1) + ' | ' + opis(j2));
  const del = await zahtjev('/storage/v1/object/' + BUCKET + '/' + put, { method: 'DELETE', headers: { apikey: so.ANON, Authorization: 'Bearer ' + B.jwt } });
  const ups = await so.http('/storage/v1/object/' + BUCKET + '/' + put, { method: 'PUT', headers: zaglavlja(B.jwt, { 'Content-Type': 'image/png' }), body: PNG });
  tvrdi(!uspjeh(del) && ups.status >= 400 && (await sveSlike(S.id)).includes(put), 'B objavljenu sliku ne može obrisati ni prepisati', del.status + ' / ' + ups.status);
  const l9 = await rpc(so.ANON, 'zajednica_popis', { p_subject: PREDMET });
  const c9 = await rpc(so.ANON, 'objava_citaj', { p_id: post });
  tvrdi(uspjeh(l9) && !l9.tekst.includes(S.id), 'popis ne nosi user_id autora sa slikom', opis(l9));
  tvrdi(uspjeh(c9) && c9.tekst.includes(S.id), 'objava_citaj sa slikom nosi user_id u putanji (dokumentirana iznimka)', opis(c9));

  const ai = await so.oauthToken(B.jwt);
  const za = await potpisi(ai.token, put);
  const zb = await potpisi(B.jwt, put);
  tvrdi(ai.claims.role === 'mcp_klijent' && !za.url && za.status >= 400 && !!zb.url, 'AI-token (B) ne može potpisati ni objavljenu; običan B može', za.status + ' ' + za.tekst + ' | ' + zb.status);

  // ---- tuđa i nepostojeća slika
  const T = await novi('t');
  const tuda = await materijal(T, 'Tuđa slika');
  const pu = await rpc(T.jwt, 'publish_node', { p_node_id: tuda, p_payload: slikaBlokovi([privatna]), p_base_version: 1 });
  console.log('     publish_node s tuđom node-img: putanjom → HTTP ' + pu.status + (uspjeh(pu) ? ' (prima ju; brana je tek na objavi)' : ' ' + pu.tekst));
  if (!uspjeh(pu)) await svc('/rest/v1/node_content?node_id=eq.' + tuda, { method: 'PATCH', body: JSON.stringify({ payload: slikaBlokovi([privatna]) }) });
  odbija(await objavi(T, tuda), '42501', 'objava_slike', 'tuđa (privatna) slika');
  tvrdi(!(await potpisi(so.ANON, privatna)).url && !(await potpisi(T.jwt, privatna)).url, 'tuđa privatna slika NIJE postala čitljiva (anon ni prisvajač)');
  const nema = await materijal(T, 'Nema slike');
  await upisi(T, nema, slikaBlokovi([putanjaSlike(T, nema)]));
  odbija(await objavi(T, nema), '22023', 'objava_slike', 'nepostojeća slika u vlastitom prefiksu');
  tvrdi((await redci('/rest/v1/community_posts?author_id=eq.' + T.id + '&select=id')).length === 0, 'odbijena objava ne ostavlja red (transakcija se vraća)');

  // ---- granica 40
  const X = await novi('x');
  const xn = await materijal(X, '41 slika');
  const puts = Array.from({ length: 41 }, () => putanjaSlike(X, xn));
  for (let i = 0; i < puts.length; i += 8) await Promise.all(puts.slice(i, i + 8).map((p) => upload(X, p)));
  await upisi(X, xn, slikaBlokovi(puts));
  const r41 = await objavi(X, xn);
  tvrdi(greska(r41, '22023', 'objava_slike') && r41.json.message.includes('najviše 40'), '41 prava slika → objava_slike (granica 40)', opis(r41));
  await upisi(X, xn, slikaBlokovi(puts.slice(0, 40)));
  const r40 = await objavi(X, xn);
  tvrdi(uspjeh(r40) && (await slikeObjave(r40.json.id)).length === 40, 'kontrola: 40 slika prolazi, 40 redaka', opis(r40));

  // ---- nova verzija bez slike
  await upisi(S, node, slikaBlokovi([], 'sada bez slike'));
  await pomakni(post, 'updated_at', 5 * 60000);
  const v2 = await objavi(S, node);
  tvrdi(uspjeh(v2) && v2.json.verzija === 2 && (await slikeObjave(post)).length === 0, 'nova verzija BEZ slike → community_post_images prazan', opis(v2));
  for (const [tko, tok] of citaci) {
    const p = await potpisi(tok, put);
    tvrdi(!p.url && p.status >= 400, tko + ': slika više nije čitljiva', p.status + ' ' + p.tekst);
  }
  await upisi(S, node, slikaBlokovi([putanjaSlike(S, node)]));
  await pomakni(post, 'updated_at', 5 * 60000);
  odbija(await objavi(S, node), '22023', 'objava_slike', 'nova verzija s nepostojećom slikom');
  const ostala = await rpc(so.ANON, 'objava_citaj', { p_id: post });
  tvrdi(uspjeh(ostala) && ostala.json.verzija === 2, 'odbijena nova verzija ostavlja staru netaknutu', opis(ostala));
  await upisi(S, node, slikaBlokovi([put]));
  const v3 = await objavi(S, node);
  tvrdi(uspjeh(v3) && v3.json.verzija === 3 && isDeepStrictEqual(await slikeObjave(post), [put]), 'slika vraćena u verziji 3', opis(v3));

  // ---- autor obriše materijal (nije povlačenje)
  const dn = await rpc(S.jwt, 'delete_node', { p_id: node });
  const poslije = await rpc(so.ANON, 'objava_citaj', { p_id: post });
  if (uspjeh(dn) && uspjeh(poslije) && (await potpisi(so.ANON, put)).url) opazi('autor obriše materijal (delete_node) → objava ostaje živa i slika čitljiva; gasi ju samo povuci_objavu');

  // ---- povlačenje; potpisi izdani PRIJE
  const stari = await potpisi(B.jwt, put, 600);
  const dugi = await potpisi(so.ANON, put, 315360000);   // ne dohvaća se prije povlačenja (bez predmemorije)
  const pov = await rpc(S.jwt, 'povuci_objavu', { p_id: post });
  tvrdi(uspjeh(pov) && (await slikeObjave(post)).length === 0, 'povuci_objavu → community_post_images prazan', opis(pov));
  for (const [tko, tok] of citaci) {
    const p = await potpisi(tok, put);
    tvrdi(!p.url && p.status >= 400, tko + ': poslije povlačenja ne može potpisati', p.status + ' ' + p.tekst);
  }
  await cinjenica('povlačenja', stari, dugi);

  // ---- uklanjanje
  if (!admin) preskoci('uklanjanje objave sa slikom', 'nema admin računa');
  else {
    const U = await objavaSaSlikom('u');
    const s1 = await potpisi(B.jwt, U.put, 600);
    const s2 = await potpisi(so.ANON, U.put, 315360000);
    tvrdi(!!s1.url && !!s2.url, 'priprema: druga objava sa slikom je čitljiva');
    const uk = await rpc(admin, 'admin_rijesi_prijave', { p_objava: U.post, p_odluka: 'ukloni', p_razlog: 'Probno uklanjanje slike' });
    tvrdi(uspjeh(uk) && (await slikeObjave(U.post)).length === 0, 'admin ukloni → community_post_images prazan', opis(uk));
    for (const [tko, tok] of citaci) {
      const p = await potpisi(tok, U.put);
      tvrdi(!p.url && p.status >= 400, tko + ': poslije uklanjanja ne može potpisati', p.status + ' ' + p.tekst);
    }
    await cinjenica('uklanjanja', s1, s2);
  }

  // ---- brisanje računa kroz Edge delete-account
  const V = await objavaSaSlikom('v');
  const sv = await potpisi(so.ANON, V.put);
  tvrdi(!!sv.url, 'priprema: slika autora koji će se obrisati je čitljiva', sv.status + ' ' + sv.tekst);
  const del2 = await zahtjev('/functions/v1/delete-account', { method: 'POST', headers: zaglavlja(V.k.jwt), body: '{}' });
  tvrdi(del2.status === 200 && del2.json && del2.json.ok === true && del2.json.removedImages >= 1, 'delete-account → ok, slike uklonjene', opis(del2));
  tvrdi((await redci('/rest/v1/community_posts?id=eq.' + V.post + '&select=id')).length === 0 && (await slikeObjave(V.post)).length === 0, 'objava i redci slika su nestali');
  const obj = await so.http('/storage/v1/object/' + BUCKET + '/' + V.put, { headers: so.svcHeaders() });
  tvrdi(obj.status >= 400 && (await sveSlike(V.k.id)).length === 0, 'objekt u Storageu je nestao (servisni ključ)', String(obj.status));
  tvrdi(!(await potpisi(so.ANON, V.put)).url, 'novi potpis se više ne da izdati');
  const sg = await dohvati(sv.url);                 // izdan prije brisanja, dosad nedohvaćen
  tvrdi(sg.status >= 400, 'potpis izdan prije brisanja više ne vraća sliku (objekta nema)', 'GET ' + sg.status);
}

/** Već izdan potpis: činjenica, ne tvrdnja (potpis vrijedi do isteka). */
async function cinjenica(cega, kratki, dugi) {
  const a = await dohvati(kratki.url), b = await dohvati(dugi.url);
  let godina = '?';
  try { const t = JSON.parse(Buffer.from(dugi.url.split('token=')[1].split('.')[1], 'base64url').toString()); godina = ((t.exp - t.iat) / 31536000).toFixed(1); } catch (e) { /* nije JWT */ }
  opazi('potpis izdan PRIJE ' + cega + ': GET poslije → ' + a.status + (a.ista ? ' (slika se i dalje dobiva)' : '') +
    ' · anon je sam sebi izdao potpis na ' + godina + ' god. → GET poslije ' + b.status + (b.ista ? ' (slika se i dalje dobiva)' : ''));
}

// ---- tvrdnje --------------------------------------------------------------------------------------
async function glavno() {
  console.log('\n=== mreža: baza objava (STAGING), predmet ' + PREDMET + ' ===');
  const s = await svc('/rest/v1/community_subjects', { method: 'POST', body: JSON.stringify({ subject_id: PREDMET }) });
  if (!uspjeh(s)) throw new Error('upis predmeta: ' + opis(s));

  let admin = null;
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) {
    admin = await so.prijava(em, pw);
    const ja = await rpc(admin, 'is_admin');
    if (ja.json !== true) throw new Error('STAGING_TEST_ADMIN nije is_admin(): ' + opis(ja));
  }

  const A = await novi('a'), B = await novi('b'), C = await novi('c', { nadimak: false });
  const matA = await materijal(A, 'Materijal A', gradivo('v1'));

  // ================= 2 OBJAVA =================
  nova('2 objava');
  const o1 = await objavi(A, matA, { p_opis: '  Kratak opis  ' });
  tvrdi(uspjeh(o1) && o1.json.verzija === 1 && o1.json.nova === true && !!o1.json.id, 'A objavi → {id, verzija:1, nova:true}', opis(o1));
  if (!o1.json || !o1.json.id) throw new Error('bez objave nema daljnjih tvrdnji');
  const P = o1.json.id;
  for (const [tko, tok, moja] of [['anon', so.ANON, false], ['B', B.jwt, false], ['A', A.jwt, true]]) {
    const l = await rpc(tok, 'zajednica_popis', { p_subject: PREDMET });
    const x = l.json && l.json.objave && l.json.objave.find((q) => q.id === P);
    tvrdi(uspjeh(l) && x && l.json.ukupno === 1 && x.autor === A.nadimak && x.moja === moja && x.opis === 'Kratak opis' && !('payload' in x),
      'popis (' + tko + '): autor = nadimak, moja=' + moja + ', bez sadržaja', opis(l));
    tvrdi(!!x && isDeepStrictEqual(x.brojke, BROJKE), 'popis (' + tko + '): brojke točne', x && JSON.stringify(x.brojke));
  }
  const c1 = await rpc(so.ANON, 'objava_citaj', { p_id: P });
  const izvor = await redci('/rest/v1/node_content?node_id=eq.' + matA + '&select=payload');
  tvrdi(uspjeh(c1) && c1.json.stanje === 'ziva' && isDeepStrictEqual(c1.json.payload, izvor[0].payload) && c1.json.ima_poveznice === false,
    'objava_citaj (anon): payload jednak materijalu', opis(c1));

  // ================= 4 SNIMKA =================
  nova('4 snimka');
  await upisi(A, matA, gradivo('v2'));
  const c2 = await rpc(B.jwt, 'objava_citaj', { p_id: P });
  tvrdi(uspjeh(c2) && isDeepStrictEqual(c2.json.payload, izvor[0].payload), 'izmjena materijala ne mijenja objavu', opis(c2));
  odbija(await objavi(A, matA), '53400', 'objava_limit', 'ponovna objava unutar 60 s');
  const pm = await pomakni(P, 'updated_at', 5 * 60000);
  tvrdi(uspjeh(pm), 'priprema: updated_at pomaknut 5 min unatrag', opis(pm));
  const o2 = await objavi(A, matA, { p_opis: 'Drugi opis' });
  tvrdi(uspjeh(o2) && o2.json.verzija === 2 && o2.json.nova === false && o2.json.id === P, 'poslije 60 s → {verzija:2, nova:false}, isti id', opis(o2));
  const c3 = await rpc(so.ANON, 'objava_citaj', { p_id: P });
  tvrdi(uspjeh(c3) && c3.json.verzija === 2 && c3.json.opis === 'Drugi opis' && JSON.stringify(c3.json.payload).includes('Tekst v2'), 'sadržaj je nov', opis(c3));

  // ================= 5 ODBIJANJA =================
  nova('5 odbijanja objave');
  const matC = await materijal(C, 'Materijal C', gradivo('c'));
  odbija(await objavi(C, matC), '42501', 'objava_nadimak', 'C bez nadimka');
  odbija(await objavi(B, matA), 'P0001', 'node_denied', 'B objavljuje A-ov čvor');
  odbija(await objavi(A, await cvor(A, 'Polica A', 'folder')), '22023', 'objava_nije_materijal', 'polica umjesto materijala');
  const np = await rpc(A.jwt, 'objavi_materijal', { p_node: matA, p_subject: 'zz-nema-' + hex(4) });
  odbija(np, '22023', 'objava_predmet', 'nepoznat predmet');
  odbija(await objavi(A, await materijal(A, 'Tek stvoren')), '22023', 'objava_prazna', 'tek stvoren materijal (payload {})');
  odbija(await objavi(A, await materijal(A, 'Samo lekcija', { prva: { name: 'Prazna' } })), '22023', 'objava_prazna', 'lekcija bez ijedne stavke');
  odbija(await objavi(A, matA, { p_opis: 'x'.repeat(301) }), '22023', 'objava_opis', 'opis od 301 znaka');
  const D = await novi('d');
  const matD = await materijal(D, 'Materijal D', sPoveznicom('https://primjer.invalid/a'));
  odbija(await objavi(D, matD), '42501', 'objava_poveznice', 'novi račun s https poveznicom');
  await upisi(D, matD, sPoveznicom(null));
  const od = await objavi(D, matD);
  tvrdi(uspjeh(od) && od.json.nova === true, 'kontrola: isti payload BEZ poveznice prolazi', opis(od));
  if (!od.json || !od.json.id) throw new Error('bez objave D nema daljnjih tvrdnji');
  const PD = od.json.id;
  // poveznice: jedan novi račun smije ih probati sve, jer odbijena objava ne troši dnevnu branu
  const F = await novi('f');
  const VANJSKE = ['//primjer.invalid/x', '\\\\primjer.invalid\\x', '/\\primjer.invalid', ' //primjer.invalid/x', 'HTTPS://primjer.invalid/a', 'mailto:netko@primjer.invalid', 'javascript:alert(1)', 'stranica.html'];
  for (const href of VANJSKE) {
    const fn = await svc('/rest/v1/rpc/_mreza_vanjske_poveznice', { method: 'POST', body: JSON.stringify({ p: sPoveznicom(href) }) });
    tvrdi(fn.json === true, 'zastavica: ' + JSON.stringify(href) + ' je vanjska', opis(fn));
    const node = await materijal(F, 'Materijal F');
    const pn = await rpc(F.jwt, 'publish_node', { p_node_id: node, p_payload: sPoveznicom(href), p_base_version: 1 });
    if (uspjeh(pn)) odbija(await objavi(F, node), '42501', 'objava_poveznice', 'novi račun, ' + JSON.stringify(href));
    else {
      console.log('     ' + JSON.stringify(href) + ': publish_node ga ne prima → ' + pn.status + ' ' + (pn.json && pn.json.message.slice(0, 90)));
      await svc('/rest/v1/node_content?node_id=eq.' + node, { method: 'PATCH', body: JSON.stringify({ payload: sPoveznicom(href) }) });
      const r = await objavi(F, node);
      tvrdi(greska(r, '22023', 'sadrzaj_neispravan'), 'novi račun, ' + JSON.stringify(href) + ' (upisan servisnim ključem) → objava staje na profilu', opis(r));
    }
  }
  for (const href of ['#sidro', '/put', '/']) {
    const fn = await svc('/rest/v1/rpc/_mreza_vanjske_poveznice', { method: 'POST', body: JSON.stringify({ p: sPoveznicom(href) }) });
    tvrdi(fn.json === false, 'zastavica: ' + JSON.stringify(href) + ' NIJE vanjska', opis(fn));
    const I = await novi('i');
    const ri = await objavi(I, await materijal(I, 'Materijal I', sPoveznicom(href)));
    const ci = ri.json && ri.json.id ? await rpc(so.ANON, 'objava_citaj', { p_id: ri.json.id }) : null;
    tvrdi(uspjeh(ri) && ci.json.ima_poveznice === false, 'novi račun s ' + JSON.stringify(href) + ' objavljuje, ima_poveznice=false', opis(ri));
  }
  const an = await rpc(so.ANON, 'objavi_materijal', { p_node: matA, p_subject: PREDMET });
  tvrdi(bezPrava(an), 'anon → 401/42501', opis(an));

  // ================= 6 BRANA =================
  nova('6 brana dnevnog broja');
  odbija(await objavi(A, await materijal(A, 'Drugi materijal A', gradivo('drugi'))), '53400', 'objava_limit', 'novi račun, druga NOVA objava u 24 h');
  preskoci('5 novih u 24 h (račun ≥ 7 dana)', 'auth.users.created_at se ne da mijenjati REST-om; jednokratni računi su uvijek novi');

  // ================= 7 USPOREDNO =================
  nova('7 usporedno');
  const zive = (k) => redci('/rest/v1/community_posts?author_id=eq.' + k.id + '&select=id,stanje,verzija');
  const H = await novi('h');
  const matH = await materijal(H, 'Materijal H', gradivo('h'));
  const G = await novi('g');
  const matG = [await materijal(G, 'G jedan', gradivo('g1')), await materijal(G, 'G dva', gradivo('g2'))];
  for (const [ime, k, cvorovi] of [['isti materijal', H, [matH, matH]], ['dva materijala istog novog računa (brava)', G, matG]]) {
    const par = await Promise.all(cvorovi.map((n) => objavi(k, n)));
    const ok = par.filter(uspjeh), ne = par.filter((r) => !uspjeh(r));
    const baza = await zive(k);
    console.log('     odgovori: ' + par.map((r) => r.status + (r.json && r.json.code ? '/' + r.json.code : '')).join(' · '));
    tvrdi(ok.length === 1 && baza.length === 1 && baza[0].stanje === 'ziva', ime + ': točno jedna živa objava', JSON.stringify(baza) + ' ' + par.map(opis).join(' | '));
    tvrdi(ne.length === 1 && greska(ne[0], '53400', 'objava_limit'), ime + ': drugi poziv → imenovan objava_limit', ne.map(opis).join(' | '));
    if (ne.some((r) => r.status >= 500)) opazi('PostgREST vraća SQLSTATE 53400 kao HTTP ' + ne[0].status + ' (imenovana brana, ne neuhvaćen kvar)');
  }

  // ================= 8 POVLAČENJE =================
  nova('8 povlačenje');
  const W = await novi('w');
  const PW = (await objaviMora(W, await materijal(W, 'Materijal W', gradivo('w')), { p_opis: 'za povući' })).id;
  const prW = await rpc(B.jwt, 'prijavi_objavu', { p_id: PW, p_razlog: 'spam' });
  odbija(await rpc(B.jwt, 'povuci_objavu', { p_id: PW }), 'P0002', 'objava_nema', 'B povlači tuđu');
  const jos = await rpc(so.ANON, 'objava_citaj', { p_id: PW });
  tvrdi(uspjeh(jos) && jos.json.stanje === 'ziva', 'tuđi pokušaj nije ništa promijenio', opis(jos));
  const pov = await rpc(W.jwt, 'povuci_objavu', { p_id: PW });
  tvrdi(uspjeh(pov) && pov.json.ok === true, 'autor povuče svoju', opis(pov));
  const l8 = await rpc(so.ANON, 'zajednica_popis', { p_subject: PREDMET });
  tvrdi(uspjeh(l8) && !l8.json.objave.some((q) => q.id === PW) && l8.json.objave.some((q) => q.id === P), 'nestaje s popisa (ostale ostaju)', opis(l8));
  odbija(await rpc(so.ANON, 'objava_citaj', { p_id: PW }), 'P0002', 'objava_nema', 'anon čita povučenu');
  const moja = await rpc(W.jwt, 'objava_citaj', { p_id: PW });
  tvrdi(uspjeh(moja) && moja.json.stanje === 'povucena' && !('payload' in moja.json), "autor: stanje 'povucena' BEZ payloada", opis(moja));
  const bw = await redci('/rest/v1/community_posts?id=eq.' + PW + '&select=payload,brojke,opis,stanje');
  tvrdi(isDeepStrictEqual(bw[0], { payload: {}, brojke: {}, opis: null, stanje: 'povucena' }), 'u bazi payload = {}', JSON.stringify(bw));
  const rw = await redci('/rest/v1/community_reports?post_id=eq.' + PW + '&select=stanje');
  tvrdi(uspjeh(prW) && rw.length === 1 && rw[0].stanje === 'odbacena', 'otvorena prijava na povučenu je zatvorena', opis(prW) + ' ' + JSON.stringify(rw));

  // ================= 9 PRIJAVA =================
  nova('9 prijava');
  const p1 = await rpc(B.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'netocno', p_napomena: 'Probna napomena' });
  tvrdi(uspjeh(p1) && p1.json.nova === true, 'B prijavi → {nova:true}', opis(p1));
  const p2 = await rpc(B.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'spam' });
  tvrdi(uspjeh(p2) && p2.json.nova === false, 'ista ponovno → {nova:false}', opis(p2));
  const rp = await redci('/rest/v1/community_reports?post_id=eq.' + P + '&select=razlog,reporter_id');
  tvrdi(rp.length === 1 && rp[0].razlog === 'netocno' && rp[0].reporter_id === B.id, 'u bazi jedan red', JSON.stringify(rp));
  odbija(await rpc(A.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'spam' }), '22023', 'prijava_vlastita', 'A prijavljuje svoju');
  odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: P, p_razlog: 'ne-svidja-mi-se' }), '22023', 'prijava_razlog', 'krivi razlog');
  const pa = await rpc(so.ANON, 'prijavi_objavu', { p_id: P, p_razlog: 'spam' });
  tvrdi(bezPrava(pa), 'anon prijava → 401/42501', opis(pa));
  odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: so.NULA, p_razlog: 'spam' }), 'P0002', 'objava_nema', 'nepostojeća objava');
  odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: PW, p_razlog: 'spam' }), 'P0002', 'objava_nema', 'povučena objava');

  // ================= 11 AI-TOKEN =================
  nova('11 AI-token');
  const ai = await so.oauthToken(A.jwt);
  const aiTok = ai.token;
  tvrdi(ai.claims.client_id === ai.client_id && ai.claims.sub === A.id, 'pravi OAuth token korisnika A (client_id, sub, uloga ' + ai.claims.role + ')', JSON.stringify(ai.claims).slice(0, 200));
  const DEVET = [
    ['objavi_materijal', { p_node: matA, p_subject: PREDMET }, (r) => uspjeh(r) || greska(r, '53400', 'objava_limit')],
    ['povuci_objavu', { p_id: so.NULA }, (r) => greska(r, 'P0002', 'objava_nema')],
    ['zajednica_popis', { p_subject: PREDMET }, uspjeh],
    ['objava_citaj', { p_id: P }, uspjeh],
    ['moje_objave', {}, uspjeh],
    ['prijavi_objavu', { p_id: P, p_razlog: 'spam' }, (r) => greska(r, '22023', 'prijava_vlastita')],
    ['admin_prijave', {}, (r) => greska(r, '42501', 'zabranjeno')],
    ['admin_rijesi_prijave', { p_objava: P, p_odluka: 'ostavi' }, (r) => greska(r, '42501', 'zabranjeno')],
    ['admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 1, p_razlog: 'probno obrazloženje' }, (r) => greska(r, '42501', 'zabranjeno')]
  ];
  for (const [ime, args, kontrola] of DEVET) {
    const z = await rpc(aiTok, ime, args);
    const k = await rpc(A.jwt, ime, args);
    const brava = z.status === 403 && z.json && z.json.code === '42501' && /^(permission denied for function|mreza_zabranjeno)/.test(z.json.message);
    tvrdi(brava && kontrola(k), ime + ': AI odbijen bravom, običan token daje drugi ishod', 'AI ' + opis(z) + ' | običan ' + opis(k));
  }

  // ================= 10 ADMIN =================
  nova('10 admin');
  const NEADMIN = [['admin_prijave', {}], ['admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni', p_razlog: 'probno obrazloženje' }], ['admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 3, p_razlog: 'probno obrazloženje' }]];
  for (const [ime, args] of NEADMIN) odbija(await rpc(B.jwt, ime, args), '42501', 'zabranjeno', 'ne-admin ' + ime);
  if (!admin) preskoci('admin tvrdnje', 'nema STAGING_TEST_ADMIN_EMAIL/PASSWORD');
  else {
    const pd = await rpc(B.jwt, 'prijavi_objavu', { p_id: PD, p_razlog: 'ostalo' });
    tvrdi(uspjeh(pd) && pd.json.nova === true, 'priprema: B prijavi D-ovu objavu', opis(pd));
    const ap = await rpc(admin, 'admin_prijave');
    const x = Array.isArray(ap.json) && ap.json.find((q) => q.objava === P);
    tvrdi(x && x.prijava === 1 && isDeepStrictEqual(x.razlozi, ['netocno']) && x.autor === A.nadimak && x.napomene.includes('Probna napomena') && x.predmet === PREDMET,
      'admin_prijave: objava s brojem prijava i razlozima', opis(ap));
    odbija(await rpc(admin, 'admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni' }), '22023', 'razlog_obavezan', 'ukloni bez obrazloženja');
    odbija(await rpc(admin, 'admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni', p_razlog: 'kratko' }), '22023', 'razlog_obavezan', 'ukloni s prekratkim obrazloženjem');
    const RAZLOG = 'Netočan sadržaj, probno uklanjanje';
    const uk = await rpc(admin, 'admin_rijesi_prijave', { p_objava: P, p_odluka: 'ukloni', p_razlog: RAZLOG });
    tvrdi(uspjeh(uk) && uk.json.ok === true && uk.json.prijava === 1, 'admin ukloni → {ok:true, prijava:1}', opis(uk));
    const l10 = await rpc(so.ANON, 'zajednica_popis', { p_subject: PREDMET });
    tvrdi(uspjeh(l10) && !l10.json.objave.some((q) => q.id === P), 'uklonjena nestaje s popisa', opis(l10));
    odbija(await rpc(so.ANON, 'objava_citaj', { p_id: P }), 'P0002', 'objava_nema', 'anon čita uklonjenu');
    odbija(await rpc(B.jwt, 'objava_citaj', { p_id: P }), 'P0002', 'objava_nema', 'B čita uklonjenu');
    const au = await rpc(A.jwt, 'objava_citaj', { p_id: P });
    tvrdi(uspjeh(au) && au.json.stanje === 'uklonjena' && au.json.razlog === RAZLOG && !('payload' in au.json), "autor: 'uklonjena' + razlog, bez payloada", opis(au));
    const mo = await rpc(A.jwt, 'moje_objave');
    const m = Array.isArray(mo.json) && mo.json.find((q) => q.id === P);
    tvrdi(m && m.stanje === 'uklonjena' && m.razlog === RAZLOG && m.materijal === matA, 'moje_objave: stanje i razlog', opis(mo));
    const z1 = await redci('/rest/v1/mod_actions?target_id=eq.' + P + '&select=action,actor_id,target_user,target_kind,reason');
    tvrdi(z1.length === 1 && z1[0].action === 'post_removed' && z1[0].target_user === A.id && !!z1[0].actor_id && z1[0].actor_id !== A.id && z1[0].reason === RAZLOG,
      'mod_actions: post_removed, target_user = A, izvršitelj ≠ A', JSON.stringify(z1));
    const rz = await redci('/rest/v1/community_reports?post_id=eq.' + P + '&select=stanje');
    tvrdi(rz.length === 1 && rz[0].stanje === 'prihvacena', 'prijava → prihvacena', JSON.stringify(rz));

    const os = await rpc(admin, 'admin_rijesi_prijave', { p_objava: PD, p_odluka: 'ostavi' });
    tvrdi(uspjeh(os) && os.json.prijava === 1, 'ostavi → {prijava:1}', opis(os));
    const rd = await redci('/rest/v1/community_reports?post_id=eq.' + PD + '&select=stanje');
    const ziva = await rpc(so.ANON, 'objava_citaj', { p_id: PD });
    const ap2 = await rpc(admin, 'admin_prijave');
    tvrdi(rd.length === 1 && rd[0].stanje === 'odbacena' && uspjeh(ziva) && ziva.json.stanje === 'ziva' && !ap2.json.some((q) => q.objava === PD || q.objava === P),
      'ostavi: prijave zatvorene i van reda, objava ostaje živa', JSON.stringify(rd) + ' ' + opis(ziva));
    const z2 = await redci('/rest/v1/mod_actions?target_id=eq.' + PD + '&select=action,target_user');
    tvrdi(z2.length === 1 && z2[0].action === 'reports_dismissed' && z2[0].target_user === D.id, 'mod_actions: reports_dismissed', JSON.stringify(z2));

    const zb = await rpc(admin, 'admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 3, p_razlog: 'probna zabrana objava' });
    tvrdi(uspjeh(zb) && zb.json.ok === true, 'admin_zabrani_objave → ok', opis(zb));
    odbija(await objavi(A, matA), '42501', 'objava_zabrana', 'zabranjeni A objavljuje');
    const PB = await objavi(B, await materijal(B, 'Materijal B', gradivo('b')));
    tvrdi(uspjeh(PB) && PB.json.nova === true, 'kontrola: B i dalje objavljuje', opis(PB));
    const sk = await rpc(admin, 'admin_zabrani_objave', { p_handle: A.nadimak, p_dana: 0, p_razlog: 'probno ukidanje zabrane' });
    tvrdi(uspjeh(sk) && (await redci('/rest/v1/community_bans?user_id=eq.' + A.id + '&select=user_id')).length === 0, 'dana 0 skida zabranu', opis(sk));
    odbija(await objavi(A, matA), '42501', 'objava_uklonjena', 'uklonjeni materijal i bez zabrane');
    const matA2 = await materijal(A, 'Drugi neuklonjeni materijal A', gradivo('a2'));
    odbija(await objavi(A, matA2), '53400', 'objava_limit', 'poslije skidanja A s drugim materijalom stane tek na dnevnoj brani');
    await pomakni(P, 'created_at', 25 * 3600000);
    await svc('/rest/v1/community_posts?author_id=eq.' + A.id + '&stanje=neq.uklonjena', { method: 'PATCH', body: JSON.stringify({ created_at: new Date(Date.now() - 25 * 3600000).toISOString() }) });
    const ponovno = await objavi(A, matA2);
    tvrdi(uspjeh(ponovno) && ponovno.json.nova === true, 'sutradan A bez zabrane objavljuje DRUGI materijal', opis(ponovno));
    odbija(await objavi(A, matA), '42501', 'objava_uklonjena', 'uklonjeni materijal ni sutradan');
    const zz = await redci('/rest/v1/mod_actions?target_id=eq.' + A.nadimak + '&select=action,target_user&order=id.asc');
    tvrdi(isDeepStrictEqual(zz.map((q) => q.action), ['post_ban', 'post_ban_lifted']) && zz.every((q) => q.target_user === A.id), 'mod_actions: post_ban + post_ban_lifted', JSON.stringify(zz));

    odbija(await rpc(A.jwt, 'povuci_objavu', { p_id: P }), 'P0002', 'objava_nema', 'autor povlači UKLONJENU');
    const trag = await redci('/rest/v1/community_posts?id=eq.' + P + '&select=stanje,razlog,payload');
    tvrdi(trag[0].stanje === 'uklonjena' && trag[0].razlog === RAZLOG && JSON.stringify(trag[0].payload).includes('Tekst v2'),
      'u bazi payload uklonjene NIJE prazan (dokaz moderacije ostaje)', JSON.stringify(trag).slice(0, 200));
  }

  // ================= 9b brana prijava =================
  nova('9b brana prijava (20 u 24 h)');
  {
    const punjenje = Array.from({ length: 19 }, (_, i) => ({ subject_id: PREDMET, author_id: A.id, naslov: 'punjenje ' + i, payload: {}, stanje: 'povucena', created_at: '2026-01-01T00:00:00Z' }));
    const pp = await svc('/rest/v1/community_posts', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(punjenje) });
    const prije = await redci('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&select=id');
    const trebam = 19 - prije.length;
    const pr = await svc('/rest/v1/community_reports', { method: 'POST', body: JSON.stringify(pp.json.slice(0, trebam).map((q) => ({ post_id: q.id, reporter_id: B.id, razlog: 'spam' }))) });
    tvrdi(uspjeh(pp) && uspjeh(pr), 'priprema: B ima 19 prijava u 24 h', opis(pp) + ' ' + opis(pr));
    const nove = [];
    for (const k of [H, G]) nove.push((await zive(k))[0].id);
    const r20 = await rpc(B.jwt, 'prijavi_objavu', { p_id: nove[0], p_razlog: 'spam' });
    tvrdi(uspjeh(r20) && r20.json.nova === true, 'kontrola: 20. prijava prolazi', opis(r20));
    odbija(await rpc(B.jwt, 'prijavi_objavu', { p_id: nove[1], p_razlog: 'spam' }), '53400', 'prijava_limit', '21. prijava');
  }

  // ================= 14 SLIKE =================
  await slike(B, admin);

  // ================= 1 ZATVORENOST =================
  nova('1 zatvorenost');
  const uloge = [['anon', so.ANON], ['prijavljeni', A.jwt]];
  if (admin) uloge.push(['admin', admin]); else preskoci('admin izravno', 'nema admin računa');
  const TABLICE = {
    community_posts: { subject_id: PREDMET, author_id: A.id, naslov: 'mimo RPC-a', payload: {} },
    community_reports: { post_id: PD, reporter_id: A.id, razlog: 'spam' },
    community_bans: { user_id: B.id, until: '2027-01-01T00:00:00Z' },
    community_subjects: { subject_id: 'zz-mimo-' + hex(4) },
    community_post_images: { post_id: PD, path: B.id + '/mimo.png' }
  };
  for (const [t, tijelo] of Object.entries(TABLICE)) {
    const kontrola = await svc('/rest/v1/' + t + '?select=*&limit=1');
    tvrdi(uspjeh(kontrola) && kontrola.json.length >= (['community_bans', 'community_post_images'].includes(t) ? 0 : 1), 'kontrola: servisni ključ čita ' + t, opis(kontrola));
    for (const [tko, tok] of uloge) {
      const g = await zahtjev('/rest/v1/' + t + '?select=*&limit=1', { headers: zaglavlja(tok) });
      tvrdi(bezPrava(g), t + ' ' + tko + ': čitanje odbijeno (42501)', opis(g));
      const i = await zahtjev('/rest/v1/' + t, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo) });
      tvrdi(bezPrava(i), t + ' ' + tko + ': INSERT odbijen (42501)', opis(i));
    }
  }
  const redak = (await redci('/rest/v1/community_posts?id=eq.' + PD + '&select=*'))[0];
  const POMOCNE = { _mreza_ai_zabrana: {}, _mreza_brojke: { p: {} }, _mreza_objava_van: { p: redak, p_handle: 'x', p_uid: so.NULA },
    _mreza_vanjske_poveznice: { p: {} }, _mreza_slike: { p: {} }, _mreza_upisi_slike: { p_post: PD, p_autor: A.id, p_payload: {} } };
  for (const [ime, args] of Object.entries(POMOCNE)) {
    const k = await svc('/rest/v1/rpc/' + ime, { method: 'POST', body: JSON.stringify(args) });
    console.log('     ' + ime + ' servisnim ključem: HTTP ' + k.status);
    for (const [tko, tok] of uloge) {
      const r = await rpc(tok, ime, args);
      tvrdi(bezPrava(r), ime + ' ' + tko + ': nije izvršiva (42501)', opis(r));
    }
  }

  // ================= 3 BEZ TUĐEG IDENTITETA =================
  nova('3 bez user_id i maila');
  if (admin) await rpc(B.jwt, 'prijavi_objavu', { p_id: PD, p_razlog: 'spam' });
  const PA = (await zive(A)).find((q) => q.stanje === 'ziva');
  if (admin && PA) {                               // A-ova živa objava u redu prijava
    await svc('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&stanje=eq.odbacena', { method: 'DELETE' });
    await rpc(B.jwt, 'prijavi_objavu', { p_id: PA.id, p_razlog: 'spam' });
    await rpc(admin, 'admin_prijave');
  }
  for (const ime of ['zajednica_popis', 'objava_citaj', 'moje_objave', 'admin_prijave']) {
    const svi = javni.filter((j) => j.ime === ime).map((j) => j.tekst).join('\n').toLowerCase();
    if (ime === 'admin_prijave' && !admin) { preskoci(ime, 'nema admin računa'); continue; }
    tvrdi(svi.includes(A.nadimak), ime + ': kontrola — pretraga vidi A-ov nadimak', svi.slice(0, 200));
    tvrdi(!svi.includes(A.id.toLowerCase()) && !svi.includes(A.email.toLowerCase()), ime + ': nema A-ov user_id ni mail', svi.slice(0, 200));
  }

  // ================= 12 BRISANJE RAČUNA =================
  nova('12 brisanje računa');
  const br = (p) => redci(p).then((r) => r.length);
  const mojeA = 'author_id=eq.' + A.id;
  const idA = (await redci('/rest/v1/community_posts?' + mojeA + '&select=id')).map((q) => q.id).join(',');
  const prijeB = await br('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&select=id');
  const prijeBp = await br('/rest/v1/community_posts?author_id=eq.' + B.id + '&select=id');
  const prijeA = await br('/rest/v1/community_reports?post_id=in.(' + idA + ')&select=id');
  tvrdi(prijeB > 0 && idA.length > 0 && prijeA > 0 && (!admin || prijeBp > 0), 'priprema: postoje objave i prijave za brisanje', JSON.stringify({ prijeB, prijeBp, prijeA }));
  const dA = await svc('/auth/v1/admin/users/' + A.id, { method: 'DELETE' });
  tvrdi(uspjeh(dA), 'obrisan račun A (autor, meta moderacije)', opis(dA));
  tvrdi(await br('/rest/v1/community_posts?id=in.(' + idA + ')&select=id') === 0 && await br('/rest/v1/community_reports?post_id=in.(' + idA + ')&select=id') === 0, 'A-ove objave i prijave na njih su nestale');
  const dB = await svc('/auth/v1/admin/users/' + B.id, { method: 'DELETE' });
  tvrdi(uspjeh(dB), 'obrisan račun B (prijavitelj i autor)', opis(dB));
  tvrdi(await br('/rest/v1/community_reports?reporter_id=eq.' + B.id + '&select=id') === 0 && await br('/rest/v1/community_posts?author_id=eq.' + B.id + '&select=id') === 0, 'B-ove prijave i objave su nestale');
  tvrdi(await br('/rest/v1/community_posts?id=eq.' + PD + '&select=id') === 1, 'kontrola: D-ova objava ostaje');
  if (!admin) preskoci('mod_actions.target_user → null', 'nema admin računa');
  else {
    const z = await redci('/rest/v1/mod_actions?target_id=eq.' + P + '&select=action,target_user');
    tvrdi(z.length === 1 && z[0].action === 'post_removed' && z[0].target_user === null, 'mod_actions red ostaje, target_user = null', JSON.stringify(z));
  }
}

// ================= 13 POMETENOST =================
const inUpit = (a) => 'in.(' + a.join(',') + ')';
async function pometi() {
  const ciljevi = stanje.objave.concat(stanje.nadimci);
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  if (ciljevi.length) await d('/rest/v1/mod_actions?target_id=' + inUpit(ciljevi));
  await d('/rest/v1/community_posts?subject_id=eq.' + PREDMET);
  for (const id of stanje.korisnici) {             // Storage PRIJE računa (vlasnik objekata)
    const puts = await sveSlike(id).catch(() => []);
    if (puts.length) await svc('/storage/v1/object/' + BUCKET, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }).catch(() => {});
  }
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=eq.' + PREDMET);
}
async function pometenost() {
  nova('13 pometenost');
  await pometi();
  const prazno = async (ime, put) => { const r = await svc(put); tvrdi(Array.isArray(r.json) && r.json.length === 0, ime, opis(r)); };
  const k = inUpit(stanje.korisnici);
  await prazno('community_posts: nema objava testnog predmeta', '/rest/v1/community_posts?subject_id=eq.' + PREDMET + '&select=id');
  await prazno('community_posts: nema objava testnih korisnika', '/rest/v1/community_posts?author_id=' + k + '&select=id');
  await prazno('community_reports: nema prijava testnih korisnika', '/rest/v1/community_reports?reporter_id=' + k + '&select=id');
  if (stanje.objave.length) await prazno('community_reports: nema prijava na testne objave', '/rest/v1/community_reports?post_id=' + inUpit(stanje.objave) + '&select=id');
  await prazno('community_bans: nema zabrana', '/rest/v1/community_bans?user_id=' + k + '&select=user_id');
  await prazno('community_subjects: testni predmet obrisan', '/rest/v1/community_subjects?subject_id=eq.' + PREDMET + '&select=subject_id');
  await prazno('mod_actions: nema test-zapisa', '/rest/v1/mod_actions?target_id=' + inUpit(stanje.objave.concat(stanje.nadimci)) + '&select=id');
  if (stanje.objave.length) await prazno('community_post_images: nema redaka testnih objava', '/rest/v1/community_post_images?post_id=' + inUpit(stanje.objave) + '&select=path');
  let objekata = 0;
  for (const id of stanje.korisnici) objekata += (await sveSlike(id)).length;
  tvrdi(objekata === 0, 'Storage: nema objekata testnih korisnika', objekata + ' ostalo');
  let ostalo = 0;
  for (const id of stanje.korisnici) if ((await svc('/auth/v1/admin/users/' + id)).status !== 404) ostalo++;
  tvrdi(stanje.korisnici.length > 0 && ostalo === 0, 'svih ' + stanje.korisnici.length + ' jednokratnih računa ne postoji', ostalo + ' ostalo');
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
  console.log(`\n${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
