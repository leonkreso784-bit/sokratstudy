/* eslint-disable no-console */
// ===== MREŽA 3/1 — glas „korisno", Najbolje/Najnovije + pretraga, „Spremi na policu", javni profil =====
// Grupe a–k: popis, glas, korisnost, spremi, slike, profil, ovlasti, brisanje, brane; l–q: izvor kopije,
// `materijal_izvor`, kopija se ne objavljuje, video, tri argumenta popisa, nova verzija ne diže objavu;
// r: priprema prije kopiranja (polica), brana po POKUŠAJU (20. prolazi, 21. staje), `post-img:` kao tekst.
// Pokreni: `npm run test:mreza-m3`   (supabase/m3-korisnost.sql primijenjen, Edge `spremi-objavu` deployana)
//
// Sve ide pravim putem (PostgREST + Storage + Edge, pravi JWT). Pomoćnici su preslikani iz
// `mreza-objava-check.js`. AI-token se ovdje NE mjeri, to radi `mcp:brava`.
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a. Jednokratni korisnici (@sokrat-test.invalid) i
//    jednokratni predmeti `zz-test-<hex>` pometu se u `finally` i na prekid. Zajednički admin račun
//    (STAGING_TEST_ADMIN_*) se samo PRIJAVLJUJE, da se dokaže da ni on ne zove servisnu funkciju.
//
// GRANICE: redoslijed „Najbolje" mjeri se na tri objave, ne dokazuje točan eksponent formule. Brane
// 200/20 pune se servisnim ključem (izravni redovi), ne kroz 200 pravih poziva. Obrnuta provjera nad
// SQL-om nije moguća odavde (nema DDL-a).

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
  let r, tekst;
  try { r = await so.http(put, opt); tekst = await r.text(); }
  // istek roka (20 s u `so.http`) je PAD tvrdnje koja ga čeka, ne prekid cijele skripte
  catch (e) { if (e.name !== 'AbortError') throw e; return { status: 0, tekst: 'ISTEK ROKA: bez odgovora u 20 s', json: null }; }
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
const javni = [];   // sirovi tekstovi odgovora popisa, korisnosti i profila (grupa g)
async function rpc(tok, ime, tijelo) {
  const r = await zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
  if (['zajednica_popis', 'objava_korisnost', 'profil_javni', 'materijal_izvor'].includes(ime)) javni.push({ ime, tekst: r.tekst });
  return r;
}
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
const redci = async (put) => { const r = await svc(put); if (!Array.isArray(r.json)) throw new Error(put + ' → ' + r.status + ' ' + r.tekst); return r.json; };

const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const greska = (r, kod, ime) => !uspjeh(r) && !!r.json && r.json.code === kod && String(r.json.message).startsWith(ime);
const bezPrava = (r) => [401, 403].includes(r.status) && !!r.json && r.json.code === '42501';
const odbija = (r, kod, ime, sto) => tvrdi(greska(r, kod, ime), sto + ' → ' + ime + ' (' + kod + ')', opis(r));
/** 22023 mora doći i kao HTTP 400. */
const odbija400 = (r, ime, sto) => tvrdi(greska(r, '22023', ime) && r.status === 400, sto + ' → 400/22023 ' + ime, opis(r));
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- korisnici i gradivo --------------------------------------------------------------------------
const hex = (n) => crypto.randomBytes(n).toString('hex');
const PREDMET = 'zz-test-' + hex(5);   // objave i glasovi
const STRANE = 'zz-test-' + hex(5);    // 22 umetnuta reda za stranice
const PUNJENJE = 'zz-test-' + hex(5);  // punjenje brana 200/20
const POREDAK = 'zz-test-' + hex(5);   // dvije objave za „nova verzija ne diže"
const PREDMETI = [PREDMET, STRANE, PUNJENJE, POREDAK];
const stanje = { korisnici: [], nadimci: [], kljucevi: [] };
const BUCKET = 'node-images';
const OBJ = 'post-images';
const PROFILNE = 'profile-images';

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
async function cvor(k, ime, kind = 'study', roditelj = null) {
  const r = await rpc(k.jwt, 'create_node', { p_parent: roditelj, p_kind: kind, p_name: ime });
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
async function objaviMora(k, node, extra) {
  const r = await rpc(k.jwt, 'objavi_materijal', Object.assign({ p_node: node, p_subject: PREDMET }, extra));
  if (!uspjeh(r)) throw new Error('priprema: objavi_materijal ' + opis(r));
  return r.json;
}
const pomakni = async (tablica, filter, tijelo) => {
  const r = await svc('/rest/v1/' + tablica + '?' + filter, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(tijelo) });
  if (!uspjeh(r) || !r.json.length) throw new Error('priprema: PATCH ' + tablica + ' ' + opis(r));
};
const unatrag = (sati) => new Date(Date.now() - sati * 3600000).toISOString();
const umetni = async (tablica, redovi) => {
  const r = await svc('/rest/v1/' + tablica, { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(redovi) });
  return r;
};

const odlomak = (id, text) => ({ id, type: 'paragraph', text });
function gradivo(oznaka) {
  return {
    schemaVersion: 2,
    prva: {
      name: 'Prva ' + oznaka,
      flashcards: [{ id: 'k1', question: 'Pojam ' + oznaka, answer: 'Objašnjenje' }],
      learn: { title: 'Učenje', blocks: [odlomak('b1', 'Tekst ' + oznaka)] }
    }
  };
}
const slikaBlokovi = (putanje) => ({
  prva: { name: 'Slike', learn: { blocks: [odlomak('t1', 'sa slikom')].concat(putanje.map((p, i) => ({ id: 's' + i, type: 'image', src: 'node-img:' + p }))) } }
});

const sadrzaj = async (node) => (await redci('/rest/v1/node_content?node_id=eq.' + node + '&select=payload'))[0].payload;
const snimka = async (post) => (await redci('/rest/v1/community_posts?id=eq.' + post + '&select=payload'))[0].payload;
const cvorRed = async (id) => (await redci('/rest/v1/nodes?id=eq.' + id + '&select=id,owner_id,parent_id,kind,name,deleted_at'))[0] || null;
const djeca = async (polica) => (await redci('/rest/v1/nodes?parent_id=eq.' + polica + '&deleted_at=is.null&select=id'));
const brojRedova = async (put) => (await redci(put)).length;

// ---- Storage i Edge -------------------------------------------------------------------------------
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
const PNG2 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC', 'base64');
async function upload(k, bucket, put, bajtovi = PNG) {
  const r = await so.http('/storage/v1/object/' + bucket + '/' + put, { method: 'POST', headers: zaglavlja(k.jwt, { 'Content-Type': 'image/png' }), body: bajtovi });
  if (r.status !== 200) throw new Error('upload ' + bucket + ' ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
/** Potpisani URL korisnikovim tokenom pa GET: smije li čitati i koje bajtove dobiva. */
async function citaSliku(tok, put) {
  const r = await zahtjev('/storage/v1/object/sign/' + BUCKET + '/' + put, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify({ expiresIn: 600 }) });
  if (r.status !== 200 || !r.json || !r.json.signedURL) return { dan: false, status: r.status, bajtovi: null };
  const g = await so.http('/storage/v1' + r.json.signedURL, { method: 'GET' });
  return { dan: true, status: g.status, bajtovi: Buffer.from(await g.arrayBuffer()) };
}
const svcList = async (bucket, prefix) => {
  const r = await svc('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 100 }) });
  if (!Array.isArray(r.json)) throw new Error('list ' + bucket + ' ' + opis(r));
  return r.json;
};
async function sveSlike(uid, bucket = BUCKET) {
  const van = [];
  for (const m of await svcList(bucket, uid)) {
    if (m.id) van.push(uid + '/' + m.name);
    else for (const f of await svcList(bucket, uid + '/' + m.name)) van.push(uid + '/' + m.name + '/' + f.name);
  }
  return van.sort();
}
async function edge(ime, tok, tijelo, sirovo) {
  const headers = { apikey: so.ANON, 'Content-Type': 'application/json' };
  if (tok) headers.Authorization = 'Bearer ' + tok;
  return zahtjev('/functions/v1/' + ime, { method: 'POST', headers, body: sirovo !== undefined ? sirovo : JSON.stringify(tijelo) });
}
const spremiEdge = (tok, objava, polica) => edge('spremi-objavu', tok, { objava, polica });

/** Autor s `n` pravih slika, objavljen kroz Edge `objava-slike` + `objavi_materijal`. */
async function objavaSaSlikama(oznaka, bajtoviPo = [PNG, PNG2], kartice) {
  const k = await novi(oznaka);
  const node = await materijal(k, 'Slike ' + oznaka);
  const putevi = bajtoviPo.map(() => k.id + '/' + node + '/' + crypto.randomUUID() + '.png');
  for (let i = 0; i < putevi.length; i++) await upload(k, BUCKET, putevi[i], bajtoviPo[i]);
  const payload = slikaBlokovi(putevi);
  if (kartice) payload.prva.flashcards = kartice;
  await upisi(k, node, payload);
  const p = await edge('objava-slike', k.jwt, { akcija: 'pripremi', node });
  if (!uspjeh(p) || !p.json.kljuc) throw new Error('priprema: pripremi ' + opis(p));
  stanje.kljucevi.push(p.json.kljuc);
  const o = await objaviMora(k, node, { p_kljuc: p.json.kljuc, p_slike: p.json.slike });
  return { k, node, putevi, post: o.id, kljuc: p.json.kljuc };
}

const popis = (tok, extra, predmet = PREDMET) => rpc(tok, 'zajednica_popis',
  Object.assign({ p_subject: predmet, p_offset: 0, p_poredak: 'novo', p_upit: null }, extra));
const idevi = (r) => (r.json && Array.isArray(r.json.objave) ? r.json.objave.map((o) => o.id) : null);
const glasaj = (k, post, v = true) => rpc(k.jwt, 'oznaci_korisno', { p_id: post, p_korisno: v });
const korisnost = (tok, post) => rpc(tok, 'objava_korisnost', { p_id: post });
const spremi = (k, post, polica, extra) => rpc(k.jwt, 'spremi_objavu', Object.assign({ p_id: post, p_polica: polica }, extra));
const profil = (tok, h, od) => rpc(tok, 'profil_javni', od === undefined ? { p_handle: h } : { p_handle: h, p_offset: od });

// ---- tvrdnje --------------------------------------------------------------------------------------
async function glavno() {
  console.log('\n=== mreža M3: korisnost i polica (STAGING), predmet ' + PREDMET + ' ===');
  const s = await umetni('community_subjects', PREDMETI.map((p) => ({ subject_id: p })));
  if (!uspjeh(s)) throw new Error('upis predmeta: ' + opis(s));

  let admin = null;
  const em = process.env.STAGING_TEST_ADMIN_EMAIL, pw = process.env.STAGING_TEST_ADMIN_PASSWORD;
  if (em && pw) admin = await so.prijava(em, pw);

  // tri autora (novi račun = 1 objava u 24 h), tri glasača
  const A1 = await novi('a1'), A2 = await novi('a2'), A3 = await novi('a3');
  const V1 = await novi('v1', { nadimak: false }), V2 = await novi('v2', { nadimak: false }), V3 = await novi('v3', { nadimak: false });
  const tok = hex(4);
  const STARA = (await objaviMora(A1, await materijal(A1, 'Zeta ' + tok, gradivo('stara')), { p_opis: 'opisna-' + tok + ' 100% sigurno' })).id;
  const NOVA = (await objaviMora(A2, await materijal(A2, 'Pod_crta ' + tok, gradivo('nova')))).id;
  const DREVNA = (await objaviMora(A3, await materijal(A3, 'Drevna ' + tok, gradivo('drevna')))).id;
  await pomakni('community_posts', 'id=eq.' + STARA, { created_at: unatrag(3) });
  await pomakni('community_posts', 'id=eq.' + NOVA, { created_at: unatrag(1) });
  await pomakni('community_posts', 'id=eq.' + DREVNA, { created_at: unatrag(100) });

  // ================= a POPIS =================
  nova('a popis');
  for (const [tko, t] of [['anon', so.ANON], ['prijavljeni', V1.jwt]]) {
    const r = await popis(t);
    tvrdi(uspjeh(r) && r.json.poredak === 'novo' && r.json.upit === null && r.json.ukupno === 3 && r.json.od === 0, tko + ': novi potpis (4 argumenta) radi', opis(r));
    tvrdi(isDeepStrictEqual(idevi(r), [NOVA, STARA, DREVNA]), tko + ": 'novo' = created_at silazno", JSON.stringify(idevi(r)));
    tvrdi(!!r.json && r.json.objave.every((o) => o.korisno === 0 && o.moj_glas === false), tko + ': svaka objava nosi korisno i moj_glas', opis(r));
    const stari = await rpc(t, 'zajednica_popis', { p_subject: PREDMET, p_offset: 0 });
    tvrdi(uspjeh(stari) && stari.json.ukupno === 3 && isDeepStrictEqual(idevi(stari), [NOVA, STARA, DREVNA]) && !('poredak' in stari.json),
      tko + ': STARI potpis {p_subject,p_offset} i dalje radi (bez PGRST203)', opis(stari));
    const samo = await rpc(t, 'zajednica_popis', { p_subject: PREDMET });
    tvrdi(uspjeh(samo) && samo.json.ukupno === 3, tko + ': stari potpis samo s p_subject radi', opis(samo));
  }
  const prije = await popis(so.ANON, { p_poredak: 'najbolje' });
  tvrdi(isDeepStrictEqual(idevi(prije), [NOVA, STARA, DREVNA]), "'najbolje' bez glasova: svježije gore", JSON.stringify(idevi(prije)));
  for (const v of [V1, V2, V3]) { const g = await glasaj(v, STARA); if (!uspjeh(g)) throw new Error('priprema: glas ' + opis(g)); }
  const gd = await glasaj(V1, DREVNA);
  if (!uspjeh(gd)) throw new Error('priprema: glas ' + opis(gd));
  const poslije = await popis(so.ANON, { p_poredak: 'najbolje' });
  tvrdi(uspjeh(poslije) && poslije.json.poredak === 'najbolje' && isDeepStrictEqual(idevi(poslije), [STARA, NOVA, DREVNA]),
    "'najbolje': 3 sata stara s 3 glasa ide iznad sat stare bez glasa; 100 h stara s 1 glasom ostaje zadnja", JSON.stringify(idevi(poslije)));
  tvrdi(!!poslije.json && isDeepStrictEqual(poslije.json.objave.map((o) => o.korisno), [3, 0, 1]), 'brojevi glasova uz objave', opis(poslije));
  const jos = await popis(so.ANON);
  tvrdi(isDeepStrictEqual(idevi(jos), [NOVA, STARA, DREVNA]), "'novo' glasovi ne diraju", JSON.stringify(idevi(jos)));

  // pretraga
  const trazi = async (upit, ocekivano, sto, t = so.ANON) => {
    const r = await popis(t, { p_upit: upit });
    tvrdi(uspjeh(r) && isDeepStrictEqual(idevi(r), ocekivano) && r.json.ukupno === ocekivano.length, sto, opis(r));
  };
  await trazi('zeta ' + tok, [STARA], 'pretraga po naslovu (bez obzira na velika slova)');
  await trazi('OPISNA-' + tok, [STARA], 'pretraga po opisu');
  // nadimak se pretražuje SAMO kad je profil 'public' ('link' = „ne nabrajaj me", a pretraga po nadimku JE
  // nabrajanje); upit (nadimak) ne poklapa ni naslov ni opis
  const vidljivost = async (v) => { const r = await rpc(A3.jwt, 'set_profile_visibility', { p_vidljivost: v }); if (!uspjeh(r)) throw new Error('priprema: vidljivost ' + opis(r)); };
  for (const [tko, t] of [['anon', so.ANON], ['prijavljeni', V1.jwt], ['sam autor', A3.jwt]]) {
    await trazi(A3.nadimak, [], 'zadano private, ' + tko + ': pretraga po nadimku NE vraća njegove objave', t);
  }
  await trazi('drevna ' + tok, [DREVNA], 'kontrola: privatnom autoru naslov se i dalje pretražuje');
  await vidljivost('link');
  await trazi(A3.nadimak, [], "link: pretraga po nadimku NE vraća njegove objave (profil se otvara samo poveznicom)");
  await vidljivost('public');
  await trazi(A3.nadimak, [DREVNA], 'public: pretraga po nadimku vraća njegove objave');
  await trazi(A3.nadimak.toUpperCase(), [DREVNA], 'public, prijavljeni: nadimak bez obzira na velika slova', V1.jwt);
  await vidljivost('private');
  await trazi(A3.nadimak, [], 'natrag na private → opet ne vraća');
  await trazi('nema-' + hex(6), [], 'pretraga bez pogotka → prazno, ukupno 0');
  await trazi('%', [STARA], "upit '%' je doslovan znak (samo objava koja ga sadrži)");
  await trazi('_', [NOVA], "upit '_' je doslovan znak");
  await trazi('1_0', [], "'1_0' ne pogađa '100' (podcrtaj nije džoker)");
  await trazi('\\', [], "upit '\\' je doslovan znak, bez greške");
  await trazi('100%', [STARA], "kontrola: '100%' nalazi doslovni tekst");
  await trazi('   ', [NOVA, STARA, DREVNA], 'upit od samih razmaka = bez pretrage');
  await trazi('x'.repeat(80), [], 'upit od 80 znakova prolazi');
  odbija400(await popis(so.ANON, { p_upit: 'x'.repeat(81) }), 'upit_dugacak', 'upit od 81 znaka');
  odbija400(await popis(so.ANON, { p_poredak: 'abecedno' }), 'neispravno', 'nepoznat poredak');
  odbija400(await popis(so.ANON, {}, 'zz-nema-' + hex(4)), 'objava_predmet', 'nepoznat predmet');
  odbija400(await popis(so.ANON, { p_offset: 10001 }), 'neispravno', 'p_offset 10001');

  // stranice po 20 (22 reda umetnuta servisnim ključem, različiti created_at)
  const redovi = Array.from({ length: 22 }, (_, i) => ({ subject_id: STRANE, author_id: A1.id, naslov: 'strana ' + i, payload: {}, stanje: 'ziva', created_at: unatrag(10 + i) }));
  const um = await umetni('community_posts', redovi);
  tvrdi(uspjeh(um) && um.json.length === 22, 'priprema: 22 žive objave za stranice', opis(um));
  const poRedu = um.json.slice().sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)).map((x) => x.id);
  for (const poredak of ['novo', 'najbolje']) {
    const s0 = await popis(so.ANON, { p_poredak: poredak }, STRANE);
    const s1 = await popis(so.ANON, { p_poredak: poredak, p_offset: 20 }, STRANE);
    tvrdi(uspjeh(s0) && s0.json.ukupno === 22 && isDeepStrictEqual(idevi(s0), poRedu.slice(0, 20)), poredak + ': prva stranica = 20 najsvježijih, ukupno 22', JSON.stringify(idevi(s0)));
    tvrdi(uspjeh(s1) && s1.json.od === 20 && s1.json.ukupno === 22 && isDeepStrictEqual(idevi(s1), poRedu.slice(20)), poredak + ': od 20 = preostale 2, bez preklapanja', opis(s1));
    for (const od of [22, 100]) {
      const r = await popis(so.ANON, { p_poredak: poredak, p_offset: od }, STRANE);
      tvrdi(uspjeh(r) && r.json.ukupno === 22 && isDeepStrictEqual(idevi(r), []), poredak + ': od ' + od + ' (iza kraja) → prazno, ukupno 22', opis(r));
    }
  }
  const neg = await popis(so.ANON, { p_offset: -5 }, STRANE);
  tvrdi(uspjeh(neg) && neg.json.od === 0 && idevi(neg).length === 20, 'negativan p_offset → 0', opis(neg));

  // ================= b GLAS =================
  nova('b glas');
  const an = await rpc(so.ANON, 'oznaci_korisno', { p_id: NOVA, p_korisno: true });
  tvrdi(bezPrava(an), 'anon → 401/42501', opis(an));
  odbija400(await glasaj(A2, NOVA), 'glas_vlastita', 'glas na vlastitu objavu');
  odbija400(await glasaj(V1, NOVA, null), 'neispravno', 'p_korisno null');
  odbija(await glasaj(V1, so.NULA), 'P0002', 'objava_nema', 'nepostojeća objava');
  // Prozor brane je 2 s: brza promjena ide ODMAH iza upisa, bez ijednog drugog zahtjeva između.
  const u = await glasaj(V1, NOVA);
  const brzo = await glasaj(V1, NOVA, false);
  tvrdi(uspjeh(u) && u.json.korisno === true && u.json.glasova === 1, 'uključi → glasova 1', opis(u));
  const kv = await korisnost(V1.jwt, NOVA);
  tvrdi(uspjeh(kv) && kv.json.korisno === 1 && kv.json.moj_glas === true, 'objava_korisnost glasača: moj_glas true', opis(kv));
  for (const [tko, t, moj] of [['glasač', V1.jwt, true], ['drugi', V2.jwt, false], ['anon', so.ANON, false]]) {
    const r = await popis(t);
    const o = r.json && r.json.objave.find((x) => x.id === NOVA);
    tvrdi(!!o && o.korisno === 1 && o.moj_glas === moj, 'popis (' + tko + '): korisno 1, moj_glas ' + moj, JSON.stringify(o));
  }
  const opet = await glasaj(V1, NOVA);
  tvrdi(uspjeh(opet) && opet.json.glasova === 1, 'ponovno uključi → i dalje 1', opis(opet));
  tvrdi(greska(brzo, '53400', 'glas_limit'), 'promjena unutar 2 s → glas_limit (53400)', opis(brzo));
  opazi('53400 kroz PostgREST RPC dolazi kao HTTP ' + brzo.status);
  tvrdi((await korisnost(V1.jwt, NOVA)).json.korisno === 1, 'odbijena promjena nije ništa maknula', 'korisno ≠ 1');
  await spavaj(2500);
  const isk = await glasaj(V1, NOVA, false);
  const odmah = await glasaj(V1, NOVA);
  tvrdi(uspjeh(isk) && isk.json.glasova === 0 && isk.json.korisno === false, 'poslije >2 s isključi → 0', opis(isk));
  const kv0 = await korisnost(V1.jwt, NOVA);
  tvrdi(kv0.json.moj_glas === false && kv0.json.korisno === 0, 'korisnost poslije isključenja: moj_glas false, 0', opis(kv0));
  const trag = await redci('/rest/v1/community_votes?post_id=eq.' + NOVA + '&user_id=eq.' + V1.id + '&select=aktivan');
  tvrdi(isDeepStrictEqual(trag, [{ aktivan: false }]), 'povučen glas ostaje kao red (aktivan=false)', JSON.stringify(trag));
  tvrdi(greska(odmah, '53400', 'glas_limit'), 'isključi pa odmah uključi → glas_limit', opis(odmah));
  const nista = await glasaj(V2, NOVA, false);
  tvrdi(uspjeh(nista) && nista.json.glasova === 0 && await brojRedova('/rest/v1/community_votes?post_id=eq.' + NOVA + '&user_id=eq.' + V2.id + '&select=post_id') === 0,
    'isključivanje nepostojećeg glasa ne stvara red', opis(nista));
  const par = await Promise.all([glasaj(V3, NOVA), glasaj(V3, NOVA)]);
  tvrdi(par.every(uspjeh) && (await korisnost(so.ANON, NOVA)).json.korisno === 1, 'dva istodobna glasa istog korisnika → 1', par.map(opis).join(' | '));
  const POV = (await (async () => {
    const k = await novi('a4');
    const o = await objaviMora(k, await materijal(k, 'Povlačim ' + tok, gradivo('pov')));
    const r = await rpc(k.jwt, 'povuci_objavu', { p_id: o.id });
    if (!uspjeh(r)) throw new Error('priprema: povuci ' + opis(r));
    return o;
  })()).id;
  odbija(await glasaj(V1, POV), 'P0002', 'objava_nema', 'glas na povučenu objavu');

  // ================= c KORISNOST =================
  nova('c korisnost');
  const ka = await korisnost(so.ANON, STARA);
  tvrdi(uspjeh(ka) && isDeepStrictEqual(ka.json, { korisno: 3, moj_glas: null, spremljeno: null }), 'anon: {korisno:3, moj_glas:null, spremljeno:null}', opis(ka));
  const kb = await korisnost(V2.jwt, STARA);
  tvrdi(uspjeh(kb) && isDeepStrictEqual(kb.json, { korisno: 3, moj_glas: true, spremljeno: null }), 'glasač bez kopije: moj_glas true, spremljeno null', opis(kb));
  odbija(await korisnost(so.ANON, so.NULA), 'P0002', 'objava_nema', 'nepostojeća objava');
  odbija(await korisnost(so.ANON, POV), 'P0002', 'objava_nema', 'povučena objava');

  // ================= d SPREMI (bez slika) =================
  nova('d spremi');
  const S = await novi('s');
  const polica = await cvor(S, 'Moja polica', 'folder');
  const studij = await cvor(S, 'Nije polica', 'study', polica);
  const tudja = await cvor(V1, 'Tuđa polica', 'folder');
  const A1polica = await cvor(A1, 'Autorova polica', 'folder');
  odbija400(await spremi(A1, STARA, A1polica), 'spremi_vlastita', 'autor sprema svoju');
  odbija(await spremi(S, STARA, tudja), 'P0001', 'node_denied', 'tuđa polica');
  odbija400(await spremi(S, STARA, studij), 'spremi_polica', 'study-čvor kao polica');
  const pv = await spremi(S, STARA, polica, { p_verzija: 7 });
  tvrdi(greska(pv, 'PT409', 'spremi_promijenjena') && pv.status === 409, 'kriva p_verzija → 409/PT409 spremi_promijenjena', opis(pv));
  odbija(await spremi(S, so.NULA, polica), 'P0002', 'objava_nema', 'nepostojeća objava');
  odbija(await spremi(S, POV, polica), 'P0002', 'objava_nema', 'povučena objava');
  tvrdi((await djeca(polica)).length === 1, 'odbijeni pokušaji nisu ništa stvorili na polici', 'djece ≠ 1');
  const s1 = await spremi(S, STARA, polica, { p_verzija: 1 });
  tvrdi(uspjeh(s1) && s1.json.nova === true && s1.json.verzija === 1 && !!s1.json.node, 'spremi → {node, nova:true, verzija:1}', opis(s1));
  if (!uspjeh(s1)) throw new Error('bez spremljene kopije nema daljnjih tvrdnji');
  const kopija = s1.json.node;
  const c = await cvorRed(kopija);
  tvrdi(!!c && c.kind === 'study' && c.parent_id === polica && c.owner_id === S.id && c.name === 'Zeta ' + tok && c.deleted_at === null,
    'kopija je study-čvor pod spremačevom policom, ime = naslov', JSON.stringify(c));
  const orig = await snimka(STARA);
  tvrdi(isDeepStrictEqual(await sadrzaj(kopija), orig), 'node_content.payload == snimka', 'razlika');
  const sm = await zahtjev('/rest/v1/node_content?node_id=eq.' + kopija + '&select=payload', { headers: zaglavlja(S.jwt) });
  tvrdi(uspjeh(sm) && sm.json.length === 1 && isDeepStrictEqual(sm.json[0].payload, orig), 'spremač svoju kopiju čita kroz RLS', opis(sm));
  const s2 = await spremi(S, STARA, polica);
  tvrdi(uspjeh(s2) && s2.json.nova === false && s2.json.node === kopija && (await djeca(polica)).length === 2, 'drugi poziv → nova:false, isti čvor, bez duplikata', opis(s2));
  const ks = await korisnost(S.jwt, STARA);
  tvrdi(uspjeh(ks) && ks.json.spremljeno === kopija && ks.json.moj_glas === false, 'objava_korisnost spremača nosi id njegove kopije', opis(ks));
  tvrdi((await korisnost(V1.jwt, STARA)).json.spremljeno === null, 'drugi korisnik: spremljeno null', 'nije null');
  const del = await rpc(S.jwt, 'delete_node', { p_id: kopija });
  tvrdi(uspjeh(del), 'spremač obriše kopiju (delete_node)', opis(del));
  tvrdi((await korisnost(S.jwt, STARA)).json.spremljeno === null, 'obrisana kopija: spremljeno null', 'nije null');
  const s3 = await spremi(S, STARA, polica);
  tvrdi(uspjeh(s3) && s3.json.nova === true && s3.json.node !== kopija, 'poslije brisanja novo spremanje daje NOVI čvor', opis(s3));
  const k2 = s3.json.node;

  // nova verzija autora
  const matStara = (await redci('/rest/v1/community_posts?id=eq.' + STARA + '&select=node_id'))[0].node_id;
  await upisi(A1, matStara, gradivo('stara-v2'));
  await pomakni('community_posts', 'id=eq.' + STARA, { updated_at: unatrag(0.1) });
  const v2 = await objaviMora(A1, matStara);
  tvrdi(v2.verzija === 2, 'priprema: autor objavi verziju 2', JSON.stringify(v2));
  const staraV = await spremi(S, STARA, polica, { p_verzija: 1 });
  tvrdi(greska(staraV, 'PT409', 'spremi_promijenjena') && staraV.status === 409, 'p_verzija 1 poslije nove verzije → 409 spremi_promijenjena', opis(staraV));
  const s4 = await spremi(S, STARA, polica);
  tvrdi(uspjeh(s4) && s4.json.nova === true && s4.json.verzija === 2 && s4.json.node !== k2 && isDeepStrictEqual(await sadrzaj(k2), orig),
    'nova verzija → nova kopija; stara kopija ostaje nepromijenjena', opis(s4));
  const kopijaV2 = await sadrzaj(s4.json.node);
  const pov = await rpc(A1.jwt, 'povuci_objavu', { p_id: STARA });
  tvrdi(uspjeh(pov), 'autor povuče objavu', opis(pov));
  const c2 = await cvorRed(s4.json.node);
  tvrdi(!!c2 && c2.deleted_at === null && isDeepStrictEqual(await sadrzaj(s4.json.node), kopijaV2) && JSON.stringify(kopijaV2).includes('stara-v2'),
    'kopija ostaje živa i nepromijenjena poslije povuci_objavu', JSON.stringify(c2));

  await slikeSpremanje(S, polica);
  await profilTvrdnje(V1, V2, A2);
  await ovlasti(admin, S, polica, NOVA);
  await brane(tok, NOVA);
  await brisanje(S, polica);
  await izvor(V1);
  await video();
  await triArgumenta(V1);
  await novaVerzija();
  await pokusaji();

  // ================= g BEZ TUĐEG IDENTITETA =================
  nova('g bez user_id');
  const ids = stanje.korisnici.map((x) => x.toLowerCase());
  for (const ime of ['zajednica_popis', 'objava_korisnost', 'profil_javni', 'materijal_izvor']) {
    const moji = javni.filter((j) => j.ime === ime);
    const svi = moji.map((j) => j.tekst).join('\n').toLowerCase();
    const kontrola = ime === 'objava_korisnost' ? svi.includes('"spremljeno"') && svi.includes(kopija.toLowerCase())
      : ime === 'materijal_izvor' ? /"autor": "mz[0-9a-f]{10}"/.test(svi) : svi.includes(A2.nadimak);
    tvrdi(moji.length > 3 && kontrola, ime + ': kontrola, ' + moji.length + ' odgovora skupljeno i pretraga vidi poznat sadržaj', svi.slice(0, 200));
    const curi = ids.filter((id) => svi.includes(id));
    tvrdi(curi.length === 0, ime + ': nijedan user_id test korisnika (' + ids.length + ')', curi.join(','));
    tvrdi(!svi.includes('avatar') && !svi.includes('@sokrat-test.invalid'), ime + ': nema putanje slike profila ni maila', svi.slice(Math.max(0, svi.indexOf('avatar') - 80), svi.indexOf('avatar') + 80));
  }
}

// ================= e SPREMI SA SLIKAMA =================
async function slikeSpremanje(S, polica) {
  nova('e spremi sa slikama');
  const P = await objavaSaSlikama('img');
  const orig = await snimka(P.post);
  tvrdi((JSON.stringify(orig).match(/"post-img:/g) || []).length === 2, 'priprema: snimka nosi 2 post-img:', JSON.stringify(orig));
  const prijeDatoteka = await sveSlike(S.id);
  const nodova = (await djeca(polica)).length;

  odbija400(await spremi(S, P.post, polica), 'spremi_slike', 'izravan spremi_objavu bez p_slike');
  const cvorId = crypto.randomUUID();
  const lazne = (cilj) => Object.fromEntries(Object.values(orig.prva.learn.blocks).filter((b) => b.type === 'image')
    .map((b, i) => [b.src.slice('post-img:'.length), cilj + '/' + i + '.png']));
  odbija400(await spremi(S, P.post, polica, { p_node: cvorId, p_slike: lazne(S.id + '/' + cvorId) }), 'spremi_slike', 'p_slike na nepostojeće datoteke');
  odbija400(await spremi(S, P.post, polica, { p_node: cvorId, p_slike: lazne(P.k.id + '/' + P.node) }), 'spremi_slike', 'p_slike u tuđem prefiksu');
  tvrdi((await djeca(polica)).length === nodova, 'odbijeni pokušaji nisu stvorili čvor', 'broj djece se promijenio');

  const bez = await edge('spremi-objavu', null, { objava: P.post, polica });
  tvrdi(bez.status === 401, 'Edge bez tokena → 401', opis(bez));
  const anon = await spremiEdge(so.ANON, P.post, polica);
  tvrdi([401, 403].includes(anon.status), 'Edge s anon ključem → 401/403', opis(anon));
  for (const [sto, tijelo, sirovo, kod] of [
    ['tijelo koje nije JSON', null, 'nije-json', 'bad_json'], ['bez polica', { objava: P.post }, undefined, 'neispravno'],
    ['objava nije uuid', { objava: 'x', polica }, undefined, 'neispravno'], ['polica broj', { objava: P.post, polica: 5 }, undefined, 'neispravno']
  ]) {
    const r = await edge('spremi-objavu', S.jwt, tijelo, sirovo);
    tvrdi(r.status === 400 && r.json && r.json.error === kod, 'Edge: ' + sto + ' → 400 ' + kod, opis(r));
  }
  // autorova VLASTITA polica: tuđa bi stala već na provjeri police (priprema je prije autorstva)
  const vl = await spremiEdge(P.k.jwt, P.post, await cvor(P.k, 'Autorova polica', 'folder'));
  tvrdi(vl.status === 400 && vl.json.error === 'spremi_vlastita', 'Edge: autor sprema svoju → 400 spremi_vlastita', opis(vl));
  const nm = await spremiEdge(S.jwt, so.NULA, polica);
  tvrdi(nm.status === 404 && nm.json.error === 'objava_nema', 'Edge: nepostojeća objava → 404 objava_nema', opis(nm));
  const V = await novi('ip', { nadimak: false });
  const tudja = await cvor(V, 'Tuđa polica', 'folder');
  const tp = await spremiEdge(S.jwt, P.post, tudja);
  tvrdi(tp.status === 403 && tp.json.error === 'node_denied', 'Edge: tuđa polica → 403 node_denied', opis(tp));
  tvrdi(isDeepStrictEqual(await sveSlike(S.id), prijeDatoteka) && (await sveSlike(V.id)).length === 0,
    'Edge poslije odbijene police ne ostavlja ni jednu datoteku', JSON.stringify(await sveSlike(S.id)));

  const r1 = await spremiEdge(S.jwt, P.post, polica);
  tvrdi(r1.status === 200 && r1.json.nova === true && !!r1.json.node, 'Edge spremi → 200, nova:true', opis(r1));
  if (r1.status !== 200) throw new Error('bez kopije sa slikama nema daljnjih tvrdnji');
  const node = r1.json.node;
  const pl = await sadrzaj(node);
  const srcovi = pl.prva.learn.blocks.filter((b) => b.type === 'image').map((b) => b.src);
  const re = new RegExp('^node-img:' + S.id + '/' + node + '/[0-9]{1,2}\\.png$');
  tvrdi(!JSON.stringify(pl).includes('post-img:') && srcovi.length === 2 && srcovi.every((x) => re.test(x)) && srcovi[0] !== srcovi[1],
    'payload kopije: nijedan post-img:, svaka slika node-img:<spremač>/<čvor>/<n>.png', JSON.stringify(srcovi));
  const putevi = srcovi.map((x) => x.slice('node-img:'.length));
  const novih = (await sveSlike(S.id)).filter((x) => !prijeDatoteka.includes(x));
  tvrdi(isDeepStrictEqual(novih, putevi.slice().sort()), 'u spremačevu prefiksu točno te 2 datoteke', JSON.stringify(novih));
  const c0 = await citaSliku(S.jwt, putevi[0]), c1 = await citaSliku(S.jwt, putevi[1]);
  tvrdi(c0.dan && c1.dan && c0.bajtovi.equals(PNG) && c1.bajtovi.equals(PNG2), 'spremač čita obje (potpisani URL), svaka slika na svom mjestu', c0.status + '/' + c1.status);
  for (const [tko, t] of [['treći korisnik', V.jwt], ['autor', P.k.jwt], ['anon', so.ANON]]) {
    const x = await citaSliku(t, putevi[0]);
    tvrdi(!x.dan, tko + ' ne može potpisati kopiju', String(x.status));
  }
  const prije2 = await sveSlike(S.id);
  const r2 = await spremiEdge(S.jwt, P.post, polica);
  tvrdi(r2.status === 200 && r2.json.nova === false && r2.json.node === node && isDeepStrictEqual(await sveSlike(S.id), prije2),
    'drugi poziv → nova:false, isti čvor, bez novih datoteka', opis(r2));

  // istodobno spremanje
  const T = await novi('it', { nadimak: false });
  const tp2 = await cvor(T, 'Polica T', 'folder');
  const par = await Promise.all([spremiEdge(T.jwt, P.post, tp2), spremiEdge(T.jwt, P.post, tp2)]);
  const nove = par.filter((r) => r.status === 200 && r.json.nova === true);
  tvrdi(par.every((r) => r.status === 200) && nove.length === 1 && par[0].json.node === par[1].json.node
    && (await djeca(tp2)).length === 1 && (await sveSlike(T.id)).length === 2,
    'dva istodobna spremanja → jedan čvor i samo njegove 2 datoteke', par.map(opis).join(' | ') + ' | ' + JSON.stringify(await sveSlike(T.id)));

  // povlačenje i brisanje autorova računa
  const pov = await rpc(P.k.jwt, 'povuci_objavu', { p_id: P.post });
  const cist = await edge('objava-slike', so.ANON, { akcija: 'pocisti' });
  tvrdi(uspjeh(pov) && uspjeh(cist), 'autor povuče objavu + pocisti javne slike', opis(pov) + ' | ' + opis(cist));
  const poslije = await citaSliku(S.jwt, putevi[0]);
  tvrdi(poslije.dan && poslije.bajtovi.equals(PNG), 'slike kopije preživljavaju povlačenje', String(poslije.status));
  const da = await zahtjev('/functions/v1/delete-account', { method: 'POST', headers: zaglavlja(P.k.jwt), body: '{}' });
  tvrdi(da.status === 200 && da.json.ok === true, 'autor obriše račun (delete-account)', opis(da));
  const p3 = await citaSliku(S.jwt, putevi[1]);
  tvrdi(!!(await cvorRed(node)) && isDeepStrictEqual(await sadrzaj(node), pl) && p3.dan && p3.bajtovi.equals(PNG2),
    'kopija i njezine slike preživljavaju brisanje autorova računa', String(p3.status));
}

// ================= f PROFIL =================
async function profilTvrdnje(V1, V2, drugiAutor) {
  nova('f profil');
  const F = await novi('f');
  const ident = await rpc(F.jwt, 'set_profile_identity', { p_display_name: 'Fran Probni', p_bio: 'Probni opis profila' });
  const avatar = F.id + '/avatar/' + crypto.randomUUID() + '.png';
  await upload(F, PROFILNE, avatar);
  const img = await rpc(F.jwt, 'set_profile_image', { p_kind: 'avatar', p_path: avatar });
  const post = (await objaviMora(F, await materijal(F, 'Profilni materijal', gradivo('profil')))).id;
  const g = await glasaj(V1, post), g2 = await glasaj(V2, post);
  tvrdi(uspjeh(ident) && uspjeh(img) && uspjeh(g) && uspjeh(g2), 'priprema: ime, opis, avatar, objava, 2 glasa', [ident, img, g, g2].map(opis).join(' | '));

  const zatvoren = { nadimak: F.nadimak, privatan: true, moj: false };
  for (const [tko, t] of [['anon', so.ANON], ['drugi', V1.jwt]]) {
    const r = await profil(t, F.nadimak);
    tvrdi(uspjeh(r) && isDeepStrictEqual(r.json, zatvoren), 'zadano private, ' + tko + ': samo {nadimak, privatan:true, moj:false}', opis(r));
  }
  const moj = await profil(F.jwt, F.nadimak);
  tvrdi(uspjeh(moj) && moj.json.moj === true && moj.json.privatan === false && moj.json.vidljivost === 'private'
    && moj.json.ime === 'Fran Probni' && moj.json.opis === 'Probni opis profila' && moj.json.ukupno === 1 && moj.json.korisno === 2
    && moj.json.objave.length === 1 && moj.json.objave[0].id === post && moj.json.objave[0].korisno === 2,
    'vlasnik vidi sve + vidljivost', opis(moj));
  for (const v of ['public', 'link']) {
    const sv = await rpc(F.jwt, 'set_profile_visibility', { p_vidljivost: v });
    tvrdi(uspjeh(sv) && sv.json.vidljivost === v, "set_profile_visibility '" + v + "'", opis(sv));
    for (const [tko, t, mg] of [['anon', so.ANON, false], ['glasač', V1.jwt, true]]) {
      const r = await profil(t, F.nadimak);
      tvrdi(uspjeh(r) && r.json.privatan === false && r.json.moj === false && r.json.vidljivost === null
        && r.json.ime === 'Fran Probni' && r.json.opis === 'Probni opis profila' && r.json.ukupno === 1 && r.json.korisno === 2
        && r.json.objave.length === 1 && r.json.objave[0].id === post && r.json.objave[0].moj_glas === mg,
        v + ', ' + tko + ': ime, opis, ukupno, korisno, objave (vidljivost null)', opis(r));
    }
  }
  const od = await profil(so.ANON, F.nadimak, 20);
  tvrdi(uspjeh(od) && od.json.ukupno === 1 && isDeepStrictEqual(od.json.objave, []), 'od 20 → prazne objave, ukupno 1', opis(od));
  const velika = await profil(so.ANON, '  ' + F.nadimak.toUpperCase() + ' ');
  tvrdi(uspjeh(velika) && velika.json.nadimak === F.nadimak, 'nadimak bez obzira na velika slova i razmake', opis(velika));
  const nazad = await rpc(F.jwt, 'set_profile_visibility', { p_vidljivost: 'private' });
  const opet = await profil(so.ANON, F.nadimak);
  tvrdi(uspjeh(nazad) && isDeepStrictEqual(opet.json, zatvoren), 'natrag na private → opet samo nadimak', opis(opet));
  odbija(await profil(so.ANON, 'nema_' + hex(5)), 'P0002', 'profil_nema', 'nepoznat nadimak');
  for (const h of ['ab', 'ima razmak', 'x'.repeat(21), '', null]) {
    odbija(await profil(so.ANON, h), 'P0002', 'profil_nema', 'neispravan nadimak ' + JSON.stringify(h));
  }
  for (const v of ['svi', '', null]) {
    odbija400(await rpc(F.jwt, 'set_profile_visibility', { p_vidljivost: v }), 'neispravno', 'set_profile_visibility ' + JSON.stringify(v));
  }
  const an = await rpc(so.ANON, 'set_profile_visibility', { p_vidljivost: 'public' });
  tvrdi(bezPrava(an), 'anon set_profile_visibility → 401/42501', opis(an));
  // nadimak autora bez ikakve postavke (zadano) → private
  const dr = await profil(so.ANON, drugiAutor.nadimak);
  tvrdi(uspjeh(dr) && dr.json.privatan === true && !('objave' in dr.json), 'autor s objavom a bez postavke: private, bez popisa objava', opis(dr));
}

// ================= h OVLASTI =================
async function ovlasti(admin, S, polica, post) {
  nova('h ovlasti');
  for (const [ime, args] of [['oznaci_korisno', { p_id: post, p_korisno: true }], ['spremi_objavu', { p_id: post, p_polica: polica }],
    ['set_profile_visibility', { p_vidljivost: 'public' }]]) {
    const r = await rpc(so.ANON, ime, args);
    tvrdi(bezPrava(r), 'anon ne može ' + ime, opis(r));
  }
  const uloge = [['anon', so.ANON], ['prijavljeni', S.jwt]];
  if (admin) uloge.push(['admin', admin]); else preskoci('admin nad servisnom funkcijom', 'nema STAGING_TEST_ADMIN_*');
  const priprema = { p_user: S.id, p_post: post, p_polica: polica, p_node: crypto.randomUUID() };
  const kontrola = await svc('/rest/v1/rpc/mreza_spremi_pripremi', { method: 'POST', body: JSON.stringify(priprema) });
  tvrdi(uspjeh(kontrola) && kontrola.json.vec === null && kontrola.json.verzija === 1, 'kontrola: service_role zove mreza_spremi_pripremi', opis(kontrola));
  const POMOCNE = {
    mreza_spremi_pripremi: priprema, _mreza_glasova: { p_post: post }, _mreza_moj_glas: { p_post: post, p_uid: S.id },
    _mreza_rang: { p_glasova: 1, p_objavljeno: unatrag(1) }, _mreza_post_slike: { p: {} }, _mreza_bez_videa: { j: {} }
  };
  for (const [ime, args] of Object.entries(POMOCNE)) {
    for (const [tko, t] of uloge) {
      const r = await rpc(t, ime, args);
      tvrdi(bezPrava(r), ime + ' ' + tko + ': nije izvršiva (42501)', opis(r));
    }
  }
  const TABLICE = { community_votes: { post_id: post, user_id: S.id }, community_saves: { post_id: post, user_id: S.id, verzija: 1 } };
  for (const [t, tijelo] of Object.entries(TABLICE)) {
    const prije = await redci('/rest/v1/' + t + '?post_id=eq.' + post + '&select=*');
    const k = await svc('/rest/v1/' + t + '?select=*&limit=1');
    tvrdi(uspjeh(k) && k.json.length === 1, 'kontrola: servisni ključ čita ' + t, opis(k));
    for (const [tko, tok] of uloge) {
      for (const [metoda, put, b] of [['GET', '?select=*&limit=1'], ['POST', '', tijelo], ['PATCH', '?post_id=eq.' + post, { created_at: unatrag(0) }], ['DELETE', '?post_id=eq.' + post]]) {
        const r = await zahtjev('/rest/v1/' + t + put, { method: metoda, headers: zaglavlja(tok), body: b ? JSON.stringify(b) : undefined });
        tvrdi(bezPrava(r), t + ' ' + tko + ' ' + metoda + ': odbijeno (42501)', opis(r));
      }
    }
    tvrdi(isDeepStrictEqual(await redci('/rest/v1/' + t + '?post_id=eq.' + post + '&select=*'), prije), t + ': redovi netaknuti poslije pokušaja', 'promijenjeni');
  }
}

// ================= j BRANE =================
async function brane(tok, post) {
  nova('j brane 200/20');
  const punjenje = Array.from({ length: 200 }, (_, i) => ({ subject_id: PUNJENJE, author_id: stanje.korisnici[0], naslov: 'punjenje ' + i, payload: {}, stanje: 'povucena', created_at: '2026-01-01T00:00:00Z' }));
  const pp = await umetni('community_posts', punjenje);
  if (!uspjeh(pp)) throw new Error('priprema: punjenje ' + opis(pp));
  const ids = pp.json.map((x) => x.id);

  const G = await novi('g', { nadimak: false });
  const gl = await umetni('community_votes', ids.slice(0, 199).map((id) => ({ post_id: id, user_id: G.id })));
  if (!uspjeh(gl)) preskoci('brana 200 glasova', 'service_role ne smije umetati u community_votes kroz REST: ' + opis(gl));
  else {
    const dvjesti = await glasaj(G, post);
    tvrdi(uspjeh(dvjesti), 'kontrola: 200. glas u 24 h prolazi', opis(dvjesti));
    const druga = (await redci('/rest/v1/community_posts?subject_id=eq.' + PREDMET + '&stanje=eq.ziva&id=neq.' + post + '&select=id&limit=1'))[0].id;
    const preko = await glasaj(G, druga);
    tvrdi(greska(preko, '53400', 'glas_limit') && preko.json.message.includes('200'), '201. glas → glas_limit (200 u 24 h)', opis(preko));
    await pomakni('community_votes', 'user_id=eq.' + G.id + '&post_id=eq.' + ids[0], { created_at: unatrag(25) });
    const opet = await glasaj(G, druga);
    tvrdi(uspjeh(opet), 'glas stariji od 24 h se ne broji → opet prolazi', opis(opet));
  }

  // Spremanje: SVE pravim pozivima. 20 kopija ISTE objave („spremi → obriši kopiju → spremi"), 21. staje.
  const A = await novi('ja');
  const drugaObj = (await objaviMora(A, await materijal(A, 'Za branu ' + tok, gradivo('brana')))).id;
  const L = await novi('l', { nadimak: false });
  const lp = await cvor(L, 'Polica L', 'folder');
  const ishodi = [];
  let zadnja = null;
  for (let i = 0; i < 20; i++) {
    const r = await spremi(L, post, lp);
    ishodi.push(uspjeh(r) && r.json.nova === true ? r.json.node : null);
    if (!uspjeh(r)) break;
    zadnja = r.json.node;
    if (i < 19) {
      const d = await rpc(L.jwt, 'delete_node', { p_id: zadnja });
      if (!uspjeh(d)) throw new Error('priprema: delete_node ' + opis(d));
    }
  }
  tvrdi(ishodi.length === 20 && ishodi.every(Boolean) && new Set(ishodi).size === 20, '20 kopija iste objave (spremi/obriši) prolazi, svaka nov čvor', JSON.stringify(ishodi));
  const redovaL = () => brojRedova('/rest/v1/community_saves?user_id=eq.' + L.id + '&select=id');
  tvrdi(await redovaL() === 20, 'community_saves: red po kopiji (20)', String(await redovaL()));
  const isti = await spremi(L, post, lp);
  tvrdi(uspjeh(isti) && isti.json.nova === false && isti.json.node === zadnja, 'na punoj brani ponovljeni poziv uz živu kopiju vraća nju', opis(isti));
  const preko = await spremi(L, drugaObj, lp);
  tvrdi(greska(preko, '53400', 'spremi_limit'), 'druga objava na punoj brani → spremi_limit (RPC)', opis(preko));
  const e = await spremiEdge(L.jwt, drugaObj, lp);
  tvrdi(e.status === 429 && e.json.error === 'spremi_limit', 'druga objava na punoj brani → 429 spremi_limit (Edge)', opis(e));
  const del = await rpc(L.jwt, 'delete_node', { p_id: zadnja });
  const dvadeseti1 = await spremi(L, post, lp);
  tvrdi(uspjeh(del) && greska(dvadeseti1, '53400', 'spremi_limit'), '21. kopija iste objave (poslije brisanja) → spremi_limit 53400 (RPC)', opis(dvadeseti1));
  const e2 = await spremiEdge(L.jwt, post, lp);
  tvrdi(e2.status === 429 && e2.json.error === 'spremi_limit', '21. kopija iste objave → 429 spremi_limit (Edge)', opis(e2));
  tvrdi(await redovaL() === 20 && (await djeca(lp)).length === 0, 'odbijeni pokušaji ne pišu ni red ni čvor', String(await redovaL()));
  opazi('53400 (spremi_limit) kroz PostgREST RPC dolazi kao HTTP ' + dvadeseti1.status);
  const prvi = (await redci('/rest/v1/community_saves?user_id=eq.' + L.id + '&select=id&order=id.asc&limit=1'))[0].id;
  await pomakni('community_saves', 'id=eq.' + prvi, { created_at: unatrag(25) });
  const opet = await spremi(L, post, lp);
  tvrdi(uspjeh(opet) && opet.json.nova === true, 'kopija starija od 24 h se ne broji → opet prolazi (vrijeme pomaknuto servisnim ključem)', opis(opet));
}

// ================= i BRISANJE RAČUNA =================
async function brisanje(S, polica) {
  nova('i brisanje računa');
  const A = await novi('da');
  const post = (await objaviMora(A, await materijal(A, 'Za brisanje', gradivo('del')))).id;
  const G1 = await novi('dg1', { nadimak: false }), G2 = await novi('dg2', { nadimak: false });
  const a = await glasaj(G1, post), b = await glasaj(G2, post);
  const sp = await spremi(S, post, polica);
  tvrdi(uspjeh(a) && uspjeh(b) && uspjeh(sp) && (await korisnost(so.ANON, post)).json.korisno === 2, 'priprema: 2 glasa i 1 kopija', opis(sp));
  if (!uspjeh(sp)) return;
  const prije = await sadrzaj(sp.json.node);
  const d1 = await svc('/auth/v1/admin/users/' + G1.id, { method: 'DELETE' });
  const k = await korisnost(so.ANON, post);
  tvrdi(uspjeh(d1) && k.json.korisno === 1 && await brojRedova('/rest/v1/community_votes?user_id=eq.' + G1.id + '&select=post_id') === 0,
    'brisanje glasača briše njegov glas (2 → 1)', opis(d1) + ' | ' + opis(k));
  const d2 = await svc('/auth/v1/admin/users/' + A.id, { method: 'DELETE' });
  tvrdi(uspjeh(d2), 'autor obrisan (admin API)', opis(d2));
  tvrdi(await brojRedova('/rest/v1/community_posts?id=eq.' + post + '&select=id') === 0
    && await brojRedova('/rest/v1/community_votes?post_id=eq.' + post + '&select=post_id') === 0
    && await brojRedova('/rest/v1/community_saves?post_id=eq.' + post + '&select=post_id') === 0, 'objava, glasovi i red spremanja su nestali', 'ostalo');
  const c = await cvorRed(sp.json.node);
  tvrdi(!!c && c.deleted_at === null && c.owner_id === S.id && isDeepStrictEqual(await sadrzaj(sp.json.node), prije),
    'spremačeva kopija ostaje živa i nepromijenjena', JSON.stringify(c));
}

// ================= l, m, n: IZVOR KOPIJE · materijal_izvor · KOPIJA SE NE OBJAVLJUJE =================
const izvorCvora = async (id) => (await redci('/rest/v1/nodes?id=eq.' + id + '&select=source_post_id,source_saved_at'))[0];
const izvorRpc = (tok, p_nodes) => rpc(tok, 'materijal_izvor', { p_nodes });
const bezPotpisa = (node) => [{ node, objava: null, predmet: null, autor: null }];

async function izvor(drugi) {
  nova('l izvor na čvoru');
  const A = await novi('ia'), B = await novi('ib');
  const pA = (await objaviMora(A, await materijal(A, 'Izvor A', gradivo('ia')))).id;
  const pB = (await objaviMora(B, await materijal(B, 'Izvor B', gradivo('ib')))).id;
  const S = await novi('is'), T = await novi('it2', { nadimak: false });
  const polica = await cvor(S, 'Polica izvora', 'folder');
  const obican = await cvor(S, 'Običan', 'study', polica);
  const spremiMora = async (k, post, p) => { const r = await spremi(k, post, p); if (!uspjeh(r)) throw new Error('priprema: spremi ' + opis(r)); return r.json.node; };
  const prije = Date.now();
  const kA = await spremiMora(S, pA, polica);
  const kB = await spremiMora(S, pB, polica);
  const obrisana = await (async () => {
    const id = await spremiMora(drugi, pA, await cvor(drugi, 'Polica drugog', 'folder'));
    return id;
  })();
  const tp = await cvor(T, 'Polica T', 'folder');
  const tudja = await spremiMora(T, pA, tp);
  const iz = await izvorCvora(kA);
  tvrdi(iz.source_post_id === pA && !!iz.source_saved_at && Math.abs(Date.parse(iz.source_saved_at) - prije) < 120000,
    'kopija ima source_post_id = objava i source_saved_at ≈ sada', JSON.stringify(iz));
  for (const [sto, id] of [['običan materijal', obican], ['polica', polica]]) {
    const r = await izvorCvora(id);
    tvrdi(r.source_post_id === null && r.source_saved_at === null, sto + ': oba stupca null', JSON.stringify(r));
  }
  const lazno = { p_source_post_id: pA, p_source_saved_at: unatrag(0) };
  for (const [ime, args] of [['create_node', { p_parent: polica, p_kind: 'study', p_name: 'lažna kopija' }], ['rename_node', { p_id: obican, p_name: 'x' }],
    ['publish_node', { p_node_id: obican, p_payload: gradivo('x'), p_base_version: 1 }]]) {
    const r = await rpc(S.jwt, ime, Object.assign({}, args, lazno));
    tvrdi(r.status === 404 && r.json.code === 'PGRST202', ime + ' ne prima source_* (PGRST202)', opis(r));
  }
  for (const [metoda, put] of [['PATCH', '?id=eq.' + obican], ['POST', '']]) {
    const tijelo = metoda === 'PATCH' ? { source_post_id: pA, source_saved_at: unatrag(0) }
      : { owner_id: S.id, parent_id: polica, kind: 'study', name: 'mimo', position: 9, source_post_id: pA };
    const r = await zahtjev('/rest/v1/nodes' + put, { method: metoda, headers: zaglavlja(S.jwt), body: JSON.stringify(tijelo) });
    tvrdi(bezPrava(r), 'izravan ' + metoda + ' na nodes sa source_* → 42501', opis(r));
  }
  const skini = await zahtjev('/rest/v1/nodes?id=eq.' + kA, { method: 'PATCH', headers: zaglavlja(S.jwt), body: JSON.stringify({ source_post_id: null, source_saved_at: null }) });
  const po = await izvorCvora(kA);
  tvrdi(bezPrava(skini) && po.source_post_id === pA && po.source_saved_at === iz.source_saved_at, 'vlasnik ne može skinuti biljeg sa svoje kopije', opis(skini));
  const pre = await rpc(S.jwt, 'rename_node', { p_id: kA, p_name: 'Preimenovana kopija' });
  await upisi(S, kA, gradivo('dorada'));
  const po2 = await izvorCvora(kA);
  tvrdi(uspjeh(pre) && po2.source_post_id === pA && po2.source_saved_at === iz.source_saved_at, 'preimenovanje i dorada sadržaja ne diraju biljeg', JSON.stringify(po2));

  // ---- m
  nova('m materijal_izvor');
  const red = (node, post, k) => ({ node, objava: post, predmet: PREDMET, autor: k.nadimak });
  const poId = (a) => a.slice().sort((x, y) => x.node.localeCompare(y.node));
  const obr = await rpc(drugi.jwt, 'delete_node', { p_id: obrisana });
  const sve = [kA, kB, obican, polica, tudja, so.NULA];
  const m1 = await izvorRpc(S.jwt, sve);
  tvrdi(uspjeh(m1) && isDeepStrictEqual(m1.json, poId([red(kA, pA, A), red(kB, pB, B)])),
    'moje kopije → {node, objava, predmet, autor}; obični, polica, tuđa kopija i nepostojeći se ne vraćaju', opis(m1));
  const mt = await izvorRpc(T.jwt, [kA, tudja]);
  tvrdi(uspjeh(mt) && isDeepStrictEqual(mt.json, [red(tudja, pA, A)]), 'drugi korisnik dobiva samo svoju', opis(mt));
  const ma = await izvorRpc(A.jwt, [kA, kB, tudja]);
  tvrdi(uspjeh(ma) && isDeepStrictEqual(ma.json, []), 'autor objave ne vidi tuđe kopije', opis(ma));
  const md = await izvorRpc(drugi.jwt, [obrisana]);
  tvrdi(uspjeh(obr) && uspjeh(md) && isDeepStrictEqual(md.json, []), 'obrisana kopija se ne vraća', opis(md));
  const prazno = await izvorRpc(S.jwt, []);
  tvrdi(uspjeh(prazno) && isDeepStrictEqual(prazno.json, []), 'prazan niz → []', opis(prazno));
  const puno = Array.from({ length: 1999 }, () => crypto.randomUUID());
  const m2000 = await izvorRpc(S.jwt, puno.concat(kA));
  tvrdi(uspjeh(m2000) && isDeepStrictEqual(m2000.json, [red(kA, pA, A)]), '2000 id-ova prolazi', opis(m2000));
  odbija400(await izvorRpc(S.jwt, puno.concat([kA, kB])), 'neispravno', '2001 id');
  odbija400(await izvorRpc(S.jwt, null), 'neispravno', 'p_nodes null');
  const an = await izvorRpc(so.ANON, [kA]);
  tvrdi(bezPrava(an), 'anon → 401/42501', opis(an));

  // ---- n (prije povlačenja)
  nova('n kopija se ne objavljuje');
  const objavi = (k, node) => rpc(k.jwt, 'objavi_materijal', { p_node: node, p_subject: PREDMET });
  const zabranjena = async (sto, node) => {
    const r = await objavi(S, node);
    tvrdi(greska(r, '42501', 'objava_kopija') && r.status === 403, sto + ' → 403/42501 objava_kopija', opis(r));
  };
  await zabranjena('objava dorađene i preimenovane kopije', kA);
  await zabranjena('objava netaknute kopije', kB);
  // ---- povlačenje i brisanje autora (m + n)
  nova('m materijal_izvor');
  const pov = await rpc(A.jwt, 'povuci_objavu', { p_id: pA });
  const m3 = await izvorRpc(S.jwt, [kA, kB]);
  tvrdi(uspjeh(pov) && uspjeh(m3) && isDeepStrictEqual(m3.json, poId([...bezPotpisa(kA), red(kB, pB, B)])), 'poslije povuci_objavu: objava/predmet/autor null, druga kopija netaknuta', opis(m3));
  tvrdi((await cvorRed(kA)).deleted_at === null, 'kopija poslije povlačenja ostaje', 'obrisana');
  const d = await svc('/auth/v1/admin/users/' + B.id, { method: 'DELETE' });
  const iB = await izvorCvora(kB);
  tvrdi(uspjeh(d) && iB.source_post_id === null && !!iB.source_saved_at, 'brisanje autorova računa: source_post_id NULL, source_saved_at ostaje', opis(d) + ' ' + JSON.stringify(iB));
  const m4 = await izvorRpc(S.jwt, [kB]);
  tvrdi(uspjeh(m4) && isDeepStrictEqual(m4.json, bezPotpisa(kB)) && (await cvorRed(kB)).deleted_at === null, 'poslije brisanja autora: bez potpisa, kopija ostaje', opis(m4));
  nova('n kopija se ne objavljuje');
  await zabranjena('poslije brisanja autorova računa (source_post_id NULL)', kB);
  await zabranjena('poslije povlačenja izvorne objave', kA);
  // kontrola NA KRAJU: vlastita objava troši dnevnu branu (1/24 h), koja se provjerava prije okidača
  const obicnaObjava = (await objaviMora(S, await materijal(S, 'Moje vlastito', gradivo('vlastito')))).id;
  tvrdi(!!obicnaObjava, 'kontrola: isti korisnik vlastiti materijal objavljuje', 'nije');
  const prem = await svc('/rest/v1/community_posts?id=eq.' + obicnaObjava, { method: 'PATCH', body: JSON.stringify({ node_id: kB }) });
  tvrdi(!uspjeh(prem) && !!prem.json && String(prem.json.message).startsWith('objava_kopija'), 'premještanje postojeće objave na kopiju staje na okidaču (servisni ključ)', opis(prem));
}

// ================= o VIDEO =================
async function video() {
  nova('o video');
  const vid = (id) => ({ id, type: 'video', videoId: 'dQw4w9WgXcQ' });
  const lista = { id: 'b3', type: 'list', items: ['prva', 'druga'] };
  const naslov = { id: 'b2', type: 'heading', level: 2, text: 'Naslov' };
  // stavke BEZ ključa `type` (kartice, pitanja, dopune, formatirani tekst) moraju preživjeti filtar videa
  const kartice = [{ id: 'k1', question: 'q', answer: 'a' }];
  const pitanja = [{ id: 'q1', question: 'p?', options: ['da', 'ne'], correct: 0 }];
  const dopune = [{ id: 'f1', sentence: 'Ovo je ___', answer: 'to' }];
  const masni = { id: 'b0', type: 'paragraph', text: [{ text: 'obično ' }, { text: 'masno', b: true }] };
  const sVideom = {
    schemaVersion: 2,
    prva: { name: 'S videom', flashcards: kartice, quiz: pitanja, fillBlanks: dopune, learn: { title: 'T', blocks: [vid('v0'), masni, odlomak('b1', 'prvi'), vid('v1'), naslov, vid('v2'), lista, vid('v3')] } },
    druga: { name: 'Samo video', learn: { blocks: [vid('v4')] } }
  };
  const bez = {
    schemaVersion: 2,
    prva: { name: 'S videom', flashcards: kartice, quiz: pitanja, fillBlanks: dopune, learn: { title: 'T', blocks: [masni, odlomak('b1', 'prvi'), naslov, lista] } },
    druga: { name: 'Samo video', learn: { blocks: [] } }
  };
  const A = await novi('va');
  const pravi = await rpc(A.jwt, 'objavi_materijal', { p_node: await materijal(A, 'Video pravim putem', sVideom), p_subject: PREDMET });
  tvrdi(greska(pravi, '42501', 'objava_poveznice'), 'novi račun video NE objavljuje pravim putem (zato se red umeće servisnim ključem)', opis(pravi));
  const umetniObjavu = async (naziv, payload) => {
    const r = await umetni('community_posts', [{ subject_id: PREDMET, author_id: A.id, naslov: naziv, payload, stanje: 'ziva' }]);
    if (!uspjeh(r)) throw new Error('priprema: umetanje objave ' + opis(r));
    return r.json[0].id;
  };
  const post = await umetniObjavu('Video objava', sVideom);
  const S = await novi('vs', { nadimak: false }), E = await novi('ve', { nadimak: false });
  for (const [put, k, zovi] of [['RPC', S, (p, pol) => spremi(S, p, pol)], ['Edge', E, (p, pol) => spremiEdge(E.jwt, p, pol)]]) {
    const r = await zovi(post, await cvor(k, 'Polica V', 'folder'));
    tvrdi(uspjeh(r) && r.json.nova === true, put + ': objava s videom se sprema', opis(r));
    if (!uspjeh(r)) continue;
    const pl = await sadrzaj(r.json.node);
    tvrdi(!JSON.stringify(pl).includes('"video"'), put + ': kopija nema nijedan blok type=video', JSON.stringify(pl).slice(0, 300));
    tvrdi(isDeepStrictEqual(pl.prva.learn.blocks.map((x) => x.id), ['b0', 'b1', 'b2', 'b3']), put + ': ostali blokovi i njihov redoslijed netaknuti', JSON.stringify(pl.prva.learn.blocks));
    for (const [sto, polje] of [['kartice', 'flashcards'], ['pitanja', 'quiz'], ['dopune', 'fillBlanks']]) {
      tvrdi(isDeepStrictEqual(pl.prva[polje], bez.prva[polje]), put + ': ' + sto + ' u kopiji netaknute', JSON.stringify(pl.prva[polje]));
    }
    tvrdi(isDeepStrictEqual(pl.prva.learn.blocks.find((x) => x.id === 'b0'), masni), put + ': formatirani tekst (niz runova) netaknut', JSON.stringify(pl.prva.learn.blocks.find((x) => x.id === 'b0')));
    tvrdi(isDeepStrictEqual(pl, bez), put + ': kopija == snimka bez videa', JSON.stringify(pl).slice(0, 400));
  }
  tvrdi(isDeepStrictEqual(await snimka(post), sVideom), 'snimka autora nije dirnuta', 'promijenjena');

  // ugniježđen video: strogi profil ne poznaje blok s vlastitim `blocks`, pa se dubina mjeri na samoj funkciji
  const ugn = { a: { blocks: [{ type: 'callout', id: 'c', blocks: [odlomak('p1', 'x'), vid('n1'), { id: 'g', type: 'group', blocks: [vid('n2'), odlomak('p2', 'y')] }] }, vid('n3')] } };
  const ocek = { a: { blocks: [{ type: 'callout', id: 'c', blocks: [odlomak('p1', 'x'), { id: 'g', type: 'group', blocks: [odlomak('p2', 'y')] }] }] } };
  const fn = await svc('/rest/v1/rpc/_mreza_bez_videa', { method: 'POST', body: JSON.stringify({ j: ugn }) });
  tvrdi(uspjeh(fn) && isDeepStrictEqual(fn.json, ocek), '_mreza_bez_videa (servisni ključ): dubinski, i u bloku s vlastitim blocks', opis(fn));
  const nepoznat = await umetniObjavu('Ugniježđeni video', { schemaVersion: 2, prva: { name: 'U', learn: { blocks: [{ id: 'c', type: 'callout', text: 't', blocks: [odlomak('p1', 'x'), vid('n1')] }] } } });
  const pol = await cvor(S, 'Polica V2', 'folder');
  const u = await spremi(S, nepoznat, pol);
  tvrdi(greska(u, '22023', 'sadrzaj_neispravan') && (await djeca(pol)).length === 0, 'blok s vlastitim blocks ne prolazi profil pri spremanju: sadrzaj_neispravan, ništa ne nastaje', opis(u));
}

// ================= p TRI ARGUMENTA =================
async function triArgumenta(v) {
  nova('p popis s 3 argumenta');
  for (const [tko, t] of [['anon', so.ANON], ['prijavljeni', v.jwt]]) {
    const r = await rpc(t, 'zajednica_popis', { p_subject: PREDMET, p_offset: 0, p_poredak: 'novo' });
    tvrdi(!uspjeh(r) && !!r.json && ((r.status === 404 && r.json.code === 'PGRST202') || (r.status === 300 && r.json.code === 'PGRST203')),
      tko + ': {p_subject,p_offset,p_poredak} → jasna greška (PGRST202/203), ne tiho pogođena funkcija', opis(r));
  }
}

// ================= q NOVA VERZIJA NE DIŽE =================
async function novaVerzija() {
  nova('q nova verzija ne diže');
  const A = await novi('qa'), B = await novi('qb');
  const mA = await materijal(A, 'Starija A', gradivo('qa1'));
  const a = (await objaviMora(A, mA, { p_subject: POREDAK })).id;
  const b = (await objaviMora(B, await materijal(B, 'Novija B', gradivo('qb')), { p_subject: POREDAK })).id;
  await pomakni('community_posts', 'id=eq.' + a, { created_at: unatrag(3), updated_at: unatrag(3) });
  await pomakni('community_posts', 'id=eq.' + b, { created_at: unatrag(1), updated_at: unatrag(1) });
  const red = async (poredak) => popis(so.ANON, { p_poredak: poredak }, POREDAK);
  const prije = await red('novo');
  const prijeA = prije.json.objave.find((o) => o.id === a);
  await upisi(A, mA, gradivo('qa2'));
  const v2 = await objaviMora(A, mA, { p_subject: POREDAK });
  tvrdi(v2.id === a && v2.verzija === 2, 'priprema: autor A objavi verziju 2 (brana 60 s zaobiđena pomakom updated_at)', JSON.stringify(v2));
  for (const poredak of ['najbolje', 'novo']) {
    const r = await red(poredak);
    tvrdi(isDeepStrictEqual(idevi(r), [b, a]), "'" + poredak + "': B i dalje ispred A", JSON.stringify(idevi(r)));
    const x = r.json.objave.find((o) => o.id === a);
    tvrdi(x.objavljeno === prijeA.objavljeno && x.verzija === 2 && Date.parse(x.izmijenjeno) > Date.parse(prijeA.izmijenjeno),
      "'" + poredak + "': A.objavljeno nepromijenjen, izmijenjeno novije", JSON.stringify(x));
  }
}

// ================= r PRIPREMA PRIJE KOPIRANJA · BRANA PO POKUŠAJU · `post-img:` KAO TEKST =================
const pokusajiRed = (k) => redci('/rest/v1/community_saves?user_id=eq.' + k.id + '&select=node_id,pokusaj');
async function pokusaji() {
  nova('r priprema i brana');
  // `zdrava` ima obje javne slike; `pukla` je ostala bez DRUGE (maknuta servisnim ključem), pa Edge na njoj
  // prođe pripremu, kopira prvu sliku i padne na drugoj: pravi pad POSLIJE pripreme.
  const zdrava = await objavaSaSlikama('rz');
  const pukla = await objavaSaSlikama('rp');
  const dr = await svc('/storage/v1/object/' + OBJ, { method: 'DELETE', body: JSON.stringify({ prefixes: [pukla.kljuc + '/1.png'] }) });
  const ostale = (await svcList(OBJ, pukla.kljuc)).map((x) => x.name);
  tvrdi(uspjeh(dr) && isDeepStrictEqual(ostale, ['0.png']), 'priprema: objavi „pukla" nedostaje druga javna slika', opis(dr) + ' ' + JSON.stringify(ostale));

  const L = await novi('rl', { nadimak: false }), V = await novi('rv', { nadimak: false });
  const polica = await cvor(L, 'Polica R', 'folder');
  const studij = await cvor(L, 'Materijal kao polica', 'study', polica);
  const obrisana = await cvor(L, 'Obrisana polica', 'folder');
  const del = await rpc(L.jwt, 'delete_node', { p_id: obrisana });
  if (!uspjeh(del)) throw new Error('priprema: delete_node ' + opis(del));
  const tudja = await cvor(V, 'Tuđa polica R', 'folder');
  const datoteke = async () => [await sveSlike(L.id), await sveSlike(V.id)];
  const nista = [[], []];

  // (a) kriva polica staje PRIJE Storagea: na „pukloj" objavi bi svaki pokušaj kopiranja završio s 409
  for (const [sto, cilj, status, kod] of [
    ['nepostojeća polica', so.NULA, 403, 'node_denied'], ['tuđa polica', tudja, 403, 'node_denied'],
    ['obrisana polica', obrisana, 403, 'node_deleted'], ['study-čvor kao polica', studij, 400, 'spremi_polica']
  ]) {
    for (const [koja, o] of [['zdrava', zdrava], ['pukla', pukla]]) {
      const e = await spremiEdge(L.jwt, o.post, cilj);
      tvrdi(e.status === status && !!e.json && e.json.error === kod, sto + ', objava ' + koja + ': Edge → ' + status + ' ' + kod, opis(e));
    }
    const pr = await svc('/rest/v1/rpc/mreza_spremi_pripremi', { method: 'POST',
      body: JSON.stringify({ p_user: L.id, p_post: zdrava.post, p_polica: cilj, p_node: crypto.randomUUID() }) });
    tvrdi(!uspjeh(pr) && !!pr.json && String(pr.json.message).startsWith(kod), sto + ': priprema (servisni ključ) odbija i ne vraća popis slika', opis(pr));
    tvrdi(isDeepStrictEqual(await datoteke(), nista), sto + ': nijedna datoteka ni kod spremača ni kod vlasnika tuđe police', JSON.stringify(await datoteke()));
  }
  tvrdi((await pokusajiRed(L)).length === 0, 'odbijena polica ne upisuje pokušaj (ne troši branu)', JSON.stringify(await pokusajiRed(L)));
  tvrdi((await djeca(polica)).length === 1, 'na polici nije ništa nastalo', 'djece ≠ 1');

  // (b) pad POSLIJE pripreme: red pokušaja ostaje (node_id null) i troši branu
  const prvi = await spremiEdge(L.jwt, pukla.post, polica);
  tvrdi(prvi.status === 409 && !!prvi.json && prvi.json.error === 'spremi_promijenjena', 'kontrola: dobra polica na „pukloj" objavi pada tek na kopiranju (409)', opis(prvi));
  const red1 = await pokusajiRed(L);
  tvrdi(red1.length === 1 && red1[0].node_id === null && !!red1[0].pokusaj, 'neuspjeli pokušaj upisan: node_id NULL, pokusaj = čvor', JSON.stringify(red1));
  tvrdi((await sveSlike(L.id)).length === 0, 'već kopirana prva slika obrisana poslije pada', JSON.stringify(await sveSlike(L.id)));
  const NEUSPJEHA = 19;
  const ishodi = [prvi.status];
  for (let i = 1; i < NEUSPJEHA; i++) ishodi.push((await spremiEdge(L.jwt, pukla.post, polica)).status);
  const red19 = await pokusajiRed(L);
  tvrdi(ishodi.length === 19 && ishodi.every((x) => x === 409) && red19.length === 19 && red19.every((x) => x.node_id === null)
    && new Set(red19.map((x) => x.pokusaj)).size === 19, '19 neuspjelih pokušaja kroz Edge = 19 redova, svaki svoj', JSON.stringify(ishodi) + ' redova ' + red19.length);

  // 20. legitimno spremanje: vlastiti pokušaj se ne broji
  const dvadeseti = await spremiEdge(L.jwt, zdrava.post, polica);
  tvrdi(dvadeseti.status === 200 && !!dvadeseti.json && dvadeseti.json.nova === true, '20. spremanje (19 neuspjelih prije) kroz Edge PROLAZI', opis(dvadeseti));
  const red20 = await pokusajiRed(L);
  tvrdi(red20.length === 20 && red20.filter((x) => x.node_id !== null).length === 1
    && !!dvadeseti.json && red20.some((x) => x.node_id === dvadeseti.json.node && x.pokusaj === dvadeseti.json.node),
  'uspjeh popuni vlastiti pokušaj (20 redova, ne 21)', 'redova ' + red20.length);
  const slikeL = await sveSlike(L.id);
  tvrdi(slikeL.length === 2, 'kopija 20. spremanja ima svoje 2 slike', JSON.stringify(slikeL));

  // 21. → limit, i to PRIJE kopiranja
  const d2 = dvadeseti.json && dvadeseti.json.node ? await rpc(L.jwt, 'delete_node', { p_id: dvadeseti.json.node }) : null;
  tvrdi(!!d2 && uspjeh(d2), 'priprema: kopija obrisana da 21. poziv ne vrati postojeću', d2 ? opis(d2) : 'nema kopije');
  for (const [koja, o] of [['zdrava', zdrava], ['pukla', pukla]]) {
    const e = await spremiEdge(L.jwt, o.post, polica);
    tvrdi(e.status === 429 && !!e.json && e.json.error === 'spremi_limit', '21. pokušaj, objava ' + koja + ' → 429 spremi_limit', opis(e));
  }
  tvrdi((await pokusajiRed(L)).length === 20 && isDeepStrictEqual(await sveSlike(L.id), slikeL), 'preko granice: ni novog reda ni nove datoteke', 'promijenjeno');

  // (c) tekst koji počinje s `post-img:` a nije puni oblik slike nije slika
  const tekstovi = ['post-img: ovo je samo tekst', 'post-img:abc/1.png', 'post-img:' + crypto.randomUUID() + '/1.txt'];
  const kartice = tekstovi.map((t, i) => ({ id: 'k' + i, question: 'Pojam ' + i, answer: t }));
  const txt = await objavaSaSlikama('rt', [PNG], kartice);
  const C = await novi('rc', { nadimak: false });
  const cp = await cvor(C, 'Polica C', 'folder');
  const c = await spremiEdge(C.jwt, txt.post, cp);
  if (tvrdi(c.status === 200 && !!c.json && c.json.nova === true, 'objava s tekstom `post-img:…` sprema se kroz Edge (nova:true)', opis(c))) {
    const pl = await sadrzaj(c.json.node);
    tvrdi(isDeepStrictEqual(pl.prva.flashcards, kartice), 'tekst kartica u kopiji netaknut', JSON.stringify(pl.prva.flashcards));
    const src = pl.prva.learn.blocks.filter((b) => b.type === 'image').map((b) => b.src);
    tvrdi(src.length === 1 && src[0].startsWith('node-img:' + C.id + '/' + c.json.node + '/') && (await sveSlike(C.id)).length === 1,
      'prava slika iste objave kopirana je (jedna datoteka)', JSON.stringify(src));
  }
}

// ================= k POMETENOST =================
const inUpit = (a) => 'in.(' + a.join(',') + ')';
async function pometi() {
  const d = (p) => svc(p, { method: 'DELETE' }).catch(() => {});
  await d('/rest/v1/community_posts?subject_id=' + inUpit(PREDMETI));
  if (stanje.korisnici.length) {
    const r = await svc('/rest/v1/community_post_keys?user_id=' + inUpit(stanje.korisnici) + '&select=kljuc').catch(() => null);
    for (const q of (r && Array.isArray(r.json) ? r.json : [])) if (!stanje.kljucevi.includes(q.kljuc)) stanje.kljucevi.push(q.kljuc);
  }
  for (const k of stanje.kljucevi) {
    const puts = (await svcList(OBJ, k).catch(() => [])).map((x) => k + '/' + x.name);
    if (puts.length) await svc('/storage/v1/object/' + OBJ, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }).catch(() => {});
    await d('/rest/v1/community_post_keys?kljuc=eq.' + k);
  }
  for (const id of stanje.korisnici) {             // Storage PRIJE računa (vlasnik objekata)
    for (const bucket of [BUCKET, PROFILNE]) {
      const puts = await sveSlike(id, bucket).catch(() => []);
      if (puts.length) await svc('/storage/v1/object/' + bucket, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }).catch(() => {});
    }
  }
  await so.pometi().catch(() => {});
  if (stanje.nadimci.length) await d('/rest/v1/reserved_handles?handle=' + inUpit(stanje.nadimci));
  await d('/rest/v1/community_subjects?subject_id=' + inUpit(PREDMETI));
}
async function pometenost() {
  nova('k pometenost');
  await pometi();
  const prazno = async (ime, put) => { const r = await svc(put); tvrdi(Array.isArray(r.json) && r.json.length === 0, ime, opis(r)); };
  await prazno('nema testnih objava', '/rest/v1/community_posts?subject_id=' + inUpit(PREDMETI) + '&select=id');
  await prazno('testni predmeti obrisani', '/rest/v1/community_subjects?subject_id=' + inUpit(PREDMETI) + '&select=subject_id');
  const k = inUpit(stanje.korisnici);
  await prazno('nema glasova testnih korisnika', '/rest/v1/community_votes?user_id=' + k + '&select=post_id');
  await prazno('nema spremanja testnih korisnika', '/rest/v1/community_saves?user_id=' + k + '&select=post_id');
  await prazno('nema čvorova testnih korisnika', '/rest/v1/nodes?owner_id=' + k + '&select=id');
  let objekata = 0;
  for (const id of stanje.korisnici) objekata += (await sveSlike(id)).length + (await sveSlike(id, PROFILNE)).length;
  for (const kk of stanje.kljucevi) objekata += (await svcList(OBJ, kk)).length;
  tvrdi(objekata === 0, 'Storage: nema testnih objekata', objekata + ' ostalo');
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
  for (const [ime, g] of [...grupe].sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log('  ' + ime.padEnd(28) + g.ok + ' / ' + g.pal + ' / ' + g.skip);
    sum.ok += g.ok; sum.pal += g.pal; sum.skip += g.skip;
  }
  if (opazanja.length) console.log('\nOpažanja (ne ruše test):\n  • ' + [...new Set(opazanja)].join('\n  • '));
  console.log(`\n${sum.pal || pao ? '❌' : '✅'} ${sum.ok}/${sum.ok + sum.pal} prošlo · palo ${sum.pal} · preskočeno ${sum.skip}${pao ? ' · PREKINUTO' : ''}`);
  process.exit(sum.pal || pao ? 1 : 0);
})();
