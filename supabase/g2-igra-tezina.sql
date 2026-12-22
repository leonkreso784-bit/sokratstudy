-- =====================================================
-- SOKRAT STUDY — IGRA faza 2 „PRAVA TEŽINA" (plan/IGRA.md §2 faza 2, ADR-048)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK): idempotentno, additivno.
-- NE dira nijednu postojeću tablicu ni RPC; `subject_content` samo ČITA.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `game_answers`        sirovi odgovori (pitanje, točno, ms, user_id ili NULL)
-- `game_question_stats` agregat po pitanju (pokušaji, točni) — iz njega igra računa težinu
-- `game_record_answer`  JEDINI put upisa; BAZA odlučuje je li odgovor točan (iz gradiva u bazi)
-- `game_tezina`         čitanje agregata, samo pitanja s ≥ 30 pokušaja
--
-- ── SIGURNOSNI MODEL (Leon 15.12.) ──────────────────────────────────────────────────────
--   • IZNIMKA od plan §0 („anon ne piše ništa"), svjesna i jedina: gost (anon) SMIJE zvati
--     `game_record_answer`, jer se natječe i bez računa, a njegovi odgovori anonimno mjere težinu.
--     Zato upis ne vjeruje klijentu ni u čemu što mijenja brojke:
--       – klijent šalje TEKST pitanja i TEKST odabranog odgovora; točnost određuje baza iz
--         `subject_content` (pitanje kojeg nema u gradivu → odbijeno, ništa se ne upisuje);
--       – ms se reže na 0–20 000 (rok igre);
--       – učestalost: gost najviše 120 odgovora na sat PO PITANJU (svi gosti zajedno — bez IP-a,
--         bez sesije, ničeg što ga identificira), prijavljeni najviše 30 u minuti. Preko toga se
--         odgovor vrati, ali se NE broji (igra ne smije pasti zbog brane).
--   • Gostov sirovi redak živi 24 h (samo za branu učestalosti), agregat ostaje. Gost u bazi nema
--     ništa svoje: ni identitet, ni IP, ni sesiju.
--   • Prijavljenom se redak veže na `user_id` (faza 3: „cijeli napredak"); brisanje računa ga briše
--     (`on delete cascade`), agregat ostaje jer je bezimen.
--   • Tablice: RLS uključen, NIJEDNA politika → nitko ih ne čita ni piše izravno. Sve kroz RPC.
--   • AI-token (MCP, `client_id` u JWT-u) je odbijen: igra nije dio MCP-a (ADR-031/038).
--
-- ── KLJUČ PITANJA ───────────────────────────────────────────────────────────────────────
-- 27 % kviz stavki nema `id` (15.12.), pa je ključ = prvih 16 hex SHA-256 TEKSTA pitanja (UTF-8).
-- Klijent isti ključ računa kroz `crypto.subtle` (js/igra.js) — isti tekst, isti ključ, i u
-- predmetima koji se tek migriraju. Izmjena teksta pitanja = novo pitanje (nova mjera), svjesno.

create table if not exists public.game_answers (
  id          bigint generated always as identity primary key,
  subject_id  text        not null,
  kljuc       text        not null,
  tocno       boolean     not null,
  ms          integer     not null check (ms between 0 and 20000),
  user_id     uuid        references auth.users (id) on delete cascade,
  kad         timestamptz not null default now()
);
create index if not exists game_answers_gost_idx on public.game_answers (subject_id, kljuc, kad) where user_id is null;
create index if not exists game_answers_user_idx on public.game_answers (user_id, kad) where user_id is not null;
create index if not exists game_answers_kad_gost_idx on public.game_answers (kad) where user_id is null;

create table if not exists public.game_question_stats (
  subject_id  text    not null,
  kljuc       text    not null,
  pokusaja    integer not null default 0,
  tocnih      integer not null default 0,
  primary key (subject_id, kljuc)
);

alter table public.game_answers enable row level security;
alter table public.game_question_stats enable row level security;
revoke all on public.game_answers from public, anon, authenticated;
revoke all on public.game_question_stats from public, anon, authenticated;

create or replace function public._igra_kljuc(p_pitanje text)
returns text
language sql
immutable
set search_path = public, pg_temp
as $$ select left(encode(sha256(convert_to(p_pitanje, 'UTF8')), 'hex'), 16) $$;
revoke execute on function public._igra_kljuc(text) from public, anon, authenticated;

create or replace function public.game_record_answer(p_subject text, p_pitanje text, p_odgovor text, p_ms integer)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public, pg_temp
as $$
declare
  v_uid   uuid := auth.uid();
  v_q     jsonb;
  v_kljuc text;
  v_tocno boolean;
  v_ms    integer;
  v_n     integer;
  v_glas  boolean := true;   -- gost: brana po pitanju/satu je gore; prijavljeni: jedan glas po pitanju u danu
begin
  if coalesce(auth.jwt() ->> 'client_id', '') <> '' then
    raise exception 'igra_zabranjeno: igra nije dostupna AI-tokenu' using errcode = '42501';
  end if;
  if p_subject is null or p_pitanje is null or length(p_subject) > 100 or length(p_pitanje) > 4000
     or length(coalesce(p_odgovor, '')) > 4000 then
    raise exception 'igra_neispravno' using errcode = '22023';
  end if;

  -- 4/H (holistička recenzija 22.12.): brana PRIJE skena gradiva — izmišljeno pitanje inače natjera bazu da
  -- razvije cijeli predmet, a brana dolje nikad ne dođe na red. Gost: 600 odgovora/min po predmetu; prijavljeni
  -- 30/min (ista brojka kao dolje). Preko brane: ne skenira se ništa, odgovor se ne bilježi.
  -- `tocno` je ovdje NAMJERNO null: brana je prije skena, pa točnost još nije poznata (klijent je ne čita).
  if v_uid is null then
    select count(*) into v_n from public.game_answers
     where user_id is null and subject_id = p_subject and kad > now() - interval '1 minute';
    if v_n >= 600 then return jsonb_build_object('tocno', null, 'zabiljezeno', false); end if;
  else
    select count(*) into v_n from public.game_answers where user_id = v_uid and kad > now() - interval '1 minute';
    if v_n >= 30 then return jsonb_build_object('tocno', null, 'zabiljezeno', false); end if;
  end if;

  -- pitanje mora postojati u gradivu predmeta (svaki red predmeta, svaka kategorija s `quiz`)
  select q into v_q
    from public.subject_content sc,
         lateral jsonb_each(case when jsonb_typeof(sc.payload) = 'object' then sc.payload else '{}'::jsonb end) k(kat, c),
         lateral jsonb_array_elements(case when jsonb_typeof(c -> 'quiz') = 'array' then c -> 'quiz' else '[]'::jsonb end) q
   where sc.subject_id = p_subject and q ->> 'question' = p_pitanje
   limit 1;
  if v_q is null then
    raise exception 'igra_nema_pitanja' using errcode = 'P0002';
  end if;

  -- p_odgovor NULL = isteklo vrijeme → netočno
  v_tocno := p_odgovor is not null
             and jsonb_typeof(v_q -> 'correct') = 'number'
             and (v_q -> 'options') ->> ((v_q ->> 'correct')::int) = p_odgovor;
  v_ms := greatest(0, least(coalesce(p_ms, 20000), 20000));
  v_kljuc := public._igra_kljuc(p_pitanje);

  if v_uid is null then
    delete from public.game_answers where user_id is null and kad <= now() - interval '1 day';
    select count(*) into v_n from public.game_answers
     where user_id is null and subject_id = p_subject and kljuc = v_kljuc and kad > now() - interval '1 hour';
    if v_n >= 120 then
      return jsonb_build_object('tocno', v_tocno, 'zabiljezeno', false);
    end if;
  else
    select count(*) into v_n from public.game_answers
     where user_id = v_uid and kad > now() - interval '1 minute';
    if v_n >= 30 then
      return jsonb_build_object('tocno', v_tocno, 'zabiljezeno', false);
    end if;
    -- 4/H (recenzija 22.12.): isto pravilo kao `_igra_mjeri` (g3) — u težinu ide samo PRVI odgovor
    -- prijavljenog na to pitanje u danu. Bez ovoga jedan račun skriptom (30/min) sam postavlja razinu pitanja.
    v_glas := not exists (select 1 from public.game_answers
                           where user_id = v_uid and subject_id = p_subject and kljuc = v_kljuc
                             and kad > now() - interval '1 day');
  end if;

  insert into public.game_answers (subject_id, kljuc, tocno, ms, user_id)
  values (p_subject, v_kljuc, v_tocno, v_ms, v_uid);
  if v_glas then
    insert into public.game_question_stats as s (subject_id, kljuc, pokusaja, tocnih)
    values (p_subject, v_kljuc, 1, case when v_tocno then 1 else 0 end)
    on conflict (subject_id, kljuc) do update
      set pokusaja = s.pokusaja + 1, tocnih = s.tocnih + excluded.tocnih;
  end if;

  return jsonb_build_object('tocno', v_tocno, 'zabiljezeno', true);
end $$;
revoke execute on function public.game_record_answer(text, text, text, integer) from public;
grant execute on function public.game_record_answer(text, text, text, integer) to anon, authenticated;

-- Težina: samo pitanja s ≥ 30 pokušaja (plan: ispod toga prvi igrači bi određivali težinu svima).
create or replace function public.game_tezina(p_subject text)
returns table (kljuc text, pokusaja integer, tocnih integer)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select s.kljuc, s.pokusaja, s.tocnih
    from public.game_question_stats s
   where s.subject_id = p_subject and s.pokusaja >= 30
$$;
revoke execute on function public.game_tezina(text) from public;
grant execute on function public.game_tezina(text) to anon, authenticated;

-- `mcp_klijent` (AI-token, f6-mcp-brava.sql) ne smije ništa od ovoga — ako uloga postoji.
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.game_answers, public.game_question_stats from mcp_klijent;
    revoke execute on function public.game_record_answer(text, text, text, integer) from mcp_klijent;
    revoke execute on function public.game_tezina(text) from mcp_klijent;
  end if;
end $$;
