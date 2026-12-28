-- =====================================================
-- MREŽA — MAIL ADMINISTRATORU O PRIJAVLJENOM SADRŽAJU (MREZA.md §8, red 1)
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE m2-objave.sql, m4-rasprava.sql i
-- m7b-prijava-profila.sql. Idempotentno, additivno.
--
-- ZAŠTO: red prijava se vidi samo na `editor.html?view=admin`. Dok ga nitko ne otvori, za prijavu nitko ne zna.
--
-- ── MODEL ───────────────────────────────────────────────────────────────────────────────
--   pg_cron (5 min) → `_mreza_prijave_mail_poziv` → pg_net → Edge `prijava-mail` → `mreza_prijave_mail_uzmi`
--   → Resend → `mreza_prijave_mail_poslano`. Prijava korisnika ne čeka mail i ne može pasti zbog njega.
--   • Najviše jedan mail na sat; sve što stigne u međuvremenu ide zajedno u sljedeći.
--   • `javljeno` je na RETKU prijave, ne jedna oznaka „do kada": prijava čija transakcija završi poslije oznake,
--     a počela je prije nje, inače se nikad ne bi javila. Ponovno otvorena prijava dobiva nov `created_at`, pa se javi opet.
--   • Prijava riješena prije slanja se ne javlja.
--   • Padne li slanje, redovi ostaju nejavljeni i pokušaj se ponavlja za 5 minuta. Padne li tek potvrda, mail može
--     stići dvaput: bolje dvaput nego nijednom.
--   • Mail nosi samo BROJEVE i razloge. Prijavljeni tekst, napomena i nadimci ne izlaze iz baze.
--   • Primatelji su svi s ulogom `admin` i potvrđenom adresom. Pristanak na obavijesti se ne traži: ovo je radna poruka.
--   • Edge funkciju smije pozvati tko god ima javni ključ, kao `objava-slike` {pocisti}: poziv bez ulaza može samo
--     poslati mail koji je ionako na redu, a odgovor je uvijek isti.
-- Adresa funkcije se izvodi iz `mreza_edge_url` u Vaultu (isti projekt), pa nova tajna ne treba.
-- =====================================================

alter table public.community_reports      add column if not exists javljeno timestamptz;
alter table public.community_text_reports add column if not exists javljeno timestamptz;

create table if not exists public.community_report_mail (
    id       boolean primary key default true check (id),      -- točno jedan red
    pokusaj  timestamptz,
    poslano  timestamptz
);
alter table public.community_report_mail enable row level security;
revoke all on public.community_report_mail from public, anon, authenticated;
insert into public.community_report_mail (id) values (true) on conflict (id) do nothing;

-- Ima li otvorenih prijava za koje mail još nije otišao.
create or replace function public._mreza_prijave_nejavljene()
returns boolean language sql stable set search_path = public, pg_temp
as $$
  select exists (select 1 from public.community_reports where stanje = 'otvorena' and (javljeno is null or javljeno < created_at))
      or exists (select 1 from public.community_text_reports where stanje = 'otvorena' and (javljeno is null or javljeno < created_at));
$$;
revoke execute on function public._mreza_prijave_nejavljene() from public, anon, authenticated, service_role;

-- ── ZA EDGE FUNKCIJU `prijava-mail` (samo `service_role`) ────────────────────────────────
-- null = nema se što slati (nema novih, prošlo je manje od sata ili drugi poziv upravo šalje).
create or replace function public.mreza_prijave_mail_uzmi()
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare m public.community_report_mail; v_o bigint[]; v_t bigint[]; v_prim jsonb; r jsonb;
begin
  select * into m from public.community_report_mail where id for update;
  if m.poslano > now() - interval '1 hour' or m.pokusaj > now() - interval '2 minutes' then return null; end if;
  if not public._mreza_prijave_nejavljene() then return null; end if;

  select coalesce(jsonb_agg(distinct lower(btrim(u.email))), '[]'::jsonb) into v_prim
    from public.profiles p join auth.users u on u.id = p.user_id
   where p.role = 'admin' and u.email is not null and u.email_confirmed_at is not null and u.deleted_at is null;
  if jsonb_array_length(v_prim) = 0 then
    raise log 'mreza: prijave čekaju, a nema administratora s potvrđenom adresom';
    return null;
  end if;

  select coalesce(array_agg(id), '{}') into v_o from public.community_reports
   where stanje = 'otvorena' and (javljeno is null or javljeno < created_at);
  select coalesce(array_agg(id), '{}') into v_t from public.community_text_reports
   where stanje = 'otvorena' and (javljeno is null or javljeno < created_at);

  select jsonb_build_object(
    'primatelji', v_prim, 'prijave_objava', to_jsonb(v_o), 'prijave_teksta', to_jsonb(v_t),
    'objave',   (select count(*) from public.community_reports where id = any (v_o)),
    'tekstovi', (select count(*) from public.community_text_reports where id = any (v_t) and vrsta <> 'profil'),
    'profili',  (select count(*) from public.community_text_reports where id = any (v_t) and vrsta = 'profil'),
    'razlozi',  (select coalesce(jsonb_object_agg(razlog, n), '{}'::jsonb) from (
                   select razlog, count(*) n from (
                     select razlog from public.community_reports where id = any (v_o)
                     union all
                     select razlog from public.community_text_reports where id = any (v_t)) x group by razlog) y),
    'otvoreno', (select count(*) from public.community_reports where stanje = 'otvorena')
              + (select count(*) from public.community_text_reports where stanje = 'otvorena'))
    into r;
  -- `clock_timestamp()`, ne `now()`: mora biti POSLIJE svake prijave koju je ovaj popis vidio
  update public.community_report_mail set pokusaj = clock_timestamp() where id;
  return r;
end $$;

-- Javljene su TOČNO one iz popisa. Prijava ponovno otvorena dok je mail putovao ima noviji `created_at`, pa ostaje na redu.
create or replace function public.mreza_prijave_mail_poslano(p_objava bigint[], p_teksta bigint[])
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare m public.community_report_mail;
begin
  select * into m from public.community_report_mail where id for update;
  if m.pokusaj is null then raise exception 'neispravno' using errcode = '22023'; end if;
  update public.community_reports      set javljeno = m.pokusaj where id = any (coalesce(p_objava, '{}'));
  update public.community_text_reports set javljeno = m.pokusaj where id = any (coalesce(p_teksta, '{}'));
  update public.community_report_mail  set poslano = clock_timestamp() where id;
end $$;

revoke execute on function public.mreza_prijave_mail_uzmi() from public, anon, authenticated;
revoke execute on function public.mreza_prijave_mail_poslano(bigint[], bigint[]) from public, anon, authenticated;
grant  execute on function public.mreza_prijave_mail_uzmi() to service_role;
grant  execute on function public.mreza_prijave_mail_poslano(bigint[], bigint[]) to service_role;

-- ── RASPORED ─────────────────────────────────────────────────────────────────────────────
-- Funkcija se budi samo kad mail STVARNO treba poslati.
create or replace function public._mreza_prijave_mail_poziv()
returns void language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare v_url text; v_key text;
begin
  if exists (select 1 from public.community_report_mail where poslano > now() - interval '1 hour')
     or not public._mreza_prijave_nejavljene() then
    return;
  end if;
  select decrypted_secret into v_url from vault.decrypted_secrets where name = 'mreza_edge_url';
  select decrypted_secret into v_key from vault.decrypted_secrets where name = 'mreza_edge_key';
  if v_url is null or v_key is null or v_url !~ '^https://[a-z0-9]+\.supabase\.co/functions/v1/objava-slike$' then
    raise log 'mreza: mail o prijavi preskočen — Vault nema mreza_edge_url / mreza_edge_key';
    return;
  end if;
  perform net.http_post(
    url := replace(v_url, '/objava-slike', '/prijava-mail'),
    headers := jsonb_build_object('Content-Type', 'application/json', 'apikey', v_key, 'Authorization', 'Bearer ' || v_key),
    body := '{}'::jsonb,
    timeout_milliseconds := 20000);
end $$;
revoke execute on function public._mreza_prijave_mail_poziv() from public, anon, authenticated, service_role;

select cron.unschedule(jobname) from cron.job where jobname = 'mreza-prijave-mail';
select cron.schedule('mreza-prijave-mail', '*/5 * * * *', 'select public._mreza_prijave_mail_poziv()');

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public._mreza_prijave_nejavljene(), public.mreza_prijave_mail_uzmi(),
      public.mreza_prijave_mail_poslano(bigint[], bigint[]), public._mreza_prijave_mail_poziv() from mcp_klijent;
  end if;
end $$;
