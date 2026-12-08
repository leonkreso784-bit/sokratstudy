-- =====================================================
-- SOKRAT STUDY — VIDEO: glas kratkih videa u Storageu (bucket `video-audio`)
-- =====================================================
-- Pokreni JEDNOM po projektu (staging pa produkcija): idempotentno, additivno.
-- NE dira nijednu tablicu, RPC ni postojeći bucket.
--
-- ── ŠTO JE U NJEMU ──────────────────────────────────────────────────────────────────────
-- `<mapa glasa>/<sha1 teksta, 20 hex>.mp3` + `index.json` ({datoteke: {hash: mapa}}) — isto što
-- `scripts/video-glas.js --indeks` slaže lokalno; player (`js/video-player.js`) traži mp3 po
-- SHA-1 naracije. Sadržaj je izgovorena naracija JAVNOG gradiva: ništa osobno, ništa korisničko.
--
-- ── SIGURNOSNI MODEL ────────────────────────────────────────────────────────────────────
--   • `public = true` → ČITANJE po točnom URL-u bez prijave (CDN-kešira se, bez potpisa).
--   • NIJEDNA politika na storage.objects → `anon` i `authenticated` ne mogu ni pisati, ni
--     brisati, ni listati. Piše ISKLJUČIVO `service_role` (lokalna skripta s ključem iz `.env`),
--     koji RLS zaobilazi po dizajnu.
--   • Ograničenje vrste i veličine: samo mp3 i json, ≤ 2 MB po datoteci.
-- Bucket NIJE u `PERSONAL_BUCKETS` (delete-account) — nije korisnički, nema što brisati po korisniku.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('video-audio', 'video-audio', true, 2097152, array['audio/mpeg', 'application/json'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
