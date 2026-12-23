-- =====================================================
-- SOKRAT STUDY — MODERACIJA NADIMKA: zapis radnje + zabrana novog nadimka na 30 dana
-- =====================================================
-- Pokreni JEDNOM po projektu (STAGING pa PRODUKCIJA uz Leonov OK), POSLIJE f2-temelj-mreze.sql i
-- g4h-igra-odrzavanje.sql. Idempotentno, additivno.
--
-- ── ZAŠTO (dug zapisan 22.12., holistička recenzija SQL-a igre) ─────────────────────────
--   `admin_clear_handle` iz g4h ukloni nadimak i rezervira ga, ali:
--   ① korisnik isti čas smije uzeti DRUGI nadimak. Pravilo 30 dana u `set_profile_handle` gleda samo
--      `handle is not null`, a moderacija ga upravo postavi na null — pa je uklanjanje uvredljivog
--      imena trajalo onoliko koliko treba da se upiše sljedeće.
--   ② radnja ne ostavlja trag: ne zna se tko je, kada i kome uklonio nadimak.
--
-- ── ŠTO DONOSI ──────────────────────────────────────────────────────────────────────────
--   `mod_actions`                       zapis moderacijskih radnji (samo dodavanje). Prvi korisnik je
--                                       `admin_clear_handle`; faza MREŽA piše u istu tablicu.
--   `profile_identity.handle_blocked_until`  do kada korisnik ne smije postaviti nadimak.
--   `admin_clear_handle(text)`          isti potpis i isti odgovor {ok, uklonjeno}; uz to zapis i zabrana.
--   `set_profile_handle(text)`          isti potpis; nova provjera zabrane → postojeći kod `handle_cooldown`
--                                       (klijent ga već prevodi, `js/profile.js`).
--
-- ── SIGURNOST ───────────────────────────────────────────────────────────────────────────
--   • `mod_actions`: RLS uključen BEZ politika, bez grantova → klijent je ne vidi ni kroz jedan put;
--     upisuju samo SECURITY DEFINER funkcije. Nema UPDATE/DELETE puta osim `on delete set null` kad se
--     račun obriše (GDPR: FK bez `on delete` je već jednom srušio brisanje računa, `h1-edited-by-set-null.sql`).
--   • Uklonjeni nadimak ostaje u `detail` zapisa: ionako je trajno u `reserved_handles`.
--   • Vlastiti red `profile_identity` korisnik čita (postojeća politika), pa vidi i `handle_blocked_until`
--     — to je njegov podatak i sučelje mu smije reći datum.
-- =====================================================

-- 1) zapis moderacijskih radnji
create table if not exists public.mod_actions (
    id          bigint generated always as identity primary key,
    created_at  timestamptz not null default now(),
    actor_id    uuid references auth.users(id) on delete set null,
    action      text not null check (action ~ '^[a-z_]{3,40}$'),
    target_user uuid references auth.users(id) on delete set null,
    target_kind text check (target_kind is null or target_kind ~ '^[a-z_]{2,30}$'),
    target_id   text check (target_id is null or char_length(target_id) <= 80),
    reason      text check (reason is null or char_length(reason) <= 500),
    detail      jsonb not null default '{}'::jsonb
);
alter table public.mod_actions enable row level security;
revoke all on public.mod_actions from public, anon, authenticated;
create index if not exists mod_actions_target_user_idx on public.mod_actions (target_user, created_at desc);
create index if not exists mod_actions_actor_idx       on public.mod_actions (actor_id);

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke all on public.mod_actions from mcp_klijent;
  end if;
end $$;

-- 2) zabrana novog nadimka
alter table public.profile_identity add column if not exists handle_blocked_until timestamptz;

-- 3) moderacija: ukloni + rezerviraj + zabrani 30 dana + zapiši
create or replace function public.admin_clear_handle(p_handle text)
returns jsonb language plpgsql volatile security definer set search_path = public, pg_temp
as $$
declare
  v_h   text := lower(btrim(coalesce(p_handle, '')));
  v_uid uuid;
  v_n   integer := 0;
begin
  perform public._igra_ai_zabrana();
  if not public.is_admin() then raise exception 'zabranjeno' using errcode = '42501'; end if;
  if v_h !~ '^[a-z0-9_]{1,20}$' then raise exception 'neispravno' using errcode = '22023'; end if;

  -- `handle` je unique, pa je red najviše jedan
  update public.profile_identity
     set handle = null,
         handle_blocked_until = now() + interval '30 days'
   where handle = v_h
  returning user_id into v_uid;
  if found then v_n := 1; end if;

  insert into public.reserved_handles (handle) values (v_h) on conflict do nothing;

  insert into public.mod_actions (actor_id, action, target_user, target_kind, target_id, detail)
  values (auth.uid(), 'handle_cleared', v_uid, 'handle', v_h,
          jsonb_build_object('uklonjeno', v_n));

  return jsonb_build_object('ok', true, 'uklonjeno', v_n);
end $$;
revoke execute on function public.admin_clear_handle(text) from public, anon;
grant execute on function public.admin_clear_handle(text) to authenticated;

-- 4) upis nadimka: tijelo iz f2-temelj-mreze.sql + provjera zabrane (jedina razlika, označena ▼)
create or replace function public.set_profile_handle(p_handle text)
returns public.profile_identity
language plpgsql security definer set search_path = public, pg_temp as $$
declare
    v_uid uuid := auth.uid();
    v     text;
    cur   public.profile_identity;
    r     public.profile_identity;
begin
    if v_uid is null then raise exception 'auth_required'; end if;

    v := lower(btrim(coalesce(p_handle, '')));
    if v !~ '^[a-z0-9_]{3,20}$' then
        raise exception 'handle_invalid: 3–20 znakova, samo a–z, 0–9 i _';
    end if;
    if exists (select 1 from public.reserved_handles where handle = v) then
        raise exception 'handle_reserved: ime % je rezervirano', v;
    end if;

    select * into cur from public.profile_identity where user_id = v_uid for update;
    if found and cur.handle = v then
        return cur;
    end if;
    -- ▼ zabrana poslije moderacije: vrijedi i kad je `handle` null (upravo tada ju stara provjera ne vidi)
    if found and cur.handle_blocked_until is not null and cur.handle_blocked_until > now() then
        raise exception 'handle_cooldown: ime se smije mijenjati jednom u 30 dana (sljedeće: %)',
            cur.handle_blocked_until::date;
    end if;
    if found and cur.handle is not null
       and cur.handle_changed_at is not null
       and cur.handle_changed_at > now() - interval '30 days' then
        raise exception 'handle_cooldown: ime se smije mijenjati jednom u 30 dana (sljedeće: %)',
            (cur.handle_changed_at + interval '30 days')::date;
    end if;

    begin
        insert into public.profile_identity (user_id, handle, handle_changed_at)
        values (v_uid, v, now())
        on conflict (user_id) do update
            set handle = excluded.handle,
                handle_changed_at = excluded.handle_changed_at
        returning * into r;
    exception when unique_violation then
        raise exception 'handle_taken: ime % je zauzeto', v;
    end;

    return r;
end;
$$;
revoke execute on function public.set_profile_handle(text) from public, anon;
grant  execute on function public.set_profile_handle(text) to   authenticated;

do $$ begin
  if exists (select 1 from pg_roles where rolname = 'mcp_klijent') then
    revoke execute on function public.admin_clear_handle(text) from mcp_klijent;
    revoke execute on function public.set_profile_handle(text) from mcp_klijent;
  end if;
end $$;
