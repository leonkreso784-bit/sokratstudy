#!/usr/bin/env node
/* eslint-disable no-console */
// ===== MREŽA — MAIL-SAŽETAK: kome, kada i što =====
//
// Pokreni: npm run test:mreza-mail-sazetak     (treba lokalni PostgreSQL ≥ 16; oko 10 s)
//
// Tvrdnje su rečenice iz zaglavlja `supabase/m9-mail-sazetak.sql`. Mjeri se na PRIVREMENOJ lokalnoj bazi dignutoj iz
// repozitorija (`scripts/sql-proba/proba.sh`): ondje se sat smije pomicati, a nijedan mail ne može otići.
// NE VIDI: Edge funkciju i Resend (tekst maila: `tests/unit/mail-sazetak.test.js`) ni sučelje (`tests/mreza-mail.spec.js`).

'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

if (!process.argv.includes('--u-bazi')) {
  const r = spawnSync('bash', [path.join(__dirname, 'sql-proba', 'proba.sh'), process.execPath, __filename, '--u-bazi'], { stdio: 'inherit' });
  process.exit(r.status === null ? 1 : r.status);
}

const psql = (sql) => spawnSync('psql', ['-X', '-q', '-A', '-t', '-v', 'ON_ERROR_STOP=1', '-1', '-f', '-'], { input: sql, encoding: 'utf8' });
function vlasnik(sql) { const r = psql(sql); if (r.status !== 0) throw new Error(sql.slice(0, 120) + ' → ' + r.stderr.slice(0, 500)); return r.stdout.trim(); }
/** Upit kao stvarni pozivatelj; vraća ispis ili ime greške. */
function kao(uloga, uid, sql, jos) {
  const jwt = JSON.stringify(Object.assign({ role: uloga }, uid ? { sub: uid } : {}, jos));
  const r = psql(`set local role ${uloga}; set local request.jwt.claims = '${jwt}';\n${sql};`);
  return r.status === 0 ? r.stdout.trim() : (r.stderr.match(/ERROR:\s+([a-z_]+)(?=[:\s]|$)/m) || [0, r.stderr.slice(0, 200)])[1];
}
/** Priprema: ovdje greška ruši mjerenje, da pogrešno ime funkcije ne prođe kao ishod. */
function korisnik(uid, sql) {
  const r = psql(`set local role authenticated; set local request.jwt.claims = '${JSON.stringify({ role: 'authenticated', sub: uid })}';\n${sql};`);
  if (r.status !== 0) throw new Error(sql + ' → ' + r.stderr.slice(0, 300));
  return r.stdout.trim();
}
const servis = (sql) => kao('service_role', null, sql);
let ok = 0;
const pali = [];
function tvrdi(ime, uvjet, detalj) { if (uvjet) { ok++; return; } pali.push(ime); console.log('  ❌ ' + ime + (detalj === undefined ? '' : '  → ' + JSON.stringify(detalj).slice(0, 400))); }

const U = (n) => `00000000-0000-4000-8000-0000000000${n}`;
const A = U('a1'), B = U('b1'), C = U('c1'), ADM = U('ad');
vlasnik(`
insert into auth.users (id, email, email_confirmed_at, created_at) select x::uuid, x || '@x.invalid', now(), now() - interval '90 days' from unnest(array['${A}','${B}','${C}','${ADM}']) x;
insert into public.profiles (user_id, role) values ('${ADM}', 'admin') on conflict (user_id) do update set role = 'admin';
insert into public.profile_identity (user_id, handle, display_name, visibility) values ('${A}', 'autor_a', 'Ime A', 'public'), ('${B}', 'nadimak_b', 'Ime B', 'public'), ('${C}', 'nadimak_c', 'Ime C', 'public')
  on conflict (user_id) do update set handle = excluded.handle, display_name = excluded.display_name, visibility = 'public';
insert into public.community_subjects (subject_id) values ('p1');
`);
const pitanje = (uid, naslov) => { vlasnik("update public.community_threads set created_at = created_at - interval '2 days'"); korisnik(uid, `select public.rasprava_objavi('p1', 'pitanje', '${naslov}', 'Tekst')`); return vlasnik(`select id from public.community_threads where naslov = '${naslov}'`); };
const komentar = (uid, ras, tekst, rod) => {
  vlasnik("update public.community_comments set created_at = created_at - interval '1 hour'");
  korisnik(uid, `select public.komentiraj('rasprava', '${ras}', '${tekst}'${rod ? `, '${rod}'` : ''})`);
  return vlasnik(`select id from public.community_comments where tekst = '${tekst}'`);
};
/** Pomakne SVE vezano uz mail unatrag, kao da je prošlo toliko vremena. */
const prode = (t) => vlasnik(`update public.community_notifications set created_at = created_at - interval '${t}', mailano = mailano - interval '${t}';
  update public.community_mail_sazetak set promijenjeno = promijenjeno - interval '${t}', pokusaj = pokusaj - interval '${t}', poslano = poslano - interval '${t}'`);
const naRedu = () => vlasnik('select string_agg(x::text, \',\' order by x) from public._mreza_mail_na_redu() x');
const uzmi = () => { const r = servis('select public.mail_sazetak_uzmi()'); return r ? JSON.parse(r) : null; };
const potvrdi = (d) => { const r = servis(`select public.mail_sazetak_poslano('${JSON.stringify(d.map((x) => ({ korisnik: x.korisnik, obavijesti: x.obavijesti })))}')`); if (r) throw new Error(r); };
const ukljuci = (uid, da = true, izvor = 'rasprava', jezik = 'hr') => korisnik(uid, `select public.mail_sazetak_postavi(${da}, '${izvor}', '${jezik}')`);
const stanje = (uid) => JSON.parse(korisnik(uid, 'select public.mail_sazetak_stanje()')).ukljuceno;
const prekidac = (s) => korisnik(ADM, `select public.admin_mreza_prekidac('${s}')`);

// ── pristanak ─────────────────────────────────────────────────────────────────────────────
const P1 = pitanje(A, 'Naslov autora A');
tvrdi('bez izbora je isključeno', stanje(A) === false);
komentar(B, P1, 'PRIJE PRISTANKA');
prode('1 hour');
tvrdi('bez pristanka nitko nije na redu', naRedu() === '' && uzmi() === null);
ukljuci(A);
tvrdi('uključeno se čita natrag', stanje(A) === true);
prode('1 hour');
tvrdi('ono od prije pristanka se ne javlja', naRedu() === '');
const kad = vlasnik('select promijenjeno from public.community_mail_sazetak');
ukljuci(A, true, 'obavijesti', 'en');
tvrdi('ponovljen isti izbor ne pomiče vrijeme ni izvor pristanka, a jezik osvježi', vlasnik("select promijenjeno || '|' || izvor || '|' || jezik from public.community_mail_sazetak") === kad + '|rasprava|en');
ukljuci(A, true, 'rasprava', 'hr');
for (const [ime, a] of Object.entries({ 'nepoznat izvor': "true, 'x', 'hr'", 'nepoznat jezik': "true, 'rasprava', 'de'", 'bez izbora': "null, 'rasprava', 'hr'" })) tvrdi('odbijeno: ' + ime, kao('authenticated', A, `select public.mail_sazetak_postavi(${a})`) === 'neispravno');

// ── kada ──────────────────────────────────────────────────────────────────────────────────
komentar(B, P1, 'TAJNI TEKST JEDAN');
tvrdi('prvih 15 minuta čeka', naRedu() === '');
prode('14 minutes');
tvrdi('još čeka u 14. minuti', naRedu() === '');
prode('2 minutes');
tvrdi('poslije 15 minuta je na redu', naRedu() === A, naRedu());
vlasnik(`update public.community_notifications set vidjeno = true where user_id = '${A}'`);
tvrdi('viđeno u aplikaciji ne ide mailom', naRedu() === '');
vlasnik(`update public.community_notifications set vidjeno = false where user_id = '${A}'`);
const prvi = vlasnik("select id from public.community_comments where tekst = 'TAJNI TEKST JEDAN'");
korisnik(C, `select public.obavijesti_procitane(array['${prvi}']::uuid[])`);
tvrdi('tuđe čitanje ne označava moju obavijest', naRedu() === A);
korisnik(A, `select public.obavijesti_procitane(array['${U('ff')}']::uuid[])`);
tvrdi('čitanje drugog komentara ne označava ovaj', naRedu() === A);
korisnik(A, `select public.obavijesti_procitane(array['${prvi}']::uuid[])`);
tvrdi('odgovor pročitan u raspravi ne ide mailom', naRedu() === '');
tvrdi('više od 200 komentara je odbijeno', kao('authenticated', A, "select public.obavijesti_procitane(array_fill(gen_random_uuid(), array[201]))") === 'neispravno');
vlasnik(`update public.community_notifications set vidjeno = false where user_id = '${A}'`);
for (const [ime, da, ne] of [
  ['nepotvrđena adresa', 'email_confirmed_at = null', 'email_confirmed_at = now()'],
  ['zabranjen račun', "banned_until = now() + interval '1 day'", 'banned_until = null'],
  ['obrisan račun', 'deleted_at = now()', 'deleted_at = null']]) {
  vlasnik(`update auth.users set ${da} where id = '${A}'`); tvrdi('ne šalje se: ' + ime, naRedu() === ''); vlasnik(`update auth.users set ${ne} where id = '${A}'`);
}
prekidac('zatvoreno'); tvrdi('zatvorena mreža ne šalje', naRedu() === '');
prekidac('citanje'); tvrdi('samo čitanje šalje', naRedu() === A);
prekidac('radi');

// ── što ───────────────────────────────────────────────────────────────────────────────────
komentar(C, P1, 'TAJNI TEKST DVA');
let d = uzmi();
tvrdi('jedan primatelj, adresa i jezik', d && d.length === 1 && d[0].adresa === A + '@x.invalid' && d[0].jezik === 'hr', d);
tvrdi('dva odgovora na istu raspravu su jedna stavka, s vlastitim naslovom', d[0].stavke.length === 1 && d[0].stavke[0].broj === 2 && d[0].stavke[0].naslov === 'Naslov autora A' && d[0].stavke[0].vrsta === 'komentar' && d[0].stavke[0].cilj_id === P1, d);
tvrdi('ni tuđi tekst ni nadimak ne izlaze', !/TAJNI|nadimak|Ime B/.test(JSON.stringify(d)), d);

// ── neuspjeh, potvrda, najviše jedan dnevno ───────────────────────────────────────────────
tvrdi('odmah poslije uzimanja se ne uzima opet', uzmi() === null);
prode('19 minutes'); tvrdi('neuspjeh: u 19. minuti još čeka', uzmi() === null);
prode('2 minutes'); d = uzmi(); tvrdi('neuspjeh: poslije 20 minuta pokušava opet, s istim sadržajem', d && d[0].stavke[0].broj === 2, d);
prode('21 minutes'); tvrdi('drugi neuspjeh čeka dulje', uzmi() === null);
prode('20 minutes'); d = uzmi(); tvrdi('… 40 minuta', !!d);
const treci = komentar(B, P1, 'STIGAO DOK JE MAIL PUTOVAO');
potvrdi(d);
tvrdi('potvrda javlja točno one iz popisa', vlasnik(`select count(*) from public.community_notifications where mailano is null and comment_id = '${treci}'`) === '1' && vlasnik('select count(*) from public.community_notifications where mailano is not null') === '2');
tvrdi('potvrda poništi brojač neuspjeha', vlasnik('select neuspjeha from public.community_mail_sazetak') === '0');
prode('23 hours'); tvrdi('unutar 24 sata nema drugog maila', naRedu() === '');
prode('2 hours'); d = uzmi(); tvrdi('sljedeći dan ide samo ono novo', d && d[0].stavke[0].broj === 1 && d[0].obavijesti.length === 1, d);
potvrdi(d); prode('25 hours'); tvrdi('isto se ne javlja dvaput', naRedu() === '');
tvrdi('mail ne označava obavijest viđenom', vlasnik(`select count(*) from public.community_notifications where user_id = '${A}' and vidjeno`) === '0');

// ── vrste i tuđi naslov ───────────────────────────────────────────────────────────────────
ukljuci(B);
const P2 = pitanje(A, 'TUĐI NASLOV ZA B');
const kB = komentar(B, P2, 'Komentar od B');
komentar(C, P2, 'Odgovor na B', kB);
korisnik(A, `select public.prihvati_odgovor('${P2}', '${kB}')`);
prode('20 minutes');
d = (uzmi() || []).find((x) => x.korisnik === B);
tvrdi('odgovor na komentar i prihvaćen odgovor, bez naslova tuđe rasprave', d && d.stavke.map((s) => s.vrsta).sort().join() === 'odgovor,prihvacen' && d.stavke.every((s) => s.naslov === null), d);
vlasnik("update public.community_notifications set mailano = now() where mailano is null; update public.community_mail_sazetak set poslano = null, pokusaj = null, neuspjeha = 0");

// ── povučeno, blokirano, spremljeno ───────────────────────────────────────────────────────
const povuci = komentar(B, P1, 'Bit će povučen');
prode('20 minutes'); tvrdi('kontrola: A je na redu', naRedu() === A, naRedu());
korisnik(B, `select public.povuci_komentar('${povuci}')`); tvrdi('povučen komentar ne ide u mail', naRedu() === '');
komentar(B, P1, 'Od blokiranog'); prode('20 minutes'); tvrdi('kontrola: opet je na redu', naRedu() === A);
korisnik(A, "select public.blokiraj('nadimak_b', true)"); tvrdi('blokirani ne izaziva mail', naRedu() === '');
vlasnik(`insert into public.community_posts (id, subject_id, author_id, naslov, payload, brojke) values ('${U('e1')}', 'p1', '${A}', 'Objava', '{"l":{}}', '{}');
  insert into public.community_notifications (user_id, vrsta, post_id, created_at) values ('${A}', 'spremljeno', '${U('e1')}', now() - interval '20 minutes')`);
tvrdi('spremanje na policu nije razlog za mail', naRedu() === '');

// ── odjava ────────────────────────────────────────────────────────────────────────────────
komentar(C, P1, 'Prije odjave'); prode('20 minutes'); tvrdi('kontrola: na redu prije odjave', naRedu() === A);
servis(`select public.mail_sazetak_odjavi('${A}')`);
tvrdi('odjava iz maila gasi i bilježi izvor', stanje(A) === false && naRedu() === '' && vlasnik(`select izvor from public.community_mail_sazetak where user_id = '${A}'`) === 'odjava');
tvrdi('odjava nepostojećeg nije greška', servis(`select public.mail_sazetak_odjavi('${U('ff')}')`) === '');
ukljuci(A); tvrdi('ponovno uključivanje ne vuče staro', naRedu() === '');

// ── raspored i prava ──────────────────────────────────────────────────────────────────────
tvrdi('raspored postoji točno jednom', vlasnik("select count(*) from cron.job where jobname = 'mreza-mail-sazetak' and schedule = '*/5 * * * *'") === '1');
vlasnik(`create table public._pozivi (url text); create or replace function net.http_post(url text, body jsonb default '{}', params jsonb default '{}', headers jsonb default '{}', timeout_milliseconds int default 5000) returns bigint language sql as $$ insert into public._pozivi values (url) returning 1::bigint $$;
  insert into vault.secrets (name, secret) values ('mreza_edge_url', 'https://abc.supabase.co/functions/v1/objava-slike'), ('mreza_edge_key', 'k')`);
vlasnik('select public._mreza_mail_poziv()'); tvrdi('kad nitko nije na redu, funkcija se ne budi', vlasnik('select count(*) from public._pozivi') === '0');
komentar(C, P1, 'Za raspored'); prode('20 minutes'); vlasnik('select public._mreza_mail_poziv()');
tvrdi('kad netko jest, zove `mail-sazetak`', vlasnik('select string_agg(url, \',\') from public._pozivi') === 'https://abc.supabase.co/functions/v1/mail-sazetak');
const SVE = { obavijesti_procitane: "'{}'", mail_sazetak_stanje: '', mail_sazetak_postavi: "true, 'rasprava', 'hr'", mail_sazetak_uzmi: '', mail_sazetak_poslano: "'[]'", mail_sazetak_odjavi: `'${A}'`, _mreza_mail_poziv: '', _mreza_mail_na_redu: '', _mreza_mail_stavke: `'${A}', now()` };
for (const [f, a] of Object.entries(SVE)) {
  tvrdi('gost ne smije ' + f, kao('anon', null, `select public.${f}(${a})`) === 'permission', kao('anon', null, `select public.${f}(${a})`));
  if (!/stanje|postavi|procitane/.test(f)) tvrdi('prijavljeni ne smije ' + f, kao('authenticated', C, `select public.${f}(${a})`) === 'permission');
  else tvrdi('AI-token ne smije ' + f, kao('authenticated', C, `select public.${f}(${a})`, { client_id: 'x' }) === 'mreza_zabranjeno');
}
tvrdi('tablica je zatvorena', kao('authenticated', A, 'select * from public.community_mail_sazetak') === 'permission' && kao('anon', null, 'select * from public.community_mail_sazetak') === 'permission');

// ── više od jedne skupine ─────────────────────────────────────────────────────────────────
vlasnik(`update public.community_mail_sazetak set ukljuceno = false;
  insert into auth.users (id, email, email_confirmed_at, created_at) select ('00000000-0000-4000-9000-' || lpad(n::text, 12, '0'))::uuid, 'n' || n || '@x.invalid', now(), now() - interval '90 days' from generate_series(1, 45) n;
  insert into public.community_mail_sazetak (user_id, ukljuceno, izvor, promijenjeno) select id, true, 'obavijesti', now() - interval '1 day' from auth.users where email like 'n%@x.invalid';
  insert into public.community_notifications (user_id, vrsta, akter_id, thread_id, comment_id, created_at) select u.id, 'odgovor', '${C}', c.thread_id, c.id, now() - interval '1 hour'
    from auth.users u, public.community_comments c where u.email like 'n%@x.invalid' and c.tekst = 'Za raspored'`);
const skupine = [uzmi(), uzmi(), uzmi()].map((x) => (x || []).map((y) => y.korisnik));
tvrdi('45 ljudi stane u tri skupine, svatko točno jednom', skupine.map((x) => x.length).join() === '20,20,5' && new Set(skupine.flat()).size === 45, skupine.map((x) => x.length));
prode('21 minutes');
potvrdi(uzmi());
tvrdi('potvrđeni izlaze iz reda, ostali ostaju', naRedu().split(',').length === 25, naRedu().split(',').length);

vlasnik(`delete from auth.users where id = '${A}'`);
tvrdi('brisanje računa briše i izbor', vlasnik(`select count(*) from public.community_mail_sazetak where user_id = '${A}'`) === '0');

console.log(`\nTvrdnji prošlo: ${ok} · palo: ${pali.length}`);
process.exit(pali.length || ok < 70 ? 1 : 0);
