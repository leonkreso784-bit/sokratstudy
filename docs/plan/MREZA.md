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
| M1 | **SPOJI AI** | …od gumba „Spoji AI" sam doći do prvog materijala na polici, bez naše pomoći; mi vidimo gdje ljudi odustaju | 🟦 1/1–1/4 na grani; 1/5–1/7 otvoreno |
| M2 | **OBJAVA I MODERACIJA** | …objaviti materijal u zajednicu predmeta; drugi (i gost) ga otvori i uči u sva četiri načina; svatko prijavljen ga **prijavi**; administrator ga ukloni s obrazloženjem; autor ga povuče | 🟦 gotovo lokalno + STAGING; produkcija čeka Leonov OK |
| M3 | **KORISNOST I POLICA** | …označiti materijal korisnim, spremiti kopiju na svoju policu, vidjeti zajednicu po Najbolje / Najnovije i otvoriti javni profil autora | ⏳ |
| M4 | **PITANJA I ODGOVORI** | …postaviti pitanje ili savjet u zajednici, komentirati materijal i objavu (2 razine), kao autor pitanja prihvatiti odgovor | ⏳ u izradi |
| M5 | **PRAĆENJE I TOK** | …pratiti predmete i ljude, vidjeti tok „Za tebe" i „Najnovije", blokirati nekoga | ⏳ |
| M6 | **VEZA S GRADIVOM I IGROM** | …iz lekcije pitati o tom pojmu, iz objave otići u kviz, objaviti rezultat igre, dobiti grupu uz ligu | ⏳ |
| M7 | **OBAVIJESTI** | …vidjeti u aplikaciji da mu je netko odgovorio, prihvatio odgovor ili spremio materijal | ⏳ |
| M8 | **PILOT I MJERENJE** | — jedna godina jednog fakulteta, 3 tjedna; odluka po brojkama (§6) prije širenja | ⏳ |

## 3 · M1 — SPOJI AI (prvo, jer bez materijala nema što objaviti)

**Izmjereno 06.12. (ADR-045):** MCP na produkciji koristi samo administrator; svih 7 materijala ostalih korisnika je prazno.

**Gotovo, na produkciji još ne** (opis i mjerenja: [PROGRESS](../records/PROGRESS.md), unosi „MREŽA 1/…"): 1/1 javne upute `ai.html` i
istina na naslovnici · 1/2 lijevak (`npm run ai:lijevak` + GA4) · 1/3 prijava prije uputa · 1/4 gumb „Dodaj u Claude".

| otvoreno | što |
|---|---|
| 1/4 rep | Poveznica „Dodaj u Claude" je iz dokumentacije i **nije isprobana**: treba je kliknuti netko čiji Claude Sokrat još nema |
| 1/5 | **Izmjeriti na živom računu** (web-provjera i izvori: PROGRESS 23.12.): besplatni Claude (smije **jedan** vlastiti konektor), cijeli cjevovod na produkciji · ChatGPT **ne obećavati** dok se ne isproba (Leon/Simon) · dodavanje s mobitela · Mistral i Grok tek poslije probe (traže svoj host na popisu u `js/odobrenje.js`) |
| 1/6 | **Imenik konektora:** odgovori za prijavu su u [CLAUDE_IMENIK.md](../workflow/CLAUDE_IMENIK.md); predaje je Leon. Skida ručno dodavanje adrese — najveći pojedinačni korak |
| 1/7 | **Prvi materijal bez praznog ekrana:** poslije spajanja aplikacija kaže što reći AI-ju (gotova rečenica za kopiranje) i pokaže materijal čim stigne na policu |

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

- **M3** (u izradi, grana `feat/mreza-m3`): glas „korisno", Najbolje/Najnovije, pretraga, „Spremi na policu", javni profil
  `#/u/<nadimak>`. Model i odluke: zaglavlje `m3-korisnost.sql`.

  | cigla | što | stanje |
  |---|---|---|
  | 3/1 | baza + Edge `spremi-objavu` | gotovo na grani; na STAGINGU, test zelen |
  | 3/2 | sučelje: poredak, pretraga, javni profil, vidljivost | gotovo na grani |
  | 3/3 | sučelje: gumbi „Korisno" i „Spremi", oznaka izvora na kopiji | gotovo na grani; **kroz pravu bazu neizmjereno** |
  | 3/4 | recenzija, pozitivan put na STAGINGU, bump | u izradi |

- **M4** (u izradi, grana `feat/mreza-m4`): rasprava vrste `pitanje` · `savjet` · `rok`, komentari uz raspravu i uz objavu u
  najviše 2 razine, prihvaćen odgovor, prikaz „Bez odgovora", prijava teksta. Model i odluke: zaglavlje `m4-rasprava.sql`.

  | cigla | što | stanje |
  |---|---|---|
  | 4/1 | baza rasprave: 3 tablice, 13 RPC-ova | gotovo na grani; na STAGINGU, test zelen |
  | 4/2 · 4/3 | sučelje: komentari uz objavu · rasprava i „Moje rasprave" | gotovo na grani; izmjereno i kroz pravu bazu |
  | 4/4 | red prijava teksta za administratora | gotovo na grani; izmjereno i kroz pravu bazu |
  | 4/5 | pozitivan put na STAGINGU kroz sučelje | gotovo na grani; poslije 4/6 prolazi cijeli |
  | 4/6 | fokus u polju za pisanje preživi precrtavanje | gotovo na grani |
  | 4/7 | pet sitnih nalaza recenzije (tri u sučelju, dva u testovima) | gotovo na grani, uz podmetnutu bazu |
  | 4/8 | završni STAGING prolaz: `cilj_ziv` u testu baze, izmijenjen STAGING spec, promjena računa | zeleno na `4548cecd` |
  | 4/9 | dva pala testa poslije spajanja baze; jedan izvor promjene računa (`naRacun`) | gotovo na grani, STAGING zelen (`7764beb6`); **ostali testovi na vrhu grane u tijeku** |

  **Objava na ekranu prati promjenu računa** na `feat/mreza-m2-sve` (`e80ad8f5`) i u M4; **u M3 još nije spojeno**. Isto vrijedi za red prijava i brojanje otvaranja (`c05cccaa`, `5cb62349`).
  **Uvjet spajanja M3:** promjena računa prazni i zapamćenu pretragu i poredak (`izbori`), uz test.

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
- **Licenca objave — uvjet za PRODUKCIJU M3 (Leon):** `terms.html` §5 obećava da poslije povlačenja drugi gradivo više ne mogu
  otvoriti ni iz njega učiti, a kopija na tuđoj polici povlačenje preživi.
- **Privatnost — isti uvjet:** `privacy.html` §2 kaže da profil osim nadimka vidiš samo ti; javni profil pokazuje ime i opis.
- **Vanjske poveznice** u objavi crtaju se kao tekst dok ne postoji popis dopuštenih domena.
- **DSA i dob (16+):** uvjeti i pravila zajednice su napisani, ali ih pravnik nije pregledao.
- Studenti-moderatori po predmetu · značka potvrđenog fakultetskog maila · video kao vrsta objave (kad se VIDEO vrati).
