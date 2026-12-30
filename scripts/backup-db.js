#!/usr/bin/env node
/* eslint-disable no-console */
// ===== SOKRAT STUDY — SIGURNOSNA KOPIJA: baza + slike, šifrirano, s rokom =====
//
// ZAŠTO, kad Supabase Pro radi dnevnu kopiju: ona traje 7 dana, živi kod istog pružatelja i NE nosi datoteke
// (slike korisnika). Prva inačica je snimala četiri tablice po popisu, pa police i objave nisu imale kopiju, a nitko to nije
// primijetio (MCP_SECURITY N14, MREZA.md §8). Zato popisa više nema: snima se SVE što baza i Storage prijave,
// a izuzetak se imenuje ovdje s razlogom.
//
//   npm run backup                          snimi produkciju
//   npm run backup -- --staging             isto za STAGING
//   npm run backup:verify                   otključaj zadnju snimku i provjeri svaki bajt
//   npm run backup:proba                    OBNOVI je u privremenu lokalnu bazu i usporedi (scripts/kopija-proba.js)
//   node scripts/backup-db.js --popis       snimke i njihova starost
//   node scripts/backup-db.js --izvezi <mapa>     otključaj sve u mapu (JSON po tablici + slike)
//   node scripts/backup-db.js --vrati <tablica>   upiši redove koji NEDOSTAJU (samo pokaže; piše uz --confirm,
//                                                 na produkciju još i uz --force-prod). Postojeći red se ne mijenja.
//   node scripts/backup-db.js --novi-kljuc        stvori BACKUP_KEY u .env (ne ispisuje ga)
//   uz sve čitače: --snimka <ime> (inače zadnja)
//
// ── KAKO JE SPREMLJENO (`~/.sokrat-kopije/<projekt>/`, izvan repozitorija) ───────────────
//   snimke/<vrijeme>.enc   popis: koja tablica i koja slika pripada kojem sadržaju
//   sadrzaj/<oznaka>.enc   sam sadržaj. Isti sadržaj se sprema JEDNOM, pa dnevna snimka košta samo ono što se promijenilo.
//   Sve je AES-256-GCM ključem BACKUP_KEY iz `.env`; oznaka je HMAC, pa ni ime datoteke ne odaje ništa.
//   ⚠️ BEZ KLJUČA SE KOPIJA NE DA OTVORITI. Ključ mora postojati i izvan ovog računala (upravitelj lozinki).
//   Snimka se upiše zadnja i odjednom: prekinuta vrtnja ne ostavlja pola snimke.
//
// ── ROK: 8 TJEDANA (Leon, 29.09.) ────────────────────────────────────────────────────────
//   Starije snimke se brišu, a s njima i sadržaj koji više nijedna ne koristi. Tako obrisan račun nestane i iz kopija.
//
// ── ŠTO NE NOSI ──────────────────────────────────────────────────────────────────────────
//   Lozinke (Auth ih ne daje): poslije potpune propasti projekta korisnik traži novu. Uz to tajne, raspored i Edge funkcije
//   (repozitorij i Supabase). Tablice se čitaju jedna za drugom, ne u istom trenutku, pa red nastao usred vrtnje može
//   biti bez svog para; ima ga sljedeća snimka.
//
// Samo ugrađeni moduli Nodea (radi i kopiran izvan repozitorija). Snimanje je isključivo čitanje. Ključ projekta je iz
// `.env`, lokalna skripta kao `migrate-content.js` (ADR-016). Izlaz: 0 = uspjelo, sve drugo = kopije NEMA.

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');

const PROD_REF = 'naxjubnedhrbhsuasayu';
const ROK_DANA = 56;
const USPOREDNO = 12;
const BEZ_TABLICA = {
  node_drafts: 'nacrt AI-ja, privremen (Leon, 29.09.)',
  node_drafts_predani: 'trag predanog nacrta, privremen'
};

const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));

// ── spremište ────────────────────────────────────────────────────────────────────────────
class Spremiste {
  constructor(mapa, kljucB64) {
    const k = Buffer.from(String(kljucB64 || ''), 'base64');
    if (k.length !== 32) throw new Error('BACKUP_KEY nedostaje ili nije ispravan (stvori ga: node scripts/backup-db.js --novi-kljuc)');
    this.sifra = Buffer.from(crypto.hkdfSync('sha256', k, '', 'sokrat-kopija-sifra', 32));
    this.oznake = Buffer.from(crypto.hkdfSync('sha256', k, '', 'sokrat-kopija-oznake', 32));
    this.mapa = mapa;
  }
  put(...x) { return path.join(this.mapa, ...x); }
  zakljucaj(buf) {
    const iv = crypto.randomBytes(12);
    const c = crypto.createCipheriv('aes-256-gcm', this.sifra, iv);
    const t = Buffer.concat([c.update(zlib.gzipSync(buf)), c.final()]);
    return Buffer.concat([Buffer.from('SK1'), iv, c.getAuthTag(), t]);
  }
  otkljucaj(b) {
    if (b.subarray(0, 3).toString() !== 'SK1') throw new Error('nije datoteka kopije');
    const d = crypto.createDecipheriv('aes-256-gcm', this.sifra, b.subarray(3, 15));
    d.setAuthTag(b.subarray(15, 31));
    try { return zlib.gunzipSync(Buffer.concat([d.update(b.subarray(31)), d.final()])); }
    catch (e) { throw new Error('ne da se otključati (krivi ključ ili oštećena datoteka)'); }
  }
  oznaka(buf) { return crypto.createHmac('sha256', this.oznake).update(buf).digest('hex'); }
  upisi(put, buf) {
    fs.mkdirSync(path.dirname(put), { recursive: true, mode: 0o700 });
    const tmp = put + '.' + process.pid + '.tmp';
    fs.writeFileSync(tmp, this.zakljucaj(buf), { mode: 0o600 });
    fs.renameSync(tmp, put);
  }
  ima(o) { return fs.existsSync(this.put('sadrzaj', o + '.enc')); }
  spremi(buf) {
    const o = this.oznaka(buf);
    if (!this.ima(o)) this.upisi(this.put('sadrzaj', o + '.enc'), buf);
    return o;
  }
  citaj(o) {
    const buf = this.otkljucaj(fs.readFileSync(this.put('sadrzaj', o + '.enc')));
    if (this.oznaka(buf) !== o) throw new Error('sadržaj ne odgovara oznaci');
    return buf;
  }
  snimke() {
    const m = this.put('snimke');
    return fs.existsSync(m) ? fs.readdirSync(m).filter((f) => f.endsWith('.enc')).map((f) => f.slice(0, -4)).sort() : [];
  }
  snimka(ime) {
    const s = this.snimke();
    const i = ime || s[s.length - 1];
    if (!i || !s.includes(i)) throw new Error(ime ? 'nema snimke ' + ime : 'nema nijedne snimke u ' + this.mapa);
    return Object.assign(JSON.parse(this.otkljucaj(fs.readFileSync(this.put('snimke', i + '.enc'))).toString()), { ime: i });
  }
  /** Briše snimke starije od roka i sadržaj na koji više nijedna ne pokazuje. */
  ocisti(sad = Date.now()) {
    let snimki = 0, sadrzaja = 0;
    const treba = new Set();
    for (const i of this.snimke()) {
      const s = this.snimka(i);                             // ne da li se otvoriti, čišćenje STAJE: bez nje ne zna što još treba
      if (sad - Date.parse(s.nastala) > ROK_DANA * 86400000) { fs.rmSync(this.put('snimke', i + '.enc')); snimki++; continue; }
      oznakeSnimke(s).forEach((o) => treba.add(o));
    }
    const m = this.put('sadrzaj');
    for (const f of fs.existsSync(m) ? fs.readdirSync(m) : []) {
      if (!treba.has(f.replace(/\.enc$/, ''))) { fs.rmSync(path.join(m, f)); sadrzaja++; }
    }
    return { snimki, sadrzaja };
  }
}
function oznakeSnimke(s) {
  return [s.korisnici.oznaka, ...Object.values(s.tablice).map((t) => t.oznaka), ...Object.values(s.spremnici).flatMap((b) => Object.values(b.datoteke).map((d) => d.oznaka))];
}

// ── projekt ──────────────────────────────────────────────────────────────────────────────
function okolina() {
  const p = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(p)) return;
  for (const l of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
function projekt(staging) {
  const baza = String((staging ? process.env.STAGING_SUPABASE_URL : process.env.SUPABASE_URL) || '').replace(/\/+$/, '');
  const kljuc = staging ? process.env.STAGING_SUPABASE_SERVICE_KEY : process.env.SUPABASE_SERVICE_KEY;
  if (!baza || !kljuc) throw new Error('nema adrese ili servisnog ključa projekta u .env');
  if (baza.includes(PROD_REF) === !!staging) throw new Error('varijable u .env gađaju krivi projekt');
  const ref = new URL(baza).hostname.split('.')[0];
  const mapa = path.join(process.env.BACKUP_DIR || path.join(os.homedir(), '.sokrat-kopije'), ref);
  return { baza, kljuc, ref, mapa, prod: !staging };
}
/** Dvije vrtnje odjednom: čišćenje jedne obrisalo bi sadržaj koji druga još nije upisala u svoju snimku. */
function zauzmi(sp) {
  const f = sp.put('u-tijeku');
  fs.mkdirSync(sp.mapa, { recursive: true, mode: 0o700 });
  for (;;) {
    try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); break; } catch (e) { if (e.code !== 'EEXIST') throw e; }
    const pid = Number(fs.readFileSync(f, 'utf8'));
    let zivi = false;
    try { process.kill(pid, 0); zivi = pid > 0; } catch (e) { zivi = e.code === 'EPERM'; }
    if (zivi) throw new Error('kopija već radi (proces ' + pid + ')');
    fs.rmSync(f, { force: true });                         // ostatak prekinute vrtnje
  }
  process.on('exit', () => fs.rmSync(f, { force: true }));
}
/** Zahtjev s ponavljanjem na prolaznu grešku. 404 vraća; sve ostalo baca. */
async function zahtjev(p, put, opt = {}) {
  for (let i = 0; ; i++) {
    let r, greska;
    try {
      r = await fetch(p.baza + put, Object.assign({ signal: AbortSignal.timeout(60000) }, opt, { headers: Object.assign({ apikey: p.kljuc, Authorization: 'Bearer ' + p.kljuc, 'Content-Type': 'application/json' }, opt.headers) }));
      if (r.ok || r.status === 404) return r;
      const tekst = (await r.text()).slice(0, 200);
      greska = 'HTTP ' + r.status + ' ' + tekst;
      if ((r.status < 500 && r.status !== 429) || /57014/.test(tekst)) i = 99;     // 57014 = prekoračeno vrijeme upita
    } catch (e) { greska = e.message; }
    if (i >= 3) throw new Error(put.split('?')[0] + ': ' + greska);
    await spavaj(1000 * 2 ** i);
  }
}
async function usporedno(stavke, n, f) {
  const red = stavke.slice();
  await Promise.all(Array.from({ length: Math.min(n, red.length) }, async () => { while (red.length) await f(red.shift()); }));
}

/** Tablice i njihov primarni ključ, onako kako ih baza sama opisuje. */
async function tabliceBaze(p) {
  const j = await (await zahtjev(p, '/rest/v1/', { headers: { Accept: 'application/openapi+json' } })).json();
  const t = {};
  for (const [ime, d] of Object.entries(j.definitions || {})) {
    const stupci = Object.entries(d.properties || {});
    const pk = stupci.filter(([, v]) => /<pk\/>/.test(v.description || '')).map(([k]) => k);
    t[ime] = { pk, red: pk.length ? pk : stupci.map(([k]) => k) };
  }
  if (!Object.keys(t).length) throw new Error('opis baze je prazan');
  return t;
}
/**
 * Svi redovi tablice. Komadi idu usporedno; komad koji baza prekine zbog trajanja (cijelo gradivo u retku) dijeli se na
 * manje. Red dodan ili obrisan usred čitanja pomiče granice komada pa bi se susjedni red tiho preskočio: zato se broj
 * provjerava prije i poslije, a tablica koja se mijenjala čita se ponovno.
 */
async function redci(p, tablica, red) {
  const put = `/rest/v1/${tablica}?order=${red.join(',')}`;
  const broj = async () => {
    const r = await zahtjev(p, put + '&select=' + red[0] + '&limit=1', { headers: { Prefer: 'count=exact' } });
    const n = Number((r.headers.get('content-range') || '').split('/')[1]);
    if (r.status === 404 || !Number.isFinite(n)) throw new Error(tablica + ': baza ne kaže ukupan broj redova');
    return n;
  };
  let najvise = 250;
  const komad = async (od, n) => {
    if (n <= najvise) {
      try {
        const r = await zahtjev(p, `${put}&select=*&limit=${n}&offset=${od}`);
        if (r.status === 404) throw new Error(tablica + ': 404');
        return await r.json();
      } catch (e) {
        if (!/57014/.test(e.message) || n <= 5) throw e;
        najvise = Math.min(najvise, Math.ceil(n / 5));
      }
    }
    const out = [], m = najvise;
    for (let i = 0; i < n; i += m) out.push(...await komad(od + i, Math.min(m, n - i)));
    return out;
  };
  for (let pokusaj = 0; pokusaj < 4; pokusaj++) {
    const n = await broj(), dijelovi = [];
    await usporedno(Array.from({ length: Math.ceil(n / 250) }, (_, i) => i), 4, async (i) => { dijelovi[i] = await komad(i * 250, Math.min(250, n - i * 250)); });
    const out = dijelovi.flat();
    if (out.length === n && new Set(out.map((r) => JSON.stringify(red.map((k) => r[k])))).size === n && await broj() === n) return out;
  }
  throw new Error(tablica + ': mijenjala se tijekom sva četiri čitanja');
}
async function korisnici(p) {
  const out = [];
  for (let s = 1; ; s++) {
    const dio = (await (await zahtjev(p, `/auth/v1/admin/users?page=${s}&per_page=1000`)).json()).users;
    if (!Array.isArray(dio)) throw new Error('popis računa nije stigao');
    out.push(...dio);
    if (dio.length < 1000) return out.sort((a, b) => (a.id < b.id ? -1 : 1));
  }
}
async function datoteke(p, spremnik) {
  const out = [];
  for (let cursor; ;) {
    const j = await (await zahtjev(p, '/storage/v1/object/list-v2/' + spremnik, { method: 'POST', body: JSON.stringify({ limit: 1000, with_delimiter: false, cursor }) })).json();
    if (!Array.isArray(j.objects)) throw new Error(spremnik + ': popis datoteka nije stigao');
    out.push(...j.objects);
    if (!j.hasNext) return out;
    cursor = j.nextCursor;
  }
}
const putDatoteke = (ime) => ime.split('/').map(encodeURIComponent).join('/');

async function snimi(p, sp) {
  const t0 = Date.now();
  const prije = sp.snimke().length ? sp.snimka() : null;
  const s = { v: 2, nastala: new Date().toISOString(), projekt: p.ref, tablice: {}, izuzeto: BEZ_TABLICA, spremnici: {} };
  const opis = await tabliceBaze(p);
  await usporedno(Object.keys(opis).filter((t) => !BEZ_TABLICA[t]), 4, async (t) => {
    const r = await redci(p, t, opis[t].red);
    s.tablice[t] = { redova: r.length, pk: opis[t].pk, oznaka: sp.spremi(Buffer.from(JSON.stringify(r))) };
  });
  const k = await korisnici(p);
  s.korisnici = { redova: k.length, oznaka: sp.spremi(Buffer.from(JSON.stringify(k))) };

  let novih = 0, nestalo = 0, bajtova = 0;
  for (const b of await (await zahtjev(p, '/storage/v1/bucket')).json()) {
    const stare = ((prije && prije.spremnici[b.id]) || { datoteke: {} }).datoteke;
    const d = s.spremnici[b.id] = { javan: b.public, postavke: { file_size_limit: b.file_size_limit, allowed_mime_types: b.allowed_mime_types }, datoteke: {} };
    await usporedno(await datoteke(p, b.id), USPOREDNO, async (o) => {
      const m = o.metadata || {}, biljeg = [o.id, o.version, m.eTag, m.size].join('|');
      const st = stare[o.name];
      if (st && st.biljeg === biljeg && sp.ima(st.oznaka)) { d.datoteke[o.name] = st; return; }
      const r = await zahtjev(p, `/storage/v1/object/authenticated/${b.id}/${putDatoteke(o.name)}`).catch((e) => { if (/HTTP 400 .*not.?found/i.test(e.message)) return { status: 404 }; throw e; });
      if (r.status === 404) { nestalo++; return; }           // obrisana između popisa i preuzimanja
      const buf = Buffer.from(await r.arrayBuffer());
      if (Number.isFinite(m.size) && buf.length !== m.size) throw new Error(b.id + ': datoteka je stigla nepotpuna');
      d.datoteke[o.name] = { oznaka: sp.spremi(buf), biljeg, bajtova: buf.length, tip: m.mimetype, predmemorija: m.cacheControl };
      novih++; bajtova += buf.length;
    });
  }
  const ime = s.nastala.replace(/[:.]/g, '-');
  sp.upisi(sp.put('snimke', ime + '.enc'), Buffer.from(JSON.stringify(s)));
  const c = sp.ocisti();
  const slika = Object.values(s.spremnici).reduce((n, b) => n + Object.keys(b.datoteke).length, 0);
  console.log(`✅ Kopija ${p.prod ? 'PRODUKCIJE' : 'STAGINGA'} (${p.ref}) za ${((Date.now() - t0) / 1000).toFixed(1)} s → ${sp.put('snimke', ime + '.enc')}`);
  console.log(`   ${Object.keys(s.tablice).length} tablica, ${Object.values(s.tablice).reduce((n, t) => n + t.redova, 0)} redova · ${s.korisnici.redova} računa · ${slika} datoteka (${novih} preuzeto, ${(bajtova / 1048576).toFixed(1)} MB${nestalo ? ', ' + nestalo + ' obrisano u međuvremenu' : ''})`);
  console.log(`   izuzeto: ${Object.keys(BEZ_TABLICA).join(', ')} · uklonjeno po roku: ${c.snimki} snimki, ${c.sadrzaja} sadržaja`);
}

function provjeri(sp, ime) {
  const s = sp.snimka(ime);
  let palo = 0, bajtova = 0;
  const gledaj = (naziv, o, f) => { try { const b = sp.citaj(o); bajtova += b.length; if (f) f(b); } catch (e) { palo++; console.log('  ❌ ' + naziv + ': ' + e.message); } };
  const broj = (n) => (b) => { const k = JSON.parse(b.toString()).length; if (k !== n) throw new Error(k + ' redova umjesto ' + n); };
  for (const [t, x] of Object.entries(s.tablice)) gledaj(t, x.oznaka, broj(x.redova));
  gledaj('računi', s.korisnici.oznaka, broj(s.korisnici.redova));
  let slika = 0;
  for (const [b, x] of Object.entries(s.spremnici)) for (const d of Object.values(x.datoteke)) { slika++; gledaj(b + ' (datoteka)', d.oznaka, (buf) => { if (buf.length !== d.bajtova) throw new Error('kriva veličina'); }); }
  console.log(`${palo ? '❌' : '✅'} snimka ${s.ime}: ${Object.keys(s.tablice).length} tablica, ${s.korisnici.redova} računa, ${slika} datoteka, ${(bajtova / 1048576).toFixed(1)} MB otključano i provjereno${palo ? ', PALO ' + palo : ''}`);
  return palo ? 1 : 0;
}

function izvezi(sp, ime, mapa) {
  if (!mapa) throw new Error('kamo? --izvezi <mapa>');
  if (fs.existsSync(mapa) && fs.readdirSync(mapa).length) throw new Error('mapa nije prazna: ' + mapa);
  const s = sp.snimka(ime), kor = path.resolve(mapa);
  const pisi = (rel, b) => {
    const f = path.resolve(kor, rel);
    if (!f.startsWith(kor + path.sep)) throw new Error('putanja izvan mape');
    fs.mkdirSync(path.dirname(f), { recursive: true, mode: 0o700 }); fs.writeFileSync(f, b, { mode: 0o600 });
  };
  for (const [t, x] of Object.entries(s.tablice)) pisi(path.join('tablice', t + '.json'), sp.citaj(x.oznaka));
  pisi('racuni.json', sp.citaj(s.korisnici.oznaka));
  for (const [b, x] of Object.entries(s.spremnici)) for (const [put, d] of Object.entries(x.datoteke)) pisi(path.join('datoteke', b, put), sp.citaj(d.oznaka));
  pisi('snimka.json', Buffer.from(JSON.stringify(s, null, 1)));
  console.log('✅ otključano u ' + kor + '\n⚠️ Ovo su NEŠIFRIRANI osobni podaci. Obriši mapu čim završiš.');
}

async function vrati(p, sp, ime, tablica, { confirm, forceProd }) {
  const s = sp.snimka(ime), x = s.tablice[tablica];
  if (!x) throw new Error('snimka nema tablicu ' + tablica);
  if (!x.pk.length) throw new Error(tablica + ' nema primarni ključ; vrati je ručno iz --izvezi');
  const svi = JSON.parse(sp.citaj(x.oznaka).toString());
  const kljuc = (r) => JSON.stringify(x.pk.map((k) => r[k]));
  const ima = new Set((await redci(p, tablica, x.pk)).map(kljuc));
  const fale = svi.filter((r) => !ima.has(kljuc(r)));
  console.log(`${tablica}: u snimci ${s.ime} ${svi.length} redova, u bazi (${p.ref}) ih nedostaje ${fale.length}`);
  if (!fale.length) return;
  if (!confirm || (p.prod && !forceProd)) { console.log('   Ništa nije upisano. Za upis dodaj --confirm' + (p.prod ? ' --force-prod' : '')); return; }
  for (let i = 0; i < fale.length; i += 50) {
    const r = await zahtjev(p, `/rest/v1/${tablica}?on_conflict=${x.pk.join(',')}`, { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify(fale.slice(i, i + 50)) });
    if (r.status === 404) throw new Error(tablica + ': 404');
  }
  console.log('✅ vraćeno ' + fale.length);
}

function noviKljuc() {
  const p = fs.realpathSync(path.join(__dirname, '..', '.env'));
  if (/^\s*BACKUP_KEY\s*=\s*\S/m.test(fs.readFileSync(p, 'utf8'))) throw new Error('BACKUP_KEY već postoji; nov ključ bi postojeće kopije učinio nečitljivima');
  fs.appendFileSync(p, `\n# Ključ sigurnosnih kopija (scripts/backup-db.js). BEZ NJEGA SE KOPIJE NE MOGU OTVORITI: spremi ga i u upravitelj lozinki.\nBACKUP_KEY=${crypto.randomBytes(32).toString('base64')}\n`);
  console.log('✅ BACKUP_KEY je upisan u ' + p + '\n⚠️ Spremi ga i u upravitelj lozinki.');
}

module.exports = { Spremiste, oznakeSnimke, projekt, okolina, ROK_DANA };
if (require.main !== module) return;

(async () => {
  okolina();
  const a = process.argv.slice(2), ima = (x) => a.includes(x), uz = (x) => (ima(x) ? a[a.indexOf(x) + 1] : undefined);
  if (ima('--novi-kljuc')) return noviKljuc();
  const p = projekt(ima('--staging')), sp = new Spremiste(p.mapa, process.env.BACKUP_KEY), ime = uz('--snimka');
  if (ima('--popis')) {
    for (const i of sp.snimke()) console.log('  ' + i + '   prije ' + ((Date.now() - Date.parse(sp.snimka(i).nastala)) / 86400000).toFixed(1) + ' dana');
    return console.log(sp.snimke().length + ' snimki u ' + sp.mapa);
  }
  if (ima('--verify')) { process.exitCode = provjeri(sp, ime); return; }
  if (ima('--izvezi')) return izvezi(sp, ime, uz('--izvezi'));
  if (ima('--vrati')) return vrati(p, sp, ime, uz('--vrati'), { confirm: ima('--confirm'), forceProd: ima('--force-prod') });
  zauzmi(sp);
  await snimi(p, sp);
})().catch((e) => { console.error('❌ kopija: ' + e.message); process.exit(1); });
