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
- **SQL, RPC i Edge piše orkestrator**, sve prvo na STAGING. Ostalo kroz agente. Više sesija odjednom: [USPOREDNO.md](../workflow/USPOREDNO.md).
- **Mreža je paket `mreza`** u `js/loader.js`, ne novi `<script>`. Tekstovi su u `js/i18n.js` (`check:i18n` traži
  rječnik u jezgri), a on je u prvom kadru: svaki ključ troši zalihu do granice `check:budget`.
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
| M1 | **SPOJI AI** | …od gumba „Spoji AI" sam doći do prvog materijala na polici, bez naše pomoći; mi vidimo gdje ljudi odustaju | 🟦 1/1–1/4 i 1/7 na grani; 1/5 i 1/6 otvoreno |
| M2 | **OBJAVA I MODERACIJA** | …objaviti materijal u zajednicu predmeta; drugi (i gost) ga otvori i uči u sva četiri načina; svatko prijavljen ga **prijavi**; administrator ga ukloni s obrazloženjem; autor ga povuče | 🟦 gotovo lokalno + STAGING; produkcija čeka Leonov OK |
| M3 | **KORISNOST I POLICA** | …označiti materijal korisnim, spremiti kopiju na svoju policu, vidjeti zajednicu po Najbolje / Najnovije i otvoriti javni profil autora | 🟦 spojeno s M4 lokalno + STAGING; otvoreno u §5 |
| M4 | **PITANJA I ODGOVORI** | …postaviti pitanje ili savjet u zajednici, komentirati materijal i objavu (2 razine), kao autor pitanja prihvatiti odgovor | 🟦 spojeno s M3 lokalno + STAGING; otvoreno u §5 |
| M5 | **PRAĆENJE I TOK** | …pratiti predmete i ljude, vidjeti tok „Za tebe" i „Najnovije", blokirati nekoga | 🟦 na grani, baza na STAGINGU |
| M6 | **VEZA S GRADIVOM I IGROM** | …iz lekcije pitati o tom pojmu, iz objave otići u kviz, objaviti rezultat igre, dobiti grupu uz ligu | 🟦 „Pitaj o ovome" i rezultat igre na grani; grupa uz ligu poslije pilota (Leon, 27.12.) |
| M7 | **OBAVIJESTI** | …vidjeti u aplikaciji da mu je netko odgovorio, prihvatio odgovor ili spremio materijal | 🟦 na grani, baza na STAGINGU |
| M8 | **PILOT I MJERENJE** | — jedna godina jednog fakulteta, 3 tjedna; odluka po brojkama (§6) prije širenja | ⏳ [PILOT.md](../workflow/PILOT.md) |

## 3 · M1 — SPOJI AI (prvo, jer bez materijala nema što objaviti)

**Izmjereno 06.12. (ADR-045), ponovljeno 28.12. (§6):** MCP na produkciji nije koristio nitko osim administratora, a nijedan materijal ostalih korisnika nema sadržaja.

**Gotovo, na produkciji još ne** (opis i mjerenja: [PROGRESS](../records/PROGRESS.md), unosi „MREŽA 1/…"): 1/1 javne upute `ai.html` i
istina na naslovnici · 1/2 lijevak (`npm run ai:lijevak` + GA4) · 1/3 prijava prije uputa · 1/4 gumb „Dodaj u Claude" ·
1/7 poslije spajanja poruka za kopiranje, a polica sama najavi materijal (`js/ai-dolazak.js`).

| otvoreno | što |
|---|---|
| 1/4 rep | Poveznica „Dodaj u Claude" je iz dokumentacije i **nije isprobana**: treba je kliknuti netko čiji Claude Sokrat još nema |
| 1/5 | **Izmjeriti na živom računu** (web-provjera i izvori: PROGRESS 23.12.): besplatni Claude (smije **jedan** vlastiti konektor), cijeli cjevovod na produkciji · ChatGPT **ne obećavati** dok se ne isproba (Leon/Simon) · dodavanje s mobitela · Mistral i Grok tek poslije probe (traže svoj host na popisu u `js/odobrenje.js`) |
| 1/6 | **Imenik konektora:** odgovori za prijavu su u [CLAUDE_IMENIK.md](../workflow/CLAUDE_IMENIK.md); predaje je Leon. Skida ručno dodavanje adrese — najveći pojedinačni korak |

Izvan naše kontrole: plan korisnikova AI-ja. **Vlastiti AI** (`BACKLOG.md`, 01.10.) ostaje zasebna odluka; 1/2 daje
brojku koja je treba.

## 4 · M2 — OBJAVA I MODERACIJA (jezgra)

**Gotovo lokalno i na STAGINGU (24.12.), s nalazima recenzije; na produkciji ništa.** Gdje što piše:

| pitanje | tko zna odgovor |
|---|---|
| model, brane, stanja objave i **zašto baš tako** (snimka, kopija slika, oboren pokus) | zaglavlje `supabase/m2-objave.sql` |
| tablice, RPC-ovi, čišćenje slika, **redoslijed postavljanja na produkciju** | [BACKEND.md](../architecture/BACKEND.md) §MREŽA |
| rute, učenje iz tuđe snimke, crtanje bez vanjskih poveznica | [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) |
| što je koja cigla donijela i što je izmjereno | [PROGRESS](../records/PROGRESS.md), unosi „MREŽA 2/…" i „MREŽA M2" |

**Na čemu M3 i M4 grade:** objava je **snimka**, ne živi materijal (nova verzija je izričita radnja) · zajednica = predmet iz
kataloga, a veza živi na objavi, ne na polici · slika objave je javna kopija koja nestaje s objavom · uklonjena objava
čuva sadržaj kao dokaz, povučena ga gubi · svaka moderacijska radnja piše `mod_actions` · brisanje računa nosi objave,
kopije na tuđim policama ostaju · video blok se u objavi ne crta, umjesto njega stoji redak teksta (Leon 24.12.).

## 5 · M3–M8 u kratko (cigle se režu kad faza dođe na red)

- **M3** (glas „korisno", Najbolje/Najnovije, pretraga, „Spremi na policu", javni profil `#/u/<nadimak>`) i **M4** (rasprava vrste
  `pitanje` · `savjet` · `rok`, komentari u najviše 2 razine, prihvaćen odgovor, „Bez odgovora", prijava teksta) **spojeni su
  24.12. na `feat/mreza-m2-sve`**, lokalno, s bazom na STAGINGU. Model i odluke: zaglavlja `supabase/m3-korisnost.sql` i `supabase/m4-rasprava.sql`;
  cigle, mjere i što nije pokriveno: `PROGRESS.md`, 24.12. Izlaze zajedno, u jednom PR-u.

- **M5:** praćenje predmeta i osobe, blokiranje i prikaz `pratim` na Početnoj. Model i odluke: zaglavlje `supabase/m5-pracenje.sql`.
  Kad mreža naraste: filtar blokade i praćenja se zove po retku, pa ga ondje treba uklopiti u upit (`not exists`).
  Odobrenja praćenja nema: privatan profil se ne može pratiti.
- **M6:** „pitaj o ovome" iz lekcije i s kraja igre; rezultat igre kao objava (napravljeno, model: zaglavlje `supabase/m6-rezultat.sql`; bez slike-kartice iz 4/5,
  jer brojke crta sučelje iz podataka baze); liga dobiva grupu (zatvorena
  zajednica s kodom, mehanika liga) **tek poslije pilota M8** (Leon, 27.12.; lige su skrivene); MCP alat „predloži objavu" samo ako M1 pokaže potrebu — AI i dalje ne objavljuje.
- **M7:** obavijesti u aplikaciji: zvono u gornjoj traci i `#/obavijesti`. Model i odluke: zaglavlje `supabase/m7-obavijesti.sql`.
  Mail-sažetak uz pristanak: §8/5.
- **Prijava imena i opisa na profilu** (Leon, 27.12.): model u zaglavlju `supabase/m7b-prijava-profila.sql`.
- **M8:** jedna godina jednog fakulteta; početni sadržaj objavljuju autori gradiva **pod svojim imenom**.

## 6 · Mjerenje (ciljeve potvrdio Leon 27.12.2026.)

Lijevak M1: udio prijavljenih koji spoje AI i udio spojenih koji dobiju materijal · objavljenih materijala po
aktivnom korisniku · udio posjeta zajednici koji završe učenjem iz objave ≥ 20 % · povrat sljedeći tjedan ≥ 30 % ·
prijava po 100 objava (opterećenje moderacije). Mjeri baza (bez početnih igrača i administratora) + GA4 uz pristanak.
Dio iz baze ispisuju `npm run mreza:mjera` i `npm run ai:lijevak` (samo čitanje; što ne vide, piše im u zaglavlju).

**Polazište, produkcija 28.12.** (bez administratora i 20 početnih igrača): 32 računa (10 u studenom, 11 u prosincu) · aktivno u zadnjih
14 dana: 10 · tjedno iz gradiva uči do 8 prijavljenih (donja granica) · materijala sa sadržajem: 0 · AI-jem gradili: 0 · odigranih izazova prijavljenih: 0.
Goste baza ne vidi (njihova se igra briše), to zna samo GA4.

## 7 · Otvoreno (ne blokira M1 ni početak M2)

- **Materijal izvan kataloga** (drugi fakultet, škola): zajednica fakulteta/smjera, „slobodne teme", ili prijedlog
  novog predmeta administratoru?
- **Pravni tekst — uvjet za PRODUKCIJU M3 (Leon):** `terms.html` i `privacy.html` opisuju M3 (`1aadff75`). Najava je na produkciji (PR #98): **mreža ne ide
  prije 18. siječnja 2027.** (`npm run mreza:spremnost` to provjerava). Ostaje: datum „Zadnja izmjena" i spremljene kopije u `pravila-zajednice.html` (tekst napisan).
- **Pravni tekst — uvjet za PRODUKCIJU M4, M5 i M7:** `privacy.html`, `terms.html` i `pravila-zajednice.html` opisuju rasprave, komentare,
  praćenje, blokiranje i obavijesti. Leon ih je pregledao 27.12.; najava je na produkciji; „Zadnja izmjena“ na dan objave.
- **Dva jezika, dvije zajednice** (Leon, 27.12.): hrvatska i engleska verzija predmeta ostaju odvojene i vode jedna na drugu (`verzijaOd`).
- **Vanjske poveznice** u objavi crtaju se kao tekst dok ne postoji popis dopuštenih domena.
- **DSA i dob (16+):** uvjeti i pravila zajednice su napisani, ali ih pravnik nije pregledao.
- Studenti-moderatori po predmetu · značka potvrđenog fakultetskog maila · video kao vrsta objave (kad se VIDEO vrati).

## 8 · Prije produkcije (neovisan pregled koda, 28.12.)

| # | što nedostaje | najmanji popravak |
|---|---|---|
| 1 | ✅ **Za prijavu sadržaja nitko ne sazna** | mail administratoru, najviše jedan na sat (M7c, na STAGINGU) |
| 2 | ✅ **Kopija pokriva sve i obnova je isprobana** (29.12.) | od 30.12. sama jednom dnevno, na Leonovu računalu (`npm run backup:raspored`) |
| 3 | ✅ **Nema prekidača** | radi · samo čitanje · zatvoreno, u administraciji (M8) |
| 4 | 🟡 **Prazne zajednice prvog dana:** 15 materijala za svih 9 predmeta 1. godine HM-a je napisano i provjereno (`data/pocetni/`) | autor je **Leon** (30.12.): stavi ih na policu (`npm run pocetni -- --na-policu`), pregleda i objavi u dva vala (`-- --raspored`); održivi razvoj čeka drugi krug |
| 5 | ✅ **Obavijest samo u aplikaciji:** tko pita pa ode, ne sazna za odgovor | mail-sažetak uz pristanak (M9, na STAGINGU) |
| 6 | ✅ **Povratak poslije prijave** pamtio se samo kod praćenja | adresa se pamti pri odlasku na Google ili u mail (`js/auth.js`), pa vrijedi za svaki ulaz u prijavu |

Uz to: koraci iz [BACKEND.md](../architecture/BACKEND.md) §M2 (SQL je 30.12. prošao nad kopijom produkcije), pravnik (preporuka).
