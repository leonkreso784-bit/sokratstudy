-- =====================================================
-- SOKRAT STUDY — MREŽA 1/2: LIJEVAK SPAJANJA AI-ja, dio koji živi u shemi `auth`
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK). Idempotentno, additivno: jedna funkcija,
-- nijedna tablica, nijedan upis. Traži `profiles` (f4-admin.sql); `game_seed_users` (g4s) i
-- `node_drafts_predani` (f6-nacrt.sql) su neobavezni — gdje ih nema, taj dio je 0.
--
-- ── ZAŠTO ───────────────────────────────────────────────────────────────────────────────
--   `npm run ai:lijevak` čita REST-om, a PostgREST ne izlaže shemu `auth`. Bez ovoga se ne zna koliko je
--   ljudi uopće ODOBRILO pristup svom AI-ju — a to je korak na kojem se spajanje lomi. Stranica odobrenja
--   namjerno ne učitava analitiku (ondje korisnik daje pristup računu), pa je baza jedini izvor.
--
-- ── ŠTO VRAĆA (samo brojevi; nijedan id, mail ni ime klijenta) ──────────────────────────
--   korisnika                 svi računi koji se broje (nazivnik)
--   iskljuceno                administratori + početni igrači igre + ispitni računi (`@sokrat-test.invalid`)
--   s_pristankom              korisnika s ijednim pristankom, ikad (`auth.oauth_consents`)
--   s_aktivnim_pristankom     …s barem jednim koji nije opozvan
--   po_aplikaciji             korisnika po AI-ju, prema adresi povratka KLIJENTA: claude · chatgpt · ostalo.
--                             Ime klijenta iz registracije se NE čita: upisati ga može bilo tko (ADR-038 ③).
--   s_pristankom_i_predajom   korisnika s pristankom koji imaju i predan nacrt. DONJA granica: bilješke
--                             predaje (`node_drafts_predani`) se čiste poslije 7 dana.
--   zahtjevi                  `auth.oauth_authorizations` po stanju. ⚠️ Auth te retke čisti po svom
--                             rasporedu — `zahtjevi_od` kaže dokle seže ono što je ostalo; nije povijest.
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   SECURITY DEFINER (čita `auth`), `search_path = ''`, sve ime-po-shemi. EXECUTE ima SAMO `service_role`:
--   ni anon, ni prijavljeni, ni administrator kroz aplikaciju, ni AI-token (`mcp_klijent`).
-- =====================================================

create or replace function public.ai_lijevak_pristanci()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_van   uuid[];
  v_seed  uuid[] := '{}';
  v_pred  bigint := 0;
  r       jsonb;
begin
  if to_regclass('public.game_seed_users') is not null then
    execute 'select coalesce(array_agg(user_id), ''{}'') from public.game_seed_users' into v_seed;
  end if;

  select coalesce(array_agg(u.id), '{}') into v_van
    from auth.users u
   where u.id = any(v_seed)
      or u.email ilike '%@sokrat-test.invalid'
      or exists (select 1 from public.profiles p where p.user_id = u.id and p.role = 'admin');

  if to_regclass('public.node_drafts_predani') is not null then
    execute 'select count(distinct c.user_id)
               from auth.oauth_consents c
              where c.user_id <> all($1)
                and exists (select 1 from public.node_drafts_predani d where d.owner_id = c.user_id)'
       into v_pred using v_van;
  end if;

  with pristanci as (
    select c.user_id, c.revoked_at,
           case when k.redirect_uris ~ '(^|[ ,])https://claude\.ai/'   then 'claude'
                when k.redirect_uris ~ '(^|[ ,])https://chatgpt\.com/' then 'chatgpt'
                else 'ostalo' end as app
      from auth.oauth_consents c
      left join auth.oauth_clients k on k.id = c.client_id
     where c.user_id <> all(v_van)
  )
  select jsonb_build_object(
    'korisnika',             (select count(*) from auth.users u where u.id <> all(v_van)),
    'iskljuceno',            coalesce(array_length(v_van, 1), 0),
    's_pristankom',          (select count(distinct user_id) from pristanci),
    's_aktivnim_pristankom', (select count(distinct user_id) from pristanci where revoked_at is null),
    'po_aplikaciji',         jsonb_build_object(
        'claude',  (select count(distinct user_id) from pristanci where app = 'claude'),
        'chatgpt', (select count(distinct user_id) from pristanci where app = 'chatgpt'),
        'ostalo',  (select count(distinct user_id) from pristanci where app = 'ostalo')),
    's_pristankom_i_predajom', v_pred,
    'zahtjevi',              coalesce((select jsonb_object_agg(s, n)
                                         from (select a.status::text as s, count(*) as n
                                                 from auth.oauth_authorizations a
                                                where a.user_id is null or a.user_id <> all(v_van)
                                                group by 1) z), '{}'::jsonb),
    'zahtjevi_od',           (select min(a.created_at)::date from auth.oauth_authorizations a)
  ) into r;
  return r;
end $$;

revoke execute on function public.ai_lijevak_pristanci() from public, anon, authenticated;
grant  execute on function public.ai_lijevak_pristanci() to service_role;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.ai_lijevak_pristanci() from mcp_klijent;
  end if;
end $$;
