-- =====================================================
-- SOKRAT STUDY — IGRA faza 3 „PRIJAVA I RANG": dnevni izazov koji vodi SERVER + ljestvica
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g2-igra-tezina.sql i
-- f2-temelj-mreze.sql (`profile_identity.handle`). Idempotentno, additivno.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `game_daily`        popis pitanja dnevnog izazova (predmet × dan), složen JEDNOM, isti za sve
-- `game_runs`         jedna igra izazova; server drži km, živote, trenutno pitanje i vrijeme izdavanja
-- `game_start_run`    otvori igru (prijavljenom: prva igra dana = izazov; nastavlja nedovršenu)
-- `game_next_question` izda pitanje BEZ točnog odgovora (ponuđeni odgovori izmiješani na serveru)
-- `game_answer`       server provjeri odgovor, izmjeri vrijeme SVOJIM satom, broji km i živote
-- `game_leaderboard`  ljestvica predmeta: dan · tjedan · sve (+ tvoje mjesto)
-- `game_rank_preview` gostovo „bio bi N." — read-only, ništa se ne pamti
--
-- ── ODLUKE (Leon 15.12., plan/IGRA.md §2 faza 3) ───────────────────────────────────────
--   • Natječu se i gost i prijavljeni; GOST ne ulazi na ljestvicu i na serveru mu ne ostaje ništa:
--     njegov run se BRIŠE na kraju igre (i najkasnije za 24 h ako ga napusti).
--   • Na ljestvici je samo PRVA igra dana prijavljenog (`izazov`); ostale su vježba.
--   • Ime na ljestvici = `handle` ako ga korisnik ima; bez njega je red „Igrač" (bez imena).
--     Ulazak u izazov s nadimkom JE pristanak da se nadimak i km vide (Leon 15.12.).
--   • Napuštena igra izazova broji se kakva jest (inače bi se loša igra „pobjegla").
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Tablice: RLS bez politika + revoke → samo kroz RPC (ADR-024). `game_daily` drži TOČNE
--     odgovore i nikad se ne čita izvana.
--   • Klijent ne šalje ni km, ni vrijeme, ni točnost: samo TEKST odabranog odgovora. Vrijeme je
--     `now() − pitanje_izdano` (+1,5 s mrežne tolerancije); isto pitanje se ne može „preskočiti"
--     novim pozivom — `game_next_question` vraća ISTO neodgovoreno pitanje, sat teče dalje.
--   • Run prijavljenog smije voditi samo on (`user_id = auth.uid()`); gostov run je sposobnost
--     (nasumični uuid), bez ikakvog identiteta.
--   • AI-token (MCP `client_id`) je odbijen; `mcp_klijent` nema ništa.
--   ⚠️ Gradivo je javno (`data/*.js`), pa se pitanje da potražiti u 20 s — plan to ne skriva.
--
-- ── PRAVILA = JEDAN IZVOR ───────────────────────────────────────────────────────────────
-- `_igra_pravila()` drži osnovicu, brzinu, rok, živote i dionice. Unit test
-- (`tests/unit/igra-jezgra.test.js`) čita TAJ literal iz ove datoteke i uspoređuje ga s
-- `js/igra-jezgra.js` i `assets/igra/karta.json` — pomak na jednoj strani pada odmah.

-- PRAVILA-POCETAK
create or replace function public._igra_pravila()
returns jsonb
language sql
immutable
set search_path = public, pg_temp
as $$ select '{"zivota":3,"rok_ms":20000,"osnovica":{"1":12,"2":22,"3":35,"4":50},"brzina":[[5000,1.3],[12000,1.15]],"dionice":[[64.2,1],[214,2],[363.7,3]],"zadnja_razina":4}'::jsonb $$;
-- PRAVILA-KRAJ
revoke execute on function public._igra_pravila() from public, anon, authenticated;

-- ── pomoćne: dan, razina dionice, km, je li pitanje račun ────────────────────────────────
create or replace function public._igra_dan()
returns date language sql stable set search_path = public, pg_temp
as $$ select (now() at time zone 'Europe/Zagreb')::date $$;
revoke execute on function public._igra_dan() from public, anon, authenticated;

create or replace function public._igra_razina_na(p_km numeric)
returns integer language sql immutable set search_path = public, pg_temp
as $$
  select coalesce(
    (select (d ->> 1)::int from jsonb_array_elements(public._igra_pravila() -> 'dionice') with ordinality x(d, i)
      where p_km < (d ->> 0)::numeric order by i limit 1),
    (public._igra_pravila() ->> 'zadnja_razina')::int)
$$;
revoke execute on function public._igra_razina_na(numeric) from public, anon, authenticated;

create or replace function public._igra_km(p_razina integer, p_tocno boolean, p_ms integer)
returns integer language sql immutable set search_path = public, pg_temp
as $$
  select case when not p_tocno or p_ms > (public._igra_pravila() ->> 'rok_ms')::int then 0
    else round(((public._igra_pravila() -> 'osnovica') ->> p_razina::text)::numeric * coalesce(
      (select (b ->> 1)::numeric from jsonb_array_elements(public._igra_pravila() -> 'brzina') with ordinality x(b, i)
        where p_ms <= (b ->> 0)::int order by i limit 1), 1))::int end
$$;
revoke execute on function public._igra_km(integer, boolean, integer) from public, anon, authenticated;

-- Isto pravilo kao `SokratIgra.jeRacun` (js/igra-jezgra.js) — zadatak s računanjem ne ulazi u igru.
create or replace function public._igra_golo(p text)
returns text language sql immutable set search_path = public, pg_temp
as $$ select btrim(regexp_replace(regexp_replace(regexp_replace(coalesce(p, ''), '\\[][()]', '', 'g'), '\\[a-z]+', '', 'gi'), '[{}^_]', '', 'g')) $$;
revoke execute on function public._igra_golo(text) from public, anon, authenticated;

create or replace function public._igra_je_racun(q jsonb)
returns boolean language sql immutable set search_path = public, pg_temp
as $$
  select case
    when (q ->> 'question') ~* '\m(calculate|compute|izra[čc]unaj\w*|koliko iznosi|what is the (value|amount|result)|how much (is|will|would|does)|determine the (value|amount))\M' then true
    when jsonb_typeof(q -> 'options') <> 'array' or jsonb_array_length(q -> 'options') = 0 then false
    when exists (select 1 from jsonb_array_elements_text(q -> 'options') o
                  where public._igra_golo(o) !~* '^[[:space:][:digit:].,%€$£+−–×x*/:=()-]*[[:digit:]][[:space:][:digit:].,%€$£+−–×x*/:=()-]*(kn|eur|hrk|€|%|km|h|god\.?|years?|units?|kom\.?)?$') then false
    else (select count(*) from regexp_matches(public._igra_golo(q ->> 'question'), '\d+(?:[.,]\d+)?', 'g') m
           where m[1] !~ '^(1[5-9]|20)\d\d$') >= 2
  end
$$;
revoke execute on function public._igra_je_racun(jsonb) from public, anon, authenticated;

-- ── tablice ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.game_daily (
  subject_id text not null,
  dan        date not null,
  pitanja    jsonb not null,          -- [{k, r, q, o, c}] — k ključ, r razina, q tekst, o odgovori, c točan
  primary key (subject_id, dan)
);

create table if not exists public.game_runs (
  id              uuid primary key default gen_random_uuid(),
  subject_id      text        not null,
  dan             date        not null,
  user_id         uuid        references auth.users (id) on delete cascade,   -- NULL = gost
  izazov          boolean     not null default false,                         -- broji za ljestvicu
  km              integer     not null default 0,
  zivoti          integer     not null default 3,
  broj            integer     not null default 0,
  tocnih          integer     not null default 0,
  gotovo          boolean     not null default false,
  postavljeno     text[]      not null default '{}',
  pitanje_kljuc   text,
  pitanje_izdano  timestamptz,
  pocetak         timestamptz not null default now(),
  kraj            timestamptz
);
create unique index if not exists game_runs_izazov_uq on public.game_runs (user_id, subject_id, dan) where izazov;
create index if not exists game_runs_ljestvica_idx on public.game_runs (subject_id, dan) where izazov;
create index if not exists game_runs_gost_idx on public.game_runs (pocetak) where user_id is null;
create index if not exists game_runs_user_idx on public.game_runs (user_id, pocetak) where user_id is not null;

alter table public.game_daily enable row level security;
alter table public.game_runs enable row level security;
revoke all on public.game_daily from public, anon, authenticated;
revoke all on public.game_runs from public, anon, authenticated;

-- ── zajednički upis odgovora u mjerenje težine (faza 2) ──────────────────────────────────
-- Isti put kao `game_record_answer`, ali bez traženja pitanja (izazov ga već zna).
create or replace function public._igra_mjeri(p_subject text, p_kljuc text, p_tocno boolean, p_ms integer, p_uid uuid)
returns void language plpgsql volatile set search_path = public, pg_temp
as $$
declare v_n integer; v_glas boolean := true;
begin
  if p_uid is null then
    select count(*) into v_n from public.game_answers
     where user_id is null and subject_id = p_subject and kljuc = p_kljuc and kad > now() - interval '1 hour';
    if v_n >= 120 then return; end if;
  else
    -- 4/H (holistička recenzija 22.12.): i prijavljeni imaju branu — 60 odgovora u minuti (brz igrač odgovara
    -- za 1–2 s, pa g2-ovih 30 ovdje bi rezalo pravu igru), inače skripta s jednim računom puni `game_answers` i
    -- krivi težinu pitanja. Igra se NE prekida, samo se ne mjeri.
    select count(*) into v_n from public.game_answers where user_id = p_uid and kad > now() - interval '1 minute';
    if v_n >= 60 then return; end if;
    -- u agregat težine ide samo PRVI odgovor korisnika na to pitanje u danu (vježba istog pitanja ne pomiče težinu)
    v_glas := not exists (select 1 from public.game_answers
                           where user_id = p_uid and subject_id = p_subject and kljuc = p_kljuc
                             and kad > now() - interval '1 day');
  end if;
  insert into public.game_answers (subject_id, kljuc, tocno, ms, user_id)
  values (p_subject, p_kljuc, p_tocno, greatest(0, least(p_ms, 20000)), p_uid);
  if v_glas then
    insert into public.game_question_stats as s (subject_id, kljuc, pokusaja, tocnih)
    values (p_subject, p_kljuc, 1, case when p_tocno then 1 else 0 end)
    on conflict (subject_id, kljuc) do update set pokusaja = s.pokusaja + 1, tocnih = s.tocnih + excluded.tocnih;
  end if;
end $$;
revoke execute on function public._igra_mjeri(text, text, boolean, integer, uuid) from public, anon, authenticated;

-- ── popis dana: složi jednom, isti za sve ───────────────────────────────────────────────
-- Razina: izmjerena (≥ 30 pokušaja, faza 2) ili procjena (examPractice → 3–4, kviz → 1–2, po
-- parnosti ključa). Redoslijed unutar razine = sha256(dan · predmet · ključ): isti svima, drugi
-- svaki dan.
create or replace function public._igra_dnevni(p_subject text, p_dan date)
returns jsonb language plpgsql volatile set search_path = public, pg_temp
as $$
declare v jsonb;
begin
  select pitanja into v from public.game_daily where subject_id = p_subject and dan = p_dan;
  if v is not null then return v; end if;
  -- 4/H: N istodobnih prvih poziva dana računa JEDNOM (ostali čekaju bravu pa čitaju gotov red)
  perform pg_advisory_xact_lock(hashtextextended('igra-dnevni:' || p_subject || ':' || p_dan::text, 0));
  select pitanja into v from public.game_daily where subject_id = p_subject and dan = p_dan;
  if v is not null then return v; end if;
  with sva as (
    select distinct on (q ->> 'question') q, kat
      from public.subject_content sc,
           lateral jsonb_each(case when jsonb_typeof(sc.payload) = 'object' then sc.payload else '{}'::jsonb end) k(kat, c),
           lateral jsonb_array_elements(case when jsonb_typeof(c -> 'quiz') = 'array' then c -> 'quiz' else '[]'::jsonb end) q
     where sc.subject_id = p_subject
       and q ->> 'question' is not null
       and jsonb_typeof(q -> 'options') = 'array' and jsonb_array_length(q -> 'options') >= 2
       and jsonb_typeof(q -> 'correct') = 'number'
       and (q -> 'options') ->> ((q ->> 'correct')::int) is not null
  ), oc as (
    select q, kat, public._igra_kljuc(q ->> 'question') as k from sva where not public._igra_je_racun(q)
  ), raz as (
    select oc.*, coalesce(
             case when s.pokusaja >= 30 then
               case when s.tocnih::numeric / s.pokusaja >= 0.7 then 1
                    when s.tocnih::numeric / s.pokusaja >= 0.4 then 2
                    when s.tocnih::numeric / s.pokusaja >= 0.2 then 3 else 4 end end,
             case when kat = 'examPractice' then 3 else 1 end + (('x' || right(k, 1))::bit(4)::int % 2)) as r
      from oc left join public.game_question_stats s on s.subject_id = p_subject and s.kljuc = oc.k
  )
  select coalesce(jsonb_agg(jsonb_build_object('k', k, 'r', r, 'q', q ->> 'question', 'o', q -> 'options', 'c', (q ->> 'correct')::int)
                            order by encode(sha256(convert_to(p_dan::text || '·' || p_subject || '·' || k, 'UTF8')), 'hex')), '[]'::jsonb)
    into v from raz;
  -- 4/H: prazan popis se NE pamti (predmet bez pitanja danas ne smije ostati zaključan i kad gradivo stigne)
  if jsonb_array_length(v) = 0 then return v; end if;
  insert into public.game_daily (subject_id, dan, pitanja) values (p_subject, p_dan, v)
  on conflict (subject_id, dan) do nothing;
  select pitanja into v from public.game_daily where subject_id = p_subject and dan = p_dan;
  return v;
end $$;
revoke execute on function public._igra_dnevni(text, date) from public, anon, authenticated;

create or replace function public._igra_ai_zabrana()
returns void language plpgsql stable set search_path = public, pg_temp
as $$ begin
  if coalesce(auth.jwt() ->> 'client_id', '') <> '' then
    raise exception 'igra_zabranjeno: igra nije dostupna AI-tokenu' using errcode = '42501';
  end if;
end $$;
revoke execute on function public._igra_ai_zabrana() from public, anon, authenticated;

-- ── RPC: start ───────────────────────────────────────────────────────────────────────────
create or replace function public.game_start_run(p_subject text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_dan date := public._igra_dan();
  v_run public.game_runs;
  v_n integer;
  v_nastavljen boolean := false;
begin
  perform public._igra_ai_zabrana();
  if p_subject is null or length(p_subject) > 100 then raise exception 'igra_neispravno' using errcode = '22023'; end if;
  if jsonb_array_length(public._igra_dnevni(p_subject, v_dan)) < 30 then
    raise exception 'igra_premalo_pitanja' using errcode = 'P0002';
  end if;

  if v_uid is null then
    delete from public.game_runs where user_id is null and pocetak <= now() - interval '1 day';
    select count(*) into v_n from public.game_runs where user_id is null and pocetak > now() - interval '1 minute';
    if v_n >= 300 then raise exception 'igra_ucestalost: previše novih igara, pokušaj za minutu' using errcode = '53400'; end if;
    insert into public.game_runs (subject_id, dan, user_id, izazov) values (p_subject, v_dan, null, false) returning * into v_run;
  else
    -- 4/H: dvije kartice/dvoklik istodobno → drugi čeka i NASTAVLJA (prije: 23505 na game_runs_izazov_uq)
    perform pg_advisory_xact_lock(hashtextextended('igra-start:' || v_uid::text, 0));
    -- nedovršen izazov danas → NASTAVI ga (ne može se pobjeći od loše igre novom)
    select * into v_run from public.game_runs
     where user_id = v_uid and subject_id = p_subject and dan = v_dan and izazov and not gotovo;
    v_nastavljen := found;
    if not found then
      select count(*) into v_n from public.game_runs where user_id = v_uid and pocetak > now() - interval '1 hour';
      if v_n >= 60 then raise exception 'igra_ucestalost: previše igara u satu' using errcode = '53400'; end if;
      insert into public.game_runs (subject_id, dan, user_id, izazov)
      values (p_subject, v_dan, v_uid,
              not exists (select 1 from public.game_runs where user_id = v_uid and subject_id = p_subject and dan = v_dan and izazov))
      returning * into v_run;
    end if;
  end if;
  -- `nastavljen` + `tocnih` (3/6, recenzija 21.12.): klijent pri nastavku ne šalje drugi `igra_start` (i kad je
  -- nastavak u drugoj kartici/uređaju, i prije prvog odgovora) i ne kreće `tocnih` od 0.
  return jsonb_build_object('run', v_run.id, 'dan', v_run.dan, 'izazov', v_run.izazov,
                            'km', v_run.km, 'zivoti', v_run.zivoti, 'broj', v_run.broj, 'tocnih', v_run.tocnih,
                            'nastavljen', v_nastavljen, 'gost', v_uid is null);
end $$;

-- ── RPC: sljedeće pitanje ────────────────────────────────────────────────────────────────
create or replace function public.game_next_question(p_run uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  r public.game_runs;
  v_lista jsonb;
  v_raz integer;
  v_p jsonb;
  v_opc jsonb;
begin
  perform public._igra_ai_zabrana();
  select * into r from public.game_runs where id = p_run for update;
  if not found or r.user_id is distinct from v_uid then raise exception 'igra_nema_runa' using errcode = 'P0002'; end if;
  if r.gotovo then raise exception 'igra_gotova' using errcode = '22023'; end if;
  -- 4/H: izazov od JUČER (ili ranije) je zatvoren — ljestvica ga već broji, km se unatrag ne mijenjaju.
  -- Dvoboj-run (izazov=false) legitimno nosi stari `dan` pa ga ovo ne dira.
  if r.izazov and r.dan < public._igra_dan() then
    update public.game_runs set gotovo = true, kraj = coalesce(kraj, now()), pitanje_kljuc = null, pitanje_izdano = null
     where id = r.id;
    return jsonb_build_object('gotovo', true, 'razlog', 'zatvoren_dan');
  end if;

  v_lista := public._igra_dnevni(r.subject_id, r.dan);
  if r.pitanje_kljuc is not null then
    select e into v_p from jsonb_array_elements(v_lista) e where e ->> 'k' = r.pitanje_kljuc limit 1;
  else
    v_raz := public._igra_razina_na(r.km);
    -- razina dionice, pa susjedne (isti red kao SokratIgra.sljedece: r, r−1, r+1, r−2, …)
    select e into v_p from jsonb_array_elements(v_lista) with ordinality x(e, i)
     where not ((e ->> 'k') = any (r.postavljeno))
     order by abs((e ->> 'r')::int - v_raz) * 2 - case when (e ->> 'r')::int < v_raz then 1 else 0 end, i
     limit 1;
    if v_p is null then
      update public.game_runs set gotovo = true, kraj = now() where id = r.id;
      return jsonb_build_object('gotovo', true, 'razlog', 'potroseno');
    end if;
    update public.game_runs
       set pitanje_kljuc = v_p ->> 'k', pitanje_izdano = now(), postavljeno = postavljeno || (v_p ->> 'k')
     where id = r.id returning * into r;
  end if;
  -- odgovori izmiješani na serveru, stabilno za ovaj run (ponovni poziv = isti red)
  select jsonb_agg(o order by encode(sha256(convert_to(r.id::text || o, 'UTF8')), 'hex')) into v_opc
    from jsonb_array_elements_text(v_p -> 'o') o;
  return jsonb_build_object('pitanje', v_p ->> 'q', 'opcije', v_opc, 'razina', (v_p ->> 'r')::int,
                            'broj', r.broj + 1, 'izdano', r.pitanje_izdano,
                            'preostalo_ms', greatest(0, 20000 - (extract(epoch from now() - r.pitanje_izdano) * 1000)::int));
end $$;

-- ── RPC: odgovor ─────────────────────────────────────────────────────────────────────────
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
  if r.izazov and r.dan < public._igra_dan() then raise exception 'igra_gotova: izazov je zatvoren' using errcode = '22023'; end if;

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

-- ── ljestvica ────────────────────────────────────────────────────────────────────────────
-- Broji se: izazov prijavljenih, završen ILI napušten (pokrenut prije > 1 h).
create or replace function public._igra_broji(r public.game_runs)
returns boolean language sql stable set search_path = public, pg_temp
as $$ select r.izazov and r.user_id is not null and (r.gotovo or r.pocetak < now() - interval '1 hour') $$;
revoke execute on function public._igra_broji(public.game_runs) from public, anon, authenticated;

-- „bio bi N. od M" za DANAS: koliko izazova danas ima VIŠE km (+1). `p_osim` = taj run se ne broji.
create or replace function public._igra_mjesto(p_subject text, p_dan date, p_km integer, p_osim uuid)
returns jsonb language sql stable set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'mjesto', 1 + count(*) filter (where g.km > p_km),
    'od', count(*) + 1)
    from public.game_runs g
   where g.subject_id = p_subject and g.dan = p_dan and public._igra_broji(g) and g.id is distinct from p_osim
$$;
revoke execute on function public._igra_mjesto(text, date, integer, uuid) from public, anon, authenticated;

create or replace function public.game_rank_preview(p_subject text, p_km integer)
returns jsonb language sql stable security definer set search_path = public, pg_temp
as $$ select public._igra_mjesto(p_subject, public._igra_dan(), greatest(0, coalesce(p_km, 0)), null) $$;

-- p_razdoblje: 'dan' · 'tjedan' (pon–ned, HR) · 'sve'. Vraća top 50 + tvoje mjesto i ukupan broj.
create or replace function public.game_leaderboard(p_subject text, p_razdoblje text)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_od date;
  v jsonb;
begin
  v_od := case p_razdoblje
            when 'dan' then public._igra_dan()
            when 'tjedan' then date_trunc('week', public._igra_dan())::date
            when 'sve' then date '2000-01-01'
          end;
  if v_od is null then raise exception 'igra_neispravno: razdoblje je dan, tjedan ili sve' using errcode = '22023'; end if;
  with zbroj as (
    select g.user_id, sum(g.km)::int as km, count(*)::int as igara
      from public.game_runs g
     where g.subject_id = p_subject and g.dan >= v_od and public._igra_broji(g)
     group by g.user_id
  ), poredak as (
    select z.*, rank() over (order by z.km desc) as mjesto, pi.handle
      from zbroj z left join public.profile_identity pi on pi.user_id = z.user_id
  )
  select jsonb_build_object(
    'razdoblje', p_razdoblje,
    'ukupno', (select count(*) from poredak),
    'redovi', coalesce((select jsonb_agg(jsonb_build_object('mjesto', mjesto, 'ime', handle, 'km', km, 'igara', igara, 'ja', user_id = v_uid)
                                         order by mjesto, km desc) from (select * from poredak order by mjesto limit 50) t), '[]'::jsonb),
    'ja', (select jsonb_build_object('mjesto', mjesto, 'km', km, 'ime', handle) from poredak where user_id = v_uid))
  into v;
  return v;
end $$;

-- ── granovi ──────────────────────────────────────────────────────────────────────────────
revoke execute on function public.game_start_run(text) from public;
revoke execute on function public.game_next_question(uuid) from public;
revoke execute on function public.game_answer(uuid, text) from public;
revoke execute on function public.game_rank_preview(text, integer) from public;
revoke execute on function public.game_leaderboard(text, text) from public;
grant execute on function public.game_start_run(text) to anon, authenticated;
grant execute on function public.game_next_question(uuid) to anon, authenticated;
grant execute on function public.game_answer(uuid, text) to anon, authenticated;
grant execute on function public.game_rank_preview(text, integer) to anon, authenticated;
grant execute on function public.game_leaderboard(text, text) to anon, authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.game_daily, public.game_runs from mcp_klijent;
    revoke execute on function public.game_start_run(text), public.game_next_question(uuid), public.game_answer(uuid, text),
      public.game_rank_preview(text, integer), public.game_leaderboard(text, text) from mcp_klijent;
  end if;
end $$;
