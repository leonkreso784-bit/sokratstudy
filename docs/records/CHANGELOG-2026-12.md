# Changelog — 2026-12

> **Arhiva jednog mjeseca** — ovamo ju je premjestio `npm run docs:rotate`; tekst unosa je nepromijenjen.
> Tekući zapis: [CHANGELOG.md](CHANGELOG.md) · svi mjeseci: [docs/README.md](../README.md).

## 2026-12-23 (OPUS) — 🚀 **SITNI DUG: bočna traka van · CI akcije v7 · `mcp:brava` s kontrolom · moderacija nadimka** — PR #77, `main` = `b1a6e955`, token `20261223020606`

- **Bočna traka predmeta uklonjena** — nije imala nijedan korisnički put (odluka 06.09.); otišli su markup, JS, CSS, i18n i njezin spec.
- **CI akcije v4 → v7** (Node 24 runtime).
- **`mcp:brava` razlikuje AI-token od običnog:** svaka zabrana ima kontrolu običnim tokenom (46 s kontrolom, 15 imenovano kao nerazlikujuće).
- **Moderacija nadimka** (`supabase/g5c-moderacija-nadimka.sql`): poslije `admin_clear_handle` korisnik 30 dana ne može uzeti nov nadimak, a radnja se piše u `mod_actions`. ⚠️ SQL je primijenjen **samo na STAGING**; produkcijska baza čeka zaseban OK. Klijent o njemu ne ovisi (isti potpisi i kodovi grešaka).
- Provjereno poslije mergea: Vercel produkcija uspješna, živi token == commit.

## 2026-12-20 (OPUS) — 🚀 **PLATFORMA · ROKOVI · ŠKOLA · JEZICI + BACK U KVIZU + PRIJEVOD EDITORA** — PR #62–#70, `main` = `3336eb18`, token `20261220011237`

Isporučeno 19.–20.12. (svaki merge: CI zelen, Vercel deploy uspješan, produkcija bez JS grešaka na naslovnici, Školi, Rokovima i igri):
- **#62** `platform/` (Simon): aplikacija za telefon, Sokrat Study API, čitač PDF-a i motor vježbi.
- **#63** Rokovi (Simon): rokovi, Moj studij i Merlin za prijavljene.
- **#64** Škola › Vježbaj (Simon): 4. razred, Matematika, bez računa ([ADR-049](DECISIONS.md)).
- **#66** izbornik jezika, talijanski i njemački kao lijeni beta-paketi ([ADR-050](DECISIONS.md)); Rokovi i igra se preslikaju na `sokrat:lang`.
- **#67** Škola: Priroda i društvo, Prošlost moje domovine (Simon). **#69** Škola: Podatci i vjerojatnost (Simon).
- **#70** Natrag usred kviza vodi na početnu lekcije, nedovršeni kviz preživi Natrag/Naprijed (issue #34; zamjenjuje zatvoreni #40).
- **#68** editor Learn blokova prati jezik sučelja (Dkhub23; issuei #43–#46). Authed suite za fork pokrenut lokalno nad stagingom.
- #67 i #69 rađeni su prije #66 → u grane je spojen `main`; konflikti su bili samo `?v=` tokeni (`npm run bump`).
- ⚠️ Otvoreno: dvije PROD tajne za `delete-account` (`SOKRAT_API_URL`, `SOKRAT_API_INTERNAL_SECRET`) — bez njih Merlin podaci ostaju kod Sokrat API-ja nakon brisanja računa.

## 2026-12-16 (OPUS) — 🚀 **IGRA: izbor fakulteta + MCP metapodaci + prijevod kviza** — PR #54, #60, #52, #61, `main` = `97af4bbb`, token `20261216105626`

- **#54** igra: fakultet → studij → predmet, otvoreni rubovi karte na računalu.
- **#60** MCP protected-resource metapodaci na `/.well-known`.
- **#52** prijevod oznaka u pregledu kviza (Dkhub23). **#61** test fokusa nakon izbora u igri (anushkasingh-commits, issue #57).

## 2026-12-13 (OPUS) — 🚀 **PROP `knjiga` U KNJIŽNICI VIDEA** — PR #30 (`5ae1c46d`, Dkhub23), token `20261213112842`

- Drugi vanjski doprinositelj: otvorena knjiga kao novi predmet u `js/video-likovi.js` (`PREDMETI.knjiga`, statični SVG)
  i u enumu `prop.p` u `schema/subject-content.schema.json`. Knjižnica 16 → 17 predmeta. Zatvara issue #21.
- Authed lokalno nad spojenim kodom: 155/156. Pad `studio-mobile.authed:112` (ladica se ne zatvara) **nije od PR-a**:
  na čistom `main`-u pada 2/3, na PR-u 3/3 → kvar postoji na `main`-u, istražuje se zasebno.

## 2026-12-12 (OPUS) — 🚀 **REPO OTVOREN ZA DOPRINOSE + BUG-060 NA PRODUKCIJI** — PR #17 (`71181bcb`) i PR #26 (`f556b46b`), token `20261212042114`

- **Licenca:** kod AGPL-3.0 (`LICENSE`), gradivo, mediji i marka izvan nje (`NOTICE`), [ADR-046](DECISIONS.md). Stari README je tvrdio MIT, a licence nije bilo.
- **Izlog za doprinositelje:** README na engleskom s naslovnom slikom (5 ekrana), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`
  (Contributor Covenant 2.0), `SECURITY.md`, predlošci za issue (bug · ideja · greška u gradivu) i PR. Postavke repozitorija
  (opis, teme, Discussions), oznake i issueovi #18–#23. Prvi vanjski doprinositelj isti dan (PR #24, #25 — u pregledu).
- **BUG-060:** obnova zadnje pozicije više ne gazi ono što je korisnik u međuvremenu otvorio (`restoreLastPosition` broji
  navigacije). Brana `check:orphan-css` prepoznaje klase sastavljene u kodu (osnovica 12 → 3) — stara osnovica poslala je
  PR #24 brisati živi CSS. Čišćenje `profile-shelf ①` više ne može pasti preko testa. Brane: `tests/restore-race.spec.js`,
  `tests/unit/check-orphan-css-gate.test.js`.
- Maknuto mrtvo: `iw-*.png` i `spikes/`; `.github/` izvan deploya. Živo provjereno: `/` 200, `.github/` i `.md` 404.

## 2026-12-08 (OPUS) — 🚀 **VIDEO: kratki videi na engleskom (Hospitality) NA PRODUKCIJI** — PR #16, token `20261208012700`

- **168 kratkih videa** u lekcijama 4 EN predmeta: Accounting Theory 55 · Statistics 38 · Mathematics 37 · Microeconomics 38
  (tab **Video** u lekciji; video je PODATAK, `category.shorts[]`, ADR-045). **Hrvatski videi NE idu** (Leon 08.12.: *„samo
  engleski"*) — probni video Bilance maknut iz `accounting-hr`; čeka vlastiti HR glas.
- **Glas:** Kokoro-82M (Apache-2.0), 1 231 mp3 u javnom bucketu `video-audio` (`supabase/v1-video-audio.sql`, puni ga
  `scripts/video-glas-upload.js`; anon ne piše ni ne lista). Zvuk je isključen dok ga korisnik ne uključi.
- **Glazbena podloga** naša, sintetizirana (`scripts/video-glazba.py`), ~10 dB ispod glasa; svira samo dok video ide.
- **Likovi i kretanje:** knjižnica `js/video-likovi.js` (21 lik, 16 predmeta, 5 pozadina), scena `prizor`; likovi dohodaju,
  dišu, trepću (`likovi[].kretanje`).
- **Telefon:** player stane između gornjeg kroma i donjeg izbornika; dodir kao „stories"; na kraju videa kreće sljedeći.
- **Baza:** `migrate-content` za 4 predmeta (diff prije: samo `shorts` + 2 ispravka u Statistics — „halving the error",
  σ² 1.15). `check:final` čita predmet po predmet (cijela tablica u jednom zahtjevu vraćala je 500).
- Usput: prazan osobni materijal ide u editor SAMO na dodir (S/2; prije je skakao i pri vraćanju zadnje pozicije).

## 2026-12-05 (OPUS) — 🚀 **PFRI: Međunarodno pravo + Obiteljsko pravo NA PRODUKCIJI** — `main` = `18c05899` (PR #15), token `20261205000042`

- 2 nova predmeta → 64: `international-law-pfri` i `family-law-pfri` (detalji u [Unreleased] iznad). Redak dopisan 08.12. — tada je izostao.

## 2026-12-04 (OPUS) — 🚀 **PFRI: Opći dio građanskog i obvezno pravo + Kazneno pravo NA PRODUKCIJI** — `main` = `f22ffdad` (PR #14), token `20261204174702`

- **2 nova predmeta → 62:** `civil-obligations-pfri` (29 kat. + examPractice · 571 / 384 / 225) i `criminal-law-pfri`
  (26 + examPractice · 510 / 347 / 199). Svaka kategorija recenzirana protiv zakona (ZOO NN 69/26, KZ do NN 136/25).
- Nova brana **`check:kviz`** u preflightu na `main`-u; `maritime-agencies-pomfri` imao je 1 dopunu koja odaje → popravljeno.
- CI: Playwright shard `timeout-minutes` 20 → 25 (shard 1/2 dvaput otkazan na 20:1x bez palog testa).
- Izmjereno živo: naslovnica `subjectCount` 62 · `/predmet/criminal-law-pfri.html` i `/predmet/civil-obligations-pfri.html`
  200 · sitemap 73 · `CONTENT_VERSION` == repo · Vercel ✅.
- ⚠️ Spojeno s `gh pr merge --admin` (Leon: „idemo deployat sve") — ruleset traži 1 odobrenje, recenzije nije bilo.
