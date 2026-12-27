# Backend — plan (Vercel Functions + Supabase)

> Odluka: ADR-001 (Supabase) + ADR-008 (hosting na Vercelu). Frontend ostaje statički
> na Vercelu; backend = Vercel serverless funkcije (`/api`) + Supabase (DB/Auth/Storage).

## ✅ Staza B (MVP) — Auth + cloud sync napretka (implementirano 2026-06-12)
**Što živi u bazi:** SAMO napredak korisnika (tablica `public.progress`, 1 red = 1 localStorage
ključ, `jsonb`). Sadržaj predmeta i dalje u `data/*` fajlovima (staza A, kasnije, jednom).

- **Bez `/api` funkcija za MVP:** frontend govori direktno sa Supabase preko supabase-js
  (CDN UMD) + **publishable key** (javan po dizajnu) — podatke štiti **RLS** (`auth.uid() = user_id`).
  Service key NIJE potreban i NE koristi se; `/api` funkcije dolaze tek kad zatrebaju
  (AI tutor, admin, content-staza A).
- **Shema:** `supabase/schema.sql` — pokrenuti u Supabase SQL editoru (idempotentno).
- **Auth (od 2026-06-13): email + LOZINKA** (`js/auth.js`; magic-link uklonjen na korisnikov zahtjev).
  Modal s tabovima **Sign in** (`signInWithPassword`) / **Create account** (ime →
  `user_metadata.display_name` + email + lozinka min 8; `signUp` s `emailRedirectTo` →
  **email potvrda obavezna**) + **Forgot password** (`resetPasswordForEmail` →
  `PASSWORD_RECOVERY` event → forma za novu lozinku, `updateUser`). Profil ima „Change password".
  Potrebna konfiguracija u Supabase dashboardu: Auth → URL Configuration → **Site URL
  `https://www.sokratstudy.com`** + **Redirect URLs: `https://www.sokratstudy.com`, `https://www.sokratstudy.com/**`,
  `https://sokratstudy.com`, `https://sokratstudy.com/**`, `http://localhost:5050`, `http://localhost:5050/**`**.
  ⚠️ **STVARNI UZROK `{"error":"requested path is invalid"}` (riješeno 2026-06-14, dokazano screenshotom):
  Site URL je bio upisan BEZ sheme — `www.sokratstudy.com` umjesto `https://www.sokratstudy.com`.** Bez `https://`
  GoTrue gola hostname tretira kao RELATIVNU putanju na svojoj domeni → redirect završi na
  `https://…supabase.co/www.sokratstudy.com` (vidljivo u adresnoj traci!) → ta putanja ne postoji → error.
  **Svaki URL (Site + Redirect) MORA imati `https://`/`http://`.** Pada i email-potvrda i reset (oba koriste Site URL).
  (Sporedno: `error_code=otp_expired` u hashu = link je usto bio istekao → nakon ispravka treba SVJEŽ link.)
  NIJE bug u kodu (`js/auth.js` šalje ispravan `window.location.origin + …` = uvijek s `https://`).
  Auth → Providers → Email → **min duljina lozinke 8**. Free tier šalje ~3-4 auth maila/sat
  (potvrde + reseti) — za skalu kasnije custom SMTP (Resend i sl.).
- **Sync (`js/cloud-sync.js`):** offline-first; pull+merge na login (brojevi=max,
  string-polja=unija, objekti rekurzivno — naučeno se nikad ne gubi), diff-push 30 s +
  visibility/beforeunload. App bez računa radi identično kao prije (auth je aditivan).
- **Profile (`js/profile.js` + `css/profile.css`, `#profile-page`):** account info, sync status
  + „Sync now", progress overview po predmetu (iz localStorage), **GDPR**: „Delete study history"
  (briše `progress` retke korisnika i lokalni napredak; račun ostaje) + „Delete account" (Edge Function
  `delete-account`, v. dolje). Ulazi u auth: `.auth-entry` gumbi (landing nav + headeri
  browse/lessons/study) — odjavljen→modal, prijavljen→Profile.
  > ✅ **Self-service „Obriši račun" postoji od 2026-08-08** — Edge Function `delete-account` (ADR-016: `service_role`
  > samo ondje; identitet iz JWT-a; slike iz oba osobna bucketa). Do 2026-09-16 je ovdje stajalo „PLANIRANO, još NEMA".
- **Pravne/info stranice (Google Ads spremnost):** statične `privacy.html` / `terms.html` /
  `faq.html` / `contact.html` (+ `css/legal.css`), linkane iz landing footera i login modala
  (pristanak na Terms/Privacy). HTML se na Vercelu ne kešira immutable → izmjene su odmah vidljive.

## ✅ Staza B2 — SADRŽAJ iz baze (read-path, ✅ LIVE od 2026-06-23, pushano do `569e608`)
> **AKTIVIRANO + DEPLOYANO:** schema pokrenuta u dashboardu + sadržaj migriran + `CONTENT_FROM_SUPABASE = true`.
> **Stanje baze (2026-06-27, nakon BUG-012 fixa): 51 redova / 17 predmeta / 0 redova vježbi.** (Inicijalno 49/15 → +traffic → +math gradivo → −4 reda vježbi.)
> Anon-key read provjeren, Playwright 68/68 (sadržaj iz baze). Datoteke = i dalje izvor istine + fallback.
> **⚠️ BUG-012 PRAVILO: VJEŽBE NIKAD U BAZU** (sadrže `generate()` funkcije koje JSON briše) — read-path nosi SAMO M1/M2/Final;
> vježbe+lib se učitaju iz datoteke preko `content.codeScripts` (vidi `docs/records/BUGS.md` §BUG-012 + `docs/archive/EXERCISES_DB_FIX_PLAN.md`).
> ⚠️ Free tier: projekt se uspava nakon ~7 dana neaktivnosti → restore je BESPLATAN; dok je uspavan sadržaj radi iz datoteka (fallback), login/sync ne. Re-sync nakon izmjene predmeta: `node scripts/migrate-content.js <id>`.
> **✅ ODLUKA (2026-07-05): Supabase Pro (€25/mj) PRIJE prvih korisnika** (backup + bez uspavljivanja) — gasi rizik gubitka napretka i login/sync padova. Do tada free tier + fallback ostaje.
> **🏗️ STAGING (U1, 2026-07-10):** 2. free projekt **`sokrat-staging`** (ref `czljmvigkgiajzjxtndq`, ista org) = zrcalo sheme (3 repo SQL fajla) za write-testove → PROD (`naxjubnedhrbhsuasayu`) ostaje čist. Testovi ga gađaju preko `STAGING_*` u `.env` (vidi TESTING.md). Prod = izvor istine; staging je potrošan.

**Cilj:** `loadSubjectContent()` čita sadržaj predmeta iz Supabasea umjesto iz `data/*.js`,
**direktno preko anon keya** (sadržaj je JAVAN — bez `/api` funkcija, bez service-keya na frontu),
s **fallbackom na datoteke** (offline-first; datoteke ostaju izvor istine + sigurnosna mreža).

- **Shema:** `supabase/schema.sql` → tablica `public.subject_content` (1 red = 1 window var:
  `subject_id, var_name, payload jsonb`), **public SELECT RLS** (`using (true)`). Pisanje samo service_role.
- **Migracija:** `node scripts/migrate-content.js [subjectId] [--dry]` — vm window-shim učita
  `data/<subject>/*.js` (final je već Object.assign-an u istom sandboxu) → upsert preko Supabase REST
  (`Prefer: resolution=merge-duplicates`, `on_conflict=subject_id,var_name`). Treba `SUPABASE_URL` +
  `SUPABASE_SERVICE_KEY` u `.env` (gitignored). **Migrira SAMO M1/M2/Final — NE vježbe** (BUG-012).
- **Frontend:** `js/content-loader.js` → `CONTENT_FROM_SUPABASE` flag + `_loadSubjectFromSupabase()`
  (`SokratAuth.getClient().from('subject_content').select(...).eq('subject_id', …)` → `window[var]=payload`).
  **Flag OFF** = 100% staro ponašanje (datoteke). Flag ON + tablica puna = sadržaj iz baze; greška/prazno → datoteke.
- **Re-sync:** nakon dodavanja/izmjene predmeta → ponovno `node scripts/migrate-content.js <id>` (datoteke su izvor).

**🆕 JSON tier (F2 2A, ✅ LIVE 2026-07-02):** read-path je sada TROSLOJNI — **baza → `data/json/<id>/<var>.json`
(predmeti s catalog `content.dataFormat:'json'` — **danas SVI**, a da nije tako, pao bi
`npm run export:json -- --check` u preflightu) → `.js` fallback**. *(Ovdje je do 2026-08-29 stajalo
„18/18"; predmeta je u međuvremenu 24. Pokrivenost drži gate, ne ova rečenica.)* Loader: `_loadSubjectFromJson()` u
`content-loader.js`. Kad je baza budna, sadržaj i dalje dolazi iz baze (JSON tier se ne okida); kad je uspavana/nedostupna,
JSON preuzima prije `.js`. `.json` su generirani export (`npm run export:json`) — **nakon izmjene `.js` migriranog
predmeta obavezan i re-export I `migrate-content.js` re-sync** (dva zrcala istog izvora). Vježbe i dalje SAMO `.js` (BUG-012).

**F4 Admin CRUD — write-path + identitet (✅ FUNKCIONALNO GOTOV i 🚀 NA PRODUKCIJI od 2026-07-13; ADR-021/ADR-022).**
*(Ovo je FOUNDATION-F4 = javni katalog. Ne miješati s CREATE_BACKEND-F4 = osobni graditelj, opisan niže.)*
uređivanje sadržaja kroz sučelje, **direktno preglednik→Supabase pod admin-JWT-om + RLS** (bez server-koda; ADR-016 — admin-write ne treba `service_role`). Nove tablice (SQL u `supabase/f4-admin.sql` + `supabase/f4-content-write.sql`, primijenjeno preko MCP-a):
- **`public.profiles`** (`user_id → auth.users`, `role text default 'user'`, `created_at`) — tko je admin. `handle_new_user` trigger auto-provisionira red na svaki novi `auth.users`; **select-own RLS** (korisnik čita svoj profil; NEMA client write → `role` immutable, mijenja se samo dashboard/service_role). Helper **`public.is_admin()`** (SECURITY DEFINER) = reusable u RLS policyjima. Leon seedan `role='admin'`.
- **`public.profile_identity`** (F2/3b, 2026-09-09) — `user_id → auth.users`, `display_name`, `bio`, `avatar_path`, `cover_path`. **Owner-RLS samo za čitanje; nijedna upisna politika** — jedini put je **`set_profile_identity`** (SECURITY DEFINER, `auth.uid()`, granice 60/280 provodi baza). ⚠️ **Ime NAMJERNO nije u `profiles`:** pravo na upis vlastitog imena ondje traži UPDATE-politiku, a `profiles` nosi `role` iz kojeg čita `is_admin()`; F7 uz to traži JAVNO čitanje profila, a javna politika nad `profiles` odala bi tko su administratori. `user_metadata.display_name` ostaje **izvedeni preslik za gornju traku** (JWT, bez kruga prema bazi). SQL: **`supabase/f2-profile-identity.sql`** (idempotentan; **na PROD-u od 13.09.**). Brana: `tests/profile-identity.authed.spec.js`.
- **Slike profila (F2/2 cigla 1, 2026-09-13, `supabase/f2-profile-images.sql`):** bucket **`profile-images` `public=true`** (Leon 09.09.: avatar postoji da bi ga se vidjelo; potpisani URL ne bi išao na CDN) — putanja `<auth.uid()>/<avatar|cover>/<uuid>.<ext>`, 5 MB, png/jpeg/webp (bez gif/svg). **Javno je samo čitanje po točnom URL-u**; 4 politike `to authenticated` s vlasničkim prefiksom (InitPlan oblik) → upload, listanje i brisanje samo svoje, `anon` ništa. Putanja u `profile_identity` ulazi **samo kroz `set_profile_image(p_kind, p_path)`** (SECURITY DEFINER): odbija tuđi prefiks i mapu druge vrste (`image_not_owned`), nepostojeći objekt (`image_not_found`), nepoznatu vrstu; dira SAMO traženi stupac. Stari objekt briše klijent kroz Storage API (SQL-brisanje ostavlja S3-siroče). **`delete-account` čisti OBA osobna bucketa** (`PERSONAL_BUCKETS`) — izmjereno 13.09.: bez toga `deleteUser` NE pada, nego avatar obrisanog korisnika ostane **javno dostupno siroče** (GDPR-rupa). Brane: `tests/profile-images.authed.spec.js` (3 testa, crveno→zeleno) · `npm run test:delete-account` T5 (oba bucketa prazna). **na PROD-u od 13.09.** (SQL Leon u SQL Editoru, funkcija kroz MCP, klijent `61c39dd`).
- **Moderacija nadimka (`supabase/g5c-moderacija-nadimka.sql`, STAGING; PROD čeka OK):** `mod_actions` = zapis moderacijskih radnji (samo dodavanje; RLS bez politika, bez grantova, FK `on delete set null`) · `profile_identity.handle_blocked_until` — `admin_clear_handle` ga postavi na 30 dana, `set_profile_handle` odbija s `handle_cooldown`. ⚠️ g5c PREPISUJE obje funkcije: poslije ponavljanja `f2-temelj-mreze.sql` ili `g4h` ponovi i g5c.
- **Temelj mreže (BACKLOG §🌐 A1–A3, 2026-09-14, `supabase/f2-temelj-mreze.sql`)** — na PRODUKCIJI od 24.09. (`PROGRESS.md`, 22.12.). `profile_identity` + **`handle`** (`^[a-z0-9_]{3,20}$`, unique; obični `text` jer pravilo drži mala
  slova) · `handle_changed_at` · **`visibility`** (`private|link|public`, zadano `private`; **nijedna politika ga još ne čita** —
  F7 dodaje JEDNU javnu SELECT-politiku filtriranu njime, nikad nad `profiles`). **`reserved_handles`** (RLS bez politika,
  bez grantova — čita ga samo RPC). Upis imena SAMO kroz **`set_profile_handle(p_handle)`** (SECURITY DEFINER; normalizira;
  kodovi `handle_invalid|reserved|taken|cooldown`; 30 dana između promjena, prvo slobodno; `for update`). **Kvota:** INSERT-
  politika `profile-images` traži `< 20` objekata kroz **`profile_images_count_mine()`** (SECURITY DEFINER, bez argumenta,
  EXECUTE ostaje `authenticated`-u jer politiku izvršava pozivatelj). ⚠️ Podupit nad `storage.objects` UNUTAR politike nad
  `storage.objects` = `42P17` rekurzija, a Storage to javlja kao „schema invalid" — srušio je SVE uploade (izmjereno).
  Brana: `tests/temelj-mreze.authed.spec.js` (6, crveno→zeleno).
- **Preslici u `user_metadata` (JWT, za gornju traku bez kruga prema bazi; izvor istine je uvijek tablica):** `display_name`
  (F2/3b) · **`avatar_path`** (F2/1 ③ — zrcali klijent `SokratProfileImages.mirrorAvatar`, `loadIdentity` popravlja razliku;
  traka propušta samo `<moj-id>/avatar/<ime>`) · **`theme`** (F2/1 ①, `auto` izričito; preuzimanje s uređaja samo pri ulasku).
- **`subject_content` write RLS:** admin-only `insert/update/delete` (`using (is_admin())`); public SELECT ostaje. → samo admin piše sadržaj, izravno iz preglednika.
- **`public.content_versions`** (`id, subject_id, var_name, payload jsonb, op, edited_by, edited_at`) — **append-only povijest**. BEFORE UPDATE/DELETE trigger na `subject_content` (SECURITY DEFINER) snapshota STARI red = **undo + audit „tko/kad"** od prve izmjene (4E). Admin-only read RLS.
- **Frontend:** `js/admin.js` (`SokratAdmin.isAdmin()` = `client.rpc('is_admin')`) + `#admin-page` viewer. **Write (U3→U4): draft→objavi kroz `publish_document` RPC** — editori pišu opove u radnu kopiju (`js/draft-store.js`, `SokratDraft`), a „Objavi" (U4, 2026-07-13) šalje working + svježe sibling-payloade s istim opovima u **jedan RPC poziv**: SECURITY DEFINER fn = is_admin + `base_version` optimistic concurrency (konflikt = ništa upisano + toast) + validacija + svi redovi u 1 transakciji; `subject_content.version` bumpa touch-trigger na svaki update (SQL: `supabase/u4-publish-rpc.sql`; na PROD ide PRIJE klijenta). **⚠️ `SokratAuth`/`SokratCatalog` su top-level `const` (leksički globali, NE `window` props) → referenciraj golo** ([[live-login-verifies-crud]]).
- **Datoteke ostaju izvor istine dok F4.6 ne flipne autoritet** (predmet-po-predmet, nakon dry-run diffa). `rls-check.js` čuva 4 invarijante (anon ne vidi progress/profiles/content_versions).

**🆕 OSOBNI UGC-GRADITELJ = ZASEBAN OTOK (ADR-024; `CREATE_BACKEND_SPEC.md`) — na STAGINGU, PROD tek u F5:**
Korisnik slaže **vlastito** ugniježđeno stablo i u study-čvorovima gradi gradivo **istim editorom i istim rendererom**.
**Javni katalog (danas 24 predmeta), studentski vrući put i `publish_document` = NEDIRNUTI.**
- **`public.nodes`** — self-referencijalno stablo (`folder` | `study`), `owner_id → auth.users`, `position`, soft-delete.
  Integritet-trigger: roditelj postoji · isti vlasnik · mora biti folder · **anti-ciklus** (rekurzivni CTE).
- **`public.node_content`** — payload study-čvora (**isti oblik koji editor već uređuje**) + `version` (optimistic concurrency), touch-trigger.
- **`public.node_content_versions`** — append-only audit (STARO stanje prije upisa), zrcali `content_versions`.
- **Sigurnosni model (stroži od kataloga):** `anon` **NIŠTA** · `authenticated` **samo SELECT** (RLS filtrira na vlasnika) ·
  **svaki upis kroz SECURITY DEFINER RPC s `owner_id = auth.uid()`**: `create_node` · `rename_node` · `move_node` ·
  `reorder_nodes` · `delete_node` (soft, rekurzivno) · `restore_node` · **`publish_node`** (po `publish_document` kalupu:
  FOR UPDATE + `base_version` + validacija payloada). SQL: **`supabase/f1-nodes.sql`** (idempotentan).
- **Slike (F4, `supabase/f4-node-images.sql`):** bucket **`node-images` `public=false`**, putanja `<auth.uid()>/<node_id>/<uuid>.<ext>`;
  4 policyja `to authenticated` uz `(storage.foldername(name))[1] = auth.uid()::text` — **nijedan `anon`/`public`, nijedan `is_admin()`**.
  Javni `lesson-images` (katalog) ostaje kakav jest. **U payload ide stabilna oznaka `node-img:<putanja>`**, a **potpisani URL
  se traži tek pri prikazu** (`js/node-images.js`, razrješava POZIVATELJ) → `js/blocks-renderer.js` **nedirnut**, objava bez
  obrnute pretvorbe, potpis ne može isteći u bazi. Gate: **`npm run test:storage`**.
- **§Naslovnica (`supabase/w2-naslovnica.sql`, `nodes.cover_path`):** datoteka u `node-images`, ista putanja; upis samo RPC-om
  `postavi_naslovnicu`, polica čita potpisanim URL-om, prijenos `js/naslovnica.js`. Objava nosi kopiju u `post-images` (`naslovnica`).
- **Frontend:** `js/my-materials.js` (`SokratMaterials`, stablo na profilu) · `SokratStudio.openNode()` · node-mod u
  `SokratAdmin.studioBridge` (`setNode`/`nodeCtx`). **Draft-stroj je generičan po ključu** → čvor koristi sintetički
  **`node:<uuid>` / `content`**, pa draft/opovi/autosave/blok-editor rade bez izmjene.

## MREŽA M2 — zajednice (ADR-052; `supabase/m2-objave.sql`, obrazloženja u zaglavlju; STAGING, PROD čeka OK)

- Objava je **snimka** `node_content.payload`. Tablice `community_subjects` · `community_posts` · `community_reports` · `community_bans` ·
  `community_post_keys` (RLS bez politika); upis i čitanje samo `SECURITY DEFINER` RPC-om, AI-token odbijen.
- RPC: gost `zajednica_popis` · `objava_citaj`; prijavljen `objavi_materijal` · `povuci_objavu` · `moje_objave` · `prijavi_objavu`;
  administrator `admin_prijave` · `admin_rijesi_prijave` · `admin_zabrani_objave`; servisna uloga `mreza_slike_*`.
- Slike: javni bucket **`post-images`** (kopija iz `node-images`); piše samo Edge `objava-slike`, čisti i `delete-account`. Predmemorija 60 s.
- Ključ slika: `pripremljen` → `u_objavi` → `smece` → `obrisan` (red ostaje 24 h radi dnevne granice priprema).
- Čišćenje: `pg_cron` → `pg_net` → Edge; adresa i javni ključ iz **Vaulta** (`mreza_edge_url`, `mreza_edge_key`).

**PRODUKCIJA, redom** (stanje: `npm run mreza:spremnost`): ① SQL (poslije `g5c`) → ② `npm run mreza:zajednice -- --produkcija` (**ponoviti za svaki novi
predmet**) → ③ Edge `objava-slike` i `delete-account` → ④ Vault (⚠️ bez njega raspored **tiho ne čisti**) → ⑤ klijent.

## MREŽA M3 — korisnost i polica (`supabase/m3-korisnost.sql`, model u zaglavlju; samo STAGING)

- Tablice `community_votes` · `community_saves` (RLS bez politika); izvor kopije je na čvoru (`nodes.source_post_id`, `source_saved_at`).
- Popis RPC-ova i prava: `grant` naredbe na kraju datoteke. Slike kopira Edge `spremi-objavu`.

## MREŽA M4 — rasprava (`supabase/m4-rasprava.sql`, model u zaglavlju; samo STAGING)

- Tablice `community_threads` · `community_comments` · `community_text_reports` (RLS bez politika), kao M2 samo kroz RPC.
- Popis RPC-ova i tko ih smije zvati: zaglavlje datoteke.
- Primjenjuje se **poslije** `m2-objave.sql` s iste grane: ondje je zajednički brojač prijava `_mreza_prijava_danas`.
- Naslov rasprave mora imati slovo ili brojku (`[[:alnum:]]`), a to **ovisi o ctype baze**: STAGING i produkcija su `en_US.UTF-8` i
  prepoznaju č, ć, ž, š, đ (izmjereno 24.12.); uz „C" bi prošao samo ASCII, pa bi naslov od samih naših slova bio odbijen.

## MREŽA M5 — praćenje i blokiranje (`supabase/m5-pracenje.sql`, model u zaglavlju; samo STAGING)

- Tablice `community_follows_subjects` · `community_follows_people` · `community_blocks` (RLS bez politika). `community_blocks` i provjera
  `_mreza_skriven` stoje u `m2-objave.sql`, jer ih čita svaki popis mreže.
- RPC (samo prijavljen): `prati_predmet` · `prati_osobu` · `blokiraj` · `moje_pracenje` · `profil_odnos`. Završene odnose briše
  `mreza_odnosi_pocisti` (pg_cron, dnevno).

## MREŽA M6 — rezultat igre kao objava (`supabase/m6-rezultat.sql`, model u zaglavlju; samo STAGING)

- Rezultat je rasprava vrste `rezultat`: stupci `community_threads.rezultat` (brojke) i `run_id` (igra). Nove tablice nema.
- RPC (samo prijavljen): `rezultat_objavi(p_run, p_tekst)`. Brojke čita iz `game_runs`; klijent ih ne šalje.

## MREŽA M7 — obavijesti (`supabase/m7-obavijesti.sql`, model u zaglavlju; samo STAGING)

- Tablica `community_notifications` (RLS bez politika); pišu je samo okidači na `community_comments`, `community_threads`, `community_saves`.
- RPC (samo prijavljen): `obavijesti_broj` · `obavijesti_popis` · `obavijesti_vidjene`.
- **Redoslijed na produkciji:** m2 → m3 → m4 → **m5** → **m6** → **m7** → w1 → w2 (m6 traži i `g3-igra-izazov.sql`), sve prije klijenta (`w1-pocetna.sql` zove `_mreza_pratim`).

## Put do baze

Klijent ide **izravno na Supabase** (anon ili korisnički JWT uz RLS, bez `/api`; ADR-011), a privilegirano rade **samo Supabase Edge
Functions** (ADR-016; ključevi samo iz `_shared/kljucevi.ts`); opis arhitekture je u [ARCHITECTURE.md](./ARCHITECTURE.md).

> Prvotni plan (Vercel Functions, `/api`, jednokratna migracija sadržaja), nadiđen: [BACKEND_PRVI_PLAN.md](../archive/BACKEND_PRVI_PLAN.md).
