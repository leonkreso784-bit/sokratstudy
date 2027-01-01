#!/usr/bin/env node
/* eslint-disable no-console */
// ===== MREŽA — PREKIDAČ: što se u kojem stanju smije =====
//
// Pokreni: npm run test:mreza-prekidac     (treba lokalni PostgreSQL ≥ 16; oko 10 s)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m8-prekidac.sql`. Mjeri se na PRIVREMENOJ lokalnoj bazi dignutoj iz
// repozitorija (`scripts/sql-proba/proba.sh`), jer bi gašenje mreže na STAGINGU srušilo sve što ondje upravo radi.
// NE VIDI: PostgREST, Edge funkcije i sučelje (`tests/mreza-prekidac.spec.js`).

'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

if (!process.argv.includes('--u-bazi')) {
  const r = spawnSync('bash', [path.join(__dirname, 'sql-proba', 'proba.sh'), process.execPath, __filename, '--u-bazi'], { stdio: 'inherit' });
  process.exit(r.status === null ? 1 : r.status);
}

const psql = (sql) => spawnSync('psql', ['-X', '-q', '-A', '-t', '-v', 'ON_ERROR_STOP=1', '-1', '-f', '-'], { input: sql, encoding: 'utf8' });
function vlasnik(sql) { const r = psql(sql); if (r.status !== 0) throw new Error(r.stderr.slice(0, 500)); return r.stdout.trim(); }
/** Upit kao stvarni pozivatelj (uloga + JWT). Vraća '' ili ime greške. */
function kao(uid, sql) {
  const jwt = JSON.stringify(uid ? { sub: uid, role: 'authenticated' } : { role: 'anon' });
  const r = psql(`set local role ${uid ? 'authenticated' : 'anon'}; set local request.jwt.claims = '${jwt}';\n${sql};`);
  if (r.status === 0) return '';
  return (r.stderr.match(/ERROR:\s+([a-z_]+)/) || [0, r.stderr.slice(0, 200)])[1];
}
let ok = 0;
const pali = [];
function jednako(ime, dobio, treba) {
  if (dobio === treba) { ok++; return; }
  pali.push(ime); console.log(`  ❌ ${ime}: „${dobio}" umjesto „${treba}"`);
}

const U = (n) => `00000000-0000-4000-8000-0000000000${n}`;
const A = U('a1'), B = U('b1'), ADM = U('ad'), MAPA = U('f0'), CVOR = (i) => U('c' + i);
const gradivo = (x) => JSON.stringify({ l1: { name: 'L', flashcards: [{ question: 'Pitanje ' + x, answer: 'Odgovor' }], quiz: [], fillBlanks: [] } });

vlasnik(`
insert into auth.users (id, email, email_confirmed_at, created_at) select x::uuid, x || '@x.invalid', now(), now() - interval '90 days' from unnest(array['${A}', '${B}', '${ADM}']) x;
insert into public.profiles (user_id, role) values ('${ADM}', 'admin') on conflict (user_id) do update set role = 'admin';
insert into public.profile_identity (user_id, handle, display_name, visibility) values ('${A}', 'autor_a', 'Ime A', 'public'), ('${B}', 'citatelj_b', 'Ime B', 'public')
  on conflict (user_id) do update set handle = excluded.handle, display_name = excluded.display_name, visibility = 'public';
insert into public.community_subjects (subject_id) values ('p1'), ('p2');
insert into public.nodes (id, owner_id, kind, name) values ('${MAPA}', '${B}', 'folder', 'Polica');
${[1, 2].map((i) => `insert into public.nodes (id, owner_id, kind, name) values ('${CVOR(i)}', '${A}', 'study', 'Materijal ${i}');
insert into public.node_content (node_id, payload) values ('${CVOR(i)}', '${gradivo(i)}') on conflict (node_id) do update set payload = excluded.payload;`).join('\n')}
`);
const stanje = (s) => jednako('prekidač → ' + s, kao(ADM, `select public.admin_mreza_prekidac('${s}')`), '');
const objavi = (i) => `select public.objavi_materijal('${CVOR(i)}', 'p1')`;

// ── zatečeno: radi ────────────────────────────────────────────────────────────────────────
jednako('početno stanje', vlasnik('select stanje from public.community_switch'), 'radi');
jednako('radi · objava', kao(A, objavi(1)), '');
const OBJ = vlasnik('select id from public.community_posts');
jednako('radi · pitanje', kao(A, "select public.rasprava_objavi('p1', 'pitanje', 'Prvo pitanje', 'Tekst')"), '');
const RAS = vlasnik('select id from public.community_threads');
jednako('radi · komentar', kao(B, `select public.komentiraj('objava', '${OBJ}', 'Prvi komentar')`), '');
const KOM = vlasnik('select id from public.community_comments');
jednako('radi · odgovor na pitanje', kao(B, `select public.komentiraj('rasprava', '${RAS}', 'Moguć odgovor')`), '');
const ODG = vlasnik(`select id from public.community_comments where thread_id = '${RAS}'`);
jednako('radi · korisno', kao(B, `select public.oznaci_korisno('${OBJ}', true)`), '');
jednako('radi · prati predmet', kao(B, "select public.prati_predmet('p1', true)"), '');
jednako('radi · prati osobu', kao(B, "select public.prati_osobu('autor_a', true)"), '');
// brane učestalosti (2 sekunde za isti red, dnevna granica objava) ne smiju zasjeniti prekidač
const odmakni = () => vlasnik("update public.community_posts set created_at = now() - interval '3 days', updated_at = now() - interval '3 days';\n" + ['votes', 'follows_subjects', 'follows_people'].map((t) => `update public.community_${t} set updated_at = now() - interval '1 minute';`).join('\n'));

const CITANJE = {
  zajednica_popis: "'p1', 0, 'novo', null", objava_citaj: `'${OBJ}'`, profil_javni: "'autor_a'", rasprava_popis: "'p1'",
  rasprava_citaj: `'${RAS}'`, komentari_citaj: `'${OBJ}'`, pocetna_popis: "'novo'",
  objava_korisnost: `'${OBJ}'`
};
const citaj = (uid, ime, treba) => {
  for (const [f, a] of Object.entries(CITANJE)) jednako(`${ime} · ${f}`, kao(uid, `select public.${f}(${a})`), treba);
  jednako(`${ime} · zajednica_popis (stari potpis)`, kao(uid, "select public.zajednica_popis('p1', 0)"), treba);
};
const NOVO = {
  'objava': [A, objavi(2)], 'nova verzija': [A, objavi(1)],
  'pitanje': [A, "select public.rasprava_objavi('p1', 'savjet', 'Drugo', 'Tekst')"],
  'komentar na objavu': [B, `select public.komentiraj('objava', '${OBJ}', 'Drugi')`],
  'komentar na raspravu': [B, `select public.komentiraj('rasprava', '${RAS}', 'Treći')`],
  'prihvaćanje odgovora': [A, `select public.prihvati_odgovor('${RAS}', '${ODG}')`],
  'korisno (opet)': [B, `select public.oznaci_korisno('${OBJ}', true)`],
  'korisno (prvi put)': [ADM, `select public.oznaci_korisno('${OBJ}', true)`],
  'spremanje na policu': [B, `select public.spremi_objavu('${OBJ}', '${MAPA}')`],
  'prati predmet (prvi put)': [B, "select public.prati_predmet('p2', true)"],
  'prati predmet (opet)': [B, "select public.prati_predmet('p1', true)"],
  'prati osobu (opet)': [B, "select public.prati_osobu('autor_a', true)"]
};

// ── samo čitanje ──────────────────────────────────────────────────────────────────────────
stanje('citanje');
odmakni();
jednako('citanje · prestanak „korisno"', kao(B, `select public.oznaci_korisno('${OBJ}', false)`), '');
jednako('citanje · prestanak praćenja predmeta', kao(B, "select public.prati_predmet('p1', false)"), '');
jednako('citanje · prestanak praćenja osobe', kao(B, "select public.prati_osobu('autor_a', false)"), '');
for (const s of ['citanje', 'zatvoreno']) {
  stanje(s);
  odmakni();
  for (const [ime, [uid, sql]] of Object.entries(NOVO)) jednako(`${s} · ${ime} staje`, kao(uid, sql), 'mreza_samo_citanje');
  jednako(`${s} · priprema slika staje`, (psql(`insert into public.community_post_keys (kljuc, user_id) values ('${U('99')}', '${A}');`).stderr.match(/ERROR:\s+([a-z_]+)/) || [])[1], 'mreza_samo_citanje');
  citaj(null, s + ' · gost', s === 'citanje' ? '' : 'mreza_zatvorena');
  citaj(B, s + ' · prijavljen', s === 'citanje' ? '' : 'mreza_zatvorena');
  citaj(ADM, s + ' · administrator', '');
  jednako(s + ' · popis obavijesti', kao(A, 'select public.obavijesti_popis()'), s === 'citanje' ? '' : 'mreza_zatvorena');
  jednako(s + ' · popis obavijesti, administrator', kao(ADM, 'select public.obavijesti_popis()'), '');
  jednako(s + ' · broj obavijesti', kao(A, 'select public.obavijesti_broj()'), '');
}

// ── u zatvorenoj mreži i dalje radi ono zbog čega se gasi ─────────────────────────────────
jednako('zatvoreno · prijava objave', kao(B, `select public.prijavi_objavu('${OBJ}', 'spam')`), '');
jednako('zatvoreno · prijava komentara', kao(A, `select public.prijavi_tekst('komentar', '${KOM}', 'spam')`), '');
jednako('zatvoreno · prijava profila', kao(B, "select public.prijavi_profil('autor_a', 'spam')"), '');
jednako('zatvoreno · blokiranje', kao(A, "select public.blokiraj('citatelj_b', true)"), '');
jednako('zatvoreno · moje objave', kao(A, 'select public.moje_objave()'), '');
jednako('zatvoreno · povlačenje rasprave', kao(A, `select public.povuci_raspravu('${RAS}')`), '');
jednako('zatvoreno · red prijava', kao(ADM, 'select public.admin_prijave()'), '');
jednako('zatvoreno · uklanjanje objave', kao(ADM, `select public.admin_rijesi_prijave('${OBJ}', 'ukloni', 'Provjera prekidača')`), '');
jednako('zatvoreno · uklanjanje teksta', kao(ADM, `select public.admin_rijesi_tekst('komentar', '${KOM}', 'ukloni', 'Provjera prekidača')`), '');
jednako('zatvoreno · zabrana objavljivanja', kao(ADM, "select public.admin_zabrani_objave('citatelj_b', 1, 'Provjera prekidača')"), '');

// ── tko smije i što ostaje zapisano ───────────────────────────────────────────────────────
jednako('korisnik ne smije', kao(B, "select public.admin_mreza_prekidac('radi')"), 'zabranjeno');
jednako('gost ne smije', kao(null, "select public.admin_mreza_prekidac('radi')"), 'permission');
jednako('nepoznato stanje', kao(ADM, "select public.admin_mreza_prekidac('ugasi')"), 'neispravno');
jednako('tablicu ne čita ni prijavljen', kao(B, 'select * from public.community_switch'), 'permission');
stanje('zatvoreno');
jednako('zapisi: jedan po promjeni, isto stanje se ne zapisuje', vlasnik("select string_agg((detail ->> 'prije') || '>' || target_id, ' ' order by id) from public.mod_actions where action = 'network_switch'"), 'radi>citanje citanje>zatvoreno');
vlasnik('delete from public.community_switch');
jednako('bez retka je zatvoreno', kao(null, "select public.zajednica_popis('p1', 0)"), 'mreza_zatvorena');
stanje('radi');
odmakni();
jednako('ponovno radi', kao(A, objavi(2)), '');
jednako('brisanje računa u zatvorenoj mreži', (vlasnik("update public.community_switch set stanje = 'zatvoreno'"), psql(`delete from auth.users where id = '${A}';`).stderr), '');

// ── svaka tablica mreže je razvrstana ─────────────────────────────────────────────────────
const BEZ_OKIDACA = {
  community_subjects: 'popis zajednica, piše ga samo skripta', community_bans: 'moderacija', community_blocks: 'zaštita korisnika',
  community_reports: 'prijava mora raditi', community_text_reports: 'prijava mora raditi', community_report_mail: 'oznaka slanja maila',
  community_mail_sazetak: 'isključiti mail mora raditi u svakom stanju',
  community_notifications: 'nastaje samo iz radnje koja je već zaustavljena', community_switch: 'sam prekidač'
};
const tablice = vlasnik(`select c.relname || '|' || exists (select 1 from pg_trigger g where g.tgrelid = c.oid and g.tgname = c.relname || '_prekidac' and g.tgenabled = 'O')
  from pg_class c where c.relnamespace = 'public'::regnamespace and c.relkind = 'r' and c.relname like 'community%' order by 1`).split('\n').map((x) => x.split('|'));
for (const [t, ima] of tablice) jednako('razvrstana tablica ' + t, ima === 'true' ? 'okidač' : BEZ_OKIDACA[t] ? 'izuzetak' : 'ništa', BEZ_OKIDACA[t] ? 'izuzetak' : 'okidač');

// ── svako čitanje mreže zove prekidač ili je imenovan izuzetak ─────────────────────────────
const BEZ_CITANJA = {
  moje_objave: 'vlastito, da ga autor može povući', moje_rasprave: 'vlastito', moji_komentari: 'vlastito, uz naslov onoga pod čim stoji',
  moji_uklonjeni_komentari: 'vlastito, s razlogom uklanjanja', moje_pracenje: 'vlastiti popis, da se praćenje može prekinuti',
  profil_odnos: 'gumbi za prestanak praćenja i blokadu', obavijesti_broj: 'samo broj', mail_sazetak_stanje: 'vlastita postavka',
  materijal_izvor: 'podrijetlo kopija na vlastitoj polici', admin_prijave: 'moderacija', admin_prijave_teksta: 'moderacija', admin_prijave_profila: 'moderacija'
};
const citanja = vlasnik(`select p.proname || '|' || (p.prosrc like '%_mreza_citanje()%') from pg_proc p
  where p.pronamespace = 'public'::regnamespace and p.provolatile = 's' and p.prosrc ~ '(community_|_mreza_(?!ai_zabrana))'
    and (has_function_privilege('anon', p.oid, 'execute') or has_function_privilege('authenticated', p.oid, 'execute')) order by 1`).split('\n').map((x) => x.split('|'));
for (const [f, zove] of citanja) jednako('razvrstano čitanje ' + f, zove === 'true' ? 'prekidač' : BEZ_CITANJA[f] ? 'izuzetak' : 'ništa', BEZ_CITANJA[f] ? 'izuzetak' : 'prekidač');

console.log(`${pali.length ? '❌' : '✅'} prekidač mreže: ${ok} tvrdnji prošlo, ${tablice.length} tablica i ${citanja.length} čitanja razvrstano${pali.length ? ', PALO ' + pali.length : ''}`);
process.exit(pali.length ? 1 : 0);
