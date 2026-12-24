-- ════════════════════════════════════════════════════════════════════════════════════════
-- IZGLED „WIDGETI" · W2 — NASLOVNICA: korisnikova slika na polici ili materijalu
-- ════════════════════════════════════════════════════════════════════════════════════════
--   `nodes.cover_path`           putanja u PRIVATNOM `node-images` (isti oblik kao slike gradiva:
--                                `<vlasnik>/<čvor>/<ime>.<ext>`); vidi je samo vlasnik (RLS `nodes`).
--   `community_posts.naslovnica` putanja JAVNE kopije u `post-images` pod ključem objave.
--   RPC (prijavljen piše): `postavi_naslovnicu(p_node, p_put)`; `p_put` null = makni sliku.
--
-- ODLUKE
--   • Objava nosi naslovnicu ISTIM putem kao slike iz gradiva: `mreza_slike_pripremi` je doda na popis,
--     Edge `objava-slike` kopira što baza vrati (nije mijenjana), `objavi_materijal` potvrdi kopiju i
--     upiše `naslovnica`. Zato povlačenje, uklanjanje i brisanje računa čiste naslovnicu bez novog koda
--     (ključ ide u smeće). Te su izmjene u m2-objave.sql, uz funkcije kojima pripadaju.
--   • Slika mora POSTOJATI u spremištu i ležati pod vlasnikovim prefiksom i mapom TOG čvora: putanja
--     ne smije pokazati na tuđu sliku ni na sliku drugog materijala.
--   • Naslovnica koju korisnik kasnije obriše iz spremišta ne ruši objavu: materijal se objavi bez nje.
--   • Kopija spremljena s tuđe objave (M3) naslovnicu NE nasljeđuje; dobiva boju. Svjesno izostavljeno.
--   • AI-token ne postavlja slike (nov RPC je `mcp_klijent`-u zatvoren, ADR-038).
-- Idempotentno. Preduvjet: f1-nodes.sql, f4-node-images.sql, m2-objave.sql (s izmjenama naslovnice).
-- ════════════════════════════════════════════════════════════════════════════════════════

alter table public.nodes add column if not exists cover_path text;
alter table public.nodes drop constraint if exists nodes_cover_path_chk;
alter table public.nodes add constraint nodes_cover_path_chk
    check (cover_path is null or cover_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[0-9A-Za-z-]{1,64}\.(png|jpg|webp|gif)$');

create or replace function public.postavi_naslovnicu(p_node uuid, p_put text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare n public.nodes; v_put text := nullif(btrim(coalesce(p_put, '')), '');
begin
  if coalesce(auth.jwt() ->> 'client_id', '') <> '' then
    raise exception 'naslovnica_zabranjeno: sliku postavlja korisnik, ne AI-token' using errcode = '42501';
  end if;
  n := public._node_own(p_node);                       -- auth_required · node_denied · node_deleted
  if v_put is not null then
    if v_put !~ ('^' || n.owner_id::text || '/' || n.id::text || '/[0-9A-Za-z-]{1,64}\.(png|jpg|webp|gif)$') then
      raise exception 'naslovnica_putanja: slika nije iz ovog materijala' using errcode = '22023';
    end if;
    if not exists (select 1 from storage.objects o where o.bucket_id = 'node-images' and o.name = v_put) then
      raise exception 'naslovnica_nema: slika nije prenesena' using errcode = '22023';
    end if;
  end if;
  update public.nodes set cover_path = v_put where id = n.id;
  return jsonb_build_object('ok', true, 'cover_path', v_put);
end $$;

revoke execute on function public.postavi_naslovnicu(uuid, text) from public, anon;
grant  execute on function public.postavi_naslovnicu(uuid, text) to authenticated;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.postavi_naslovnicu(uuid, text) from mcp_klijent;
  end if;
end $$;
