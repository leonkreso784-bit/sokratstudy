# Bugovi & Lekcije naučene

Pratimo greške i učimo iz njih. Aktivne bugove gore, riješene + lekcije dolje.

## Kako bilježimo
- **ID:** BUG-NNN
- **Status:** 🔴 otvoren · 🟡 u radu · ✅ riješen
- **Težina:** kritičan / visok / srednji / nizak
- Opis · Koraci za reprodukciju · Uzrok · Rješenje · **Lekcija**

> **Opseg:** ovdje idu **bugovi proizvoda/sajta** (ono što korisnik vidi/doživi). *Tooling/proces* problemi
> (npr. generator-skripta, Windows libuv smetnja pri gašenju, lažni KaTeX-checker pozitiv) bilježe se u
> `PROGRESS.md` + `CLAUDE.md`/memoriji jer ne utječu na korisnika. Bugovi su numerirani uzlazno (BUG-001…),
> a u popisu su aktivni gore pa riješeni (najnoviji riješeni na vrhu).

---

## Aktivni

### BUG-070 — Adresa osobnog materijala vratila je korisnika koji je već otišao drugamo
- Status: ✅ **riješen, na produkciji 31.12.2026. (PR #127)** · Težina: **nizak** (samo osobni materijal na sporoj mreži)

**Simptom:** tko otvori poveznicu na svoj materijal i ode na drugu stranicu prije nego odgovor stigne, bio bi vraćen na materijal ili bi mu nestala adresa.
**Uzrok:** `applyRoute` čeka `isSubjectOpenable` i poslije čekanja nije gledao je li korisnik još ondje.
**Popravak:** vrijedi samo zadnja zatražena ruta, i samo ako korisnik nije sam navigirao. Brana: `tests/navigacija-ruta.spec.js`.

### BUG-069 — Povlačenjem prijavljenog rezultata igre autor je izbjegao moderaciju
- Status: ✅ **riješen u grani mreže, baza na STAGINGU; na produkciji ga nikad nije bilo** · Težina: **visok** (moderacija)

**Simptom:** prijavljen pa povučen rezultat administrator nije mogao ukloniti (baza odbije), a autor je istu igru s istim tekstom smio odmah objaviti opet, bez prijave.
**Uzrok:** `community_threads_rezultat_chk` dopuštao je prazan `rezultat` samo stanju `povucena`, a `rezultat_objavi` nije gledao otvorene prijave.
**Popravak:** `m4-rasprava.sql` (uvjet samo za živu objavu) i `m6-rezultat.sql` (`rezultat_prijavljen`; indeks samo nad živima). Brana: `test:mreza-rasprava`, grupa 18.
Uz to prekidač nije zatvarao `obavijesti_popis` i `objava_korisnost` ni prihvaćanje odgovora; `test:mreza-prekidac` sada traži da je svako čitanje mreže razvrstano.
**Lekcija:** kad jedna radnja briše podatak, provjeri sva stanja u koja red poslije nje još smije prijeći.

### BUG-068 — Prijava Googleom ili iz maila tiho je propala ako je zadnja stranica bila predmet ili lekcija
- Status: ✅ **riješen, na produkciji 31.12.2026. (PR #124)** · Težina: **visok** (prijava; bez poruke)

**Simptom:** tko u zadnja 24 h otvori predmet ili lekciju pa se prijavi Googleom (ili klikne poveznicu za potvrdu maila), vrati se na lekciju neprijavljen.
Greška s Googlea također se nije vidjela. S naslovnice je prijava radila, pa se kvar lako previdio.
**Uzrok:** `restoreLastPosition` (`js/navigation.js`) otvori zadnju lekciju i prepiše adresu, a token iz nje `SokratAuth.init` čita tek kad stigne SDK.
**Popravak:** dok je u adresi odgovor prijave (`jePovratakPrijave`), zadnja pozicija se ne obnavlja; poslije prijave korisnik je na naslovnici.
Brana: `tests/prijava-povratak.spec.js` (pet slučajeva pada na starom kodu, uz kontrolu da se lekcija bez tokena i dalje obnovi).
**Lekcija:** adresa je ulaz koji čitaju dvoje. Tko je prepisuje pri pokretanju, mora prvo provjeriti čeka li je još netko.

### BUG-067 — Odgovor „ne postoji" za .js i .css preglednik je pamtio godinu dana
- Status: ✅ **riješen, na produkciji 27.12.2026. (PR #106)** · Težina: **nizak** (samo tko otvori stranicu u sekundama objave)

**Simptom:** 27.12. je tijekom objave PR-a #105 nova datoteka nakratko vratila 404 s `max-age=31536000, immutable`. Tko tada otvori stranicu, ostaje bez
te datoteke do novog tokena ili čišćenja keša.
**Uzrok:** `headers` u `vercel.json` vrijedi za putanju, bez obzira na to postoji li datoteka.
**Popravak:** zaglavlja su u `routes`; godina dana je iza faze `hit`, koja se izvodi samo za postojeću datoteku. Brana: `tests/unit/vercel-zaglavlja.test.js`.
**Lekcija:** prvi pokus (samo `hit`, uz stari `headers`) skinuo je CSP sa svih 404. Vidjelo se tek usporedbom svih zaglavlja s kontrolnom objavom.

### BUG-066 — Spora baza držala je lekciju iako isto gradivo postoji u datotekama
- Status: ✅ **riješen, na produkciji 27.12.2026. (PR #103)** · Težina: **srednji** (samo kad baza kasni ili ne odgovara)

**Simptom:** uz odgovor baze odgođen 20 s lekcija se otvorila tek nakon 21 s; kad baza vraća 503, nakon 7 s.
**Uzrok:** `_loadSubjectFromSupabase` (`js/content-loader.js`) nije imao rok. Rezerva na datoteke kretala je tek na grešku, a spora baza nije greška;
uz to supabase-js pri 5xx i prekidu veze sam ponavlja upit.
**Popravak:** 3 s do prvog uspješnog odgovora, zatim prekid upita i datoteke. Kad odgovor krene, preuzimanje smije trajati koliko treba (predmet zna
imati preko 1 MB). Zakašnjeli odgovor ne upisuje ništa. Brana: `tests/spora-baza.spec.js`.
**Lekcija:** rezerva koja čeka grešku ne pomaže protiv sporosti. Svaki mrežni dohvat koji ima rezervu mora imati i rok.

### BUG-065 — Formula je širila cijelu stranicu na telefonu
- Status: ✅ **riješen, na produkciji 31.12.2026. (PR #127)** · Težina: **srednji** (HR predmeti s formulama, način Učenje)

**Simptom:** lekcija s formulama dala se pomicati vodoravno, iako formula ima vlastiti okvir s `overflow-x: auto`.
**Uzrok:** KaTeX-ova skrivena kopija za čitače ekrana (`.katex-mathml`) je apsolutna, a `.katex` nije bio njezin okvir, pa je ispadala van.
**Popravak:** `position: relative` na `.katex` (`css/math.css`).
**Zašto ga brana nije vidjela:** `responsive.spec.js` čekao je „neku karticu", a kartice prethodnog predmeta ostaju u DOM-u, pa je mjerio krivi
predmet; uz to je mjerio usred ulazne animacije, koja višak reže. Sada čeka baš tu lekciju i kraj animacije.

### BUG-064 — Zakašnjelo učitavanje lekcije pregazilo je ono što je korisnik u međuvremenu odabrao
- Status: ✅ **riješen, na produkciji 31.12.2026. (PR #127)** · Težina: **visok** (krivo gradivo; samo na sporoj mreži)

**Simptomi, svi izmjereni:** ① tab dodirnut tijekom učitavanja vratio se na početnu · ② otvori lekciju A, pa odmah B: kad A stigne, pod
adresom B stoje sadržaj i naslov lekcije A · ③ tko ode prije kraja učitavanja, svejedno pošalje GA događaj `ucenje`.
**Uzrok:** `initStudyPage` (`js/ucenje.js`) poslije čekanja nije provjeravao je li korisnik još ondje ni što je odabrao. Starije od razbijanja
`js/navigation.js`.
**Popravak:** provjera `brojNavigacija` odmah nakon čekanja, prije ijednog upisa; dodir tijekom učitavanja mijenja prikaz i adresu, a mod se
napuni i izbroji jednom, na kraju. Brana: četiri testa u `tests/navigacija.spec.js`, svaki pada kad se makne svoj dio popravka.
**Lekcija:** ista klasa kao BUG-060. Poslije svakog `await` u navigaciji prvo provjeri je li korisnik još na istom mjestu.

### BUG-063 — Jedan dodir donjeg taba prebacivao je mod više puta
- Status: ✅ **riješen, na produkciji 31.12.2026. (PR #127)** · Težina: **srednji** (krive brojke, suvišan rad)

**Simptom:** nakon prve otvorene lekcije dodir taba na telefonu zvao je `switchSection` 2 puta, nakon treće 4 puta (izmjereno). Uz
privolu je toliko puta išao i GA događaj `ucenje`, pa su **mobilne brojke aktivacije dosad napuhane**; gornja traka nije bila pogođena.
**Uzrok:** `js/init.js` veže tabove jednom, a `initNavigation()` ih je vezala ponovno pri svakom otvaranju lekcije.
**Popravak:** `initNavigation` i `syncMobileNav` su obrisane; oznake obiju traka ionako upisuje `switchSection`. Brana: `tests/navigacija.spec.js`.
**Lekcija:** što se zove pri svakom otvaranju stranice ne smije vezati slušače na trajne elemente.

### BUG-062 — Slike gradiva nosile su EXIF (i GPS) u javnu kopiju
- Status: ✅ **riješen lokalno (`feat/izgled-widgeti`), nije na produkciji** · Težina: **visok** (privatnost)

**Simptom:** fotografija ubačena u gradivo nosila je lokaciju snimanja; objavom materijala Edge `objava-slike` kopira bajtove
u javni `post-images`.
**Uzrok:** `uploadImage` (`js/block-editor-media.js`) slao je izvornu datoteku.
**Popravak:** `js/slika-priprema.js`, isti modul kao za naslovnicu; kad se slika ne da pripremiti, ništa se ne šalje.
GIF ide netaknut. **Već prenesene slike nisu očišćene** (posao poslužitelja).
**Ostatak, popravljen 25.12.:** `_shared/slika-cisti.ts` kopirao je JPEG od SOS-a do kraja datoteke, pa je sve iza EOI-ja (druga
slika ili video „motion photo", s vlastitim GPS-om) išlo u javnu kopiju. Sada prolazi kroz piksele i staje na EOI-ju, a kazalo MPF
ispušta. Edge `objava-slike` v4 na STAGINGU; kopije nastale prije v4 nisu očišćene.
**Lekcija:** kad se popravi jedan put prijenosa, popiši sve ostale pozivatelje `storage.upload`.

### BUG-060 — Obnova zadnje pozicije je pregazila korisnikov izbor (i sakrila pad authed testa)
- Status: ✅ **riješen, NA PRODUKCIJI 2026-12-12** (PR #26, `f556b46b`) · Težina: **srednji**

**Simptom:** CI na PR #17 (12.12.): `profile-shelf.authed ①` pada s „`#profileShelf` nije vidljiv" iz `finally`.
Snimka pokazuje stranicu UČENJA materijala — izgledalo je kao da dodir praznog materijala ne vodi u editor.
**Uzrok (izmjeren):** snimka je iz ČIŠĆENJA, ne iz pada. Čišćenje je učitalo `/` i otišlo na profil, a
`restoreLastPosition()` — asinkrona, za `node:…` čeka paket `materials` i registraciju iz baze — sekundu kasnije
navigirala je **bezuvjetno** na zadnju poziciju (materijal koji je test upravo otvorio; pozicija se i sinkronizira s
računom). Isto doživi korisnik: otvori stranicu, odmah nešto dodirne, i bude odbačen na zadnji predmet.
`finally` koji baci pregazi izvornu grešku, pa je **pravi pad ① ostao nepoznat**.
**Popravak:** `navigateTo` broji navigacije; obnova odustaje ako se broj promijenio dok je čekala (`preteknuta()`).
Čišćenje u ① radi na vlastitoj stranici, treba samo paket `materials`, a njegova greška ide u ispis, ne u ishod.
**Brana:** `tests/restore-race.spec.js` — stub registracije koji kasni 1,5 s; bez popravka crven (izmjereno).
**Drugi nalaz istog dana — brana je slala doprinositelje na živi CSS:** `check:orphan-css` nije vidjela imena
sastavljena u kodu (`'lb-color-' + run.color`, `'lb-callout--' + variant`, `'be-edit--h' + lvl`), pa ih je
osnovica nosila kao „siročad". Taj popis je otišao u issue #22, a PR #24 (prvi vanjski doprinositelj) ih je obrisao —
s njima i stil „tip" okvira živog gradiva i boje teksta iz editora. Uhvaćeno u pregledu, nije mergano. Brana sad
prefikse IZVODI iz koda i ispisuje koje je klase spasila; osnovica 12 → 3. Test: `tests/unit/check-orphan-css-gate.test.js`
(uklj. da cijelo ime + `' is-on'` NE spasi `<ime>-nešto`).
**Pouka:** snimka uz pad je stanje u trenutku ZADNJE greške — ako `finally` baci, to je snimka čišćenja. Čišćenje
nikad ne smije moći pasti preko testa. Ako ① opet padne, sad će javiti PRAVI uzrok.

### BUG-059 — Authed CI je padao „nasumično": dva posla na istom staging računu + nered prekinutih runova
**Simptom:** u `Authed admin suite` padaju RAZLIČITI testovi profila iz runa u run (`profile-images`, `profile-jezik` ③,
`profile-shelf` ⑤, `wipe-history`, `publish-rpc`); ponovljen sam → zelen. Leon (08.12.): *„moramo skužiti zašto se ovo
događa i o tome početi voditi računa"*. Bilježeno od PR #14 (04.12.) kao kandidat u BACKLOG-u, ali nije riješeno.
**Uzrok (dva, oba izmjerena):** ① `concurrency` grupa CI-ja bila je `github.ref` — push grane (`refs/heads/x`) i PR iz nje
(`refs/pull/N/merge`) imaju RAZLIČIT ref, pa su se vrtjela **dva runa istodobno**, a dva authed posla na **istom** staging
adminu mijenjala su mu lozinku, sliku, povijest i objave jedan drugome. ② `cancel-in-progress` prekida run usred testa,
PRIJE njegovog `finally`; testovi slika vraćaju ZATEČENO stanje, pa jednom ostavljena slika ostaje zauvijek — a uz sliku
profil crta dvaput (4 čitanja umjesto 2, obrisana poruka o lozinki). 07.12. je ta slika srušila 2 testa na svakoj grani.
**Popravak:** grupa = IME GRANE (`head_ref || ref_name`) → push i PR iste grane su jedan run; authed posao ima globalnu grupu
`authed-staging` bez otkazivanja → u cijelom repozitoriju jedan authed posao naraz; `tests/auth.setup.js` na STAGINGU prije
runa skida ostatke (avatar/naslovna, datoteke, preslik). **Brana:** `tests/unit/ci-souglasje.test.js` (oba osigurača u `ci.yml`).
⚠️ **Treći korisnik istog računa je LOKALNI puni skup:** `npm run test:responsive` uz `STAGING_*` u `.env` vrti i
`authenticated` projekt — 08.12. se sudario s CI-jem (4 pada lokalno, ponovljeni CI otkazan). Lokalni authed skup se NE vrti
dok CI na stagingu radi (`gh run list --status in_progress`).
**Pouka:** „ponovi pa zeleno" nije popravak — dvaput isti obrazac znači uzrok koji treba IZMJERITI, ne zaobići.


### BUG-056 — „Odaberi kategoriju za učenje" nije radilo ništa: `nav.category` se pisao, a čitao ga nitko

- Status: ✅ **riješen na grani `fix/kategorija-quick-start` 2026-11-27** (nije na produkciji) · Težina: **visok**
  (tiha nefunkcionalnost na glavnom studentskom putu) · Našao: **Leon**, na živom ekranu.
- **Reprodukcija (produkcija, prije popravka):** predmet → lekcija → početna → klik na karticu u „Odaberi kategoriju
  za učenje" (toast potvrdi „Category: …") → **Start Learning**. Learn se otvori s filtrom na **„All"**. Isto na
  **Quick Quiz** (dropdown na „All Categories") i na **Flashcards** (cijeli špil).
- **Uzrok.** `AppState.nav.category` se **zapisivao na dva mjesta** (`js/progress.js` klik na karticu,
  `js/navigation.js:60` obnova pozicije) i **čitalo ga je NULA mjesta**. Jedina preostala pojava
  (`navigation.js:11`) samo ga je ponovno serijalizirala u `localStorage`. Nije bio pokvaren gumb nego
  **nespojena žica**: JSDoc u `js/app-state.js` ga od početka zove *„Aktivni filter kategorije"* — značajka je
  bila projektirana, nikad spojena. `startQuickQuiz` ga je uz to **poimence brisao** (`quizCategory.value = 'all'`),
  dva reda ispod ekrana na kojem ga je korisnik upravo odabrao.
- **Rješenje.** Jedno mjesto zna što znači „odabrana kategorija" (ADR-027): `aktivnaKategorija()` vraća ključ ili
  `null`, uz provjeru postoji li ključ u aktualnom `nav.data` (izbor se pamti po PREDMETU 24 h, a kategorije su po
  LEKCIJI). `primijeniKategoriju()` gurne izbor u sva četiri moda i zove se s **točno dva mjesta** — iz klika i s
  kraja `initStudyPage`. Zato svaki ulaz u mod, i Quick Start gumb i **tab u traci**, zatekne već točno stanje;
  gumbi ne filtriraju sami. Kartice i dopune primaju filtar kao **argument** (`getAllFlashcards(kat)`,
  `getAllFillQuestions(kat)`) da `renderProgressPage()` ostane na cijelom predmetu (BUG-047). Ponovni klik na
  aktivnu kategoriju je **poništava** — bez toga sužen špil izgleda kao da je gradivo nestalo.
- **Dopuna 27.11. (Leon, nakon pregleda previewa):** *„mora biti gumb i da se sve može učit… ne može se ići na sve
  kao prije bez da se ne izlazi kompletno iz pripreme za ispit"*. Poništavanje ponovnim klikom rješava mehaniku, ali
  se **ne vidi** — tko suzi gradivo ostane bez puta natrag osim napuštanjem lekcije. Zato je **„Sve" sada PRVA
  kartica i stoji uvijek** (isti obrazac koji traka čipova u Učenju već ima), nosi ukupan broj pojmova, a `active`
  se računa iz **efektivne** kategorije — zastarjeli ključ iz prošle lekcije pali „Sve", jer se tada i prikazuje
  cijela lekcija. **Pouka: izlaz koji se ne vidi nije izlaz** — mehanika bez afordancije je i dalje kvar.
- **Rub koji je prvi prijedlog popravka promašio:** filtrirati **zatečeni** špil umjesto da se gradi iznova slaže
  sužavanja jedno na drugo — tko jednom uđe s kategorijom A ostaje na A i kad poslije uđe bez izbora, jer se špil
  nema odakle vratiti (razred curenja iz BUG-020). Zato `primijeniKategoriju()` zove `initFlashcards()`/`initFill()`,
  koji grade iz izvora. Druga polovica `tests/kategorija-fokus.spec.js` tvrdi točno to.
- **Lekcija.** **Stanje koje se piše a nitko ga ne čita je mrtva značajka, i to ona koja izgleda živo** — toast je
  korisniku potvrđivao izbor koji nijedan sljedeći ekran nije poštovao. Jeftina provjera: za svako polje u
  `AppState` grepni **čitatelje**, ne pisce. Ovdje bi `grep -rn "nav.category" js/` odmah pokazao dva pisca i
  nijednog čitatelja. Nijedan test nije dirao Quick Start gumbe ni `.category-btn` — zato je preživjelo do produkcije.

### BUG-057 — Difficulty dropdown u kvizu (Easy/Medium/Hard) nije radio ništa

- Status: ✅ **riješen uklanjanjem** na grani `fix/kategorija-quick-start` 2026-11-27 (nije na produkciji) ·
  Težina: **srednji** · Našao: skeniranje iste klase kvara uz BUG-056.
- **Opis.** `#quizDifficulty` je postojao **samo u markupu** (`index.html`). Nijedna linija JS-a u projektu ga nije
  čitala — `startQuiz()` čita `questionCount` i `quizCategory`, a `getQuizQuestions(category, count)` nema treći
  parametar. Korisnik bira „Hard" i dobije identičan kviz kao na „Medium".
- **Rješenje.** Kontrola uklonjena (select + labela + i18n ključevi `quiz.difficulty`/`easy`/`medium`/`hard`;
  provjereno da ih ništa drugo ne koristi). **Težina se ne da implementirati bez sadržajnog posla** — nijedno
  pitanje ni u jednom predmetu nema oznaku težine, pa bi filtar tražio shemu + označavanje svih 30+ predmeta, a
  sadržajna staza je pauzirana (ADR-018). Odluka (Leon, 2026-11-27): maknuti, ne glumiti.
- **Lekcija.** **Kontrola koja ne radi ništa gora je od kontrole koje nema** — korisnik joj vjeruje i misli da je
  birao težinu. Isti test kao gore: grepni čitatelje `id`-a, ne samo postoji li element.

### BUG-058 — Mjerač telefona ⑥ je mjerio cookie-traku U LETU: nestabilan nalaz od 1–3 px

- Status: ✅ **riješen** na grani `fix/kategorija-quick-start` 2026-11-27 · Težina: **nizak za korisnika, visok za
  povjerenje u brane** · Našao: puni lokalni skup na macOS-u (CI ga nije vidio).
- **Opis.** `tests/phone.spec.js` ⑥ („na dnu skrola ništa se ne krije ispod home-indikatora") prijavljivao je
  `#cookieAccept`/`#cookieReject` **1–3 px** u pojasu, i to samo na `privacy`/`terms`/`faq`/`contact`.
- **Nije bio kvar proizvoda.** Cookie traka ulazi `transform` animacijom od **280 ms** (`css/consent.css`), a mjerač
  ju je zaticao u letu: izmjereno **54 px na 120 ms · 28 px na 180 ms · 4 px na 240 ms · 0 px kad animacija završi**.
  Dokaz da je riječ o vremenu, a ne geometriji: vrijednosti su se **mijenjale među pokretanjima istog testa**.
  Geometrija je ispravna — `padding-bottom` = 34 px, gumb završava točno na `vh − 34`, upad **0**.
- **Zašto samo pravne stranice.** Ne zbog CSS-a (`consent.css` je isti svuda): prvi `goto('/')` ima
  `waitForTimeout(800)`, dulji od animacije, pa je index stizao sjesti; kasniji prelasci nemaju ekvivalent.
- **Zašto `smiriPrikaz` nije pomogao.** Prati `innerHTML`, broj djece i **visinu** — `transform` ne mijenja nijedno,
  pa je stranicu proglašavao smirenom dok se traka još kretala. Pomoćnik je time kršio vlastiti ugovor („čeka se da
  crtanje prestane").
- **Rješenje.** Kontekst mjerača dobiva `reducedMotion: 'reduce'`, pa `@media (prefers-reduced-motion: reduce)` koji
  `consent.css` **već ima** ugasi animaciju i mjeri se ZAVRŠNO stanje. Nijedna promjena u produkcijskom CSS-u.
- **Obrnuta provjera (bitna, jer popravak ide u smjeru „brana prestaje padati").** Podmetnut STVARAN trajan prekrivač
  (`transform: translateY(14px)`): brana pada s **točno 14 px na SVAKOM ekranu**, stabilno — dok je prije popravka
  prijavljivala 1–3 px samo na četiri stranice i neponovljivo. Mijenja se determinizam, ne strogost.
- **Lekcija.** **Mjerač koji ne čeka kraj animacije mjeri vrijeme, ne izgled.** Nalaz koji se mijenja među
  pokretanjima nikad nije geometrija — prije nego se takav popravlja „na oko", izmjeri ga u nekoliko trenutaka i
  vidi mijenja li se. I: detektor smirenja mora pratiti POLOŽAJ, ne samo sadržaj i visinu.

### BUG-054 — U kvizu je točan odgovor često NAJDULJA opcija: pitanje se da pogoditi bez znanja

- Status: 🔴 **otvoren** (zapisano 2026-11-15) · Težina: **srednji** (kvaliteta učenja, ne kvar) · Našao: `content-review`
  pri recenziji MOR predmeta, pa izmjereno na starim predmetima.
- **Mjera (2026-11-15):** udio quiz pitanja gdje je točna opcija jedina najdulja — MOR predmeti 43–53 %, `te2-hr` 56 %,
  `quality-management` 49 %, `management-hr` 43 %; slučajno bi bilo ≈ 25 %. Uz to dio pitanja ima apsurdne distraktore
  („zakon gravitacije", „boja fasade"), koje je recenzija na MOR-u zamijenila, ali ne svugdje.
- **Uzrok:** graditelj (čovjek ili AI) točan odgovor piše precizno i potpuno, a distraktore kratko. **Pozicija** se
  miješa (i `js/quiz.js` miješa opcije), **duljina** ne.
- **Rješenje (prijedlog):** upozorenje u `validate:content` — točna opcija ≥ 1,5× dulja od svih ostalih; čegrtaljka
  kao `check:palette` (broj smije samo padati); popravljati predmet po predmet.

### BUG-055 — Napredak puca na materijalu iz AI nacrta: `schemaVersion` je čitan kao lekcija

- Status: ✅ **riješen na grani `feat/f6-mcp` 01.10.** (lokalno, nije na produkciji; do 17.11. zvan BUG-053 — broj je u međuvremenu dobio bug na `main`-u) · Težina: **visok**, ali
  **latentan**: na produkciji 01.10. nijedan dokument nema `schemaVersion` (baza + datoteke provjerene); pogodio bi
  SVAKI materijal nastao prihvatom AI nacrta (②/4) · Našao: **Sentry** (`JAVASCRIPT-4`), na Leonovom pokusu na stagingu.
- **Reprodukcija:** otvori materijal čiji dokument nosi `schemaVersion: 2` (staging `c627b8a7…`) → početna/napredak →
  `TypeError: Cannot read properties of undefined (reading 'length')` u `Array.reduce`.
- **Uzrok:** `js/progress.js` (3 mjesta) iterirao je `Object.keys(nav.data)` mimo `getCategories` → `(2).quiz.length`.
  Pravilo „meta-ključ nije lekcija" je svaki čitač morao zapamtiti; devet jest, jedan nije.
- **Zašto je izgledalo kao produkcija:** `js/monitoring.js` nije slao `environment`, pa Sentry `localhost` + staging
  zove „production".
- **Rješenje:** `getStudyData()` (`js/content-loader.js`) = **jedini ulaz** u `AppState.nav.data`: samo lekcije, svaka
  s nizovima `flashcards`/`quiz`/`fillBlanks`, plitka kopija (keširani dokument netaknut). `progress.js` usput na
  `getCategories`. Sentry dobiva `environment` po adresi (production · preview · development). Brana
  `tests/unit/get-categories.test.js`: 8 novih testova crveno na starom kodu + test „jedini ulaz" (svaka dodjela
  `nav.data =` u `js/` ide kroz `getStudyData`; mutacija na staru dodjelu → crveno).
- **Lekcija:** pravilo koje svaki čitač mora zapamtiti prekršit će sljedeći čitač — podatak se čisti **na ulazu**, a
  brana tvrdi da je ulaz jedini. I: monitoring bez okruženja šalje istragu na krivo mjesto.

### BUG-052 — Brisanje računa puca za svakoga tko je objavio materijal, a slike se obrišu prije toga

- Status: ✅ **riješen na PROD-u 29.09.** (SQL uz Leonov OK, provjereno `pg_get_constraintdef`: ON DELETE SET NULL); grana s branom čeka merge ·
  Težina: **visok** (GDPR čl. 17), ali **latentan**: na produkciji 29.09. pogođen samo administrator (1 od 8), koji se
  ionako ne može sam obrisati · Našao: **F6 sigurnosna analiza, dionica C** (nalaz N10), mjerenje, ne prijava.
- **Reprodukcija:** korisnik objavi materijal → Profil → Obriši račun → 409 `Database error deleting user`. Slike su
  obrisane, a račun, materijal, prijava i AI-token ostaju.
- **Uzrok:** `node_content_versions.edited_by references auth.users(id)` bez `on delete` (`supabase/f1-nodes.sql`);
  okidač `snapshot_node_content` ga puni pri svakoj objavi. `delete-account` briše slike PRIJE `deleteUser`, pa pad
  ostavi pola.
- **Zašto ga brana nije uhvatila:** `delete-account-check` T5 stvarao je materijal, ali ga **nikad nije objavio** —
  `edited_by` je ostao prazan i test je prolazio na slučaju koji ne dira pokvareni stupac.
- **Rješenje:** `supabase/h1-edited-by-set-null.sql` (`on delete set null`, kalup `content_versions`) + T5 objavi
  materijal i u pripremi TVRDI da povijest nosi autora. Obrnuta provjera: novi T5 na starom stanju **4 pada**
  (409, korisnik živ, materijal i povijest ostali) → poslije popravka **22/22**.
- **Lekcija:** test brisanja mora napuniti **svaki** stupac koji pokazuje na korisnika, i u pripremi dokazati da ga je
  napunio. Kaskada koju shema „obećava" nije dokaz — dokaz je brisanje korisnika koji je taj redak stvarno stvorio.

### BUG-039 — Ljestva širine kviza i dva pravila za male telefone su MRTVI: kasniji širi upit gasi raniji uži

- Status: 🔴 **otvoren** — svjesno odgođen, jer ispravak je **odluka o izgledu**, a našao ga je
  migracijski korak (C5a/3, spec §11.3) · Težina: **nizak** — sve je upotrebljivo, samo nije ono
  što je napisano · Našao: **mjerenje pred migraciju C5a/3**, ne prijava.
  **➕ Od 2026-08-31 (MREŽA B4) cijeli je razred mjerio `check:cascade`; od C7/3 (2026-09-01)
  brana je UMIROVLJENA jer je njezin predmet umro — `css/responsive/*` više ne postoji,
  pa ni gašenje među tim datotekama nije moguće** (spec FRONTEND_REDIZAJN §14.3). Povijest:
  23 zatečena gašenja imenuje `scripts/cascade-baseline.json`, svako novo = pad. Bug time
  prestaje biti „postoji negdje" — popis s uvjetima i vrijednostima čeka C7.

- **Opis / izmjereno** (Chromium, ruta `#/subject/te2/first-midterm/quiz`):

  | širina prozora | `.quiz-container` `max-width` **stvarno** | što je NAPISANO |
  |---|---|---|
  | 768–1023 | **650 px** | `05` → 600 px |
  | 1024–1279 | **650 px** | `05` → 700 px |
  | 1280–1535 | **650 px** | `05` → 800 px |
  | ≥ 1536 | **650 px** | `05` → 900 px |

  Na monitoru od 1920 px kviz je dakle širok 650 px. Isti mehanizam na drugom kraju ljestve:
  `01 @max-374` piše `.answer-btn { padding: 0.75rem; font-size: 0.85rem }` i
  `.question-card h2 { font-size: 1rem }`, pa na telefonu od 320 px ništa od toga ne vrijedi —
  gumbi odgovora imaju iste razmjere kao na 767 px.

- **Uzrok:** medijski upit **ne nosi specifičnost**. Kad dva pravila imaju isti selektor,
  presuđuje **redoslijed izvora**, a ne to koje je „preciznije". `responsive/06` je zadnja
  datoteka u nizu, pa njezin `@media (min-width: 768px) { max-width: 650px }` gasi četiri
  uža upita iz `05`; `responsive/02` (`max-width: 767px`) iz istog razloga gasi `01`
  (`max-width: 374px`). **Ista mehanika kao BUG-037**, samo na širini umjesto na orijentaciji —
  a to je već treći put da se pojavi, pa je riječ o obrascu, ne o slučaju.

- **➕ ČETVRTA POJAVA (C5a/4, 2026-08-30) — `.progress-overview`:** `responsive/01` piše dvije
  prečke za mrežu kartica napretka (`@768: 1fr 1fr`, `@1024: 1fr 1fr 1fr`, uz `gap: 1.5rem`).
  Iscrtava se **nijedna**: `responsive/06` nosi vlastitu ljestvu na ISTIM pragovima (`@480` 2
  stupca, `@768` **3**, `@1024` **4**, `gap: 1rem`) i, budući da je zadnja datoteka, uzima sve.
  Izmjereno: `gap` je **16 px na svakoj širini**, a stupaca je 2/3/4 ondje gdje je `01` tražio
  −/2/3. Ovdje ni „uži upit" nije bio u igri — pragovi su **isti**, pa je presudio isključivo
  redoslijed datoteka. To je najčišći oblik ovog buga koji smo dosad vidjeli.

  Uz to je u istoj cigli nađen i **cijeli mrtvi blok** u `responsive/04` („ANALYTICS/PROGRESS
  SECTION MOBILE", deset pravila, osam za selektore kojih nema nigdje u `*.html`/`js/**`).
  To NIJE isti razred — nije redoslijed nego markup koji se promijenio bez CSS-a — ali je
  nađeno istim mjerenjem, pa stoji ovdje da se ne izgubi.

- **Zašto NIJE popravljeno u C5a/3:** cigla je migracija i njezin je izlazni uvjet `css:diff`
  s nula razlika. „Popravak" bi značio odlučiti **koliko širok kviz treba biti na velikom
  monitoru** i **koliko sitan na 320 px** — dvije odluke o izgledu koje nijedna brana ne mjeri.
  Mrtva pravila su zato **obrisana** (brisanje ne mijenja izračunati stil), a namjera je
  zapisana ovdje s brojkama.

- **Rješenje (kad se radi):** odlučiti ciljne širine i napisati ih **na jednom mjestu** —
  u `css/quiz-section.css`, gdje ljestva sada i živi, pa redoslijed datoteka više ne može
  presuditi umjesto autora. Prirodno mjesto: **C5a/4 ili C7**, zajedno s BUG-037.

- **Lekcija:** *uži upit ne pobjeđuje širi — kasniji pobjeđuje raniji.* Dokle god su pragovi
  razasuti po šest datoteka, „napisao sam pravilo za 1536 px" ne znači da će se ono iscrtati.
  Zato cigle ove faze sabiru ljestvu **uz komponentu**: ne radi urednosti nego zato da autor
  vidi cijelu ljestvu odjednom i da redoslijed prestane biti nevidljiv.

---

### BUG-037 — Kartica u landscapeu telefona traži 280 px visine u pojasu od 205 px, a dva pravila pisana protiv toga su mrtva

- Status: 🔴 **otvoren** — ⚠️ **preusmjeren 2026-08-30 (C5a/4)**: landscape ispod 768 px JEST
  izmjeren u toj cigli, ali ekran **nije ušao u branu** — 22 nalaza na 568 × 320 pripadaju
  consentu (banner od 123 px na ekranu visokom 320) i donjoj traci (gumb ispod bočnog izreza),
  dakle **C6 i C7**, a osnovica `phone-baseline.json` je prazna i to joj je vrijednost.
  Brojke i obrazloženje: `BACKLOG.md` §TELEFON POLEGNUT + spec §11.4. **Ovaj bug time čeka C7**,
  zajedno s BUG-039 · Težina: **nizak** — ekran je upotrebljiv, traži skrol · Našao:
  **mjerenje pred migraciju C5a/2**, ne prijava.

- **Opis / izmjereno** (Chromium, `hover:none` + `pointer:coarse`):

  | ekran | `min-height` kartice | visina kartice | slobodno između gornje trake i donje |
  |---|---|---|---|
  | 568 × 320 | 280 px | 280 px | **205 px** |
  | 667 × 375 | 280 px | 280 px | **260 px** |
  | 736 × 414 | 280 px | 280 px | 299 px (stane) |

  Kartica time strši ispod donje trake, a gumbi „Znam / Ne znam" dolaze tek iza nje.

- **Uzrok:** DVA pravila napisana baš protiv toga su **mrtva**:
  `responsive/04` → `@media (max-width:900px) and (orientation:landscape) { .flashcard { min-height:150px } }`
  (nosilo je i komentar o BUG-016, dakle netko je na to već jednom mislio) i
  `responsive/05` → `@media (max-height:500px) and (orientation:landscape) { … 220px }`.
  Oba tuče **kasniji** `responsive/06` →
  `@media (max-width:767px) and (hover:none) and (pointer:coarse) { .flashcard { min-height:280px } }`,
  koji o orijentaciji ne zna ništa i nikad nije ni namjeravao presuditi landscape.

- **Zašto se NE popravlja u C5a/2:** ispravak nije jednoznačan (150 ili 220?) i mijenja razmjere
  ekrana koji **nijedna brana ne mjeri** — `phone-gate` landscape mjeri na 852 px, gdje donja
  traka ne postoji. Migracijska cigla seli jezik, ne izgled. Brojke iz ove tablice su upravo ono
  što je spec §11.1 tražio da se pribavi „s izmjerenim brojkama, ne prije".

- **✅ LEONOVA PRESUDA (2026-08-30): *„Oke nije toliki problem"*.** Ostaje otvoren **svjesno**, ne
  zaboravljeno. Ne popravlja se ni u C5a/2 ni prije C5a/4; brojke iz tablice gore su ono što je
  spec §11.1 tražio da postoji **prije** odluke, i sada postoje.

- **Lekcija (ista obitelj kao C5a/1 ③):** **pravilo koje ne zna za tuđu os tiho presuđuje i o
  njoj.** Upit po ŠIRINI i vrsti pokazivača pobijedio je dva upita po ORIJENTACIJI samo zato što
  je napisan kasnije. Redoslijed datoteka je time postao skrivena politika.


---

## Riješeni / Lekcije

### BUG-053 — Novi hrvatski program dobio bi ENGLESKO sučelje: jezik je bio zakucan na id jednog programa

- Status: ✅ **riješen 2026-11-14** (prije nego je korisnik išta vidio; na produkciji 15.11., `d8930c0`) · Težina: **srednji** ·
  Našao: čitanje koda pri dodavanju programa MOR.
- **Uzrok:** `js/i18n.js` je imao `const HR_PROGRAM = 'hospitality-management-hr'` i hrvatsko sučelje predlagao samo
  za predmete tog programa. Svaki drugi hrvatski program (MOR) bez izbora jezika otvarao bi se na engleskom.
- **Rješenje:** program u katalogu nosi `lang: 'hr'`, `SokratCatalog.uiLangOf(s)` vraća jezik programa, i18n pita
  katalog. Brana `tests/unit/program-lang.test.js`: nabraja predmete IZ kataloga (ne rukom), ispisuje koliko ih je
  dotaknula, i provjerava da `i18n.js` ne sadrži nijedan id programa — **pada na starom kodu**.
- **Lekcija:** podatak o programu (jezik) živi u katalogu, ne u kodu koji ga koristi — inače svaki novi program tiho
  nasljeđuje pretpostavku napisanu za prvi.

> **BUG-047…051 (2026-09-12)** su pet nalaza jedne **vanjske recenzije repozitorija** koju je Leon donio; svih
> pet je potvrđeno u kodu prije popravka, nijedan nije bio zapisan. Grana `fix/napredak-pouzdanost`, svaki
> popravak test-prvo (crveno na `main`-u, zeleno poslije). ⚠️ BUG-045/046 žive na parkiranoj grani
> `feat/tinder-kadar` — brojevi ovdje su preskočeni da se ne sudare.

### BUG-051 — Odbijeni paket ostaje zapamćen: nakon pada mreže `paket()` vraća staru grešku bez ijednog zahtjeva

- Status: ✅ **riješen 2026-09-12** (N5) · Težina: **srednji** · Našao: vanjska recenzija.
- **Opis.** Mreža otkaže usred otvaranja lekcije → poruka „ne mogu učitati". Mreža se vrati, korisnik opet
  otvori lekciju → ista poruka, bez ijednog zahtjeva. Pomaže samo osvježavanje stranice.
- **Uzrok.** `ubaci()` je pri grešci brisao svoj URL iz `uTijeku` (pa bi pojedinačna skripta smjela ponovno),
  ali `paketi[ime]` je držao ODBIJENO obećanje — idempotencija „drugi poziv vraća isto obećanje" vrijedila je
  i za pad.
- **Rješenje.** Pad briše `paketi[ime]` (samo ako je to još isto obećanje). `tests/unit/loader-retry.test.js`:
  lažni `document` broji koliko je puta stvoren `<script>` za isti paket — pad → 2, uspjeh → 1.
- **Lekcija.** Keširanje obećanja kešira i njegov neuspjeh. Idempotentno je smjelo biti samo ono što je uspjelo.

### BUG-050 — Odjava ostavlja napredak, sljedeća prijava ga spaja u KOJI GOD račun

- Status: ✅ **riješen 2026-09-12** (N4) · Težina: **visok** (zajedničko računalo: B trajno nasljeđuje A-ovo
  učenje, u svoj oblak) · Našao: vanjska recenzija (simulacijom).
- **Opis.** A uči prijavljen, odjavi se (toast: *„Progress stays on this device"*). B se prijavi na istom
  pregledniku → `pullAndMerge` spoji A-ove lokalne ključeve s B-ovim oblakom i pošalje gore.
- **Uzrok.** Lokalni napredak nije imao pojam vlasnika; sync je spajao „što je lokalno" s „tko je prijavljen".
- **Rješenje (pravilo, Leon 12.09.).** Lokalni napredak pripada računu koji ga je ZADNJI sinkronizirao
  (`sokrat-progress-owner`, nije među `watchedKeys` → nikad u oblak). Ista osoba natrag → spaja se kao dosad;
  **drugi račun → lokalno se briše prije pulla**; gost bez ijednog računa → spaja se u prvi račun. Tri
  tvrdnje u `cloud-sync.test.js`.
- **Lekcija.** „Offline-first" bez vlasnika podataka je „tko god sjedne prvi". Obećanje toasta i dalje vrijedi —
  do trenutka kad netko drugi sjedne.

### BUG-049 — Pali prvi push (u pullu) se nikad ne ponovi, a „sinkronizirano" se ispiše

- Status: ✅ **riješen 2026-09-12** (N3) · Težina: **visok** (tih gubitak) · Našao: vanjska recenzija.
- **Opis.** Prijava na lošoj mreži: pull prođe, spojeno stanje se pokuša poslati, upsert padne. Profil piše
  „sinkronizirano u HH:MM", a ključ nikad ne ode gore — ni u sljedećim intervalima.
- **Uzrok.** `pullAndMerge` je pisao `snapshot[key]` PRIJE upserta i zvao `markSynced()` bez obzira na ishod;
  `collectChanged` uspoređuje s `snapshot`-om pa ključ više „nije promijenjen". P4 (POLICA) je isti kvar
  zatvorio u `pushChanges`, a pull ga je imao na svoj način — test je štitio jedan ulaz od dva.
- **Rješenje.** Ključ bez razlike prema oblaku dobiva snapshot odmah; ključ koji ide gore tek kad upsert
  prođe; `markSynced()` samo kad jest. Tvrdnja „PAD SLANJA U PULLU" u `cloud-sync.test.js`.
- **Lekcija.** Kad se isti kvar zatvori na jednom ulazu, potraži DRUGI ulaz u isto stanje — `snapshot` su
  pisala dva mjesta, test je čuvao jedno.

### BUG-048 — Spajanje napretka gubi kvizove: nizovi bez stringova → „pobjeđuje dulje", i test to tvrdi

- Status: ✅ **riješen 2026-09-12** (N2) · Težina: **visok** · Našao: vanjska recenzija.
- **Opis.** Dva uređaja s po jednim kvizom: `[80]` i `[90]` → `[80]`. Rezultat s drugog uređaja nestaje. Isto i
  za `flashcardsLearned` dok je nosio brojeve (BUG-047).
- **Uzrok.** `mergeValues`: unija samo kad su SVI elementi stringovi; inače dulji niz, kod jednake duljine
  lokalni. Test `polja koja nisu stringovi → pobjeđuje DULJE` je to očekivao — zeleno je značilo „gubi kako je
  zapisano".
- **Rješenje.** Multiskup-maksimum po vrijednosti (JSON): svaka vrijednost preživi u onoliko primjeraka koliko
  ih ima strana s više; `[80,80]` ostaje dvaput (skup bi spljoštio); spajanje sa sobom ne raste. Svjesno
  ograničenje: isti rezultat jednom na svakom od dva uređaja stopi se u jedan. Odbijeno: „pokušaji s id-om i
  vremenom" (mijenja oblik u bazi i `quiz.js` za isti dobitak).
- **Lekcija.** Test koji tvrdi rezultat ostari s podacima — svojstvo („ništa ne nestaje") je bilo zapisano
  u susjednom testu, ali samo za stringove. Provjeri koje VRSTE stvarno prolaze kroz funkciju.

### BUG-047 — Naučena kartica se pamti po POZICIJI u promiješanom špilu; napredak po predmetu, špil po lekciji

- Status: ✅ **riješen 2026-09-12** (N1) · Težina: **visok** (broj „naučeno" je bio šum od prvog dana) ·
  Našao: vanjska recenzija; opseg (tri lekcije u istom nizu) nađen pri provjeri.
- **Opis.** `markKnown` gura `cards.index` u `flashcardsLearned`; `initFlashcards` svaki put promiješa. Sutra
  je na poziciji 0 druga kartica, obje se vode kao „0". Napredak je po PREDMETU (`storageKey`), špil po LEKCIJI →
  indeksi midterm-1, midterm-2 i final u istom nizu. Sync-unija je pretpostavljala stringove pa brojeve nije
  ni dohvaćala (BUG-048).
- **Uzrok.** Kartica nikad nije imala identitet u zapisu napretka; schema v2 id-evi (U2a) su dodani za
  editor, ne za napredak — i **1 175 od 5 737 kartica ih nema** (sedam HR predmeta + `accounting` M2/Final).
- **Rješenje.** `cardIdentity()` u `flashcards.js`: `card.id` kad postoji, inače FNV-1a otisak
  `kategorija|pitanje` (stabilan dok se pitanje ne mijenja); uvijek string. `final` = kopija M1⊕M2 → isti id u
  obje lekcije, naučeno u midtermu vrijedi u finalu. Stari brojevi ispadaju u `loadProgress` i pri prvom upisu
  (upsert piše cijeli redak → i iz oblaka); brojka po lekciji = presjek sa špilom; profil broji samo stringove.
  `tests/unit/flashcard-identity.test.js`, 6 tvrdnji.
- **Lekcija.** Indeks u promiješanom nizu nije identitet — a „naučeno" koje raste svaki put kad otvoriš
  lekciju izgleda kao napredak, pa nitko ne pita. Zapis koji sinkronizacija ne razumije (brojevi u nizu za
  stringove) je drugi kvar iz istog uzroka.

### BUG-045 — Skinut predmet se offline otvori PRAZAN: gradivo ostaje neučitano iako su datoteke u kešu

- Status: ✅ **POPRAVLJEN 2026-09-06** (voditelj, isti dan; nađen usput u F1/13, ondje nije popravljen jer
  dira SW/policu, ne kartice) · Težina: **visok** — pogađa jedini scenarij zbog kojeg polica postoji ·
  Našao: **brana koja je pala tek kad je F1/13 maknuo fikciju** (v. Lekcija).

- **Opis / izmjereno** (sonda, Chromium iPhone-SE-375, `statistics`, 2026-09-06): predmet se skine
  (`data-offline-state="ready"`), mreža se ugasi, pa se otvori lekcija:

  | put | `isSubjectContentLoaded` | `AppState.cards.deck` | što piše na kartici |
  |---|---|---|---|
  | offline, lekcija otvorena PRVI put (hladna navigacija) | **false** i poslije **30 s** | **0** | „No flashcards available for this lesson." |
  | lekcija otvorena dok mreža radi, pa mreža ugašena | true | **61** | pravo pitanje |

  Datoteke JESU u kešu — prva tvrdnja istog speca (`⛔ KRITERIJ FAZE`) to dokazuje tako što sama
  pozove `SokratContent.loadLesson(...)` i dobije gradivo. Ne učita ga dakle **aplikacija na svom
  putu**, iako keš ima sve.

- **Reprodukcija:** skini predmet na polici → zrakoplovni način → otvori `#/subject/<id>/<lekcija>`
  → bilo koji način učenja je prazan.

- **Uzrok (izmjeren, ne pretpostavljen):** NE dual-read. **`sw.js` nikad nije spremao runtime assete.** U `spremi()` je
  `res.clone()` stajao unutar `.then((c) => c.put(req, res.clone()))` — a dok `caches.open()` čeka, `respondWith` je odgovor već
  predao stranici i ona mu je potrošila tijelo, pa je klon bacao `TypeError: Response body is already used`. Pad je gutao
  `.catch(() => {})`. Posljedica od F3 3A: u `sokrat-cache-*` je stajao **samo precache s instalacije** (shell, CSS, manifest);
  nijedna skripta, ni zagrijani paket načina učenja (`SokratLoad.zagrij` je time bio no-op). „Offline radi" je značilo „HTTP-keš
  preglednika još drži datoteke" — Chromium ga drži, iOS izbacuje → na iPhoneu je skinut predmet imao gradivo na polici, ali
  `js/flashcards.js` & co. nisu imali odakle doći → `SokratLoad.paket('study')` pada prije nego loader išta učita, toast
  „Could not load", špil 0. Isti kasni klon bio je i u navigacijskom putu (shell), ali njega je spašavao precache.
  Dokaz: presretanje u ŽIVOM SW-u (`sw.evaluate`) — `bodyUsed=true` u trenutku klona, `put` nikad; s klonom odmah `put OK`.
  U headless Chromiumu se kvar NIJE vidio ni s hladnim startom, dok HTTP-keš nije isključen (CDP `Network.setCacheDisabled`).
- **Popravak:** ① `sw.js` — klon sinkrono PRIJE `caches.open` (u `spremi()` i u navigaciji); ② `offline-store.js` —
  `download()` piše „ready" TEK kad `zagrijNacineUcenja()` završi (dotad fire-and-forget: potvrda je stizala dok su se
  skripte još skidale); ③ `zagrijPoslijeDeploya()` — novi SW briše stari runtime keš, polica preživi, paket ne → pri startu,
  JEDNOM po verziji (`localStorage sokrat-offline-warm-v`), ponovno zagrij paket za sve s police.
- **Brane:** `tests/sw.spec.js` „SW stvarno spremi skriptu koju stranica zatraži" (mjeri KEŠ, ne dojam; obrnuto na starom
  `sw.js` = crveno) · `tests/offline-study.spec.js` „⛔ BUG-045: hladno bez mreže i BEZ HTTP-keša" (nova stranica + CDP
  cache disabled; obrnuto = špil 0) · `tests/unit/offline-store.test.js` +3 (ready čeka zagrijavanje · pad zagrijavanja ne
  ruši skidanje · zagrij poslije deploya jednom po verziji).

- **Druga lekcija (voditelj):** `.catch(() => {})` na putu koji „ne smije srušiti odgovor" sakrio je da SW **tri tjedna** ne
  radi ono zbog čega postoji — a brane su bile zelene jer su mjerile ISHOD (stranica se otvori offline) koji je davao HTTP-keš
  preglednika, ne SW. Brana mora mjeriti MEHANIZAM koji tvrdi (što je u SW-kešu), ili isključiti sve druge putove do istog
  ishoda (HTTP-keš). Isti razred kao BUG-023: „zeleno lokalno nije zeleno".
- **Zašto je ovoliko dugo bio nevidljiv (LEKCIJA):** tvrdnja P4 (`napredak stečen BEZ MREŽE stvarno
  završi na uređaju`) klikala je ✓ i čitala `localStorage`. Do F1/13 je taj gumb bio vezan **ravno
  na `markKnown`**, koji upisuje `cards.index` **i kad špila nema** — pa je test bio zelen nad
  praznom karticom, mjereći da je *nešto* zapisano, a ne da je zapisan napredak. F1/13 je sud
  ograničio na neprazan špil (`sudi()`), fikcija je pala, i tek tada se vidjelo da offline nema
  gradiva. **Tvrdnja koja ne provjeri PREDUVJET svoje radnje mjeri vlastiti nusprodukt** — zato P4
  od sada tvrdi `deck.length > 0` prije nego išta klikne.

### BUG-046 — Pilula kategorije na obojenoj kartici pada AA (3,31–4,28), a a11y-brana je to čitala kao šutnju

- Status: ✅ **POPRAVLJEN 2026-09-08** na grani `feat/tinder-kadar` (**na produkciji kvar i dalje stoji** dok
  Leon ne odluči o deployu) · Težina: **srednji** (čitljivost, WCAG AA, svaka obojena kartica u katalogu) ·
  Našao: istraga crvenog CI-ja koji je dan ranije **krivo pripisan** drugoj cigli.

- **Opis / izmjereno:** `.card-category` crta podlogu kao `color-mix(in srgb, currentColor 20%, transparent)` —
  dakle 20 % ISTE tinte kojom je i tekst u piluli. Na plohi bez boje je to bezopasno; na **punoj ispuni akcenta**
  (C2/M3b) tamna tinta zatamni podlogu **ispod tamnog teksta**:

  | akcent | pilula | omjer (treba 4,5) |
  |---|---|---|
  | `#6366f1` | `#4f52c1` | **3,31** |
  | `#8b5cf6` | `#6f4ac5` | **3,46** (axe na živoj stranici) |
  | `#ec4899` | `#bd3a7a` | 4,05 (axe na živoj stranici) |
  | `#16a34a` | `#12823b` | 4,28 |

  Kroz cijelo gradivo pada **11 od 20 boja**. Vrijedi i na stolnom (pravilo nije pod `dodir`).

- **Zašto brana nije pisnula:** axe na produkciji na `#cardCategory` vraća `incomplete` s porukom *„background
  color could not be determined because it is overlapped by another element"* (`bgOverlap`) — naličje u
  `preserve-3d` prekriva lice u hit-testu. Gate sudi po **violationima**, pa je „ne mogu izmjeriti" pročitao kao
  „nema nalaza". Na produkciji su ondje **četiri** takva elementa: tekst kartice nikad nije bio izmjeren.

- **Kako je izašao na vidjelo:** F1/12 ④/⑤ karticu u miru poravnaju (`transform-style: flat`, `perspective: none`)
  jer iOS inače ne dovodi dodir do skrolera — i time maknu zaklon. Axe odjednom mjeri i pada. Zato je CI pocrvenio
  na `fb49d4d` i zato je 07.09. **krivo pripisan ⑦** (fiksirano tijelo).

- **Zašto pada nasumično:** `initFlashcards()` miješa špil bez sjemena; 24 od 56 kartica marketinga M1 nosi boju
  koja pada = **42,9 % pokretanja**. Izmjereno: grana **3 pada / 6**, produkcija **12/12 zeleno** (isti test).

- **Rješenje:** pilula miješa **SUPROTNU** tintu — `[data-ink="dark"]` → `--color-on-tint-light`, `[data-ink="light"]`
  → `--color-on-tint-dark`. Pod tamnom tintom pilula posvijetli, pod svijetlom potamni; najgori omjer kroz gradivo
  **6,61**, nijedna boja ne pada. Kartica bez boje ostaje na `currentColor` (fallback-ugovor M3b).
  Brana: `tests/unit/card-tint-contrast.test.js` (10 tvrdnji, čita CSS/tokene/prag/boje umjesto da ih prepisuje;
  obrnuto = 2 crvene koje imenuju 9 boja). A11y-suita **20/20 u 10 pokretanja**.

- **Lekcija ①:** *`incomplete` nije prolaz.* Brana koja sudi samo po nalazima čita „ne mogu izmjeriti" kao „nema
  što mjeriti" — isti razred propusta zbog kojeg u `check-contrast.js` postoji `parseColor` (prazan rezultat koji
  znači „ne znam pročitati" ne smije se tumačiti kao „nema što mjeriti").
- **Lekcija ②:** *popravak koji nešto otkrije nije uzrok onoga što je otkrio.* Crveni CI je bio pripisan zadnjem
  commitu **bez ijednog mjerenja**; protučinjenični pokus (isti test na produkciji) oborio je to u dvije minute.
- **Lekcija ③:** brana koja ovisi o **nasumičnom** ulazu (miješan špil) nije brana nego kocka — ista činjenica
  mora imati determinističku provjeru izvan preglednika.

### BUG-044 — Ljepljivi hover: poslije dodira koji mijenja rutu, gumb pod prstom svijetli a nije dotaknut

- Status: ✅ **riješen 2026-09-05** — ① dodir (F1/8 ①; Leon na iPhoneu: *„Ne svijetli, odlično"*) + ② miš
  (F1/8 ②; `hover-probe --profil=prelaz` mirno 2/2) · Težina: **visok** (Leon: *„jako naporno"*, *„od
  početka"*) · Našao: Leon na iPhoneu.
- **Opis.** Dodir na karticu promijeni rutu; WebKit (svaki preglednik na iPhoneu) zadrži `:hover` na
  onome što se sad nalazi pod prstom — nova kartica ima rub `brand-500`, pomak i sjenu, i ne prolazi ni
  nakon 3 s. Na mišu isto: nova kartica pod nepomičnim pokazivačem odmah je `:hover`.
- **Uzrok.** 130 `:hover` pravila (142 selektora) vrijedilo je i na uređajima BEZ hovera; presedan koji
  to rješava postojao je za tri gumba (`policies.css:12`), za ostalih 138 nije. Na mišu je uzrok sam
  preglednik: hover se računa po položaju pokazivača, ne po pokretu.
- **Rješenje ①.** `scripts/hover-css.js` u `build:css`: svako `:hover` pravilo pod `@media (hover: hover)`,
  na istom mjestu (medij ne mijenja ni redoslijed ni specifičnost); lightningcss parsira, tekst se
  prepisuje. Brana `check:hover`; sonda `scripts/hover-probe.js` (WebKit dodir: ljepljivo 2/2 → mirno
  2/2; miš: 0 razlika na 38 elemenata). **Leon na iPhoneu, preview `92269c2`: *„Ne svijetli, odlično."***
- **Rješenje ②.** `pauzirajHover()` (`js/utils.js`) stavi `data-hover-paused` na `<html>` kad se mijenja ono
  što je pod mišem — iz `navigateTo` **i `browseNaRazinu`** (browse-prelazi fakultet → smjer → godina ne idu
  kroz `navigateTo`; plan je to previdio, sonda ga je našla) — a prvi `pointermove` ga skine (`mousemove` ne:
  dodir ga šalje uz klik). Isti prolaz `hover-css.js` svakom hover-selektoru doda
  `:where(:root:not([data-hover-paused]))` (nula specifičnosti; 142/142, i onima već pod hover-medijem);
  `check:hover` traži prefiks. Dokazi: `hover-probe --profil=prelaz` ljepljivo 2/2 → mirno 2/2 + naoružano 2/2
  · miš `--usporedi` 0 razlika · css:diff 7 161 usporedbi 0 razlika · `tests/unit/hover-arm.test.js` 28 tvrdnji.
- **Lekcija.** Pravilo koje vrijedi „svugdje" vrijedi i tamo gdje mu stanje ne postoji; sposobnost
  (`hover`) se pita medijem, ne pretpostavlja. Kad alat ne može vratiti stablo, neka ga samo čita —
  prepis teksta po koordinatama parsera je manji zahvat od ponovne serijalizacije svega. I: popravak koji
  gađa ruter promaši svaki prelazak koji mijenja sadržaj bez promjene stranice — sonda mora mjeriti
  korisnikov scenarij, ne funkciju za koju misliš da ga nosi.

### BUG-043 — Zoom na dodir: zaštita je stajala iza njuškanja motora koje nijedna brana ne vidi, a prijavljena brana mjerila je telefon s mišem

- Status: ✅ **riješen** (2026-09-05, F1/10) · Težina: **visok** (Leon: *„još jedan veliki bug"* —
  stranica se na iPhoneu zumira i ne vraća) · Našao: **Leon na iPhoneu**, ne brana.
- **Opis.** *„Kada se više puta takne na jedno mjesto može se zoomat."* Dva mehanizma: ① iOS Safari
  pri fokusu polja s izračunatim fontom **< 16 px** zumira stranicu i ne vraća je — prijava
  (`.auth-modal__input`, 0,95rem = **15,2 px**, deset polja) i pretraga kataloga (`.cat-search-input`,
  0,9rem = **14,4 px**); ② Safarijev **dvostruki dodir** zumira gdje god `touch-action` to dopušta.
- **Uzrok — i zašto nijedna brana nije vidjela.** Za ① je u `css/variables.css` **već stajalo**
  pravilo `@supports (-webkit-touch-callout: none) { input, select, textarea { font-size: 16px
  !important } }`. To je **njuškanje motora**, ne sposobnosti: `CSS.supports('-webkit-touch-callout',
  'none')` je **false u Chromiumu i u Playwrightovom WebKitu** — dakle u SVAKOM motoru kojim mjerimo.
  Pravilo je bilo nevidljivo svakoj brani, a je li ga iPhone doista primjenjivao nije mogao reći nitko;
  Leonov nalaz kaže da zoom postoji. Za ② je repo držao `touch-action: manipulation` na dva mjesta
  (`.flashcard`, slijepa karta), a nigdje drugdje. **Drugo sljepilo, otkriveno novom branom:**
  `tests/phone.authed.spec.js` je otvarao kontekst samo s `viewport` — bez `hasTouch`/`isMobile` —
  pa je „telefon" iza prijave imao **miš** kao pokazivač: nijedan `(pointer: coarse)`/`(hover: none)`
  upit ondje nije bio istinit. Izmjereno: `pointer: coarse` pali **`hasTouch`**; `isMobile` sam ne.
- **Rješenje.** ① `@media (pointer: coarse) { :is(input, select, textarea):not([type="checkbox"]):not([type="radio"]) { font-size: 16px } }`
  u resetu — sposobnost umjesto njuškanja, specifičnost 0,2,1 umjesto `!important`; staro pravilo
  obrisano. ② `touch-action: manipulation` na `*` (reset) i u `css/legal.css` (stranice bez bundlea);
  dva lokalna primjerka maknuta (ADR-027). ③ **Tvrdnja ⑨** u `tests/helpers/phone-gate.js`, obje
  suite: nijedno tekstualno polje u DOM-u ispod 16 px — **i skrivena**, jer je zatvoreni modal prijave
  sutrašnje dotaknuto polje. ④ `tests/unit/touch-zoom.test.js` čita BUNDLE. ⑤ Prijavljena brana dobila
  isti telefon kao javna (`isMobile` + `hasTouch` + `deviceScaleFactor: 3`).
- **Provjera.** Obrnuto na STAROM bundleu: ⑨ = 11 polja × 13 ekrana × 4 širine crveno, unit-test 6/9
  crveno; s popravkom 0 i 9/9. Sonda `.jank/probes/polja-sva.js` u oba motora: od 195 polja točno 11
  promijenjeno, sve na 16 px, 52 netaknuta. Prijavljena suita 12/12 bez novih nalaza u ①–⑧.
  Dvostruki dodir **nije mjerljiv u headlessu** (24 mjerenja, `visualViewport.scale` uvijek 1 — gestu
  izvodi Safarijev UI-proces) → Leon na iPhoneu.
- **➕ Isti dan navečer (F1/11, ADR-034):** Leon je presudio da se stranica **uopće** ne smije zumirati, pa je
  `touch-action: manipulation` iz ② zamijenjen s **`pan-x pan-y`** (gasi i štipanje) uz metu `user-scalable=no,
  maximum-scale=1` na 6 stranica; `touch-zoom.test.js` prepisan (35 tvrdnji). Ovaj zapis opisuje stanje F1/10.
  **Leon na iPhoneu (kasno navečer):** dodir u polje i dvostruki dodir ✅ potvrđeno; **štipanje** ni meta ni `touch-action`
  nisu držali → `js/no-zoom.js` (F1/11 ②, `gesturestart` + `touchmove` `scale`, `passive: false`). Presuda opet iPhone.
- **Lekcija.** **Pravilo iza njuškanja motora je pravilo koje nijedna brana ne može izmjeriti** — a
  nemjerljivo pravilo je vjera, ne zaštita. Pravilo po SPOSOBNOSTI (`pointer`, `hover`) je istinito i u
  emulaciji, pa ga brana može obrnuto provjeriti. Drugo lice: **brana koja emulira telefon bez prsta
  mjeri uređaj koji ne postoji** — i to je isti razred kao „ruta koju brana ne imenuje je ruta koju ne
  vidi" (TESTING.md): nova tvrdnja je vrijedila i zato što je razotkrila kontekst stare.

### BUG-042 — Kolačić-traka je oborila CI kontrastom koji na ekranu ne postoji (treći put ista utrka)

- Status: ✅ **riješen** (2026-08-31) · Težina: **srednji** (lažni crveni CI, ne kvar proizvoda) ·
  Našao: CI job „Lint + verify + tests" na `feat/c5a-modovi`; lokalno zeleno u 533/533
- **Opis.** `tests/a11y.spec.js:70` (stranica lekcija) pao je na CI-ju s tri `serious`
  color-contrast nalaza, a nijedan nije bio na kontroli koju taj test čuva:
  `a[data-i18n="cookie.privacy"]` **4.05**, `#cookieReject` **3.54**, `#cookieAccept` **4.05**.
  Isti tokeni na punoj neprozirnosti daju **6.35 / 5.67 / 6.35** — dakle prolaz s rezervom.
- **Uzrok.** `.cookie-banner` ulazi animacijom `cookieSlideUp` (0.28 s, `opacity: 0 → 1`), a
  **axe-core u boju uračunava neprozirnost PREDAKA**. Na sporom CI-runneru je uzorkovao traku
  na **78 %** i izmjerio izmiješanu boju. Da je riječ o prozirnosti a ne o paleti dokazuje
  aritmetika: svih **šest** kanala daje istu alfu (0.780–0.787).
  ⚠️ Prozor je uzak u oba smjera — pri `opacity: 0` axe element **preskoči**, a već na 0.83
  (izmjereno lokalno) omjer prijeđe prag. Zato je lokalno bilo zeleno, a CI crven.
- **Zašto je prošlo kroz branu koja to već zna.** `tests/helpers/axe-gate.js` nosi ovu pouku
  zapisanu **dvaput** (2026-08-13 i 2026-08-15) i ima `smiri()` koji je rješava. Ali
  `a11y.spec.js` je uvozio **samo `gateViolations`** i zvao axe izravno — pa je smirivanje
  zaobišao. Prvi sken (redak 76) nije imao **nikakvo** smirivanje, drugi (redak 81) je imao
  točno onu jednokratnu `finish()` inačicu koju helper u komentaru opisuje kao **dokazano
  nedovoljnu**. Znanje je postojalo; nije bilo na putu izvršavanja.
- **Rješenje.** ① Sva mjerenja u `a11y.spec.js` idu kroz `skeniraj()` (svih 6 testova, ne samo
  pali — ostali su prolazili slučajno, jer `waitForTimeout(400)` > 280 ms animacije).
  ② `smiri()` više **ne nastavlja tiho**: ako se nakon 6 pokušaja + 250 ms neka **konačna**
  animacija još vrti, baca iznimku s njezinim imenom. ③ `tests/unit/axe-gate-usage.test.js` —
  strukturna brana koja čita s diska svaki `tests/a11y*.spec.js` i traži da nijedan ne skenira
  mimo helpera (uz obrnutu provjeru na kodu koji je kvar pustio).
- **Provjera.** Traka zamrznuta na `opacity: 0.78` reproducira **točno** CI-jeva tri nalaza i
  ista tri omjera; na punoj neprozirnosti ih je nula. Nakon popravka, uz fade-in rastegnut na
  **30 s** (107× gore od CI-ja), traka je u trenutku mjerenja na `opacity: 1` i nalaza nema.
- **Lekcija.** **Pouka zapisana u helperu čuva samo one koji helper zovu.** Tri puta isti kvar,
  tri puta popravak na jednom mjestu — a treći je put prošao kroz spec koji je iz tog istog
  helpera uvezao sve osim onoga što ga rješava. Kad se popravak svede na „radi to ovako", uz
  njega ide **brana koja provjerava da se tako i radi**, inače je to bilješka (ADR-027).
  Drugo lice iste pouke: **mjerač koji ne uspije stabilizirati ekran mora pasti, ne izmjeriti
  ga takvog** — to je isti zahtjev koji je faza već postavila `css:diff`-u i `check:contrast:live`-u.

### BUG-040 — Boje teksta u gradivu bile su nevidljive na zadanoj temi, a tri brane su to propustile

- Status: ✅ **riješen** (2026-08-31, C5b/0) · Težina: **visok** — pogađa čitljivost sadržaja ·
  Našao: priprema za C5b/1, mjerenjem tvrdnje koju je `palette-breakdown` već iznosio
- **Opis.** 11 zakucanih boja teksta (`.lb-color-*` ×8 u `learn-blocks.css`, `.ex-tacc-dr/-cr` u
  `exercises.css`, `.katex-error` u `math.css`) pisano je za tamnu podlogu. Zadana tema je od C3
  svijetla. Izmjereno kroz sve teme i sve tri plohe: **165 usporedbi, 103 ispod AA** —
  `.lb-color-amber` **1.67** na bijelom, `.ex-tacc-dr` 1.80, `.katex-error` 2.78. U `chalk`/`mint`
  sve prolaze (4.4–10.7), pa je kvar bio **nevidljiv onome tko gleda tamnu temu**.
- **Reprodukcija.** Zadana tema (`academic`) → obojen tekst u bloku gradiva, ili T-konta u vježbi
  računovodstva nakon upisa stavke, ili formula s greškom. Tekst se stapa s plohom.
- **Uzrok.** Datoteke su starije od odluke da zadana tema bude svijetla, a nijedna brana ih nije
  mogla vidjeti — **iz tri različita razloga**:
  ① `check:palette` prepoznaje fatalno **samo kad su boja i pozadina u ISTOM pravilu**. Tekst bez
  vlastite pozadine nasljeđuje plohu, pa ga klasifikator ne može upariti i svrsta ga u „stara =
  čitljivo". Slijepa točka mu je time **najčešći slučaj koji postoji: obojen tekst**.
  ② `check:contrast` mjeri **vrijednosti tokena**, ne njihovu upotrebu — pravila su čitala zakucani
  hex, pa je token bio posve nevažan.
  ③ `check:contrast:live` mjeri ekran, ali je obilazio **samo `te2`**, koji nema ni `exercises` ni
  `blind-map`; te dvije plohe nikad nisu bile izmjerene.
- **Rješenje.** 8 tinti autora postalo je tokeni `--color-ink-<ton>` u svih 5 blokova tema
  (vrijednosti **izračunate**: zadržan ton, pomaknuta svjetloća do ≥ 5.0:1, zasićenost ≤ 75 % na
  svijetlim temama). Tokeni su ušli u `AS_TEXT` (`check:contrast` **238 → 358** provjera),
  `check:contrast:live` je dobio dvije nove rute (**11 → 13**), a `learn-blocks.css` je dobio
  vlastiti test (`tests/learn-blocks-contrast.spec.js`) jer ga kataloška ruta ne iscrtava.
- **Lekcija.** **Brana koja mjeri DEFINICIJU ne dokazuje UPOTREBU, a brana koja mjeri ekran ne
  dokazuje ništa o ekranu koji ne posjeti.** Tri zelena gatea nisu tri potvrde nego tri različita
  načina da se ne gleda. Kad se pita „je li ovo pokriveno", pitanje nije *postoji li brana* nego
  *bi li pala da je tvrdnja lažna* — što se provjerava samo tako da se stara vrijednost vrati i
  vidi pada li (ovdje: **16 od 32** mjerenja).

### BUG-041 — `var()` s fallbackom izgledao je kao tematiziranost, a varijabla nije postojala

- Status: ✅ **riješen** za dvije od tri pojave (2026-08-31, C5b/0) · Težina: **srednji** ·
  Našao: `check:contrast:live` odmah po proširenju obilaska na `blind-map`
- **Opis.** `.map-diff-btn` je imao `background: var(--card-bg, #fff)`, a **`--card-bg` nije
  definiran nigdje u `css/`** → uvijek je pobjeđivao zakucani `#fff`. Tekst je pritom bio
  tematiziran, pa je u `chalk`/`mint` ispadala svijetla tinta na bijeloj plohi: **1.43**.
  Ista mehanika u `learn-blocks.css`: `background: var(--grad, linear-gradient(…))` s `color:#fff`
  — `--grad` također ne postoji, i to je bilo jedno od 11 fatalnih pravila palete.
- **Uzrok.** `var(--x, fallback)` **izgleda** kao da poštuje temu. Ako `--x` nikad nije definiran,
  to je zakucana vrijednost s ukrasom — i to takva koju pretraživanje po `#hex` teže nalazi jer je
  sakrivena iza imena varijable.
- **Rješenje.** `--card-bg` → `var(--color-surface-1)`; `--grad` → puna ispuna `--color-brand-500`
  uz `--color-on-brand` (ADR-032). **`--border-color` (11 upotreba) je tada ostavljen svjesno**, uz obrazloženje
  „fallback je poluproziran" — **koje je vrijedilo za 1 od 11**: deset ih je nosilo pun tamni
  `#334155` (izmjereno u MREŽI B1). **✅ Riješen 2026-08-31 (MREŽA B1):** svih 11 → postojeći
  `var(--border)`, a razred čuva nova brana `check:tokens` (u preflightu).
- **Lekcija.** **Prije nego `var()` shvatiš kao tematiziranost, provjeri da varijabla postoji.**
  Prebrojano u ovom projektu: tri se koriste a nijedna nije definirana. Brzina provjere:
  usporedi broj definicija i broj upotreba po imenu.

> **⬇️ BUG-001 … BUG-038 (riješeni do 2026-08-30) su u [BUGS_ARCHIVE.md](./BUGS_ARCHIVE.md)** — cijeli zapisi,
> s lekcijama. Ovdje ostaju aktivni bugovi i oni riješeni od 2026-08-31 (faza redizajna nadalje).
> Kad riješeni bug „ostari" (faza mu je zatvorena i arhivirana), seli se **cijeli**, ne skraćuje se.

### Predložak (kopiraj za novi bug)
```
### BUG-001 — <kratak naslov>
- Status: 🔴 otvoren
- Težina: srednji
- Datum: 2026-06-01
- Opis:
- Reprodukcija:
- Uzrok:
- Rješenje:
- Lekcija (kako spriječiti ubuduće):
```
