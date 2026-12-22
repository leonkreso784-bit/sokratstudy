-- =====================================================
-- SOKRAT STUDY — IGRA faza 4, cigla 4/1: LIGE S KODOM (upis i čitanje)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE f2-temelj-mreze.sql (`handle`)
-- i g3-igra-izazov.sql (`game_runs`, `_igra_broji`, `_igra_dan`, `_igra_ai_zabrana`). Idempotentno, additivno:
-- nove tablice i RPC-ovi; nijedna postojeća tablica ni RPC se ne mijenja.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `game_league_create(p_subject)`        osnuj ligu predmeta → kod od 6 znakova; osnivač je vlasnik i prvi član
-- `game_league_join(p_kod)`              uđi kodom (bez iznimke za krivi kod: vraća {ok:false}, pokušaj se broji)
-- `game_league_leave(p_league)`          izađi bilo kad; vlasnik koji izađe predaje ligu najstarijem članu
-- `game_league_kick(p_league, p_mjesto)` vlasnik izbaci člana (jedina moderacija: nema slobodnog teksta)
-- `game_my_leagues()`                    moje lige: predmet, kod, broj članova, jesam li vlasnik, moje mjesto danas
-- `game_league_board(p_league, p_razdoblje)`  ljestvica lige (dan · tjedan · sve), SVI članovi, i s 0 km
--
-- ── ODLUKE (plan/IGRA.md §2 „4 · DRUŠTVO", Leon 22.12. OK za cigle) ──────────────────────
--   • Liga je VEZANA ZA PREDMET: ljestvica lige = ista pravila kao `game_leaderboard` (dnevni izazov,
--     `_igra_broji`, dan · tjedan pon–ned · sve), samo nad članovima. Druga pravila = druga ljestvica.
--   • NEMA IMENA LIGE: ime bi bio slobodan tekst, a moderacija nije riješena (ADR-047). Klijent piše
--     „<predmet> · <kod>". Jedini tuđi tekst na ekranu je `handle` (popis rezerviranih imena, f2 ①).
--   • Ime člana PO PRAVILU LJESTVICE (Leon 22.12.): `handle`, bez njega NULL → klijent „Igrač".
--   • Kod: 6 znakova iz 32-slovne abecede bez 0/O/1/I (2^30 mogućnosti), iz `gen_random_uuid()`
--     (pg_strong_random), NIKAD `random()`. Članovi kod vide (da ga dijele); stranac ga ne može izlistati.
--   • Vlasnik = osnivač. Kad vlasnik ode (izlazak ILI brisanje računa → cascade), okidač predaje ligu
--     najstarijem članu; zadnji član ode → liga nestaje. Jedno mjesto za oba puta.
--   • Izbacivanje ide po `clan` (redni broj ulaska, `game_league_board` ga vraća), ne po `user_id`: klijent
--     ne smije znati `user_id` drugih. Izbačeni NE MOŽE natrag istim kodom (`game_league_bans`; recenzija
--     22.12.: bez zabrane bi „jedina moderacija" bila prazna).
--   • Gost nema lige (liga traži identitet): ništa nije dodijeljeno `anon`-u.
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Tablice RLS bez politika, revoke za sve (kao g3): upis i čitanje SAMO kroz SECURITY DEFINER RPC,
--     identitet isključivo `auth.uid()`; `search_path` zaključan; AI-token odbijen; `mcp_klijent` nema ništa.
--   • Pogađanje koda: najviše 20 neuspjelih `join` u satu po korisniku (`game_league_attempts`, vrsta 'kod');
--     krivi kod vraća {ok:false} BEZ iznimke, inače bi rollback izbrisao i zapis pokušaja.
--   • Granice: 200 članova po ligi · 20 liga po korisniku (članstva) · 5 OSNIVANJA dnevno (zapis 'osnivanje',
--     ne živi retci — osnuj-pa-izađi inače vraća brojač na 0).
--   • UTRKE (recenzija 22.12.): sve provjere granica po korisniku idu pod `pg_advisory_xact_lock` korisnika
--     (paralelni pozivi inače svi vide isti brojač); `join` dohvaća ligu `for update` (granica 200, liga koja
--     upravo nestaje); okidač predaje zaključava ligu prije čitanja članova (dva istodobna izlaska inače
--     ostave ligu bez vlasnika ili bez članova a živu).
--   • Izlaz nikad ne nosi `user_id` drugih; `ja` je boolean.

-- ── tablice ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.game_leagues (
  id          uuid primary key default gen_random_uuid(),
  kod         text not null unique check (kod ~ '^[A-HJ-NP-Z2-9]{6}$'),
  subject_id  text not null check (length(subject_id) between 1 and 100),
  owner_id    uuid references auth.users (id) on delete set null,
  nastala     timestamptz not null default now()
);

create table if not exists public.game_league_members (
  league_id   uuid not null references public.game_leagues (id) on delete cascade,
  user_id     uuid not null references auth.users (id) on delete cascade,
  clan        bigint generated always as identity,       -- redni broj ulaska: adresa člana za `kick`, bez user_id
  ulaz        timestamptz not null default now(),
  primary key (league_id, user_id)
);
create index if not exists game_league_members_user_idx on public.game_league_members (user_id);
create index if not exists game_league_members_ulaz_idx on public.game_league_members (league_id, ulaz, clan);

create table if not exists public.game_league_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  kad     timestamptz not null default now()
);
alter table public.game_league_attempts add column if not exists vrsta text not null default 'kod';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'game_league_attempts_vrsta_check') then
    alter table public.game_league_attempts add constraint game_league_attempts_vrsta_check check (vrsta in ('kod', 'osnivanje'));
  end if;
end $$;

create table if not exists public.game_league_bans (
  league_id uuid not null references public.game_leagues (id) on delete cascade,
  user_id   uuid not null references auth.users (id) on delete cascade,
  kad       timestamptz not null default now(),
  primary key (league_id, user_id)
);
create index if not exists game_league_bans_user_idx on public.game_league_bans (user_id);   -- cascade pri brisanju računa
drop index if exists public.game_league_attempts_idx;
create index if not exists game_league_attempts_vrsta_idx on public.game_league_attempts (user_id, vrsta, kad);

create index if not exists game_leagues_osnivac_idx on public.game_leagues (owner_id, nastala);

alter table public.game_leagues enable row level security;
alter table public.game_league_members enable row level security;
alter table public.game_league_attempts enable row level security;
alter table public.game_league_bans enable row level security;
revoke all on public.game_leagues, public.game_league_members, public.game_league_attempts, public.game_league_bans
  from public, anon, authenticated;

-- ── pomoćne ──────────────────────────────────────────────────────────────────────────────
create or replace function public._liga_kod()
returns text language plpgsql volatile set search_path = public, pg_temp
as $$
declare
  abc constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   -- 32 znaka → % 32 bez pristranosti
  b bytea := uuid_send(gen_random_uuid());                    -- bajti 0–5 su svi slučajni (v4)
  k text := '';
begin
  for i in 0..5 loop k := k || substr(abc, (get_byte(b, i) % 32) + 1, 1); end loop;
  return k;
end $$;
revoke execute on function public._liga_kod() from public, anon, authenticated;

-- Vlasnik otišao (izlazak, izbacivanje ne može pogoditi vlasnika, brisanje računa kroz cascade) →
-- najstariji preostali član; nitko ne ostane → liga nestaje.
create or replace function public._liga_poslije_izlaska()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
declare v_novi uuid;
begin
  -- zaključaj ligu PRIJE čitanja članova: istodobni izlazak čeka, pa vidi stanje poslije ovoga
  perform 1 from public.game_leagues where id = old.league_id for update;
  if not found then return null; end if;  -- liga se već briše
  select user_id into v_novi from public.game_league_members
   where league_id = old.league_id order by ulaz, clan limit 1;
  if v_novi is null then
    delete from public.game_leagues where id = old.league_id;
  else
    update public.game_leagues set owner_id = v_novi
     where id = old.league_id and (owner_id is null or owner_id = old.user_id);
  end if;
  return null;
end $$;
revoke execute on function public._liga_poslije_izlaska() from public, anon, authenticated;

drop trigger if exists game_league_members_izlaz on public.game_league_members;
create trigger game_league_members_izlaz after delete on public.game_league_members
  for each row execute function public._liga_poslije_izlaska();

create or replace function public._liga_prijavljen()
returns uuid language plpgsql stable set search_path = public, pg_temp
as $$
declare v uuid := auth.uid();
begin
  perform public._igra_ai_zabrana();
  if v is null then raise exception 'liga_prijava: liga traži prijavu' using errcode = '42501'; end if;
  return v;
end $$;
revoke execute on function public._liga_prijavljen() from public, anon, authenticated;

-- Serijalizira provjere granica JEDNOG korisnika (create/join): brojač + upis u istoj transakciji pod bravom.
create or replace function public._liga_zakljucaj(p_uid uuid)
returns void language sql volatile set search_path = public, pg_temp
as $$ select pg_advisory_xact_lock(hashtextextended('igra-liga:' || p_uid::text, 0)) $$;
revoke execute on function public._liga_zakljucaj(uuid) from public, anon, authenticated;

-- ── RPC: osnuj ───────────────────────────────────────────────────────────────────────────
create or replace function public.game_league_create(p_subject text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := public._liga_prijavljen();
  v_id uuid;
  v_kod text;
begin
  if p_subject is null or length(p_subject) = 0 or length(p_subject) > 100 then
    raise exception 'liga_neispravno' using errcode = '22023';
  end if;
  if not exists (select 1 from public.subject_content where subject_id = p_subject) then
    raise exception 'liga_neispravno: nepoznat predmet' using errcode = '22023';
  end if;
  perform public._liga_zakljucaj(v_uid);
  if (select count(*) from public.game_league_attempts
       where user_id = v_uid and vrsta = 'osnivanje' and kad > now() - interval '1 day') >= 5 then
    raise exception 'liga_ucestalost: najviše 5 novih liga dnevno' using errcode = '53400';
  end if;
  if (select count(*) from public.game_league_members where user_id = v_uid) >= 20 then
    raise exception 'liga_granica: najviše 20 liga po igraču' using errcode = '53400';
  end if;
  for i in 1..10 loop
    v_kod := public._liga_kod();
    insert into public.game_leagues (kod, subject_id, owner_id) values (v_kod, p_subject, v_uid)
    on conflict (kod) do nothing returning id into v_id;
    exit when v_id is not null;
  end loop;
  if v_id is null then raise exception 'liga_kod: pokušaj ponovno' using errcode = '40001'; end if;
  insert into public.game_league_members (league_id, user_id) values (v_id, v_uid);
  insert into public.game_league_attempts (user_id, vrsta) values (v_uid, 'osnivanje');
  return jsonb_build_object('liga', v_id, 'kod', v_kod, 'predmet', p_subject);
end $$;

-- ── RPC: uđi kodom ───────────────────────────────────────────────────────────────────────
create or replace function public.game_league_join(p_kod text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := public._liga_prijavljen();
  v_kod text := upper(btrim(coalesce(p_kod, '')));
  v_l public.game_leagues;
begin
  perform public._liga_zakljucaj(v_uid);
  delete from public.game_league_attempts
   where user_id = v_uid and ((vrsta = 'kod' and kad <= now() - interval '1 hour') or kad <= now() - interval '1 day');
  if (select count(*) from public.game_league_attempts where user_id = v_uid and vrsta = 'kod') >= 20 then
    raise exception 'liga_ucestalost: previše krivih kodova, pokušaj za sat' using errcode = '53400';
  end if;
  if v_kod !~ '^[A-HJ-NP-Z2-9]{6}$' then
    insert into public.game_league_attempts (user_id) values (v_uid);
    return jsonb_build_object('ok', false, 'razlog', 'nema');
  end if;
  -- dohvat POD BRAVOM: granica 200 broji pod njom, a liga koja upravo nestaje ovdje se više ne nađe
  select * into v_l from public.game_leagues where kod = v_kod for update;
  if not found then
    insert into public.game_league_attempts (user_id) values (v_uid);
    return jsonb_build_object('ok', false, 'razlog', 'nema');
  end if;
  if exists (select 1 from public.game_league_bans where league_id = v_l.id and user_id = v_uid) then
    return jsonb_build_object('ok', false, 'razlog', 'izbacen');
  end if;
  if exists (select 1 from public.game_league_members where league_id = v_l.id and user_id = v_uid) then
    return jsonb_build_object('ok', true, 'liga', v_l.id, 'kod', v_l.kod, 'predmet', v_l.subject_id, 'vec_clan', true);
  end if;
  if (select count(*) from public.game_league_members where user_id = v_uid) >= 20 then
    return jsonb_build_object('ok', false, 'razlog', 'tvoja_granica');
  end if;
  if (select count(*) from public.game_league_members where league_id = v_l.id) >= 200 then
    return jsonb_build_object('ok', false, 'razlog', 'puna');
  end if;
  insert into public.game_league_members (league_id, user_id) values (v_l.id, v_uid) on conflict do nothing;
  return jsonb_build_object('ok', true, 'liga', v_l.id, 'kod', v_l.kod, 'predmet', v_l.subject_id, 'vec_clan', false);
end $$;

-- ── RPC: izađi ───────────────────────────────────────────────────────────────────────────
create or replace function public.game_league_leave(p_league uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := public._liga_prijavljen(); v_n integer;
begin
  delete from public.game_league_members where league_id = p_league and user_id = v_uid;
  get diagnostics v_n = row_count;
  return jsonb_build_object('ok', v_n = 1);   -- nisi bio član = ok:false, bez iznimke (ne odaje postoji li liga)
end $$;

-- ── RPC: izbaci (samo vlasnik, nikad sebe) ───────────────────────────────────────────────
create or replace function public.game_league_kick(p_league uuid, p_clan bigint)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := public._liga_prijavljen(); v_n integer;
begin
  if not exists (select 1 from public.game_leagues where id = p_league and owner_id = v_uid) then
    raise exception 'liga_zabranjeno: samo vlasnik lige' using errcode = '42501';
  end if;
  with van as (
    delete from public.game_league_members where league_id = p_league and clan = p_clan and user_id <> v_uid
    returning user_id
  ) insert into public.game_league_bans (league_id, user_id) select p_league, user_id from van on conflict do nothing;
  get diagnostics v_n = row_count;
  return jsonb_build_object('ok', v_n = 1);
end $$;

-- ── RPC: moje lige ───────────────────────────────────────────────────────────────────────
create or replace function public.game_my_leagues()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := public._liga_prijavljen(); v_dan date := public._igra_dan(); v jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object(
           'liga', l.id, 'kod', l.kod, 'predmet', l.subject_id, 'vlasnik', l.owner_id = v_uid,
           'clanova', (select count(*) from public.game_league_members m2 where m2.league_id = l.id),
           'moj_km_danas', (select coalesce(sum(g.km), 0)::int from public.game_runs g
                             where g.user_id = v_uid and g.subject_id = l.subject_id and g.dan = v_dan and g.izazov and public._igra_broji(g)))
           order by m.ulaz desc), '[]'::jsonb)
    into v
    from public.game_league_members m join public.game_leagues l on l.id = m.league_id
   where m.user_id = v_uid;
  return v;
end $$;

-- ── RPC: ljestvica lige ──────────────────────────────────────────────────────────────────
create or replace function public.game_league_board(p_league uuid, p_razdoblje text)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := public._liga_prijavljen();
  v_l public.game_leagues;
  v_od date;
  v jsonb;
begin
  select * into v_l from public.game_leagues where id = p_league;
  if not found or not exists (select 1 from public.game_league_members where league_id = p_league and user_id = v_uid) then
    raise exception 'liga_zabranjeno: nisi član lige' using errcode = '42501';   -- isto za „ne postoji": ne odaje
  end if;
  v_od := case p_razdoblje
            when 'dan' then public._igra_dan()
            when 'tjedan' then date_trunc('week', public._igra_dan())::date
            when 'sve' then date '2000-01-01'
          end;
  if v_od is null then raise exception 'liga_neispravno: razdoblje je dan, tjedan ili sve' using errcode = '22023'; end if;
  with clanovi as (
    select m.user_id, m.clan from public.game_league_members m where m.league_id = p_league
  ), zbroj as (
    select c.user_id, c.clan,
           coalesce(sum(g.km) filter (where public._igra_broji(g)), 0)::int as km,
           count(g.id) filter (where public._igra_broji(g))::int as igara
      from clanovi c
      left join public.game_runs g on g.user_id = c.user_id and g.subject_id = v_l.subject_id and g.dan >= v_od and g.izazov
     group by c.user_id, c.clan
  ), poredak as (
    select z.*, rank() over (order by z.km desc) as mjesto, pi.handle
      from zbroj z left join public.profile_identity pi on pi.user_id = z.user_id
  )
  select jsonb_build_object(
    'liga', v_l.id, 'kod', v_l.kod, 'predmet', v_l.subject_id, 'razdoblje', p_razdoblje,
    'vlasnik', v_l.owner_id = v_uid,
    'clanova', (select count(*) from poredak),
    'redovi', coalesce((select jsonb_agg(jsonb_build_object(
                  'mjesto', mjesto, 'clan', clan, 'ime', handle, 'km', km, 'igara', igara,
                  'ja', user_id = v_uid, 'vlasnik', user_id = v_l.owner_id)
                order by mjesto, handle nulls last, clan) from poredak), '[]'::jsonb))
  into v;
  return v;
end $$;

-- ── granovi ──────────────────────────────────────────────────────────────────────────────
revoke execute on function public.game_league_create(text), public.game_league_join(text), public.game_league_leave(uuid),
  public.game_league_kick(uuid, bigint), public.game_my_leagues(), public.game_league_board(uuid, text) from public, anon;
grant execute on function public.game_league_create(text), public.game_league_join(text), public.game_league_leave(uuid),
  public.game_league_kick(uuid, bigint), public.game_my_leagues(), public.game_league_board(uuid, text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.game_leagues, public.game_league_members, public.game_league_attempts, public.game_league_bans from mcp_klijent;
    revoke execute on function public.game_league_create(text), public.game_league_join(text), public.game_league_leave(uuid),
      public.game_league_kick(uuid, bigint), public.game_my_leagues(), public.game_league_board(uuid, text) from mcp_klijent;
  end if;
end $$;
