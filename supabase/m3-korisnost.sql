-- =====================================================
-- SOKRAT STUDY — MREŽA M3: KORISNOST I POLICA (glas „korisno" · Najbolje/Najnovije · pretraga ·
--                          „Spremi na policu" · javni profil `#/u/<nadimak>` · vidljivost profila)
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE m2-objave.sql (tablice objava,
-- `_mreza_ai_zabrana`, `_mreza_objava_van`), f1-nodes.sql, f6-sadrzaj.sql (`_provjeri_sadrzaj`),
-- f6-nacrt.sql (`_cvor_kvota`) i f2-temelj-mreze.sql (`handle`, `visibility`). Idempotentno, additivno.
-- Plan: docs/plan/MREZA.md §5 (M3), ADR-052.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   • Glas je samo „korisno": jedan po korisniku i objavi, bez glasa dolje (§1), bez glasa na vlastitu
--     objavu. Povučen glas NE briše red (`aktivan = false`): red je trag za branu učestalosti — da se
--     briše, „označi, makni, označi" bi bio beskonačan niz upisa koji brana ne vidi.
--   • RANG RAČUNA BAZA (klijent dobiva gotov poredak): Najbolje = (glasova + 1) / (sati_od_objave + 2)^1.5.
--     +1 da objava bez glasa ima rang (inače su sve nove izjednačene na 0 i poredak je slučajan), +2 da
--     objava stara minutu ne pobijedi sve, eksponent 1.5 da svježina pada brže od linearnog. Svježina je
--     od PRVE objave (`created_at`), ne od nove verzije: nova verzija ne smije biti način da se ide gore.
--     Najnovije = `created_at` silazno (isto što M2 već radi).
--   • `zajednica_popis` dobiva NOVI potpis (predmet, od, poredak, upit) — sva četiri OBAVEZNA. Stari s
--     dva argumenta (m2-objave.sql) ostaje kakav jest: PostgREST bira funkciju po IMENIMA poslanih
--     argumenata, pa {p_subject, p_offset} ide na stari, a {…, p_poredak, p_upit} na novi, bez
--     dvosmislenosti (PGRST203 bi nastao tek da novi ima zadane vrijednosti). Tako ponovno pokretanje
--     m2-objave.sql ništa ne kvari, a keširani M2 klijent i dalje radi.
--   • „Spremi na policu" = KOPIJA SNIMKE u novi materijal na korisnikovoj polici. Kopija je spremačeva
--     (privatna, uređuje je kako hoće) i preživi povlačenje, uklanjanje i brisanje autorova računa
--     (MREZA.md §4 „kopije na tuđim policama ostaju"). Kvota čvorova (`_cvor_kvota`, 2 000) vrijedi sama:
--     okidač je na tablici `nodes`, pa ga i ovaj put prolazi.
--   • IZVOR KOPIJE živi na ČVORU, ne u sadržaju (payload ostaje čist materijal; odluka orkestratora 24.12.):
--     `nodes.source_post_id` (→ objava, `set null`) i `nodes.source_saved_at` (kada je spremljeno; NIKAD se
--     ne briše). Postavlja ih samo `spremi_objavu`; nijedan RPC ih ne prima od klijenta. Nadimak autora se
--     NE sprema: `materijal_izvor` ga čita uživo, pa potpis nestaje sam kad objava nije živa ili autor
--     obriše račun — kopija tada ostaje, bez potpisa.
--   • KOPIJA SE NE OBJAVLJUJE („Spremi → Objavi" bio bi put za prisvajanje tuđeg materijala): okidač na
--     `community_posts` odbija objavu čvora sa `source_saved_at`. Biljeg je `source_saved_at`, a ne
--     `source_post_id`, jer potonji postane NULL kad autor obriše račun — i to bi otključalo prisvajanje.
--   • Javni profil vraća samo ono što `visibility` dopušta. `private` (zadano): samo nadimak i
--     `privatan: true` — bez imena, opisa i popisa objava (objave su i dalje javne u zajednici, ali
--     ih profil ne skuplja na jedno mjesto). `link` i `public`: ime, opis i žive objave. Jedina razlika
--     između `link` i `public` danas: nadimak `link` profila se ne pretražuje u zajednici; `link` znači „ne
--     nabrajaj me", i tako ostaje i kad dođe pretraga ljudi (M5). Slika profila NE izlazi: njezina putanja u `profile-images`
--     počinje s `user_id` (f2-profile-images.sql), a autor je prema van samo nadimak.
--
-- ── SLIKE PRI SPREMANJU (Edge `spremi-objavu`, jedina sa `service_role`-om) ─────────────
--   Snimka pokazuje na javni `post-images` (`post-img:<ključ>/<n>.<ext>`). Ta datoteka nestaje kad
--   autor povuče objavu, pa kopija na polici mora imati SVOJE slike u spremačevu privatnom prefiksu
--   `node-images/<uid>/<novi čvor>/<n>.<ext>`. Tijek:
--     1. Edge: identitet iz tokena, AI-token odbijen; izabere id novog čvora i zove
--        `mreza_spremi_pripremi(user, objava, polica, čvor)`: polica, kvota i brana se provjere PRIJE
--        kopiranja, pokušaj se zapiše (brana ga broji), a vrate se putanje slika snimke i njezina verzija.
--     2. Edge kopira slike pod `<uid>/<čvor>/`, pa KAO KORISNIK zove
--        `spremi_objavu(…, čvor, verzija, mapa)`. Pad → Edge briše što je kopirao.
--     3. `spremi_objavu` (atomično): svaka `post-img:` mora imati kopiju koja POSTOJI u `node-images`
--        pod `<uid>/<čvor>/`; verzija se mora poklapati (autor je u međuvremenu objavio novu → odbij,
--        inače bi kopija imala tekst jedne verzije, a slike druge); sadržaj prolazi `_provjeri_sadrzaj`.
--   Video blokovi ne prelaze u kopiju (`_mreza_bez_videa`), pa ni njihove slike.
--   Kopirati smije i sam korisnik (javni bucket → svoj prefiks), i to je bezopasno: mijenja samo SVOJU
--   privatnu kopiju. Funkcija postoji zato što mobitel ne treba vući do 40 × 5 MB kroz sebe.
--
-- ── BRANE (u bazi) ──────────────────────────────────────────────────────────────────────
--   glas: 200 novih u 24 h · isti glas se mijenja najviše jednom u 2 s · vlastita objava ne
--   spremanje: 20 KOPIJA u 24 h (i iste objave) · vlastita objava se ne sprema · ista verzija iste objave dvaput = vrati
--     postojeću kopiju (ako je još živa), ne pravi drugu
--   pretraga: upit 1–80 znakova; `%`, `_` i `\` su obični znakovi; nadimak se pretražuje samo kad je autorov
--     profil `public` (inače bi pretraga radila ono što privatan profil odbija, a `link` znači „ne nabrajaj me")
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Nove tablice: RLS BEZ politika, bez grantova. Sve kroz SECURITY DEFINER, `search_path` zaključan,
--     identitet isključivo `auth.uid()`; AI-token odbijen u SVAKOJ funkciji (`_mreza_ai_zabrana`).
--   • Gost smije: `zajednica_popis` (4), `objava_korisnost`, `profil_javni`. Ostalo (i `materijal_izvor`) samo `authenticated`;
--     `mreza_spremi_pripremi` samo `service_role`.
--   • Nijedan odgovor ne nosi tuđi `user_id`. `spremljeno` u `objava_korisnost` je id SPREMAČEVA čvora.
--   • Brisanje računa: glasovi i spremanja idu s korisnikom (`cascade`), s objavom (`cascade`), a
--     spremačev čvor ostaje (`node_id` je `set null` — čvor se ionako briše meko).
-- =====================================================

-- 1) glas „korisno"
create table if not exists public.community_votes (
    post_id    uuid not null references public.community_posts(id) on delete cascade,
    user_id    uuid not null references auth.users(id) on delete cascade,
    aktivan    boolean not null default true,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    primary key (post_id, user_id)
);
alter table public.community_votes enable row level security;
revoke all on public.community_votes from public, anon, authenticated;
create index if not exists community_votes_user_idx on public.community_votes (user_id, created_at desc);
create index if not exists community_votes_aktivni_idx on public.community_votes (post_id) where aktivan;

-- 2) spremanja na policu — JEDAN RED PO KOPIJI (ne po korisniku i objavi): brana „20 u 24 h" broji redove,
--    pa bi s jednim redom po objavi petlja „spremi, obriši kopiju, spremi" prolazila neograničeno (našao
--    `test:mreza-m3` 24.12.: 25 kopija, 1 red). Važeća kopija = najnovija živa za (objava, korisnik).
create table if not exists public.community_saves (
    id         bigint generated always as identity primary key,
    post_id    uuid not null references public.community_posts(id) on delete cascade,
    user_id    uuid not null references auth.users(id) on delete cascade,
    node_id    uuid references public.nodes(id) on delete set null,
    verzija    integer not null,
    created_at timestamptz not null default now()
);
create index if not exists community_saves_post_user_idx on public.community_saves (post_id, user_id, created_at desc);
-- POKUŠAJ: Edge prije kopiranja slika upiše red s id-om budućeg čvora (`pokusaj`) i `node_id` NULL; uspjeh ga
-- popuni. Brana broji redove, pa i neuspjeli pokušaj troši jedno od 20 spremanja — inače je petlja s krivom
-- policom svaki put kopirala do 40 slika i nikad nije okinula branu (recenzija 24.12.).
alter table public.community_saves add column if not exists pokusaj uuid;
alter table public.community_saves enable row level security;
revoke all on public.community_saves from public, anon, authenticated;
create index if not exists community_saves_user_idx on public.community_saves (user_id, created_at desc);

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_votes, public.community_saves from mcp_klijent;
  end if;
end $$;

-- 3) izvor kopije na čvoru (zaglavlje: zašto dva stupca)
alter table public.nodes add column if not exists source_post_id uuid references public.community_posts(id) on delete set null;
alter table public.nodes add column if not exists source_saved_at timestamptz;
create index if not exists nodes_source_post_idx on public.nodes (source_post_id) where source_post_id is not null;

-- Kopija iz zajednice se ne objavljuje (ni nova objava, ni premještanje objave na drugi čvor).
create or replace function public._mreza_ne_kopija()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$ begin
  if new.node_id is not null
     and exists (select 1 from public.nodes n where n.id = new.node_id and n.source_saved_at is not null) then
    raise exception 'objava_kopija: materijal spremljen iz zajednice ne objavljuje se ponovno' using errcode = '42501';
  end if;
  return new;
end $$;
revoke execute on function public._mreza_ne_kopija() from public, anon, authenticated;
drop trigger if exists community_posts_ne_kopija on public.community_posts;
create trigger community_posts_ne_kopija before insert or update of node_id on public.community_posts
    for each row execute function public._mreza_ne_kopija();

-- ── pomoćne (nitko ih ne zove izravno) ───────────────────────────────────────────────────
create or replace function public._mreza_glasova(p_post uuid)
returns integer language sql stable set search_path = public, pg_temp
as $$ select count(*)::int from public.community_votes v where v.post_id = p_post and v.aktivan $$;
revoke execute on function public._mreza_glasova(uuid) from public, anon, authenticated;

create or replace function public._mreza_moj_glas(p_post uuid, p_uid uuid)
returns boolean language sql stable set search_path = public, pg_temp
as $$ select p_uid is not null and exists (select 1 from public.community_votes v
                                            where v.post_id = p_post and v.user_id = p_uid and v.aktivan) $$;
revoke execute on function public._mreza_moj_glas(uuid, uuid) from public, anon, authenticated;

-- Rang „Najbolje" — JEDNO mjesto formule (zaglavlje: zašto baš ova).
create or replace function public._mreza_rang(p_glasova integer, p_objavljeno timestamptz)
returns double precision language sql stable set search_path = public, pg_temp
as $$ select (greatest(coalesce(p_glasova, 0), 0) + 1)::double precision
             / power(greatest(extract(epoch from (now() - p_objavljeno)), 0) / 3600.0 + 2, 1.5) $$;
revoke execute on function public._mreza_rang(integer, timestamptz) from public, anon, authenticated;

-- Sve `post-img:` putanje u snimci (dubinski; isti obrazac kao `_mreza_slike` za `node-img:`).
create or replace function public._mreza_post_slike(p jsonb)
returns setof text language sql immutable set search_path = public, pg_temp
as $$
  select distinct substr(v #>> '{}', 10)
    from jsonb_path_query(coalesce(p, '{}'::jsonb), 'lax $.** ? (@.type() == "string")') v
   -- SAMO puni oblik koji upisuje `objavi_materijal`: običan tekst koji počinje s `post-img:` (npr. odgovor na
   -- kartici) nije slika i ne smije objavu učiniti nespremljivom (recenzija 24.12.)
   where (v #>> '{}') ~ '^post-img:[0-9a-f-]{36}/[0-9]{1,2}\.(png|jpg|webp|gif)$'
$$;
revoke execute on function public._mreza_post_slike(jsonb) from public, anon, authenticated;

-- Kopija bez video blokova (Leon, 24.12.: video u tuđoj objavi se ne pokreće, commit 726375d6). Na polici
-- renderer video crta normalno, pa bi ga „Spremi" vratio — zato ga BAZA izbacuje iz kopije, dubinski: svaki
-- objekt `{"type": "video"}` u bilo kojem nizu nestaje, poredak ostalih ostaje.
create or replace function public._mreza_bez_videa(j jsonb)
returns jsonb language plpgsql immutable set search_path = public, pg_temp
as $$
begin
  if jsonb_typeof(j) = 'array' then
    return coalesce((select jsonb_agg(public._mreza_bez_videa(e.v) order by e.n)
                       from jsonb_array_elements(j) with ordinality e(v, n)
                      -- `is not distinct from`, NE `=`: objekt BEZ ključa `type` (kartica, pitanje, dio teksta) inače
                      -- daje NULL, `not NULL` je NULL i stavka ispada — kopija je gubila sve kartice (test:mreza-m3)
                      where not (jsonb_typeof(e.v) = 'object' and (e.v ->> 'type') is not distinct from 'video')), '[]'::jsonb);
  elsif jsonb_typeof(j) = 'object' then
    return coalesce((select jsonb_object_agg(o.k, public._mreza_bez_videa(o.v)) from jsonb_each(j) o(k, v)), '{}'::jsonb);
  end if;
  return j;
end $$;
revoke execute on function public._mreza_bez_videa(jsonb) from public, anon, authenticated;

-- Jedna objava prema van s korisnošću (M2 oblik + `korisno` + `moj_glas`).
create or replace function public._mreza_objava_van3(p public.community_posts, p_handle text, p_uid uuid)
returns jsonb language sql stable set search_path = public, pg_temp
as $$
  select public._mreza_objava_van(p, p_handle, p_uid)
      || jsonb_build_object('korisno', public._mreza_glasova(p.id), 'moj_glas', public._mreza_moj_glas(p.id, p_uid))
$$;
revoke execute on function public._mreza_objava_van3(public.community_posts, text, uuid) from public, anon, authenticated;

-- ── POPIS ZAJEDNICE (javno): poredak `novo` | `najbolje`, pretraga po naslovu, opisu i nadimku (javnog profila) ─
create or replace function public.zajednica_popis(p_subject text, p_offset integer, p_poredak text, p_upit text)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_uid    uuid := auth.uid();
  v_od     integer := greatest(coalesce(p_offset, 0), 0);
  v_por    text := coalesce(p_poredak, 'novo');
  v_upit   text := nullif(btrim(coalesce(p_upit, '')), '');
  v_uzorak text;
  r        jsonb;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if v_od > 10000 or v_por not in ('novo', 'najbolje') then raise exception 'neispravno' using errcode = '22023'; end if;
  if v_upit is not null and char_length(v_upit) > 80 then raise exception 'upit_dugacak: najviše 80 znakova' using errcode = '22023'; end if;
  if not exists (select 1 from public.community_subjects s where s.subject_id = p_subject) then
    raise exception 'objava_predmet: nepoznat predmet' using errcode = '22023';
  end if;
  -- korisnikov upit je TEKST, ne uzorak: `%` i `_` ne smiju postati džokeri
  if v_upit is not null then
    v_uzorak := '%' || replace(replace(replace(v_upit, '\', '\\'), '%', '\%'), '_', '\_') || '%';
  end if;

  with kand as (
    select p as red, p.id, p.created_at, i.handle, public._mreza_glasova(p.id) as glasova
      from public.community_posts p
      left join public.profile_identity i on i.user_id = p.author_id
     where p.subject_id = p_subject and p.stanje = 'ziva'
       and not public._mreza_skriven(v_uid, p.author_id)      -- blokirani (M5)
       and (v_uzorak is null
            or p.naslov ilike v_uzorak escape '\'
            or coalesce(p.opis, '') ilike v_uzorak escape '\'
            -- nadimak SAMO javnog profila: inače bi upis nadimka skupio sve objave privatnog autora
            -- na jedno mjesto, a to je baš ono što privatan profil ne pokazuje (recenzija docs-sesije 24.12.).
            -- `= 'public'`, ne `<> 'private'`: `link` znači „ne nabrajaj me", a pretraga po nadimku je nabrajanje
            or (i.visibility = 'public' and coalesce(i.handle, '') ilike v_uzorak escape '\'))
  ), poredano as (
    select k.*, row_number() over (
             order by case when v_por = 'najbolje' then public._mreza_rang(k.glasova, k.created_at) end desc nulls last,
                      k.created_at desc, k.id) as rb
      from kand k
  )
  select jsonb_build_object(
    'predmet', p_subject, 'poredak', v_por, 'upit', v_upit,
    'ukupno', (select count(*) from kand),
    'od', v_od,
    'objave', coalesce((
      select jsonb_agg(public._mreza_objava_van(s.red, s.handle, v_uid)
                       || jsonb_build_object('korisno', s.glasova, 'moj_glas', public._mreza_moj_glas(s.id, v_uid))
                       order by s.rb)
        from poredano s where s.rb > v_od and s.rb <= v_od + 20), '[]'::jsonb))
    into r;
  return r;
end $$;

-- ── KORISNOST JEDNE OBJAVE (javno): broj glasova, moj glas, moja kopija na polici ─────────
create or replace function public.objava_korisnost(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_node uuid;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if not exists (select 1 from public.community_posts where id = p_id and stanje = 'ziva') then
    raise exception 'objava_nema' using errcode = 'P0002';
  end if;
  if v_uid is not null then
    select s.node_id into v_node
      from public.community_saves s join public.nodes n on n.id = s.node_id and n.deleted_at is null
     where s.post_id = p_id and s.user_id = v_uid
     order by s.created_at desc limit 1;
  end if;
  return jsonb_build_object('korisno', public._mreza_glasova(p_id),
                            'moj_glas', case when v_uid is null then null else public._mreza_moj_glas(p_id, v_uid) end,
                            'spremljeno', v_node);
end $$;

-- ── GLAS „KORISNO" (uključi / isključi) ──────────────────────────────────────────────────
create or replace function public.oznaci_korisno(p_id uuid, p_korisno boolean)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_autor uuid; v_stari public.community_votes; v_danas integer;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_korisno is null then raise exception 'neispravno' using errcode = '22023'; end if;
  select author_id into v_autor from public.community_posts where id = p_id and stanje = 'ziva';
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  if v_autor = v_uid then raise exception 'glas_vlastita: svoju objavu ne označavaš' using errcode = '22023'; end if;

  -- jedan po jedan glas istog korisnika: brana broji, pa dva usporedna poziva ne smiju oba proći
  perform pg_advisory_xact_lock(hashtextextended('mreza_glas:' || v_uid::text, 0));
  select * into v_stari from public.community_votes where post_id = p_id and user_id = v_uid for update;
  if v_stari.post_id is null then
    if p_korisno then
      select count(*) into v_danas from public.community_votes
       where user_id = v_uid and created_at > now() - interval '24 hours';
      if v_danas >= 200 then raise exception 'glas_limit: najviše 200 glasova u 24 sata' using errcode = '53400'; end if;
      insert into public.community_votes (post_id, user_id) values (p_id, v_uid);
    end if;
  elsif v_stari.aktivan is distinct from p_korisno then
    if v_stari.updated_at > now() - interval '2 seconds' then
      raise exception 'glas_limit: pričekaj trenutak' using errcode = '53400';
    end if;
    update public.community_votes set aktivan = p_korisno, updated_at = now() where post_id = p_id and user_id = v_uid;
  end if;
  return jsonb_build_object('korisno', p_korisno, 'glasova', public._mreza_glasova(p_id));
end $$;

-- ── SPREMI NA POLICU: priprema za Edge (samo `service_role`) ─────────────────────────────
-- Smije li korisnik spremiti, i što Edge treba kopirati. `vec` = kopija iste verzije već postoji.
-- SVE PROVJERE PRIJE KOPIRANJA SLIKA: polica (moja, živa, folder), kvota čvorova i brana 20/24 h — i
-- pokušaj se ZAPISUJE (red s `pokusaj = p_node`), pa ga brana broji i kad Edge ili upis padnu.
-- Prva verzija nije znala policu i ništa nije pisala: kriva polica u petlji = neograničeno kopiranje slika.
drop function if exists public.mreza_spremi_pripremi(uuid, uuid);
create or replace function public.mreza_spremi_pripremi(p_user uuid, p_post uuid, p_polica uuid, p_node uuid)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare p public.community_posts; v_node uuid; v_putanje text[]; v_pol public.nodes;
begin
  if p_user is null or p_post is null or p_polica is null or p_node is null then raise exception 'neispravno' using errcode = '22023'; end if;
  select * into v_pol from public.nodes where id = p_polica;
  if not found or v_pol.owner_id <> p_user then raise exception 'node_denied: nije tvoj čvor' using errcode = '42501'; end if;
  if v_pol.deleted_at is not null then raise exception 'node_deleted: čvor je obrisan' using errcode = '42501'; end if;
  if v_pol.kind <> 'folder' then raise exception 'spremi_polica: materijal se sprema na policu' using errcode = '22023'; end if;
  select * into p from public.community_posts where id = p_post and stanje = 'ziva';
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  if p.author_id = p_user then raise exception 'spremi_vlastita: ovo je tvoj materijal' using errcode = '22023'; end if;

  -- ista brava kao `spremi_objavu`: brojanje i upis pokušaja ne smiju se preklopiti s usporednim pozivom
  perform pg_advisory_xact_lock(hashtextextended('mreza_spremi:' || p_user::text, 0));
  select s.node_id into v_node
    from public.community_saves s join public.nodes n on n.id = s.node_id and n.deleted_at is null
   where s.post_id = p_post and s.user_id = p_user and s.verzija = p.verzija
   order by s.created_at desc limit 1;
  if v_node is not null then
    return jsonb_build_object('vec', v_node, 'verzija', p.verzija, 'slike', '[]'::jsonb);
  end if;
  if (select count(*) from public.community_saves where user_id = p_user and created_at > now() - interval '24 hours') >= 20 then
    raise exception 'spremi_limit: najviše 20 spremanja u 24 sata' using errcode = '53400';
  end if;
  -- ista granica i poruka kao okidač `_cvor_kvota` (f6-nacrt.sql), ali PRIJE kopiranja slika
  if (select count(*) from public.nodes where owner_id = p_user and deleted_at is null) >= 2000 then
    raise exception 'node_kvota: najviše 2000 polica i materijala — obriši nešto što ti više ne treba' using errcode = '53400';
  end if;
  insert into public.community_saves (post_id, user_id, node_id, verzija, pokusaj) values (p_post, p_user, null, p.verzija, p_node);
  select coalesce(array_agg(s order by s), '{}') into v_putanje from public._mreza_post_slike(public._mreza_bez_videa(p.payload)) s;
  return jsonb_build_object('vec', null, 'verzija', p.verzija, 'slike', to_jsonb(v_putanje));
end $$;
revoke execute on function public.mreza_spremi_pripremi(uuid, uuid, uuid, uuid) from public, anon, authenticated;
grant  execute on function public.mreza_spremi_pripremi(uuid, uuid, uuid, uuid) to service_role;

-- ── SPREMI NA POLICU (korisnik; zove ga Edge s korisnikovim tokenom, ili klijent za snimku bez slika) ─
create or replace function public.spremi_objavu(p_id uuid, p_polica uuid, p_node uuid default null,
                                                p_verzija integer default null, p_slike jsonb default null)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_uid     uuid := auth.uid();
  v_polica  public.nodes;
  p         public.community_posts;
  v_stara   uuid;
  v_putanje text[];
  v_tekst   text;
  v_put     text;
  v_nova    text;
  v_payload jsonb;
  v_node    uuid := coalesce(p_node, gen_random_uuid());
  v_pos     integer;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  v_polica := public._node_own(p_polica);                 -- auth_required · node_denied · node_deleted
  if v_polica.kind <> 'folder' then raise exception 'spremi_polica: materijal se sprema na policu' using errcode = '22023'; end if;

  select * into p from public.community_posts where id = p_id and stanje = 'ziva' for share;
  if not found then raise exception 'objava_nema' using errcode = 'P0002'; end if;
  if p.author_id = v_uid then raise exception 'spremi_vlastita: ovo je tvoj materijal' using errcode = '22023'; end if;
  if p_verzija is not null and p_verzija <> p.verzija then
    -- PT409 = HTTP 409 kroz PostgREST. NE 40001: to je `serialization_failure`, koji se ponavlja sam od sebe,
    -- pa poziv nikad ne vrati odgovor (izmjereno 24.12.: bez odgovora ni poslije 90 s).
    raise exception 'spremi_promijenjena: autor je u međuvremenu objavio novu verziju' using errcode = 'PT409';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('mreza_spremi:' || v_uid::text, 0));
  -- ista verzija, kopija još živa: vrati nju (dvostruki klik i ponovljen zahtjev ne prave duplikat)
  select s.node_id into v_stara
    from public.community_saves s join public.nodes n on n.id = s.node_id and n.deleted_at is null
   where s.post_id = p_id and s.user_id = v_uid and s.verzija = p.verzija
   order by s.created_at desc limit 1;
  if v_stara is not null then
    return jsonb_build_object('node', v_stara, 'nova', false, 'verzija', p.verzija);
  end if;
  -- vlastiti pokušaj ovog poziva (Edge ga je upisao u pripremi) se ne broji: inače 20. spremanje pada samo na sebi
  if (select count(*) from public.community_saves
       where user_id = v_uid and created_at > now() - interval '24 hours'
         and not (node_id is null and pokusaj is not distinct from v_node)) >= 20 then
    raise exception 'spremi_limit: najviše 20 spremanja u 24 sata' using errcode = '53400';
  end if;

  -- SLIKE: svaka `post-img:` mora imati kopiju u MOM prefiksu, pod OVIM čvorom, i ona mora postojati
  v_payload := public._mreza_bez_videa(p.payload);      -- video se ne prenosi (vidi `_mreza_bez_videa`)
  select coalesce(array_agg(x order by x), '{}') into v_putanje from public._mreza_post_slike(v_payload) x;
  if coalesce(array_length(v_putanje, 1), 0) > 0 then
    if p_node is null or p_slike is null or jsonb_typeof(p_slike) <> 'object' then
      raise exception 'spremi_slike: slike nisu pripremljene' using errcode = '22023';
    end if;
    v_tekst := v_payload::text;
    foreach v_put in array v_putanje loop
      v_nova := p_slike ->> v_put;
      if v_nova is null or v_nova !~ ('^' || v_uid::text || '/' || p_node::text || '/[0-9]{1,2}\.(png|jpg|webp|gif)$')
         or not exists (select 1 from storage.objects o where o.bucket_id = 'node-images' and o.name = v_nova) then
        raise exception 'spremi_slike: slika nije pripremljena' using errcode = '22023';
      end if;
      -- obje strane su iz zatvorene abecede (uuid/broj.ext), pa je zamjena niza u tekstu sigurna
      v_tekst := replace(v_tekst, '"post-img:' || v_put || '"', '"node-img:' || v_nova || '"');
    end loop;
    v_payload := v_tekst::jsonb;
    if exists (select 1 from public._mreza_post_slike(v_payload)) then
      raise exception 'spremi_slike: slika nije pripremljena' using errcode = '22023';
    end if;
  end if;
  perform public._provjeri_sadrzaj(v_payload);            -- kopija je MOJ materijal: isti profil kao svaki upis

  if exists (select 1 from public.nodes where id = v_node) then
    raise exception 'neispravno' using errcode = '22023';
  end if;
  select coalesce(max(position), -1) + 1 into v_pos
    from public.nodes where owner_id = v_uid and parent_id = p_polica and deleted_at is null;
  insert into public.nodes (id, owner_id, parent_id, kind, name, position, source_post_id, source_saved_at)
  values (v_node, v_uid, p_polica, 'study', p.naslov, v_pos, p.id, now());   -- `_cvor_kvota` i `nodes_validate` rade ovdje
  insert into public.node_content (node_id, payload) values (v_node, v_payload);

  -- Edge je pokušaj već upisao (`mreza_spremi_pripremi`, `pokusaj = čvor`): popuni ga, inače bi uspjeh brojao dvaput
  update public.community_saves set node_id = v_node, verzija = p.verzija
   where user_id = v_uid and post_id = p_id and pokusaj = v_node and node_id is null;
  if not found then
    insert into public.community_saves (post_id, user_id, node_id, verzija) values (p_id, v_uid, v_node, p.verzija);
  end if;
  return jsonb_build_object('node', v_node, 'nova', true, 'verzija', p.verzija);
end $$;

-- ── IZVOR MOJIH KOPIJA (vlasnik): „Iz zajednice · @nadimak" na polici i u materijalu ──────
-- Samo MOJI živi čvorovi koji su kopija. Objava, predmet i autor izlaze SAMO dok je objava živa;
-- inače je red `{node, objava: null, …}` (kopija bez potpisa). Najviše 2 000 id-ova po pozivu.
create or replace function public.materijal_izvor(p_nodes uuid[])
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_nodes is null or coalesce(array_length(p_nodes, 1), 0) > 2000 then raise exception 'neispravno' using errcode = '22023'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'node', n.id,
             'objava', case when p.stanje = 'ziva' then p.id end,
             'predmet', case when p.stanje = 'ziva' then p.subject_id end,
             'autor', case when p.stanje = 'ziva' then i.handle end)
             order by n.id)
      from public.nodes n
      left join public.community_posts p on p.id = n.source_post_id
      left join public.profile_identity i on i.user_id = p.author_id
     where n.id = any (p_nodes) and n.owner_id = v_uid and n.deleted_at is null
       and n.source_saved_at is not null), '[]'::jsonb);
end $$;

-- ── JAVNI PROFIL `#/u/<nadimak>` (javno) ─────────────────────────────────────────────────
create or replace function public.profil_javni(p_handle text, p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_h   text := lower(btrim(coalesce(p_handle, '')));
  v_od  integer := greatest(coalesce(p_offset, 0), 0);
  i     public.profile_identity;
  v_moj boolean;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if v_h !~ '^[a-z0-9_]{3,20}$' or v_od > 10000 then raise exception 'profil_nema' using errcode = 'P0002'; end if;
  select * into i from public.profile_identity where handle = v_h;
  if not found then raise exception 'profil_nema' using errcode = 'P0002'; end if;
  v_moj := v_uid is not null and v_uid = i.user_id;

  if i.visibility = 'private' and not v_moj then
    return jsonb_build_object('nadimak', i.handle, 'privatan', true, 'moj', false);
  end if;
  if public._mreza_skriven(v_uid, i.user_id) then      -- blokirao sam ga (M5): ni opis ni objave
    return jsonb_build_object('nadimak', i.handle, 'privatan', false, 'moj', false, 'blokiran', true,
                              'ukupno', 0, 'korisno', 0, 'od', v_od, 'objave', '[]'::jsonb);
  end if;
  return jsonb_build_object(
    'nadimak', i.handle, 'privatan', false, 'moj', v_moj,
    'vidljivost', case when v_moj then i.visibility end,      -- svoju postavku vidi samo vlasnik
    'ime', i.display_name, 'opis', i.bio,
    'ukupno', (select count(*) from public.community_posts where author_id = i.user_id and stanje = 'ziva'),
    'korisno', (select count(*) from public.community_votes v join public.community_posts p on p.id = v.post_id
                 where p.author_id = i.user_id and p.stanje = 'ziva' and v.aktivan),
    'od', v_od,
    'objave', coalesce((
      select jsonb_agg(public._mreza_objava_van3(p, i.handle, v_uid) order by p.created_at desc, p.id)
        from public.community_posts p
       where p.id in (select id from public.community_posts
                       where author_id = i.user_id and stanje = 'ziva'
                       order by created_at desc, id limit 20 offset v_od)), '[]'::jsonb));
end $$;

-- ── VIDLJIVOST PROFILA (vlasnik) ─────────────────────────────────────────────────────────
create or replace function public.set_profile_visibility(p_vidljivost text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_v text := lower(btrim(coalesce(p_vidljivost, '')));
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if v_v not in ('private', 'link', 'public') then raise exception 'neispravno' using errcode = '22023'; end if;
  insert into public.profile_identity (user_id, visibility) values (v_uid, v_v)
  on conflict (user_id) do update set visibility = excluded.visibility;
  return jsonb_build_object('vidljivost', v_v);
end $$;

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.zajednica_popis(text, integer, text, text) from public;
revoke execute on function public.objava_korisnost(uuid) from public;
revoke execute on function public.profil_javni(text, integer) from public;
grant  execute on function public.zajednica_popis(text, integer, text, text) to anon, authenticated;
grant  execute on function public.objava_korisnost(uuid) to anon, authenticated;
grant  execute on function public.profil_javni(text, integer) to anon, authenticated;

revoke execute on function public.oznaci_korisno(uuid, boolean) from public, anon;
revoke execute on function public.spremi_objavu(uuid, uuid, uuid, integer, jsonb) from public, anon;
revoke execute on function public.set_profile_visibility(text) from public, anon;
revoke execute on function public.materijal_izvor(uuid[]) from public, anon;
grant  execute on function public.oznaci_korisno(uuid, boolean) to authenticated;
grant  execute on function public.spremi_objavu(uuid, uuid, uuid, integer, jsonb) to authenticated;
grant  execute on function public.set_profile_visibility(text) to authenticated;
grant  execute on function public.materijal_izvor(uuid[]) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.zajednica_popis(text, integer, text, text), public.objava_korisnost(uuid),
      public.profil_javni(text, integer), public.oznaci_korisno(uuid, boolean),
      public.spremi_objavu(uuid, uuid, uuid, integer, jsonb), public.set_profile_visibility(text),
      public.mreza_spremi_pripremi(uuid, uuid, uuid, uuid), public.materijal_izvor(uuid[])
      from mcp_klijent;
  end if;
end $$;
