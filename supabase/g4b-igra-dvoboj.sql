-- =====================================================
-- SOKRAT STUDY — IGRA faza 4, cigla 4/3: DVOBOJ NA ISTI SET (upis i čitanje)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE g3-igra-izazov.sql i
-- g4-igra-lige.sql. Idempotentno, additivno: nova tablica, jedan novi stupac u `game_runs` (NULL za sve
-- postojeće), novi RPC-ovi; postojeći RPC-ovi igre se NE mijenjaju.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `game_duel_create(p_run)`  iz SVOJE završene igre danas izazovi kolegu → {dvoboj} (link `#/igra/dvoboj/<id>`)
-- `game_duel_view(p_duel)`   što vidi tko otvori link: predmet, ime izazivača, stanje, rok — BEZ km dok oba ne završe
-- `game_duel_accept(p_duel)` protivnik prihvati → otvara mu run NA ISTI SET (isti `dan` kao izazivačev run)
-- `game_duel_result(p_duel)` ishod kad oba završe (samo sudionicima)
-- `game_my_duels()`          moji dvoboji (otvoreni i završeni, zadnjih 30 dana)
--
-- ── ODLUKE (plan/IGRA.md §2 „4 · DRUŠTVO", Leon 22.12. OK za cigle) ──────────────────────
--   • „Isti set" = isti DNEVNI POPIS (bazen i poredak): pitanja dolaze iz `_igra_dnevni(predmet, dan)`, a
--     `game_next_question` bira po razini dionice. Protivnikov run dobiva `dan` izazivačevog runa, pa ima isti
--     bazen i isti poredak — i kad igra sutra. PRVO pitanje je isto; poslije se slijed razilazi čim se km
--     razidu (brzina, promašaj) — isti bazen, ne isti niz. Iskreno: tko je danas već igrao izazov tog
--     predmeta, vidio je isti popis (ne da se spriječiti, kao i u dnevnom izazovu).
--   • Izazivač izaziva iz SVOG IZAZOVA DANA (prva igra dana, `izazov = true`), ne iz vježbe: ne može birati
--     najbolju od 60 igara (recenzija 4/3). Njegov rezultat je fiksan i ionako JAVAN na ljestvici dana —
--     dvoboj je „prestigni moj rezultat", ne skrivena brojka. Protivnikov run ne broji za ljestvicu (`izazov = false`).
--   • Protivnikov run se mora odigrati u 1 h od prihvata; napušten run se ZAKLJUČA (`gotovo`) čim se ishod
--     prvi put pročita (`result`), pa se poslije otkrivanja više ne može igrati (recenzija 4/3).
--   • Niz dana i „zadnja igra" u `game_my_progress` (g3b) broje dan kad je STVARNO igrano, ne `dan` popisa.
--   • Protivnik = PRVI prijavljeni koji prihvati (link je pozivnica; nema traženja korisnika po imenu, nema
--     popisa korisnika). Sebe ne možeš izazvati. Rok 7 dana; poslije toga prihvat je odbijen.
--   • Rezultat tek kad oba završe; `view` i `my_duels` ne nose km.
--   • Ime = `handle` ili NULL („Igrač"), kao ljestvica. Bez slobodnog teksta (ADR-047).
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • `game_duels` RLS bez politika, revoke za sve; samo SECURITY DEFINER RPC, identitet iz `auth.uid()`.
--   • Id dvoboja je uuid (nepogodljiv); `view` vidi svaki prijavljeni s linkom, `result` samo sudionici.
--   • Granice: 20 novih dvoboja dnevno po korisniku (pod advisory lockom); prihvat `for update` (dvojica
--     istodobno → samo jedan postaje protivnik).
--   • AI-token odbijen; gost (anon) nema ništa; `mcp_klijent` nema ništa.

-- ── tablica ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.game_duels (
  id          uuid primary key default gen_random_uuid(),
  subject_id  text not null,
  dan         date not null,                                                  -- dan popisa pitanja (izazivačev run)
  izazivac    uuid not null references auth.users (id) on delete cascade,
  run_a       uuid references public.game_runs (id) on delete set null,
  protivnik   uuid references auth.users (id) on delete cascade,
  run_b       uuid references public.game_runs (id) on delete set null,
  nastao      timestamptz not null default now(),
  istjece     timestamptz not null default now() + interval '7 days'
);
create unique index if not exists game_duels_run_a_uq on public.game_duels (run_a) where run_a is not null;
create index if not exists game_duels_izazivac_idx on public.game_duels (izazivac, nastao);
create index if not exists game_duels_protivnik_idx on public.game_duels (protivnik, nastao) where protivnik is not null;
create index if not exists game_duels_run_b_idx on public.game_duels (run_b) where run_b is not null;

alter table public.game_runs add column if not exists dvoboj_id uuid references public.game_duels (id) on delete set null;
-- FK-ovi bez indeksa = sekvencijalni sken pri brisanju (gostovi runovi se brišu na vrućem putu)
create index if not exists game_runs_dvoboj_idx on public.game_runs (dvoboj_id) where dvoboj_id is not null;

alter table public.game_duels enable row level security;
revoke all on public.game_duels from public, anon, authenticated;

-- run je ZAVRŠEN za dvoboj: gotov, ili napušten > 1 h (isto kao `_igra_broji`)
create or replace function public._dvoboj_gotov(p_run uuid)
returns boolean language sql stable set search_path = public, pg_temp
as $$ select coalesce((select g.gotovo or g.pocetak < now() - interval '1 hour' from public.game_runs g where g.id = p_run), false) $$;
revoke execute on function public._dvoboj_gotov(uuid) from public, anon, authenticated;

create or replace function public._dvoboj_stanje(d public.game_duels)
returns text language sql stable set search_path = public, pg_temp
as $$ select case
  when d.protivnik is null and now() > d.istjece then 'isteklo'
  when d.protivnik is null then 'ceka_protivnika'
  when public._dvoboj_gotov(d.run_b) then 'gotovo'
  else 'igra_protivnik' end $$;
revoke execute on function public._dvoboj_stanje(public.game_duels) from public, anon, authenticated;

-- ── RPC: izazovi iz vlastite završene igre ───────────────────────────────────────────────
create or replace function public.game_duel_create(p_run uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := public._liga_prijavljen();
  r public.game_runs;
  v_id uuid;
begin
  select * into r from public.game_runs where id = p_run;
  if not found or r.user_id is distinct from v_uid then raise exception 'dvoboj_nema_runa' using errcode = 'P0002'; end if;
  if not r.gotovo then raise exception 'dvoboj_neispravno: igra još traje' using errcode = '22023'; end if;
  if not r.izazov then raise exception 'dvoboj_neispravno: izaziva se iz izazova dana' using errcode = '22023'; end if;
  if r.dvoboj_id is not null then raise exception 'dvoboj_neispravno: igra je već odgovor na dvoboj' using errcode = '22023'; end if;
  if r.dan < public._igra_dan() - 1 then raise exception 'dvoboj_neispravno: igra je prestara' using errcode = '22023'; end if;
  select id into v_id from public.game_duels where run_a = p_run;              -- isti run = isti dvoboj (ponovni klik)
  if v_id is not null then return jsonb_build_object('dvoboj', v_id, 'novi', false); end if;
  perform public._liga_zakljucaj(v_uid);
  if (select count(*) from public.game_duels where izazivac = v_uid and nastao > now() - interval '1 day') >= 20 then
    raise exception 'dvoboj_ucestalost: najviše 20 dvoboja dnevno' using errcode = '53400';
  end if;
  insert into public.game_duels (subject_id, dan, izazivac, run_a) values (r.subject_id, r.dan, v_uid, r.id)
  on conflict (run_a) where run_a is not null do nothing returning id into v_id;
  if v_id is null then select id into v_id from public.game_duels where run_a = p_run; end if;
  return jsonb_build_object('dvoboj', v_id, 'novi', true);
end $$;

-- ── RPC: što vidi tko otvori link ────────────────────────────────────────────────────────
create or replace function public.game_duel_view(p_duel uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := public._liga_prijavljen(); d public.game_duels;
begin
  select * into d from public.game_duels where id = p_duel;
  if not found then raise exception 'dvoboj_nema' using errcode = 'P0002'; end if;
  return jsonb_build_object(
    'dvoboj', d.id, 'predmet', d.subject_id, 'stanje', public._dvoboj_stanje(d), 'istjece', d.istjece,
    'izazivac', (select handle from public.profile_identity where user_id = d.izazivac),
    'protivnik', (select handle from public.profile_identity where user_id = d.protivnik),
    'ja', case when v_uid = d.izazivac then 'izazivac' when v_uid = d.protivnik then 'protivnik' else null end,
    'ima_protivnika', d.protivnik is not null);
end $$;

-- ── RPC: prihvati → run na isti set ──────────────────────────────────────────────────────
create or replace function public.game_duel_accept(p_duel uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := public._liga_prijavljen();
  d public.game_duels;
  v_run public.game_runs;
  v_nastavak boolean;
begin
  select * into d from public.game_duels where id = p_duel for update;
  if not found then raise exception 'dvoboj_nema' using errcode = 'P0002'; end if;
  if d.izazivac = v_uid then raise exception 'dvoboj_neispravno: ne možeš izazvati sebe' using errcode = '22023'; end if;
  if d.protivnik is not null and d.protivnik <> v_uid then raise exception 'dvoboj_zauzet: dvoboj već ima protivnika' using errcode = '42501'; end if;
  v_nastavak := coalesce(d.protivnik = v_uid, false);   -- NULL = NULL bi bio NULL, ne false (test D4, 22.12.)
  if v_nastavak then                                                              -- nastavak (druga kartica, uređaj)
    select * into v_run from public.game_runs where id = d.run_b;
  else
    if now() > d.istjece then raise exception 'dvoboj_isteklo' using errcode = '22023'; end if;
    perform public._liga_zakljucaj(v_uid);
    if (select count(*) from public.game_runs where user_id = v_uid and pocetak > now() - interval '1 hour') >= 60 then
      raise exception 'igra_ucestalost: previše igara u satu' using errcode = '53400';
    end if;
    insert into public.game_runs (subject_id, dan, user_id, izazov, dvoboj_id)
    values (d.subject_id, d.dan, v_uid, false, d.id) returning * into v_run;
    update public.game_duels set protivnik = v_uid, run_b = v_run.id where id = d.id;
  end if;
  if v_run.id is null then raise exception 'dvoboj_nema_runa' using errcode = 'P0002'; end if;
  return jsonb_build_object('dvoboj', d.id, 'run', v_run.id, 'predmet', d.subject_id, 'dan', v_run.dan,
                            'km', v_run.km, 'zivoti', v_run.zivoti, 'broj', v_run.broj, 'tocnih', v_run.tocnih,
                            'gotovo', v_run.gotovo, 'nastavljen', v_nastavak);
end $$;

-- ── RPC: ishod (samo sudionici, tek kad oba završe) ──────────────────────────────────────
create or replace function public.game_duel_result(p_duel uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := public._liga_prijavljen();
  d public.game_duels;
  a public.game_runs;
  b public.game_runs;
begin
  select * into d from public.game_duels where id = p_duel;
  if not found or v_uid not in (d.izazivac, coalesce(d.protivnik, d.izazivac)) then
    raise exception 'dvoboj_zabranjeno' using errcode = '42501';
  end if;
  if public._dvoboj_stanje(d) <> 'gotovo' then
    return jsonb_build_object('dvoboj', d.id, 'stanje', public._dvoboj_stanje(d));
  end if;
  -- napušten (> 1 h) a nezavršen run ZAKLJUČAJ prije otkrivanja: poslije ovoga game_next_question/answer odbijaju
  update public.game_runs set gotovo = true, kraj = coalesce(kraj, now()), pitanje_kljuc = null, pitanje_izdano = null
   where id = d.run_b and not gotovo;
  select * into a from public.game_runs where id = d.run_a;
  select * into b from public.game_runs where id = d.run_b;
  return jsonb_build_object(
    'dvoboj', d.id, 'predmet', d.subject_id, 'stanje', 'gotovo',
    'izazivac', jsonb_build_object('ime', (select handle from public.profile_identity where user_id = d.izazivac),
                                   'km', coalesce(a.km, 0), 'tocnih', coalesce(a.tocnih, 0), 'pitanja', coalesce(a.broj, 0), 'ja', v_uid = d.izazivac),
    'protivnik', jsonb_build_object('ime', (select handle from public.profile_identity where user_id = d.protivnik),
                                    'km', coalesce(b.km, 0), 'tocnih', coalesce(b.tocnih, 0), 'pitanja', coalesce(b.broj, 0), 'ja', v_uid = d.protivnik),
    'pobjednik', case when coalesce(a.km, 0) > coalesce(b.km, 0) then 'izazivac'
                      when coalesce(b.km, 0) > coalesce(a.km, 0) then 'protivnik' else 'nerijeseno' end);
end $$;

-- ── RPC: moji dvoboji ────────────────────────────────────────────────────────────────────
create or replace function public.game_my_duels()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := public._liga_prijavljen(); v jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object(
           'dvoboj', d.id, 'predmet', d.subject_id, 'stanje', public._dvoboj_stanje(d), 'nastao', d.nastao,
           'ja', case when d.izazivac = v_uid then 'izazivac' else 'protivnik' end,
           'drugi', (select handle from public.profile_identity
                      where user_id = case when d.izazivac = v_uid then d.protivnik else d.izazivac end))
           order by d.nastao desc), '[]'::jsonb)
    into v
    from (select * from public.game_duels
           where (izazivac = v_uid or protivnik = v_uid) and nastao > now() - interval '30 days'
           order by nastao desc limit 50) d;
  return v;
end $$;

-- ── granovi ──────────────────────────────────────────────────────────────────────────────
revoke execute on function public.game_duel_create(uuid), public.game_duel_view(uuid), public.game_duel_accept(uuid),
  public.game_duel_result(uuid), public.game_my_duels() from public, anon;
grant execute on function public.game_duel_create(uuid), public.game_duel_view(uuid), public.game_duel_accept(uuid),
  public.game_duel_result(uuid), public.game_my_duels() to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.game_duels from mcp_klijent;
    revoke execute on function public.game_duel_create(uuid), public.game_duel_view(uuid), public.game_duel_accept(uuid),
      public.game_duel_result(uuid), public.game_my_duels() from mcp_klijent;
  end if;
end $$;
