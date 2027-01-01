-- =====================================================
-- MREŽA M5 — PRAĆENJE I BLOKIRANJE (predmeti i ljudi; tok „Pratim" čita `pocetna_popis`, w1)
-- Plan: docs/plan/MREZA.md §5 · POSLIJE m2, m3 i m4, a PRIJE w1-pocetna.sql (koja zove `_mreza_pratim`)
-- Idempotentno: smije se pustiti više puta.
--
-- ── ŠTO DONOSI ──────────────────────────────────────────────────────────────────────────
--   `community_follows_subjects`  tko prati koji predmet
--   `community_follows_people`    tko prati koga
--   (`community_blocks` i `_mreza_skriven` stoje u m2-objave.sql: čita ih svaki popis mreže)
--   RPC (samo prijavljen): `prati_predmet` · `prati_osobu` · `blokiraj` · `moje_pracenje` · `profil_odnos`
--
-- ── MODEL (odluke; mijenjaju se samo uz razlog) ─────────────────────────────────────────
--   • OSOBA JE NADIMAK, i prema unutra i prema van; nijedan odgovor ne nosi tuđi `user_id`.
--   • PRATI SE SAMO PROFIL KOJI NIJE PRIVATAN. Odobrenja nema, pa privatan profil naprosto odbija. Tko profil
--     učini privatnim, svojim pratiteljima ispadne iz toka; vrati li ga, praćenje opet vrijedi (red ostaje).
--   • PRAĆENJE JE PRIVATNO: nitko ne vidi tko ga prati ni koliko ih je. Obavijesti o pratitelju nema.
--   • BLOKIRANJE vrijedi u JEDNOM smjeru za čitanje: blokirani nestaje onome tko ga je blokirao (popisi, tok, niti).
--     Obrnuto se ne skriva: sadržaj je javan i gostu, pa bi skrivanje bilo prividno. U pisanju blokirani ne smije
--     komentirati objave i rasprave te osobe ni odgovarati na njezine komentare. Blokiranje prekida samo MOJE praćenje.
--   • BLOKIRANOM SE NE GOVORI: njegovo praćenje, popis, profil i gumbi rade kao prije (sadržaj je ionako javan). Jedini
--     znak je odbijen komentar (`komentar_nedostupan`), i to svjesno: tiho progutan komentar bio bi laž piscu.
--   • Brojke (odgovori, „riješeno") su GLOBALNE i ne oduzimaju blokirane, iste su svima.
--   • Izravno otvorena objava blokiranog i dalje se čita: to je izričit klik, a popisi je ne nude.
--   • Prekinuto praćenje i odblokiranje NE brišu red odmah (`aktivan = false`): red je trag za branu učestalosti. Brana gleda
--     24 h, pa stariji završeni red briše `mreza_odnosi_pocisti` (pg_cron, jednom dnevno): ukupno najviše dva dana.
--
-- ── BRANE ───────────────────────────────────────────────────────────────────────────────
--   ljudi: 500 aktivnih, 100 novih u 24 h · blokiranih: 500 aktivnih, 100 novih u 24 h · predmeti: samo iz `community_subjects`
--   isti odnos mijenja se najviše jednom u 2 s (`odnos_prebrzo`; `*_limit` je kvota)
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Tablice: RLS uključen BEZ politika, bez grantova. Sve kroz SECURITY DEFINER, identitet samo `auth.uid()`.
--   • AI-token (`client_id` u JWT-u) ne smije ništa: `_mreza_ai_zabrana()` je prvi redak SVAKOG RPC-a.
--   • Brisanje računa nosi sve redove, u oba smjera (`on delete cascade`).
-- =====================================================

-- ── TABLICE ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.community_follows_subjects (
    user_id    uuid not null references auth.users(id) on delete cascade,
    subject_id text not null references public.community_subjects(subject_id),
    aktivan    boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    primary key (user_id, subject_id)
);
alter table public.community_follows_subjects enable row level security;
revoke all on public.community_follows_subjects from public, anon, authenticated;

create table if not exists public.community_follows_people (
    follower_id uuid not null references auth.users(id) on delete cascade,
    followed_id uuid not null references auth.users(id) on delete cascade,
    aktivan     boolean not null default true,
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now(),
    primary key (follower_id, followed_id),
    constraint community_follows_people_sebe_chk check (follower_id <> followed_id)
);
alter table public.community_follows_people enable row level security;
revoke all on public.community_follows_people from public, anon, authenticated;
create index if not exists community_follows_people_followed_idx on public.community_follows_people (followed_id) where aktivan;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_follows_subjects, public.community_follows_people, public.community_blocks from mcp_klijent;
  end if;
end $$;

-- ── POMOĆNE (nitko ih ne zove izravno) ───────────────────────────────────────────────────
-- Ulazi li stavka u tok „Pratim": praćen predmet, ili praćen autor čiji profil nije privatan.
create or replace function public._mreza_pratim(p_uid uuid, p_subject text, p_autor uuid)
returns boolean language sql stable set search_path = public, pg_temp
as $$
  select exists (select 1 from public.community_follows_subjects s
                  where s.user_id = p_uid and s.subject_id = p_subject and s.aktivan)
      or exists (select 1 from public.community_follows_people f
                   join public.profile_identity i on i.user_id = f.followed_id
                  where f.follower_id = p_uid and f.followed_id = p_autor and f.aktivan and i.visibility <> 'private')
$$;
revoke execute on function public._mreza_pratim(uuid, text, uuid) from public, anon, authenticated;

-- Nadimak → račun. Oblik se provjerava prije upita, kao u `profil_javni`.
create or replace function public._mreza_osoba(p_handle text)
returns public.profile_identity language plpgsql stable set search_path = public, pg_temp
as $$
declare v_h text := lower(btrim(coalesce(p_handle, ''))); i public.profile_identity;
begin
  if v_h !~ '^[a-z0-9_]{3,20}$' then raise exception 'profil_nema' using errcode = 'P0002'; end if;
  select * into i from public.profile_identity where handle = v_h;
  if not found then raise exception 'profil_nema' using errcode = 'P0002'; end if;
  return i;
end $$;
revoke execute on function public._mreza_osoba(text) from public, anon, authenticated;

-- ── PRATI PREDMET ────────────────────────────────────────────────────────────────────────
create or replace function public.prati_predmet(p_subject text, p_prati boolean)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_stari public.community_follows_subjects;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_prati is null then raise exception 'neispravno' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('mreza_odnos:' || v_uid::text, 0));
  -- `for update`: čišćenje ne smije obrisati red koji upravo oživljavamo (praćenje bi se izgubilo uz potvrdan odgovor)
  select * into v_stari from public.community_follows_subjects where user_id = v_uid and subject_id = p_subject for update;
  if not found then
    if p_prati then insert into public.community_follows_subjects (user_id, subject_id) values (v_uid, p_subject); end if;
  elsif v_stari.aktivan is distinct from p_prati then
    if v_stari.updated_at > now() - interval '2 seconds' then
      raise exception 'odnos_prebrzo: pričekaj trenutak' using errcode = '53400';
    end if;
    update public.community_follows_subjects set aktivan = p_prati, updated_at = now()
     where user_id = v_uid and subject_id = p_subject;
  end if;
  return jsonb_build_object('predmet', p_subject, 'pratim', p_prati);
end $$;

-- ── PRATI OSOBU ──────────────────────────────────────────────────────────────────────────
create or replace function public.prati_osobu(p_handle text, p_prati boolean)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); i public.profile_identity; v_stari public.community_follows_people; v_ima boolean;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_prati is null then raise exception 'neispravno' using errcode = '22023'; end if;
  i := public._mreza_osoba(p_handle);
  if i.user_id = v_uid then raise exception 'odnos_sebe' using errcode = '22023'; end if;

  perform pg_advisory_xact_lock(hashtextextended('mreza_odnos:' || v_uid::text, 0));
  select * into v_stari from public.community_follows_people where follower_id = v_uid and followed_id = i.user_id for update;
  v_ima := found;
  if p_prati and not (v_ima and v_stari.aktivan) then
    -- njezinu blokadu ovdje NE spominji: odbijanje bi je otkrilo (zaglavlje)
    if i.visibility = 'private' or public._mreza_skriven(v_uid, i.user_id) then
      raise exception 'pracenje_nedostupno' using errcode = '42501';
    end if;
    if (select count(*) from public.community_follows_people where follower_id = v_uid and aktivan) >= 500
       or (not v_ima and (select count(*) from public.community_follows_people
                           where follower_id = v_uid and created_at > now() - interval '24 hours') >= 100) then
      raise exception 'pracenje_limit: najviše 500 ljudi, 100 novih u 24 sata' using errcode = '53400';
    end if;
  end if;
  if not v_ima then
    if p_prati then insert into public.community_follows_people (follower_id, followed_id) values (v_uid, i.user_id); end if;
  elsif v_stari.aktivan is distinct from p_prati then
    if v_stari.updated_at > now() - interval '2 seconds' then
      raise exception 'odnos_prebrzo: pričekaj trenutak' using errcode = '53400';
    end if;
    update public.community_follows_people set aktivan = p_prati, updated_at = now()
     where follower_id = v_uid and followed_id = i.user_id;
  end if;
  return jsonb_build_object('nadimak', i.handle, 'pratim', p_prati);
end $$;

-- ── BLOKIRAJ ─────────────────────────────────────────────────────────────────────────────
create or replace function public.blokiraj(p_handle text, p_blokiraj boolean)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); i public.profile_identity; v_stari public.community_blocks; v_ima boolean;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_blokiraj is null then raise exception 'neispravno' using errcode = '22023'; end if;
  i := public._mreza_osoba(p_handle);
  if i.user_id = v_uid then raise exception 'odnos_sebe' using errcode = '22023'; end if;

  perform pg_advisory_xact_lock(hashtextextended('mreza_odnos:' || v_uid::text, 0));
  select * into v_stari from public.community_blocks where blocker_id = v_uid and blocked_id = i.user_id for update;
  v_ima := found;
  if p_blokiraj and not (v_ima and v_stari.aktivan) then
    if (select count(*) from public.community_blocks where blocker_id = v_uid and aktivan) >= 500
       or (not v_ima and (select count(*) from public.community_blocks
                           where blocker_id = v_uid and created_at > now() - interval '24 hours') >= 100) then
      raise exception 'blokiranje_limit: najviše 500 ljudi, 100 novih u 24 sata' using errcode = '53400';
    end if;
  end if;
  if not v_ima then
    if p_blokiraj then insert into public.community_blocks (blocker_id, blocked_id) values (v_uid, i.user_id); end if;
  elsif v_stari.aktivan is distinct from p_blokiraj then
    -- razmak čuva samo ODBLOKIRANJE: zaštita se nikad ne odgađa
    if not p_blokiraj and v_stari.updated_at > now() - interval '2 seconds' then
      raise exception 'odnos_prebrzo: pričekaj trenutak' using errcode = '53400';
    end if;
    update public.community_blocks set aktivan = p_blokiraj, updated_at = now()
     where blocker_id = v_uid and blocked_id = i.user_id;
  end if;
  if p_blokiraj then
    update public.community_follows_people set aktivan = false, updated_at = now()
     where aktivan and follower_id = v_uid and followed_id = i.user_id;   -- njegovo praćenje ostaje: nestanak bi mu odao blokadu
  end if;
  return jsonb_build_object('nadimak', i.handle, 'blokiran', p_blokiraj);
end $$;

-- ── MOJE PRAĆENJE: što pratim i koga sam blokirao (samo ja) ──────────────────────────────
create or replace function public.moje_pracenje()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  return jsonb_build_object(
    'predmeti', coalesce((select jsonb_agg(s.subject_id order by s.subject_id)
                            from public.community_follows_subjects s where s.user_id = v_uid and s.aktivan), '[]'::jsonb),
    -- `privatan`: prati se, ali mu objave trenutačno ne ulaze u tok
    'osobe', coalesce((select jsonb_agg(jsonb_build_object('nadimak', i.handle, 'privatan', i.visibility = 'private') order by i.handle)
                         from public.community_follows_people f join public.profile_identity i on i.user_id = f.followed_id
                        where f.follower_id = v_uid and f.aktivan and i.handle is not null), '[]'::jsonb),
    'blokirani', coalesce((select jsonb_agg(i.handle order by i.handle)
                             from public.community_blocks b join public.profile_identity i on i.user_id = b.blocked_id
                            where b.blocker_id = v_uid and b.aktivan and i.handle is not null), '[]'::jsonb));
end $$;

-- ── MOJ ODNOS PREMA PROFILU (gumbi na `#/u/<nadimak>`) ───────────────────────────────────
-- Ovisi samo o vidljivosti profila i o MOJOJ blokadi; da je ta osoba blokirala mene, odavde se ne vidi.
create or replace function public.profil_odnos(p_handle text)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); i public.profile_identity; v_moj boolean;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  i := public._mreza_osoba(p_handle);
  v_moj := i.user_id = v_uid;
  return jsonb_build_object(
    'nadimak', i.handle, 'moj', v_moj,
    'pratim', exists (select 1 from public.community_follows_people f
                       where f.follower_id = v_uid and f.followed_id = i.user_id and f.aktivan),
    'blokiran', public._mreza_skriven(v_uid, i.user_id),
    'moze_pratiti', not v_moj and i.visibility <> 'private' and not public._mreza_skriven(v_uid, i.user_id));
end $$;

-- ── BLOKIRANI NE PIŠE POD TUĐIM ──────────────────────────────────────────────────────────
-- Okidač, a ne izmjena `komentiraj`: vrijedi za svaki budući put upisa. `for share` nije potreban: komentar poslan
-- u istom trenutku kad i blokada smije proći, a čitatelju je svejedno skriven.
create or replace function public._mreza_blokiran_ne_pise()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$ begin
  if exists (
    select 1 from public.community_blocks b
     where b.blocked_id = new.author_id and b.aktivan
       and b.blocker_id in (
         select p.author_id from public.community_posts p where p.id = new.post_id
         union all select t.author_id from public.community_threads t where t.id = new.thread_id
         union all select c.author_id from public.community_comments c where c.id = new.parent_id)) then
    raise exception 'komentar_nedostupan: ovdje ne možeš komentirati' using errcode = '42501';
  end if;
  return new;
end $$;
revoke execute on function public._mreza_blokiran_ne_pise() from public, anon, authenticated;
drop trigger if exists community_comments_blokiran on public.community_comments;
create trigger community_comments_blokiran before insert on public.community_comments
    for each row execute function public._mreza_blokiran_ne_pise();

-- ── ČIŠĆENJE ZAVRŠENIH ODNOSA (pg_cron; `service_role` ga smije zvati da se može izmjeriti) ─
create or replace function public.mreza_odnosi_pocisti()
returns integer language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_n integer; v_uk integer := 0;
begin
  delete from public.community_follows_subjects where not aktivan and updated_at < now() - interval '24 hours';
  get diagnostics v_n = row_count; v_uk := v_uk + v_n;
  delete from public.community_follows_people where not aktivan and updated_at < now() - interval '24 hours';
  get diagnostics v_n = row_count; v_uk := v_uk + v_n;
  delete from public.community_blocks where not aktivan and updated_at < now() - interval '24 hours';
  get diagnostics v_n = row_count; v_uk := v_uk + v_n;
  -- povučena oznaka „korisno" (M3): brana od 200 na dan broji `created_at`, a taj nikad nije noviji od `updated_at`
  delete from public.community_votes where not aktivan and updated_at < now() - interval '24 hours';
  get diagnostics v_n = row_count; v_uk := v_uk + v_n;
  return v_uk;
end $$;
revoke execute on function public.mreza_odnosi_pocisti() from public, anon, authenticated;
grant  execute on function public.mreza_odnosi_pocisti() to service_role;

select cron.unschedule(jobname) from cron.job where jobname = 'mreza-odnosi-pocisti';
select cron.schedule('mreza-odnosi-pocisti', '20 3 * * *', 'select public.mreza_odnosi_pocisti()');

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.prati_predmet(text, boolean) from public, anon;
revoke execute on function public.prati_osobu(text, boolean) from public, anon;
revoke execute on function public.blokiraj(text, boolean) from public, anon;
revoke execute on function public.moje_pracenje() from public, anon;
revoke execute on function public.profil_odnos(text) from public, anon;
grant  execute on function public.prati_predmet(text, boolean) to authenticated;
grant  execute on function public.prati_osobu(text, boolean) to authenticated;
grant  execute on function public.blokiraj(text, boolean) to authenticated;
grant  execute on function public.moje_pracenje() to authenticated;
grant  execute on function public.profil_odnos(text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.prati_predmet(text, boolean), public.prati_osobu(text, boolean),
      public.blokiraj(text, boolean), public.moje_pracenje(), public.profil_odnos(text) from mcp_klijent;
  end if;
end $$;
