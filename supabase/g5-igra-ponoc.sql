-- =====================================================
-- SOKRAT STUDY — IGRA faza 5, cigla 5/1: ODGOVOR PREKO PONOĆI
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g3 (i g4h).
-- Idempotentno: samo `create or replace` jedne funkcije; potpis, vlasnik i EXECUTE granovi ostaju (g3).
--
-- Kvar (odgođen u 4/H): pitanje izazova izdano prije ponoći (HR) i odgovoreno poslije nje — `game_answer` je
-- bacao 22023 „izazov je zatvoren", pa je igrač usred igre dobio ekran greške umjesto kraja. km nisu bili
-- izgubljeni (ljestvica broji i napušten run), ali igra nije završila.
-- Sad: run se zatvori i vrati {gotovo, razlog:'zatvoren_dan', izazov, km, zivoti, broj, tocnih, mjesto} —
-- isti `razlog` koji već vraća `game_next_question`. Zadnji odgovor se NE broji (ni km ni život).
-- Tijelo je g3 `game_answer` od riječi do riječi osim tog jednog bloka. Brana: `npm run test:igra-ponoc`.

create or replace function public.game_answer(p_run uuid, p_odgovor text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  r public.game_runs;
  v_p jsonb;
  v_ms integer;
  v_tocno boolean;
  v_raz integer;
  v_km integer;
  v_tocan text;
  v_out jsonb;
begin
  perform public._igra_ai_zabrana();
  if length(coalesce(p_odgovor, '')) > 4000 then raise exception 'igra_neispravno' using errcode = '22023'; end if;
  select * into r from public.game_runs where id = p_run for update;
  if not found or r.user_id is distinct from v_uid then raise exception 'igra_nema_runa' using errcode = 'P0002'; end if;
  if r.gotovo or r.pitanje_kljuc is null then raise exception 'igra_nema_pitanja' using errcode = '22023'; end if;
  -- 5/1: izazov preko PONOĆI se ZATVARA, ne ruši (kao `game_next_question`). Odgovor poslije ponoći se ne
  -- broji — vrijedi stanje do ponoći, koje ljestvica tog dana već broji. Gostov run nestaje kao na kraju igre.
  if r.izazov and r.dan < public._igra_dan() then
    update public.game_runs set gotovo = true, kraj = coalesce(kraj, now()), pitanje_kljuc = null, pitanje_izdano = null
     where id = r.id returning * into r;
    v_out := jsonb_build_object('gotovo', true, 'razlog', 'zatvoren_dan', 'izazov', true,
                                'km', r.km, 'zivoti', r.zivoti, 'broj', r.broj, 'tocnih', r.tocnih,
                                'mjesto', public._igra_mjesto(r.subject_id, r.dan, r.km, r.id));
    if r.user_id is null then delete from public.game_runs where id = r.id; end if;
    return v_out;
  end if;

  select e into v_p from jsonb_array_elements(public._igra_dnevni(r.subject_id, r.dan)) e where e ->> 'k' = r.pitanje_kljuc limit 1;
  v_tocan := (v_p -> 'o') ->> ((v_p ->> 'c')::int);
  -- vrijeme mjeri SERVER; 1,5 s tolerancije za mrežu, pa rez na rok (brzina se računa iz izmjerenog)
  v_ms := (extract(epoch from now() - r.pitanje_izdano) * 1000)::int;
  v_tocno := p_odgovor is not null and p_odgovor = v_tocan and v_ms <= 20000 + 1500;
  v_ms := least(v_ms, 20000);
  v_raz := (v_p ->> 'r')::int;
  v_km := public._igra_km(v_raz, v_tocno, v_ms);

  update public.game_runs
     set km = km + v_km, zivoti = zivoti - case when v_tocno then 0 else 1 end, broj = broj + 1,
         tocnih = tocnih + case when v_tocno then 1 else 0 end,
         pitanje_kljuc = null, pitanje_izdano = null,
         gotovo = (zivoti - case when v_tocno then 0 else 1 end) <= 0,
         kraj = case when (zivoti - case when v_tocno then 0 else 1 end) <= 0 then now() end
   where id = r.id returning * into r;

  perform public._igra_mjeri(r.subject_id, v_p ->> 'k', v_tocno, v_ms, v_uid);

  v_out := jsonb_build_object('tocno', v_tocno, 'tocan', v_tocan, 'ms', v_ms, 'razina', v_raz, 'km_dobio', v_km,
                              'km', r.km, 'zivoti', r.zivoti, 'broj', r.broj, 'tocnih', r.tocnih, 'gotovo', r.gotovo);
  if r.gotovo then
    v_out := v_out || jsonb_build_object('mjesto', public._igra_mjesto(r.subject_id, r.dan, r.km, r.id), 'izazov', r.izazov);
    if r.user_id is null then delete from public.game_runs where id = r.id; end if;   -- gostu ne ostaje ništa
  end if;
  return v_out;
end $$;
