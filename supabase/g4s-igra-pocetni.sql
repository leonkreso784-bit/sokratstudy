-- =====================================================
-- SOKRAT STUDY — IGRA: POČETNI IGRAČI (privremeno, Leonova odluka 22.12.)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK, zajedno s 3/7), POSLIJE g3-igra-izazov.sql.
-- Računi se stvaraju skriptom `scripts/igra-pocetni-igraci.js` (auth admin, service ključ); ovaj SQL daje
-- tablicu biljega i satni posao koji ih „igra".
--
-- ── ODLUKA ──────────────────────────────────────────────────────────────────────────────
--   Leon 22.12.: *„ovo je moja odluka privremena"* — 20 početnih igrača da ljestvica pri prvom dolasku
--   nije prazna. Svjesna i PRIVREMENA iznimka od ADR-045 („bez lažnih profila"), zapisana u DECISIONS.
--   Orkestrator je upozorio (povjerenje u ljestvicu, mjerenje pilota); Leon je odlučio.
--
-- ── KAKO ────────────────────────────────────────────────────────────────────────────────
--   • `game_seed_users` = INTERNI biljeg (RLS bez politika, nitko osim service/definera): tko je početni
--     igrač, njegova razina (1 slabiji · 2 srednji · 3 jaki) i predmeti koje „uči".
--   • `_igra_pocetni_sat()` (pg_cron, svaki sat u :07): između 8 i 23 h (HR) svaki početni igrač za svaki
--     svoj predmet koji danas još nema izazov odigra ga s vjerojatnošću ~7 % po satu (≈ 65 % predmeta
--     dnevno), samo ako predmet ima dnevni izazov (≥ 30 pitanja). Run je ZAVRŠEN izazov s km po razini
--     (normalna razdioba, ±35 %), `broj`/`tocnih` usklađeni s km (kraj = 3 izgubljena života).
--   • NE upisuje u `game_answers` ni `game_question_stats` → mjerenje težine pitanja (faza 2) ostaje čisto.
--   • GA4 ih nikad ne vidi (ne učitavaju klijent) → pilot (§4) mjeri samo prave ljude u GA4.
--   • Na serveru su NAMJERNO vidljivi svugdje gdje i pravi igrači (ljestvica, naslovnica, „bio bi N." gostu) —
--     to je svrha (ADR-051). Analiza ih isključuje JEDNIM uvjetom: `not public._igra_je_seed(user_id)`
--     (holistička recenzija 22.12.: prije je ovdje pisalo da se brojanja već filtriraju — nije bilo točno).
--
-- ── UKLANJANJE (jedna naredba, cascade odnese runove, članstva lige, identitet) ─────────
--   select cron.unschedule('igra-pocetni');
--   delete from auth.users where id in (select user_id from public.game_seed_users);

create extension if not exists pg_cron;

create table if not exists public.game_seed_users (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  razina   smallint not null check (razina between 1 and 3),
  predmeti text[]   not null check (cardinality(predmeti) between 1 and 6),
  dodan    timestamptz not null default now()
);
alter table public.game_seed_users enable row level security;
revoke all on public.game_seed_users from public, anon, authenticated;

-- za analizu (SQL editor / service): je li korisnik početni igrač
create or replace function public._igra_je_seed(p_uid uuid)
returns boolean language sql stable set search_path = public, pg_temp
as $$ select exists (select 1 from public.game_seed_users where user_id = p_uid) $$;
revoke execute on function public._igra_je_seed(uuid) from public, anon, authenticated;

create or replace function public._igra_pocetni_sat()
returns integer language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_dan date := public._igra_dan();
  v_sat integer := extract(hour from now() at time zone 'Europe/Zagreb')::int;
  v_n integer := 0;
  s record;
  p text;
  v_km integer;
  v_broj integer;
  v_sred numeric;
begin
  if v_sat < 8 then return 0; end if;
  for s in select * from public.game_seed_users loop
    foreach p in array s.predmeti loop
      continue when random() >= 0.07;
      continue when exists (select 1 from public.game_runs
                             where user_id = s.user_id and subject_id = p and dan = v_dan and izazov);
      continue when jsonb_array_length(public._igra_dnevni(p, v_dan)) < 30;
      v_sred := case s.razina when 1 then 70 when 2 then 140 else 230 end;
      -- Box–Muller: normalna razdioba oko srednje vrijednosti razine, ±35 %
      v_km := greatest(0, least(600, round(v_sred * (1 + 0.35 * sqrt(-2 * ln(greatest(random(), 1e-9))) * cos(2 * pi() * random())))))::int;
      v_broj := greatest(3, round(v_km / 12.0)::int + 3);
      insert into public.game_runs (subject_id, dan, user_id, izazov, km, zivoti, broj, tocnih, gotovo, pocetak, kraj)
      values (p, v_dan, s.user_id, true, v_km, 0, v_broj, v_broj - 3, true,
              now() - make_interval(secs => 60 + v_broj * 9), now())
      on conflict do nothing;
      v_n := v_n + 1;
    end loop;
  end loop;
  return v_n;
end $$;
revoke execute on function public._igra_pocetni_sat() from public, anon, authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.game_seed_users from mcp_klijent;
  end if;
end $$;

select cron.unschedule('igra-pocetni') where exists (select 1 from cron.job where jobname = 'igra-pocetni');
select cron.schedule('igra-pocetni', '7 * * * *', 'select public._igra_pocetni_sat()');
