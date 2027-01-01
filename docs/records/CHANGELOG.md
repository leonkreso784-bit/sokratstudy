# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/) · Verzioniranje: [SemVer](https://semver.org/).
Tekuća live verzija je 2.x. Platformska pregradnja (Faza 0+) vodi prema 3.0.0.

## [Unreleased] — rad u tijeku (cilj: 3.0.0)

- **📱 Mali telefon položen vodoravno (PR #115, na produkciji 31.12., token `20261231170949`)** — banner za kolačiće je nizak, donji gumbi nisu ispod izreza, a „+ Novo" u
  „Mojim materijalima" dohvatljiv je bez skrola. Zaslon 568×320 sad je u mobilnoj brani. U mreži uz to i naslovnica, Zajednica i profil korisnika.

- **🔌 API može na Supabase, a čitač PDF-ova se više ne zaglavi (PR #113 i #114, u `main`-u 31.12.)** — uživo se ništa ne mijenja: API i dalje koristi Neon, a selidba je zasebna odluka.

- **🧭 Na sporoj mreži više se ne pokaže krivo gradivo (BUG-064, BUG-070, PR #127, na produkciji 31.12., token `20261231115018`)** — lekcija koja zakasni ne pregazi ono što je
  korisnik u međuvremenu otvorio ili dodirnuo, a poveznica na osobni materijal ne vraća onoga tko je otišao drugamo.

- **📐 Formula više ne širi stranicu na telefonu (BUG-065)** — hrvatski predmeti s formulama (matematika, makroekonomija) više se ne pomiču vodoravno.

- **📊 Dodir donjeg taba broji se jednom (BUG-063)** — dotad je svaka otvorena lekcija dodala još jedno brojanje, pa mobilne brojke učenja u GA-u poslije
  objave padaju. To je ispravak, ne pad korištenja.

- **📄 Pravila privatnosti kažu koliko čuvamo sigurnosne kopije** (najviše 8 tjedana, šifrirano). `check:cdn:live` zna provjeriti i vlastitu kopiju DOMPurifyja.

- **🛡️ Mreža: povlačenje više nije izlaz iz moderacije (BUG-069, grana `fix/mreza-moderacija`)** — prijavljen rezultat igre može se ukloniti i kad ga je autor
  povukao, a dok prijava čeka ne može se objaviti opet. Prekidač zatvara i popis obavijesti. Baza samo na STAGINGU.

- **🚀 Prijava se više ne gubi kad je zadnja stranica bila lekcija (BUG-068, PR #124, na produkciji 31.12., token `20261231005550`)** — povratak s Googlea i poveznica iz maila
  prijave korisnika bez obzira na to gdje je zadnje bio, a greška s Googlea se vidi.

- **🧰 Lokalni poslužitelj za testove ne daje datoteke koje počinju točkom** i ne ruši se na neispravnoj adresi. Brana: `tests/unit/static-server.test.js`.

- **📚 Ispravci gradiva 1. godine u bazi na produkciji (31.12., bez objave koda)** — šest predmeta u oba hrvatska smjera; među ostalim kviz iz menadžmenta s dva ista odgovora
  i engleski naslovi u Prometu. Popis: PR #123.

- **🚀 Spajanje AI-ja radi i kad jsDelivr zakaže (PR #108, na produkciji 28.12., token `20261227235159`)** — stranica odobrenja ima istu rezervu za `supabase-js` kao prijava
  (PR #105). Preneseno iz mreže (PR #102), samo rezerva.

- **🚀 404 za `.js` i `.css` više se ne pamti (BUG-067, PR #106, na produkciji 27.12., `main` = `a10e5ae1`)** — godinu dana pamte se samo datoteke koje postoje. Zaglavlja su u
  `vercel.json` prešla iz `headers` u `routes`; na postojećim adresama ostaju ista.

- **🚀 Prijava radi i kad jsDelivr zakaže (PR #105, na produkciji 27.12., token `20261227215116`)** — ako vanjski `supabase-js` ne stigne ili kasni 4 s, učita se ista datoteka
  s naše adrese (`vendor/`, isti SRI). Preneseno iz mreže (PR #100), bez jezika gradiva.

- **🚀 Spora baza više ne drži lekciju (BUG-066, PR #103, na produkciji 27.12., `main` = `237f62a0`, token `20261227204543`)** — ako baza ne počne odgovarati za 3 s, lekcija se otvori iz datoteka. Preuzimanje
  koje je krenulo ne prekida se, pa se na slaboj vezi ništa ne skida dvaput.

- **🚀 2026-12-27 — Najava izmjena uvjeta na PRODUKCIJI** (PR #98, `5af4bdd9`, token `20261227172843`; Leonov izričit OK). Novi uvjeti vrijede od
  18. siječnja 2027. Provjereno na živoj stranici na oba jezika: početna, uvjeti, privatnost i `izmjene-uvjeta.html`, bez grešaka.
- **🚀 2026-12-27 — Izbor u igri i Edge funkcije na PRODUKCIJI** (PR #91, `9c7a2666`, token `20261227000723`, i prije njega PR #90; Leonov
  izričit OK za svaki). Na živoj stranici provjereni miš, strelice i Alt+strelica, bez grešaka.

- **⌨️ Izbor u igri: tipkovnica i miš (PR-ovi #85, #86, #87, autor Shubham-Mohite7)** — godine se mijenjaju strelicama, Home i End, a fakulteti,
  smjerovi, predmeti, godine i „Natrag" reagiraju na miš i imaju vidljiv fokus. Natpis YouTube videa u gradivu preveden je na hrvatski. Naš dodatak:
  Alt/Ctrl/Cmd + strelica ostaje pregledniku.

- **↩️ Poslije prijave natrag gdje si bio (na grani mreže)** — tko krene na prijavu Googleom, registraciju ili novu lozinku mailom, vrati se na
  stranicu s koje je otišao, a ne na naslovnicu.

- **✉️ Mail kad ti netko odgovori (na grani mreže)** — tko želi, uključi ga u Obavijestima ili uz svoju raspravu ili objavu. Stiže najviše jednom
  dnevno i samo za ono što još nije viđeno; bez tuđeg teksta i imena, s odjavom jednim klikom. Isključeno je dok ga ne uključiš.

- **📚 Početni materijali za pilot (na grani mreže)** — 15 materijala za 1. godinu hotelijerstva, spremnih da ih autori pregledaju i objave pod svojim
  imenom. Ništa još nije objavljeno.

- **📮 Mail kad netko prijavi sadržaj (na grani mreže, baza samo STAGING)** — administrator dobije broj prijava i razloge s poveznicom na red
  prijava, najviše jednom na sat. Prijavljeni tekst i imena ne idu u mail.

- **🔌 Prekidač mreže (na grani mreže)** — administrator jednim izborom prebaci zajednice na „samo čitanje" ili ih zatvori, bez nove objave
  aplikacije. Prijave, povlačenje svojih objava i moderacija rade i tada.

- **💾 Sigurnosna kopija svega (na grani mreže)** — `npm run backup` snima sve tablice, račune i slike, šifrirano i s rokom od 8 tjedana, a
  `npm run backup:proba` dokaže da se iz kopije može obnoviti baza.

- **🌍 Jezik gradiva (PR-ovi #100, #101, #111, na grani mreže)** — na karticama piše na kojem je jeziku gradivo, a predmet i njegova zajednica
  vode na isti predmet na drugom jeziku.

- **🧮 Uređivač formula radi i kad jsDelivr zakaže (PR #109, na grani mreže)** — ista rezerva iz `vendor/` kao za prijavu.

- **💬 „Moji komentari" i prijava profila (PR-ovi #95, #96, na grani mreže, baza samo na STAGINGU)** — svoje komentare vidiš na jednom mjestu i
  možeš ih povući; neprimjereno ime ili opis profila možeš prijaviti.

- **🧹 Brisanje računa se jednom ponovi, a editor prati promjenu računa (PR-ovi #97, #99, na grani mreže)** — ako brisanje slika zapne, pokuša se
  još jednom; povučena oznaka „korisno" briše se.

- **🧰 Alati za objavu mreže (PR-ovi #93, #102, na grani mreže)** — `npm run mreza:mjera` (brojke pilota), `npm run mreza:proba` (SQL mreže redom
  na privremenoj lokalnoj bazi), popis funkcija dostupnih AI-ju u preflightu.

- **🔒 Otvoren prozor ne prelazi na drugi račun (grana `feat/mreza-doradi-2`)** — odjaviš li se ili prijaviš drugim računom u drugoj
  kartici, otvorena potvrda (brisanje, povlačenje, blokiranje) i prozori „Objavi" i „Prijavi" se zatvore.

- **📊 Analitika bez id-eva (grana `feat/mreza-doradi-2`)** — kad učiš iz vlastitog materijala ili iz objave, analitika uz tvoj pristanak
  dobije samo vrstu, ne i oznaku materijala. Broji se i otvaranje rasprave.

- **⌨️ Spremanje iz zajednice tipkovnicom (grana `feat/mreza-doradi`)** — fokus ide s „Spremi na policu" u izbor police, a poslije
  spremanja na „Otvori". Prije je padao na vrh stranice.

- **🏁 Rezultat igre u zajednici (MREŽA 6/2, grana `feat/mreza-m6-rezultat`, baza samo na STAGINGU)** — na kraju dnevnog izazova rezultat
  objaviš u zajednici predmeta, uz komentar ako želiš. Drugi ga komentiraju i jednim dodirom igraju isti predmet.

- **🔑 Edge funkcije na novim Supabase ključevima (PR #90, na produkciji 26.12.)** — `delete-account`, `send-notification` i `mail-unsubscribe`
  čitaju `SUPABASE_SECRET_KEYS` / `SUPABASE_PUBLISHABLE_KEYS` kroz `_shared/kljucevi.ts`, bez rezerve na legacy `service_role`/`anon`. Preduvjet za gašenje
  legacy ključeva. Brana: `tests/unit/edge-kljucevi.test.js`. Izmjereno na STAGINGU: `test:mail` i `test:delete-account` bez padova.

- **🤖 Prvi materijal od tvog AI-ja (MREŽA 1/7, grana `feat/mreza-m1-prvi-materijal`)** — kad spojiš AI, Sokrat ti da gotovu poruku koju mu
  pošalješ uz bilješke. Kad AI završi, materijal se sam pojavi na polici, uz gumb „Uči".

- **📄 Pravni tekstovi za zajednice (na grani mreže, Leon pregledao 27.12.)** — Privatnost, Uvjeti i Pravila zajednice sada
  opisuju i rasprave, komentare, praćenje, blokiranje i obavijesti: što spremamo, tko to vidi i što se briše.

- **🧹 Mreža čuva kraće (baza samo na STAGINGU)** — prekinuto praćenje i odblokiranje brišu se u roku od dva dana, a prijava teksta
  nestaje zajedno s tekstom.

- **🔔 Obavijesti (MREŽA 7, grana `feat/izgled-widgeti`, baza samo na STAGINGU)** — zvono u gornjoj traci javlja da je netko komentirao,
  odgovorio, prihvatio tvoj odgovor ili spremio tvoj materijal. Dodir vodi ravno na taj komentar.

- **👥 Praćenje i blokiranje (MREŽA 5, grana `feat/izgled-widgeti`, baza samo na STAGINGU)** — pratiš predmet ili osobu, a na Početnoj
  dobivaš karticu „Pratim". Blokirana osoba nestaje iz svih popisa i ne može komentirati tvoj sadržaj. Popis je na tvom profilu.

- **💬 „Pitaj o ovome" (MREŽA 6/1, ista grana)** — iz Učenja, Kartica, Kviza i Dopuna jedan dodir otvara pitanje u zajednici predmeta, s
  već upisanim pojmom i lekcijom. Povratak vraća na isto mjesto u lekciji.

- **Spora mreža ne gazi korisnikov izbor (BUG-064, grana `feat/navigacija-razbijanje`)** — tab dodirnut dok se lekcija učitava ostaje
  otvoren, a lekcija koja zakasni više ne upisuje svoje gradivo preko one koja je otvorena poslije nje.

- **`js/navigation.js` razbijen na osam skripti (grana `feat/navigacija-razbijanje`)** — s 2108 na 396 redaka, čistim premještanjem. Uz to
  popravak: dodir donjeg taba u lekciji više ne prebacuje mod više puta (BUG-063), pa GA `ucenje` na telefonu od sada broji jednom.

- **🚀 🟣 Novi logo (PR #84, na produkciji 25.12.)** — sjajni ljubičasti medaljon umjesto ravnog indigo znaka: u aplikaciji, na kartici
  preglednika, na početnom ekranu telefona i na slici koja se vidi uz podijeljenu poveznicu. Tko je aplikaciju već dodao na početni
  ekran, staru ikonu može vidjeti dok je ne doda ponovno.

- **🚀 2026-12-25 — Videi sakriveni na PRODUKCIJI** (PR #83, `763402fb`; Leonov izričit OK samo za to). Provjereno na živoj stranici,
  s kontrolom uz upaljen prekidač. Spojeno uz admin-prolaz pravila „1 recenzija", kao i raniji PR-ovi.

- **🎬 Videi privremeno sakriveni (grana `feat/izgled-widgeti`)** — lekcije više nemaju tab „Video", a stara poveznica na video vodi na
  početak lekcije. Snimljeni videi i player ostaju; vraća ih jedan redak u `js/config.js`.

- **✨ WIDGETI 12 › sjaj na svim ekranima (grana `feat/izgled-widgeti`)** — isti sjajni stil kao na otvorenom materijalu sada imaju
  naslovnica, Početna, predmeti, stranica predmeta, polica, profili, zajednica, svi načini učenja, igra, rokovi i Škola, u obje teme.
  Fakulteti, predmeti i materijali su obojene pločice s bijelim tekstom, „Brzi početak" ima 3D predmete, a ekran uđe odozdo prema gore.
  Popravljeno usput: na širem ekranu katalog stoji u više stupaca (bio je jedan uski), ikone u napretku su u sredini svog kvadrata.

- **🎨 WIDGETI 11 › otvoren materijal (grana `feat/izgled-widgeti`)** — naslov i autor stoje na slici materijala, a Učenje, Kartice, Kviz i
  Dopuni su sjajne pločice 2×2 s 3D predmetima i brojem stavki. Stranica pri otvaranju mekano uđe odozdo prema gore.

- **Telefon: jedan ulaz u profil (grana `feat/izgled-widgeti`, ADR-053 dopuna)** — prijavljenom se ispod 768 px gornji
  avatar skriva jer je „Profil" u donjoj traci; gost zadržava gumb prijave, na širokom ekranu nema promjene.

- **Javna kopija slike bez podataka iza kraja JPEG-a (BUG-062)** — druga slika ili video koje telefon dopiše iza fotografije
  (motion photo, MPF), s vlastitim GPS-om, više ne idu u objavu. Edge `objava-slike` v4, samo STAGING.

- **Brane na STAGINGU (grana `feat/izgled-widgeti`)** — `test:pocetna` poznaje ključ naslovnice, `test:slike-privatnost` ima
  izvedenu obrnutu provjeru; nova skripta `scripts/demo-zajednica.js` puni pokazne podatke zajednice (samo STAGING).

- **Popravci po CI-ju (grana `feat/izgled-widgeti`)** — oznaka „Iz zajednice" na polici stoji unutar pločice (dotad je
  prelazila u susjedni stupac), a opasni gumbi profila u tamnoj temi imaju svjetliju tintu (AA).

- **🔒 Slike gradiva bez metapodataka (BUG-062, grana `feat/izgled-widgeti`)** — i urednik gradiva prije prijenosa kodira
  JPEG, PNG i WebP iznova (osobno do 1600 px, katalog do 2400 px); izvor smije imati do 25 MB, prijenos 5 MB.

- **🔒 Slika materijala bez metapodataka (grana `feat/izgled-widgeti`)** — svaka JPEG, PNG i WebP naslovnica prije prijenosa se
  kodira iznova na uređaju, pa EXIF (uključivo GPS lokaciju) ne odlazi na poslužitelj. GIF ide netaknut.

- **🎨 WIDGETI 5 › dva popravka (grana `feat/izgled-widgeti`)** — na niskom telefonu javni profil ima manji avatar i zbijeniji
  vrh, pa je prva kontrola opet iznad donje trake. Slika materijala se prije prijenosa smanji na uređaju (dulja stranica do
  1600 px, JPEG ili WebP), pa fotografija s kamere do 25 MB prolazi.

- **🎨 WIDGETI 4 › slika materijala (grana `feat/izgled-widgeti`; `supabase/w2-naslovnica.sql` je samo na STAGINGU i mora na produkciju PRIJE klijenta)** —
  „⋯ › Slika" na polici: fotografija s kamere ili iz galerije (PNG, JPG, WEBP, GIF do 5 MB), pločica je prikazuje umjesto boje; micanje vraća boju.
  Objavljeni materijal nosi naslovnicu u popisu predmeta, na otvorenoj objavi, Početnoj i javnom profilu. Objava se uz `objava_slike` sama ponovi jednom.

- **🎨 WIDGETI 2 › kartice, pilule, zajednica i polica (grana `feat/izgled-widgeti`)** — kartice s radijusom 28 px i mekom sjenom, gumbi pilule,
  segmentirani prekidači; zaglavlje zajednice stopljeno s podlogom, objave i komentari kao kartice s avatarom i značkom „Autor", javni profil s
  obojenim pločicama; materijali na polici i na profilu su pločice u boji materijala; landing bez karirane mreže.
- **🎨 WIDGETI 3 › donja traka i Početna (grana `feat/widgeti-pocetna`, [ADR-053](DECISIONS.md); `pocetna_popis` je samo na STAGINGU)** —
  na telefonu četiri odredišta pri dnu (Početna, Predmeti, Polica, Profil) umjesto gornjih gumba. Nova stranica `#/pocetna` pokazuje
  objave i rasprave iz svih predmeta (Za tebe · Novo · Pitanja, filtar po predmetu, „Učitaj još"), uz „Objavi materijal" i „Postavi pitanje".

- **🎨 WIDGETI 1 › temelj (grana `feat/izgled-widgeti`)** — nova paleta (ljubičasti akcent), veći radijusi, meke široke sjene i gradijent
  podloge u obje teme; komponente još nisu preoblikovane.

- **🎨 STAKLO 1 › palete (grana `feat/izgled-staklo`)** — nove boje i pozadina za svijetlu (`academic`) i tamnu (`carbon`) temu;
  teme `chalk` i `mint` ukinute, tko ih je imao prelazi na svijetlu (uređaj i račun).

- **👥 MREŽA M2 › zajednice predmeta (grana `feat/mreza-m2-sve`, [ADR-052](DECISIONS.md); baza je SAMO na STAGINGU, ništa na produkciji)** —
  vlasnik materijala ga objavi u zajednicu predmeta (snimka, slike kao javna kopija, pregled i potvrda autorstva; s police i iz Studija), objavi novu
  verziju ili povuče. Gost i prijavljeni čitaju i uče iz tuđe snimke u četiri načina; treće odredište u traci i poveznica sa stranice predmeta.
  Prijava objave, red za administratora (ukloni s obrazloženjem, ostavi, zabrana objavljivanja), uklanjanje i neprijavljene objave s njezine stranice.
  Pravila zajednice, uvjeti i privatnost (HR+EN). U javnoj snimci vanjske poveznice su tekst, a video se ne prikazuje (umjesto njega redak teksta).

- **👍 MREŽA M3 › korisnost i polica (grana `feat/mreza-m2-sve`, [ADR-052](DECISIONS.md); baza je SAMO na STAGINGU, ništa na produkciji)** — objava se
  označi korisnom, a zajednica se slaže po „Najbolje" ili „Najnovije" i pretražuje. „Spremi na policu" pravi privatnu kopiju sa svojim slikama; ona se
  uređuje, ne može se ponovno objaviti i ostaje i kad objave više nema. Javni profil autora isključen je dok ga vlasnik ne uključi. Uvjeti i
  privatnost (HR+EN) to opisuju.

- **💬 MREŽA M4 › pitanja i odgovori (grana `feat/mreza-m2-sve`, [ADR-052](DECISIONS.md); baza je SAMO na STAGINGU, ništa na produkciji)** — komentari
  uz objavu i rasprave u zajednici predmeta (pitanje, savjet, rok), odgovori u dvije razine, prihvaćen odgovor, „Bez odgovora" i „Moje rasprave" s
  razlogom uklanjanja. Prijava rasprave i komentara, a administrator uz prijavljene objave vidi i prijavljeni tekst. Gost čita, a piše samo prijavljen
  s korisničkim imenom.

- **🙈 IGRA › Lige privremeno skrivene (grana `feat/mreza-m2-sve`, 24.12.)** — nema poveznice „Lige", a stare adrese i pozivnice s kodom vode na izbor
  predmeta; dvoboji, ljestvice i baza ostaju. Vraća ih prekidač `LIGE_UKLJUCENE` u `js/igra.js`.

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
