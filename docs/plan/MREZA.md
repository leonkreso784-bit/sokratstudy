# MREŽA — zajednice predmeta u kojima se objavljuje gradivo, a gradi ga korisnikov AI

**Status:** 🟩 AKTIVAN · **Otvoren:** 2026-12-23 (Leon: *„idemo prema socijalnoj mreži kao reddit, treba nam plan
cijeli za sve"*; *„glavno je da se objavljuju materijali za učenje koji se rade preko editora ili MCP-a… da se sam
korisnik može spojit na MCP, to je najbitnije"*) · **Zašto:** [ADR-052](../records/DECISIONS.md#adr-052) ·
**Pauzira:** [IGRA.md](./IGRA.md) (faza 5 čeka pilot poslije praznika)

> **U jednoj rečenici.** Korisnik spoji svoj AI, AI mu od skripte napravi materijal na polici, on ga **objavi u
> zajednicu svog predmeta**; kolege iz njega uče, označe ga korisnim, spreme na svoju policu, pitaju i odgovaraju.
> Reddit daje zajednicu po temi, X osobni tok, a naše je to da je **objava gradivo iz kojeg se odmah uči**.

## 0 · Pravila vožnje

- Jedna cigla = jedan commit, gate na svakoj; **zastanak na kraju faze**; `main` i produkcija = Leonov OK.
- **SQL, RPC i Edge piše orkestrator**, sve prvo na STAGING. Ostalo kroz agente (`docs/workflow/AGENTI.md`).
- **Mreža je paket `mreza`** u `js/loader.js`, ne novi `<script>`. Tekstovi mreže idu u **lijeni rječnik**: prvi
  kadar ima 26,6 KiB zalihe do granice `check:budget`, a `js/i18n.js` je u njemu.
- **Nijedan izravan upis ni čitanje tablica.** Sve tablice mreže: RLS bez politika, bez grantova; upis i čitanje samo
  `SECURITY DEFINER` RPC-om (obrazac igre, `supabase/g4-igra-lige.sql`). RPC za čitanje vraća samo dopušteno i
  **nikad tuđi `user_id`** — autor je `handle`.
- **AI-token u mreži ne smije ništa** (ADR-038): AI gradi materijal na polici, **objavljuje čovjek** u aplikaciji.
  Svaki novi RPC ulazi u inventar `mcp:brava`.
- **Tuđi tekst se crta `textContent`-om** (obrazac igre) ili kroz `SokratBlocks.esc`; mreža dobiva vlastiti XSS spec.
- **Bez lažnih objava i profila** (ADR-045). Početni igrači igre (ADR-051) u mreži ne objavljuju i ne mjere se.

## 1 · Odluke (Leon, 23.12.)

| pitanje | odluka |
|---|---|
| što je glavna objava | **materijal za učenje** s police (iz editora ili MCP-a); pitanja i savjeti dolaze uz njega |
| tko objavljuje | svaki prijavljeni s nadimkom; novi račun ima brane učestalosti u bazi |
| tko čita | **gost čita, prijavljeni piše**; autor se vidi samo kao nadimak |
| ulaz | **treće odredište u traci** + kartica „Zajednica" na predmetu (pravilo „točno dva" postaje „točno tri") |
| moderacija i dob | administratori (red prijava); mreža je za **16+**, srednje škole zasebnom odlukom |
| odnos s igrom | mreža **ne ovisi o pilotu igre**; pilot odlučuje samo o širenju igre. VIDEO ostaje pauziran |
| ne radimo | direktne poruke · anonimne objave · glas dolje · tuđi PDF-ovi i skenovi · korisnik ne osniva javne zajednice |

## 2 · Faze

| # | faza | gotovo kad korisnik može… | stanje |
|---|---|---|---|
| M0 | **ODLUKE** | — odluke iz §1, ADR-052, ovaj plan | ✅ 23.12. |
| M1 | **SPOJI AI** | …od gumba „Spoji AI" sam doći do prvog materijala na polici, bez naše pomoći; mi vidimo gdje ljudi odustaju | ⏳ |
| M2 | **OBJAVA I MODERACIJA** | …objaviti materijal u zajednicu predmeta; drugi (i gost) ga otvori i uči u sva četiri načina; svatko prijavljen ga **prijavi**; administrator ga ukloni s obrazloženjem; autor ga povuče | 🟦 gotovo lokalno + STAGING; produkcija čeka Leonov OK |
| M3 | **KORISNOST I POLICA** | …označiti materijal korisnim, spremiti kopiju na svoju policu, vidjeti zajednicu po Najbolje / Najnovije i otvoriti javni profil autora | ⏳ |
| M4 | **PITANJA I ODGOVORI** | …postaviti pitanje ili savjet u zajednici, komentirati materijal i objavu (2 razine), kao autor pitanja prihvatiti odgovor | ⏳ |
| M5 | **PRAĆENJE I TOK** | …pratiti predmete i ljude, vidjeti tok „Za tebe" i „Najnovije", blokirati nekoga | ⏳ |
| M6 | **VEZA S GRADIVOM I IGROM** | …iz lekcije pitati o tom pojmu, iz objave otići u kviz, objaviti rezultat igre, dobiti grupu uz ligu | ⏳ |
| M7 | **OBAVIJESTI** | …vidjeti u aplikaciji da mu je netko odgovorio, prihvatio odgovor ili spremio materijal | ⏳ |
| M8 | **PILOT I MJERENJE** | — jedna godina jednog fakulteta, 3 tjedna; odluka po brojkama (§6) prije širenja | ⏳ |

## 3 · M1 — SPOJI AI (prvo, jer bez materijala nema što objaviti)

**Izmjereno 06.12. (ADR-045):** MCP na produkciji koristi samo administrator; svih 7 materijala ostalih korisnika je
prazno. Put danas ima desetak ručnih radnji u tuđim postavkama, a naslovnica uz gumb još piše „uskoro".

| cigla | što |
|---|---|
| 1/1 | **Javne upute i istina na naslovnici:** prenijeti `ai.html`, privatnost §8 i FAQ s grane `feat/imenik`; maknuti „Coming soon" i obećanje koje konektor ne ispunjava (`index.html`) |
| 1/2 | **Mjerenje lijevka** (GA4 kroz `SokratMetrika` + brojke iz baze): otvorio upute → kopirao adresu → odobrio pristup → prvi nacrt → prvi materijal na polici. Bez toga ne znamo koji korak odbija ljude |
| 1/3 | **Prijava prije uputa:** odjavljen korisnik se prijavi PRIJE nego ode u svoj AI; istek zahtjeva dobiva rečenicu „vrati se u AI i spoji ponovno", ne golo „Nije uspjelo" |
| 1/4 | **Jedan klik umjesto ručnog upisa:** Claude ima službenu poveznicu koja otvara „Add custom connector" s upisanim imenom i adresom (`claude.ai/customize/connectors?modal=add-custom-connector&connectorName=…&connectorUrl=…`) → gumb „Dodaj u Claude". Upute sa slikama po AI-ju; put kroz postavke provjeren na živom sučelju |
| 1/5 | **Izmjeriti na živom računu** (web-provjera 23.12., izvori u PROGRESS-u): besplatni Claude smije **jedan** vlastiti konektor — cijeli cjevovod na produkciji · ChatGPT: dokumentacija vlastiti MCP navodi samo za Business/Enterprise/Edu i samo web → **ne obećavati** dok se ne isproba (Leon/Simon) · dodavanje s mobitela nije dokumentirano · Mistral i Grok kao besplatni put tek poslije probe (traže svoj host na popisu u `js/odobrenje.js`) |
| 1/6 | **Imenik konektora:** materijali su na grani `feat/imenik` (`CLAUDE_IMENIK.md`); prijavu predaje Leon. Imenik skida ručno dodavanje adrese — najveći pojedinačni korak |
| 1/7 | **Prvi materijal bez praznog ekrana:** poslije spajanja aplikacija kaže što reći AI-ju (gotova rečenica za kopiranje) i pokaže materijal čim stigne na policu |

Izvan naše kontrole: plan korisnikova AI-ja. **Vlastiti AI** (`BACKLOG.md`, 01.10.) ostaje zasebna odluka; 1/2 daje
brojku koja je treba.

## 4 · M2 — OBJAVA I MODERACIJA (jezgra)

**Stanje (24.12.):** cigle 2/1–2/8 i nalazi recenzije gotovi lokalno i na STAGINGU; na produkciji ništa. Redoslijed
postavljanja: `docs/architecture/BACKEND.md` §MREŽA.

**Model (odluke orkestratora, mijenjaju se samo uz razlog):**

- **Objava je SNIMKA, ne živi materijal.** `objavi_materijal` kopira `node_content.payload` u red objave; autor
  dalje uređuje svoj materijal privatno, a novu verziju objavi izričito. Moderacija tako gleda točno ono što je javno.
- **Zajednica = predmet iz kataloga** (`subject_id` iz `data/catalog.js`), bira se pri objavi. Polica ostaje
  slobodna (ADR-024/025): veza s katalogom živi na objavi, ne na materijalu. Materijal bez predmeta u katalogu → §7.
- **Slike se KOPIRAJU** u javni bucket `post-images` pod ključem objave (Edge `objava-slike`, jedina sa
  `service_role`-om); povlačenje, uklanjanje, nova verzija i brisanje računa šalju ključ u smeće koje funkcija briše.
  ⚠️ Pokušaj bez kopije (čitanje privatne slike dok je objava živa) je **oboren mjerenjem 23.12.**: potpisani URL
  si svatko izda na 10 godina i on preživi povlačenje i uklanjanje.
- **Poveznice:** shema danas pušta vanjski `href`. U javnoj snimci se vanjska poveznica crta kao tekst, ne kao
  poveznica, dok M2 ne dobije popis dopuštenih domena.
- **Video:** video blok se u objavi ne crta (ni vlastitoj): umjesto njega stoji redak teksta; na polici i u katalogu radi.
- **Brane u bazi:** 5 objava dnevno, novi račun 1 dnevno prvih 7 dana; 20 prijava dnevno; prijava vlastite objave odbijena.
- **Stanja objave:** `ziva` · `povucena` (autor; sadržaj se briše) · `uklonjena` (administrator, s razlogom koji autor vidi; sadržaj ostaje kao dokaz, a isti materijal se ne objavljuje ponovno). Svaka
  moderacijska radnja ide u `mod_actions` (donosi je `g5c-moderacija-nadimka.sql`).
- **Brisanje računa:** objave nestaju s autorom (FK `cascade`); kopije na tuđim policama ostaju (M3).

| cigla | što |
|---|---|
| 2/1 | SQL: `community_posts` (snimka, predmet, stanje), `community_reports`, RPC `objavi_materijal` · `povuci_objavu` · `zajednica_popis` · `objava_citaj` (anon smije) · `prijavi_objavu` + `test:mreza-objava` s obrnutom provjerom |
| 2/2 | Slike objave: bucket `post-images`, Edge `objava-slike` (pripremi · počisti), jednokratan ključ po korisniku, najviše 40 slika, `delete-account` |
| 2/3 | Paket `mreza`: ruta `#/zajednica/<predmet>` (popis) i `#/zajednica/<predmet>/<objava>`; učenje tuđe snimke kroz postojeće modove (danas `loadNodeContent` pretpostavlja vlasnika) |
| 2/4 | „Objavi u zajednicu" na polici i u Studiju: izbor predmeta, pregled što postaje javno, potvrda autorstva |
| 2/5 | Prijava (razlog iz popisa) + red prijava za administratora (`editor.html?view=admin`), uklanjanje s obrazloženjem, `admin_*` RPC-ovi |
| 2/6 | Traka: treće odredište; kartica „Zajednica" na predmetu; `materials-entry.spec`, `layout-guard`, phone-gate |
| 2/7 | Pravno: `terms.html` §4–§6 (objave, pravila zajednice, prijava u aplikaciji), `privacy.html` (objave, prijave, javni nadimak), HR i EN. ⚠️ DSA i dob provjeriti s pravnikom — ovo nije pravni savjet |
| 2/8 | Napredak nad tuđom snimkom (ključ `objava:<id>`), GA4 događaji, statična stranica predmeta (`build:seo`) dobiva poveznicu na zajednicu |

## 5 · M3–M8 u kratko (cigle se režu kad faza dođe na red)

- **M3:** `votes` (jedan glas „korisno" po korisniku), rang = korisnost × svježina **u bazi**; „Spremi na policu" =
  kopija snimke sa slikama u vlastiti prefiks (kvota vrijedi); javni profil `#/u/<handle>` (traži RPC za
  `visibility`, koji danas ne postoji); pretraga unutar zajednice.
- **M4:** `posts` vrste `pitanje` · `savjet` · `rok`, `comments` s najviše 2 razine, prihvaćen odgovor, prikaz „Bez
  odgovora". Tekst bez HTML-a, duljina u bazi; prijava vrijedi i ovdje.
- **M5:** `follows` (predmet, osoba), `blocks`, tok računa RPC; privatni profil se ne prati bez odobrenja.
- **M6:** „pitaj o ovome" iz lekcije i s kraja igre; rezultat igre kao objava (kartica 4/5); liga dobiva grupu (zatvorena
  zajednica s kodom, mehanika liga); MCP alat „predloži objavu" samo ako M1 pokaže potrebu — AI i dalje ne objavljuje.
- **M7:** obavijesti u aplikaciji (tablica + brojač u traci); mail-sažetak tek ako mjerenje pokaže potrebu.
- **M8:** jedna godina jednog fakulteta; početni sadržaj objavljuju autori gradiva **pod svojim imenom**.

## 6 · Mjerenje (prijedlog, Leon potvrđuje prije M8)

Lijevak M1: udio prijavljenih koji spoje AI i udio spojenih koji dobiju materijal · objavljenih materijala po
aktivnom korisniku · udio posjeta zajednici koji završe učenjem iz objave ≥ 20 % · povrat sljedeći tjedan ≥ 30 % ·
prijava po 100 objava (opterećenje moderacije). Mjeri baza (bez početnih igrača i administratora) + GA4 uz pristanak.

## 7 · Otvoreno (ne blokira M1 ni početak M2)

- **Materijal izvan kataloga** (drugi fakultet, škola): zajednica fakulteta/smjera, „slobodne teme", ili prijedlog
  novog predmeta administratoru?
- **Licenca objave:** `terms.html` §5 kaže „drugi samo uče"; „Spremi na policu" (M3) je kopija — treba izričitu rečenicu.
- Studenti-moderatori po predmetu · značka potvrđenog fakultetskog maila · video kao vrsta objave (kad se VIDEO vrati).
