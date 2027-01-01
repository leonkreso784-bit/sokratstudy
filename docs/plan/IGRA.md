# IGRA „Od Lovrana do Dubrovnika" — putovanje kroz ispitna pitanja, pa natjecanje s kolegama

**Status:** ⏸️ PAUZIRAN (2026-12-23, [ADR-052](../records/DECISIONS.md#adr-052); aktivan je [MREZA.md](./MREZA.md) — faza 5 čeka pilot poslije praznika, a §4 više ne odlučuje o mreži) · **Otvoren:** 2026-12-14 (Leon: *„trebat ćemo napravit da se mogu natjecat jedni protiv drugih
kao socijalna mreža i prijava"*) · **Zašto:** [ADR-048](../records/DECISIONS.md#adr-048) · **Pauzira:**
[VIDEO.md](./VIDEO.md) · **Nacrt ekrana:** Claude artefakt „Sokrat igra po predmetu — nacrt" (izbor predmeta,
pitanje, karta s animacijom, kraj puta)

> **U jednoj rečenici.** Student izabere predmet, odgovara na ispitna pitanja na vrijeme, a svaki točan odgovor ga
> nosi niz obalu od Lovrana do Dubrovnika: **što je pitanje rjeđe znano, to dalje**. Igra je prvi **društveni** sloj
> Sokrata (ADR-047): rezultat se uspoređuje s kolegama, u ligama i dvobojima.

## 0 · Pravila vožnje

- Jedna cigla = jedan commit, gate na svakoj; **zastanak na kraju faze**; push na `main` i deploy = Leonov OK.
- **Igra je mod, ne novi `<script>`:** paket `igra` u `js/loader.js` (CLAUDE.md, „Učitavanje po ruti").
  Posjetiteljev put se ne mijenja (`check:budget`): karta i kod stižu tek na ruti igre.
- **Pitanja se ne kopiraju.** Igra čita postojeće gradivo kroz `window.SokratContent` (`examPractice` + kviz).
  Identitet pitanja = `predmet · lekcija · id stavke` (stabilan 6-znakovni `id`, CONTENT_SCHEMA §U2a).
- **Klijentu se ne vjeruje.** Od faze 3 kilometre na ljestvici računa **baza** iz odgovora i serverskog vremena;
  klijent samo crta. Svaki upis kroz `SECURITY DEFINER` RPC s owner-checkom (ADR-024), `anon` ne piše ništa —
  **osim** anonimnog odgovora za težinu (`game_record_answer`, faza 2; ADR-048 dopuna 15.12.).
- **Mehanika je nadahnuta igrom Dokle? (dokle.eu); ime, ruta, prijevozna sredstva, šale i izgled su naši.**
  Ruta prati stvarnu geografiju Kvarnera i Dalmacije, ne tuđu rutu.
- **Karta:** obala i ceste © OpenStreetMap (ODbL, potpis na karti), reljef AWS Terrain Tiles; generira ih skripta
  u repou iz izvora, rezultat se commita (kao `build:og`). Nikad tuđe pločice karte uživo.

## 1 · Faze

**Faze 1–4 su na PRODUKCIJI** (1: PR #51; 2–4: PR #74, 23.12.); „na grani" i „na STAGINGU" niže je stanje iz vremena gradnje. Lige su
skrivene. Otvoreno: faza 5 (pilot) i nespojena grana `feat/igra-faza-5` (ponoć i izvještaj pilota; SQL već na STAGINGU).

| # | faza | gotovo kad korisnik može… | sesija |
|---|---|---|---|
| 0 | **ODLUKE** | — ✅ ime, cilj, pravila igre i generator zatvoreni 15.12.; plan i ADR-048 na `main`-u | ova |
| 1 | **IGRA SAM** — bez prijave, bez baze · 🟦 na grani `feat/igra-faza-1` (15.12.) | …izabrati godinu i predmet, igrati dok ne izgubi 3 života, uz sve teža pitanja kako ide prema jugu, gledati put kartom i vidjeti svoj rekord u km | 2 |
| 2 | **PRAVA TEŽINA** — mjerenje u bazi · 🟦 grana `feat/igra-faza-2`, SQL na STAGINGU (15.12.) | …dobiti kilometre prema tome koliko je studenata stvarno točno odgovorilo na to pitanje | 1 |
| 3 | **PRIJAVA I RANG** — ljestvica po predmetu · 🟦 3/1–3/6 (+naslovnica) na STAGINGU | …odigrati dnevni izazov predmeta i vidjeti gdje je u odnosu na sve koji su ga igrali — **gost** vidi svoje mjesto, **prijavljeni** ulazi na ljestvicu (dan · tjedan · svih vremena) i ima spremljen cijeli napredak igre na svakom uređaju | 2 |
| 4 | **DRUŠTVO** — lige i dvoboji | …napraviti ligu s kodom za svoju grupu, izazvati kolegu na isti set pitanja i podijeliti rezultat linkom | 2–3 |
| 5 | **PILOT I MJERENJE** | — FMTU 1. godina igra 2 tjedna; odluka po brojkama (§4) prije širenja na druge fakultete | 1 |

## 2 · Faze u detalje

### 1 · IGRA SAM (klijent)

1. ✅ **Karta** `scripts/build-karta.py` (OSM + AWS reljef, cache u `_materials/`) → `assets/igra/` (commitano);
   ruta je **podatak** `data/igra/ruta.json`. Dubrovnik ≈ 556 km, ruta do Prevlake. Bez drift-brane: izvor je mrežni.
2. ✅ **Mod `igra`** (paket `igra`; ulaz na naslovnici i predmetu): `#/igra[/<predmet>]`, izbor **iz kataloga**.
   Pitanja: `examPractice` i kviz, bez ponavljanja i **bez računanja** (`jeRacun`).
3. **Pravila (Leon 15.12.):** broj pitanja **nije ograničen** — igra traje dok igrač ne izgubi **3 života**
   (krivo ili isteklo, 20 s po pitanju). **Dubrovnik je cilj, ne kraj:** km se zbrajaju i dalje; pobjeđuje tko je stigao **najdalje**.
4. **Težina po dionicama:** Kvarner lakša · Rab–Zadar srednja · Zadar–Split teška · Split–Dubrovnik i dalje najteža.
   U fazi 1 težina je **procjena** (oznaka `tezina` na pitanju; bez nje: kviz = lako/srednje, `examPractice` = teško);
   faza 2 je zamjenjuje izmjerenim udjelom točnih.
5. **Generator slijeda:** nasumično unutar razine dionice, bez ponavljanja; nedavno viđeno tek kad se razina potroši.
   Čista funkcija sa sjemenom → u fazi 3 isti kôd daje **isti** dnevni slijed svima.
6. **AI dopuna unaprijed:** predmet s **< 30 pitanja** pokaže „još nije spremna" (`MIN_BAZEN`); prazna razina posudi
   iz susjedne. Kad krene dopuna (prijedlog: < 40 lakših, < 30 teških po razini), pitanja piše content-generator i
   prolaze `content-review`; AI nikad ne stvara pitanja usred igre (ADR-031).
7. **Bodovanje:** osnovica razine × brzina (≤ 5 s ×1,3 · ≤ 12 s ×1,15); krivo/isteklo = 0 km (čista funkcija, unit test).
8. **Karta:** kamera na putniku, let po putu, „Ponovi put"; reduced-motion bez leta.
9. **Rekord** po predmetu u `localStorage`.
10. **Brane:** ✅ unit `tests/unit/igra-jezgra.test.js` (22 tvrdnje: bodovanje, životi, dionice, položaj, generator) ·
   ✅ `tests/phone.spec.js` mjeri `igra` i `igra:pitanje` na 320/393/430 px i polegnuto (osnovica ostaje prazna) ·
   ✅ `check:contrast:live` mjeri `#/igra` i `#/igra/te2` (4 teme, 0 nalaza) ·
   ✅ `tests/igra.spec.js` — cijeli tok kroz sučelje: izbor → točan odgovor (putnik se pomakne) → 3 kriva → kraj (rekord) → „Ponovi put"; obrnuto provjereno na dva kvara.

### 2 · PRAVA TEŽINA

- Tablica `game_answers` (pitanje, točno/netočno, ms do odgovora, `user_id` ili NULL za neprijavljene — **gost ulazi
  ANONIMNO**, Leon 15.12.: bez ikakvog identiteta, ni sesije, ni IP-a u retku) i
  `game_question_stats` (agregat: pokušaji, točni). Upis samo RPC-om `game_record_answer`, s ograničenjem
  učestalosti; čitanje samo agregata (`game_question_stats` RPC), nikad tuđih redaka.
- Težina iz udjela točnih: ≥ 70 % lako · 40–70 % srednje · 20–40 % teško · < 20 % rijetko znano. Ispod
  **30 pokušaja** pitanje ostaje na procjeni iz faze 1 (inače prvi igrač određuje težinu svima).
- ✅ STAGING: `supabase/g2-igra-tezina.sql` · `npm run test:igra-tezina` (REST, gost i prijavljeni, 11 tvrdnji) ·
  `tests/igra-tezina.spec.js` (preglednik → staging). Klijent šalje **tekst** odgovora, baza presudi; izmjerena
  težina pregazi procjenu (`SokratIgra.razinaIzUdjela`), a bez baze igra radi kao u fazi 1.
- PROD (Leon OK 15.12.): ✅ ① 24 predmeta u bazu po id-u (`migrate-content.js <id>`; bez id-a piše PREKO svih 64)
  → 64/64, `check:final` 61 ✓ + 3 imenovana · ✅ ② SQL · ⏳ ③ klijent (PR grane, merge uz OK).

### 3 · PRIJAVA I RANG

**Gost i prijavljeni (Leon 15.12.):** natjecati se mogu **oboje**, ali se **gostu ništa ne sprema na serveru**.

| | gost (bez profila) | prijavljen |
|---|---|---|
| igra i dnevni izazov | ✅ isti set pitanja kao svi | ✅ |
| mjesto na ljestvici | **vidi gdje bi bio** („bio bi 12. od 140") + gumb *Prijavi se da ostane* — **ne ulazi** na ljestvicu | ulazi, pod `handle`-om |
| što ostaje | rekord **na uređaju** (`localStorage`, kao faza 1) · anonimni odgovori za težinu (faza 2) · GA4 uz pristanak (§5) | **cijeli napredak igre**, na svakom uređaju (dolje) |

- **Prijavljenom se sprema SVE:** svaka igra (`game_runs`: predmet, datum, km, pitanja, točnih, do kojeg mjesta), rekord
  po predmetu, niz uzastopnih dana, i ishod po pitanju (`game_answers` s `user_id`) → „pitanja koja si promašio"
  vode u kartice/kviz tog predmeta. Čitanje vlastitih redaka owner-RLS-om, upis samo RPC-om (ADR-024).
- **Gostov rekord se pri prijavi NE prenosi:** km je brojio klijent, bez provjere. Ljestvica broji od prve prijavljene igre.
- **Ljestvica (scoreboard):** po predmetu, nad **dnevnim izazovom**, kartice **Danas · Ovaj tjedan · Svih vremena**.
  Danas = prva igra dana; tjedan = zbroj dnevnih (pon–ned); svih vremena = zbroj svih. Top 50 + **tvoje mjesto**. Pogled nad završenim runovima,
  računa ga baza (RPC `game_leaderboard(subject, razdoblje)`), klijent samo crta.
- **Gostovo „bio bi N."**: `game_rank_preview(subject, km)`, read-only — broj se nigdje ne pamti.
- Ljestvica traži `handle` (`f2-temelj-mreze.sql` — danas samo na stagingu → PROD uz OK, **prije** klijenta).
- **Dnevni izazov po predmetu:** isti set pitanja za sve, novi u ponoć (HR vrijeme). Za ljestvicu broji samo
  **prva** igra dana; ostale su vježba.
- `game_runs`: RPC `game_start_run` otvara igru, **`game_next_question` izdaje pitanje po pitanje** (bez točnog
  odgovora), `game_answer` provjerava odgovor na serveru i bilježi serversko vrijeme, a **server sam broji živote i km**.
  Gostov `run_id` je bez `user_id` i briše se na kraju igre.
- ⚠️ **Rizik varanja:** gradivo je javno (`data/*.js`), pa se pitanje da potražiti tijekom 20 s. Ublažava se tako da
  dio **teških** pitanja (AI dopuna, §1 t.6) živi **samo u bazi** i služi samo izazovu, a ponuđeni odgovori se miješaju
  na serveru. Potpuno se ne može spriječiti; ljestvica to u sučelju ne skriva.
- Niz uzastopnih dana na profilu.
- **Naslovnica (Leon 15.12.):** kartica igre (`#landingIgra`) postaje živa, bez nove sekcije — *Dnevni izazov* ·
  broj igrača danas · **top 3 dana** (`handle` + km; tvoj studij, gostu najigraniji) · *Igraj današnji izazov*.
  **Ime po pravilu ljestvice** (Leon 22.12., „imena odmah“): nadimak, bez njega „Igrač“; `visibility` vlada profilom, ne imenom.
  Bez podataka ostaje kartica iz faze 1. **Gosti i pejsmejker na ljestvici: kasnije** (Leon 22.12.).

### 4 · DRUŠTVO

- **Lige:** grupa s kodom (studijska grupa, godina); vlasnik lige je osnivač; izlazak bilo kad.
  ⚠️ **Od 24.12. skrivene u sučelju** (Leon: *„privremeno maknuo dok nismo skroz završili cijeli frontend"*; povod: izgled
  na mobitelu). Dvoboji ostaju.
  Baza i kod stoje. Vraćanje: `LIGE_UKLJUCENE = true` u `js/igra.js` + `npm run bump`.
  **Prije isporuke skrivanja** ponovno provjeri da su na produkciji prazne `game_leagues`, `game_league_members`,
  `game_league_attempts` i `game_league_bans`: skrivena liga nema izlaz, pa bi član ostao zaključan. Nisu li prazne, prvo mu treba izlaz.
- **Dvoboj:** izazovi kolegu na **isti** set; rezultat kad oba završe. Bez chata i slobodnog teksta (moderacija
  ADR-047 nije riješena → nema tuđeg teksta na ekranu osim `handle`-a s popisom rezerviranih imena).
- **Dijeljenje:** slika iz preglednika (Web Share), bez og:image — Supabase ne poslužuje HTML (22.12.).
- Profil igrača je javan **samo** uz `visibility = public` (f2-temelj-mreze t.②).
- ✅ 4/6 GA4 (i dijeljenje): `js/consent.js`.

### 5 · PILOT I MJERENJE

Mjere (GA4, consent-gated, samo kroz `js/consent.js`): odigranih igara po studentu tjedno · udio koji se vrati
sutradan · prelazak iz igre u kartice/kviz predmeta · udio prijavljenih među igračima.

**Analitiku treba prilagoditi igri (Leon 15.12.)** — cigla u fazi 3, prije pilota. Događaji (gost i prijavljeni
jednako, samo uz pristanak; bez teksta pitanja i bez `handle`-a):
`igra_start` (predmet, dnevni izazov da/ne) · `igra_kraj` (km, pitanja, točnih, do kojeg mjesta, prijavljen da/ne) ·
`igra_ponovi_put` · `igra_u_gradivo` (iz igre u kartice/kviz) · `igra_prijava_s_kraja` (gost klikne *Prijavi se da
ostane* — glavni lijevak gost → račun).

## 3 · Otvoreno — Leonova odluka (faza 0)

Zatvoreno 15.12. (Leon): ime **„Od Lovrana do Dubrovnika"** · **cilj je Dubrovnik** ·
**pitanja bez ograničenja, 3 života, 20 s po pitanju** · **Dubrovnik je cilj, km se broje i dalje** ·
**težina raste po dionicama rute** · **svaka igra ima druga pitanja** (§2 t.3–6).

· **generator = nasumičan izbor iz postojećih pitanja + AI dopuna unaprijed** (content-generator, pa `content-review`,
pa u gradivo; AI nikad uživo u igri).

Zatvoreno 22.12. (Leon): top 3 naslovnice s imenima odmah · gosti/pejsmejker na ljestvici kasnije · **veza s kraja igre u kartice/kviz DA** (cigla 4/0) · 3/7 (PROD SQL + merge) **ne još**.

Još otvoreno (ne blokira fazu 1):
1. Druge rute za druge fakultete (npr. Zagreb, Pula) — sada ili poslije?
2. **Igra i po lekciji**, ili samo po predmetu?
3. ~~Neprijavljeni u statistici~~ → zatvoreno 15.12. (§2 faza 3).
4. **Odnos s HotelixSimom:** koliko sesija tjedno ide na igru.

## 4 · Odluka po mjerenju (kraj faze 5)

Nastavak na druge fakultete i u feed tek ako, u 2 tjedna pilota (pragovi su prijedlog, Leon ih potvrđuje u fazi 0): ≥ 30 % igrača se vrati drugi dan **i** ≥ 20 %
prijeđe iz igre u kartice ili kviz. Inače igra ostaje dodatak, a VIDEO se vraća kao aktivan plan.
