-- =====================================================
-- MREŽA M7 — OBAVIJESTI U APLIKACIJI (netko je odgovorio, prihvatio odgovor ili spremio materijal)
-- Plan: docs/plan/MREZA.md §5 · POSLIJE m2, m3, m4 i m5 (čita `_mreza_skriven` i njihove tablice)
-- Idempotentno: smije se pustiti više puta.
--
-- ── ŠTO DONOSI ──────────────────────────────────────────────────────────────────────────
--   `community_notifications`  jedan red = jedna obavijest jednom primatelju; piše je ISKLJUČIVO okidač
--   RPC (samo prijavljen): `obavijesti_broj` (brojka na zvonu) · `obavijesti_popis` · `obavijesti_vidjene`
--
--   vrsta         kome                                   kad
--   `komentar`    autoru objave ili rasprave              netko je pisao pod njom
--   `odgovor`     autoru komentara                        netko je odgovorio na njegov komentar
--   `prihvacen`   autoru odgovora                         autor pitanja ga je prihvatio
--   `spremljeno`  autoru objave                           netko ju je spremio na svoju policu
--
-- ── MODEL (odluke; mijenjaju se samo uz razlog) ─────────────────────────────────────────
--   • OKIDAČI, a ne izmjene RPC-ova iz M3 i M4: vrijede za svaki budući put upisa.
--   • SPREMANJE JE BEZ IMENA: jedan red po objavi, s brojem ljudi. Tko je spremio, autor ne saznaje ni ovdje.
--     Ista osoba se broji jednom (nova verzija ili druga polica ne diže broj).
--   • OBAVIJEST NE ČUVA TEKST. Čita ga iz izvora, pa povučeno, uklonjeno i obrisano nestaje i odavde, bez čišćenja.
--   • BROJ I POPIS ČITAJU ISTU FUNKCIJU (`_mreza_obavijesti`): zvono ne smije pokazivati broj kojeg na popisu nema.
--   • BLOKIRANI (M5): od njega ne nastaje obavijest, a postojeće se ne vide dok blokada traje
--     (osim `spremljeno`, koje ne zna tko je spremio).
--   • JEDAN DOGAĐAJ = JEDNA OBAVIJEST po osobi: odgovor na moj komentar pod mojom objavom je samo `odgovor`.
--     O vlastitim radnjama nema obavijesti. Poništeno pa ponovno isto prihvaćanje ne javlja drugi put.
--   • VIDJENO se bilježi pri otvaranju popisa, do vremena NAJNOVIJE dostavljene (`do`): što stigne dok popis stoji, ostaje novo.
--     S više od 20 novih, iduće stranice stižu već viđene.
--   • Za glas „korisno" i novog pratitelja obavijesti nema (praćenje je privatno, M5).
--   • STAROST: prikazuje se 90 dana; stariji redovi brišu se kad primatelj otvori popis s nečim novim.
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Tablica: RLS uključen BEZ politika, bez grantova. Identitet samo `auth.uid()`; nijedan odgovor ne nosi `user_id`.
--   • AI-token (`client_id` u JWT-u) ne smije ništa: `_mreza_ai_zabrana()` je prvi redak SVAKOG RPC-a.
--   • Brisanje računa nosi obavijesti koje je dobio i one koje nose njegovo ime (`on delete cascade`). `spremljeno`
--     ostaje: to je samo broj, bez veze s osobom, i zato se ne smanjuje.
-- =====================================================

-- ── TABLICA ──────────────────────────────────────────────────────────────────────────────
create table if not exists public.community_notifications (
    id         uuid primary key default gen_random_uuid(),
    user_id    uuid not null references auth.users(id) on delete cascade,
    vrsta      text not null check (vrsta in ('komentar', 'odgovor', 'prihvacen', 'spremljeno')),
    akter_id   uuid references auth.users(id) on delete cascade,
    post_id    uuid references public.community_posts(id) on delete cascade,
    thread_id  uuid references public.community_threads(id) on delete cascade,
    comment_id uuid references public.community_comments(id) on delete cascade,
    broj       integer not null default 1,
    vidjeno    boolean not null default false,
    created_at timestamptz not null default clock_timestamp(),   -- ne `now()`: spora transakcija bi stigla sa starim vremenom, već „viđena"
    constraint community_notifications_cilj_chk check ((post_id is null) <> (thread_id is null)),
    -- `spremljeno` nema aktera ni komentara: ime se ne može otkriti ni greškom u RPC-u
    constraint community_notifications_vrsta_chk check (
      case when vrsta = 'spremljeno' then akter_id is null and comment_id is null and post_id is not null
           else akter_id is not null and comment_id is not null end)
);
alter table public.community_notifications enable row level security;
revoke all on public.community_notifications from public, anon, authenticated;
create unique index if not exists community_notifications_komentar_uidx on public.community_notifications (comment_id, vrsta, user_id) where comment_id is not null;
create unique index if not exists community_notifications_spremljeno_uidx on public.community_notifications (post_id) where vrsta = 'spremljeno';
create index if not exists community_notifications_popis_idx  on public.community_notifications (user_id, created_at desc);
create index if not exists community_notifications_novo_idx   on public.community_notifications (user_id, created_at desc) where not vidjeno;
alter table public.community_notifications alter column created_at set default clock_timestamp();
-- strani ključevi: bez indeksa bi brisanje računa ili objave čitalo cijelu tablicu
create index if not exists community_notifications_akter_idx  on public.community_notifications (akter_id)  where akter_id is not null;
create index if not exists community_notifications_post_idx   on public.community_notifications (post_id)   where post_id is not null;
create index if not exists community_notifications_thread_idx on public.community_notifications (thread_id) where thread_id is not null;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_notifications from mcp_klijent;
  end if;
end $$;

-- ── OKIDAČI ──────────────────────────────────────────────────────────────────────────────
create or replace function public._mreza_obavijesti_komentar()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$
declare v_vlasnik uuid; v_rod uuid;
begin
  if new.stanje <> 'ziva' then return new; end if;
  if new.post_id is not null then select author_id into v_vlasnik from public.community_posts where id = new.post_id;
  else select author_id into v_vlasnik from public.community_threads where id = new.thread_id; end if;
  if new.parent_id is not null then select author_id into v_rod from public.community_comments where id = new.parent_id; end if;

  insert into public.community_notifications (user_id, vrsta, akter_id, post_id, thread_id, comment_id)
  select x.kome, x.vrsta, new.author_id, new.post_id, new.thread_id, new.id
    from (values (v_rod, 'odgovor'), (case when v_vlasnik is distinct from v_rod then v_vlasnik end, 'komentar')) as x(kome, vrsta)
   where x.kome is not null and x.kome <> new.author_id and not public._mreza_skriven(x.kome, new.author_id)
  on conflict do nothing;
  return new;
end $$;
revoke execute on function public._mreza_obavijesti_komentar() from public, anon, authenticated;
create or replace trigger community_comments_obavijest after insert on public.community_comments
    for each row execute function public._mreza_obavijesti_komentar();

create or replace function public._mreza_obavijesti_prihvacen()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$ begin
  insert into public.community_notifications (user_id, vrsta, akter_id, thread_id, comment_id)
  select c.author_id, 'prihvacen', new.author_id, new.id, c.id
    from public.community_comments c
   where c.id = new.prihvacen and c.author_id <> new.author_id and not public._mreza_skriven(c.author_id, new.author_id)
  on conflict do nothing;
  return new;
end $$;
revoke execute on function public._mreza_obavijesti_prihvacen() from public, anon, authenticated;
create or replace trigger community_threads_obavijest after update of prihvacen on public.community_threads
    for each row when (new.prihvacen is not null and new.prihvacen is distinct from old.prihvacen)
    execute function public._mreza_obavijesti_prihvacen();

-- USPJEH je red s čvorom: Edge prvo upiše pokušaj (`node_id` NULL, m3-korisnost.sql) i uspjeh ga popuni.
create or replace function public._mreza_obavijesti_spremljeno()
returns trigger language plpgsql security definer set search_path = public, pg_temp
as $$ begin
  if new.node_id is null or (tg_op = 'UPDATE' and old.node_id is not null) then return new; end if;
  if exists (select 1 from public.community_saves s
              where s.post_id = new.post_id and s.user_id = new.user_id and s.id <> new.id and s.node_id is not null) then
    return new;
  end if;
  insert into public.community_notifications as n (user_id, vrsta, post_id)
  select p.author_id, 'spremljeno', p.id from public.community_posts p
   where p.id = new.post_id and p.author_id <> new.user_id and not public._mreza_skriven(p.author_id, new.user_id)
  on conflict (post_id) where vrsta = 'spremljeno'
  do update set broj = case when n.created_at > now() - interval '90 days' then n.broj + 1 else 1 end,
                vidjeno = false, created_at = clock_timestamp();
  return new;
end $$;
revoke execute on function public._mreza_obavijesti_spremljeno() from public, anon, authenticated;
create or replace trigger community_saves_obavijest after insert or update of node_id on public.community_saves
    for each row execute function public._mreza_obavijesti_spremljeno();

-- ── ŠTO PRIMATELJ SMIJE VIDJETI (jedini izvor za broj i popis) ───────────────────────────
-- ⚠️ BEZ `set search_path`, svjesno: s njim je Postgres ne ugradi u upit, pa `limit` i indeks ne vrijede i broj čita
-- sve obavijesti korisnika (izmjereno: 50 000 redova, 160 ms). Imena su puna, a putanju drži RPC koji je zove.
create or replace function public._mreza_obavijesti(p_uid uuid)
returns setof public.community_notifications language sql stable
as $$
  select n.*
    from public.community_notifications n
    left join public.community_posts p    on p.id = n.post_id
    left join public.community_threads t  on t.id = n.thread_id
    left join public.community_comments c on c.id = n.comment_id
   where n.user_id = p_uid and n.created_at > now() - interval '90 days'
     and coalesce(p.stanje, t.stanje) = 'ziva'
     and (n.comment_id is null or c.stanje = 'ziva')
     and (n.vrsta <> 'prihvacen' or t.prihvacen = n.comment_id)
     and (n.akter_id is null or not public._mreza_skriven(p_uid, n.akter_id))
$$;
revoke execute on function public._mreza_obavijesti(uuid) from public, anon, authenticated;

-- ── RPC ──────────────────────────────────────────────────────────────────────────────────
-- Najviše 100: zvono ionako piše „99+", a brojanje ne smije rasti s popisom.
create or replace function public.obavijesti_broj()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  return jsonb_build_object('novih',
    (select count(*) from (select 1 from public._mreza_obavijesti(v_uid) o where not o.vidjeno limit 100) x));
end $$;

create or replace function public.obavijesti_popis(p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid(); v_od integer := greatest(coalesce(p_offset, 0), 0); v_stavke jsonb;
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if v_od > 10000 then raise exception 'neispravno' using errcode = '22023'; end if;
  perform public._mreza_citanje();      -- popis nosi isječke tuđih komentara (prekidač, m8)
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', o.id, 'vrsta', o.vrsta, 'kad', o.created_at, 'novo', not o.vidjeno,
           'autor', i.handle, 'broj', o.broj,
           'cilj', case when o.post_id is not null then 'objava' else 'rasprava' end,
           'cilj_id', coalesce(o.post_id, o.thread_id),
           'predmet', coalesce(p.subject_id, t.subject_id), 'naslov', coalesce(p.naslov, t.naslov),
           'komentar', o.comment_id,
           'isjecak', left(regexp_replace(c.tekst, '\s+', ' ', 'g'), 140))
           order by o.created_at desc, o.id), '[]'::jsonb)
    into v_stavke
    from (select * from public._mreza_obavijesti(v_uid) order by created_at desc, id limit 21 offset v_od) o
    left join public.community_posts p    on p.id = o.post_id
    left join public.community_threads t  on t.id = o.thread_id
    left join public.community_comments c on c.id = o.comment_id
    left join public.profile_identity i   on i.user_id = o.akter_id;
  return jsonb_build_object('od', v_od, 'ima', jsonb_array_length(v_stavke) > 20,
    'do', v_stavke -> 0 -> 'kad', 'stavke', case when jsonb_array_length(v_stavke) > 20 then v_stavke - 20 else v_stavke end);
end $$;

-- `p_do` je `do` s prve stranice popisa. Briše i vlastite redove starije od 90 dana (nema ih tko drugi).
create or replace function public.obavijesti_vidjene(p_do timestamptz)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_do is null then raise exception 'neispravno' using errcode = '22023'; end if;
  delete from public.community_notifications where user_id = v_uid and created_at <= now() - interval '90 days';
  update public.community_notifications set vidjeno = true where user_id = v_uid and not vidjeno and created_at <= p_do;
  return public.obavijesti_broj();
end $$;

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.obavijesti_broj() from public, anon;
revoke execute on function public.obavijesti_popis(integer) from public, anon;
revoke execute on function public.obavijesti_vidjene(timestamptz) from public, anon;
grant  execute on function public.obavijesti_broj() to authenticated;
grant  execute on function public.obavijesti_popis(integer) to authenticated;
grant  execute on function public.obavijesti_vidjene(timestamptz) to authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.obavijesti_broj(), public.obavijesti_popis(integer), public.obavijesti_vidjene(timestamptz) from mcp_klijent;
  end if;
end $$;
