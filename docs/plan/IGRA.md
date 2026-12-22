# IGRA „Od Lovrana do Dubrovnika" — putovanje kroz ispitna pitanja, pa natjecanje s kolegama

**Status:** 🟩 AKTIVAN · **Otvoren:** 2026-12-14 (Leon: *„trebat ćemo napravit da se mogu natjecat jedni protiv drugih
kao socijalna mreža i prijava"*) · **Zašto:** [ADR-048](../records/DECISIONS.md#adr-048) · **Pauzira:**
[VIDEO.md](./VIDEO.md) · **Nacrt ekrana:** Claude artefakt „Sokrat igra po predmetu — nacrt"

> **U jednoj rečenici.** Student izabere predmet, odgovara na ispitna pitanja na vrijeme, a svaki točan odgovor ga
> nosi niz obalu od Lovrana do Dubrovnika: **što je pitanje rjeđe znano, to dalje**. Igra je prvi **društveni** sloj
> Sokrata (ADR-047): rezultat se uspoređuje s kolegama, u ligama i dvobojima.

## 0 · Pravila vožnje

- Jedna cigla = jedan commit, gate na svakoj; **zastanak na kraju faze**; push na `main` i deploy = Leonov OK.
- **Igra je mod, ne novi `<script>`:** paket `igra` u `js/loader.js`. Posjetiteljev put se ne mijenja
  (`check:budget`): karta i kod stižu tek na ruti igre.
- **Pitanja se ne kopiraju.** Igra čita gradivo kroz `window.SokratContent` (`examPractice` + kviz); identitet
  pitanja = `predmet · lekcija · id stavke` (CONTENT_SCHEMA §U2a).
- **Klijentu se ne vjeruje.** Izazov vodi **baza**: izdaje pitanje po pitanje, presuđuje, mjeri vrijeme, broji
  živote i km; klijent samo crta. Upis samo `SECURITY DEFINER` RPC-om s owner-checkom (ADR-024); `anon` piše samo
  anonimni odgovor za težinu (`game_record_answer`, ADR-048 dopuna 15.12.).
- **Mehanika je nadahnuta igrom Dokle? (dokle.eu); ime, ruta, prijevozna sredstva, šale i izgled su naši.**
- **Karta:** obala i ceste © OpenStreetMap (ODbL, potpis na karti), reljef AWS Terrain Tiles; generira ih
  `scripts/build-karta.py`, rezultat se commita. Nikad tuđe pločice karte uživo.

## 1 · Faze

| # | faza | gotovo kad korisnik može… | stanje |
|---|---|---|---|
| 0 | **ODLUKE** | — ime, cilj, pravila, generator | ✅ 15.12. |
| 1 | **IGRA SAM** | …izabrati predmet, igrati do 3 izgubljena života uz sve teža pitanja prema jugu, gledati put kartom i vidjeti rekord u km | ✅ PROD |
| 2 | **PRAVA TEŽINA** | …dobiti km prema tome koliko je studenata stvarno točno odgovorilo | ✅ PROD |
| 3 | **PRIJAVA I RANG** | …odigrati dnevni izazov i vidjeti mjesto (gost „bio bi N.", prijavljeni na ljestvici dan · tjedan · sve, napredak na svakom uređaju) | ✅ PROD |
| 4 | **DRUŠTVO** | …napraviti ligu s kodom, izazvati kolegu na isti set i podijeliti rezultat slikom | ✅ PROD 23.12. (PR #74) |
| 5 | **PILOT I MJERENJE** | — FMTU 1. godina igra 2 tjedna; odluka po brojkama (§4) prije širenja | 🟦 priprema |

## 2 · Što vrijedi iz faza 1–4 (detalji: CHANGELOG 2026-12, PROGRESS)

- **Pravila (Leon 15.12.):** pitanja bez ograničenja, **3 života**, 20 s po pitanju; **Dubrovnik je cilj, ne kraj** —
  km se broje i dalje. Težina po dionicama: Kvarner lakša · Rab–Zadar srednja · Zadar–Split teška · Split–Dubrovnik
  najteža. Bodovanje: osnovica razine × brzina (≤ 5 s ×1,3 · ≤ 12 s ×1,15), krivo/isteklo 0 km. Bez računanja (`jeRacun`);
  predmet s < 30 pitanja „još nije spreman". AI nikad ne stvara pitanja usred igre (ADR-031).
- **Težina iz udjela točnih:** ≥ 70 % lako · 40–70 % srednje · 20–40 % teško · < 20 % rijetko; ispod 30 pokušaja
  ostaje procjena. Gostov odgovor ulazi **anonimno** (bez sesije i IP-a).
- **Gost i prijavljeni:** oba igraju isti izazov; **gostu se ništa ne sprema na serveru** (run nestane s kraja igre,
  rekord ostaje na uređaju). Prijavljenom se sprema sve; gostov rekord se pri prijavi ne prenosi.
- **Dnevni izazov:** isti set za sve, novi u ponoć (HR); za ljestvicu broji **prva** igra dana. Odgovor poslije
  ponoći zatvori izazov (5/1). ⚠️ Gradivo je javno, pa se pitanje da potražiti u 20 s — ljestvica to ne skriva.
- **Društvo:** lige s kodom (vlasnik = osnivač, izlazak bilo kad) · dvoboj na isti set · dijeljenje slikom (Web Share).
  **Bez chata i slobodnog teksta** (moderacija ADR-047 nije riješena) — tuđi tekst je samo `handle`.
- **Naslovnica:** živa kartica igre s top 3 dana; ime po pravilu ljestvice (nadimak, bez njega „Igrač").
- **Početni igrači** (ADR-051, privremeno): 20 računa u `game_seed_users`, isključeni iz svakog mjerenja.

## 3 · Faza 5 — PILOT I MJERENJE

**Odluke (Leon 23.12.):** pilot **poslije praznika** (2 tjedna, točan početak Leon dogovara sa studentima) ·
pragovi iz §4 **potvrđeni** · mjeri se **baza + GA4** · poziv šalje Leon, tekst pišemo mi.

| cigla | što | stanje |
|---|---|---|
| 5/1 | izazov preko ponoći završi igru umjesto ekrana greške (`g5-igra-ponoc.sql`, `test:igra-ponoc`, `igra-ponoc.spec`) | ✅ STAGING |
| 5/2 | izvještaj iz baze: `npm run igra:pilot -- --od= --do=` (`g5b-igra-pilot.sql`, `test:igra-pilot`) | ✅ STAGING |
| 5/3 | GA4 postavke prije početka (dolje) — radi Leon u GA4 sučelju | ⏳ |
| 5/4 | poziv studentima: tekst napisan 23.12. (u razgovoru), šalje Leon kad odredi početak | ✍️ |
| PROD | g5 + g5b na produkciju, klijent 5/1 na `main` — uz OK | ⏳ |

**Što mjeri baza** (samo prijavljeni, bez početnih igrača i administratora): igrača · igara po igraču tjedno ·
**povratak sutra** novih igrača (prvi prag) · po danu · po predmetu · lige i dvoboji. Izlaz kaže koliko je pročitano i isključeno.

**Što mjeri GA4** (samo uz pristanak, pa je podskup): gosti · **prelazak u kartice/kviz** (drugi prag) · udio prijavljenih.
Događaji su u `js/consent.js` (`igra_start` · `igra_kraj` · `igra_u_gradivo` · `igra_prijava_s_kraja` · lige · dvoboji · dijeljenje).

**GA4 prije prvog dana pilota** (registracija **ne vrijedi unatrag**):
1. *Admin → Custom definitions*: dimenzije (event) `predmet`, `izazov`, `prijavljen`, `mjesto`, `odakle`, `mod`,
   `uloga`, `ishod`, `nacin`, `razlog`; metrike (event) `km`, `pitanja`, `tocnih`.
2. *Admin → Data retention*: **14 mjeseci** (zadano je 2, a Explorations čitaju samo to).
3. *Admin → Data streams → Define internal traffic*: Leonov IP, pa filtar *Internal traffic* = aktivan.

**Čitanje:** povratak = *Explore → Cohort*, ulaz i povratak `igra_kraj`, dnevno (stupac Day 1) · prelazak =
korisnici s `igra_u_gradivo` ÷ korisnici s `igra_kraj` (*Reports → Events*) · prijavljeni = `igra_kraj` po `prijavljen`.

## 4 · Odluka po mjerenju (kraj faze 5)

Nastavak na druge fakultete i u feed tek ako, u 2 tjedna pilota (pragovi **potvrđeni 23.12.**): **≥ 30 %** igrača
se vrati drugi dan **i** **≥ 20 %** prijeđe iz igre u kartice ili kviz. Inače igra ostaje dodatak, a VIDEO se vraća
kao aktivan plan.

**Još otvoreno** (ne blokira pilot): druge rute za druge fakultete (Zagreb, Pula) · igra i po lekciji ili samo po
predmetu · odnos s HotelixSimom (koliko sesija tjedno ide na igru) · gosti i pejsmejker na ljestvici (kasnije).
