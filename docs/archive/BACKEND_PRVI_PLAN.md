# BACKEND — prvi plan: Vercel Functions, `/api` i migracija sadržaja

> **🗄 ARHIVIRANO 2026-12-24 — nadiđeno, referenca.** Izdvojeno doslovno iz [BACKEND.md](../architecture/BACKEND.md),
> koji opisuje ono što je stvarno izgrađeno. `/api` nije nikad nastao (ADR-011, ADR-016, ADR-021), a sadržaj se čita iz
> baze uz datoteke kao izvor istine, ne obrnuto kako piše niže u koraku 4.

## Arhitektura
```
Frontend (statički, vanilla JS, fetch)
   │  fetch('/api/...')
   ▼
Vercel Functions  (/api/*.js, Node, @supabase/supabase-js)   ← isti repo, isti deploy
   ▼
Supabase  (Postgres + Auth + Storage)
```
- Vercel automatski servira `api/*.js` kao funkcije — bez framework-a/builda.
- Tajne (`SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, kasnije `ANTHROPIC_API_KEY`) u
  Vercel Project Settings → Environment Variables (nikad u frontend).

## API površina (POVIJESNI plan — NADIĐENO)
> ⚠️ **Nadiđeno odlukama:** read = direktno supabase-js anon+RLS bez `/api` (ADR-011) · admin-write = direktno klijent→RLS (ADR-021) · privilegirano = Supabase Edge Functions, NE Vercel `/api` (ADR-016) · write-kanal = **publish-RPC ✅** (U4, 2026-07-13; `EDITOR_PLAN.md` §4.2). Ostavljeno kao trag razmišljanja.
- `GET /api/catalog` — hijerarhija (faculties→programs→years→subjects/lessons), lagano, keširano.
- `GET /api/subject?slug=…` — sadržaj jednog predmeta (lazy, na otvaranje).
- `POST /api/admin/*` — CRUD (iza Supabase Auth, samo admin).
- `POST /api/ingest` — (kasnije) PDF → Claude → draft sadržaj.

## Ograničenja (bitno)
- Funkcije kratkotrajne (Hobby ~10–60s) → CRUD OK; teška AI obrada se chunka ili ide
  na zaseban worker (npr. Railway) tek u AI fazi.
- Stateless, bez trajnog diska. Cijena: Vercel Hobby besplatno; Supabase free → Pro ~$25/mj na skali.

## Plan migracije sadržaja (KLJUČNO)
**Sad NE migriramo ništa.** Sadržaj ostaje u datotekama (catalog + `data/*`), jer:
- uskoro dodajemo puno (1. godina) — migrirati sad pa opet kasnije = dupli posao;
- autorstvo u datotekama je brže i **migracijski sigurno** (ADR-006).

**Migracija ide JEDNOM, u Bloku B**, kad je sadržaj uglavnom unutra:
1. Postavi Supabase + shemu (B6).
2. Skripta pročita `data/catalog.js` + `data/*` → upiše u tablice **1:1** (B7).
3. Frontend `loadSubjectContent()` se prebaci s lokalnih datoteka na `/api` (B8).
4. Admin login + CRUD (B9/B10) → od tada DB postaje izvor istine.

**Sirovi materijali (`_materials/` PDF/JPG):** ostaju lokalni (gitignored). U Supabase
Storage idu tek ako/kad gradimo AI ingest (da ih `/api/ingest` može čitati). Inače su
samo ulaz iz kojeg nastaje sadržaj.
