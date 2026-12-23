-- =====================================================
-- SOKRAT STUDY — IGRA faza 4, cigla 4/H: ODRŽAVANJE I MODERACIJA NADIMKA
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g3, g4 i f2-temelj-mreze.sql.
-- Idempotentno, additivno. Traži `pg_cron` (g4s ga uključuje; ovdje se uključuje i sam).
-- ⚠️ `admin_clear_handle` kasnije PREPISUJE `g5c-moderacija-nadimka.sql` (zabrana 30 dana + zapis):
--    ako ovu datoteku ponoviš, ponovi poslije nje i g5c — inače oboje tiho nestane.
--
-- ── ŠTO JE U NJEMU (holistička recenzija SQL-a igre, 22.12.) ────────────────────────────
-- `_igra_noc()` (procedura)    noćni posao: ① ZAGRIJE dnevni popis svakog predmeta za novi dan (prvi gost
--                              ujutro inače plaća izračun i ruši se na 3 s `statement_timeout`-u anona);
--                              ② briše `game_daily` starije od 14 dana (dvoboj treba `dan` do 8 dana); ③ briše
--                              gostove odgovore starije od 1 dana (g2 to obećaje, a serverski put ih nije brisao)
--                              i gostove runove starije od 1 dana.
-- `admin_clear_handle(p_handle)` administrator ukloni nadimak (javan na ljestvici/naslovnici) i REZERVIRA ga,
--                              da ga nitko ne uzme ponovno. Jedina moderacija nadimka dok F7 ne donese prijave.
--
-- ── RASPORED ────────────────────────────────────────────────────────────────────────────
--   pg_cron radi u UTC-u, a dan igre je HR (`_igra_dan`). Ponoć u HR je 23:00 UTC zimi i 22:00 UTC ljeti, pa
--   posao ide u 22:01 I 23:01 UTC: onaj koji padne prije HR ponoći samo potvrdi postojeći (jučerašnji) dan
--   (`_igra_dnevni` je idempotentan), a onaj poslije zagrije novi. Bez ovisnosti o ljetnom vremenu.
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • `_igra_noc`, `_igra_zagrij_jedan`, `_igra_odrzavanje` nemaju EXECUTE ni za koga (zove ih samo cron kao vlasnik).
--   • `admin_clear_handle`: SECURITY DEFINER, `is_admin()` (ista provjera kao ostali admin putevi), samo
--     `authenticated`; AI-token odbijen; vraća {ok, uklonjeno}.

create extension if not exists pg_cron;

-- ① zagrijavanje: SVAKI PREDMET U SVOJOJ TRANSAKCIJI (recenzija 22.12.). Kao jedna funkcija posao je bio jedna
--   transakcija: `_igra_dnevni` drži `pg_advisory_xact_lock` predmeta i necommitan red `game_daily` do kraja
--   CIJELOG posla, pa je prvi gost novog dana čekao sve predmete (i padao na 3 s `statement_timeout`-u anona).
--   Zato procedura s COMMIT-om po predmetu. Postgres traži da takva procedura NEMA `security definer` ni `set`
--   klauzulu (inače COMMIT nije dopušten) → sve je kvalificirano s `public.`/`pg_catalog.`, a EXECUTE nema nitko
--   osim vlasnika (cron radi kao vlasnik). Iznimka jednog predmeta ostaje u `_igra_zagrij_jedan` (COMMIT ne smije
--   stajati u bloku s EXCEPTION).
create or replace function public._igra_zagrij_jedan(p_subject text, p_dan date)
returns boolean language plpgsql volatile set search_path = public, pg_temp
as $$
begin
  perform public._igra_dnevni(p_subject, p_dan);
  return true;
exception when others then
  raise warning 'igra_odrzavanje: % → %', p_subject, sqlerrm;   -- jedan loš predmet ne ruši ostale
  return false;
end $$;
revoke execute on function public._igra_zagrij_jedan(text, date) from public, anon, authenticated;

-- ② čišćenje: kratko, jedna transakcija. Ostaje FUNKCIJA (vraća brojke, da se može pozvati ručno).
create or replace function public._igra_odrzavanje()
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_dan date := public._igra_dan();
  v_daily integer;
  v_odg integer;
  v_run integer;
begin
  delete from public.game_daily where dan < v_dan - 14;
  get diagnostics v_daily = row_count;
  delete from public.game_answers where user_id is null and kad <= now() - interval '1 day';
  get diagnostics v_odg = row_count;
  delete from public.game_runs where user_id is null and pocetak <= now() - interval '1 day';
  get diagnostics v_run = row_count;
  return jsonb_build_object('dan', v_dan, 'obrisano_daily', v_daily,
                            'obrisano_gost_odgovora', v_odg, 'obrisano_gost_runova', v_run);
end $$;
revoke execute on function public._igra_odrzavanje() from public, anon, authenticated;

create or replace procedure public._igra_noc()
language plpgsql
as $$
declare
  v_dan date := public._igra_dan();
  p text;
  v_ok integer := 0;
  v_svi integer := 0;
  v_r jsonb;
begin
  for p in select distinct sc.subject_id from public.subject_content sc order by 1 loop
    v_svi := v_svi + 1;
    if public._igra_zagrij_jedan(p, v_dan) then v_ok := v_ok + 1; end if;
    commit;   -- pusti bravu i objavi red predmeta ODMAH
  end loop;
  v_r := public._igra_odrzavanje();
  commit;
  -- trag ishoda: `cron.job_run_details.return_message` nosi samo "CALL", pa ide u log
  raise log 'igra_noc: dan % · zagrijano %/% · %', v_dan, v_ok, v_svi, v_r;
end $$;
revoke execute on procedure public._igra_noc() from public, anon, authenticated;

select cron.unschedule(jobname) from cron.job where jobname in ('igra-odrzavanje-22', 'igra-odrzavanje-23');
select cron.schedule('igra-odrzavanje-22', '1 22 * * *', 'call public._igra_noc()');
select cron.schedule('igra-odrzavanje-23', '1 23 * * *', 'call public._igra_noc()');

-- ── moderacija nadimka ───────────────────────────────────────────────────────────────────
create or replace function public.admin_clear_handle(p_handle text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_h text := lower(btrim(coalesce(p_handle, ''))); v_n integer;
begin
  perform public._igra_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if v_h !~ '^[a-z0-9_]{1,20}$' then raise exception 'neispravno' using errcode = '22023'; end if;
  update public.profile_identity set handle = null where handle = v_h;
  get diagnostics v_n = row_count;
  insert into public.reserved_handles (handle) values (v_h) on conflict do nothing;
  return jsonb_build_object('ok', true, 'uklonjeno', v_n);
end $$;
revoke execute on function public.admin_clear_handle(text) from public, anon;
grant execute on function public.admin_clear_handle(text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.admin_clear_handle(text) from mcp_klijent;
  end if;
end $$;
