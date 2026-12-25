# VIDEO — kratki edukativni videi iz gradiva, u feedu

**Status:** ⏸️ PAUZIRAN (2026-12-14, [ADR-048](../records/DECISIONS.md#adr-048); aktivan je [MREZA.md](./MREZA.md) od 23.12., ADR-052) · **Otvoren:** 2026-12-06 (Leon: *„usporedo s HotelixSimom, zamrzni završnicu, pilot
računovodstvo"*) · **Zašto:** [ADR-045](../records/DECISIONS.md#adr-045) · **Pauzira:** [ZAVRSNICA.md](./ZAVRSNICA.md)
· **Mockup:** Claude artefakt „Sokrat Study — novi izgled (mockup)" (feed, player, scene, naslovnice)

> **U jednoj rečenici.** Ljudi danas troše gradivo, ne stvaraju ga (mjerenje 06.12. u ADR-045) — zato Sokrat
> dobiva feed kratkih videa (30–60 s, jedan pojam) koji nastaju iz postojećeg Learn teksta. Video je **podatak**
> (scenarij), crta ga naš player.

> **25.12.: videi su SAKRIVENI u aplikaciji** (Leon: još nismo gotovi s njima). Prekidač je `window.SOKRAT_VIDEO` u `js/config.js`.

> **Stanje 08.12.:** 168 EN videa (Accounting · Statistics · Math · Micro) s glasom (Kokoro, bucket `video-audio`) i
> glazbom **na produkciji** (PR #16). **Hrvatski videi čekaju vlastiti glas** (Leon snima, `Desktop/SokratGlas`) — do
> tada NE idu na produkciju (Leon 08.12.). Scenarij probnog HR videa Bilance je u gitu (commit `a31b3db7`).

## 0 · Pravila vožnje

- Jedna cigla = jedan commit, gate na svakoj; zastanak na kraju faze; **push na `main` i deploy = Leonov OK**.
- **Funkcija prije vizuala.** Novi izgled ulazi samo na ekrane koje feed dira; ostalo čeka.
- **Pilot prije širenja:** nijedan scenarij izvan Računovodstva prije faze 4 (odluka po mjerenju).

## 1 · Faze

| # | faza | gotovo kad korisnik može… |
|---|---|---|
| 0 | **SLIJEPA ULICA** — prazan materijal | …napraviti materijal i odmah završiti u editoru, a ne na praznom ekranu za učenje |
| 1 | **TEMELJ VIDEA** — shema scenarija + player | …pogledati jedan video lekcije koji je podatak, s titlovima, i na telefonu <br>➕ **Knjižnica likova i predmeta** (Leon 07.12., po uzoru na njegov Best Stay video): predložak `prizor` — 8 likova × 7 poza, 17 predmeta (+`knjiga`, PR #30), 5 pozadina (`js/video-likovi.js`); scenarij samo imenuje |
| 2 | **PILOT SADRŽAJA** — Računovodstvo (MUH) | …kroz cijeli predmet učiti i iz kratkih videa <br>➕ **EN pilot (Leon 07.12.): Accounting Theory** — 55 kratkih videa, 14 kategorija, glas Kokoro `af_heart` (lokalno; mp3 još nije u Storageu). HR pilot čeka vlastiti glas (`Desktop/SokratGlas`)<br>➕ **Statistics** 38 · **Mathematics** 37 · **Microeconomics** 38 (EN) — ukupno **168 videa** u 4 predmeta |
| 3 | **FEED** — ruta „Videi" | …otvoriti Sokrat i skrolati kratke videe svojih predmeta, pa iz videa skočiti u kartice |
| 4 | **ODLUKA PO MJERENJU** (2–4 tjedna) | — gledaju li do kraja (≥ 60 % dovršenih) i prelaze li u kartice? da → 5; ne → video ostaje dodatak |
| 5 | **SVI PREDMETI** | …imati videe za svaki predmet u katalogu |
| 6 | **ZVUK** — naracija, glas, glazba | …slušati video; glas i glazba su imena iz Sokratovih tablica, sinteza jednom pri objavi <br>⚡ **Proba (06.12., Leon):** gumb 🔊 pušta **Azure Neural** mp3 (`scripts/video-glas.js` → `assets/video-audio/`, ime = SHA-1 teksta); bez mp3-a rezerva je glas preglednika (na HR loš, Leon) — privremeno, ne zamjenjuje ovu fazu |
| 7 | **IZGLED** — Airbnb + staklo, naslovnice | …vidjeti novi izgled na svim ekranima |
| 8 | **MCP `dodaj_video`** | …iz vlastitog PDF-a dobiti i video |

Odgođeno do mjerenja (ADR-045 t.6): paywall, skripte za vozačku/brodicu/ZNR. **Društveni sloj je od [ADR-047](../records/DECISIONS.md#adr-047) CILJ** (društvena mreža za učenje) — gradi se poslije feeda; kada, odlučuje Leon.

## 2 · Faze u detalje

### 0 · SLIJEPA ULICA

Uzrok (06.12., pregled koda): `commitEdit` u `js/my-materials.js` nakon `createNode` za `study` ne navigira
nikamo; klik na redak (`learnNode`) uvijek otvara prikaz za učenje, i kad je payload `{}`; editor je samo u „⋯".

| cigla | posao | crveno na starom kodu |
|---|---|---|
| **S/1** ✅ (06.12., staging) | novi materijal (`study`) → odmah `editor.html?node=<id>` | authed: poslije Entera URL je editor |
| **S/2** ✅ (06.12., staging) | klik na **prazan** materijal → editor, ne prikaz za učenje | authed: prazan red → editor |
| **S/3** ✅ (06.12.) | `js/learn.js` zakucani engleski tekst kroz i18n (`learn.noCategories`, `learn.noContent`) | `check:i18n` osnovica pada |

### 1 · TEMELJ VIDEA

| cigla | posao | gotovo kad |
|---|---|---|
| **V/1** ✅ (06.12.) | shema scenarija (JSON Schema, ajv kao `validate:schema`): 7 predložaka — naslov · pojam · nabrajanje · usporedba · formula · pitanje · sažetak; granice duljine; nijedan HTML | validator odbija nepoznat predložak i HTML |
| **V/2** ✅ (06.12.) | player: nov paket `video` u `SokratLoad`, vanilla JS + CSS, svaki tekst kroz `SokratBlocks.esc`, KaTeX za formulu | unit + `phone.spec` na 320–430 px |
| **V/3** ✅ (06.12., iz datoteka; baza čeka sync) | prikaz u lekciji (kartica „Video" uz Učenje/Kartice/Kviz/Dopune), pauza na pitanju | ručni pregled + authed spec |

⚠️ **Baza se čita PRVA** (`content-loader.js`): `shorts` je u bazi tek poslije `migrate-content.js` za `accounting-hr` i
`accounting-mor` — na stagingu za testove, na produkciji kao dio deploya (Leonov OK; `diff:db` prije).

### 2 · PILOT · 3 · FEED · 4–8

Detalji se pišu kad faza 1 bude gotova (ADR-027: plan ne nagađa unaprijed). Polazište za 2: pilot je **`accounting-hr`**
(`accounting-mor` čita iste `data/accounting-hr/*.js`, pa videi vrijede za oba programa); inventura 06.12. = 18 kategorija
(M1: 8, M2: 10), **~45 kratkih** (2–4 po kategoriji); početi s M1 Pojam · Bilanca · Imovina/obveze/kapital · Konta.
Video se generira iz `data/json/accounting-hr/*.json`; Learn je HTML s tablicama (2–11 po kategoriji) i KaTeX-om, bez slika.
Za 3 polazište je mockup feeda; za 6 ADR-045 t.5.
