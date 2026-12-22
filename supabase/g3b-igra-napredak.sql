-- =====================================================
-- SOKRAT STUDY — IGRA faza 3, cigla 3/4: NAPREDAK PRIJAVLJENOG (čitanje)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g3-igra-izazov.sql.
-- Idempotentno, additivno: jedna funkcija + jedan indeks, nijedna tablica se ne mijenja.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `game_my_progress(p_subject)`  vlastiti napredak igre: rekord i broj igara po predmetu, niz
--                                uzastopnih dana, zadnje igre, pitanja koja su ti ostala promašena
--
-- ── ODLUKE (plan/IGRA.md §3) ────────────────────────────────────────────────────────────
--   • Ništa se NOVO ne upisuje: igre (`game_runs`) i odgovori (`game_answers` s `user_id`) se već
--     bilježe kroz `game_answer` / `game_record_answer`. Ova cigla ih samo ČITA i zbraja.
--   • Plan kaže „čitanje owner-RLS-om". Tablice igre su od g2/g3 RLS BEZ politika (samo RPC), pa se
--     za čitanje NE otvara SELECT: ovaj RPC JE owner-check (identitet isključivo iz `auth.uid()`,
--     nikakav `user_id` argument). Isti učinak, a tablice ostaju zatvorene (`game_runs` drži i
--     trenutno pitanje izazova u tijeku).
--   • Niz uzastopnih dana = dani (HR vrijeme, `_igra_dan`) s barem jednom igrom na serveru, bilo
--     kojeg predmeta. Niz je ŽIV ako je zadnji dan danas ili jučer (danas još možeš nastaviti).
--   • „Promašeno" = pitanje čiji je TVOJ ZADNJI odgovor bio kriv. Točan odgovor poslije ga skida.
--     Vraća se samo ključ (prvih 16 hex SHA-256 teksta, `_igra_kljuc`); tekst klijent nađe u
--     javnom gradivu istim hashom (`kljucTeksta` u js/igra.js) i vodi u kartice/kviz.
--   • Gostu ništa: funkcija nije dodijeljena `anon`-u (na serveru mu ionako ništa ne ostaje).
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • SECURITY DEFINER, `search_path` zaključan, `auth.uid()` jedini identitet → tuđe retke ne vidi.
--   • AI-token (MCP `client_id`) odbijen (`_igra_ai_zabrana`); `mcp_klijent` nema ništa.
--   • Ograničen izlaz: 20 igara, 100 promašenih, predmet ≤ 100 znakova.

-- poredak za `distinct on (subject_id, kljuc) … kad desc` po korisniku (odgovori prijavljenih se ne čiste)
create index if not exists game_answers_user_kljuc_idx
  on public.game_answers (user_id, subject_id, kljuc, kad desc) where user_id is not null;

create or replace function public.game_my_progress(p_subject text default null)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_danas date := public._igra_dan();
  v_out jsonb;
begin
  perform public._igra_ai_zabrana();
  if v_uid is null then raise exception 'igra_prijava: napredak ima samo prijavljeni' using errcode = '42501'; end if;
  if p_subject is not null and (length(p_subject) = 0 or length(p_subject) > 100) then
    raise exception 'igra_neispravno' using errcode = '22023';
  end if;

  with moje as (
    select * from public.game_runs
     where user_id = v_uid and (p_subject is null or subject_id = p_subject)
  ),
  predmeti as (
    select subject_id, max(km)::int as rekord, count(*)::int as igara,
           max((pocetak at time zone 'Europe/Zagreb')::date) as zadnja
      from moje group by subject_id
  ),
  dani as (
    -- niz se broji preko SVIH predmeta, i kad je zatraženo samo jedan. Dan = kad je STVARNO igrano (HR), ne
    -- `dan` popisa pitanja: dvoboj (g4b) igra na popisu izazivačevog dana, pa bi stari `dan` popunio rupu u nizu
    -- (recenzija 4/3, 22.12.). Za obične runove je isto (`dan` = `_igra_dan()` pri startu).
    select distinct (pocetak at time zone 'Europe/Zagreb')::date as dan from public.game_runs where user_id = v_uid
  ),
  otoci as (
    select dan, dan - (row_number() over (order by dan))::int as grupa from dani
  ),
  nizovi as (
    select min(dan) as od, max(dan) as do_dana, count(*)::int as duljina from otoci group by grupa
  ),
  zadnji_odgovor as (
    -- JEDAN prolaz: prozor broji krive prije nego DISTINCT ON ostavi zadnji red (bez koreliranog
    -- podupita po retku — recenzija 21.12.); indeks `game_answers_user_kljuc_idx` daje poredak.
    select distinct on (subject_id, kljuc) subject_id, kljuc, tocno, kad,
           (count(*) filter (where not tocno) over (partition by subject_id, kljuc))::int as puta
      from public.game_answers
     where user_id = v_uid and (p_subject is null or subject_id = p_subject)
     order by subject_id, kljuc, kad desc
  ),
  promaseno as (
    select z.subject_id, z.kljuc, z.kad, z.puta
      from zadnji_odgovor z
     where not z.tocno
     order by z.kad desc
     limit 100
  )
  select jsonb_build_object(
    'danas', v_danas,
    'predmeti', coalesce((select jsonb_agg(jsonb_build_object('predmet', subject_id, 'rekord', rekord, 'igara', igara, 'zadnja', zadnja)
                                           order by zadnja desc, subject_id) from predmeti), '[]'::jsonb),
    'niz', jsonb_build_object(
      'trenutni', coalesce((select duljina from nizovi where do_dana >= v_danas - 1 order by do_dana desc limit 1), 0),
      'najdulji', coalesce((select max(duljina) from nizovi), 0),
      'danas_igrao', exists (select 1 from dani where dan = v_danas)),
    'igre', coalesce((select jsonb_agg(jsonb_build_object('predmet', subject_id, 'dan', dan, 'km', km, 'pitanja', broj,
                                                          'tocnih', tocnih, 'izazov', izazov, 'gotovo', gotovo, 'pocetak', pocetak)
                                       order by pocetak desc)
                        from (select * from moje order by pocetak desc limit 20) g), '[]'::jsonb),
    'promaseno', coalesce((select jsonb_agg(jsonb_build_object('predmet', subject_id, 'kljuc', kljuc, 'puta', puta, 'kad', kad)
                                            order by kad desc) from promaseno), '[]'::jsonb)
  ) into v_out;
  return v_out;
end $$;

revoke execute on function public.game_my_progress(text) from public, anon;
grant execute on function public.game_my_progress(text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.game_my_progress(text) from mcp_klijent;
  end if;
end $$;
