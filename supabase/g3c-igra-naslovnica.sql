-- =====================================================
-- SOKRAT STUDY — IGRA faza 3, cigla 3/5: ŽIVA KARTICA IGRE NA NASLOVNICI (čitanje)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g3-igra-izazov.sql i
-- f2-temelj-mreze.sql (`profile_identity.handle`, `visibility`). Idempotentno, additivno.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `game_landing(p_subject)`  dnevni izazov za naslovnicu: koliko je ljudi danas igralo, koji se
--                            predmet pokazuje i njegovih top 3 dana (ime po pravilu ljestvice)
--
-- ── ODLUKE (plan/IGRA.md §3 „Naslovnica", Leon 15.12.) ─────────────────────────────────
--   • Kartica ostaje ista (`#landingIgra`), bez nove sekcije; bez podataka klijent pokazuje karticu faze 1.
--   • Predmet = „tvoj" (klijent ga šalje iz lokalne povijesti igre/učenja) AKO je danas igran;
--     inače najigraniji predmet dana. Server ništa ne pamti o tome tko je pitao.
--   • „Igrača danas" = različiti PRIJAVLJENI s izazovom danas, preko svih predmeta. Gost se ne broji:
--     njegov run se briše na kraju igre (g3). Gosti na ljestvici: Leon 22.12. „kasnije“.
--   • Top 3 = PRVA TRI s ljestvice „Danas" (`game_leaderboard`), s imenom PO ISTOM PRAVILU kao ljestvica:
--     `ime` = nadimak (`handle`) ako ga igrač ima, inače NULL → klijent piše „Igrač" (`igra.player`).
--     Leon 22.12. („imena odmah"): prva verzija (3/5) pokazivala je samo `visibility = 'public'`, pa je do F7
--     top 3 bio prazan, a naslovnica i ljestvica su za istog igrača govorile različito. Nadimak je javan
--     ime koje igrač sam bira (f2-temelj ①, popis rezerviranih imena); `visibility` i dalje vlada PROFILOM
--     (stranica `@handle`), ne imenom na ljestvici. Ništa drugo o igraču ne izlazi (bez `user_id`, bez profila).
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Read-only, `stable`, SECURITY DEFINER (tablice su zatvorene, g3), `search_path` zaključan.
--   • Dostupno i `anon`-u (naslovnicu vidi svatko); van izlaze samo agregati i javni nadimci —
--     nikad `user_id` ni ičiji podatak osim nadimka, km i mjesta (isto što pokazuje `game_leaderboard`).
--   • AI-token odbijen; `mcp_klijent` nema ništa. Predmet ≤ 100 znakova.
--   • Nema brane učestalosti: anon čita samo agregat dana kroz index-only scan (klijent kešira 5 min).
--     Ako promet naraste, sljedeći korak je agregat u tablici koju osvježava `game_answer`.

-- JEDAN pokrivajući indeks za sve današnje: `_igra_broji` treba izazov/user_id/gotovo/pocetak, poredak km i
-- predmet → naslovnicu (anon, svaki posjet) poslužuje index-only scan. Recenzija 21.12.: prva verzija je
-- skenirala današnje runove 3–4 puta kroz heap; sada je jedan prolaz (CTE `danas`).
drop index if exists public.game_runs_dan_izazov_idx;
create index if not exists game_runs_dan_pokrivni_idx on public.game_runs (dan)
  include (subject_id, user_id, km, gotovo, pocetak) where izazov;

create or replace function public.game_landing(p_subject text default null)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_dan date := public._igra_dan();
  v jsonb;
begin
  perform public._igra_ai_zabrana();
  if p_subject is not null and (length(p_subject) = 0 or length(p_subject) > 100) then
    raise exception 'igra_neispravno' using errcode = '22023';
  end if;

  with danas as materialized (
    select g.subject_id, g.user_id, g.km
      from public.game_runs g
     -- = `_igra_broji(g)` (g3), raspisano: funkcija nad cijelim redom traži heap i ruši index-only scan.
     -- Mijenja li se pravilo brojanja, mijenja se na OBA mjesta (provjera: tests/unit/igra-jezgra.test.js).
     where g.dan = v_dan and g.izazov and g.user_id is not null
       and (g.gotovo or g.pocetak < now() - interval '1 hour')
  ),
  -- traženi predmet ako je danas igran, inače najigraniji (izjednačenje abecedno, stabilno)
  odabran as (
    select subject_id from danas
     group by subject_id
     order by (subject_id = p_subject) is true desc, count(*) desc, subject_id
     limit 1
  ),
  poredak as (
    select d.user_id, d.km, rank() over (order by d.km desc) as mjesto
      from danas d join odabran o on o.subject_id = d.subject_id
  )
  select jsonb_build_object(
    'danas', v_dan,
    'igraca_danas', (select count(distinct user_id) from danas),
    'predmet', (select subject_id from odabran),
    'igraca_predmet', (select count(*) from poredak),
    'top', coalesce((select jsonb_agg(jsonb_build_object('mjesto', t.mjesto, 'ime', t.handle, 'km', t.km) order by t.mjesto, t.km desc)
                       from (select t3.mjesto, t3.km, pi.handle
                               from (select * from poredak order by mjesto, km desc limit 3) t3   -- prvo 3, pa tek onda ime
                               left join public.profile_identity pi on pi.user_id = t3.user_id) t), '[]'::jsonb)
  ) into v;
  return v;
end $$;

revoke execute on function public.game_landing(text) from public;
grant execute on function public.game_landing(text) to anon, authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.game_landing(text) from mcp_klijent;
  end if;
end $$;
