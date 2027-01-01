#!/usr/bin/env node
/* eslint-disable no-console */
// ===== DA LI SE SIGURNOSNA KOPIJA STVARNO DA OBNOVITI =====
//
// Pokreni: npm run backup:proba [-- --staging] [-- --snimka <ime>]     (treba lokalni PostgreSQL ≥ 16)
//
// `backup:verify` dokazuje da se snimka da OTKLJUČATI. Ovo dokazuje da se iz nje da SLOŽITI baza: digne privremenu bazu
// iz repozitorija (`scripts/sql-proba/proba.sh`), upiše račune i sve tablice iz snimke i tvrdi:
//   • svaka tablica iz snimke postoji i u shemi iz repozitorija, sa svim stupcima (inače bi obnova tiho izgubila podatak);
//   • svaki red se vrati jednak onome u snimci i prolazi sva ograničenja;
//   • svaki strani ključ vrijedi, dakle nijedan red ne pokazuje na nešto čega u kopiji nema.
// `--prije-mreze` (npm run mreza:proba:podaci) mjeri dan objave: redovi iz snimke uđu u bazu kakva je produkcija DANAS,
// preko njih ide SQL mreže dvaput, a zatim svaki stari red mora biti isti u svim starim stupcima.
// Živih baza ne dira. Podaci idu kroz cijev, a privremena baza se briše na kraju.
// NE VIDI: datoteke (njih provjerava `backup:verify`) ni pravi Supabase Auth.

'use strict';

const path = require('path');
const { spawnSync } = require('child_process');
const { Spremiste, projekt, okolina } = require('./backup-db');

const a = process.argv.slice(2);
const uz = (x) => (a.includes(x) ? a[a.indexOf(x) + 1] : undefined);

if (!a.includes('--u-bazi')) {
  const r = spawnSync('bash', [path.join(__dirname, 'sql-proba', 'proba.sh'), process.execPath, __filename, '--u-bazi', ...a], { stdio: 'inherit', env: { ...process.env, PROBA_PRIJE: a.includes('--prije-mreze') ? '1' : '' } });
  process.exit(r.status === null ? 1 : r.status);
}

function psql(sql) {
  const r = spawnSync('psql', ['-X', '-q', '-A', '-t', '-v', 'ON_ERROR_STOP=1', '-1', '-f', '-'], { input: sql, encoding: 'utf8', maxBuffer: 1 << 28 });
  // Poruku skrati na prvi redak: `DETAIL` nosi cijeli red, a u njemu su osobni podaci.
  if (r.status !== 0) throw new Error((r.stderr.match(/ERROR:.*/) || [r.stderr.slice(0, 200)])[0]);
  return r.stdout.trim();
}
const ime = (x) => '"' + x.replace(/"/g, '""') + '"';
const kopiraj = (redci) => 'create temp table u (j jsonb) on commit drop;\ncopy u from stdin;\n' +
  redci.map((r) => JSON.stringify(r).replace(/\\/g, '\\\\')).join('\n') + (redci.length ? '\n' : '') + '\\.\n';

okolina();
const p = projekt(a.includes('--staging'));
const sp = new Spremiste(p.mapa, process.env.BACKUP_KEY);
const s = sp.snimka(uz('--snimka'));
const citaj = (o) => JSON.parse(sp.citaj(o).toString());
const pali = [];
const REPLIKA = 'set local session_replication_role = replica;\n';

const stupci = {};
for (const l of psql("select table_name || '|' || column_name from information_schema.columns where table_schema = 'public' and is_generated = 'NEVER' order by 1").split('\n')) {
  const [t, c] = l.split('|');
  (stupci[t] = stupci[t] || []).push(c);
}
if (a.includes('--usporedi')) {
  let redova = 0;
  for (const [t, x] of Object.entries(s.tablice)) {
    try {
      const r = citaj(x.oznaka), T = 'public.' + ime(t), stari = new Set(r.flatMap(Object.keys));
      const novi = r.length ? stupci[t].filter((c) => !stari.has(c)) : [];
      const bez = ` - '{${novi.map(ime).join(',')}}'::text[]`;
      const o = psql(REPLIKA + kopiraj(r) + `select (select count(*) from ${T}) || '|' || (select count(*) from (select to_jsonb(r)${bez} from u, jsonb_populate_record(null::${T}, u.j) r except all select to_jsonb(z)${bez} from ${T} z) d);`);
      if (o !== r.length + '|0') throw new Error('poslije mreže redova|promijenjeno = ' + o + ', prije ' + r.length);
      redova += r.length;
    } catch (e) { pali.push(t + ': ' + e.message); }
  }
  pali.forEach((x) => console.log('  ❌ ' + x));
  console.log(`${pali.length ? '❌' : '✅'} mreža nad snimkom ${s.ime} (${p.prod ? 'produkcija' : 'staging'}): ${redova} starih redova u ${Object.keys(s.tablice).length} tablica nepromijenjeno${pali.length ? ', PALO ' + pali.length : ''}`);
  process.exit(pali.length ? 1 : 0);
}
const racuni = citaj(s.korisnici.oznaka).map((k) => ({ id: k.id, email: k.email, created_at: k.created_at, email_confirmed_at: k.email_confirmed_at || null, raw_user_meta_data: k.user_metadata || {}, raw_app_meta_data: k.app_metadata || {} }));
psql(REPLIKA + kopiraj(racuni) + 'delete from auth.users; insert into auth.users (id, email, created_at, email_confirmed_at, raw_user_meta_data, raw_app_meta_data) select r.id, r.email, r.created_at, r.email_confirmed_at, r.raw_user_meta_data, r.raw_app_meta_data from u, jsonb_populate_record(null::auth.users, u.j) r;');

let redova = 0;
for (const [t, x] of Object.entries(s.tablice)) {
  try {
    if (!stupci[t]) throw new Error('tablice nema u shemi iz repozitorija');
    const r = citaj(x.oznaka), sup = stupci[t].map(ime).join(', '), T = 'public.' + ime(t);
    const visak = [...new Set(r.flatMap(Object.keys))].filter((c) => !stupci[t].includes(c));
    if (visak.length) throw new Error('stupci kojih nema u shemi iz repozitorija: ' + visak.join(', '));
    const razlika = psql(REPLIKA + kopiraj(r) + `delete from ${T};
insert into ${T} (${sup}) overriding system value select ${sup.replace(/"/, 'r."').replace(/, "/g, ', r."')} from u, jsonb_populate_record(null::${T}, u.j) r;
select (select count(*) from ${T}) || '|' || (select count(*) from (select to_jsonb(r) from u, jsonb_populate_record(null::${T}, u.j) r except all select to_jsonb(z) from ${T} z) d);`);
    if (razlika !== r.length + '|0') throw new Error('vraćeno|različito = ' + razlika + ', u snimci ' + r.length);
    redova += r.length;
  } catch (e) { pali.push(t + ': ' + e.message); }
}

if (a.includes('--upisi')) {
  pali.forEach((x) => console.log('  ❌ ' + x));
  console.log(`${pali.length ? '❌' : '✅'} podaci iz snimke upisani prije mreže: ${redova} redova, ${racuni.length} računa`);
  process.exit(pali.length ? 1 : 0);
}

const kljucevi = psql("select conrelid::regclass || '|' || quote_ident(conname) || '|' || pg_get_constraintdef(oid) from pg_constraint where contype = 'f' and connamespace = 'public'::regnamespace").split('\n');
for (const k of kljucevi) {
  const [t, c, ...def] = k.split('|');
  try { psql(`alter table ${t} drop constraint ${c}; alter table ${t} add constraint ${c} ${def.join('|')};`); }
  catch (e) { pali.push('strani ključ ' + t + '.' + c + ': ' + e.message); }
}

pali.forEach((x) => console.log('  ❌ ' + x));
console.log(`${pali.length ? '❌' : '✅'} obnova snimke ${s.ime} (${p.prod ? 'produkcija' : 'staging'}): ${Object.keys(s.tablice).length} tablica, ${redova} redova, ${racuni.length} računa, ${kljucevi.length} stranih ključeva${pali.length ? ', PALO ' + pali.length : ''}`);
process.exit(pali.length ? 1 : 0);
