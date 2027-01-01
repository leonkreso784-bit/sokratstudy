# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/) · Verzioniranje: [SemVer](https://semver.org/).
Tekuća live verzija je 2.x. Platformska pregradnja (Faza 0+) vodi prema 3.0.0.

## [Unreleased] — rad u tijeku (cilj: 3.0.0)

- **🏫 ŠKOLA › peta jedinica Matematike „Kut, krug i trokut" (grana `feat/skola-geometrija-1`, 1.1.)** — MAT OŠ C.4.1, C.4.3, C.4.5, četiri teme:
  `kut` kutovi, `kru` krug i kružnica, `tro` trokut, `ops` opseg trokuta. Tri nove slike: `angles`, `circle`, `triangle` (crtaju se iz brojeva zadatka, trokuti u
  pravom omjeru). Greške koje lekcija imenuje: kriva vrsta kuta, točka izvan kuta ili kružnice, krug umjesto kružnice, izmjeren cijeli krug umjesto polumjera,
  kriva stranica, izostavljena stranica u opsegu. `geometrija.test.ts` svaki odgovor računa iznova iz slike. Crtanje šestarom ostaje u bilježnici.

- **🧭 Na sporoj mreži više se ne pokaže krivo gradivo (BUG-064, BUG-070, grana `fix/sitni-nalazi`)** — lekcija koja zakasni ne pregazi ono što je
  korisnik u međuvremenu otvorio ili dodirnuo, a poveznica na osobni materijal ne vraća onoga tko je otišao drugamo.

- **📐 Formula više ne širi stranicu na telefonu (BUG-065)** — hrvatski predmeti s formulama (matematika, makroekonomija) više se ne pomiču vodoravno.

- **📊 Dodir donjeg taba broji se jednom (BUG-063)** — dotad je svaka otvorena lekcija dodala još jedno brojanje, pa mobilne brojke učenja u GA-u poslije
  objave padaju. To je ispravak, ne pad korištenja.

- **📄 Pravila privatnosti kažu koliko čuvamo sigurnosne kopije** (najviše 8 tjedana, šifrirano). `check:cdn:live` zna provjeriti i vlastitu kopiju DOMPurifyja.

- **🔑 Prijava se više ne gubi kad je zadnja stranica bila lekcija (BUG-068, grana `fix/prijava-povratak`)** — povratak s Googlea i poveznica iz maila
  prijave korisnika bez obzira na to gdje je zadnje bio, a greška s Googlea se vidi.

- **🧰 Lokalni poslužitelj za testove ne daje datoteke koje počinju točkom** i ne ruši se na neispravnoj adresi. Brana: `tests/unit/static-server.test.js`.

- **🚀 Spajanje AI-ja radi i kad jsDelivr zakaže (PR #108, na produkciji 28.12., token `20261227235159`)** — stranica odobrenja ima istu rezervu za `supabase-js` kao prijava
  (PR #105). Preneseno iz mreže (PR #102), samo rezerva.

- **🚀 404 za `.js` i `.css` više se ne pamti (BUG-067, PR #106, na produkciji 27.12., `main` = `a10e5ae1`)** — godinu dana pamte se samo datoteke koje postoje. Zaglavlja su u
  `vercel.json` prešla iz `headers` u `routes`; na postojećim adresama ostaju ista.

- **🚀 Prijava radi i kad jsDelivr zakaže (PR #105, na produkciji 27.12., token `20261227215116`)** — ako vanjski `supabase-js` ne stigne ili kasni 4 s, učita se ista datoteka
  s naše adrese (`vendor/`, isti SRI). Preneseno iz mreže (PR #100), bez jezika gradiva.

- **🚀 Spora baza više ne drži lekciju (BUG-066, PR #103, na produkciji 27.12., `main` = `237f62a0`, token `20261227204543`)** — ako baza ne počne odgovarati za 3 s, lekcija se otvori iz datoteka. Preuzimanje
  koje je krenulo ne prekida se, pa se na slaboj vezi ništa ne skida dvaput.

- **⌨️ Izbor u igri: tipkovnica i miš (PR-ovi #85, #86, #87, autor Shubham-Mohite7)** — godine se mijenjaju strelicama, Home i End, a fakulteti,
  smjerovi, predmeti, godine i „Natrag" reagiraju na miš i imaju vidljiv fokus. Natpis YouTube videa u gradivu preveden je na hrvatski. Naš dodatak:
  Alt/Ctrl/Cmd + strelica ostaje pregledniku.

- **🔑 Edge funkcije na novim Supabase ključevima (grana `fix/edge-novi-kljucevi`, 26.12.)** — `delete-account`, `send-notification` i `mail-unsubscribe`
  čitaju `SUPABASE_SECRET_KEYS` / `SUPABASE_PUBLISHABLE_KEYS` kroz `_shared/kljucevi.ts`, bez rezerve na legacy `service_role`/`anon`. Preduvjet za gašenje
  legacy ključeva. Brana: `tests/unit/edge-kljucevi.test.js`. Izmjereno na STAGINGU: `test:mail` i `test:delete-account` bez padova.

- **🟣 Novi logo** — sjajni ljubičasti medaljon umjesto ravnog indigo znaka: u aplikaciji, na kartici preglednika, na početnom ekranu
  telefona i na slici koja se vidi uz podijeljenu poveznicu. Tko je aplikaciju već dodao na početni ekran, staru ikonu može vidjeti
  dok je ne doda ponovno.

- **🎬 Videi privremeno sakriveni (grana `fix/sakrij-video`, 25.12.)** — lekcije više nemaju tab „Video", a stara poveznica na video vodi na
  početak lekcije. Snimljeni videi i player ostaju; vraća ih jedan redak u `js/config.js`.

- **📝 RELOAD NE „GUBI" NACRT u Studiju (grana `fix/nacrt-reload`, 20.12., issue #33)** — osobni materijal s neobjavljenim nacrtom nakon reloada se otvara
  ravno u uređivanju (chip `dirty`, kartica vidljiva, toast `admin.draftRestored`), bez klika na „Uredi". Novi `SokratDraft.peek` samo čita autosave (ne briše);
  `studioBridge.hasNodeDraft` ga zove iz `loadNode`. Bez nacrta (ili kad se otisak baze razlikuje) ostaje read-only pregled. Katalog i `publish_document` nedirnuti.

- **↩️ NATRAG usred kviza vodi na početnu lekcije, ne na naslovnicu (grana `fix/kviz-povijest`, 20.12., issue #34)** — ulazak u mod s početne
  stranice lekcije gura jedan unos u povijest (`syncSectionRoute(prethodnaSekcija)`), prebacivanje između modova ga samo zamjenjuje (i čuva `history.state`,
  inače bi se gubila `sokratDubina`). Natrag/Naprijed unutar već učitane lekcije samo prebacuje mod (`applyRoute` + `ucitanaLekcija`), pa `AppState.quiz`
  i DOM kviza ostaju: nedovršeni kviz preživi, isto pitanje i isti rezultat. Bez čuvara koji guta klikove (razlika od zatvorenog PR-a #40).
  Tab „Početna" iz moda vraća korak (`history.back()`, unos nosi `sokratMod`), ne dodaje dupli unos. ⚠️ Kviz preživi Natrag/Naprijed UNUTAR lekcije, ali NE odlazak
  na drugu stranicu niti reload. Test: `tests/kviz-povijest.spec.js` (6 tvrdnji; na starom kodu padaju). **Na produkciji 20.12. (PR #70).**
- **🌐 JEZICI: it/de su lijeni beta-paketi i biraju se samo izričito (grana `fix/lanac-jezici`, 17.12., [ADR-050](DECISIONS.md))** — uređaj `it`/`de`
  bez spremljenog izbora dobiva engleski (kao prije PR-a #66); prijevodi su u `js/i18n-it.js` / `js/i18n-de.js` i dolaze tek kad korisnik izabere jezik
  (spremljen izbor ili klik u izborniku). Prvi kadar posjetitelja 188,8 → 164,2 KiB gzip. Dok paket putuje (ili offline) sučelje je englesko, bez petlje pokušaja.
  Uz to: `:hover` izbornika jezika pod `:where(:root:not([data-hover-paused]))` + `check:hover` ga čuva; `legal.lang` navodi i njemački; `check:i18n` čita pakete,
  `check:budget` brani posjetiteljev put od njih.

- **🏫 ŠKOLA › pisano zbrajanje i oduzimanje u STUPCIMA (grana `feat/skola-pisano-zbrajanje`, 17.12.)** — nov oblik odgovora `column`
  (rešetka kao u bilježnici: mala bilješka iznad, dva broja, crta, rezultat po znamenkama; unos brojčanikom, fokus ide zdesna nalijevo, strelice i ⌫ na računalu).
  Bilješka iznad stupca: kod zbrajanja prijenos 1, kod oduzimanja **umanjena gornja znamenka** (7 postaje 6, nula koja posuđuje dalje postaje 9); neobavezna, kriva
  bilješka nije greška nego trag za dijagnozu. Poslije „Provjeri" je označen svaki stupac rezultata, lekcija o grešci ističe prvi pogrešan stupac i imenuje uzrok
  (zaboravljen prijenos, prijenos napisan a ne zbrojen, prijenos/posudba bez potrebe, posudba preko nule, manja od veće). `pzb`/`poo`: pisani zadatci su `column`,
  `pick*` ostaju `mc`. Testovi: `column.test.ts` (fuzz), `skola.spec.js`, ekran `skola:stupac` u phone-gateu.

- **🏫 ŠKOLA › VJEŽBAJ — osnovna škola, 4. razred, Matematika, bez računa (grana `feat/skola-vjezbaj`, 16.12., [ADR-049](DECISIONS.md))** —
  ruta `#/skola[/4[/matematika]]`, ulaz na naslovnici i uz fakultete u katalogu; motor vježbi (`platform/packages/practice`, 119 vitest
  testova) pakiran esbuildom u JEDAN ES modul `js/vendor/practice-engine.js` (vendoran, zaglavlje „GENERATED", drift-brana `check:practice`).
  Dvije izgrađene jedinice (Brojevi do milijun · Zadatci riječima), runde od 5/10/20, brojčanik bez sistemske tipkovnice, „Tvoj odgovor / Točno je"
  (nikad alarmno crveno), lekcija o grešci korak po korak + „Sad ti!", teorija po temi, sažetak i „Popravi greške". Napredak u `localStorage`
  (`sokrat-vjezbaj:<predmet>`), bez računa i bez poslužitelja; u traci nema prijave. Katalog: novi ključ `schools[]` (v. CONTENT_SCHEMA §Škole).
  `privacy.html` §8a (HR+EN) **čeka Leonov pregled**. Brane: 12 unit tvrdnji · `tests/skola.spec.js` · 4 ekrana u `phone.spec` · `check:contrast:live`.
- **🔌 MCP: claude.ai prepoznaje OAuth sam (grana `feat/mcp-well-known`, 16.12., issue #58)** — `/.well-known/oauth-protected-resource`
  i `/.well-known/oauth-protected-resource/mcp` vraćali su **404**, pa je claude.ai kod „Add custom connector" nudio **API key**
  umjesto OAuth-a. Dva nova rewritea u `vercel.json` (prod `www` + staging preview) vode na dokument koji već poslužuje
  `/mcp/oauth-protected-resource`; `resource` ostaje `https://www.sokratstudy.com/mcp`. `check:mcp-rewrite` zna nove adrese
  (T2/T5/T6 offline, **Z8** živo); četiri mutacije (maknuto pravilo, krivi ref, `delete-account`, bez repa) sve crvene.

- **🗺️ IGRA „Od Lovrana do Dubrovnika" — faza 1 „Igra sam" (grana `feat/igra-faza-1`, 15.12., [ADR-048](DECISIONS.md))** —
  ruta `#/igra[/<predmet>]` i gumb „Igraj" na predmetu: ispitna pitanja iz gradiva, 3 života, 20 s, težina po dionicama,
  karta iz OSM-a i AWS reljefa (211 KB) s kamerom koja prati putnika, kraj puta s rekordom i „Ponovi put". Bez backenda
  (rekord u `localStorage`). Ulaz i na naslovnici; pitanja s računanjem se ne pojavljuju (ne stignu se u 20 s). Brane: 22 unit tvrdnje jezgre · `tests/igra.spec.js` (cijeli tok) · `phone.spec` · `check:contrast:live`.

- **👪 PFRI: Obiteljsko pravo (grana `feat/pravri`, 05.12.)** — `family-law-pfri`, 2. godina, semestar 1: 19 kategorija
  (11 međuispit + 8 završni) + examPractice · **435 kartica · 268 pitanja · 158 dopuna**, građeno protiv Obiteljskog zakona,
  Zakona o MPO, Zakona o životnom partnerstvu i Zakona o privremenom uzdržavanju (NN 145/24). Katalog 63 → 64.

- **⚖️ PFRI: Međunarodno pravo (grana `feat/pravri`, 04.12.)** — `international-law-pfri`, 2. godina, semestar 1:
  28 kategorija (13 međuispit + 15 završni) + examPractice · **618 kartica · 382 pitanja · 217 dopuna**. Izvori: dvije studentske
  skripte + službeni tekstovi konvencija (pravo ugovora, Povelja, Statut MS, UNCLOS, diplomatski i konzularni odnosi). Katalog 62 → 63.

- **⚓ Treći fakultet: Pomorski fakultet Rijeka — Pomorske agencije (grana `claude/magical-davinci-ydwcgh`, 03.12.,
  [ADR-044](DECISIONS.md))** — iz Leonove skripte (odgovori na 96 ispitnih pitanja I. i II. kolokvija) izgrađen predmet
  `maritime-agencies-pomfri`: Nautika i tehnologija pomorskog prometa, 3. godina, zimski semestar (izborni, V. sem. po
  popisu nositelja 2026./27.). **14 cjelina · 110 kartica · 105 kviz pitanja · 49 dopuna**, svaka cjelina s learnom.
  Fakultet dobiva id `pomfri` jer `pfri` već nosi Pravni. Katalog 59 → 60 predmeta, SEO 64 → 66 generiranih stranica.
  ⏳ Nije u bazi i nije prošao Opus činjeničnu recenziju (letvica ADR-042).

- **🔎 Katalog je dobio PRAVE adrese (grana `feat/seo-adrese`, 28.11., [ADR-043](DECISIONS.md))** — tražilica je vidjela
  **5 stranica** dok je katalog nosio **59 predmeta i 171 lekciju**; u posluženom HTML-u nije bilo **nijednog** imena
  predmeta. Odluka parkirana u BACKLOG-u od 24.08. („arhitektonska odluka, ne cigla") i sad izvedena kao **generator**,
  ne seoba routera: `scripts/build-seo-pages.js` → **64 stranice** (`predmet/` · `program/` · `predmeti.html`), commitane
  kao bundle i OG-kartica. **5 → 69 indeksabilnih adresa, 40 hrvatskih gdje ih je bilo nula.** Svaka nosi `<h1>`, teme,
  brojeve i 8 pravih kartica — bez JS-a (izmjereno: 3 004 znaka teksta, 18 tema). `Course` + `BreadcrumbList` po
  predmetu, `WebSite` na naslovnici. Jezik je jezik programa (`data-lang-fixed`, pa ga `boot.js` ne pregazi) → hreflang
  ne treba, ADR-037 netaknut. Poveznica u podnožju, ne u traci (ADR-035).
  **Usput zatvoreno:** produkcija je posluživala **cijeli repozitorij** s 200 — `CLAUDE.md`, `docs/`, `scripts/`,
  `tests/` i interni mockupi („Leon presuđuje") → `.vercelignore` + brana koja nabraja `.md` i tvrdi da nijedan nije u
  deployu (Leonova cigla od 30.09.). `document.title` prati rutu (dotad su svih 171 lekcija dijelile jedan naslov);
  `og:description` i `manifest.json` usklađeni s `description` — bile su **četiri** različite rečenice o istome.
  **Brane:** `build:seo -- --check` (drift) · `check:seo` nad svih 69 stranica, sad i **u CI-ju** · **`tests/seo.spec.js`
  napokon POSTOJI** — tri su ga datoteke tri mjeseca navodile kao branu, a nikad nije napisan.
  ⏳ Ostaje Leonu: prijava sitemapa u Search Console (u repou nije bilo ni spomena) i mjerenje 404 poslije deploya.

- **Kategorija za učenje napokon nešto radi (grana `fix/kategorija-quick-start`, 27.11.)** — Leon na živom ekranu:
  izabereš lekciju i kategoriju, stisneš „Kreni učit", i *„ne pokazuje joj se ta lekcija"*. **BUG-056:**
  `AppState.nav.category` se pisao na dva mjesta a čitalo ga je **nula** — značajka projektirana (JSDoc je zove
  „Aktivni filter kategorije") pa nikad spojena; `startQuickQuiz` ga je uz to poimence brisao. Sad jedno mjesto zna
  što znači odabrana kategorija (`aktivnaKategorija()` + `primijeniKategoriju()`, ADR-027), gura je u **sva četiri
  moda** (Learn · kviz · kartice · dopune), i to tako da i **tab u traci** poštuje izbor, ne samo Quick Start gumb.
  **„Sve" je prva kartica i stoji uvijek** (Leon nakon pregleda previewa: *„mora biti gumb i da se sve može učit…
  ne može se ići na sve kao prije bez da se ne izlazi kompletno iz pripreme za ispit"*) — poništavanje ponovnim
  klikom postoji, ali se ne vidi, a nevidljiv izlaz nije izlaz. Napredak ostaje na cijelom predmetu (BUG-047) jer
  filtar ide kao **argument**.
  **BUG-057:** Difficulty dropdown (Easy/Medium/Hard) čitala je **nijedna** linija JS-a → uklonjen, jer težina bez
  oznaka u sadržaju nije implementabilna (ADR-018). Brana: `tests/kategorija-fokus.spec.js`.
  **BUG-058:** mjerač telefona ⑥ zaticao je cookie-traku usred **280 ms** ulazne animacije i prijavljivao upad od
  1–3 px koji se mijenjao među pokretanjima (geometrija je bila ispravna: upad 0). `reducedMotion: 'reduce'` na
  kontekstu mjerača — **nula promjena u produkcijskom CSS-u**; obrnuta provjera s pravim prekrivačem od 14 px
  dokazuje da brana i dalje hvata.
  **Brane koje su padale na stanju izvan gita:** `check:names` nije nalazio `.imena-zabrana.txt` jer gitignorirana
  datoteka **ne putuje među `git worktree` stablima** (Mac ih ima 10) → jedan kanonski primjerak u glavnom stablu
  + fallback preko `git rev-parse --git-common-dir`. `check:docs` je tvrdo padao na odsutnoj **memorijskoj**
  datoteci → sada napomena, kao što već jest kad nema cijele mape; za `docs/architecture/**` (koji JEST u gitu)
  ostaje tvrdi pad. Time `preflight` prolazi bez ijedne zaobilaznice.
  Stanje: CI ✅, preflight 0, puni lokalni skup 205/0. **Spojeno u `main` 28.11.** (PR #11, `e31ffe34`).
  ⚠️ Grana je bila odrezana sa **zastarjelog** lokalnog `main`-a (`bdad6e9c`) i zaostajala 9 commita — spojena je
  s `origin/main` prije mergea. *Prvo `git fetch`, pa mjeri.*

- **„Poveži AI" (grana `feat/povezi-ai`, 17.11.)** — Leon: *„cijeli taj proces spajanja mora biti puno jednostavniji"*.
  Na PROD-u gumba NIJE BILO (`connect-ai.js` `PRODUKCIJA = null`, ograda do ⑥ ostala) → adresa `www.sokratstudy.com/mcp`.
  Treći ulaz: redak u herou ispod vrata; paket `connect` stiže tek na klik (naslovnica 0 B više). Upute za Claude po
  sučelju izmjerenom 17.11. (3 koraka umjesto 4); neprijavljenom savjet „prvo se prijavi" (zahtjev istekne za ~10 min).
  Brane: `connect-ai.test.js` (PROD adresa == očekivanje u `check-edge-functions`, hero ulaz kroz paket) · `landing.spec`
  (klik → prozor s PROD adresom, modul nije učitan prije klika). Anketa 17.11.: i Claudeov imenik + video vodič (slijede).

## 2026-12-23 (OPUS) — 🚀 **IGRA faze 2–4: težina · dnevni izazov · ljestvice · lige · dvoboji · kartica rezultata** — PR #74, `main` = `c44b8088`, token `20261222181205`

Baza igre na PROD-u od 22.12. (8 migracija, PROD == STAGING po tijelu funkcija, tablicama, indeksima i cronu; 20 početnih igrača, ADR-051). Ovaj merge isporučuje klijent:
- **Faza 2:** odgovori u bazu, težina iz udjela točnih.
- **Faza 3:** dnevni izazov koji vodi server · ljestvica predmeta (dan/tjedan/sve) · `#/igra/napredak` · živa kartica igre s top 3 na naslovnici · GA4 događaji.
- **Faza 4:** s kraja igre u kartice i kviz · lige s kodom (`#/igra/lige`, `#/igra/liga/<KOD>`) · dvoboj na isti set (`#/igra/dvoboj/<id>`) · kartica rezultata (PNG 1080×1350, Web Share, rezerva preuzimanjem) · GA4 za lige, dvoboje i dijeljenje.
- **Privatnost (HR/EN):** što igra čuva za gosta i prijavljenog, nadimak, lige, dvoboji, brisanje.
- CI: četvrti Playwright shard. Merge kroz admin-bypass pravila „1 review" (kao #71–#73).
- Provjereno poslije mergea: Vercel produkcija READY, živi token == commit, `privacy.html` nosi odjeljak igre; cron na PROD-u: `igra-pocetni` (21:07, 22:07 UTC) i `igra-odrzavanje-22/23` (22:01, 23:01 UTC) uspješni.
