-- ════════════════════════════════════════════════════════════════════════════════════════
-- IZGLED „WIDGETI" · W1 — POČETNA: jedan tok objava i rasprava KROZ SVE PREDMETE
-- ════════════════════════════════════════════════════════════════════════════════════════
-- Zajednica (M2–M4) je po predmetu: `zajednica_popis` i `rasprava_popis` traže `p_subject`.
-- Početna pokazuje oboje odjednom, pa treba jedno čitanje koje ih spaja i straniči zajedno.
--
--   RPC (gost čita): `pocetna_popis(p_prikaz, p_predmeti, p_offset)`
--
-- ODLUKE
--   • SAMO ČITANJE. Nijedna tablica, nijedan upis; sve brane pisanja ostaju u M2–M4.
--   • Isti oblik stavke kao u popisima predmeta (`_mreza_objava_van`, `_mreza_rasprava_van`), uz `tip`
--     (`objava` | `rasprava`), pa klijent crta istim kodom.
--   • PREGLED PRVE KARTICE ide s objavom (`kartica`: pitanje i odgovor, skraćeni). To je tekst koji
--     gost ionako vidi kad objavu otvori (`objava_citaj`); ništa novo ne postaje javno.
--   • `za_tebe` NIJE osobno: rang je isti za sve (glasovi odnosno odgovori kroz starost, `_mreza_rang`).
--     Osobno je samo ono što klijent pošalje u `p_predmeti`. Baza ne zna čije predmete tko uči.
--   • `pratim` (M5) JEST osobno i traži prijavu: predmeti koje pratim i objave ljudi koje pratim, najnovije prvo. Autor
--     koji je poslije zapratnje profil učinio privatnim ispada: privatan profil ne skuplja objave na jedno mjesto (M3).
--     Vlastite stavke ulaze samo kroz praćen predmet.
--   • Blokirani autori ne izlaze ni u jednom prikazu (`_mreza_skriven`).
--   • Rang se računa nad najviše 400 najnovijih živih stavki po vrsti: tok je za svježe, a poredak
--     kroz cijelu povijest bi rastao s tablicom.
--   • AI-token je odbijen kao i u ostatku mreže (ADR-038).
-- Idempotentno. Preduvjet: m2-objave.sql, m3-korisnost.sql, m4-rasprava.sql, m5-pracenje.sql.
-- ════════════════════════════════════════════════════════════════════════════════════════

create index if not exists community_posts_tok_idx   on public.community_posts   (created_at desc) where stanje = 'ziva';
create index if not exists community_threads_tok_idx on public.community_threads (created_at desc) where stanje = 'ziva';

-- Prva kartica snimke: prva lekcija (redom ključeva kako ih jsonb drži: kraći prvi) koja ima barem jednu karticu s pitanjem.
create or replace function public._mreza_prva_kartica(p jsonb)
returns jsonb language sql immutable set search_path = public, pg_temp
as $$
  select jsonb_build_object('pitanje', left(k.value ->> 'question', 160),
                            'odgovor', left(k.value ->> 'answer', 240))
    from jsonb_each(coalesce(p, '{}'::jsonb)) l
    cross join lateral jsonb_array_elements(
      case when jsonb_typeof(l.value -> 'flashcards') = 'array' then l.value -> 'flashcards' else '[]'::jsonb end
    ) with ordinality k(value, rb)
   where jsonb_typeof(l.value) = 'object'
     and jsonb_typeof(k.value -> 'question') = 'string' and btrim(k.value ->> 'question') <> ''
   order by length(l.key), l.key collate "C", k.rb      -- redoslijed kojim jsonb drži ključeve (l2 prije l10)
   limit 1
$$;
revoke execute on function public._mreza_prva_kartica(jsonb) from public, anon, authenticated;

create or replace function public.pocetna_popis(p_prikaz text default 'za_tebe', p_predmeti text[] default null,
                                                p_offset integer default 0)
returns jsonb language plpgsql stable security definer set search_path = public, pg_temp
as $$
declare
  v_uid  uuid := auth.uid();
  v_od   integer := greatest(coalesce(p_offset, 0), 0);
  v_pr   text := coalesce(p_prikaz, 'za_tebe');
  v_pred text[] := p_predmeti;
  r      jsonb;
begin
  perform public._mreza_ai_zabrana();
  perform public._mreza_citanje();
  if v_od > 2000 or v_pr not in ('za_tebe', 'novo', 'pitanja', 'pratim') then raise exception 'neispravno' using errcode = '22023'; end if;
  if v_pr = 'pratim' and v_uid is null then raise exception 'auth_required' using errcode = '42501'; end if;
  if v_pred is not null then
    if coalesce(array_length(v_pred, 1), 0) = 0 then v_pred := null;
    elsif array_length(v_pred, 1) > 60 or array_ndims(v_pred) <> 1 then raise exception 'neispravno' using errcode = '22023';
    end if;
  end if;

  with obj as (
    select 'objava'::text as tip, p.id, p.created_at, public._mreza_glasova(p.id) as teret
      from public.community_posts p
     where v_pr <> 'pitanja' and p.stanje = 'ziva' and (v_pred is null or p.subject_id = any (v_pred))
       and not public._mreza_skriven(v_uid, p.author_id)
       and (v_pr <> 'pratim' or public._mreza_pratim(v_uid, p.subject_id, p.author_id))
     order by p.created_at desc, p.id limit 400
  ), ras as (
    select 'rasprava'::text as tip, t.id, t.created_at,
           (select count(*)::int from public.community_comments c where c.thread_id = t.id and c.stanje = 'ziva') as teret
      from public.community_threads t
     where t.stanje = 'ziva' and (v_pr <> 'pitanja' or t.vrsta = 'pitanje')
       and (v_pred is null or t.subject_id = any (v_pred))
       and not public._mreza_skriven(v_uid, t.author_id)
       and (v_pr <> 'pratim' or public._mreza_pratim(v_uid, t.subject_id, t.author_id))
     order by t.created_at desc, t.id limit 400
  ), sve as (
    select * from obj union all select * from ras
  ), poredano as (
    select s.*, row_number() over (
             order by case when v_pr = 'za_tebe' then public._mreza_rang(s.teret, s.created_at) end desc nulls last,
                      s.created_at desc, s.id) as rb
      from sve s
  ), stranica as (
    select * from poredano where rb > v_od and rb <= v_od + 20
  )
  select jsonb_build_object(
    'prikaz', v_pr, 'od', v_od,
    'ukupno', (select count(*) from sve),
    'stavke', coalesce((
      select jsonb_agg(
               case s.tip
                 when 'objava' then (
                   select jsonb_build_object('tip', 'objava')
                          || public._mreza_objava_van(p, i.handle, v_uid)
                          || jsonb_build_object('korisno', s.teret,
                                                'moj_glas', public._mreza_moj_glas(p.id, v_uid),
                                                'komentara', (select count(*) from public.community_comments c
                                                               where c.post_id = p.id and c.stanje = 'ziva'),
                                                'kartica', public._mreza_prva_kartica(p.payload))
                     from public.community_posts p
                     left join public.profile_identity i on i.user_id = p.author_id
                    where p.id = s.id)
                 else (
                   select jsonb_build_object('tip', 'rasprava')
                          || public._mreza_rasprava_van(t, i.handle, v_uid)
                          || jsonb_build_object('pocetak', left(t.tekst, 160))
                     from public.community_threads t
                     left join public.profile_identity i on i.user_id = t.author_id
                    where t.id = s.id)
               end order by s.rb)
        from stranica s), '[]'::jsonb))
    into r;
  return r;
end $$;

-- ── GRANTOVI ─────────────────────────────────────────────────────────────────────────────
revoke execute on function public.pocetna_popis(text, text[], integer) from public;
grant  execute on function public.pocetna_popis(text, text[], integer) to anon, authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.pocetna_popis(text, text[], integer) from mcp_klijent;
  end if;
end $$;
