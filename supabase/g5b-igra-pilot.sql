-- =====================================================
-- SOKRAT STUDY — IGRA faza 5, cigla 5/2: IZVJEŠTAJ PILOTA (read-only)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g3, g4, g4b i g4s.
-- Idempotentno: `create or replace` jedne funkcije + granovi. NE PIŠE NIŠTA.
--
-- ── ŠTO MJERI (IGRA.md §5 i §4) ─────────────────────────────────────────────────────────
-- Samo PRIJAVLJENI: gostov run nestane s kraja igre (g3), pa za goste baza ne zna ni broj igrača — gosti i
-- prelazak iz igre u kartice/kviz mjere se u GA4 (`igra_kraj`, `igra_u_gradivo`).
--   • igra = run prijavljenog s barem jednim odgovorom (`broj > 0`), dan = HR datum `pocetak`-a
--     (izazov, vježba i dvoboj zajedno; izazova i dvoboja ima i zasebno)
--   • igraca · igara · po tjednu (pon–ned): igara po igraču
--   • POVRATAK: osnovica = igrači kojima je PRVI dan ikad u [od, Z − 1], gdje je Z = zadnji ZAVRŠENI dan
--     razdoblja (manji od `do` i jučer, HR) — „sutra" im je cijelo prošlo. Bez te granice izvještaj pokrenut
--     usred pilota broji i one kojima „sutra" još traje, pa povratak ispadne lažno nizak (recenzija 23.12.).
--     vratio se sutra = igrao i dan poslije prvog · vratio se ikad = igrao bilo koji kasniji dan do Z.
--     `povratak.osnovica_do` = Z − 1 (zadnji prvi dan koji ulazi u osnovicu).
--     Prag iz §4 (≥ 30 % sutra) se ispisuje uz brojku, odluku donosi Leon.
--   • po danu (svaki dan razdoblja, i prazan) · po predmetu · lige i dvoboji nastali u razdoblju.
--     ⚠️ Lige su one koje JOŠ POSTOJE, a članstva ona koja još traju: izlazak briše red, a vlasništvo lige
--     prelazi na sljedećeg člana (g4) — povijesti nema. Dvoboj je isključen ako je isključen ITKO od dvoje.
-- ISKLJUČENI: početni igrači (`game_seed_users`, ADR-051) i administratori (`profiles.role = 'admin'`).
-- `dotaknuto` imenuje koliko je runova pročitano i koliko je isključeno po razlogu (CLAUDE.md: mjerač mora
-- reći koliko je toga dotaknuo).
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • EXECUTE samo `service_role` (lokalna skripta `npm run igra:pilot` s ključem iz `.env`, ili MCP).
--     `anon`, `authenticated` i AI-token (`mcp_klijent`) nemaju ništa. Vraća samo zbrojeve: nijedan user_id,
--     nadimak ni e-mail ne izlazi.
--   • SECURITY INVOKER: service_role ionako čita tablice igre; funkcija ne dobiva ništa više od pozivatelja.

create or replace function public.game_pilot_izvjestaj(p_od date, p_do date)
returns jsonb language plpgsql stable set search_path = public, pg_temp
as $$
declare
  v_out jsonb;
  v_zadnji date := least(p_do, (now() at time zone 'Europe/Zagreb')::date - 1);   -- zadnji završeni dan
begin
  if p_od is null or p_do is null or p_do < p_od or p_do - p_od > 120 then
    raise exception 'pilot_razdoblje: od <= do, najviše 120 dana' using errcode = '22023';
  end if;

  with
  svi as (
    select g.id, g.user_id, g.subject_id, g.izazov, (g.dvoboj_id is not null) as dvoboj,
           (g.pocetak at time zone 'Europe/Zagreb')::date as dan
      from public.game_runs g
     where g.user_id is not null and g.broj > 0
  ),
  iskljuceni as (
    select s.user_id, 'pocetni'::text as zasto from public.game_seed_users s
    union
    select p.user_id, 'admin' from public.profiles p
     where p.role = 'admin' and not exists (select 1 from public.game_seed_users s where s.user_id = p.user_id)
  ),
  broji as (select s.* from svi s where not exists (select 1 from iskljuceni i where i.user_id = s.user_id)),
  ur as (select * from broji where dan between p_od and p_do),
  prvi as (select user_id, min(dan) as prvi_dan from broji group by user_id),
  dani as (select distinct user_id, dan from broji where dan <= v_zadnji),
  novi as (select user_id, prvi_dan from prvi where prvi_dan between p_od and v_zadnji - 1),
  povratak as (
    select count(*) as osnovica,
           count(*) filter (where exists (select 1 from dani d where d.user_id = n.user_id and d.dan = n.prvi_dan + 1)) as sutra,
           count(*) filter (where exists (select 1 from dani d where d.user_id = n.user_id and d.dan > n.prvi_dan)) as ikad
      from novi n
  ),
  tjedni as (
    select date_trunc('week', dan)::date as tjedan, count(distinct user_id) as igraca, count(*) as igara
      from ur group by 1
  ),
  po_danu as (
    select k.dan::date as dan,
           count(distinct u.user_id) as igraca,
           count(u.id) as igara,
           count(distinct u.user_id) filter (where p.prvi_dan = k.dan::date) as novih
      from generate_series(p_od, p_do, interval '1 day') k(dan)
      left join ur u on u.dan = k.dan::date
      left join prvi p on p.user_id = u.user_id
     group by 1
  ),
  po_predmetu as (
    select subject_id as predmet, count(distinct user_id) as igraca, count(*) as igara from ur group by 1
  ),
  lige as (
    select count(*) as osnovano from public.game_leagues l
     where (l.nastala at time zone 'Europe/Zagreb')::date between p_od and p_do
       and not exists (select 1 from iskljuceni i where i.user_id = l.owner_id)
  ),
  ulazi as (
    select count(*) as ulazaka from public.game_league_members m
     where (m.ulaz at time zone 'Europe/Zagreb')::date between p_od and p_do
       and not exists (select 1 from iskljuceni i where i.user_id = m.user_id)
  ),
  dvoboji as (
    select count(*) as stvoreno,
           count(*) filter (where d.protivnik is not null) as prihvaceno,
           count(*) filter (where ra.gotovo and rb.gotovo) as zavrseno
      from public.game_duels d
      left join public.game_runs ra on ra.id = d.run_a
      left join public.game_runs rb on rb.id = d.run_b
     where (d.nastao at time zone 'Europe/Zagreb')::date between p_od and p_do
       and not exists (select 1 from iskljuceni i where i.user_id = d.izazivac or i.user_id = d.protivnik)
  )
  select jsonb_build_object(
    'razdoblje', jsonb_build_object('od', p_od, 'do', p_do, 'dana', p_do - p_od + 1),
    'dotaknuto', jsonb_build_object(
      'runova_prijavljenih', (select count(*) from svi where dan between p_od and p_do),
      'iskljuceno_pocetni', (select count(*) from svi s join iskljuceni i using (user_id) where i.zasto = 'pocetni' and s.dan between p_od and p_do),
      'iskljuceno_admin', (select count(*) from svi s join iskljuceni i using (user_id) where i.zasto = 'admin' and s.dan between p_od and p_do),
      'brojano', (select count(*) from ur)),
    'igraca', (select count(distinct user_id) from ur),
    'igara', (select count(*) from ur),
    'izazova', (select count(*) from ur where izazov),
    'dvoboj_igara', (select count(*) from ur where dvoboj),
    'povratak', (select jsonb_build_object(
        'osnovica', osnovica, 'osnovica_do', v_zadnji - 1, 'sutra', sutra, 'ikad', ikad,
        'udio_sutra', case when osnovica > 0 then round(sutra::numeric / osnovica, 3) end,
        'udio_ikad', case when osnovica > 0 then round(ikad::numeric / osnovica, 3) end,
        'prag_sutra', 0.30) from povratak),
    'po_tjednu', coalesce((select jsonb_agg(jsonb_build_object('tjedan', tjedan, 'igraca', igraca, 'igara', igara,
        'po_igracu', round(igara::numeric / nullif(igraca, 0), 2)) order by tjedan) from tjedni), '[]'::jsonb),
    'po_danu', (select jsonb_agg(jsonb_build_object('dan', dan, 'igraca', igraca, 'igara', igara, 'novih', novih) order by dan) from po_danu),
    'po_predmetu', coalesce((select jsonb_agg(jsonb_build_object('predmet', predmet, 'igraca', igraca, 'igara', igara)
        order by igara desc, predmet) from po_predmetu), '[]'::jsonb),
    'lige', jsonb_build_object('osnovano', (select osnovano from lige), 'ulazaka', (select ulazaka from ulazi)),
    'dvoboji', (select jsonb_build_object('stvoreno', stvoreno, 'prihvaceno', prihvaceno, 'zavrseno', zavrseno) from dvoboji)
  ) into v_out;
  return v_out;
end $$;

revoke execute on function public.game_pilot_izvjestaj(date, date) from public, anon, authenticated;
grant execute on function public.game_pilot_izvjestaj(date, date) to service_role;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.game_pilot_izvjestaj(date, date) from mcp_klijent;
  end if;
end $$;
