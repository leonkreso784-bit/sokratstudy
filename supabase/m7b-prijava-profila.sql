-- =====================================================
-- MREŽA — PRIJAVA IMENA I OPISA NA JAVNOM PROFILU (Leon, 27.12.2026.)
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE m4-rasprava.sql, m3-korisnost.sql i
-- g5c-moderacija-nadimka.sql. Idempotentno. ⚠️ Poslije ovoga NE pokretati ponovno f2-profile-identity.sql: vratio bi
-- `set_profile_identity` bez zabrane.
--
-- ZAŠTO: ime i opis vide svi na `#/u/<nadimak>`, a administrator je dosad mogao samo ukloniti nadimak.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   • Prijava živi u `community_text_reports` kao treća vrsta (`profil`, `target_id` = korisnik): tako je granica 20 u
--     24 h ista za sve prijave (`_mreza_prijava_danas`). `prijavi_tekst` tu vrstu i dalje odbija.
--   • Prijavljuje se NADIMKOM, a administrator rješava BROJEM PRIJAVE: `user_id` ne izlazi nikome, ni njemu.
--   • `snimka` = ime i opis u trenutku prijave. Bez nje bi autor izmijenio tekst i administrator ne bi imao što
--     vidjeti. „Ukloni" je briše (tekst ne ostaje nigdje), „ostavi" je zamijeni PREGLEDANIM tekstom. Nestaje i s
--     računom prijavitelja ili prijavljenog.
--   • Ostavljena prijava se smije ponoviti tek kad se tekst promijenio (isto pravilo kao nova verzija objave u M2);
--     uklonjena uvijek, i kad isti tekst vrati poslije 30 dana.
--   • Odluka vrijedi za tekst koji je administrator VIDIO (`p_vidio`): promijeni li se u međuvremenu, odbija se.
--   • `ukloni` briše i ime i opis, bilježi razlog koji vidi samo vlasnik (`identity_razlog`, politika „owner read") i 30
--     dana ne prima nov tekst (kao nadimak, g5c). Brisanje i prazno spremanje prolaze i tada.
--   • Prijavljuje se samo ono što se VIDI: javan profil koji ima ime ili opis.
-- =====================================================

alter table public.community_text_reports add column if not exists snimka jsonb;
alter table public.community_text_reports drop constraint if exists community_text_reports_vrsta_check;
alter table public.community_text_reports add constraint community_text_reports_vrsta_check check (vrsta in ('rasprava', 'komentar', 'profil'));
alter table public.community_text_reports drop constraint if exists community_text_reports_razlog_check;
alter table public.community_text_reports add constraint community_text_reports_razlog_check
  check (razlog in ('netocno', 'spam', 'uvredljivo', 'ostalo') or (vrsta = 'profil' and razlog = 'lazno'));

alter table public.profile_identity add column if not exists identity_blocked_until timestamptz;
alter table public.profile_identity add column if not exists identity_razlog text;

create or replace function public._mreza_prijave_s_profilom()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
begin
  delete from public.community_text_reports where vrsta = 'profil' and target_id = old.user_id;
  return null;
end $$;
revoke execute on function public._mreza_prijave_s_profilom() from public, anon, authenticated;
drop trigger if exists profile_identity_prijave on public.profile_identity;
create trigger profile_identity_prijave after delete on public.profile_identity
    for each row execute function public._mreza_prijave_s_profilom();

-- ── UPIS IMENA I OPISA: tijelo iz f2-profile-identity.sql + ▼ zabrana i nevidljivi znakovi ────────────────
create or replace function public.set_profile_identity(p_display_name text, p_bio text)
returns public.profile_identity
language plpgsql security definer set search_path = public, pg_temp as $$
declare v_name text; v_bio text; cur public.profile_identity; r public.profile_identity;
begin
    if auth.uid() is null then raise exception 'auth_required'; end if;

    -- Prazan niz i niz od samih razmaka su ISTO što i „nema ga". ▼ I niz od samih nevidljivih znakova.
    v_name := public._mreza_vidljivo(p_display_name);
    v_bio  := public._mreza_vidljivo(p_bio);

    if char_length(coalesce(v_name, '')) > 60  then raise exception 'identity_name_too_long: ime smije imati najviše 60 znakova'; end if;
    if char_length(coalesce(v_bio,  '')) > 280 then raise exception 'identity_bio_too_long: opis smije imati najviše 280 znakova';  end if;

    -- ▼ brava nad retkom: spremanje koje je čekalo dok administrator uklanja mora vidjeti zabranu
    select * into cur from public.profile_identity where user_id = auth.uid() for update;
    if found and cur.identity_blocked_until > now() and (v_name is not null or v_bio is not null) then
        raise exception 'identity_blocked: ime i opis je uklonio administrator; novi se mogu upisati od %', cur.identity_blocked_until::date
          using errcode = '42501';
    end if;

    insert into public.profile_identity (user_id, display_name, bio)
    values ((select auth.uid()), v_name, v_bio)
    on conflict (user_id) do update
        set display_name = excluded.display_name,
            bio          = excluded.bio
    returning * into r;

    return r;
end;
$$;

-- ── PRIJAVI ──────────────────────────────────────────────────────────────────────────────
create or replace function public.prijavi_profil(p_handle text, p_razlog text, p_napomena text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_nap text := nullif(btrim(coalesce(p_napomena, '')), '');
  i public.profile_identity;
  v_sn jsonb;
  v_stara public.community_text_reports;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_razlog is null or p_razlog not in ('uvredljivo', 'lazno', 'spam', 'ostalo') then
    raise exception 'prijava_razlog' using errcode = '22023';
  end if;
  if v_nap is not null and char_length(v_nap) > 300 then raise exception 'prijava_napomena: najviše 300 znakova' using errcode = '22023'; end if;
  -- brava: prijava u utrci s uklanjanjem ili brisanjem računa ne smije spremiti tekst kojeg više nema
  select * into i from public.profile_identity where handle = lower(btrim(coalesce(p_handle, ''))) for share;
  if found and i.user_id = v_uid then raise exception 'prijava_vlastita: svoje ime i opis promijeni na profilu' using errcode = '22023'; end if;
  -- privatan, prazan i nepostojeći profil daju ISTI odgovor: prijava nije način da se sazna što je skriveno
  if not found or i.visibility = 'private' or (i.display_name is null and i.bio is null) then
    raise exception 'prijava_nema' using errcode = 'P0002';
  end if;
  v_sn := jsonb_build_object('ime', i.display_name, 'opis', i.bio);

  perform pg_advisory_xact_lock(hashtextextended('mreza_prijava:' || v_uid::text, 0));
  select * into v_stara from public.community_text_reports
   where vrsta = 'profil' and target_id = i.user_id and reporter_id = v_uid for update;
  if v_stara.id is not null and (v_stara.stanje = 'otvorena' or v_stara.snimka is not distinct from v_sn) then
    return jsonb_build_object('ok', true, 'nova', false);
  end if;
  if public._mreza_prijava_danas(v_uid) >= 20 then
    raise exception 'prijava_limit: najviše 20 prijava u 24 sata' using errcode = '53400';
  end if;
  if v_stara.id is not null then
    update public.community_text_reports
       set stanje = 'otvorena', razlog = p_razlog, napomena = v_nap, snimka = v_sn, created_at = now() where id = v_stara.id;
  else
    insert into public.community_text_reports (vrsta, target_id, reporter_id, razlog, napomena, snimka)
    values ('profil', i.user_id, v_uid, p_razlog, v_nap, v_sn);
  end if;
  return jsonb_build_object('ok', true, 'nova', true);
end $$;

-- ── ADMINISTRATOR ────────────────────────────────────────────────────────────────────────
-- `prijavljeno` = najnovija snimka; `ime`/`opis` = što piše SADA. `id` je najstarija otvorena prijava tog profila.
create or replace function public.admin_prijave_profila()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', r.id, 'autor', i.handle, 'ime', i.display_name, 'opis', i.bio, 'javan', i.visibility <> 'private',
             'prijavljeno', r.snimka, 'prijava', r.n, 'razlozi', r.razlozi, 'napomene', r.napomene, 'prva', r.prva)
             order by r.n desc, r.prva)
      from (select target_id, min(id) id, count(*) n, min(created_at) prva,
                   (array_agg(snimka order by created_at desc))[1] snimka,
                   jsonb_agg(distinct razlog) razlozi,
                   coalesce(jsonb_agg(napomena) filter (where napomena is not null), '[]'::jsonb) napomene
              from public.community_text_reports where vrsta = 'profil' and stanje = 'otvorena' group by target_id) r
      join public.profile_identity i on i.user_id = r.target_id), '[]'::jsonb);
end $$;

drop function if exists public.admin_rijesi_profil(bigint, text, text);
create or replace function public.admin_rijesi_profil(p_prijava bigint, p_odluka text, p_vidio jsonb, p_razlog text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_raz text := nullif(btrim(coalesce(p_razlog, '')), ''); v_cilj uuid; v_n integer; i public.profile_identity;
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if p_odluka is null or p_odluka not in ('ukloni', 'ostavi') or p_vidio is null then raise exception 'neispravno' using errcode = '22023'; end if;
  if (p_odluka = 'ukloni' and (v_raz is null or char_length(v_raz) < 10)) or char_length(coalesce(v_raz, '')) > 500 then
    raise exception 'razlog_obavezan: obrazloženje od 10 do 500 znakova' using errcode = '22023';
  end if;
  -- samo OTVORENA: popis otvoren u drugoj kartici ne smije ukloniti tekst koji je već pregledan i ostavljen
  select target_id into v_cilj from public.community_text_reports where id = p_prijava and vrsta = 'profil' and stanje = 'otvorena';
  if not found then raise exception 'prijava_nema' using errcode = 'P0002'; end if;
  select * into i from public.profile_identity where user_id = v_cilj for update;
  -- ponovno poslije brave: drugi administrator ju je u međuvremenu mogao riješiti
  if not found or not exists (select 1 from public.community_text_reports where id = p_prijava and stanje = 'otvorena') then
    raise exception 'prijava_nema' using errcode = 'P0002';
  end if;
  if (p_vidio ->> 'ime') is distinct from i.display_name or (p_vidio ->> 'opis') is distinct from i.bio then
    raise exception 'profil_promijenjen: ime ili opis su se u međuvremenu promijenili' using errcode = '55000';
  end if;

  if p_odluka = 'ukloni' then
    update public.profile_identity
       set display_name = null, bio = null, identity_blocked_until = now() + interval '30 days', identity_razlog = v_raz
     where user_id = v_cilj;
  end if;
  update public.community_text_reports
     set stanje = case when p_odluka = 'ukloni' then 'prihvacena' else 'odbacena' end,
         snimka = case when p_odluka = 'ukloni' then null else jsonb_build_object('ime', i.display_name, 'opis', i.bio) end
   where vrsta = 'profil' and target_id = v_cilj and stanje = 'otvorena';
  get diagnostics v_n = row_count;
  -- u zapis NE ide uklonjeni tekst: `mod_actions` nadživi račun, a ime je osobni podatak
  insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, reason, detail)
  values (auth.uid(), case when p_odluka = 'ukloni' then 'profile_text_removed' else 'reports_dismissed' end, v_cilj, 'profile',
          p_prijava::text, v_raz, jsonb_build_object('prijava', v_n));
  return jsonb_build_object('ok', true, 'prijava', v_n);
end $$;

revoke execute on function public.prijavi_profil(text, text, text) from public, anon;
revoke execute on function public.admin_prijave_profila() from public, anon;
revoke execute on function public.admin_rijesi_profil(bigint, text, jsonb, text) from public, anon;
grant  execute on function public.prijavi_profil(text, text, text) to authenticated;
grant  execute on function public.admin_prijave_profila() to authenticated;
grant  execute on function public.admin_rijesi_profil(bigint, text, jsonb, text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.prijavi_profil(text, text, text), public.admin_prijave_profila(),
      public.admin_rijesi_profil(bigint, text, jsonb, text) from mcp_klijent;
  end if;
end $$;
