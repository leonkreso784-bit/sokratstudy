-- =====================================================
-- MREŽA — PREKIDAČ (MREZA.md §8, red 3)
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), ZADNJE od svih datoteka mreže. Idempotentno, additivno.
--
-- ZAŠTO: bez njega se mreža gasi samo vraćanjem koda, a i tada RPC-ovi u bazi ostaju otvoreni.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   radi       sve radi
--   citanje    čita se sve; ne može se ništa novo: objava, nova verzija, slike, rasprava, komentar, „korisno", spremanje, praćenje,
--              prihvaćanje odgovora
--   zatvoreno  uz to nitko osim administratora ne čita objave, rasprave, komentare, profile, Početnu ni popis obavijesti
--   • U SVAKOM stanju rade: prijava sadržaja, blokiranje, povlačenje svoga, prestanak praćenja, moderacija, brisanje računa.
--     Gašenje je za nevolju, a tada to mora raditi.
--   • UPISE čuvaju okidači na tablicama, ne funkcije: i RPC napisan poslije ovoga staje na istom mjestu.
--     Nova tablica u koju korisnik piše mora na popis dolje (`npm run test:mreza-prekidac` pada dok se ne razvrsta).
--   • ČITANJE čuva `_mreza_citanje()` na početku svake javne funkcije. Bez ove datoteke ona ne postoji, pa čitanje pada
--     s greškom: krivi redoslijed primjene zatvara mrežu, ne otvara je.
--     Nova funkcija koja čita tablice mreže mora je zvati ili biti imenovan izuzetak (isti test).
--   • Nadimak, ime i opis profila NISU pod prekidačem: trebaju i igri, a u zatvorenoj mreži ih `profil_javni` ne pokazuje.
--   • Nema li retka sa stanjem, mreža je zatvorena.
--   • Svaka promjena ostaje u `mod_actions`.
-- NE ZATVARA: slike objava (javni bucket: tko ima točnu adresu i dalje je otvori) ni gradivo već spremljeno na police.
-- Bez aplikacije, iz SQL Editora: update public.community_switch set stanje = 'zatvoreno', promijenjeno = now();
-- =====================================================

create table if not exists public.community_switch (
    id           boolean primary key default true check (id),      -- točno jedan red
    stanje       text not null default 'radi' check (stanje in ('radi', 'citanje', 'zatvoreno')),
    promijenjeno timestamptz not null default now()
);
alter table public.community_switch enable row level security;
revoke all on public.community_switch from public, anon, authenticated;
insert into public.community_switch (id) values (true) on conflict (id) do nothing;

create or replace function public._mreza_citanje()
returns void language plpgsql stable security definer set search_path = public, pg_temp
as $$ begin
  if coalesce((select stanje from public.community_switch where id), 'zatvoreno') = 'zatvoreno' and not public.is_admin() then
    raise exception 'mreza_zatvorena: zajednice su privremeno zatvorene' using errcode = 'P0001';
  end if;
end $$;

create or replace function public._mreza_upis()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$ begin
  if coalesce((select stanje from public.community_switch where id), 'zatvoreno') <> 'radi' then
    -- 42501: samo uz poznat kôd Edge funkcije `spremi-objavu` i `objava-slike` prosljeđuju ime greške aplikaciji
    raise exception 'mreza_samo_citanje: objavljivanje je privremeno isključeno' using errcode = '42501';
  end if;
  if tg_level = 'ROW' then return new; end if;
  return null;
end $$;

do $$ declare t text; begin
  foreach t in array array['community_posts', 'community_post_keys', 'community_threads', 'community_comments', 'community_votes',
                           'community_saves', 'community_follows_subjects', 'community_follows_people'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_prekidac', t);
    execute format('create trigger %I before insert on public.%I for each statement execute function public._mreza_upis()', t || '_prekidac', t);
  end loop;
  -- ponovno uključeno (isti red) = nova radnja; isključivanje prolazi
  foreach t in array array['community_votes', 'community_follows_subjects', 'community_follows_people'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_prekidac_opet', t);
    execute format('create trigger %I before update on public.%I for each row when (new.aktivan and not old.aktivan) execute function public._mreza_upis()', t || '_prekidac_opet', t);
  end loop;
end $$;
drop trigger if exists community_posts_prekidac_opet on public.community_posts;
create trigger community_posts_prekidac_opet before update on public.community_posts
  for each row when (new.verzija > old.verzija) execute function public._mreza_upis();
-- prihvaćen odgovor stvara obavijest; povlačenje i uklanjanje polje samo prazne, pa prolaze
drop trigger if exists community_threads_prekidac_prihvat on public.community_threads;
create trigger community_threads_prekidac_prihvat before update of prihvacen on public.community_threads
  for each row when (new.prihvacen is not null and new.prihvacen is distinct from old.prihvacen) execute function public._mreza_upis();

-- Bez argumenta samo vraća stanje.
create or replace function public.admin_mreza_prekidac(p_stanje text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare s public.community_switch;
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if p_stanje is not null then
    if p_stanje not in ('radi', 'citanje', 'zatvoreno') then raise exception 'neispravno' using errcode = '22023'; end if;
    insert into public.community_switch (id, stanje) values (true, 'zatvoreno') on conflict (id) do nothing;
    select * into s from public.community_switch where id for update;
    if s.stanje <> p_stanje then
      update public.community_switch set stanje = p_stanje, promijenjeno = now() where id;
      insert into public.mod_actions (actor_id, action, target_kind, target_id, detail)
      values (auth.uid(), 'network_switch', 'network', p_stanje, jsonb_build_object('prije', s.stanje));
    end if;
  end if;
  select * into s from public.community_switch where id;
  return jsonb_build_object('stanje', coalesce(s.stanje, 'zatvoreno'), 'promijenjeno', s.promijenjeno);
end $$;

revoke execute on function public._mreza_citanje(), public._mreza_upis() from public, anon, authenticated, service_role;
revoke execute on function public.admin_mreza_prekidac(text) from public, anon;
grant  execute on function public.admin_mreza_prekidac(text) to authenticated;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public._mreza_citanje(), public._mreza_upis(), public.admin_mreza_prekidac(text) from mcp_klijent;
  end if;
end $$;
