-- =====================================================
-- MREŽA — MAIL-SAŽETAK OBAVIJESTI, UZ PRISTANAK (MREZA.md §8, red 5)
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE m7-obavijesti.sql, m7c-prijava-mail.sql
-- i m8-prekidac.sql. Idempotentno, additivno.
--
-- ZAŠTO: tko postavi pitanje pa ode, za odgovor sazna tek kad sam opet otvori aplikaciju.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   pg_cron (5 min) → `_mreza_mail_poziv` → pg_net → Edge `mail-sazetak` → `mail_sazetak_uzmi` → Resend
--   → `mail_sazetak_poslano`. Komentar ne čeka mail i ne može pasti zbog njega.
--   • PRISTANAK JE ZASEBAN od „Obavijesti mailom" (`mail_consent`): druga svrha, drugi prekidač. Bez retka = isključeno.
--     Javlja se samo ono što je stiglo POSLIJE uključivanja.
--   • Šalje se `komentar`, `odgovor` i `prihvacen`, i to samo ako ih primatelj u aplikaciji još nije vidio: ni u Obavijestima
--     ni u samoj raspravi (`obavijesti_procitane` označi viđenim ono što je stvarno prikazano).
--     Spremanja na policu nisu razlog za mail.
--   • Prvi mail ide 15 minuta poslije događaja (tko je još na stranici, vidi ga ondje), a zatim NAJVIŠE JEDAN U 24 SATA.
--     Što u međuvremenu stigne, ide zajedno u sljedeći. Isto se ne javlja dvaput.
--   • ISTO PRAVILO VIDLJIVOSTI kao zvono (`_mreza_obavijesti`): povučeno, uklonjeno i blokirano ne ide u mail.
--   • U MAIL NE IDE TUĐI TEKST: ni komentar, ni nadimak, ni naslov tuđe objave. Samo brojevi, naslov VLASTITE objave i poveznica.
--     Inače bi mail s naše adrese nosio uvredu ili spam koji nitko nije stigao ukloniti.
--   • Svatko dobiva SVOJ poziv prema Resendu i svoju potvrdu: jedna odbijena adresa ne zadržava ostale. Padne li slanje, pokušaj se
--     ponavlja sve rjeđe (20 min, 40 min … najviše oko 21 h). Padne li tek potvrda, a stigne i novi odgovor, mail može stići dvaput.
--   • Tko se odjavi dok mail već putuje (sekunde), može dobiti još taj jedan.
--   • Zatvorena mreža (M8) ne šalje: poveznica iz maila ne bi radila.
--   • Edge funkciju smije pozvati tko god ima javni ključ: poziv bez ulaza može samo poslati ono što je ionako na redu.
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • Tablica: RLS bez politika, bez grantova. Svatko čita i mijenja samo svoj izbor (`auth.uid()`); AI-token ne smije ništa.
--   • Adresu i popis dobiva samo `service_role`. Odjava iz maila ide potpisanim tokenom kroz `mail-unsubscribe`.
-- =====================================================

create table if not exists public.community_mail_sazetak (
    user_id      uuid primary key references auth.users(id) on delete cascade,
    ukljuceno    boolean not null default false,
    promijenjeno timestamptz not null default now(),      -- dokaz pristanka: kada…
    izvor        text not null check (izvor in ('obavijesti', 'rasprava', 'objava', 'odjava')),   -- …i gdje
    jezik        text not null default 'hr' check (jezik in ('hr', 'en')),
    pokusaj      timestamptz,
    neuspjeha    integer not null default 0,
    poslano      timestamptz
);
alter table public.community_mail_sazetak enable row level security;
revoke all on public.community_mail_sazetak from public, anon, authenticated;
create index if not exists community_mail_sazetak_ukljuceno_idx on public.community_mail_sazetak (user_id) where ukljuceno;

alter table public.community_notifications add column if not exists mailano timestamptz;

-- ── IZBOR KORISNIKA ──────────────────────────────────────────────────────────────────────
create or replace function public.mail_sazetak_stanje()
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  return jsonb_build_object('ukljuceno', coalesce((select ukljuceno from public.community_mail_sazetak where user_id = v_uid), false));
end $$;

-- Ponovljen isti izbor ne pomiče vrijeme pristanka (i ne preskače ono što čeka), samo osvježi jezik.
create or replace function public.mail_sazetak_postavi(p_ukljuceno boolean, p_izvor text, p_jezik text default 'hr')
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_ukljuceno is null or p_izvor is null or p_izvor not in ('obavijesti', 'rasprava', 'objava')
     or p_jezik is null or p_jezik not in ('hr', 'en') then
    raise exception 'neispravno' using errcode = '22023';
  end if;
  insert into public.community_mail_sazetak as s (user_id, ukljuceno, izvor, jezik) values (v_uid, p_ukljuceno, p_izvor, p_jezik)
  on conflict (user_id) do update
     set jezik = excluded.jezik,
         izvor        = case when s.ukljuceno is distinct from excluded.ukljuceno then excluded.izvor else s.izvor end,
         promijenjeno = case when s.ukljuceno is distinct from excluded.ukljuceno then now() else s.promijenjeno end,
         ukljuceno    = excluded.ukljuceno;
  return jsonb_build_object('ukljuceno', p_ukljuceno);
end $$;

-- Odgovor pročitan u raspravi ili pod objavom: klijent javi koje je komentare prikazao. Mijenja samo vlastite obavijesti.
create or replace function public.obavijesti_procitane(p_komentari uuid[])
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_uid uuid := auth.uid();
begin
  perform public._mreza_ai_zabrana();
  if v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if p_komentari is null or cardinality(p_komentari) > 200 then raise exception 'neispravno' using errcode = '22023'; end if;
  update public.community_notifications set vidjeno = true where user_id = v_uid and not vidjeno and comment_id = any (p_komentari);
  return public.obavijesti_broj();
end $$;

-- ── TKO JE NA REDU ───────────────────────────────────────────────────────────────────────
-- ⚠️ Obje BEZ `set search_path`, iz istog razloga kao `_mreza_obavijesti` (m7): inače se ne ugrade u upit. Imena su puna.
create or replace function public._mreza_mail_stavke(p_uid uuid, p_od timestamptz)
returns setof public.community_notifications language sql stable
as $$
  select o.* from public._mreza_obavijesti(p_uid) o
   where not o.vidjeno and o.mailano is null and o.vrsta <> 'spremljeno' and o.created_at > p_od
$$;

create or replace function public._mreza_mail_na_redu()
returns setof uuid language sql stable
as $$
  select s.user_id
    from public.community_mail_sazetak s join auth.users u on u.id = s.user_id
   where s.ukljuceno and u.email is not null and u.email_confirmed_at is not null and u.deleted_at is null
     and (u.banned_until is null or u.banned_until < now())
     and exists (select 1 from public.community_switch x where x.id and x.stanje <> 'zatvoreno')
     and (s.poslano is null or s.poslano < now() - interval '24 hours')
     and (s.pokusaj is null or s.pokusaj < now() - interval '10 minutes' * power(2, least(s.neuspjeha, 7)))
     and exists (select 1 from public._mreza_mail_stavke(s.user_id, s.promijenjeno) o where o.created_at < now() - interval '15 minutes')
$$;
revoke execute on function public._mreza_mail_stavke(uuid, timestamptz), public._mreza_mail_na_redu() from public, anon, authenticated, service_role;

-- ── ZA EDGE FUNKCIJU `mail-sazetak` (samo `service_role`) ────────────────────────────────
-- Najviše 20 primatelja po pozivu (šalje se jedan po jedan), prvo oni koji najdulje nisu dobili mail; null = nitko nije na redu ili drugi poziv upravo uzima.
create or replace function public.mail_sazetak_uzmi()
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_ko uuid[]; r jsonb;
begin
  if not pg_try_advisory_xact_lock(hashtextextended('mreza_mail_sazetak', 0)) then return null; end if;
  select array_agg(x.user_id) into v_ko from (select s.user_id from public._mreza_mail_na_redu() id join public.community_mail_sazetak s on s.user_id = id
                                                order by greatest(s.poslano, s.pokusaj) nulls first, s.user_id limit 20) x;
  if v_ko is null then return null; end if;

  select jsonb_agg(jsonb_build_object(
           'korisnik', s.user_id, 'adresa', btrim(u.email), 'jezik', s.jezik,
           'obavijesti', (select jsonb_agg(o.id) from public._mreza_mail_stavke(s.user_id, s.promijenjeno) o),
           'stavke', (select jsonb_agg(jsonb_build_object('vrsta', g.vrsta, 'cilj', g.cilj, 'cilj_id', g.cilj_id, 'predmet', g.predmet,
                                                          'naslov', g.naslov, 'broj', g.broj) order by g.zadnja desc, g.cilj_id, g.vrsta)
                        from (select o.vrsta, case when o.post_id is not null then 'objava' else 'rasprava' end as cilj,
                                     coalesce(o.post_id, o.thread_id) as cilj_id, coalesce(p.subject_id, t.subject_id) as predmet,
                                     -- samo vlastiti naslov; tuđi je tuđi tekst
                                     case when coalesce(p.author_id, t.author_id) = s.user_id then coalesce(p.naslov, t.naslov) end as naslov,
                                     count(*) as broj, max(o.created_at) as zadnja
                                from public._mreza_mail_stavke(s.user_id, s.promijenjeno) o
                                left join public.community_posts p   on p.id = o.post_id
                                left join public.community_threads t on t.id = o.thread_id
                               group by 1, 2, 3, 4, 5) g)))
    into r
    from public.community_mail_sazetak s join auth.users u on u.id = s.user_id
   where s.user_id = any (v_ko) and s.ukljuceno;
  update public.community_mail_sazetak set pokusaj = clock_timestamp(), neuspjeha = neuspjeha + 1 where user_id = any (v_ko);
  return r;
end $$;

-- `p_poslano` = [{ "korisnik": uuid, "obavijesti": [uuid, …] }]. Javljene su TOČNO one iz popisa; novije čekaju sljedeći mail.
create or replace function public.mail_sazetak_poslano(p_poslano jsonb)
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
begin
  if p_poslano is null or jsonb_typeof(p_poslano) <> 'array' then raise exception 'neispravno' using errcode = '22023'; end if;
  update public.community_notifications n set mailano = clock_timestamp()
    from jsonb_array_elements(p_poslano) k, jsonb_array_elements_text(k -> 'obavijesti') o
   where n.id = o::uuid and n.user_id = (k ->> 'korisnik')::uuid;
  update public.community_mail_sazetak s set poslano = clock_timestamp(), neuspjeha = 0
    from jsonb_array_elements(p_poslano) k where s.user_id = (k ->> 'korisnik')::uuid;
end $$;

-- Odjava iz maila: Edge `mail-unsubscribe` prije toga provjeri potpis. Nepostojeći račun nije greška.
create or replace function public.mail_sazetak_odjavi(p_user uuid)
returns void language sql volatile security definer set search_path = public, pg_temp
as $$
  update public.community_mail_sazetak set ukljuceno = false, promijenjeno = now(), izvor = 'odjava' where user_id = p_user and ukljuceno;
$$;

-- ── RASPORED ─────────────────────────────────────────────────────────────────────────────
create or replace function public._mreza_mail_poziv()
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_url text; v_key text;
begin
  if not exists (select 1 from public._mreza_mail_na_redu()) then return; end if;
  select decrypted_secret into v_url from vault.decrypted_secrets where name = 'mreza_edge_url';
  select decrypted_secret into v_key from vault.decrypted_secrets where name = 'mreza_edge_key';
  if v_url is null or v_key is null or v_url !~ '^https://[a-z0-9]+\.supabase\.co/functions/v1/objava-slike$' then
    raise log 'mreza: mail-sažetak preskočen — Vault nema mreza_edge_url / mreza_edge_key';
    return;
  end if;
  perform net.http_post(
    url := replace(v_url, '/objava-slike', '/mail-sazetak'),
    headers := jsonb_build_object('Content-Type', 'application/json', 'apikey', v_key, 'Authorization', 'Bearer ' || v_key),
    body := '{}'::jsonb,
    timeout_milliseconds := 20000);
end $$;

select cron.unschedule(jobname) from cron.job where jobname = 'mreza-mail-sazetak';
select cron.schedule('mreza-mail-sazetak', '*/5 * * * *', 'select public._mreza_mail_poziv()');

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.mail_sazetak_stanje(), public.mail_sazetak_postavi(boolean, text, text) from public, anon;
grant  execute on function public.mail_sazetak_stanje(), public.mail_sazetak_postavi(boolean, text, text) to authenticated;
revoke execute on function public.obavijesti_procitane(uuid[]) from public, anon;
grant  execute on function public.obavijesti_procitane(uuid[]) to authenticated;
revoke execute on function public.mail_sazetak_uzmi(), public.mail_sazetak_poslano(jsonb), public.mail_sazetak_odjavi(uuid) from public, anon, authenticated;
grant  execute on function public.mail_sazetak_uzmi(), public.mail_sazetak_poslano(jsonb), public.mail_sazetak_odjavi(uuid) to service_role;
revoke execute on function public._mreza_mail_poziv() from public, anon, authenticated, service_role;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.community_mail_sazetak from mcp_klijent;
    revoke execute on function public.obavijesti_procitane(uuid[]), public.mail_sazetak_stanje(), public.mail_sazetak_postavi(boolean, text, text), public.mail_sazetak_uzmi(),
      public.mail_sazetak_poslano(jsonb), public.mail_sazetak_odjavi(uuid), public._mreza_mail_stavke(uuid, timestamptz),
      public._mreza_mail_na_redu(), public._mreza_mail_poziv() from mcp_klijent;
  end if;
end $$;
