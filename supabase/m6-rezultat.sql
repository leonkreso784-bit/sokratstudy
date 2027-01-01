-- =====================================================
-- MREŽA M6 — REZULTAT IGRE KAO OBJAVA U ZAJEDNICI PREDMETA
-- Plan: docs/plan/MREZA.md §5 · gradi na `m4-rasprava.sql` i `g3-igra-izazov.sql` (oboje PRIJE ove datoteke)
-- Idempotentno: smije se pustiti više puta.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   • Rezultat je RASPRAVA vrste `rezultat`: komentari, prijave, uklanjanje, blokada, praćenje, obavijesti i
--     povlačenje rade istim kodom kao za pitanje. Nema druge tablice ni drugog popisa.
--   • BROJKE PIŠE BAZA. Klijent šalje samo id igre i (neobavezan) komentar; km, točne, broj pitanja, dan i
--     predmet čitaju se iz `game_runs`. Rezultat se zato ne može izmisliti.
--   • Samo DNEVNI IZAZOV, i to vlastiti, završen, najviše dan star. Vježba i odgovor na dvoboj ne idu: vježba
--     se smije ponavljati, a dvoboj krije km dok oba ne završe. (Izazov iz kojeg je dvoboj nastao smije: njegovi
--     km su ionako javni na ljestvici.)
--   • JEDNA IGRA = JEDNA ŽIVA OBJAVA. Ponovni klik vraća postojeću; povučena se smije objaviti opet, uklonjena ne.
--   • Povučena s OTVORENOM prijavom čeka odluku administratora: inače bi autor prijavljeni tekst povukao i odmah objavio
--     istu igru opet, bez prijave na njoj. Odluka „ostavi" oslobađa igru, „ukloni" je zatvara trajno.
--   • NASLOV je bez jezika (`1240 km · 12/15`); riječi oko njega crta klijent na jeziku gledatelja.
--   • Troši istu dnevnu granicu kao rasprave (10, nov račun 3).
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • AI-token ne smije (`_mreza_ai_zabrana`), kao ni ostatak mreže. Tuđa i nepostojeća igra daju ISTU grešku.
-- =====================================================

alter table public.community_threads add column if not exists run_id uuid
  references public.game_runs(id) on delete set null;
-- Samo `ziva`: uz širi uvjet uklanjanje povučene objave pada na indeksu ako ista igra već ima novu.
drop index if exists public.community_threads_run_uidx;
create unique index community_threads_run_uidx on public.community_threads (run_id)
  where run_id is not null and stanje = 'ziva';

create or replace function public.rezultat_objavi(p_run uuid, p_tekst text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_nov boolean; v_tekst text; g public.game_runs; t public.community_threads; v_id uuid;
begin
  perform public._mreza_ai_zabrana();
  v_nov := public._mreza_pisac(v_uid);
  select * into g from public.game_runs where id = p_run and user_id = v_uid;
  if not found then raise exception 'rezultat_nema' using errcode = 'P0002'; end if;
  if not g.izazov then raise exception 'rezultat_neispravno: objavljuje se samo dnevni izazov' using errcode = '22023'; end if;
  if not g.gotovo or g.broj = 0 then raise exception 'rezultat_neispravno: igra nije odigrana' using errcode = '22023'; end if;

  -- brava prije traženja postojeće: dva istodobna klika ne smiju stvoriti dvije objave ni pasti na indeksu
  perform pg_advisory_xact_lock(hashtextextended('mreza_rasprava:' || v_uid::text, 0));
  select * into t from public.community_threads where run_id = p_run and stanje <> 'povucena' order by (stanje = 'uklonjena') desc limit 1;
  if found then
    if t.stanje = 'uklonjena' then raise exception 'rezultat_uklonjen' using errcode = '42501'; end if;
    return jsonb_build_object('ok', true, 'id', t.id, 'predmet', t.subject_id, 'nova', false);
  end if;

  if exists (select 1 from public.community_threads x join public.community_text_reports r on r.vrsta = 'rasprava' and r.target_id = x.id
              where x.run_id = p_run and r.stanje = 'otvorena') then
    raise exception 'rezultat_prijavljen: prijava ranije objave još čeka odluku' using errcode = '42501';
  end if;

  if g.dan < public._igra_dan() - 1 then raise exception 'rezultat_star: igra je prestara' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = g.subject_id) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  v_tekst := public._mreza_tekst(p_tekst, 0, 500, 'rasprava_tekst');
  perform public._mreza_rasprava_granica(v_uid, v_nov);

  insert into public.community_threads (subject_id, author_id, vrsta, naslov, tekst, rezultat, run_id)
  values (g.subject_id, v_uid, 'rezultat', g.km || ' km · ' || g.tocnih || '/' || g.broj, v_tekst,
          jsonb_build_object('km', g.km, 'tocnih', g.tocnih, 'pitanja', g.broj, 'dan', g.dan), g.id)
  returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id, 'predmet', g.subject_id, 'nova', true);
end $$;

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.rezultat_objavi(uuid, text) from public, anon;
grant  execute on function public.rezultat_objavi(uuid, text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.rezultat_objavi(uuid, text) from mcp_klijent;
  end if;
end $$;
