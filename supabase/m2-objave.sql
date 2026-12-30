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
-- ── SLIKE: KOPIJA U SPREMNIKU OBJAVE (cigla 2/2) ────────────────────────────────────────
--   `node-images` je privatan, pa objava ne smije pokazivati na njega. Pri objavi Edge funkcija
--   `objava-slike` (jedina sa `service_role`-om) kopira autorove slike u JAVNI bucket `post-images` pod
--   novim ključem (`<kljuc>/<n>.<ext>`), a `objavi_materijal` u snimci zamijeni `node-img:<put>` s
--   `post-img:<kljuc>/<n>.<ext>`. Putanja ne nosi ničiji `user_id`. Kad objava nestane (povlačenje,
--   uklanjanje, nova verzija, brisanje računa), ključ ide u smeće i funkcija briše datoteke.
--   ⚠️ ZAŠTO NE „otvori čitanje privatne slike dok je objava živa" (prva verzija, 23.12.): izmjereno na
--   STAGINGU — dok je objava živa svatko si izda potpisani URL na 10 godina, i on vrijedi i POSLIJE
--   povlačenja ili uklanjanja (potpis gasi samo nestanak objekta). Uklanjanje zbog autorskih prava ne bi
--   uklonilo ništa. Uz to je `list` nabrajao objavljene slike i autorov `user_id` u prefiksu.
--   • Ključ smije upotrijebiti samo korisnik kojem ga je funkcija izdala, jednom (`community_post_keys`):
--     bez toga bi netko objavio s TUĐIM ključem i povlačenjem svoje objave obrisao tuđe slike.
--   • Slika u objavi mora POSTOJATI u `post-images` pod tim ključem — dokaz da ju je kopirala funkcija.
--   • Najviše 40 slika po objavi; 10 pripremljenih ključeva po korisniku u 24 h. Red ključa zato NE
--     nestaje s datotekama: ostaje kao `obrisan` dok mu ne prođu 24 h (prva verzija ga je brisala, pa je
--     čišćenje vraćalo branu — objavi, povuci, počisti i opet imaš 10; našao `test:mreza-objava`).
--   • Javnu kopiju dobiva samo onaj tko smije objaviti: `mreza_slike_pripremi` zove ISTE brane kao objava
--     (nadimak, zabrana, uklonjena objava, kopija, sadržaj, granice) i odbija PRIJE kopiranja (inače bi priprema bila
--     javni hosting slika bez ijedne objave, i baš za sadržaj koji je moderacija maknula).
--   • Čišćenje ima TRI okidača: klijent ga zove poslije objave i povlačenja, `delete-account` poslije
--     brisanja računa, a `pg_cron` svakih 10 min kao mreža ispod njih (`_mreza_pocisti_poziv`, niže) —
--     bez rasporeda bi uklonjena slika ostala javna dok netko slučajno ne pozove funkciju.
--   • Priprema obrisanog korisnika (`user_id` je `set null`) je smeće odmah, ne tek poslije sat vremena.
--
-- ── BRISANJE MATERIJALA NE POVLAČI OBJAVU (odluka 24.12.) ────────────────────────────────
--   Objava je snimka i živi neovisno o materijalu: `delete_node` je meko brisanje s povratom iz smeća, a
--   objavu drugi možda već uče. Autor je povlači sam (`moje_objave` je nosi i kad materijala nema);
--   klijent ga na to upozori pri brisanju. Nova verzija nije moguća dok se materijal ne vrati.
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
--   materijal čiju je objavu uklonio administrator ne objavljuje se ponovno (`objava_uklonjena`);
--     povlačenje nije izlaz: prijave povučene objave ostaju otvorene, a uklanjanje pogađa i povučenu
--     i svaku živu objavu istog materijala
--   odbačena prijava se smije ponoviti kad objava poslije nje dobije novu verziju
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Sve tablice: RLS uključen BEZ politika, bez grantova. Čitanje i upis samo kroz funkcije ispod.
--   • Sve funkcije SECURITY DEFINER, `search_path = public, pg_temp`, identitet isključivo `auth.uid()`.
--   • Javno čitanje (`zajednica_popis`, `objava_citaj`) smije i `anon`; sve ostalo samo `authenticated`.
--   • Uklonjenu objavu (i razlog) vidi samo njezin autor; povučena gubi sadržaj (`payload = '{}'`).
--     Uklonjena ZADRŽAVA sadržaj (dokaz moderacije) i autor je ne može povući; nestaje s računom.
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
-- NASLOVNICA (izgled „Widgeti", w2-naslovnica.sql): korisnikova slika na materijalu. Na čvoru je putanja u
-- PRIVATNOM `node-images` (`cover_path`), na objavi putanja JAVNE kopije u `post-images` pod ključem objave
-- (`naslovnica`), pa nestaje istim putem kao i slike iz gradiva. Stupci su i ovdje (ne samo u w2) jer ih
-- funkcije ove datoteke čitaju: bez njih bi objava pala pri izvođenju.
alter table public.nodes add column if not exists cover_path text;
alter table public.community_posts add column if not exists naslovnica text
    check (naslovnica is null or naslovnica ~ '^[0-9a-f-]{36}/[0-9]{1,2}\.(png|jpg|webp|gif)$');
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

-- 4b) blokiranje (M5; upisuje ga `m5-pracenje.sql`, a ČITA svaki popis mreže — zato tablica i provjera stoje ovdje)
--     Odblokirano ne briše red odmah (`aktivan = false`): trag je za branu učestalosti; čisti ga `mreza_odnosi_pocisti` (M5).
create table if not exists public.community_blocks (
    blocker_id uuid not null references auth.users(id) on delete cascade,
    blocked_id uuid not null references auth.users(id) on delete cascade,
    aktivan    boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    primary key (blocker_id, blocked_id),
    constraint community_blocks_sebe_chk check (blocker_id <> blocked_id)
);
alter table public.community_blocks enable row level security;
revoke all on public.community_blocks from public, anon, authenticated;
create index if not exists community_blocks_blocked_idx on public.community_blocks (blocked_id) where aktivan;

-- Je li autor skriven gledatelju. Gost (`p_uid` NULL) ne skriva nikoga.
create or replace function public._mreza_skriven(p_uid uuid, p_autor uuid)
returns boolean language sql stable set search_path = public, pg_temp
as $$
  select exists (select 1 from public.community_blocks b
                  where b.blocker_id = p_uid and b.blocked_id = p_autor and b.aktivan)
$$;
revoke execute on function public._mreza_skriven(uuid, uuid) from public, anon, authenticated;

-- 5) slike objave: ključ mape u bucketu `post-images`
--    stanje: pripremljen (funkcija je kopirala, objava još nije potvrdila) → u_objavi → smece (čeka brisanje)
--            → obrisan (datoteka više nema; red ostaje do 24 h od nastanka jer ga brana priprema broji)
create table if not exists public.community_post_keys (
    kljuc      uuid primary key,
    user_id    uuid references auth.users(id) on delete set null,
    stanje     text not null default 'pripremljen' check (stanje in ('pripremljen', 'u_objavi', 'smece', 'obrisan')),
    created_at timestamptz not null default now()
);
alter table public.community_post_keys enable row level security;
revoke all on public.community_post_keys from public, anon, authenticated;
create index if not exists community_post_keys_user_idx on public.community_post_keys (user_id, created_at desc);
-- tablica je na STAGINGU nastala s tri stanja; `obrisan` je četvrto
alter table public.community_post_keys drop constraint if exists community_post_keys_stanje_check;
alter table public.community_post_keys add constraint community_post_keys_stanje_check
    check (stanje in ('pripremljen', 'u_objavi', 'smece', 'obrisan'));
drop index if exists public.community_post_keys_smece_idx;
create index community_post_keys_smece_idx on public.community_post_keys (created_at) where stanje in ('pripremljen', 'smece');

alter table public.community_posts add column if not exists slike_kljuc uuid;
create unique index if not exists community_posts_slike_kljuc_uidx on public.community_posts (slike_kljuc) where slike_kljuc is not null;

-- JAVAN bucket: čita se po točnom URL-u, bez politika — piše i briše isključivo `service_role` (Edge).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('post-images', 'post-images', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit,
                               allowed_mime_types = excluded.allowed_mime_types;

-- čišćenje prve verzije cigle 2/2 (postojala samo na STAGINGU 23.12.; drugdje ne radi ništa)
drop policy if exists "node-images ziva objava read" on storage.objects;
drop function if exists public._mreza_slika_javna(text);
drop function if exists public._mreza_upisi_slike(uuid, uuid, jsonb);
drop function if exists public.objavi_materijal(uuid, text, text);
drop table if exists public.community_post_images;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_subjects, public.community_posts, public.community_reports,
      public.community_bans, public.community_post_keys, public.community_blocks from mcp_klijent;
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
    'naslovnica', p.naslovnica,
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
      -- video blok učitava sadržaj s druge stranice (YouTube) čim ga se pokrene: isto pravilo kao poveznica
      or jsonb_path_exists(coalesce(p, '{}'::jsonb), 'lax $.** ? (@.type == "video")')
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

-- Ključ mape više ne pripada nijednoj objavi: čeka da ga Edge funkcija obriše iz Storagea.
create or replace function public._mreza_kljuc_u_smece(p_kljuc uuid)
returns void language sql volatile set search_path = public, pg_temp
as $$ update public.community_post_keys set stanje = 'smece' where kljuc = p_kljuc $$;
revoke execute on function public._mreza_kljuc_u_smece(uuid) from public, anon, authenticated;

-- Objava koja nestaje zajedno s autorom (kaskada pri brisanju računa) ostavlja ključ u smeću.
create or replace function public._mreza_objava_obrisana()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$ begin
  if old.slike_kljuc is not null then perform public._mreza_kljuc_u_smece(old.slike_kljuc); end if;
  return old;
end $$;
revoke execute on function public._mreza_objava_obrisana() from public, anon, authenticated;
drop trigger if exists community_posts_obrisana on public.community_posts;
create trigger community_posts_obrisana before delete on public.community_posts
    for each row execute function public._mreza_objava_obrisana();

-- Naslovnica koju objava smije ponijeti: putanja je vlasnikova i datoteka POSTOJI. Slika koju je korisnik
-- u međuvremenu obrisao iz spremišta ne smije zaustaviti objavu (materijal se tada objavi bez naslovnice).
create or replace function public._mreza_naslovnica(n public.nodes)
returns text language sql stable set search_path = public, pg_temp
as $$
  select n.cover_path
   where n.cover_path is not null
     and n.cover_path like n.owner_id::text || '/%'
     and exists (select 1 from storage.objects o where o.bucket_id = 'node-images' and o.name = n.cover_path)
$$;
revoke execute on function public._mreza_naslovnica(public.nodes) from public, anon, authenticated;

-- ── BRANE OBJAVE: jedan izvor za `mreza_slike_pripremi` i `objavi_materijal` ─────────────
-- Priprema stvara JAVNU kopiju slika, pa mora odbiti sve što bi i objava odbila. Dok su brane bile prepisane, priprema
-- je imala samo tri: preko dnevne granice ili s neispravnim sadržajem slike su bile javne ~70 min bez objave (27.12.).

-- Sadržaj: ima ga, stane u 1 MB i prolazi isti profil kao upis. Vraća brojke.
create or replace function public._mreza_objava_sadrzaj(p_payload jsonb)
returns jsonb language plpgsql stable set search_path = public, pg_temp
as $$
declare v jsonb;
begin
  -- Praznina PRIJE profila: tek stvoren materijal nosi `{}`, a profil bi ga odbio nerazumljivom porukom.
  if p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'objava_prazna: materijal nema sadržaja' using errcode = '22023';
  end if;
  if octet_length(p_payload::text) > 1048576 then raise exception 'objava_prevelika: najviše 1 MB' using errcode = '54000'; end if;
  v := public._mreza_brojke(p_payload);
  if (v ->> 'kartica')::int + (v ->> 'pitanja')::int + (v ->> 'dopuna')::int + (v ->> 'blokova')::int = 0 then
    raise exception 'objava_prazna: materijal nema sadržaja' using errcode = '22023';
  end if;
  perform public._provjeri_sadrzaj(p_payload);         -- isti profil kao upis; stariji sadržaj mora proći DANAS
  return v;
end $$;

-- Učestalost: poveznice na novom računu, minuta između verzija, dnevna granica novih objava.
create or replace function public._mreza_objava_granice(p_user uuid, p_node uuid, p_veze boolean)
returns void language plpgsql stable set search_path = public, pg_temp
as $$
declare v_starost interval; v_zadnja timestamptz; v_granica integer;
begin
  select now() - u.created_at into v_starost from auth.users u where u.id = p_user;
  if p_veze and v_starost < interval '7 days' then
    raise exception 'objava_poveznice: novi račun ne objavljuje materijal s vanjskim poveznicama' using errcode = '42501';
  end if;
  select updated_at into v_zadnja from public.community_posts where node_id = p_node and stanje = 'ziva';
  if found then
    if v_zadnja > now() - interval '60 seconds' then
      raise exception 'objava_limit: pričekaj minutu prije nove verzije' using errcode = '53400';
    end if;
    return;                                            -- nova verzija ne troši dnevnu granicu
  end if;
  v_granica := case when v_starost < interval '7 days' then 1 else 5 end;
  if (select count(*) from public.community_posts where author_id = p_user and created_at > now() - interval '24 hours') >= v_granica then
    raise exception 'objava_limit: najviše % objava u 24 sata', v_granica using errcode = '53400';
  end if;
end $$;

-- Naslov i opis su javni: kontrolni i nevidljivi znakovi (širina nula, okretanje smjera) otpadaju, tabulator je razmak.
-- Ovdje se BRIŠU, a u raspravi (`_mreza_tekst`) odbijaju: ime materijala je starije od objave i često je zalijepljeno iz PDF-a.
create or replace function public._mreza_vidljivo(p text)
returns text language sql immutable set search_path = public, pg_temp
as $$
  select nullif(btrim(regexp_replace(translate(coalesce(p, ''), E'\t\u00A0', '  '),
    E'[\\x01-\\x08\\x0B-\\x1F\\x7F\u0085\u00AD\u200B\u200C\u200E\u200F\u2028-\u202E\u2060-\u206F\uFEFF]', '', 'g'), E' \n'), '')
$$;

revoke execute on function public._mreza_objava_sadrzaj(jsonb) from public, anon, authenticated;
revoke execute on function public._mreza_objava_granice(uuid, uuid, boolean) from public, anon, authenticated;
revoke execute on function public._mreza_vidljivo(text) from public, anon, authenticated;

-- ── ZA EDGE FUNKCIJU `objava-slike` (samo `service_role`) ────────────────────────────────
-- Izdaj ključ korisniku i vrati putanje slika njegova materijala. Provjere su ovdje, ne u funkciji:
-- vlasništvo materijala, pravo na objavu (nadimak, zabrana, uklonjena objava, kopija, sadržaj, granice), samo autorov prefiks,
-- najviše 40, najviše 10 ključeva u 24 h.
create or replace function public.mreza_slike_pripremi(p_user uuid, p_node uuid, p_kljuc uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_payload jsonb; v_putanje text[]; v_n integer; v_nasl text;
begin
  if p_user is null or p_node is null or p_kljuc is null then raise exception 'neispravno' using errcode = '22023'; end if;
  if not exists (select 1 from public.nodes n where n.id = p_node and n.owner_id = p_user and n.kind = 'study' and n.deleted_at is null) then
    raise exception 'node_denied' using errcode = '42501';
  end if;
  -- iste brane kao u `objavi_materijal`: tko ne smije objaviti, ne dobiva ni javnu kopiju slike
  if not exists (select 1 from public.profile_identity i where i.user_id = p_user and i.handle is not null) then
    raise exception 'objava_nadimak: prvo postavi nadimak' using errcode = '42501';
  end if;
  if exists (select 1 from public.community_bans b where b.user_id = p_user and b.until > now()) then
    raise exception 'objava_zabrana: objavljivanje ti je privremeno onemogućeno' using errcode = '42501';
  end if;
  if exists (select 1 from public.community_posts x where x.node_id = p_node and x.stanje = 'uklonjena') then
    raise exception 'objava_uklonjena: objavu ovog materijala uklonio je administrator' using errcode = '42501';
  end if;
  -- kopija iz zajednice (M3); stupac dodaje tek m3-korisnost.sql, pa se čita kroz jsonb da m2 radi i bez njega
  if exists (select 1 from public.nodes n where n.id = p_node and to_jsonb(n) ->> 'source_saved_at' is not null) then
    raise exception 'objava_kopija: materijal spremljen iz zajednice ne objavljuje se ponovno' using errcode = '42501';
  end if;
  select payload into v_payload from public.node_content where node_id = p_node;
  perform public._mreza_objava_sadrzaj(v_payload);
  perform public._mreza_objava_granice(p_user, p_node, public._mreza_vanjske_poveznice(v_payload));
  select coalesce(array_agg(s order by s), '{}') into v_putanje from public._mreza_slike(v_payload) s;
  v_n := coalesce(array_length(v_putanje, 1), 0);
  if v_n > 40 then raise exception 'objava_slike: najviše 40 slika po objavi' using errcode = '22023'; end if;
  -- naslovnica ide istim putem kao slike iz gradiva (i ne broji se u 40)
  select public._mreza_naslovnica(n) into v_nasl from public.nodes n where n.id = p_node;
  if v_nasl is not null and not (v_nasl = any (v_putanje)) then v_putanje := v_putanje || v_nasl; end if;
  if coalesce(array_length(v_putanje, 1), 0) = 0 then return jsonb_build_object('slike', '[]'::jsonb); end if;
  if exists (select 1 from unnest(v_putanje) s where s not like p_user::text || '/%') then
    raise exception 'objava_slike: slika nije iz tvog materijala' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('mreza_kljuc:' || p_user::text, 0));
  if (select count(*) from public.community_post_keys where user_id = p_user and created_at > now() - interval '24 hours') >= 10 then
    raise exception 'objava_limit_priprema: previše priprema slika u 24 sata' using errcode = '53400';
  end if;
  insert into public.community_post_keys (kljuc, user_id) values (p_kljuc, p_user);
  return jsonb_build_object('slike', to_jsonb(v_putanje));
end $$;

-- Što treba obrisati iz `post-images`. Pripremu koju nijedna objava nije potvrdila u sat vremena (prekinuta
-- objava) i pripremu obrisanog korisnika funkcija PRVO prebaci u smeće, pa tek onda vrati: tako je
-- `objavi_materijal` (traži `pripremljen`) više ne može potvrditi dok joj Edge briše datoteke.
-- Najviše 50 po pozivu.
drop function if exists public.mreza_slike_smece();      -- bila `stable`; sad piše
create function public.mreza_slike_smece()
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
begin
  update public.community_post_keys set stanje = 'smece'
   where stanje = 'pripremljen' and (user_id is null or created_at < now() - interval '1 hour');
  return (select coalesce(jsonb_agg(k.kljuc), '[]'::jsonb)
            from (select kljuc from public.community_post_keys where stanje = 'smece' order by (user_id is null) desc, created_at limit 50) k);   -- obrisan račun ide prvi
end $$;

-- Datoteke ključa su obrisane. Red OSTAJE kao `obrisan` dok mu ne prođu 24 h od nastanka — brana
-- „10 priprema u 24 h" ga broji; tek onda nestaje. Ključ u objavi se ne dira.
create or replace function public.mreza_slike_obrisano(p_kljuc uuid)
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
begin
  update public.community_post_keys set stanje = 'obrisan' where kljuc = p_kljuc and stanje = 'smece';
  delete from public.community_post_keys where stanje = 'obrisan' and created_at < now() - interval '24 hours';
end $$;

revoke execute on function public.mreza_slike_pripremi(uuid, uuid, uuid) from public, anon, authenticated;
revoke execute on function public.mreza_slike_smece() from public, anon, authenticated;
revoke execute on function public.mreza_slike_obrisano(uuid) from public, anon, authenticated;
grant  execute on function public.mreza_slike_pripremi(uuid, uuid, uuid) to service_role;
grant  execute on function public.mreza_slike_smece() to service_role;
grant  execute on function public.mreza_slike_obrisano(uuid) to service_role;

-- ── RASPORED ČIŠĆENJA (pg_cron → pg_net → Edge `objava-slike` {akcija:'pocisti'}) ────────
-- Baza ne može brisati datoteke, pa svakih 10 min pozove funkciju — ali samo kad smeća IMA (inače se
-- funkcija budi uprazno 144 puta dnevno). Adresa i javni ključ su po projektu i žive u Vaultu:
--   select vault.create_secret('https://<ref>.supabase.co/functions/v1/objava-slike', 'mreza_edge_url');
--   select vault.create_secret('<publishable/anon ključ>', 'mreza_edge_key');
-- Bez njih funkcija ne radi ništa i ostavi trag u logu (SQL je isti za STAGING i PRODUKCIJU).
-- ⚠️ `pg_net` stvara shemu `net` koju Supabase otvara svima (USAGE i EXECUTE za PUBLIC, vlasnik `supabase_admin` —
--    mi je ne možemo zatvoriti). Kroz API nije dohvatljiva: PostgREST izlaže samo `public` i `graphql_public`
--    (izmjereno 24.12.: anon, prijavljeni, AI-token i servisni ključ dobivaju 406 PGRST106). `mcp:brava` je imenuje.
-- `mreza_slike_smece` vraća najviše 50 ključeva po pozivu; veći zaostatak dovrši sljedeći otkucaj.
create extension if not exists pg_cron;
create extension if not exists pg_net;

create or replace function public._mreza_pocisti_poziv()
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_url text; v_key text;
begin
  -- red `obrisan` kojem su prošla 24 h više ništa ne brani; ovdje, jer `mreza_slike_obrisano` radi samo kad smeća ima
  delete from public.community_post_keys where stanje = 'obrisan' and created_at < now() - interval '24 hours';
  if not exists (select 1 from public.community_post_keys
                  where stanje = 'smece'
                     or (stanje = 'pripremljen' and (user_id is null or created_at < now() - interval '1 hour'))) then
    return;
  end if;
  select decrypted_secret into v_url from vault.decrypted_secrets where name = 'mreza_edge_url';
  select decrypted_secret into v_key from vault.decrypted_secrets where name = 'mreza_edge_key';
  if v_url is null or v_key is null or v_url !~ '^https://[a-z0-9]+\.supabase\.co/functions/v1/objava-slike$' then
    raise log 'mreza: čišćenje slika preskočeno — Vault nema mreza_edge_url / mreza_edge_key';
    return;
  end if;
  perform net.http_post(
    url := v_url,
    headers := jsonb_build_object('Content-Type', 'application/json', 'apikey', v_key, 'Authorization', 'Bearer ' || v_key),
    body := jsonb_build_object('akcija', 'pocisti'),
    timeout_milliseconds := 20000);
end $$;
-- ni `service_role`: zove je samo cron kao vlasnik (Supabase novoj funkciji sam dodijeli EXECUTE servisnoj ulozi)
revoke execute on function public._mreza_pocisti_poziv() from public, anon, authenticated, service_role;

select cron.unschedule(jobname) from cron.job where jobname = 'mreza-slike-pocisti';
select cron.schedule('mreza-slike-pocisti', '*/10 * * * *', 'select public._mreza_pocisti_poziv()');

-- ── OBJAVI (nova objava ili nova verzija postojeće žive objave istog materijala) ─────────
create or replace function public.objavi_materijal(p_node uuid, p_subject text, p_opis text default null,
                                                   p_kljuc uuid default null, p_slike jsonb default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid     uuid := auth.uid();
  v_opis    text := public._mreza_vidljivo(p_opis);
  v_naslov  text;
  v_handle  text;
  n         public.nodes;
  v_payload jsonb;
  v_brojke  jsonb;
  v_veze    boolean;
  v_post    public.community_posts;
  v_putanje text[];
  v_tekst   text;
  v_nova    text;
  v_stari   uuid;
  v_put     text;
  v_nasl    text;
  v_nasl_j  text;
begin
  perform public._mreza_ai_zabrana();
  n := public._node_own(p_node);                       -- auth_required · node_denied · node_deleted
  if n.kind <> 'study' then raise exception 'objava_nije_materijal: objavljuje se samo materijal' using errcode = '22023'; end if;
  v_naslov := coalesce(public._mreza_vidljivo(n.name), '—');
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
  v_brojke := public._mreza_objava_sadrzaj(v_payload);
  v_veze := public._mreza_vanjske_poveznice(v_payload);

  -- SLIKE: svaka `node-img:` mora imati kopiju pod ključem koji je funkcija izdala OVOM korisniku.
  select coalesce(array_agg(x order by x), '{}') into v_putanje from public._mreza_slike(v_payload) x;
  if coalesce(array_length(v_putanje, 1), 0) > 40 then
    raise exception 'objava_slike: najviše 40 slika po objavi' using errcode = '22023';
  end if;
  v_nasl := public._mreza_naslovnica(n);               -- ista odluka kao u `mreza_slike_pripremi`
  if v_nasl is not null and not (v_nasl = any (v_putanje)) then v_putanje := v_putanje || v_nasl; end if;
  if coalesce(array_length(v_putanje, 1), 0) = 0 then
    p_kljuc := null;                                    -- bez slika ključ nema smisla (i ne troši se)
  else
    if exists (select 1 from unnest(v_putanje) x where x not like v_uid::text || '/%') then
      raise exception 'objava_slike: slika nije iz tvog materijala' using errcode = '42501';
    end if;
    if p_kljuc is null or p_slike is null or jsonb_typeof(p_slike) <> 'object' then
      raise exception 'objava_slike: slike nisu pripremljene' using errcode = '22023';
    end if;
    perform 1 from public.community_post_keys k
      where k.kljuc = p_kljuc and k.user_id = v_uid and k.stanje = 'pripremljen' for update;
    if not found then raise exception 'objava_slike: ključ slika nije tvoj ili je već iskorišten' using errcode = '42501'; end if;
    v_tekst := v_payload::text;
    foreach v_put in array v_putanje loop
      v_nova := p_slike ->> v_put;
      if v_nova is null or v_nova !~ ('^' || p_kljuc::text || '/[0-9]{1,2}\.(png|jpg|webp|gif)$')
         or not exists (select 1 from storage.objects o where o.bucket_id = 'post-images' and o.name = v_nova) then
        raise exception 'objava_slike: slika nije pripremljena' using errcode = '22023';
      end if;
      -- putanje su iz zatvorene abecede (shema: uuid/uuid/ime.ext), pa je zamjena niza u tekstu sigurna
      v_tekst := replace(v_tekst, '"node-img:' || v_put || '"', '"post-img:' || v_nova || '"');
    end loop;
    v_payload := v_tekst::jsonb;
    if v_nasl is not null then v_nasl_j := p_slike ->> v_nasl; end if;   -- provjerena u petlji gore
    if exists (select 1 from public._mreza_slike(v_payload)) then
      raise exception 'objava_slike: slika nije pripremljena' using errcode = '22023';
    end if;
  end if;

  -- jedna po jedna objava istog korisnika: brane ispod broje, pa dva usporedna poziva ne smiju oba proći
  perform pg_advisory_xact_lock(hashtextextended('mreza_objava:' || v_uid::text, 0));
  -- i jedna po jedna odluka o MATERIJALU: administrator koji upravo uklanja POVUČENU objavu nema živi red na kojem bi
  -- ovaj poziv čekao, pa bi isti sadržaj izašao kao nova objava (27.12.). Isti ključ uzima `admin_rijesi_prijave`.
  perform pg_advisory_xact_lock(hashtextextended('mreza_cvor:' || p_node::text, 0));

  select * into v_post from public.community_posts where node_id = p_node and stanje = 'ziva' for update;
  -- PONOVI provjeru poslije zaključavanja: poziv koji je čekao na red dok ga administrator uklanja
  -- probudi se bez žive objave i inače bi uklonjeni materijal objavio kao NOVU objavu (recenzija 24.12.).
  if exists (select 1 from public.community_posts x where x.node_id = p_node and x.stanje = 'uklonjena') then
    raise exception 'objava_uklonjena: objavu ovog materijala uklonio je administrator' using errcode = '42501';
  end if;
  perform public._mreza_objava_granice(v_uid, p_node, v_veze);
  if v_post.id is not null then
    if v_post.author_id <> v_uid then raise exception 'objava_zabranjeno' using errcode = '42501'; end if;
    v_stari := v_post.slike_kljuc;
    update public.community_posts
       set payload = v_payload, brojke = v_brojke, ima_poveznice = v_veze, naslov = v_naslov,
           opis = v_opis, subject_id = p_subject, verzija = verzija + 1, updated_at = now(),
           slike_kljuc = p_kljuc, naslovnica = v_nasl_j
     where id = v_post.id
    returning * into v_post;
    if v_stari is not null then perform public._mreza_kljuc_u_smece(v_stari); end if;
    if p_kljuc is not null then update public.community_post_keys set stanje = 'u_objavi' where kljuc = p_kljuc; end if;
    return jsonb_build_object('id', v_post.id, 'verzija', v_post.verzija, 'nova', false);
  end if;

  insert into public.community_posts (subject_id, author_id, node_id, naslov, opis, payload, brojke, ima_poveznice, slike_kljuc, naslovnica)
  values (p_subject, v_uid, p_node, v_naslov, v_opis, v_payload, v_brojke, v_veze, p_kljuc, v_nasl_j)
  returning * into v_post;
  if p_kljuc is not null then update public.community_post_keys set stanje = 'u_objavi' where kljuc = p_kljuc; end if;
  return jsonb_build_object('id', v_post.id, 'verzija', 1, 'nova', true);
end $$;

-- ── POVUCI (autor): sadržaj nestaje, red ostaje kao trag stanja ──────────────────────────
create or replace function public.povuci_objavu(p_id uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_kljuc uuid;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  -- samo ŽIVA: uklonjena zadržava sadržaj kao dokaz moderacije, pa je autor ne može „povući"
  select slike_kljuc into v_kljuc from public.community_posts
   where id = p_id and author_id = v_uid and stanje = 'ziva' for update;
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  update public.community_posts
     set payload = '{}'::jsonb, brojke = '{}'::jsonb, opis = null, ima_poveznice = false,
         stanje = 'povucena', slike_kljuc = null, naslovnica = null, updated_at = now()
   where id = p_id;
  if v_kljuc is not null then perform public._mreza_kljuc_u_smece(v_kljuc); end if;
  -- Otvorene prijave OSTAJU otvorene: povlačenje ne smije biti izlaz iz moderacije (povuci → objavi opet
  -- bez prijava). Administrator ih vidi uz oznaku „povučena" i i dalje može ukloniti.
  return jsonb_build_object('ok', true);
end $$;

-- ── POPIS ZAJEDNICE (javno): 20 po stranici, bez sadržaja ────────────────────────────────
create or replace function public.zajednica_popis(p_subject text, p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_od integer := greatest(coalesce(p_offset, 0), 0); r jsonb;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if v_od > 10000 then raise exception 'neispravno' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  select jsonb_build_object(
    'predmet', p_subject,
    'ukupno', (select count(*) from public.community_posts where subject_id = p_subject and stanje = 'ziva'
                  and not public._mreza_skriven(v_uid, author_id)),
    'od', v_od,
    'objave', coalesce((
      select jsonb_agg(public._mreza_objava_van(p, i.handle, v_uid) order by p.created_at desc, p.id)
        from public.community_posts p
        left join public.profile_identity i on i.user_id = p.author_id
       where p.id in (select id from public.community_posts
                       where subject_id = p_subject and stanje = 'ziva'
                         and not public._mreza_skriven(v_uid, author_id)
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
  perform public._mreza_citanje();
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

-- Koliko je prijava korisnik poslao u 24 h — JEDAN brojač za sve vrste prijava. M4 (`m4-rasprava.sql`) donosi
-- `community_text_reports`; dok te tablice nema, broje se samo prijave objava. Brojač živi OVDJE (ne u M4) jer
-- se ova datoteka smije pustiti ponovno, a kopija u M4 bi pri tome tiho vratila granicu na „svaka tablica svojih 20".
create or replace function public._mreza_prijava_danas(p_uid uuid)
returns integer language plpgsql stable set search_path = public, pg_temp
as $$
declare v_n integer; v_t integer := 0;
begin
  select count(*) into v_n from public.community_reports
   where reporter_id = p_uid and created_at > now() - interval '24 hours';
  if to_regclass('public.community_text_reports') is not null then
    execute 'select count(*) from public.community_text_reports where reporter_id = $1 and created_at > now() - interval ''24 hours'''
       into v_t using p_uid;
  end if;
  return v_n + v_t;
end $$;
revoke execute on function public._mreza_prijava_danas(uuid) from public, anon, authenticated;

-- ── PRIJAVI ──────────────────────────────────────────────────────────────────────────────
create or replace function public.prijavi_objavu(p_id uuid, p_razlog text, p_napomena text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_autor uuid; v_izmj timestamptz; v_nap text := nullif(btrim(coalesce(p_napomena, '')), ''); v_danas integer; v_stara public.community_reports;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_razlog is null or p_razlog not in ('autorska_prava', 'netocno', 'spam', 'uvredljivo', 'ostalo') then
    raise exception 'prijava_razlog' using errcode = '22023';
  end if;
  if v_nap is not null and char_length(v_nap) > 300 then raise exception 'prijava_napomena: najviše 300 znakova' using errcode = '22023'; end if;
  select author_id, updated_at into v_autor, v_izmj from public.community_posts where id = p_id and stanje = 'ziva';
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  if v_autor = v_uid then raise exception 'prijava_vlastita: svoju objavu povuci, ne prijavljuj' using errcode = '22023'; end if;

  perform pg_advisory_xact_lock(hashtextextended('mreza_prijava:' || v_uid::text, 0));
  select * into v_stara from public.community_reports where post_id = p_id and reporter_id = v_uid for update;
  -- Ista prijava dvaput nije greška — OSIM kad je odbačena, a objava je poslije toga dobila novu verziju:
  -- id objave ostaje isti, pa bi inače prijavitelj zauvijek ostao bez glasa nad izmijenjenim sadržajem.
  if v_stara.id is not null and not (v_stara.stanje = 'odbacena' and v_izmj > v_stara.created_at) then
    return jsonb_build_object('ok', true, 'nova', false);
  end if;
  v_danas := public._mreza_prijava_danas(v_uid);
  if v_danas >= 20 then raise exception 'prijava_limit: najviše 20 prijava u 24 sata' using errcode = '53400'; end if;

  if v_stara.id is not null then
    update public.community_reports set stanje = 'otvorena', razlog = p_razlog, napomena = v_nap, created_at = now()
     where id = v_stara.id;
  else
    insert into public.community_reports (post_id, reporter_id, razlog, napomena) values (p_id, v_uid, p_razlog, v_nap);
  end if;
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
             'prijava', r.n, 'razlozi', r.razlozi, 'napomene', r.napomene, 'prva', r.prva, 'stanje', p.stanje)
             order by r.n desc, r.prva)
      from (select post_id, count(*) n, min(created_at) prva,
                   jsonb_agg(distinct razlog) razlozi,
                   coalesce(jsonb_agg(napomena) filter (where napomena is not null), '[]'::jsonb) napomene
              from public.community_reports where stanje = 'otvorena' group by post_id) r
      join public.community_posts p on p.id = r.post_id and p.stanje in ('ziva', 'povucena')
      left join public.profile_identity i on i.user_id = p.author_id), '[]'::jsonb);
end $$;

-- `ukloni` traži obrazloženje (autor ga vidi); `ostavi` zatvara prijave bez promjene objave.
create or replace function public.admin_rijesi_prijave(p_objava uuid, p_odluka text, p_razlog text default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_raz text := nullif(btrim(coalesce(p_razlog, '')), ''); p public.community_posts; q public.community_posts; v_n integer;
begin
  perform public._mreza_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if p_odluka is null or p_odluka not in ('ukloni', 'ostavi') then raise exception 'neispravno' using errcode = '22023'; end if;
  if p_odluka = 'ukloni' and (v_raz is null or char_length(v_raz) < 10 or char_length(v_raz) > 500) then
    raise exception 'razlog_obavezan: obrazloženje od 10 do 500 znakova' using errcode = '22023';
  end if;
  if v_raz is not null and char_length(v_raz) > 500 then raise exception 'neispravno' using errcode = '22023'; end if;

  -- PRIJE zaključavanja retka (isti redoslijed kao `objavi_materijal`, inače zastoj): v. `mreza_cvor` ondje
  perform pg_advisory_xact_lock(hashtextextended('mreza_cvor:' || x.node_id::text, 0))
     from public.community_posts x where x.id = p_objava and x.node_id is not null;
  select * into p from public.community_posts where id = p_objava for update;
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;

  if p_odluka = 'ukloni' then
    -- I POVUČENA postaje uklonjena: autor koji povuče prijavljenu objavu ne smije time otključati ponovnu
    -- objavu istog materijala, a administrator ne smije dobiti potvrdu uklanjanja koje se nije dogodilo.
    if p.stanje in ('ziva', 'povucena') then
      update public.community_posts set stanje = 'uklonjena', razlog = v_raz, slike_kljuc = null, naslovnica = null, updated_at = now() where id = p.id;
      -- slike uklonjene objave se BRIŠU (dokaz moderacije je tekst snimke; javna slika ne smije ostati)
      if p.slike_kljuc is not null then perform public._mreza_kljuc_u_smece(p.slike_kljuc); end if;
    end if;
    -- isti materijal je u međuvremenu objavljen ponovno (povuci → objavi): ta živa objava ide s njom
    if p.node_id is not null then
      for q in select * from public.community_posts
                where node_id = p.node_id and stanje = 'ziva' and id <> p.id for update loop
        update public.community_posts set stanje = 'uklonjena', razlog = v_raz, slike_kljuc = null, naslovnica = null, updated_at = now() where id = q.id;
        if q.slike_kljuc is not null then perform public._mreza_kljuc_u_smece(q.slike_kljuc); end if;
        update public.community_reports set stanje = 'prihvacena' where post_id = q.id and stanje = 'otvorena';
      end loop;
    end if;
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

revoke execute on function public.objavi_materijal(uuid, text, text, uuid, jsonb) from public, anon;
revoke execute on function public.povuci_objavu(uuid) from public, anon;
revoke execute on function public.moje_objave() from public, anon;
revoke execute on function public.prijavi_objavu(uuid, text, text) from public, anon;
revoke execute on function public.admin_prijave() from public, anon;
revoke execute on function public.admin_rijesi_prijave(uuid, text, text) from public, anon;
revoke execute on function public.admin_zabrani_objave(text, integer, text) from public, anon;
grant  execute on function public.objavi_materijal(uuid, text, text, uuid, jsonb) to authenticated;
grant  execute on function public.povuci_objavu(uuid) to authenticated;
grant  execute on function public.moje_objave() to authenticated;
grant  execute on function public.prijavi_objavu(uuid, text, text) to authenticated;
grant  execute on function public.admin_prijave() to authenticated;
grant  execute on function public.admin_rijesi_prijave(uuid, text, text) to authenticated;
grant  execute on function public.admin_zabrani_objave(text, integer, text) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.zajednica_popis(text, integer), public.objava_citaj(uuid),
      public.objavi_materijal(uuid, text, text, uuid, jsonb), public.povuci_objavu(uuid), public.moje_objave(),
      public.prijavi_objavu(uuid, text, text), public.admin_prijave(),
      public.admin_rijesi_prijave(uuid, text, text), public.admin_zabrani_objave(text, integer, text),
      public.mreza_slike_pripremi(uuid, uuid, uuid), public.mreza_slike_smece(), public.mreza_slike_obrisano(uuid),
      public._mreza_pocisti_poziv()
      from mcp_klijent;
  end if;
end $$;
