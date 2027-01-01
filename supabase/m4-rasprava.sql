-- =====================================================
-- MREŽA M4 — PITANJA I ODGOVORI (rasprava u zajednici predmeta + komentari uz objavu)
-- Plan: docs/plan/MREZA.md §5 · gradi na `m2-objave.sql` (mora biti primijenjen PRIJE ove datoteke)
-- Idempotentno: smije se pustiti više puta.
--
-- ── ŠTO DONOSI ──────────────────────────────────────────────────────────────────────────
--   `community_threads`     rasprava: `pitanje` · `savjet` · `rok` (rok nosi datum), naslov + čisti tekst;
--                           vrstu `rezultat` (rezultat igre) upisuje samo `rezultat_objavi` iz `m6-rezultat.sql`
--   `community_comments`    komentar uz OBJAVU (materijal) ili uz RASPRAVU; najviše DVIJE razine
--   `community_text_reports` prijava rasprave ili komentara (objava materijala ima svoju, M2)
--   RPC (gost čita):        `rasprava_popis` · `rasprava_citaj` · `komentari_citaj`
--   RPC (prijavljen čita):  `moje_rasprave` · `moji_komentari` · `moji_uklonjeni_komentari`
--   RPC (prijavljen piše):  `rasprava_objavi` · `komentiraj` · `povuci_raspravu` · `povuci_komentar`
--                           `prihvati_odgovor` · `prijavi_tekst`
--   RPC (administrator):    `admin_prijave_teksta` · `admin_rijesi_tekst`
--
-- ── MODEL (odluke; mijenjaju se samo uz razlog) ─────────────────────────────────────────
--   • TEKST JE TEKST. Nema HTML-a, nema Markdowna, nema poveznica: baza čuva znakove, klijent ih crta
--     `textContent`-om. Duljine i kontrolne znakove provjerava BAZA (`_mreza_tekst`), ne klijent.
--   • DVIJE RAZINE: odgovor na odgovor smije, odgovor na TAJ odgovor ne. Provodi baza (roditelj mora
--     biti prve razine i pripadati istom cilju), ne sučelje.
--   • PRIHVAĆEN ODGOVOR postoji samo na `pitanje`, bira ga AUTOR pitanja, i to komentar prve razine.
--     Povučen ili uklonjen odgovor prestaje biti prihvaćen (isti upit ga ne vraća kao rješenje).
--   • BROJ ODGOVORA SE RAČUNA, ne sprema: brojač u retku bi se razišao s istinom pri prvom povlačenju,
--     uklanjanju ili brisanju računa.
--   • POVLAČENJE briše TEKST I NASLOV (autor ima pravo maknuti svoje riječi), red ostaje da odgovori ispod njega
--     ne ostanu bez roditelja. UKLANJANJE (administrator) čuva tekst kao dokaz, ali ga NITKO ne dobiva
--     natrag osim autora razlog.
--   • BRISANJE RAČUNA: rasprava i komentari nestaju s autorom (`on delete cascade`), zajedno s odgovorima
--     ispod njih — isto pravilo kao objava u M2. Tuđi tekst ispod obrisane rasprave nestaje s njom:
--     svjesno, jer bi rasprava bez pitanja bila besmislena, a GDPR traži brisanje autorova teksta.
--   • NIT SE NE STRANIČI: najviše 500 živih komentara po objavi ili raspravi (`komentar_puno`), vraća se cijela.
--   • BRANE (24 h): 10 rasprava (novi račun, prvih 7 dana: 3) · 40 komentara (novi račun: 10) ·
--     prijave dijele granicu 20 s prijavama objava (jedan brojač, `_mreza_prijava_danas` u m2-objave.sql). Zabrana objavljivanja (`community_bans`) vrijedi i ovdje.
--   • KOMENTAR UZ OBJAVU živi dok je objava `ziva`; nova verzija objave zadržava id, pa i komentare.
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Tablice: RLS uključen BEZ politika, bez grantova. Čitanje i upis isključivo kroz RPC ispod.
--   • Nijedan RPC ne vraća `user_id`: autor je `handle`, vlasništvo je logička oznaka `moja`.
--   • AI-token (`client_id` u JWT-u) ne smije ništa: `_mreza_ai_zabrana()` je prvi redak SVAKOG RPC-a.
--   • `admin_*` provjeravaju `is_admin()`; svaka odluka ide u `mod_actions`.
-- =====================================================

-- ── TABLICE ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.community_threads (
    id         uuid primary key default gen_random_uuid(),
    subject_id text not null references public.community_subjects(subject_id),
    author_id  uuid not null references auth.users(id) on delete cascade,
    vrsta      text not null,
    naslov     text not null default '' check (char_length(naslov) <= 150),
    tekst      text not null default '' check (char_length(tekst) <= 2000),
    rok_datum  date,
    stanje     text not null default 'ziva' check (stanje in ('ziva', 'povucena', 'uklonjena')),
    razlog     text check (razlog is null or char_length(razlog) <= 500),
    prihvacen  uuid,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint community_threads_rok_chk check ((vrsta = 'rok') = (rok_datum is not null))
);
-- naslov je obavezan samo ŽIVOJ raspravi: povlačenje briše i naslov (i on su autorove riječi)
alter table public.community_threads drop constraint if exists community_threads_naslov_check;
alter table public.community_threads alter column naslov set default '';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'community_threads_ziv_chk') then
    alter table public.community_threads add constraint community_threads_ziv_chk
      check (char_length(naslov) <= 150 and (stanje <> 'ziva' or char_length(naslov) >= 5));
  end if;
end $$;
-- `rezultat` = {km, tocnih, pitanja, dan}: brojke prepisuje BAZA iz `game_runs` (m6), klijent ih nikad ne šalje.
-- Povlačenje ga briše kao i ostale riječi autora, pa je obavezan samo ŽIVOJ objavi: povučena bez brojki mora moći postati i
-- uklonjena, inače administrator ne može presuditi o prijavljenom rezultatu koji je autor u međuvremenu povukao.
alter table public.community_threads add column if not exists rezultat jsonb;
alter table public.community_threads drop constraint if exists community_threads_vrsta_check;
alter table public.community_threads add constraint community_threads_vrsta_check
  check (vrsta in ('pitanje', 'savjet', 'rok', 'rezultat'));
alter table public.community_threads drop constraint if exists community_threads_rezultat_chk;
alter table public.community_threads add constraint community_threads_rezultat_chk
  check (case when vrsta = 'rezultat' then rezultat is not null or stanje <> 'ziva' else rezultat is null end);
alter table public.community_threads enable row level security;
revoke all on public.community_threads from public, anon, authenticated;
create index if not exists community_threads_popis_idx  on public.community_threads (subject_id, created_at desc) where stanje = 'ziva';
create index if not exists community_threads_author_idx on public.community_threads (author_id, created_at desc);

create table if not exists public.community_comments (
    id         uuid primary key default gen_random_uuid(),
    post_id    uuid references public.community_posts(id) on delete cascade,
    thread_id  uuid references public.community_threads(id) on delete cascade,
    parent_id  uuid references public.community_comments(id) on delete cascade,
    author_id  uuid not null references auth.users(id) on delete cascade,
    tekst      text not null default '' check (char_length(tekst) <= 1500),
    stanje     text not null default 'ziva' check (stanje in ('ziva', 'povucena', 'uklonjena')),
    razlog     text check (razlog is null or char_length(razlog) <= 500),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    constraint community_comments_cilj_chk check ((post_id is null) <> (thread_id is null)),
    constraint community_comments_ziv_chk  check (stanje <> 'ziva' or char_length(tekst) >= 1)
);
alter table public.community_comments enable row level security;
revoke all on public.community_comments from public, anon, authenticated;
create index if not exists community_comments_post_idx   on public.community_comments (post_id, created_at)   where post_id is not null;
create index if not exists community_comments_thread_idx on public.community_comments (thread_id, created_at) where thread_id is not null;
create index if not exists community_comments_parent_idx on public.community_comments (parent_id) where parent_id is not null;
create index if not exists community_comments_author_idx on public.community_comments (author_id, created_at desc);

-- prihvaćen odgovor: obrisan komentar (brisanje računa) ga sam poništi
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'community_threads_prihvacen_fk') then
    alter table public.community_threads add constraint community_threads_prihvacen_fk
      foreign key (prihvacen) references public.community_comments(id) on delete set null;
  end if;
end $$;

create table if not exists public.community_text_reports (
    id          bigint generated always as identity primary key,
    vrsta       text not null check (vrsta in ('rasprava', 'komentar')),
    target_id   uuid not null,
    reporter_id uuid not null references auth.users(id) on delete cascade,
    razlog      text not null check (razlog in ('netocno', 'spam', 'uvredljivo', 'ostalo')),
    napomena    text check (napomena is null or char_length(napomena) <= 300),
    stanje      text not null default 'otvorena' check (stanje in ('otvorena', 'prihvacena', 'odbacena')),
    created_at  timestamptz not null default now(),
    unique (vrsta, target_id, reporter_id)
);
alter table public.community_text_reports enable row level security;
revoke all on public.community_text_reports from public, anon, authenticated;
create index if not exists community_text_reports_otvorene_idx on public.community_text_reports (vrsta, target_id) where stanje = 'otvorena';
create index if not exists community_text_reports_reporter_idx on public.community_text_reports (reporter_id, created_at desc);

-- Prijava nestaje s prijavljenim tekstom (brisanje računa, i kaskadno). `target_id` pokazuje na dvije tablice, pa strani
-- ključ ne može; zato okidač. Odluka administratora ostaje u `mod_actions`.
create or replace function public._mreza_prijave_s_tekstom()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
begin
  delete from public.community_text_reports where vrsta = tg_argv[0] and target_id = old.id;
  return null;
end $$;
revoke execute on function public._mreza_prijave_s_tekstom() from public, anon, authenticated;
create or replace trigger community_threads_prijave after delete on public.community_threads
  for each row execute function public._mreza_prijave_s_tekstom('rasprava');
create or replace trigger community_comments_prijave after delete on public.community_comments
  for each row execute function public._mreza_prijave_s_tekstom('komentar');
-- siročad od prije okidača
delete from public.community_text_reports r
 where r.vrsta in ('rasprava', 'komentar')   -- `profil` (m7b) ima svoj okidač
   and not exists (select 1 from public.community_threads  t where r.vrsta = 'rasprava' and t.id = r.target_id)
   and not exists (select 1 from public.community_comments c where r.vrsta = 'komentar' and c.id = r.target_id);

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_threads, public.community_comments, public.community_text_reports from mcp_klijent;
  end if;
end $$;

-- ── POMOĆNE (nitko ih ne zove izravno) ───────────────────────────────────────────────────
-- Čisti tekst: tabulator i tvrdi razmak postaju razmak, obreži, odbij kontrolne i NEVIDLJIVE znakove
-- (širina nula, okretanje smjera, U+2028/9 — inače prolazi naslov od pet nevidljivih znakova; U+200D ostaje
-- jer spaja složene emojije), stisni više
-- od jednog praznog retka u jedan. Duljina se mjeri POSLIJE čišćenja.
-- `<` i `>` se NE diraju: tekst nikad ne ide u HTML, a student smije napisati „a < b".
create or replace function public._mreza_tekst(p text, p_min integer, p_max integer, p_ime text)
returns text language plpgsql immutable set search_path = public, pg_temp
as $$
declare v text := btrim(translate(replace(coalesce(p, ''), E'\r', ''), E'\t\u00A0', '  '), E' \n');
begin
  if v ~ E'[\\x01-\\x09\\x0B-\\x1F\\x7F\u0085\u00AD\u200B\u200C\u200E\u200F\u2028-\u202E\u2060-\u206F\uFEFF]' then
    raise exception '%: nedopušteni znakovi', p_ime using errcode = '22023';
  end if;
  v := regexp_replace(v, E'\n{3,}', E'\n\n', 'g');
  -- NAJMANJA duljina broji samo VIDLJIVE znakove: bez praznina svih vrsta (i U+2003, U+3000…), bez praznih
  -- „slova" (U+3164, U+2800, U+115F…) i bez U+200D/U+FE0F, koji prolaze jer grade složene emojije. I OVAJ je
  -- popis nepotpun (Unicode ih ima još); zato NASLOV uz to mora imati slovo ili brojku (`rasprava_objavi`).
  if char_length(regexp_replace(v, E'[\\s\u034F\u115F\u1160\u17B4\u17B5\u180B-\u180F\u2000-\u200F\u202F\u205F\u2800\u3000\u3164\uFE00-\uFE0F\uFFA0]', '', 'g')) < p_min
     or char_length(v) > p_max then
    raise exception '%: duljina od % do % znakova', p_ime, p_min, p_max using errcode = '22023';
  end if;
  return v;
end $$;
revoke execute on function public._mreza_tekst(text, integer, integer, text) from public, anon, authenticated;

-- Tko smije pisati: prijavljen, s nadimkom, bez zabrane. Vraća je li račun NOV (prvih 7 dana).
create or replace function public._mreza_pisac(p_uid uuid)
returns boolean language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_nast timestamptz;
begin
  if p_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if not exists (select 1 from public.profile_identity i where i.user_id = p_uid and i.handle is not null) then
    raise exception 'objava_nadimak: prvo postavi nadimak' using errcode = '42501';
  end if;
  if exists (select 1 from public.community_bans b where b.user_id = p_uid and b.until > now()) then
    raise exception 'objava_zabrana: objavljivanje ti je privremeno onemogućeno' using errcode = '42501';
  end if;
  select created_at into v_nast from auth.users where id = p_uid;
  return v_nast is null or v_nast > now() - interval '7 days';
end $$;
revoke execute on function public._mreza_pisac(uuid) from public, anon, authenticated;

-- Komentar prema van. Tekst se vraća SAMO živom; povučen/uklonjen ostaje kao prazno mjesto u niti.
-- Živ komentar osobe koju je gledatelj blokirao (M5) izlazi kao `skriven`, bez teksta i autora: u niti stoji samo
-- kad pod njim ima vidljivih odgovora.
create or replace function public._mreza_komentar_van(c public.community_comments, p_handle text, p_uid uuid)
returns jsonb language sql stable set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'id', c.id, 'roditelj', c.parent_id, 'stanje', case when s.skriven then 'skriven' else c.stanje end,
    'autor', case when c.stanje = 'ziva' and not s.skriven then p_handle else null end,
    'tekst', case when c.stanje = 'ziva' and not s.skriven then c.tekst else null end,
    'razlog', case when c.stanje = 'uklonjena' and p_uid is not null and c.author_id = p_uid then c.razlog else null end,
    'objavljeno', c.created_at,
    'moja', (p_uid is not null and c.author_id = p_uid))
    from (select c.stanje = 'ziva' and public._mreza_skriven(p_uid, c.author_id) as skriven) s
$$;
revoke execute on function public._mreza_komentar_van(public.community_comments, text, uuid) from public, anon, authenticated;

-- Nit komentara jednog cilja, po vremenu. VIDLJIV je živ komentar i gledateljev vlastiti uklonjeni (s razlogom);
-- uz njih se vraća i svaki RODITELJ vidljivog komentara, kao prazno mjesto — odgovor bez roditelja u odgovoru
-- klijent ne može smjestiti. Nit se ne reže: `komentiraj` ne pušta više od 500 ŽIVIH komentara po cilju, a prazna
-- mjesta postoje samo kao roditelji živih, pa nit ostaje ispod sigurnosne granice od 1000 redova u upitu
-- (odrezana nit je znala izostaviti baš prihvaćen odgovor; do 1000 se dolazi tek s 500 živih odgovora pod
-- 500 različitih povučenih roditelja).
create or replace function public._mreza_nit(p_post uuid, p_thread uuid, p_uid uuid)
returns jsonb language sql stable set search_path = public, pg_temp
as $$
  select coalesce(jsonb_agg(public._mreza_komentar_van(c, i.handle, p_uid) order by c.created_at, c.id), '[]'::jsonb)
    from (select * from public.community_comments x
           where ((p_post is not null and x.post_id = p_post) or (p_thread is not null and x.thread_id = p_thread))
             and ((x.stanje = 'ziva' and not public._mreza_skriven(p_uid, x.author_id))
                  or (p_uid is not null and x.author_id = p_uid and x.stanje = 'uklonjena')
                  or exists (select 1 from public.community_comments d
                              where d.parent_id = x.id
                                and ((d.stanje = 'ziva' and not public._mreza_skriven(p_uid, d.author_id)) or (p_uid is not null and d.author_id = p_uid and d.stanje = 'uklonjena'))))
           order by x.created_at, x.id limit 1000) c
    left join public.profile_identity i on i.user_id = c.author_id
$$;
revoke execute on function public._mreza_nit(uuid, uuid, uuid) from public, anon, authenticated;

create or replace function public._mreza_rasprava_van(r public.community_threads, p_handle text, p_uid uuid)
returns jsonb language sql stable set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'id', r.id, 'predmet', r.subject_id, 'vrsta', r.vrsta, 'naslov', r.naslov, 'autor', p_handle,
    'rok', r.rok_datum, 'rezultat', r.rezultat, 'objavljeno', r.created_at,
    'odgovora', (select count(*) from public.community_comments c where c.thread_id = r.id and c.stanje = 'ziva'),
    'rijeseno', exists (select 1 from public.community_comments c where c.id = r.prihvacen and c.stanje = 'ziva'),
    'moja', (p_uid is not null and r.author_id = p_uid))
$$;
revoke execute on function public._mreza_rasprava_van(public.community_threads, text, uuid) from public, anon, authenticated;

-- Najviše 10 rasprava u 24 h (nov račun 3); rezultat igre troši istu granicu. Drži bravu do kraja transakcije.
create or replace function public._mreza_rasprava_granica(p_uid uuid, p_nov boolean)
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('mreza_rasprava:' || p_uid::text, 0));
  if (select count(*) from public.community_threads
       where author_id = p_uid and created_at > now() - interval '24 hours') >= (case when p_nov then 3 else 10 end) then   -- zagrade: bez njih `if` stane na `then` iz `case`
    raise exception 'rasprava_limit: previše rasprava u 24 sata' using errcode = '53400';
  end if;
end $$;
revoke execute on function public._mreza_rasprava_granica(uuid, boolean) from public, anon, authenticated;

-- ── OBJAVI RASPRAVU ──────────────────────────────────────────────────────────────────────
create or replace function public.rasprava_objavi(p_subject text, p_vrsta text, p_naslov text,
                                                  p_tekst text default null, p_rok date default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_nov boolean; v_naslov text; v_tekst text; v_id uuid;
begin
  perform public._mreza_ai_zabrana();
  v_nov := public._mreza_pisac(v_uid);
  if p_vrsta is null or p_vrsta not in ('pitanje', 'savjet', 'rok') then raise exception 'rasprava_vrsta' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  v_naslov := public._mreza_tekst(p_naslov, 5, 150, 'rasprava_naslov');
  if position(E'\n' in v_naslov) > 0 then raise exception 'rasprava_naslov: jedan redak' using errcode = '22023'; end if;
  -- pravilo koje NE ovisi o popisu nevidljivih znakova: barem jedno slovo ili brojka (bilo kojeg pisma)
  if v_naslov !~ '[[:alnum:]]' then
    raise exception 'rasprava_naslov: naslov mora imati barem jedno slovo ili brojku' using errcode = '22023';
  end if;
  v_tekst := public._mreza_tekst(p_tekst, 0, 2000, 'rasprava_tekst');
  if (p_vrsta = 'rok') <> (p_rok is not null) then raise exception 'rasprava_rok: datum ide samo uz rok i ondje je obavezan' using errcode = '22023'; end if;
  if p_rok is not null and (p_rok < current_date - 1 or p_rok > current_date + 730) then
    raise exception 'rasprava_rok: datum izvan raspona' using errcode = '22023';
  end if;

  perform public._mreza_rasprava_granica(v_uid, v_nov);

  insert into public.community_threads (subject_id, author_id, vrsta, naslov, tekst, rok_datum)
  values (p_subject, v_uid, p_vrsta, v_naslov, v_tekst, p_rok) returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

-- ── POPIS RASPRAVA (javno): 20 po stranici; filtar po vrsti i „bez odgovora" ─────────────
create or replace function public.rasprava_popis(p_subject text, p_vrsta text default null,
                                                 p_bez_odgovora boolean default false, p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_od integer := greatest(coalesce(p_offset, 0), 0); r jsonb;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if v_od > 10000 then raise exception 'neispravno' using errcode = '22023'; end if;
  if p_vrsta is not null and p_vrsta not in ('pitanje', 'savjet', 'rok', 'rezultat') then raise exception 'rasprava_vrsta' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  with svi as (
    select t.* from public.community_threads t
     where t.subject_id = p_subject and t.stanje = 'ziva'
       and not public._mreza_skriven(v_uid, t.author_id)      -- blokirani (M5)
       and (p_vrsta is null or t.vrsta = p_vrsta)
       and (not coalesce(p_bez_odgovora, false)          -- rezultat igre ne čeka odgovor
            or t.vrsta <> 'rezultat' and not exists (select 1 from public.community_comments c where c.thread_id = t.id and c.stanje = 'ziva'))
  ), stranica as (
    select * from svi order by created_at desc, id limit 20 offset v_od
  )
  select jsonb_build_object(
    'predmet', p_subject, 'od', v_od,
    'ukupno', (select count(*) from svi),
    'rasprave', coalesce((
      select jsonb_agg(public._mreza_rasprava_van(t, i.handle, v_uid)
                       || jsonb_build_object('pocetak', left(t.tekst, 160))
                       order by t.created_at desc, t.id)
        from stranica s
        join public.community_threads t on t.id = s.id
        left join public.profile_identity i on i.user_id = t.author_id), '[]'::jsonb))
    into r;
  return r;
end $$;

-- ── ČITAJ RASPRAVU (javno): živa → s tekstom i niti; autoru i uklonjena, s razlogom, bez niti ─
create or replace function public.rasprava_citaj(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); r public.community_threads; v_handle text; v_prihv uuid;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  select * into r from public.community_threads where id = p_id;
  if not found or (r.stanje <> 'ziva' and (v_uid is null or r.author_id <> v_uid)) then
    raise exception 'rasprava_nema' using errcode = 'P0002';
  end if;
  select handle into v_handle from public.profile_identity where user_id = r.author_id;
  if r.stanje <> 'ziva' then
    return public._mreza_rasprava_van(r, v_handle, v_uid) || jsonb_build_object('stanje', r.stanje, 'razlog', r.razlog);
  end if;
  select c.id into v_prihv from public.community_comments c where c.id = r.prihvacen and c.stanje = 'ziva';
  return public._mreza_rasprava_van(r, v_handle, v_uid)
      || jsonb_build_object('stanje', 'ziva', 'tekst', r.tekst, 'prihvacen', v_prihv,
                            'komentari', public._mreza_nit(null, r.id, v_uid));
end $$;

-- ── MOJE RASPRAVE (autor vidi i povučene i uklonjene, s razlogom) ───────────────────────
-- Bez ovoga je „autor će vidjeti obrazloženje" pri uklanjanju prazno obećanje: uklonjene rasprave nema ni na
-- jednom popisu, pa je autor nađe samo ako zna adresu.
create or replace function public.moje_rasprave()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_handle text;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  select handle into v_handle from public.profile_identity where user_id = v_uid;
  return coalesce((
    select jsonb_agg(public._mreza_rasprava_van(r, v_handle, v_uid)
             || jsonb_build_object('stanje', r.stanje, 'razlog', r.razlog)
             order by r.created_at desc)
      from public.community_threads r
     where r.id in (select t.id from public.community_threads t where t.author_id = v_uid
                     order by t.created_at desc limit 200)), '[]'::jsonb);
end $$;

-- Uklonjeni komentari autora, s razlogom. Kroz nit ih vidi samo dok je cilj živ i samo ako se sam vrati
-- onamo; povuče li vlasnik raspravu ili objavu, razlog bi mu inače ostao nedostupan. Tekst se NE vraća.
-- Vlastiti ŽIVI komentari, i kad onoga pod čim stoje više nema (tada `rasprava`, `objava` i `naslov` = null): bez
-- ovoga ih autor ne bi mogao naći ni povući. Po 20, najnoviji prvi.
create or replace function public.moji_komentari(p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_offset is null or p_offset < 0 or p_offset > 10000 then raise exception 'neispravno' using errcode = '22023'; end if;
  return jsonb_build_object(
    'od', p_offset,
    'ukupno', (select count(*) from public.community_comments where author_id = v_uid and stanje = 'ziva'),
    'komentari', coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', c.id, 'tekst', c.tekst, 'objavljeno', c.created_at,
               'predmet', coalesce(t.subject_id, p.subject_id),
               'rasprava', case when t.stanje = 'ziva' then t.id end,
               'objava',   case when p.stanje = 'ziva' then p.id end,
               'naslov',   case when t.stanje = 'ziva' then t.naslov when p.stanje = 'ziva' then p.naslov end)
               order by c.created_at desc, c.id)
        from (select * from public.community_comments
               where author_id = v_uid and stanje = 'ziva'
               order by created_at desc, id offset p_offset limit 20) c
        left join public.community_threads t on t.id = c.thread_id
        left join public.community_posts   p on p.id = c.post_id), '[]'::jsonb));
end $$;

create or replace function public.moji_uklonjeni_komentari()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', c.id, 'razlog', c.razlog, 'objavljeno', c.created_at, 'uklonjeno', c.updated_at,
             'predmet', coalesce(t.subject_id, p.subject_id),
             'rasprava', case when t.stanje = 'ziva' then t.id end,
             'objava',   case when p.stanje = 'ziva' then p.id end,
             'naslov',   case when t.stanje = 'ziva' then t.naslov when p.stanje = 'ziva' then p.naslov end)
             order by c.updated_at desc)
      from public.community_comments c
      left join public.community_threads t on t.id = c.thread_id
      left join public.community_posts   p on p.id = c.post_id
     where c.id in (select x.id from public.community_comments x
                     where x.author_id = v_uid and x.stanje = 'uklonjena'
                     order by x.updated_at desc limit 100)), '[]'::jsonb);
end $$;

-- ── KOMENTARI UZ OBJAVU MATERIJALA (javno) ───────────────────────────────────────────────
create or replace function public.komentari_citaj(p_objava uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if not exists (select 1 from public.community_posts p where p.id = p_objava and p.stanje = 'ziva') then
    raise exception 'objava_nema' using errcode = 'P0002';
  end if;
  return jsonb_build_object('objava', p_objava, 'komentari', public._mreza_nit(p_objava, null, v_uid));
end $$;

-- ── KOMENTIRAJ: `p_cilj` = 'objava' | 'rasprava'; `p_roditelj` = komentar PRVE razine istog cilja ─
create or replace function public.komentiraj(p_cilj text, p_id uuid, p_tekst text, p_roditelj uuid default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_nov boolean; v_tekst text; v_danas integer; v_granica integer; v_id uuid; rod public.community_comments;
begin
  perform public._mreza_ai_zabrana();
  v_nov := public._mreza_pisac(v_uid);
  if p_cilj is null or p_cilj not in ('objava', 'rasprava') then raise exception 'komentar_cilj' using errcode = '22023'; end if;
  v_tekst := public._mreza_tekst(p_tekst, 1, 1500, 'komentar_tekst');

  if p_cilj = 'objava' then
    perform 1 from public.community_posts where id = p_id and stanje = 'ziva' for share;
    if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  else
    perform 1 from public.community_threads where id = p_id and stanje = 'ziva' for share;
    if not found then raise exception 'rasprava_nema' using errcode = 'P0002'; end if;
  end if;

  if p_roditelj is not null then
    select * into rod from public.community_comments where id = p_roditelj for share;
    if not found or rod.stanje <> 'ziva'
       or (p_cilj = 'objava' and rod.post_id is distinct from p_id)
       or (p_cilj = 'rasprava' and rod.thread_id is distinct from p_id) then
      raise exception 'komentar_roditelj: komentar na koji odgovaraš ne postoji' using errcode = 'P0002';
    end if;
    if rod.parent_id is not null then
      raise exception 'komentar_razina: najviše dvije razine' using errcode = '22023';
    end if;
  end if;

  -- najviše 500 ŽIVIH komentara po cilju: nit se vraća CIJELA, pa mora imati gornju granicu. Povučeni i
  -- uklonjeni se ne broje — inače bi jedan račun trajno napunio tuđu raspravu, a uklanjanje je ne bi oslobodilo.
  perform pg_advisory_xact_lock(hashtextextended('mreza_cilj:' || p_id::text, 0));
  if (select count(*) from public.community_comments c
       where c.stanje = 'ziva'
         and ((p_cilj = 'objava' and c.post_id = p_id) or (p_cilj = 'rasprava' and c.thread_id = p_id))) >= 500 then
    raise exception 'komentar_puno: rasprava je dosegla najveći broj komentara' using errcode = '53400';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('mreza_komentar:' || v_uid::text, 0));
  select count(*) into v_danas from public.community_comments
   where author_id = v_uid and created_at > now() - interval '24 hours';
  v_granica := 40; if v_nov then v_granica := 10; end if;
  if v_danas >= v_granica then
    raise exception 'komentar_limit: previše komentara u 24 sata' using errcode = '53400';
  end if;

  insert into public.community_comments (post_id, thread_id, parent_id, author_id, tekst)
  values (case when p_cilj = 'objava' then p_id end, case when p_cilj = 'rasprava' then p_id end, p_roditelj, v_uid, v_tekst)
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id);
end $$;

-- ── POVUCI (autor): tekst se briše, red ostaje ───────────────────────────────────────────
create or replace function public.povuci_raspravu(p_id uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  update public.community_threads
     set stanje = 'povucena', naslov = '', tekst = '', rezultat = null, prihvacen = null, updated_at = now()
   where id = p_id and author_id = v_uid and stanje = 'ziva';
  if not found then raise exception 'rasprava_nema' using errcode = 'P0002'; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.povuci_komentar(p_id uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  update public.community_comments
     set stanje = 'povucena', tekst = '', updated_at = now()
   where id = p_id and author_id = v_uid and stanje = 'ziva';
  if not found then raise exception 'komentar_nema' using errcode = 'P0002'; end if;
  return jsonb_build_object('ok', true);
end $$;

-- ── PRIHVATI ODGOVOR (autor pitanja); `p_komentar` null = poništi ────────────────────────
create or replace function public.prihvati_odgovor(p_rasprava uuid, p_komentar uuid default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); r public.community_threads;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  select * into r from public.community_threads where id = p_rasprava and stanje = 'ziva' for update;
  if not found or r.author_id <> v_uid then raise exception 'rasprava_nema' using errcode = 'P0002'; end if;
  if r.vrsta <> 'pitanje' then raise exception 'odgovor_vrsta: odgovor se prihvaća samo na pitanju' using errcode = '22023'; end if;
  if p_komentar is not null and not exists (
       select 1 from public.community_comments c
        where c.id = p_komentar and c.thread_id = r.id and c.parent_id is null and c.stanje = 'ziva') then
    raise exception 'komentar_nema' using errcode = 'P0002';
  end if;
  update public.community_threads set prihvacen = p_komentar, updated_at = now() where id = r.id;
  return jsonb_build_object('ok', true, 'prihvacen', p_komentar);
end $$;

-- ── PRIJAVI RASPRAVU ILI KOMENTAR ────────────────────────────────────────────────────────
create or replace function public.prijavi_tekst(p_vrsta text, p_id uuid, p_razlog text, p_napomena text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_autor uuid; v_nap text := nullif(btrim(coalesce(p_napomena, '')), ''); v_danas integer;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_vrsta is null or p_vrsta not in ('rasprava', 'komentar') then raise exception 'neispravno' using errcode = '22023'; end if;
  if p_razlog is null or p_razlog not in ('netocno', 'spam', 'uvredljivo', 'ostalo') then
    raise exception 'prijava_razlog' using errcode = '22023';
  end if;
  if v_nap is not null and char_length(v_nap) > 300 then raise exception 'prijava_napomena: najviše 300 znakova' using errcode = '22023'; end if;
  if p_vrsta = 'rasprava' then
    select author_id into v_autor from public.community_threads where id = p_id and stanje = 'ziva';
  else
    -- komentar se prijavljuje samo dok je VIDLJIV: živ, pod živom objavom ili raspravom
    select c.author_id into v_autor from public.community_comments c
     where c.id = p_id and c.stanje = 'ziva'
       and (exists (select 1 from public.community_posts x where x.id = c.post_id and x.stanje = 'ziva')
            or exists (select 1 from public.community_threads x where x.id = c.thread_id and x.stanje = 'ziva'));
  end if;
  if not found then raise exception 'prijava_nema' using errcode = 'P0002'; end if;
  if v_autor = v_uid then raise exception 'prijava_vlastita: svoj tekst povuci, ne prijavljuj' using errcode = '22023'; end if;

  -- ista brava kao prijava objave: granica 20 je ZAJEDNIČKA, pa se i broji pod istim ključem
  perform pg_advisory_xact_lock(hashtextextended('mreza_prijava:' || v_uid::text, 0));
  if exists (select 1 from public.community_text_reports where vrsta = p_vrsta and target_id = p_id and reporter_id = v_uid) then
    return jsonb_build_object('ok', true, 'nova', false);
  end if;
  v_danas := public._mreza_prijava_danas(v_uid);      -- jedan brojač za obje vrste prijava (m2-objave.sql)
  if v_danas >= 20 then raise exception 'prijava_limit: najviše 20 prijava u 24 sata' using errcode = '53400'; end if;
  insert into public.community_text_reports (vrsta, target_id, reporter_id, razlog, napomena)
  values (p_vrsta, p_id, v_uid, p_razlog, v_nap);
  return jsonb_build_object('ok', true, 'nova', true);
end $$;

-- ── ADMINISTRATOR ────────────────────────────────────────────────────────────────────────
-- Red prijava teksta: administrator vidi i TEKST (inače ne može suditi), i gdje se nalazi.
create or replace function public.admin_prijave_teksta()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  return coalesce((
    select jsonb_agg(x.red order by x.n desc, x.prva)
      from (
        select r.n, r.prva, jsonb_build_object(
                 'vrsta', r.vrsta, 'id', r.target_id, 'prijava', r.n, 'razlozi', r.razlozi, 'napomene', r.napomene, 'prva', r.prva,
                 'autor', i.handle, 'stanje', coalesce(t.stanje, c.stanje),
                 'naslov', coalesce(t.naslov, t2.naslov, p.naslov),
                 'tekst', coalesce(t.tekst, c.tekst),
                 'predmet', coalesce(t.subject_id, t2.subject_id, p.subject_id),
                 'rasprava', coalesce(t.id, c.thread_id), 'objava', c.post_id,
                 -- je li stranica na kojoj tekst stoji još javna: bez toga „Otvori" vodi administratora u „nema"
                 'cilj_ziv', coalesce(t.stanje, t2.stanje, p.stanje) = 'ziva') red
          from (select vrsta, target_id, count(*) n, min(created_at) prva,
                       jsonb_agg(distinct razlog) razlozi,
                       coalesce(jsonb_agg(napomena) filter (where napomena is not null), '[]'::jsonb) napomene
                  from public.community_text_reports where stanje = 'otvorena' group by vrsta, target_id) r
          left join public.community_threads  t  on r.vrsta = 'rasprava' and t.id = r.target_id
          left join public.community_comments c  on r.vrsta = 'komentar' and c.id = r.target_id
          left join public.community_threads  t2 on t2.id = c.thread_id
          left join public.community_posts    p  on p.id = c.post_id
          left join public.profile_identity   i  on i.user_id = coalesce(t.author_id, c.author_id)
         where coalesce(t.id, c.id) is not null) x), '[]'::jsonb);
end $$;

-- `ukloni` traži obrazloženje (autor ga vidi); `ostavi` zatvara prijave. Smije i BEZ prijave (administrator
-- koji sam naiđe na tekst). Uklonjen tekst OSTAJE u retku kao dokaz, ali ga nijedan RPC čitanja ne vraća.
create or replace function public.admin_rijesi_tekst(p_vrsta text, p_id uuid, p_odluka text, p_razlog text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_raz text := nullif(btrim(coalesce(p_razlog, '')), ''); v_autor uuid; v_stanje text; v_n integer;
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if p_vrsta is null or p_vrsta not in ('rasprava', 'komentar')
     or p_odluka is null or p_odluka not in ('ukloni', 'ostavi') then raise exception 'neispravno' using errcode = '22023'; end if;
  if p_odluka = 'ukloni' and (v_raz is null or char_length(v_raz) < 10 or char_length(v_raz) > 500) then
    raise exception 'razlog_obavezan: obrazloženje od 10 do 500 znakova' using errcode = '22023';
  end if;
  if v_raz is not null and char_length(v_raz) > 500 then raise exception 'neispravno' using errcode = '22023'; end if;

  if p_vrsta = 'rasprava' then
    select author_id, stanje into v_autor, v_stanje from public.community_threads where id = p_id for update;
  else
    select author_id, stanje into v_autor, v_stanje from public.community_comments where id = p_id for update;
  end if;
  if not found then raise exception 'prijava_nema' using errcode = 'P0002'; end if;

  if p_odluka = 'ukloni' then
    -- I POVUČEN postaje uklonjen (isto pravilo kao objava u M2): povlačenje ne smije biti izlaz iz moderacije.
    -- Tekst povučenog je već obrisan, ali autor dobiva razlog, a administrator istinitu potvrdu.
    if v_stanje in ('ziva', 'povucena') then
      if p_vrsta = 'rasprava' then
        update public.community_threads set stanje = 'uklonjena', razlog = v_raz, prihvacen = null, updated_at = now() where id = p_id;
      else
        update public.community_comments set stanje = 'uklonjena', razlog = v_raz, updated_at = now() where id = p_id;
      end if;
    end if;
    update public.community_text_reports set stanje = 'prihvacena' where vrsta = p_vrsta and target_id = p_id and stanje = 'otvorena';
    get diagnostics v_n = row_count;
    insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, reason, detail)
    values (auth.uid(), 'text_removed', v_autor, case when p_vrsta = 'rasprava' then 'thread' else 'comment' end,
            p_id::text, v_raz, jsonb_build_object('prijava', v_n, 'bilo', v_stanje));
  else
    update public.community_text_reports set stanje = 'odbacena' where vrsta = p_vrsta and target_id = p_id and stanje = 'otvorena';
    get diagnostics v_n = row_count;
    insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, reason, detail)
    values (auth.uid(), 'reports_dismissed', v_autor, case when p_vrsta = 'rasprava' then 'thread' else 'comment' end,
            p_id::text, v_raz, jsonb_build_object('prijava', v_n));
  end if;
  return jsonb_build_object('ok', true, 'prijava', v_n);
end $$;

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.rasprava_popis(text, text, boolean, integer) from public;
revoke execute on function public.rasprava_citaj(uuid) from public;
revoke execute on function public.komentari_citaj(uuid) from public;
grant  execute on function public.rasprava_popis(text, text, boolean, integer) to anon, authenticated;
grant  execute on function public.rasprava_citaj(uuid) to anon, authenticated;
grant  execute on function public.komentari_citaj(uuid) to anon, authenticated;

revoke execute on function public.moje_rasprave() from public, anon;
grant  execute on function public.moje_rasprave() to authenticated;
revoke execute on function public.moji_komentari(integer) from public, anon;
grant  execute on function public.moji_komentari(integer) to authenticated;
revoke execute on function public.moji_uklonjeni_komentari() from public, anon;
grant  execute on function public.moji_uklonjeni_komentari() to authenticated;
revoke execute on function public.rasprava_objavi(text, text, text, text, date) from public, anon;
revoke execute on function public.komentiraj(text, uuid, text, uuid) from public, anon;
revoke execute on function public.povuci_raspravu(uuid) from public, anon;
revoke execute on function public.povuci_komentar(uuid) from public, anon;
revoke execute on function public.prihvati_odgovor(uuid, uuid) from public, anon;
revoke execute on function public.prijavi_tekst(text, uuid, text, text) from public, anon;
revoke execute on function public.admin_prijave_teksta() from public, anon;
revoke execute on function public.admin_rijesi_tekst(text, uuid, text, text) from public, anon;
grant  execute on function public.rasprava_objavi(text, text, text, text, date) to authenticated;
grant  execute on function public.komentiraj(text, uuid, text, uuid) to authenticated;
grant  execute on function public.povuci_raspravu(uuid) to authenticated;
grant  execute on function public.povuci_komentar(uuid) to authenticated;
grant  execute on function public.prihvati_odgovor(uuid, uuid) to authenticated;
grant  execute on function public.prijavi_tekst(text, uuid, text, text) to authenticated;
grant  execute on function public.admin_prijave_teksta() to authenticated;
grant  execute on function public.admin_rijesi_tekst(text, uuid, text, text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function
      public.rasprava_popis(text, text, boolean, integer), public.rasprava_citaj(uuid), public.komentari_citaj(uuid),
      public.rasprava_objavi(text, text, text, text, date), public.komentiraj(text, uuid, text, uuid),
      public.povuci_raspravu(uuid), public.povuci_komentar(uuid), public.prihvati_odgovor(uuid, uuid),
      public.moje_rasprave(), public.moji_komentari(integer), public.moji_uklonjeni_komentari(), public.prijavi_tekst(text, uuid, text, text), public.admin_prijave_teksta(), public.admin_rijesi_tekst(text, uuid, text, text)
      from mcp_klijent;
  end if;
end $$;
