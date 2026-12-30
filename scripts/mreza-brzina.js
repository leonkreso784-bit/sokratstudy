#!/usr/bin/env node
/* eslint-disable no-console */
// ===== MREŽA — KOLIKO SU BRZI POPISI KAD SADRŽAJA IMA PUNO =====
//
// Pokreni: npm run mreza:brzina [-- --puta=3]     (treba lokalni PostgreSQL ≥ 16; ispod minute)
//
// ZAŠTO: filtri blokade i praćenja i broj glasova zovu se PO RETKU (MREZA.md §5, M5), pa se sporost vidi tek kad tablice
// narastu, a pilot bi je propustio. Ovdje se u PRIVREMENU lokalnu bazu upiše izmišljen promet jednog velikog fakulteta,
// s trećinom svega u jednom predmetu, i izmjeri svaki RPC koji nešto popisuje.
// GRANICA je 100 ms medijana ovdje: poslužitelj je sporiji od laptopa, a na telefonu se tome dodaje mreža.
// NE VIDI: mrežu, istodobne korisnike (`npm run load-probe`) ni stvarnu snagu poslužitelja. Živih baza ne dira.

'use strict';

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

if (!process.argv.includes('--u-bazi')) {
  const r = spawnSync('bash', [path.join(__dirname, 'sql-proba', 'proba.sh'), process.execPath, __filename, '--u-bazi', ...process.argv.slice(2)], { stdio: 'inherit' });
  process.exit(r.status === null ? 1 : r.status);
}
const PUTA = Number((process.argv.find((a) => a.startsWith('--puta=')) || '=1').split('=')[1]) || 1;
const GRANICA = 100;
const N = { racuna: 2000 * PUTA, objava: 3000 * PUTA, rasprava: 8000 * PUTA, komentara: 60000 * PUTA, glasova: 80000 * PUTA };

function psql(sql) {
  const r = spawnSync('psql', ['-X', '-q', '-A', '-t', '-v', 'ON_ERROR_STOP=1', '-1', '-f', '-'], { input: sql, encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(r.stderr.slice(0, 400));
  return r.stdout.trim();
}
// Pravo gradivo, da veličina snimke ne bude izmišljena.
const mapa = path.join(__dirname, '..', 'data', 'pocetni');
const gradivo = JSON.stringify(JSON.parse(fs.readFileSync(path.join(mapa, fs.readdirSync(mapa).sort()[0]), 'utf8')).sadrzaj).replace(/'/g, "''");
const predmet = (i) => `'p' || (case when ${i} % 3 = 0 then 1 else 1 + ${i} % 60 end)`;
const osoba = (i) => `md5('u' || (1 + (${i}) % ${N.racuna}))::uuid`;
const kad = (i, od) => `now() - (${i}::float8 / ${od}) * interval '120 days'`;

const t0 = Date.now();
psql(`set local session_replication_role = replica;
insert into auth.users (id, email, email_confirmed_at, created_at) select md5('u' || i)::uuid, 'u' || i || '@x.invalid', now(), now() - interval '200 days' from generate_series(1, ${N.racuna}) i;
insert into public.profile_identity (user_id, handle, display_name, visibility) select md5('u' || i)::uuid, 'osoba_' || i, 'Osoba ' || i, 'public' from generate_series(1, ${N.racuna}) i;
insert into public.community_subjects (subject_id) select 'p' || i from generate_series(1, 60) i;
insert into public.community_posts (id, subject_id, author_id, naslov, opis, payload, brojke, created_at, updated_at)
  select md5('o' || i)::uuid, ${predmet('i')}, ${osoba('i * 7')}, 'Materijal ' || i, 'Opis ' || i, g.p, '{"lekcija":3,"kartica":20}', ${kad('i', N.objava)}, ${kad('i', N.objava)}
    from generate_series(1, ${N.objava}) i, (select '${gradivo}'::jsonb as p) g;
insert into public.community_threads (id, subject_id, author_id, vrsta, naslov, tekst, created_at, updated_at)
  select md5('r' || i)::uuid, ${predmet('i')}, ${osoba('i * 11')}, (array['pitanje', 'savjet'])[1 + i % 2], 'Pitanje broj ' || i, repeat('Tekst pitanja. ', 20), ${kad('i', N.rasprava)}, ${kad('i', N.rasprava)} from generate_series(1, ${N.rasprava}) i;
insert into public.community_comments (id, post_id, thread_id, author_id, tekst, created_at, updated_at)
  select md5('k' || i)::uuid, case when i % 3 = 0 then md5('o' || (1 + i % ${N.objava}))::uuid end, case when i % 3 <> 0 then md5('r' || (1 + i % ${N.rasprava}))::uuid end,
         ${osoba('i * 13')}, repeat('Odgovor. ', 15), ${kad('i', N.komentara)}, ${kad('i', N.komentara)} from generate_series(1, ${N.komentara}) i;
insert into public.community_comments (thread_id, author_id, tekst) select md5('r1')::uuid, ${osoba('i')}, 'Živa rasprava ' || i from generate_series(1, 300) i;
insert into public.community_votes (post_id, user_id) select md5('o' || (1 + (i * i) % ${N.objava}))::uuid, ${osoba('i')} from generate_series(1, ${N.glasova}::bigint) i on conflict do nothing;
insert into public.community_follows_subjects (user_id, subject_id) select md5('u' || i)::uuid, 'p' || (1 + (i + j) % 60) from generate_series(1, ${N.racuna}) i, generate_series(1, 8) j;
insert into public.community_follows_people (follower_id, followed_id) select md5('u' || i)::uuid, ${osoba('i + j')} from generate_series(1, ${N.racuna}) i, generate_series(1, 30) j;
insert into public.community_blocks (blocker_id, blocked_id) select md5('u' || i)::uuid, ${osoba('i + 500 + j')} from generate_series(1, ${N.racuna}) i, generate_series(1, 5) j;
insert into public.community_notifications (user_id, vrsta, akter_id, thread_id, comment_id, created_at)
  select t.author_id, 'komentar', c.author_id, c.thread_id, c.id, c.created_at from public.community_comments c join public.community_threads t on t.id = c.thread_id;`);
psql('analyze;');
console.log(`Upisano: ${Object.entries(N).map(([k, v]) => v + ' ' + k).join(' · ')} (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`);

const O = "md5('o1')::uuid", R = "md5('r1')::uuid", JA = psql("select md5('u8')::uuid");
const POZIVI = [
  ['Početna · za tebe (gost)', null, "pocetna_popis('za_tebe')"],
  ['Početna · za tebe', JA, "pocetna_popis('za_tebe')"],
  ['Početna · novo, 10. stranica', JA, "pocetna_popis('novo', null, 200)"],
  ['Početna · pitanja', JA, "pocetna_popis('pitanja')"],
  ['Početna · pratim', JA, "pocetna_popis('pratim')"],
  ['Zajednica · najbolje', JA, "zajednica_popis('p1', 0, 'najbolje', null)"],
  ['Zajednica · najnovije', JA, "zajednica_popis('p1', 0, 'novo', null)"],
  ['Zajednica · pretraga', JA, "zajednica_popis('p1', 0, 'novo', 'materijal 12')"],
  ['Rasprave predmeta', JA, "rasprava_popis('p1')"],
  ['Objava', JA, `objava_citaj(${O})`],
  ['Komentari objave', JA, `komentari_citaj(${O})`],
  ['Rasprava s 300 odgovora', JA, `rasprava_citaj(${R})`],
  ['Javni profil', JA, "profil_javni('osoba_9')"],
  ['Koga pratim', JA, 'moje_pracenje()'],
  ['Broj obavijesti', JA, 'obavijesti_broj()'],
  ['Popis obavijesti', JA, 'obavijesti_popis()'],
  ['Moji komentari', JA, 'moji_komentari()']
];
let sporih = 0;
for (const [ime, uid, poziv] of POZIVI) {
  const jwt = JSON.stringify(uid ? { sub: uid, role: 'authenticated' } : { role: 'anon' });
  const upit = `explain (analyze, timing off, costs off, summary on) select public.${poziv};\n`;
  const van = psql(`set local role ${uid ? 'authenticated' : 'anon'}; set local request.jwt.claims = '${jwt}';\nselect 'znakova=' || length(public.${poziv}::text);\n` + upit.repeat(6));
  // Prazan popis je uvijek brz, pa bi mjera bez ovoga bila zelena i kad ne mjeri ništa.
  const znakova = Number(van.match(/znakova=(\d+)/)[1]);
  if (znakova < (ime === 'Broj obavijesti' ? 1 : 200)) throw new Error(ime + ': popis je prazan (' + znakova + ' znakova)');
  const ms = [...van.matchAll(/Execution Time: ([\d.]+)/g)].map((m) => Number(m[1])).slice(1).sort((a, b) => a - b);
  const m = ms[2], spor = m > GRANICA;
  if (spor) sporih++;
  console.log(`  ${spor ? '❌' : '✅'} ${ime.padEnd(32)}${m.toFixed(1).padStart(8)} ms   ${(znakova / 1024).toFixed(1).padStart(6)} KB`);
}
console.log(sporih ? `\n❌ Sporijih od ${GRANICA} ms: ${sporih}` : `\n✅ Svih ${POZIVI.length} popisa je ispod ${GRANICA} ms.`);
process.exit(sporih ? 1 : 0);
