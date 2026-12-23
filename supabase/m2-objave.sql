-- =====================================================
-- SOKRAT STUDY — MREŽA M2 (2/1 + 2/2 + baza za 2/5): OBJAVA MATERIJALA U ZAJEDNICU PREDMETA I MODERACIJA
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE f1-nodes.sql, f6-sadrzaj.sql
-- (`_provjeri_sadrzaj`), f2-temelj-mreze.sql (`handle`), f4-admin.sql (`is_admin`) i
-- g5c-moderacija-nadimka.sql (`mod_actions`). Idempotentno, additivno. Plan: docs/plan/MREZA.md §4, ADR-052.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   • Objava je SNIMKA: `objavi_materijal` kopira `node_content.payload` u red objave. Autor dalje uređuje
--     svoj materijal privatno; javno se mijenja tek kad objavi ponovno (ista objava, `verzija` + 1).
--     Moderacija zato gleda točno ono što je javno.
--   • Zajednica = predmet iz kataloga. Katalog živi u `data/catalog.js`, a baza ga ne zna cijelog
--     (`subject_content` nosi samo migrirane predmete), pa popis drži `community_subjects`; puni ga
--     `scripts/mreza-zajednice.js` servisnim ključem. Polica ostaje slobodna (ADR-024/025): veza s
--     katalogom je na OBJAVI, ne na materijalu.
--   • Objavljuje ČOVJEK: AI-token (claim `client_id`) je odbijen u svakoj funkciji (ADR-038, ADR-052 t.3).
--   • Autor je prema van samo `handle`. Nijedan odgovor ne nosi tuđi `user_id`.
--
-- ── SLIKE: NE KOPIRAJU SE, NEGO SE ČITANJE OTVARA DOK JE OBJAVA ŽIVA (cigla 2/2) ────────
--   Plan je predviđao kopiranje u zaseban javni bucket. Odbačeno: tražilo bi Edge funkciju sa
--   `service_role`-om, drugu kopiju svake slike i još jedan bucket koji brisanje računa mora čistiti
--   (bucket izvan `PERSONAL_BUCKETS` = javno siroče, izmjereno 13.09.). Umjesto toga `node-images` ostaje
--   PRIVATAN, a jedna dodatna SELECT-politika pušta čitanje (potpisani URL) točno onih objekata koje nosi
--   ŽIVA objava (`community_post_images`).
--     ➕ povlačenje i uklanjanje gase pristup isti čas; brisanje računa ne treba ništa novo;
--     ➖ slika NIJE dio snimke: obriše li je autor iz svog materijala, nestaje i iz objave;
--     ➖ putanja slike nosi autorov `user_id` (`<uid>/<materijal>/<datoteka>`), pa ga čitatelj objave SA
--        SLIKOM vidi. To je JEDINA iznimka od pravila „nijedan odgovor ne nosi tuđi user_id". Id nije
--        vjerodajnica (svaki upis ide kroz `auth.uid()`), a autor je ionako javan nadimkom.
--   Objava smije nositi SAMO slike iz autorovog prefiksa koje postoje u Storageu (najviše 40): bez toga bi
--   autor upisao tuđu putanju i natjerao nas da tuđu privatnu sliku otvorimo svima.
--
-- ── VANJSKE POVEZNICE ───────────────────────────────────────────────────────────────────
--   Shema ih pušta. Objava nosi zastavicu `ima_poveznice`; klijent ih u javnoj snimci crta kao tekst.
--   Račun mlađi od 7 dana s poveznicama ne objavljuje uopće. „Vanjska" je SVAKA adresa koja nije `#sidro`
--   ni `/put` na našoj stranici — dakle i `//host` i `\\host`, koje preglednik čita kao drugu stranicu
--   (prva verzija je tražila shemu `xxx:` i te dvije propuštala; našao `test:mreza-objava`).
--
-- ── BRANE (u bazi, klijent ih ne može zaobići) ──────────────────────────────────────────
--   objave: 5 novih u 24 h (račun mlađi od 7 dana: 1) · ponovna objava iste najranije poslije 60 s
--   prijave: 20 u 24 h · jedna po korisniku i objavi · vlastita objava se ne prijavljuje
--   zabrana objavljivanja (`community_bans`) vrijedi za objavu, ne za čitanje ni prijavu
--   materijal čiju je objavu uklonio administrator ne objavljuje se ponovno (`objava_uklonjena`)
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Sve tablice: RLS uključen BEZ politika, bez grantova. Čitanje i upis samo kroz funkcije ispod.
--   • Sve funkcije SECURITY DEFINER, `search_path = public, pg_temp`, identitet isključivo `auth.uid()`.
--   • Javno čitanje (`zajednica_popis`, `objava_citaj`) smije i `anon`; sve ostalo samo `authenticated`.
--   • Uklonjenu objavu (i razlog) vidi samo njezin autor; povučena gubi sadržaj (`payload = '{}'`).
--     Uklonjena ZADRŽAVA sadržaj (dokaz moderacije) i autor je ne može povući; nestaje s računom.
--   • `_mreza_slika_javna` moraju smjeti izvršiti `anon` i `authenticated`: politiku izvršava pozivatelj
--     (isti razlog zbog kojeg se `is_admin()` ne revokea). Vraća samo da/ne za putanju koju već moraš znati.
--   • Brisanje računa: objave, prijave i zabrana idu s korisnikom (`on delete cascade`); zapis moderacije
--     ostaje bez osobe (`set null`). FK bez `on delete` je već jednom srušio brisanje računa.
--   • Svaka moderacijska radnja piše `mod_actions`.
-- =====================================================

-- 1) zajednice = predmeti kataloga
create table if not exists public.community_subjects (
    subject_id text primary key check (subject_id ~ '^[a-z0-9][a-z0-9-]{1,59}$'),
    created_at timestamptz not null default now()
);
alter table public.community_subjects enable row level security;
revoke all on public.community_subjects from public, anon, authenticated;

-- 2) objave
create table if not exists public.community_posts (
    id            uuid primary key default gen_random_uuid(),
    subject_id    text not null references public.community_subjects(subject_id),
    author_id     uuid not null references auth.users(id) on delete cascade,
    node_id       uuid references public.nodes(id) on delete set null,
    naslov        text not null check (char_length(naslov) between 1 and 120),
    opis          text check (opis is null or char_length(opis) <= 300),
    payload       jsonb not null,
    brojke        jsonb not null default '{}'::jsonb,
    ima_poveznice boolean not null default false,
    stanje        text not null default 'ziva' check (stanje in ('ziva', 'povucena', 'uklonjena')),
    razlog        text check (razlog is null or char_length(razlog) <= 500),
    verzija       integer not null default 1,
    created_at    timestamptz not null default now(),
    updated_at    timestamptz not null default now()
);
alter table public.community_posts enable row level security;
revoke all on public.community_posts from public, anon, authenticated;
-- jedan materijal = najviše jedna ŽIVA objava (ponovna objava je nova verzija iste)
create unique index if not exists community_posts_node_ziva_uidx on public.community_posts (node_id) where stanje = 'ziva';
create index if not exists community_posts_popis_idx  on public.community_posts (subject_id, created_at desc) where stanje = 'ziva';
create index if not exists community_posts_author_idx on public.community_posts (author_id, created_at desc);

-- 3) prijave
create table if not exists public.community_reports (
    id          bigint generated always as identity primary key,
    post_id     uuid not null references public.community_posts(id) on delete cascade,
    reporter_id uuid not null references auth.users(id) on delete cascade,
    razlog      text not null check (razlog in ('autorska_prava', 'netocno', 'spam', 'uvredljivo', 'ostalo')),
    napomena    text check (napomena is null or char_length(napomena) <= 300),
    stanje      text not null default 'otvorena' check (stanje in ('otvorena', 'prihvacena', 'odbacena')),
    created_at  timestamptz not null default now(),
    unique (post_id, reporter_id)
);
alter table public.community_reports enable row level security;
revoke all on public.community_reports from public, anon, authenticated;
create index if not exists community_reports_otvorene_idx on public.community_reports (post_id) where stanje = 'otvorena';
create index if not exists community_reports_reporter_idx on public.community_reports (reporter_id, created_at desc);

-- 4) zabrana objavljivanja
create table if not exists public.community_bans (
    user_id    uuid primary key references auth.users(id) on delete cascade,
    until      timestamptz not null,
    created_at timestamptz not null default now()
);
alter table public.community_bans enable row level security;
revoke all on public.community_bans from public, anon, authenticated;

-- 5) slike koje nosi objava (redak postoji samo dok je objava živa)
create table if not exists public.community_post_images (
    post_id uuid not null references public.community_posts(id) on delete cascade,
    path    text not null check (char_length(path) <= 200),
    primary key (post_id, path)
);
alter table public.community_post_images enable row level security;
revoke all on public.community_post_images from public, anon, authenticated;
create index if not exists community_post_images_path_idx on public.community_post_images (path);

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_subjects, public.community_posts, public.community_reports,
      public.community_bans, public.community_post_images from mcp_klijent;
  end if;
end $$;

-- ── pomoćne (nitko ih ne zove izravno) ───────────────────────────────────────────────────
create or replace function public._mreza_ai_zabrana()
returns void language plpgsql stable set search_path = public, pg_temp
as $$ begin
  if coalesce(auth.jwt() ->> 'client_id', '') <> '' then
    raise exception 'mreza_zabranjeno: mreža nije dostupna AI-tokenu' using errcode = '42501';
  end if;
end $$;
revoke execute on function public._mreza_ai_zabrana() from public, anon, authenticated;

-- Što snimka sadrži: broj lekcija i stavki po vrsti. Lekcija = ključ čija je vrijednost objekt
-- (`schemaVersion` na vrhu je broj i ne broji se).
create or replace function public._mreza_brojke(p jsonb)
returns jsonb language sql immutable set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'lekcija', count(*),
    'kartica', coalesce(sum(case when jsonb_typeof(l.value -> 'flashcards') = 'array' then jsonb_array_length(l.value -> 'flashcards') else 0 end), 0),
    'pitanja', coalesce(sum(case when jsonb_typeof(l.value -> 'quiz') = 'array' then jsonb_array_length(l.value -> 'quiz') else 0 end), 0),
    'dopuna',  coalesce(sum(case when jsonb_typeof(l.value -> 'fillBlanks') = 'array' then jsonb_array_length(l.value -> 'fillBlanks') else 0 end), 0),
    'blokova', coalesce(sum(case when jsonb_typeof(l.value #> '{learn,blocks}') = 'array' then jsonb_array_length(l.value #> '{learn,blocks}') else 0 end), 0))
    from jsonb_each(coalesce(p, '{}'::jsonb)) l
   where jsonb_typeof(l.value) = 'object'
$$;
revoke execute on function public._mreza_brojke(jsonb) from public, anon, authenticated;

create or replace function public._mreza_objava_van(p public.community_posts, p_handle text, p_uid uuid)
returns jsonb language sql stable set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'id', p.id, 'predmet', p.subject_id, 'naslov', p.naslov, 'opis', p.opis, 'autor', p_handle,
    'brojke', p.brojke, 'ima_poveznice', p.ima_poveznice, 'verzija', p.verzija,
    'objavljeno', p.created_at, 'izmijenjeno', p.updated_at,
    'moja', (p_uid is not null and p.author_id = p_uid))
$$;
revoke execute on function public._mreza_objava_van(public.community_posts, text, uuid) from public, anon, authenticated;

-- Ima li snimka ijednu poveznicu koja vodi izvan naše stranice. Unutarnje su samo `#sidro` i `/put`
-- (ali ne `//host` ni `/\host`); sve ostalo, uključujući adresu bez sheme, računa se kao vanjsko.
create or replace function public._mreza_vanjske_poveznice(p jsonb)
returns boolean language sql immutable set search_path = public, pg_temp
as $$
  select exists (
    select 1 from jsonb_path_query(coalesce(p, '{}'::jsonb), 'lax $.**.href') h
     where jsonb_typeof(h) = 'string' and (h #>> '{}') !~ '^(#|/([^/\\]|$))')
$$;
revoke execute on function public._mreza_vanjske_poveznice(jsonb) from public, anon, authenticated;

-- Sve `node-img:` putanje u payloadu (dubinski; oblik stavke provodi shema).
create or replace function public._mreza_slike(p jsonb)
returns setof text language sql immutable set search_path = public, pg_temp
as $$
  select distinct substr(v #>> '{}', 10)
    from jsonb_path_query(coalesce(p, '{}'::jsonb), 'lax $.** ? (@.type() == "string")') v
   where (v #>> '{}') like 'node-img:%'
$$;
revoke execute on function public._mreza_slike(jsonb) from public, anon, authenticated;

-- Upiši slike objave (zamijeni stare). Baca `objava_slike` ako ijedna nije autorova ili ne postoji.
create or replace function public._mreza_upisi_slike(p_post uuid, p_autor uuid, p_payload jsonb)
returns integer language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_putanje text[]; v_n integer;
begin
  select coalesce(array_agg(s), '{}') into v_putanje from public._mreza_slike(p_payload) s;
  v_n := coalesce(array_length(v_putanje, 1), 0);
  if v_n > 40 then raise exception 'objava_slike: najviše 40 slika po objavi' using errcode = '22023'; end if;
  if exists (select 1 from unnest(v_putanje) s where s not like p_autor::text || '/%') then
    raise exception 'objava_slike: slika nije iz tvog materijala' using errcode = '42501';
  end if;
  if exists (select 1 from unnest(v_putanje) s
              where not exists (select 1 from storage.objects o where o.bucket_id = 'node-images' and o.name = s)) then
    raise exception 'objava_slike: slika više ne postoji, ukloni je iz materijala' using errcode = '22023';
  end if;
  delete from public.community_post_images where post_id = p_post;
  insert into public.community_post_images (post_id, path) select p_post, s from unnest(v_putanje) s;
  return v_n;
end $$;
revoke execute on function public._mreza_upisi_slike(uuid, uuid, jsonb) from public, anon, authenticated;

-- Smije li se objekt čitati jer ga nosi živa objava. Zove je politika niže.
create or replace function public._mreza_slika_javna(p_name text)
returns boolean language sql stable security definer set search_path = public, pg_temp
as $$
  select exists (select 1 from public.community_post_images i
                   join public.community_posts p on p.id = i.post_id
                  where i.path = p_name and p.stanje = 'ziva')
$$;
revoke execute on function public._mreza_slika_javna(text) from public;
grant  execute on function public._mreza_slika_javna(text) to anon, authenticated;

drop policy if exists "node-images ziva objava read" on storage.objects;
create policy "node-images ziva objava read"
    on storage.objects for select
    to anon, authenticated
    using (bucket_id = 'node-images' and public._mreza_slika_javna(name));

-- ── OBJAVI (nova objava ili nova verzija postojeće žive objave istog materijala) ─────────
create or replace function public.objavi_materijal(p_node uuid, p_subject text, p_opis text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid     uuid := auth.uid();
  v_opis    text := nullif(btrim(coalesce(p_opis, '')), '');
  v_handle  text;
  v_starost interval;
  n         public.nodes;
  v_payload jsonb;
  v_brojke  jsonb;
  v_veze    boolean;
  v_post    public.community_posts;
  v_danas   integer;
  v_granica integer;
begin
  perform public._mreza_ai_zabrana();
  n := public._node_own(p_node);                       -- auth_required · node_denied · node_deleted
  if n.kind <> 'study' then raise exception 'objava_nije_materijal: objavljuje se samo materijal' using errcode = '22023'; end if;
  if v_opis is not null and char_length(v_opis) > 300 then raise exception 'objava_opis: najviše 300 znakova' using errcode = '22023'; end if;

  select handle into v_handle from public.profile_identity where user_id = v_uid;
  if v_handle is null then raise exception 'objava_nadimak: prvo postavi nadimak' using errcode = '42501'; end if;
  if exists (select 1 from public.community_bans b where b.user_id = v_uid and b.until > now()) then
    raise exception 'objava_zabrana: objavljivanje ti je privremeno onemogućeno' using errcode = '42501';
  end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;

  if exists (select 1 from public.community_posts x where x.node_id = p_node and x.stanje = 'uklonjena') then
    raise exception 'objava_uklonjena: objavu ovog materijala uklonio je administrator' using errcode = '42501';
  end if;

  select payload into v_payload from public.node_content where node_id = p_node;
  -- Praznina PRIJE profila: tek stvoren materijal nosi `{}`, a profil bi ga odbio nerazumljivom porukom.
  if v_payload is null or jsonb_typeof(v_payload) <> 'object' then
    raise exception 'objava_prazna: materijal nema sadržaja' using errcode = '22023';
  end if;
  if octet_length(v_payload::text) > 1048576 then raise exception 'objava_prevelika: najviše 1 MB' using errcode = '54000'; end if;
  v_brojke := public._mreza_brojke(v_payload);
  if (v_brojke ->> 'kartica')::int + (v_brojke ->> 'pitanja')::int + (v_brojke ->> 'dopuna')::int + (v_brojke ->> 'blokova')::int = 0 then
    raise exception 'objava_prazna: materijal nema sadržaja' using errcode = '22023';
  end if;
  perform public._provjeri_sadrzaj(v_payload);         -- isti profil kao upis; stariji sadržaj mora proći DANAS
  v_veze := public._mreza_vanjske_poveznice(v_payload);

  select now() - u.created_at into v_starost from auth.users u where u.id = v_uid;
  if v_veze and v_starost < interval '7 days' then
    raise exception 'objava_poveznice: novi račun ne objavljuje materijal s vanjskim poveznicama' using errcode = '42501';
  end if;

  -- jedna po jedna objava istog korisnika: brane ispod broje, pa dva usporedna poziva ne smiju oba proći
  perform pg_advisory_xact_lock(hashtextextended('mreza_objava:' || v_uid::text, 0));

  select * into v_post from public.community_posts where node_id = p_node and stanje = 'ziva' for update;
  if found then
    if v_post.author_id <> v_uid then raise exception 'objava_zabranjeno' using errcode = '42501'; end if;
    if v_post.updated_at > now() - interval '60 seconds' then
      raise exception 'objava_limit: pričekaj minutu prije nove verzije' using errcode = '53400';
    end if;
    update public.community_posts
       set payload = v_payload, brojke = v_brojke, ima_poveznice = v_veze, naslov = n.name,
           opis = v_opis, subject_id = p_subject, verzija = verzija + 1, updated_at = now()
     where id = v_post.id
    returning * into v_post;
    perform public._mreza_upisi_slike(v_post.id, v_uid, v_payload);
    return jsonb_build_object('id', v_post.id, 'verzija', v_post.verzija, 'nova', false);
  end if;

  v_granica := case when v_starost < interval '7 days' then 1 else 5 end;
  select count(*) into v_danas from public.community_posts
   where author_id = v_uid and created_at > now() - interval '24 hours';
  if v_danas >= v_granica then
    raise exception 'objava_limit: najviše % objava u 24 sata', v_granica using errcode = '53400';
  end if;

  insert into public.community_posts (subject_id, author_id, node_id, naslov, opis, payload, brojke, ima_poveznice)
  values (p_subject, v_uid, p_node, n.name, v_opis, v_payload, v_brojke, v_veze)
  returning * into v_post;
  perform public._mreza_upisi_slike(v_post.id, v_uid, v_payload);
  return jsonb_build_object('id', v_post.id, 'verzija', 1, 'nova', true);
end $$;

-- ── POVUCI (autor): sadržaj nestaje, red ostaje kao trag stanja ──────────────────────────
create or replace function public.povuci_objavu(p_id uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_n integer;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  -- samo ŽIVA: uklonjena zadržava sadržaj kao dokaz moderacije, pa je autor ne može „povući"
  update public.community_posts
     set payload = '{}'::jsonb, brojke = '{}'::jsonb, opis = null, ima_poveznice = false,
         stanje = 'povucena', updated_at = now()
   where id = p_id and author_id = v_uid and stanje = 'ziva';
  get diagnostics v_n = row_count;
  if v_n = 0 then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  delete from public.community_post_images where post_id = p_id;
  -- otvorene prijave na povučenu objavu više nemaju što moderirati
  update public.community_reports set stanje = 'odbacena' where post_id = p_id and stanje = 'otvorena';
  return jsonb_build_object('ok', true);
end $$;

-- ── POPIS ZAJEDNICE (javno): 20 po stranici, bez sadržaja ────────────────────────────────
create or replace function public.zajednica_popis(p_subject text, p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_od integer := greatest(coalesce(p_offset, 0), 0); r jsonb;
begin
  perform public._mreza_ai_zabrana();
  if v_od > 10000 then raise exception 'neispravno' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  select jsonb_build_object(
    'predmet', p_subject,
    'ukupno', (select count(*) from public.community_posts where subject_id = p_subject and stanje = 'ziva'),
    'od', v_od,
    'objave', coalesce((
      select jsonb_agg(public._mreza_objava_van(p, i.handle, v_uid) order by p.created_at desc, p.id)
        from public.community_posts p
        left join public.profile_identity i on i.user_id = p.author_id
       where p.id in (select id from public.community_posts
                       where subject_id = p_subject and stanje = 'ziva'
                       order by created_at desc, id limit 20 offset v_od)), '[]'::jsonb))
    into r;
  return r;
end $$;

-- ── ČITAJ OBJAVU (javno): živa → sa sadržajem; autoru i uklonjena/povučena, bez sadržaja, s razlogom ─
create or replace function public.objava_citaj(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); p public.community_posts; v_handle text;
begin
  perform public._mreza_ai_zabrana();
  select * into p from public.community_posts where id = p_id;
  if not found or (p.stanje <> 'ziva' and (v_uid is null or p.author_id <> v_uid)) then
    raise exception 'objava_nema' using errcode = 'P0002';     -- tuđa uklonjena izgleda kao nepostojeća
  end if;
  select handle into v_handle from public.profile_identity where user_id = p.author_id;
  if p.stanje <> 'ziva' then
    return public._mreza_objava_van(p, v_handle, v_uid) || jsonb_build_object('stanje', p.stanje, 'razlog', p.razlog);
  end if;
  return public._mreza_objava_van(p, v_handle, v_uid) || jsonb_build_object('stanje', 'ziva', 'payload', p.payload);
end $$;

-- ── MOJE OBJAVE (autor vidi stanje i razlog uklanjanja) ──────────────────────────────────
create or replace function public.moje_objave()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_handle text;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  select handle into v_handle from public.profile_identity where user_id = v_uid;
  return coalesce((
    select jsonb_agg(public._mreza_objava_van(p, v_handle, v_uid)
             || jsonb_build_object('stanje', p.stanje, 'razlog', p.razlog, 'materijal', p.node_id)
             order by p.created_at desc)
      from public.community_posts p where p.author_id = v_uid), '[]'::jsonb);
end $$;

-- ── PRIJAVI ──────────────────────────────────────────────────────────────────────────────
create or replace function public.prijavi_objavu(p_id uuid, p_razlog text, p_napomena text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_autor uuid; v_nap text := nullif(btrim(coalesce(p_napomena, '')), ''); v_danas integer;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_razlog is null or p_razlog not in ('autorska_prava', 'netocno', 'spam', 'uvredljivo', 'ostalo') then
    raise exception 'prijava_razlog' using errcode = '22023';
  end if;
  if v_nap is not null and char_length(v_nap) > 300 then raise exception 'prijava_napomena: najviše 300 znakova' using errcode = '22023'; end if;
  select author_id into v_autor from public.community_posts where id = p_id and stanje = 'ziva';
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  if v_autor = v_uid then raise exception 'prijava_vlastita: svoju objavu povuci, ne prijavljuj' using errcode = '22023'; end if;

  perform pg_advisory_xact_lock(hashtextextended('mreza_prijava:' || v_uid::text, 0));
  if exists (select 1 from public.community_reports where post_id = p_id and reporter_id = v_uid) then
    return jsonb_build_object('ok', true, 'nova', false);        -- ista prijava dvaput nije greška
  end if;
  select count(*) into v_danas from public.community_reports
   where reporter_id = v_uid and created_at > now() - interval '24 hours';
  if v_danas >= 20 then raise exception 'prijava_limit: najviše 20 prijava u 24 sata' using errcode = '53400'; end if;

  insert into public.community_reports (post_id, reporter_id, razlog, napomena) values (p_id, v_uid, p_razlog, v_nap);
  return jsonb_build_object('ok', true, 'nova', true);
end $$;

-- ── ADMINISTRATOR: red prijava ───────────────────────────────────────────────────────────
create or replace function public.admin_prijave()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'objava', p.id, 'naslov', p.naslov, 'predmet', p.subject_id, 'autor', i.handle,
             'prijava', r.n, 'razlozi', r.razlozi, 'napomene', r.napomene, 'prva', r.prva)
             order by r.n desc, r.prva)
      from (select post_id, count(*) n, min(created_at) prva,
                   jsonb_agg(distinct razlog) razlozi,
                   coalesce(jsonb_agg(napomena) filter (where napomena is not null), '[]'::jsonb) napomene
              from public.community_reports where stanje = 'otvorena' group by post_id) r
      join public.community_posts p on p.id = r.post_id and p.stanje = 'ziva'
      left join public.profile_identity i on i.user_id = p.author_id), '[]'::jsonb);
end $$;

-- `ukloni` traži obrazloženje (autor ga vidi); `ostavi` zatvara prijave bez promjene objave.
create or replace function public.admin_rijesi_prijave(p_objava uuid, p_odluka text, p_razlog text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_raz text := nullif(btrim(coalesce(p_razlog, '')), ''); p public.community_posts; v_n integer;
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if p_odluka is null or p_odluka not in ('ukloni', 'ostavi') then raise exception 'neispravno' using errcode = '22023'; end if;
  if p_odluka = 'ukloni' and (v_raz is null or char_length(v_raz) < 10 or char_length(v_raz) > 500) then
    raise exception 'razlog_obavezan: obrazloženje od 10 do 500 znakova' using errcode = '22023';
  end if;
  if v_raz is not null and char_length(v_raz) > 500 then raise exception 'neispravno' using errcode = '22023'; end if;

  select * into p from public.community_posts where id = p_objava for update;
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;

  if p_odluka = 'ukloni' then
    if p.stanje = 'ziva' then
      update public.community_posts set stanje = 'uklonjena', razlog = v_raz, updated_at = now() where id = p.id;
    end if;
    delete from public.community_post_images where post_id = p.id;   -- politika gleda i stanje; ovo je druga brava
    update public.community_reports set stanje = 'prihvacena' where post_id = p.id and stanje = 'otvorena';
    get diagnostics v_n = row_count;
    insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, reason, detail)
    values (auth.uid(), 'post_removed', p.author_id, 'post', p.id::text, v_raz,
            jsonb_build_object('prijava', v_n, 'predmet', p.subject_id, 'bilo', p.stanje));
  else
    update public.community_reports set stanje = 'odbacena' where post_id = p.id and stanje = 'otvorena';
    get diagnostics v_n = row_count;
    insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, reason, detail)
    values (auth.uid(), 'reports_dismissed', p.author_id, 'post', p.id::text, v_raz,
            jsonb_build_object('prijava', v_n, 'predmet', p.subject_id));
  end if;
  return jsonb_build_object('ok', true, 'prijava', v_n);
end $$;

-- Privremena zabrana objavljivanja po nadimku (0 dana = ukidanje).
create or replace function public.admin_zabrani_objave(p_handle text, p_dana integer, p_razlog text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_h text := lower(btrim(coalesce(p_handle, ''))); v_raz text := nullif(btrim(coalesce(p_razlog, '')), ''); v_cilj uuid;
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if v_h !~ '^[a-z0-9_]{3,20}$' or p_dana is null or p_dana < 0 or p_dana > 365
     or v_raz is null or char_length(v_raz) < 10 or char_length(v_raz) > 500 then
    raise exception 'neispravno' using errcode = '22023';
  end if;
  select user_id into v_cilj from public.profile_identity where handle = v_h;
  if v_cilj is null then raise exception 'korisnik_nema' using errcode = 'P0002'; end if;
  if p_dana = 0 then
    delete from public.community_bans where user_id = v_cilj;
  else
    insert into public.community_bans (user_id, until) values (v_cilj, now() + make_interval(days => p_dana))
    on conflict (user_id) do update set until = excluded.until, created_at = now();
  end if;
  insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, reason, detail)
  values (auth.uid(), case when p_dana = 0 then 'post_ban_lifted' else 'post_ban' end, v_cilj, 'user', v_h, v_raz,
          jsonb_build_object('dana', p_dana));
  return jsonb_build_object('ok', true);
end $$;

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.zajednica_popis(text, integer) from public;
revoke execute on function public.objava_citaj(uuid) from public;
grant  execute on function public.zajednica_popis(text, integer) to anon, authenticated;
grant  execute on function public.objava_citaj(uuid) to anon, authenticated;

revoke execute on function public.objavi_materijal(uuid, text, text) from public, anon;
revoke execute on function public.povuci_objavu(uuid) from public, anon;
revoke execute on function public.moje_objave() from public, anon;
revoke execute on function public.prijavi_objavu(uuid, text, text) from public, anon;
revoke execute on function public.admin_prijave() from public, anon;
revoke execute on function public.admin_rijesi_prijave(uuid, text, text) from public, anon;
revoke execute on function public.admin_zabrani_objave(text, integer, text) from public, anon;
grant  execute on function public.objavi_materijal(uuid, text, text) to authenticated;
grant  execute on function public.povuci_objavu(uuid) to authenticated;
grant  execute on function public.moje_objave() to authenticated;
grant  execute on function public.prijavi_objavu(uuid, text, text) to authenticated;
grant  execute on function public.admin_prijave() to authenticated;
grant  execute on function public.admin_rijesi_prijave(uuid, text, text) to authenticated;
grant  execute on function public.admin_zabrani_objave(text, integer, text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.zajednica_popis(text, integer), public.objava_citaj(uuid),
      public.objavi_materijal(uuid, text, text), public.povuci_objavu(uuid), public.moje_objave(),
      public.prijavi_objavu(uuid, text, text), public.admin_prijave(),
      public.admin_rijesi_prijave(uuid, text, text), public.admin_zabrani_objave(text, integer, text),
      public._mreza_slika_javna(text)
      from mcp_klijent;
  end if;
end $$;
