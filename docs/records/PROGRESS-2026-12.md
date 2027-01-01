# Progress Log — 2026-12

> **Arhiva jednog mjeseca** — ovamo ju je premjestio `npm run docs:rotate`; tekst unosa je nepromijenjen.
> Tekući zapis: [PROGRESS.md](PROGRESS.md) · svi mjeseci: [docs/README.md](../README.md).

## 2026-12-31 — `main` s 568×320 uvučen u granu mreže

- Donja traka i novi izgled ondje su ostavljali pet mjesta bez dohvatljivog gumba: naslovnicu, Zajednicu, „Moje materijale",
  profil korisnika i administraciju. Zbijena su samo do 360 px visine.
- ⚠️ „Moje materijale" javna brana ne vidi: gumb je iza prijave, pa ga hvata samo `phone.authed.spec.js`. Isti je propust prije toga srušio CI na #115.
- Test „Uči" u traci (`ai-prvi-materijal`) povremeno je padao jer mu je materijal bio prazan, a prazan namjerno ide u uređivač. Sad ima sadržaj.

## 2026-12-31 — Sitni nalazi iz pregleda (PR #127, na produkciji)

- BUG-064 prenesen iz grane mreže, BUG-070 nov: poslije čekanja mreže navigacija provjerava je li korisnik još na istom mjestu. Bez popravka padaju svi novi testovi osim kontrole.
- Pravila privatnosti: rok sigurnosnih kopija (8 tjedana). `check:cdn:live` više ne pada na `vendor/dompurify`, uspoređuje ga s izdavačevim hashem.
- BUG-063 također prenesen: mobilne brojke učenja u GA-u prije i poslije ove objave nisu usporedive.

## 2026-12-31 — `main` uvučen u granu mreže

- Ušli su popravak prijave i lokalnog poslužitelja (PR #124). Od 87 sukoba 82 su bile samo oznake verzije; poslužitelj i njegov test su s `main`-a.

## 2026-12-31 — Rupa u moderaciji rezultata i prekidač koji nije zatvarao sve (BUG-069)

- Prijavljen pa povučen rezultat igre administrator sada može ukloniti; dok prijava čeka, ista igra se ne objavljuje opet.
- „Zatvoreno" zatvara i popis obavijesti i brojku „korisno"; „samo čitanje" zaustavlja i prihvaćanje odgovora.
- Izmjereno: `test:mreza-prekidac` 159 tvrdnji (nad starim SQL-om pada 7). SQL je na STAGINGU, na produkciji ništa.
- Svjesno ostaje: nadimak, ime i opis profila nisu pod prekidačem (trebaju i igri); „Moji komentari" i u zatvorenoj mreži nose naslov onoga pod čim stoje.

## 2026-12-31 — Prijava koja se gubila i lokalni poslužitelj (PR #124, na produkciji)

- Pregled cijelog projekta našao je BUG-068: obnova zadnje lekcije pojela je token prijave. Ponovljeno na kodu `main`-a, popravljeno u `js/navigation.js`.
- `scripts/static-server.js`: ništa što počinje točkom ne izlazi, a neispravan `%` u adresi vraća 400 umjesto da sruši poslužitelj.
- Nije pokriveno: tko u prvoj sekundi poslije povratka, dok SDK još stiže, sam otvori drugu stranicu, i dalje može izgubiti prijavu.

## 2026-12-31 — Početni materijali su na autorovoj polici (produkcija)

- Svih 15 je u mapi „Početni materijali", privatno; sadržaj je jednak datotekama u `data/pocetni/` (usporedba 15/15). Ništa nije objavljeno.
- Upisani su kroz autorovu prijavu u pregledniku, istim RPC-ovima kao `npm run pocetni -- --na-policu`. Autor ih još treba pregledati.
- Obrazac za nadimak provjeren je na živoj stranici; autorov račun ima nadimak.

## 2026-12-30 — Ispravci u gradivu 1. godine prije pilota

- Kviz iz menadžmenta imao je dva jednaka odgovora („Refleksivan"); naslovi Učenja u `traffic-hr` bili su na engleskom; ispravljene su i
  tvrdnje o infrastrukturi i nesrećama, HNB-u poslije eura, fiksnom trošku, malwareu i WAN-u. Popis i ono što nije dirano: BACKLOG.
- 31.12.: upisani i u bazu na produkciji (Leonov OK, poslije provjerene kopije), 12 predmeta; živa stranica pokazuje novi tekst.

## 2026-12-30 — Pilot mreže pripremljen (M8)

- [PILOT.md](../workflow/PILOT.md): datumi prema kalendaru fakulteta (1. ispitni rok 25.1.), poruke za poziv, dnevna rutina, kada zatvoriti
  mrežu i pravilo odluke. Datume i poruke Leon je potvrdio isti dan, pravilo odluke 31.12.
- Početni materijali idu u dva vala: 9 zimskih prije poziva, 6 ljetnih prije 15.2. Dotadašnji raspored ih je miješao.
- `npm run mreza:mjera -- --pilot=2027-01-25`: tjedan po tjedan, s novim računima; ispod 10 ljudi povrat se ne presuđuje.
- ⚠️ Udio učenja iz GA4 traži prilagođenu dimenziju `predmet`, koju GA4 ne popunjava unatrag. Je li već postavljena, odavde se ne vidi.

## 2026-12-30 — Brzina popisa mreže i osvježene Edge funkcije

- `npm run mreza:brzina`: 17 popisa nad 2000 računa, 3000 objava, 8000 rasprava i 60 000 komentara, trećina u jednom predmetu. Najsporiji je
  33 ms. Uz deset puta više Početna ostaje ispod 50 ms, a popis jednog predmeta s 10 000 objava traje 270–360 ms (granica je u BACKLOG-u).
- Edge `objava-slike` v6, `spremi-objavu` v5 i `delete-account` v20 na STAGINGU su iz današnjeg koda; dotad su bile starije od popravaka 26.–27.12.
  (`objava-slike` je još čitala stare ključeve). Uživo: objave 370/370, M3 318/318, privatnost slika 90/90, brisanje računa prošlo.
- Najveća dopuštena objava (40 slika po 5 MB) prolazi: priprema 30 s, spremanje na policu 30 s; aplikacija na pripremu čeka 90 s.

## 2026-12-30 — Proba dana objave nad kopijom produkcije (MREZA.md §8)

- `npm run mreza:proba:podaci`: redovi iz zadnje kopije uđu u lokalnu bazu kakva je produkcija danas, preko njih ide sav SQL mreže dvaput,
  a zatim se svaki stari red uspoređuje. 1810 redova u 22 tablice ostalo je isto. Tri podmetnuta kvara (izgubljen red, promijenjen
  podatak, ograničenje koje stari redovi krše) obore probu. ⚠️ Ne mjeri Edge funkcije, Vault ni slike.
- `mreza:spremnost` sad ispisuje i korake koje je popis propuštao: kopiju prije početka, zatvaranje mreže dok traje objava, tajne za mail i
  sve poslove iz rasporeda (čita ih iz SQL-a, pa novi posao ne može izostati).

## 2026-12-30 — Dnevna kopija baze (MREZA.md §8, red 2)

- `npm run backup:raspored` postavi raspored u macOS-u (launchd): budi se svaka 3 sata i pri prijavi, a snima ako je zadnja kopija starija od
  20 sati. Svaka se odmah otključa i provjeri; bez kopije dulje od 48 sati stiže obavijest na ekran.
- Uključeno na Leonovu računalu; prva vrtnja iz rasporeda je prošla. Kopija koju je napravio i dalje postoji samo na tom računalu.
- ⚠️ Poslije zamjene servisnog ključa postavljanje treba ponoviti (raspored ima svoju kopiju tri vrijednosti iz `.env`).

## 2026-12-30 — Povratak poslije prijave (MREZA.md §8, red 6)

- Adresa se dosad pamtila po gumbu, i to samo kod praćenja. Sada je pamti `js/auth.js` u trenutku **odlaska** na Google ili u mail, pa vrijedi za
  svaki ulaz u prijavu (komentar, korisno, spremanje, obavijesti, igra, traka), a posebna logika kod praćenja je obrisana.
- Zapis je u `localStorage` i vrijedi sat vremena, jer se poveznica iz maila otvara u novoj kartici. Tko odustane kod Googlea, vraća se na istu
  stranicu s porukom; tko je već otišao dalje, ostaje gdje je.
- Vraća se **stranica, ne radnja**: komentar ili spremanje osoba poslije prijave pritisne sama.
- `tests/povratak-prijave.spec.js`; šest podmetnutih kvarova, svaki obori test.

## 2026-12-30 — Mail-sažetak obavijesti, uz pristanak (MREZA.md §8, red 5)

- **Model** (zaglavlje `supabase/m9-mail-sazetak.sql`): zaseban pristanak, isključen po zadanom; prvi mail 15 minuta poslije odgovora ako nije viđen,
  zatim najviše jedan u 24 sata. U mailu su samo broj odgovora, naslov vlastite objave ili rasprave i poveznica.
- **Pregled koda našao je dva važna propusta prije prvog slanja:** skupno slanje bi zbog jedne odbijene adrese palo svima, pa svatko dobiva svoj
  poziv i svoju potvrdu; a mail bi stigao i za odgovor pročitan u samoj raspravi. Zato prikazan komentar sada gasi svoju obavijest
  (`obavijesti_procitane`), pa je i zvono točnije.
- **Odjava:** potpis nosi svrhu. Poveznica iz sažetka gasi samo sažetak, a poveznice iz već poslanih mailova rade kao prije.
- **Provjere:** pravila na lokalnoj bazi (`npm run test:mreza-mail-sazetak`), tekst maila u unit testu, sučelje u `tests/mreza-mail.spec.js`,
  slanje i odjava na STAGINGU (`npm run test:mreza-mail-sazetak:uzivo`).

## 2026-12-30 — Početni materijali za pilot (MREZA.md §8, red 4)

- `data/pocetni/`: 15 materijala za svih 9 predmeta 1. godine Menadžmenta u hotelijerstvu. Donose ono čega u katalogu nema: razlikovanje
  pojmova i zadatke korak po korak. Činjenice su samo iz gradiva. Smjer održivog razvoja ima svoje zajednice i **nije pokriven**.
- `npm run pocetni` provjerava oblik i kvalitetu; `-- --na-policu` ih stavi na policu osobe koja se prijavi. Skripta ne objavljuje: to radi autor,
  pod svojim nadimkom, a dnevna granica objava vrijedi i ovdje.
- **Slijepa provjera:** drugi agenti odgovorili su na sva pitanja bez uvida u rješenja: kviz 290/290 jednako. Od 148 dopuna petnaestak je
  priznavalo samo jedan od više dobrih odgovora, pa su rečenice ili pomoći prepravljene; ispravljeno je i desetak netočnosti u tekstu.
- **Kvar koji ni provjera ni prva proba nisu vidjele:** aplikacija prazninu prepoznaje samo po točno sedam podvlaka, a pisale su se tri. Provjera
  sada traži istu oznaku kao `js/fill-blanks.js`, a test čuva da se ne raziđu.
- **STAGING:** baza je primila svih 15, drugo pokretanje ne duplira, tri probne objave otvorio je gost na širini telefona. Probni računi obrisani.
- Usput nađene nedosljednosti u gradivu: `BACKLOG.md`.

## 2026-12-30 — Prekidač mreže (MREZA.md §8, red 3)

- `supabase/m8-prekidac.sql`: tri stanja. Upise zaustavljaju okidači na tablicama, pa vrijedi i za buduće funkcije; čitanje čuva jedan redak
  na početku osam javnih funkcija. Sučelje pokaže da je mreža zatvorena, a ne „provjeri vezu".
- `npm run test:mreza-prekidac` (privremena lokalna baza): 121 tvrdnja; osam namjernih kvarova, svaki uhvaćen. Sučelje: `tests/mreza-prekidac.spec.js`.
- Ne zatvara javne slike objava ni gradivo već spremljeno na police.
- Na STAGINGU od 30.12.; tijela svih 11 funkcija jednaka su repozitoriju. Isprobano uživo: zatvoreno odbija gosta, administrator čita.
  `mcp:brava` 135/135 (AI-token ne može ni do prekidača ni do maila o prijavi).

## 2026-12-30 — Sigurnosna kopija koja pokriva sve (MREZA.md §8, red 2)

- `scripts/backup-db.js` više nema popis tablica: snima sve što baza i Storage prijave, šifrirano, s rokom od 8 tjedana. Isti sadržaj se sprema jednom.
- `scripts/kopija-proba.js` obnovi kopiju u privremenu lokalnu bazu i provjeri svaki red i svaki strani ključ.
- Prva kopija produkcije: 22 tablice, 1.665 redova, 1.244 datoteke; provjera i obnova prošle. Produkcija je samo čitana.
- Ostaje Leonu: dnevno pokretanje i rečenica o kopijama u politici privatnosti.

## 2026-12-29 — Mail administratoru o prijavljenom sadržaju (MREZA.md §8, red 1)

- `supabase/m7c-prijava-mail.sql` (raspored svakih 5 min, najviše jedan mail na sat) i Edge `prijava-mail`; oboje samo na STAGINGU.
- U mail idu samo brojevi i razlozi. Odgovor funkcije je uvijek isti, da se ne može provjeravati postoji li prijava.
- PR #112 i #110 spojeni u granu mreže. Pilot je 1. godina FMTU-a na hrvatskom (Leon).
- Dva pada u CI-ju bila su kvar mjere, ne stranice: mjerač telefona skrolao je policu dok je još čekala popis (ponovljeno držanjem odgovora baze:
  stari mjerač 4 nalaza, novi 0), a visina 43,99998 px uspoređivala se s točno 44.

## 2026-12-28 — Usklađivanje zapisa sa stvarnim stanjem i pregled spremnosti mreže

- Pet neovisnih pregleda (samo čitanje) usporedilo je zapise s kodom, PR-ovima #72–#111 i planovima; brojke iz produkcije očitane su upitom.
- Ispravljeno: smjer u PRD, VISION, ROADMAP i ADR-040 (mreža, ne „održavanje"), zamrznuta zarada u MONETIZATION, IGRA faze 1–4 na produkciji,
  MCP na produkciji (`MCP.md` je tvrdio 404), rute i putovi pisanja u arhitekturi, svih 64 predmeta u bazi, riješene stavke u BACKLOG-u.
- **Novo u planu:** polazište u brojkama (`MREZA.md` §6) i što nedostaje prije produkcije (§8): obavijest o prijavi, kopija podataka, prekidač,
  početni sadržaj.
- **Izmjereno:** pravilo na `main`-u ne traži zelen CI (samo PR i jedno odobrenje), suprotno onome što je pisalo u CLAUDE.md.
- Spojeno: PR #111 u granu mreže; sadržaj PR-a #110 (`main` u mreži) uključen je u ovu granu. Svi sukobi bili su samo oznake verzija.

## 2026-12-28 — Predmet vodi na isti predmet na drugom jeziku

- Na stranici predmeta, ispod opisa, stoji poveznica kao u zajednici („Na hrvatskom: …"). Zajednički dio je `dodajVerzije` u `js/browse.js`.
- Test `tests/predmet-verzije.spec.js`; četiri namjerna kvara, svaki uhvaćen. Baza nije mijenjana. Na produkciji nije.
- SQL mreže na postojećim tablicama samo dodaje prazne stupce na `nodes`, pa postojeći podaci ne mogu srušiti njegovu primjenu.

## 2026-12-28 — Uređivač formula ne ovisi samo o jsDelivru

- Padne li ili zakasni (4 s) vanjski MathLive, `js/block-editor-media.js` učita istu datoteku iz `vendor/` (isti SRI). Obično polje
  za LaTeX ostaje tek ako padnu obje.
- Povod: CI grane mreže 27.12., dva testa Studija; snimka pokazuje obično polje, dakle MathLive nije stigao.
- Test `tests/formule-rezerva.spec.js` (7): stari kod pada na 5, novi prolazi. Na produkciji nije.
- Uz obje datoteke u `vendor/` dodan je i tekst licence MIT, koji MIT traži uz kopiju.

## 2026-12-27 — Rezerva za spajanje AI-ja prenesena na `main`

- Iz PR-a #102 uzet je samo commit `9d8a309a`. Nove poruke za istekao zahtjev i opis pristupa (MREŽA 1/1 i 1/3) ostaju u mreži, pa test ⑬ na `main`-u
  traži samo početak poruke „Nije uspjelo". Pri spajanju mreže u `tests/odobrenje.spec.js` uzeti njezinu inačicu.
- Time nijedna skripta za prijavu ni spajanje na `main`-u više ne ovisi samo o jsDelivru.

## 2026-12-27 — 404 se više ne pamti (BUG-067)

- Vercelova dokumentacija ne opisuje zaglavlje ovisno o statusu odgovora. Faza `hit` radi (izmjereno na preview objavi), a redoslijed je potvrđen u
  izvoru `@vercel/routing-utils` 6.6.6.
- Granica: `handle` je u dokumentaciji `vercel.json` označen kao zastario. Ako ga Vercel ukine, treba nov način za istu stvar.

## 2026-12-27 — Rezerva za prijavu prenesena na `main`

- Povod: na `main`-u je poslije PR-a #103 palo 14 testova na jednom CI računalu. U logu piše da je `supabase-js` s jsDelivra odbijen (odgovor bez CORS
  zaglavlja). Isto bi korisniku ugasilo prijavu do osvježavanja stranice.
- Iz PR-a #100 uzet je samo commit `02d59c1d`, a iz #102 iznimka u `smoke.spec.js` za poruku o jsDelivru, jer sada postoji rezerva.
- `js/odobrenje.js` (spajanje AI-ja) još nema rezervu na `main`-u; donosi je PR #102.

## 2026-12-27 — Rok za bazu pri otvaranju lekcije (BUG-066)

- Izmjereno na 64 predmeta: baza počne odgovarati za 0,16 s (medijan), najviše 0,5 s; najveći predmet ima 1,2 MB. Zato rok od 3 s vrijedi do prvog
  odgovora, a ne za cijeli dohvat.
- `tests/spora-baza.spec.js`: četiri slučaja; tri padaju na starom kodu, četvrti čuva da rok ne prekine sporo, ali uredno preuzimanje.
- Granica: ako odgovor krene pa stane na pola, i dalje se čeka. Ako baza dulje ne radi, svaki novi predmet čeka svoje 3 s.

## 2026-12-27 — SQL mreže isproban redom na bazi kakva je produkcija

- **`npm run mreza:proba`**: privremena lokalna baza, 28 datoteka koje produkcija ima, pa mreža redom, pa još jednom. Sve prolazi;
  uz zamijenjen redoslijed (m3 prije m2) pada. Žive baze ne dira.
- Polazna baza jednaka je produkciji (funkcije, prava, stupci, indeksi, ograničenja, pravila, okidači, raspored), a krajnja STAGINGU.
  Iznimke na STAGINGU, obje s nespojene grane `feat/igra-faza-5`: `game_answer` i `game_pilot_izvjestaj`.
- Mreža mijenja tri postojeće funkcije (`admin_clear_handle`, `set_profile_handle`, `set_profile_identity`), potpisi ostaju isti.
- Nije isprobano: ponašanje na stvarnim podacima, Edge, Vault i bucket. Popis koraka u `BACKEND.md` §M2 je ispravljen.
- Svi testovi uz nedostupan jsDelivr (jedan profil, preskočeni izuzeti): 797 prolazi, 2 pala na skraćenom roku od 30 s, s uobičajenim prolaze.

## 2026-12-27 — Zajednice odvojene po jeziku, s poveznicom na drugu verziju

- **Odluka (Leon):** hrvatska i engleska verzija predmeta imaju svaka svoju zajednicu; ispod naslova stoji poveznica na drugu.
- Par je polje `verzijaOd` u katalogu (27 predmeta), `npm run verify` pada ako nedostaje. Dvije hrvatske verzije razlikuje ime smjera.
- Test `tests/mreza-verzije.spec.js`; četiri namjerna kvara, svaki uhvaćen. Baza nije mijenjana. Na produkciji nije.

## 2026-12-27 — Prijava ne ovisi samo o jsDelivru

- Padne li ili zakasni (4 s) vanjski `supabase-js`, `js/auth.js` učita istu datoteku iz `vendor/` (isti SRI). Dotad bez nje nije bilo prijave.
- Povod: u CI-ju PR-a #99 palo je 20 testova, svi s prijavom. Ponovljeno lokalno: uz nedostupan jsDelivr
  padaju isti testovi kao u CI-ju, a s rezervom prolaze svi (42/42). Zapis preglednika iz CI-ja nemamo.
- Istu rezervu ima i odobrenje AI-ja (`js/odobrenje.js`, testovi ⑬); prije je pad jsDelivra zaustavio spajanje.
- Test `tests/prijava-rezerva.spec.js`, a jednakost datoteka drži `tests/unit/sdk-rezerva.test.js`. Na produkciji od 27.12. (PR #105, #108).

## 2026-12-27 — Oznaka jezika gradiva

- Na početnoj, kartici programa i predmeta te u zajednici predmeta piše „Na hrvatskom" ili „Na engleskom" (obećano korisnici 4.12.).
- Jezik dolazi iz `lang` programa u katalogu; polje je sada obavezno (`npm run verify`), jer ga engleski program nije imao.
- Test `tests/jezik-gradiva.spec.js`; četiri namjerna kvara, svaki uhvaćen. Na produkciji nije.

## 2026-12-27 — Najava izmjena uvjeta NA PRODUKCIJI (PR #98)

- Nova stranica `izmjene-uvjeta.html` (HR/EN) i redak s poveznicom na početnoj, u uvjetima i u privatnosti. Dan: **18. siječnja 2027.** (Leon).
- Uvjeti (točka 12) obećavaju najavu prije nego izmjene počnu vrijediti, pa mreža ne smije na produkciju prije tog dana.
- U grani mreže redak je maknut s početne; u uvjetima i privatnosti ostaje, jer vodi na popis promjena.

## 2026-12-27 — Brisanje računa jednom ponavlja

- Padne li brisanje korisnika zbog sudara u bazi ili veze, `delete-account` ga ponovi jednom; slike su tada već obrisane, pa bi inače
  ostao poluobrisan račun. Jedinični test: `tests/unit/edge-brisi-korisnika.test.js`. **Funkcija nije objavljena ni na STAGINGU ni na produkciji.**

## 2026-12-27 — Povučena oznaka „korisno", promjena računa na stranici editora i nalazi pregleda

- **Povučena oznaka „korisno"** briše se najviše dva dana poslije povlačenja (`mreza_odnosi_pocisti`, `supabase/m5-pracenje.sql`).
- **`editor.html` prati račun:** odjava ili drugi račun, i u drugoj kartici, isprazni administratorsku stranicu i Studio pa stranicu ponovno
  učita. Skica ostaje na uređaju. Prijavi li se netko poslije, stranica se otvori sama. Red prijava više nema vlastito praćenje računa.
- **Prijava profila, poslije neovisnog pregleda** (`supabase/m7b-prijava-profila.sql`): isti tekst vraćen poslije uklanjanja smije se ponovno
  prijaviti; uklonjeni tekst ne ostaje ni u prijavi; odluka vrijedi samo za tekst koji je administrator vidio; prijava ne može preživjeti
  brisanje računa u istom trenutku; od dviju istodobnih odluka prolazi jedna.
- **CI je pao zbog testova, ne stranice:** promjena računa ponovno učita stranicu, a testovi su pitali staru ili onu bez skripti. Sad čekaju
  novu (`novaStranica`). Uz namjerno usporen `auth.js` stari padaju istom greškom, novi prolaze.
- Baza je samo na STAGINGU.

## 2026-12-27 — MREŽA: „Moji komentari"

- U raspravi bilo kojeg predmeta, pod „Moje" (dosad „Moje rasprave"), stoje i svi vlastiti živi komentari, s gumbom za povlačenje.
- Tu su i komentari ispod objave ili rasprave koje više nema; dosad ih autor nije mogao ni naći ni povući.
- Baza: `moji_komentari` u `supabase/m4-rasprava.sql`, po 20. `pravila-zajednice.html` više ne upućuje na mail.

## 2026-12-27 — MREŽA: prijava imena i opisa na profilu

- Na tuđem javnom profilu stoji „Prijavi ime ili opis". Administrator dobiva treći popis: što je prijavljeno i što piše sada.
- „Ukloni" briše ime i opis, traži obrazloženje i 30 dana ne prima nove; vlasnik na profilu vidi razlog i dan. Nadimak ostaje.
- Prijave ulaze u zajedničku granicu od 20 u 24 sata. Isti, već pregledan tekst ne otvara novu prijavu; izmijenjen otvara.
- Baza: `supabase/m7b-prijava-profila.sql`, primijenjena samo na STAGING. Test: `npm run test:mreza-prijava-profila` (42 tvrdnje).
- Ime iz registracije se poslije uklanjanja više ne prikazuje vlasniku; inače bi mislio da ime još stoji.
- **CI ima 8 dijelova umjesto 6:** na grani mreže je jedan prešao 25 minuta (551 od 621 testova prošao, nijedan pao).

## 2026-12-27 — MREŽA: neovisan pregled cijele mreže prije produkcije

Četiri usporedna pregleda (baza, sučelje, Edge i slike, pravne stranice prema kodu). Ništa kritično; popravljeno:

- **Uklonjen materijal mogao je izaći kao nova objava**, ako autor povuče prijavljenu objavu pa je objavi točno dok je administrator uklanja.
  Dokazano otvorenom transakcijom na STAGINGU: bez brave `mreza_cvor` nova objava ostane živa, s njom pričeka i bude odbijena.
  Krug utrke u `test:mreza-objava` taj trenutak ne pogađa.
- **Priprema slika ima iste brane kao objava** (`_mreza_objava_sadrzaj`, `_mreza_objava_granice`, kopija). Prije su slike odbijene objave bile
  javne oko 70 minuta. Granica priprema sada ima svoj kod, `objava_limit_priprema`.
- Naslov i opis objave gube nevidljive znakove. Slike obrisanog računa čiste se prve.
- **Čistač slika drži popis dopuštenih blokova**; prije su prolazili C2PA, JFXX sličica i blokovi proizvođača.
- **Datoteka mreže koja ne stigne** više ne ostavlja Početnu i obavijesti praznima do osvježavanja (`TEMELJI` u `js/loader.js`).
- Polica radi i na bazi bez `nodes.cover_path`. „Otvori" ne vraća korisnika koji je otišao.
- **„Prihvaćam" više ne daje Googleu oglasne privole**; privacy.html je to već obećavao.
- Ispravljene netočne tvrdnje u `faq.html`, `privacy.html` i `pravila-zajednice.html`, na oba jezika.
- Mjereno: baza 196 + 137 + 37, M3 318, M4 480, M5 272 tvrdnji. Četiri namjerna kvara u sučelju, svaki uhvaćen.
- **Edge funkcije (`objava-slike`, `spremi-objavu`, `delete-account`) promijenjene su samo u repozitoriju**; na STAGINGU su još stare
  (Supabase CLI nije prijavljen). Popravak u `spremi-objavu` i `delete-account` zato nije mjeren na živoj funkciji.

## 2026-12-27 — MREŽA: što produkciji još nedostaje

- **`npm run mreza:spremnost`** uspoređuje produkciju sa stagingom i ispiše što fali i kojim redom. Ništa ne primjenjuje. Ne vidi okidače,
  raspored, Vault, prava ni tijelo funkcije; to ispiše kao popis za ručnu provjeru.
- Prvo mjerenje: od mreže na produkciji nema ničega (očekivano), a **nedostaje i preduvjet `g5c-moderacija-nadimka.sql`**.

## 2026-12-27 — MREŽA: fokus tipkovnice i cijeli put od igre do objave

- **Fokus kod spremanja** (`js/mreza-korisno.js`): gumb koji nestane s crtanjem predaje fokus nasljedniku iz popisa `NASLJEDNIK`, i
  preko učitavanja. Ne otima ga ako je korisnik u međuvremenu otišao drugamo. „Spremam" je zato `aria-disabled`, ne `disabled`.
  Tri testa u `tests/mreza-korisno.spec.js`; tri namjerna kvara, svaki uhvaćen.
- **Odigrana igra do objave** na STAGINGU, kroz sučelje i na širini telefona: `tests/mreza-rezultat-staging.authed.spec.js`. Izazov
  do kraja, nadimak na licu mjesta, objava koju vidi i gost. Jednokratni račun se obriše, i to se tvrdi.
- **Rana prijava gosta** (prije nego se sesija učita) već je bila riješena (`00e7bf82`), plan je zaostao. `tests/mreza-gost-prijava.spec.js` prolazi.

## 2026-12-27 — MREŽA: otvoren prozor se veže na račun

- **`<sokrat-confirm>` pamti račun pod kojim je pitanje postavljeno** i otkazuje ga kad se račun promijeni. Vrijedi za cijelu aplikaciju, ne
  samo mrežu. Gost koji se prijavi ne gubi otvoreno pitanje. Zatvara stavku „otvoreno" od 24.12. o `js/mreza-ukloni.js`.
- Prozori „Objavi" i „Prijavi" se zatvaraju na isti znak, pa napisana napomena ne prelazi na sljedeću osobu.
- Mjereno: šest novih testova, četiri namjerna kvara, svaki uhvaćen. Prava baza za ovo nije mjerena.

## 2026-12-27 — MREŽA: brojke za pilot i popis funkcija u preflightu

- **`npm run mreza:mjera`**: sudionici i povrat, objave, odgovorena pitanja i čekanje, prijave na 100 objavljenog. Samo GET, samo brojevi.
  „Povrat" vidi samo one koji nešto naprave, pa je donja granica. Pokrenuto na STAGINGU, na produkciji nije.
- **`npm run check:mcp-popis`** u preflightu i CI-ju: nova SQL ili Edge funkcija koju nitko nije razvrstao za AI-token ruši provjeru, bez
  mreže i bez upisa. Punu bravu i dalje vrti čovjek (`mcp:brava`).
- Mjereno: 4 testa brojanja uz 4 namjerna kvara, i nerazvrstana probna funkcija; sve uhvaćeno.
- **Ciljevi iz §6 potvrđeni** (Leon). Udio posjeta koji završe učenjem čita se iz GA4, a posjet raspravi se dotad nije brojao, pa bi udio
  ispao previsok: dodan `mreza_rasprava`, jednom po otvaranju. Račun udjela je u `js/consent.js` uz popis događaja.
- **`ucenje` više ne šalje id** objave ni vlastitog materijala, samo `objava` ili `node`. Id materijala slao se i na produkciji.

## 2026-12-26 — MREŽA 6/2: rezultat igre kao objava

- **Brojke piše baza.** Klijent šalje samo id igre i komentar, a `rezultat_objavi` km i točne prepisuje iz `game_runs`. Ide samo vlastiti
  dnevni izazov, od danas ili jučer, i jedna igra daje jednu objavu. Model je u zaglavlju `supabase/m6-rezultat.sql`.
- **Nadimak se upisuje na kraju igre**, ne na profilu: odlazak na profil zatvorio bi igru, a s njom i priliku za objavu.
- **„Bez odgovora" preskače rezultate**, inače bi zatrpali pitanja koja stvarno čekaju.
- **PL/pgSQL:** `if x >= case when … then` se ne prevede, jer `if` stane na `then` iz `case`; izraz mora u zagrade.
- **Mjereno na STAGINGU:** rasprava 480/480 (grupa 18 je nova), Početna 106/106. U pregledniku `tests/mreza-rezultat.spec.js`
  (9 testova); deset namjernih kvarova, svaki uhvaćen.
- **Nije provjereno:** stvarni iPhone. Privatnost ima novu točku o rezultatu
  igre, koja čeka Leonov pregled kao i ostatak tih tekstova.

## 2026-12-26 — MREŽA 1/7: prvi materijal bez praznog ekrana

- **Poslije spajanja** prozor umjesto koraka pokaže gotovu poruku za AI („Napravi Sokrat materijal od ovih bilješki. …"). Kad se korisnik
  vrati iz AI-ja, veze se čitaju ponovno, jer zapamćeni popis (60 s) još ne zna za novu.
- **Polica sama najavi materijal** koji AI preda, i otvori mapu u kojoj je. AI-jev upis prepoznaje po `node_content_versions.client_id`, pa
  se ručni materijal i kopija iz zajednice ne najavljuju. Baza nije mijenjana. Pita samo dok korisnik čeka, svakih 20 s, najviše 2 h.
- **Mjereno:** `tests/ai-prvi-materijal.spec.js` (8 tvrdnji); sedam namjernih kvarova, svaki je uhvaćen. Upit je provjeren na STAGINGU, samo čitanjem.
- **Nije provjereno:** pravi Claude od spajanja do najave (to je 1/5), stvarni iPhone.

## 2026-12-25 — MREŽA 7: obavijesti

- **Tester je našao** da spremanje od blokirane osobe stvara obavijest; **recenzija** da `set search_path` na pomoćnoj SQL funkciji
  onemogući ugradnju u upit, pa `limit` ne štedi ništa (50 000 redova, 160 ms). Oboje popravljeno na STAGINGU, 244/244.
- **Recenzija sučelja:** test je pisao snimke na putanju ovog računala (pao bi u CI-ju), „Prikaži još" je gubio fokus tipkovnice, a dvije
  tvrdnje bile su zelene i uz pokvaren kod. Hladan dolazak se mora bilježiti od prvog kadra, konačno stanje ne otkriva bljesak.
- **Nije provjereno:** stvarni iPhone, stvarno starenje od 90 dana, istodobno brisanje računa (`BACKLOG.md`).

## 2026-12-25 — MREŽA 5 (praćenje i blokiranje) i „Pitaj o ovome"

- **Recenzija je našla da se blokada može otkriti:** nestalo praćenje i gumb „Prati" kojeg nema na javnom profilu odali bi je. Sada
  blokiranom sve radi kao prije; jedini znak je odbijen komentar, svjesno (`supabase/m5-pracenje.sql`).
- **`profil_javni` blokatoru više ne šalje sadržaj.** Dotad ga je skrivalo samo sučelje, pa se vidio dok drugi odgovor ne stigne.
- **Lažna baza u testu mora vraćati oblik prave:** podmetač je blokiranom praznio objave, a prava baza nije, pa je test bio zelen uz kvar.
- **Nije provjereno:** kvote od 500 i 100 u bazi, prava Google prijava, stvarni iPhone.

## 2026-12-25 — `js/navigation.js` razbijen na osam skripti

Leon je datoteku smatrao prevelikom; tražio je prvo plan, pa rad. Uloga svake datoteke stoji u njezinu zaglavlju.

- **Prije reza** je V8 pokrivenost pokazala četiri neizvršena puta; dobili su testove na starom kodu (`tests/navigacija.spec.js`, 5/5 mutacija pada).
- **Dokaz u svakom koraku:** 113 naredbi najviše razine doslovno isto, isti skup globalnih imena u pregledniku (naslovnica i lekcija), preflight i ciljani specovi.
- **Cijena:** prvi kadar 184,7 → oko 190 KiB (budžet 200), 23 → 30 skripti. Selidba `ucenje.js` u paket `study` vratila bi oko 5 KiB, ali mijenja
  redoslijed učitavanja, pa je ostavljena za zaseban PR.
- **Usput:** BUG-063 i BUG-064 popravljeni, svaki u svom commitu. `offline-study` P4 bio je lažno zelen (klik nad
  špilom od 0 kartica) i sada traži naučenu karticu.
- **Nije vrćeno:** authed skup (STAGING).

## 2026-12-26 — Edge funkcije na novim ključevima

Tri funkcije više ne čitaju legacy `service_role`/`anon` nego rječnike novih ključeva. Rezerve na stari ključ nema: funkcija bi tiho radila na njemu do
gašenja i pala tek na produkciji. Slijed: spajanje u `main`, objava funkcija na produkciju, provjera, pa gašenje legacy ključeva.

## 2026-12-25 — Novi logo

Leon je donio znak („koji ćemo koristiti od sada"): `assets/logo.svg` je njegov SVG, bez izmjene. Ikone su dotad rađene ručno; sada ih iz
znaka crta `npm run build:ikone` (favikoni prozirni i obrezani do ruba, ikone početnog ekrana na tamnoj podlozi zbog `maskable`), a karticu
`build:og`. Predlošci maila nemaju znak, nose samo staru indigo boju gumba, i nisu dirani.

## 2026-12-25 — Videi sakriveni

Leon: „maknuo bih videe za sada, jer još nismo gotovi s njima". `window.SOKRAT_VIDEO` (`js/config.js`) gasi tab, ulaz preko adrese i
skidanje playera za offline. Podaci (`shorts`), glas i player nisu dirani; `tests/video.spec.js` ih i dalje mjeri uz upaljen prekidač.
YouTube blok koji korisnik sam stavi u svoj materijal nije dio ovoga i radi kao prije.

## 2026-12-25 — WIDGETI 12: sjaj na svim ekranima

Leon: „sad isti glossy stil prenesi i na ostale ekrane" (poslije „Boje" na otvorenom materijalu).

- **Recepti su tokeni** (`css/tokens.css`): `--gloss`, `--gradient-gumb`, `--gradient-widget` i sjene uz njih. Svaka komponenta ih uzima u svojoj
  datoteci. `border-box` je nužan: bez njega se gradijent ispod prozirnog ruba ponovi i pločica dobije crtu krive boje.
- **Boja iz podatka** (`css/sjaj.css`) zadržava nijansu, a svjetlina joj se spušta dok bijelo ne prođe AA. Preglednik bez relativnih boja (`oklch(from …)`)
  zadržava dosadašnju punu ispunu i tintu iz `data-ink`.
- **Brana:** `check:contrast` čita granice svjetline iz CSS-a i mjeri 70 boja iz podataka te gumbe pod odsjajem (axe na gradijentu ne mjeri ništa).
- **Pad CI-ja poslije WIDGETA 11:** `phone.spec.js` i `mreza-racun-objava.spec.js` su na otvorenom materijalu čekali `a.lesson-card`, kojeg više nema. Kvar je bio u
  testovima, ne u aplikaciji, i ispravljen je ovdje. Pouka: poslije promjene markupa pretražiti stari selektor kroz SVE testove i `tests/helpers/`.
- **Mjereno:** `tests/sjaj.spec.js` (4 tvrdnje) i kontrast, oboje s obrnutom provjerom; mjera telefona 0 nalaza; `check:contrast:live` 0 ispod praga.
  Authed testovi nisu vrtjeni lokalno; nije gledano na pravom iPhoneu.

## 2026-12-25 — BUG-062: kraj JPEG-a

Na Leonovu riječ, samo STAGING: Edge `objava-slike` **v4** (`_shared/slika-cisti.ts`). Kopija staje na EOI-ju, i kod progresivnih
JPEG-ova; APP2 ostaje samo kao profil boja. JPEG bez EOI-ja je sada odbijen (dotad je prolazio).
Izmjereno: unit 12/12 (4 padaju na starom kodu) · `test:slike-privatnost` 90/90 (rep je sad tvrdnja, ne opažanje) ·
`test:naslovnica` 157/157 · `test:mreza-objava` 340/340 (2 preskočena). Šest pravih JPEG-ova iz `assets/` izlazi bajt u bajt isto.
**Nije mjereno:** prava fotografija s telefona. **Otvoreno:** kopije nastale prije v4; ostali APP blokovi JPEG-a (APP3–12, APP15) se ne čiste.

## 2026-12-25 — WIDGETI 11: otvoren materijal kao pločice

Leon je izabrao „Boju" među dva HTML uzorka (`design/izgled-html`, `design/izgled/materijal-*.html`). 3D animaciju otvaranja (three.js) je
odbio kao nepotrebnu, pa je three.js ostao samo alat kojim su snimljene sličice predmeta.

- **Glava** (`glavaMaterijala`, `js/mreza.js`): naslov i autor stoje na naslovnici; bez slike, i kad se slika ne učita, ostaje boja s knjigom.
  Zatamnjenje je vezano uz tekst, ne uz visinu slike: na 320×568 naslov počinje pri vrhu, pa bi na bijeloj fotografiji bio nečitljiv.
- **Četiri načina učenja** su pločice 2×2 (4×1 od 720 px) s brojem stavki izbrojenim iz sadržaja; redak „Kartice: 84 · …" je otpao. Neparna zadnja ide preko reda.
- **Ulazak** odozdo prema gore samo CSS-om i samo pri otvaranju; ponovno crtanje (glas, sesija, jezik) ga ne ponavlja. Uz smanjeno kretanje ga nema.
- **Brana:** `check:contrast` mjeri boje pločica pod odsjajem; odmah je našla dvije granične (2.96 i 3.00) i obje su potamnjene.
- **Mjereno:** `tests/mreza-materijal.spec.js` (6 tvrdnji, obrnuta provjera izvedena), mjera telefona 0 nalaza, preflight zelen. Nije gledano na pravom iPhoneu.

## 2026-12-25 — WIDGETI 10: brane `test:pocetna` i `test:slike-privatnost`

Samo testovi; SQL i Edge funkcije nisu dirani.

- **`test:pocetna` 106/106 uz pokazne podatke.** UUID koji nije id stavke dopušten je samo u polju `naslovnica`, samo u obliku `<ključ>/<n>.<ext>`
  i samo ako je ključ izdan (`community_post_keys`). Testni svijet sada ima objavu s naslovnicom, pa tvrdnja ne ovisi o pokaznim podacima.
  Tri podmetnuta curenja (privatna putanja, neizdan ključ, ključ u drugom polju) mjere se u svakoj vrtnji.
- **`test:slike-privatnost`: obrnuta provjera izvedena.** Lokalne kopije Edge `objava-slike` (Deno) nad STAGINGOM; deployana funkcija nije dirana.
  Deployana 79/79 · nepromijenjena kopija 79/79 · bez čišćenja 35 palo · po jedan kvar po vrsti (orijentacija, PNG, WebP, GIF, provjera vrste,
  brisanje polovične pripreme) 26 palo · čišćenje samo prve slike 25 palo (tvrdnje o slici u gradivu u grupama 1–4 ostaju zelene).
  Nijedan kvar nije srušio: RIFF veličinu, netaknut privatni izvornik, `naslovnica` = kopija, odbijenu objavu bez kopija.
- Nalaz iste provjere (podaci iza kraja JPEG-a u javnoj kopiji) popravljen je isti dan, unos „BUG-062: kraj JPEG-a".

## 2026-12-25 — Pokazni podaci zajednice na STAGINGU

- `scripts/demo-zajednica.js` (samo staging): 6 autora, 6 objava (3 s naslovnicom), 6 rasprava, 14 komentara, 12 glasova. `--ocisti` uklanja sve; prepoznaje po e-pošti `demo-zajednica-*`.
- Autora je 6 jer nov račun smije 1 objavu u 24 sata. Datumi su razmaknuti servisnim ključem.
- Uz njih je `npm run test:pocetna` padao 99/100 (brana nije poznavala ključ naslovnice); ispravljeno isti dan, WIDGETI 10. Čišćenje prije te brane nije potrebno.

## 2026-12-25 — WIDGETI 9: prijavljenom na telefonu jedan ulaz u profil

Lokalno na `feat/izgled-widgeti`. CSS po postojećoj klasi `is-signed-in` (bez novog JS-a). Prijavljeno stanje testovi podmeću
lažnim Supabaseom (`tests/helpers/mreza-lazni.js`). Na učenju prijavljeni na telefonu nema ulaz u profil (ADR-053).
Izmjereno: `donja-traka` + `materials-entry` + `layout-guard` 41 prošlo (27 preskočeno po projektu), `topbar-avatar.authed` na
STAGINGU 4/4.

## 2026-12-24 — WIDGETI 8: tri pada iz CI-ja (PR #81)

Lokalno na `feat/izgled-widgeti`. (1) `.mm-row--izvor { flex-wrap: wrap }` na pločici-stupcu gurao je oznaku izvora u drugi
stupac; na Linuxu 1 px skrola na 320 px, lokalno reproducirano Verdanom. (2) carbon `--color-danger-ink` `#e8836f` → `#f2a193`
(18 % ploha 4.48 → 5.83, hover 30 % 3.68 → 4.79); `check:contrast` sada mjeri te plohe iz `css/profile.css`.
(3) `radionica.authed` očekuje i `data-mm-cover`.
**Neizmjereno do CI-ja:** Linuxov crtač i oba authed speca.

## 2026-12-24 — WIDGETI 7: slike gradiva bez metapodataka (BUG-062)

Lokalno na `feat/izgled-widgeti`. Priprema slike izdvojena u `js/slika-priprema.js` (naslovnica + urednik), pa zatvara otvoreno
iz WIDGETA 6. Testovi: `tests/urednik-slike.spec.js` (pravi `editor.html`, podmetnut Supabase), obrnuta provjera crvena.
**Otvoreno:** slike prenesene prije popravka i dalje nose metapodatke (`node-images`, `lesson-images`, kopije u `post-images`).
`tests/node-images.authed.spec.js` (isti `uploadImage` na STAGINGU) nije vrćen.

## 2026-12-24 — WIDGETI 6: privatnost slike materijala

Lokalno na `feat/izgled-widgeti`. Mala slika (≤ 1600 px i ≤ 1 MB) prenosila se netaknuta, s EXIF GPS-om, a objavljena naslovnica je javna.
Sada se sve osim pravog GIF-a (po sadržaju, ne po nastavku) kodira iznova kroz canvas; proziran ili malen PNG ostaje PNG do 5 MB.
**Otvoreno:** urednik gradiva (`js/block-editor-media.js`) i dalje prenosi datoteku netaknutu. Ranije prenesene naslovnice se ne čiste.

## 2026-12-24 — WIDGETI 5: javni profil na 320×568 i smanjivanje slike

Lokalno na `feat/izgled-widgeti`.

- **Uzrok pada** (`mreza-telefon` 320×568): avatar 96 px i razmaci stavili su „Promijeni vidljivost" na y≈532–580, a donja traka počinje na 472.
  Novi blok `max-height: 700px` i `max-width: 600px` u `css/mreza.css` (avatar 48 px, zbijeniji vrh) → gumb na 408–456. Mjera i osnovica netaknute.
- **Slika:** granica prijenosa ostaje 5 MB (= bucket i urednik), izvorna datoteka do 25 MB (samo naslovnica). Smanjivanje je u `js/naslovnica.js`;
  urednik gradiva ga nema.
- **Nije provjereno:** WebKit/pravi iPhone (WebKit nije instaliran), pravi HEIC, pravi prijenos na STAGING. (Zadržani EXIF male slike riješen je niže, „privatnost".)

## 2026-12-24 — WIDGETI 4: slika (naslovnica) materijala

Lokalno na `feat/izgled-widgeti`. Novo: `js/naslovnica.js` (paket `naslovnica`, stiže tek na „⋯ › Slika"), `tests/naslovnica.spec.js`, `tests/unit/naslovnica.test.js`.

- Stara datoteka briše se samo kad se gradivo materijala pročita i ne spominje je; u dvojbi ostaje (siroče u privatnom bucketu).
- Izostavljeno: „samo boja" iz nacrta (klijent nema put za promjenu boje čvora) i slika na zidu profila.
- Testovi idu nad lažnim Supabaseom i Storageom; pravi prijenos na STAGING nije isproban.
- **Redoslijed deploya:** čitanje police traži stupac `nodes.cover_path`, pa bez SQL-a polica javlja grešku.

## 2026-12-24 — WIDGETI 2: kartice, pilule, zajednica i polica

Lokalno na `feat/izgled-widgeti`. Samo izgled: DOM-id-evi, `data-*`, tekstovi i redoslijed fokusa ostaju.

- **Zajedničko:** `.seg`, `.ploha-boje` (boja iz podatka, tinta iz `inkForTint()`, gradijent se odmiče od tinte) i `.av` u `css/components.css`;
  tokeni `--color-card-edge`, `--color-chip`, `--color-seg-on`, `--color-tile-shine` za obje teme. Novi tekst samo `mreza.komentari.author`.
- **Polica:** dva stupca samo na dodiru; uz miša jedan, jer povlačenje računa samo okomiti položaj. Materijal koji stoji ispod tuđeg naslova
  dobiva razdjelnik (`.mm-razdjel`).
- **Landing:** maknuta karirana mreža; zrno ostaje (brana `no-fixed-background`).
- **Ostalo nenapravljeno:** ekrani učenja i igra nose stari oblik kartica; prijavljeni specovi (polica, zid, a11y, layout) nisu vrćeni.

## 2026-12-24 — WIDGETI 3: donja traka i Početna s objavama

Lokalno na `feat/widgeti-pocetna`. Novo: `js/mreza-pocetna.js` (paket `mreza`), `css/pocetna.css`, `css/donja-traka.css`, `tests/pocetna.spec.js`, `tests/donja-traka.spec.js`.

- „Korisno" i spremanje u toku su poveznice na otvorenu objavu (stanje glasa živi u `js/mreza-korisno.js`, ne duplicira se).
- „Moji predmeti" = predmeti s napretkom na uređaju; bez njih čipa nema.
- Na širokom ekranu do Početne vodi samo adresa `#/pocetna` (gornja traka ostaje s tri odredišta).

## 2026-12-24 — WIDGETI 1: temelj novog izgleda

Lokalno na `feat/izgled-widgeti`. Vrijednosti palete iz STAKLA 1 zamijenjene nacrtom „Widgeti"; mehanizam dviju tema ostaje.

- **Tokeni:** akcent `#5b4be6` (svijetla) i `#a79bff` (tamna, tamna tinta), plohe, radijusi 10/14/22/28 px, sjene, `--gradient-page` bez `fixed`.
- **Brane:** axe i `check:contrast:live` za mjeru gase gradijent na `body`, inače bi tekst nad njim ostao neizmjeren.
- **Izmjereno:** preflight izlaz 0 · `check:contrast` 265 provjera · `check:contrast:live` 0 ispod praga, 110 preskočeno (isto kao prije izmjene).

## 2026-12-24 — MREŽA: tuđa pretraga poslije odjave i fokus poslije spajanja

`8eb42edb` · `52792cf0` (spojena dokumentacija) + bump `11e5deef`, lokalno na `feat/mreza-m2-sve`. Brojke su iz izvještaja orkestratora.

- **Zapamćena pretraga i poredak** prazne se pri promjeni računa. Prije je sljedeća osoba na istom uređaju dobila tuđi upit u polju i slala ga pod svojim računom.
- **Javni profil** koji nije na ekranu prazni se pri promjeni računa i iz skrivenog dijela stranice.
- **Fokus:** gumbi i polja za „Korisno" i spremanje koriste zajednički mehanizam, okvir vraća i položaj kursora, a „Očisti" prebacuje fokus u polje pretrage.
- **Test:** `tests/mreza-spoj.spec.js`, 31 po profilu, s obrnutom provjerom za svaki popravak. Bez pražnjenja pretrage pada svih 6 slučajeva (odjava i zamjena računa, na popisu, objavi i drugoj stranici), a tvrde se i polje i prvi poslani zahtjev.
- **Izmjereno:** šest specova na 4 profila 540 testova: 432 prošlo, 0 palo, 108 preskočeno (`mreza-telefon` se vrti samo na jednom profilu). Na `11e5deef`: preflight izlaz 0, unit 79/79, prijavljeni specovi M2, M3 i M4 na STAGINGU 37 prošlo, 0 palo. Cijeli skup sučelja na istom vrhu (mreža, pravne stranice, telefon, ulaz, raspored; 4 profila, bez prijavljenih specova): 1332 testa, 1182 prošlo, 0 palo, 150 preskočeno.
- **Poznato, nepopravljeno:** tri mjesta gdje spremanje gubi fokus tipkovnice (`BACKLOG.md`).

## 2026-12-24 — MREŽA: M3 i M4 spojeni na `feat/mreza-m2-sve`

`9216958b` (M3 @ `5f9f2a8d`) · `b0810566` (M4 @ `7764beb6`) + bump `37d63d9a` · `1aadff75` pravni tekst · `9b784ae0` i `f06ce2b3` ispravci testova. Lokalno. Brojke je orkestrator pročitao iz zapisnika.

- **Sukobi:** paket `mreza` u loaderu je unija oba · ruta zajednice nosi i raspravu i korisnika · u `js/mreza.js` ostaje jedan mehanizam fokusa (`data-fokus` iz M4), vraćanje po id-u iz M3 je maknuto.
- **Baza na STAGINGU:** `mcp:brava` 116 u dosegu, 0 palo · `test:mreza-objava` 340/340 (2 preskočene) · `test:mreza-m3` 318/318 · `test:mreza-rasprava` 444/444 (1 preskočena).
- **Bez baze:** preflight izlaz 0 · unit 79/79 · Playwright (mreža, pravne stranice, telefon, ulaz, raspored; 4 profila) 1208 testova: 1057 prošlo, 150 preskočeno, **1 pao**. `check:seo` čist.
- **Pad je bio u mjeri:** na 320×568 test telefona mjerio je dok se stranica još glatko skrolala poslije klika. Sada čeka vrh stranice; `mreza-telefon` 72/72 u dvije vrtnje. Cijeli skup ponovljen je na `11e5deef` (unos iznad), bez pada.
- **Prijavljeni put na STAGINGU:** specovi za M3 i M4 prošli su u prvoj vrtnji; time je na spojenoj grani i sučelje M3 izmjereno kroz pravu bazu. M2 je najprije pao jer je test krivo tražio autora u retku, a autor je bio na ekranu; poslije ispravka 19/19.
- **Otvoreno, nađeno čitanjem spojenog koda:** pri promjeni računa prazne se objave, ali ne i zapamćena pretraga i poredak (`izbori`), pa sljedeća osoba na istom uređaju dobije tuđi upit u polju za pretragu. Vrijedi do ponovnog učitavanja stranice. Ispravljeno isti dan (`8eb42edb`, unos iznad).

## 2026-12-24 — MREŽA M3: testovi za oba nalaza recenzije

`99b1571a` na `feat/mreza-m3`. Dopunjuje raniji zapis o M3, prema kojem testova još nije bilo.

- **Mjeri se** (pročitano iz koda testa): kriva polica u četiri oblika staje prije kopiranja i ne ostavlja nijednu datoteku · neuspjelo spremanje troši dnevnu granicu, pa poslije 19 neuspjelih 20. prolazi, a 21. staje prije kopiranja · tekst koji počinje s `post-img:` ostaje netaknut, a objava se da spremiti.
- **Brojke:** `test:mreza-m3` 318/318, `mcp:brava` 103/0. To je obavijest sesije M3; orkestrator zapisnik još nije pročitao i potvrđuje ih pri spajanju.

## 2026-12-24 — MREŽA M3: napisan ispravak za `terms.html` i `privacy.html`

Leon je zatražio ispravak. Tekst je na oba jezika, složen prema `supabase/m3-korisnost.sql` i sučelju na `99b1571a`, i predan orkestratoru kao zakrpa. Orkestrator ga primjenjuje odmah poslije spajanja M3; pravno nije pregledan.

- **`terms.html` §5:** spremljene kopije ostaju kod drugih i poslije povlačenja, uklanjanja ili brisanja računa, bez nadimka autora.
- **`privacy.html` §2 i §8a:** javni profil je isključen dok ga vlasnik ne uključi i što tada pokazuje; oznake „korisno" i zapisi o spremanju; što ostaje poslije povlačenja i brisanja računa.
- **Nađeno usput:** `pravila-zajednice.html` §2 i §8 prešućuju spremljene kopije (zasebna zakrpa, čeka Leona). Kopija ostaje i kad administrator ukloni objavu, dakle i zbog autorskog prava; Leon je isti dan odlučio da tako i ostane (ADR-052), pa se tekst i baza ne mijenjaju.

## 2026-12-24 — MREŽA: izabran izgled, M3 se pomaknuo

- **Izgled (Leon, prenio orkestrator): „A · Staklo".** Boje i pozadina mijenjaju se svuda, staklo dolazi prvo na zajednicu; donja traka kasnije, uz ADR. Ostaju samo svijetla i tamna tema, a `chalk` i `mint` se ukidaju. Gradi se poslije spajanja M3 i M4, pa do tada vrijede dosadašnje četiri teme.
- **M3:** ispravci oba nalaza recenzije commitani su u `dd0dd6ce` i spojeni u `feat/mreza-m3` (`9c59f513`), koja sada nosi i popravke s `feat/mreza-m2-sve` (`1d004f84`). SQL i Edge v3 su na STAGINGU (izvještaj orkestratora; poruka commita, starija od toga, kaže da još nisu). Testovi za oba nalaza nisu javljeni, a prema poruci commita `mreza-m3-check` i `mcp-brava` još nose stari potpis.

## 2026-12-24 — CLAUDE.md: ispravljene zastarjele tvrdnje

Leon je dopustio da se `CLAUDE.md` ispravlja čim nešto u njemu postane netočno. Svaka je tvrdnja prije izmjene provjerena u kodu ili pokretanjem brane.

- **Brojke koje su ostarjele su maknute, ne prepisane** (ADR-027), jer ih brane same ispisuju: `build:seo` 66 → danas 70, `check:seo` 71 → 77, `check:contrast` 358 → 403, a `check:contrast:live` obilazi više od zapisanih 19 ruta.
- **Popis preflighta** dobio je `build:ugc-sql --check` i `build:pravila --check`, koje su se već vrtjele.
- **Edge Functions:** dodane `mcp`, `send-notification` i `mail-unsubscribe`. `post-images` se čisti **poslije** brisanja korisnika, za razliku od osobnih bucketa.
- **ADR-040:** „Sokrat ide u održavanje" više ne vrijedi (ADR-045, ADR-052).
- **RAD.xlsx:** dnevno punjenje je Windows zadatak. Na Macu ga nema ni u `LaunchAgents` ni u `crontab`, a zadnja izmjena datoteke u gitu je od 2026-11-22. Leon je isti dan odlučio da mu tablica više ne treba, pa je odlomak maknut iz `CLAUDE.md`; redak je maknut i iz `docs/README.md`. Tablica i njezine skripte obrisane su uz Leonovu potvrdu u `7c55a1c3` na `feat/mreza-m2-sve` (lokalno); vraćaju se iz povijesti gita.
- **Sitno:** maknut krivi broj retka u `js/auth.js` i arhivirani TEAM iz popisa `docs/workflow/`.

## 2026-12-24 — MREŽA M3: recenzija našla dva propusta, ispravci još nisu primijenjeni (3/4 stoji)

Sesija M3 ne odgovara od 05:51 (zadnji commit `02bf33ce`). Ispravci postoje samo kao nespremljene izmjene u njezinu stablu i kao kopija izvan repozitorija. Izvještaja o njima nema, pa je ovo iz diffa i iz čitanja STAGINGA. Recenzija je možda našla i više od ovoga.

- **Otvoreno u commitanoj grani i na STAGINGU:**
  ① dnevna granica spremanja ne broji neuspjele pokušaje, a polica se provjerava tek poslije kopiranja slika, pa zahtjev s krivom policom može kopirati slike bez ograničenja;
  ② običan tekst koji počinje s `post-img:` (npr. odgovor na kartici) čini objavu nespremljivom.
- **Napisani ispravak:** polica, kvota i granica provjeravaju se prije kopiranja, pokušaj se zapisuje i broji (novi stupac `pokusaj`), a kao slika vrijedi samo puni oblik putanje.
- **Tko ga primjenjuje, mora znati:** `mreza_spremi_pripremi` prelazi s 2 na 4 argumenta, a stari se briše, pa **SQL i Edge `spremi-objavu` idu na STAGING zajedno**; sam jedan ruši spremanje kroz Edge. `scripts/mreza-m3-check.js` i `scripts/mcp-brava-check.js` još zovu stari oblik. Za oba propusta treba test.
- **Stanje STAGINGA (pročitano):** stara funkcija, bez novog stupca. Inačica Edge funkcije nije provjerena.
- `test:mreza-m3` 285/285 vrijedi za `e2fc7b9d` i ova dva slučaja ne mjeri. Sučelje 3/3 je spojeno, a STAGING spec iz `02bf33ce` je bez izvještaja.

## 2026-12-24 — MREŽA 4/9: jedan izvor promjene računa (na grani)

`dba7c332` · `8ee45972` + bump `7764beb6` na `feat/mreza-m4`, poslije spajanja `feat/mreza-m2-sve` @ `1d004f84` (`1e8c2967`). Brojke su iz izvještaja. **M4 je time gotov na grani, uz bazu na STAGINGU**; izlazi zajedno s M3.

- **Na `4548cecd`, prije spajanja:** preflight izlaz 0 · deset `mreza*` specova uz podmetnutu bazu i `phone` 625 prošlo, 0 palo, 39 preskočeno (`phone` se vrti samo na jednom profilu) · STAGING spec 14/14.
- **Na `1e8c2967`** (četiri speca, jedan profil): 39 prošlo, **2 palo**, oba u `tests/mreza-admin-racun.spec.js`: „drugi ADMINISTRATOR: red se prazni pa ponovno puni" i „zakašnjeli popis starog računa ne crta se".
  Uzrok je bio **spec, ne kod** (potvrđeno porukama o grešci): pisan je za jedan popis prijava, a M4 ih ima dva. Uz to je lažni poslužitelj za prijavljeni tekst vraćao odgovor koji nije popis, pa ni slučajevi koji su na M4 prošli nisu govorili ništa o drugom popisu. Sada se svaki popis tvrdi zasebno, i otvorena potvrda ne smije poslati `admin_rijesi_tekst`: 8/8.
- **Dvostruki dohvat pri izravnom dolasku prijavljenog, izmjeren prije popravka:** popis rasprava i jedna rasprava po 2, komentari uz objavu 1 (nit nastaje tek poslije objave, kad je sesija već obnovljena); gost svugdje 1. Isti uzrok kao na M2: modul je obnovu sesije čitao kao novi račun.
- **Ispravak:** `SokratMreza.naRacun(fn)` javlja samo stvarnu promjenu računa, pa `js/mreza-komentari.js` i `js/mreza-rasprava.js` više nemaju vlastito praćenje. `js/mreza-admin.js` ga zadržava, jer `editor.html` ne učitava jezgru mreže. M3 (`js/mreza-korisno.js`) prelazi na isti šav pri spajanju.
- **Izmjereno:** osam specova uz podmetnutu bazu 532 prošlo, 0 palo, 0 preskočeno · unit 79/79 · preflight izlaz 0.
- **Vrh grane `7764beb6`:** preflight izlaz 0 · jedanaest `mreza*` specova uz podmetnutu bazu i `phone` 713 prošlo, 0 palo, 39 preskočeno (`phone` se vrti samo na jednom profilu) · STAGING spec 14 prošlo, 0 palo. Test baze 444/444, `mcp:brava` 108/0 i `test:mreza-objava` 340/340 mjereni su na `ce74dc75`; SQL i skripte se otad nisu mijenjali.
- **Obrnute provjere:** staro praćenje oborilo je 2 testa izravnog dolaska, nepozivanje slušača 9 testova; bez brojača za popis teksta pao je jedan, ali tu razliku korisnik ne može vidjeti, jer je stari okvir već izvan stranice.
- **Što zeleno ne pokriva:** iOS Safari i dodir · izgled okom · granice starog računa · poruke u sučelju kad se potroše granice učestalosti · potvrda u `js/mreza-ukloni.js` pri promjeni računa · ostatak administratorske stranice (`BACKLOG.md`) · gost koji se prijavi prije nego se sesija učita: ekran ostaje gostov dok se ne otvori iznova, tuđe podatke ne otkriva.

## 2026-12-24 — MREŽA M2: red prijava poslije odjave i dvostruko brojanje (na `feat/mreza-m2-sve`)

`c05cccaa` · `5cb62349` + bump `1d004f84`. Oba kvara su **izmjerena prije popravka**, uz podmetnutu bazu; brojke su iz izvještaja. Spojeno u M4 (`6a85a471`), u M3 još nije.

- **Red prijava administratora:** poslije odjave u drugoj kartici, ili prijave nekoga tko nije administrator, prijava i napomena prijavitelja ostajale su na ekranu. Otvorena potvrda uklanjanja poslala je `admin_rijesi_prijave` **pod drugim računom** (o ovlasti i dalje odlučuje baza). Sada se red odmah prazni, otvorena potvrda zatvara, a red se ponovno puni tek kad baza potvrdi administratora. Test: `tests/mreza-admin-racun.spec.js`.
- **Dvostruko brojanje:** prijavljenom je izravan dolazak na poveznicu slao dva dohvata i dva događaja `mreza_objava` (ili `mreza_zajednica`), gostu po jedan. **Kvar je uveo popravak `e80ad8f5` istog dana**, pa na produkciji nije bio. Obnova spremljene sesije prvo javi `SIGNED_IN`, a tek onda `INITIAL_SESSION`, pa izgleda kao prijava.
  Sada se prijelaz s gosta na korisnika zanemaruje dok `getSession()` ne potvrdi da je obnova gotova, a događaj se šalje samo za pogled koji je još na ekranu.
- **Izmjereno:** četiri speca na četiri profila 232 prošlo, 0 preskočeno (poslije bumpa) · unit 79/79 · preflight poslije bumpa izlaz 0. Obrnute provjere: četiri kvara, svaki oborio svoje testove.
- **Otvoreno:** potvrda uklanjanja na stranici objave (`js/mreza-ukloni.js`) po kodu ostaje otvorena i poslala bi radnju pod novim računom, nemjereno · dolazak s poveznice za prijavu (OAuth, e-pošta) i istekao token nemjereni, moguć jedan dodatni dohvat · odlazak izvan zajednice prije odgovora i dalje šalje događaj · zatvorena potvrda zadržava tekst u skrivenom DOM-u · prava baza za ovo nije mjerena.
- **Izvan mreže, stariji kod:** ni ostatak administratorske stranice ne prati promjenu računa → `BACKLOG.md`.

## 2026-12-24 — MREŽA 4/8: završno mjerenje M4 na STAGINGU

Dvije vrtnje, **prije i poslije** popravka promjene računa. Brojke su iz izvještaja.

- **Prije** (`ce74dc75`): `tests/mreza-m4-staging.authed.spec.js` 12 prošlo, 2 palo od 14 (13 testova i prijava). Pala su oba oblika testa 12, napisana da izmjere kvar: korisnik otvori svoju uklonjenu objavu, a u drugoj se kartici odjavi ili se prijavi netko drugi. U prvoj su i poslije 12 s stajali razlog uklanjanja i „Tvoja objava", na živoj objavi drugi korisnik nije imao „Prijavi", a popis je zadržao oznaku vlasnika. **Kvar je time potvrđen na pravoj bazi.**
- **Poslije** (`4548cecd`, spojen `feat/mreza-m2-sve` @ `42bf7a51`): isti spec, test 12 nepromijenjen, **14 prošlo, 0 palo**.
- Test 11 (promjena računa dok stoji rasprava) prolazi u oba oblika: razlog, „Povuci", „Prihvati" i nacrt nestaju prije novog odgovora.
- Na `ce74dc75`: `test:mreza-rasprava` **444/444**, preskočeno 1 (granice starog računa; sedam novih tvrdnji za `cilj_ziv`) · `mcp:brava` 108 provjera, palo 0 · `test:mreza-objava` 340/340, preskočeno 2. Do `4548cecd` se ni SQL ni te skripte nisu mijenjali.
- **Obrnute provjere:** bez pražnjenja rasprave pala su oba oblika testa 11; `cilj_ziv` prisilno `true` u kopiji skripte oborio je točno tri tvrdnje koje traže `false`. Druga razlikuje ispravan odgovor od „uvijek da", ne svaki kvar SQL-a.
- **Poznato:** povuče li autor raspravu, prijavljeni komentar pod njom ostaje u redu prijava bez naslova rasprave. Sučelje ondje ima zamjenski tekst (`js/mreza-admin.js`, iz čitanja).
- **Nije izmjereno na pravoj bazi** pri promjeni računa: „Moje rasprave", nacrt nove rasprave i popis rasprava (pokriva ih `tests/mreza-racun.spec.js` uz podmetnutu bazu) · administratorov gumb „Ukloni objavu" poslije odjave. Drugi preglednici nisu mjereni.

## 2026-12-24 — MREŽA M2: promjena računa prazni objavu i popis (na `feat/mreza-m2-sve`)

`e80ad8f5` + bump `42bf7a51`. Brojke su iz izvještaja. Spojeno u M4 (`2ef60c47`), **u M3 još nije**, pa ondje kvar i dalje stoji; na produkciji ovog koda nema.

- **Kvar:** promijeni li se račun dok objava stoji na ekranu, sljedeća osoba na istom uređaju vidjela je razlog uklanjanja i oznaku „Tvoja objava" prethodne. Povratak na stranicu to ne pokazuje, jer objavu otvara iznova.
- **Ispravak:** `js/mreza.js` prati `user.id`. Drugi id odmah prazni ekran i dohvaća iznova, a odlazak prijavljenog računa prazni i snimke u memoriji; odgovor koji je krenuo pod prethodnim računom se ne pamti. Osvježenje tokena ne dira ekran.
- Usput zatvoreno: objava uklonjena poslije otvaranja mogla se i pod drugim računom učiti iz memorije.
- **Izmjereno uz podmetnutu bazu** (prijava i odjava kroz pravi `supabase-js`): `mreza` + `mreza-objavi` + `mreza-prijava` + novi `tests/mreza-racun-objava.spec.js` 292 prošlo, 0 palo, 0 preskočeno (prije bumpa) · unit 79/79 · preflight poslije bumpa izlaz 0.
- Obrnute provjere: bez slušača palo je šest od sedam testova; bez usporedbe računa pao je onaj o tokenu; bez provjere generacije samo (d2), pa zakašnjeli odgovor u memoriji čuva jedino on.
- Dvostruko brojanje pri dolasku i red prijava administratora: potvrđeno mjerenjem i ispravljeno, zapis iznad.
- **Uvjet spajanja M3:** `js/mreza.js` ondje pamti poredak i upit pretrage po predmetu (`izbori`), pa bi sljedeća osoba vidjela što je prethodna tražila. Pri odlasku prijavljenog računa prazni se i to, uz test.
- **STAGING:** potvrđeno na M4 (zapis 4/8); na samoj grani M2 nije mjereno.
- **Otvoreno:** otvoren dijalog se ne zatvara · već učitana snimka ostaje na stranici učenja · i stvarna promjena računa ponovno šalje `mreza_objava` i `mreza_zajednica`.
- **Namjerno ostaje:** naslov objave u memoriji (`subjectDataMap`), jer o njemu ovisi stranica učenja; bio je javan kad je viđen.

## 2026-12-24 — MREŽA 4/7: ispravljeno pet nalaza recenzije (na grani, uz podmetnutu bazu)

`dc79f37e` + bump `1f20180d`, spojeno u `feat/mreza-m4` (`2a0eee1f`). Brojke su iz izvještaja.

- **Promjena računa:** dohvaćene niti, rasprave i nacrti se brišu odmah, a zakašnjeli odgovor prethodnog računa se odbacuje. `tests/mreza-racun.spec.js` (8 testova, drugi račun i odjava) drži odgovor baze i tvrdi da razloga, gumba i nacrta nema **prije** njega.
- **„Bez odgovora"** iz „Mojih rasprava" uključuje filtar.
- **Administrator:** poveznica „Otvori" stoji samo uz `cilj_ziv`; inače piše da stranica više nije javna.
- **Testovi koji su mogli proći uprazno:** ispravljeno je sedam mjesta, ne jedno (pet u STAGING specu, dva u pomoćnicima podmetnutih). Dokaz: uz nit usporenu 3 s staro čekanje je prošlo iako je tekst u niti bio, novo je palo. Poruka o grešci se sada briše između slučajeva, a `zabranjeno` ima i slučaj s drugim kodom, jer uz `42501` istu rečenicu daje i druga grana koda.
- **Izmjereno:** sedam podmetnutih specova 444 prošlo, 0 palo, 0 preskočeno · unit 79/79 · preflight izlaz 0. Devet obrnutih provjera na jednom profilu, svaka oborila barem jedan test.
- Izmijenjeni STAGING spec i `cilj_ziv` u testu baze izmjereni su u 4/8.
- **Nađeno uz nalaz 1:** ni objava iz M2 nije pratila promjenu računa. Ispravljeno na `feat/mreza-m2-sve` i spojeno u M4, u M3 još nije: zapis iznad.
- **Poznato:** promijeni li se račun dok slanje traje, rečenica o grešci može se pokazati novom korisniku; sadržaj i nacrt ne prelaze.

## 2026-12-24 — MREŽA M4: recenzija bez važnih nalaza, pet sitnih (ispravljeni u 4/7)

Grana `feat/mreza-m4` prema `feat/mreza-m2-sve`; iz izvještaja, nalazi potvrđeni čitanjem koda, ne testom. Opisano je stanje **prije** 4/7.

1. Poslije odjave ili promjene računa ekran do novog odgovora (najdulje 10 s) crta podatke prethodnog korisnika: razlog uklanjanja i gumbe „Povuci" i „Prihvati". Radnje baza odbija, ali razlog na zajedničkom računalu vidi sljedeća osoba.
2. „Bez odgovora" kliknut iz „Mojih rasprava" radi obrnuto: gumb izgleda isključen dok je filtar uključen.
3. Administratorov „Otvori" vodi na stranicu koju baza više ne vraća kad je cilj povučen ili uklonjen → `admin_prijave_teksta` sada vraća `cilj_ziv` (`f055ea86`, na STAGINGU). Nova vrijednost nije u testu baze.
4. STAGING spec: tvrdnja da drugi korisnik ne vidi tekst ni razlog uklonjenog komentara može proći **prije** nego se nit nacrta. U bazi je isto pravilo mjereno zasebno.
5. `tests/mreza-admin-tekst.spec.js`: slučaj `zabranjeno` ne može pasti, jer prethodni slučaj ostavi na ekranu istu rečenicu.

- Nalazi 4 i 5 znače da te dvije tvrdnje u 4/4 i 4/5 **nisu bile pouzdana mjera**, iako su brojene kao prošle; ostale brojke stoje. Pouka: `TESTING.md`, „Tvrdnja da nečega NEMA".
- **Pročitano cijelo:** `m4-rasprava.sql`, `m2-objave.sql`, `js/mreza.js`, `js/mreza-komentari.js`, `js/mreza-rasprava.js`, `js/mreza-prijava.js`, lažni poslužitelj i specovi M4. Samo diff: `js/mreza-admin.js`, `js/navigation.js`, `js/loader.js`, CSS.
- **Nije pregledano:** `mreza-rasprava-check.js`, `js/i18n.js`; `mcp-brava-check.js` samo pretragom. Plan upita za nit nije mjeren.

## 2026-12-24 — MREŽA 4/6: polje u kojem pišeš zadržava fokus (na grani)

`3db5829b` + bump `3e3e07e5`, spojeno u `feat/mreza-m4` (`38aaab91`). Brojke su iz izvještaja. Testovi M4 su zeleni na `38aaab91`; recenzija: zapis iznad.

- **Što se mijenja za korisnika:** osvježi li se ekran dok piše komentar, odgovor ili raspravu (npr. promjena jezika), kursor i označeni tekst ostaju. „Odgovori" kliknut prije nego je nadimak pročitan dobije kursor čim se polje pojavi, osim ako je korisnik u međuvremenu otišao drugamo.
- Oba nalaza iz 4/5 rješava jedan mehanizam u `js/mreza.js`: element s `data-fokus="<ključ>"`, a za module koji sami docrtavaju `SokratMreza.fokus`. Zasebno čuvanje fokusa u `js/mreza-rasprava.js` je uklonjeno.
- **STAGING spec na `38aaab91`: 10 prošlo, 0 palo** (9 testova i prijava), bez izmjene speca od pada u 4/5.
- Uz podmetnutu bazu: `mreza` + `mreza-komentari` + `mreza-rasprava` + `phone` 309 prošlo, 0 palo, 39 preskočeno (sve u `phone`) · unit 79/79 · preflight izlaz 0.
- **Vrh grane `38aaab91`:** preflight izlaz 0 · unit 79/79 · svih osam `mreza*` specova uz podmetnutu bazu i `phone` 557 prošlo, 0 palo, 39 preskočeno (`phone` se vrti samo na jednom profilu).
- **Nije ponovljeno na vrhu:** test baze 437/437, `mcp:brava` 108/0 i `test:mreza-objava` 340/340 mjereni su na `3a5b16ba`. Do `38aaab91` se ni SQL ni te skripte nisu mijenjali (diff prazan); poslije njega jest (`f055ea86`, v. recenziju).
- Obrnute provjere: pamćenje, čekanje, poništenje pri prelasku u drugo polje i provjera ekrana, svaka oborila svoj test. Test za napuštanje ekrana je pritom **prepravljen**, jer je prva verzija prolazila i bez popravka.
- **Nije pokriveno:** iOS Safari i tipkovnica na pravom telefonu (ostaje li otvorena kad se polje zamijeni novim; otvara li ju fokus koji stigne sa zakašnjenjem).
- **Ostaje:** polje razloga pri administratorskom uklanjanju objave (`js/mreza-ukloni.js`) i dalje pri precrtavanju gubi i fokus i upisani tekst · gumbi osim filtara rasprave ne zadržavaju fokus.
- **Za spajanje, nađeno čitanjem:** M3 u istom `crtaj()` ima svoje vraćanje fokusa, po `id`-u elementa. Uzme li se pri sudaru samo M4, polje pretrage i gumbi poretka iz M3 ostaju bez fokusa, jer nemaju `data-fokus`.

## 2026-12-24 — MREŽA 4/5: rasprava kroz pravo sučelje i pravu bazu (STAGING; fokus ispravljen u 4/6)

`8f9bfb80` · `3a5b16ba` na `feat/mreza-m4`. Brojke su iz izvještaja, a vrijede **prije** 4/6: tada je padao test 2, fokus.

- **`tests/mreza-m4-staging.authed.spec.js`** (Chromium, projekt `authenticated`, nijedan RPC podmetnut): **9 prošlo, 1 palo** (test 2) od 10 stavki, tj. 9 testova i prijava. U prvoj vrtnji pala su 2: i test 1, zbog nalaza ② niže. Pokriveno je: komentar i odgovor uz objavu · nova rasprava i „Moje rasprave" · „Bez odgovora" · prihvat i poništavanje · rok s datumom · naslov bez slova · prijava teksta → administrator ostavi ili ukloni → autor vidi razlog · povlačenje · gost · 320 px bez vodoravnog pomaka · XSS.
- **Dva nalaza o fokusu, ispravljena u 4/6:**
  ① `SokratMreza.osvjezi()` pozvan izvana (promjena jezika ili računa, klik u tuđem proširenju) gubi fokus iz polja komentara i iz obrasca nove rasprave; tekst ostaje;
  ② „Odgovori" kliknut prije nego je nadimak pročitan otvori polje bez fokusa. STAGING spec čeka da se obrazac pojavi, pa taj slučaj zaobilazi; čuva ga test iz 4/6.
- `test:mreza-rasprava` **437/437, palo 0, preskočeno 1** (granice starog računa). Novih 26 tvrdnji mjeri `moje_rasprave` i `moji_uklonjeni_komentari`: samo vlastito, razlog stiže i kad cilj više nije živ, tekst uklonjenog komentara se ne vraća, gost i AI-token odbijeni.
- `mcp:brava` 108 provjera, palo 0; obje funkcije su u inventaru · `test:mreza-objava` 340/340, preskočeno 2 · specovi uz podmetnutu bazu (6 datoteka) 376 prošlo.
- **Obrnute provjere:** testovi 2, 6 i 10 pali su svaki na svojoj tvrdnji (nacrt se ne vraća · razlog se ne crta · komentar kroz `innerHTML`). Za bazu je pokvaren **odgovor** u kopiji skripte, ne SQL: 2 pale za „vraća tekst", 4 za „vraća tuđe". To dokazuje da tvrdnje hvataju takav odgovor, ne da bi ga određena izmjena SQL-a proizvela.
- **Nije izmjereno:** iOS Safari i dodir (320 px je prozor u Chromiumu) · poruke u sučelju kad se potroše granice učestalosti · zabrana autora iz retka prijavljenog teksta.
- **Poznato:** upit niti ima sigurnosnu granicu od 1000 redova, do koje se dolazi tek s 500 živih odgovora pod isto toliko mrtvih roditelja (komentar uz `_mreza_nit`) · zapisi testa u `mod_actions` namjerno ostaju na STAGINGU.

## 2026-12-24 — MREŽA 4/2 i 4/3: komentari uz objavu i rasprava zajednice (na grani, uz podmetnutu bazu)

`b15450d7` (4/2) · `5065a874` (4/3) · `5428b764`, spojeno u `feat/mreza-m4` (`385d0fa4`, bump `85c71918`). Brojke su iz izvještaja.

- **Što korisnik može:** komentirati objavu i odgovoriti na komentar (dvije razine) · u zajednici predmeta otvoriti raspravu (pitanje, savjet ili rok), filtrirati po vrsti i „Bez odgovora" · kao autor pitanja prihvatiti odgovor · povući svoj tekst i prijaviti tuđi · u „Moje rasprave" vidjeti zašto mu je rasprava ili komentar uklonjen. Gost čita, a za pisanje dobiva poziv na prijavu.
- Ista komponenta niti radi uz objavu i uz raspravu. Nespremljen komentar i obrazac rasprave žive u stanju, pa prežive `osvjezi()` i promjenu jezika (test); pri promjeni računa se brišu, da tuđi tekst ne prijeđe na drugi račun.
- `js/mreza.js` je ipak diran, jer šav nema mjesto za novu vrstu ekrana: grana `tip: 'rasprava'` u crtanju i razlikovanje rasprave od objave u zaštiti od dvostrukog otvaranja.
- **Izmjereno:** `mreza` + `mreza-prijava` + `mreza-komentari` + `mreza-rasprava` + `phone` 309 prošlo, 0 palo, 39 preskočeno (`phone` se vrti samo na jednom profilu) · preflight poslije spajanja izlaz 0 · unit 79/79. Zaliha prvog okvira 19,3 KiB, mjereno prije spajanja s 4/4. Sedam obrnutih provjera, sve pale.
- **Nije izmjereno** (pravi STAGING kroz sučelje: v. 4/5): promjena računa usred ekrana (kod postoji, testa nema) · izgled okom · **telefon za ekrane rasprave**: `phone` mjeri objavu s komentarima, a rasprava ima samo provjeru širine na 320 px.
- **Poznato:** „Moje rasprave" nema straničenja (baza vraća najviše 200 rasprava i 100 komentara) · uz uklonjen komentar čiji cilj više nije živ uvijek piše „Rasprava više nije dostupna", i kad je bio uz objavu.
- **Naslov objave u analitici, ispravljeno (kod iz M2, nikad na produkciji):** stranica objave upisivala je naslov objave u `document.title`, a GA4 uz pristanak šalje naslov stranice; istim putem je u M3 izlazio nadimak. Sada vrijedi ruterov opći naslov „Zajednica · <predmet>". Popravak je na obje grane, da M2 ne izađe bez njega: `b528c827` (`feat/mreza-m2-sve`) i `1b945ff8` (u `feat/mreza-m4` spojem `701a8cfd`).
  - Test je samo na M4: `tests/mreza-ga-naslov.spec.js` učitava pravi `gtag.js` i hvata sve što ide Googleu. Šalje i događaj **poslije** crtanja, jer prvi `page_view` ode prije sadržaja pa bi tvrdnja inače prošla uprazno. S `mreza.spec` 128 prošlo; sa starim retkom palo je svih 8 testova objave.
  - Na `m2-sve` je vrćen samo `mreza.spec` na jednom profilu (28 prošlo), analitika ondje **nije mjerena**. Mjeren je gost, ne prijavljen korisnik. Test traži mrežu do `googletagmanager.com` i bez nje **pada**, ne preskače se.

## 2026-12-24 — MREŽA 4/4: red prijava teksta za administratora (na grani, uz podmetnutu bazu)

`d9c43296` + bump `8aeaa90d`, spojeno u `feat/mreza-m4` (`4a0e55c9`). Brojke su iz izvještaja.

- **Što administrator može:** uz prijavljene objave vidi i odjeljak „Prijavljeni tekst" (rasprave i komentari: tekst, autor, razlozi, napomene) i svaki ukloni uz obrazloženje od 10 do 500 znakova ili ostavi; autora može i zabraniti iz istog retka.
- Dva popisa učitavaju se neovisno, pa pad jednoga ne skriva drugi. Sav tuđi tekst ide kroz `textContent`.
- **Povučeno nije isto što i prazno:** povučena rasprava nema ni naslov ni poveznicu „Otvori", a živa rasprava smije biti samo naslov, pa svaka ima svoju oznaku.
- Izmjereno: `mreza-admin.spec` + `mreza-admin-tekst.spec` 80 prošlo, 0 palo, 0 preskočeno (prije bumpa) · unit 79/79 · preflight poslije bumpa izlaz 0 · prvi okvir 179,5 od 200 KiB. Četiri obrnute provjere (XSS kroz `innerHTML`, obrazloženje, poruka greške, vezani popisi) pale su svaka na svom testu.
- Usput nađeno i pokriveno testom: gumb zabrane po nadimku ostajao je zaključan poslije uspjeha (uvedeno u istoj cigli).
- **Nije pokriveno** ovdje (prava baza: v. 4/5): poveznica na raspravu samo kao `href`, jer rutu gradi 4/3 · engleski prikaz · tamna tema.
- **Rupa nađena čitanjem:** potvrda uklanjanja obećava da će autor vidjeti obrazloženje, a uklonjene rasprave nije bilo ni na jednom popisu → `moje_rasprave()` (`0457308d`, STAGING) vraća autorove rasprave svih stanja s razlogom. Uklonjen komentar imao je istu rupu čim rasprava ili objava pod kojom stoji nije živa → `moji_uklonjeni_komentari()` (`90f37267`, STAGING): razlog i datumi, bez teksta komentara. Obje su izmjerene u 4/5; sučelje je u 4/3.
- **Poznato:** `stanje` u retku je stanje prijavljenog teksta, ne onoga pod čim komentar stoji, pa „Otvori" kod komentara može voditi na povučenu stranicu (nalaz 3 recenzije, ispravljen u 4/7).

## 2026-12-24 — MREŽA M3: korisnost i polica (3/1–3/3 na grani; 3/4 stoji, v. zapis iznad)

Grana `feat/mreza-m3`, baza samo na STAGINGU, produkcija netaknuta. Model i razlozi: zaglavlje `m3-korisnost.sql`. Brojke su iz izvještaja sesije M3.

- **3/1 baza** (`8f584f0a`; ispravci `39c159d3`, `6e1ecde2`, `4c88b737`, `e2fc7b9d`): glas „korisno", poredak Najbolje/Najnovije u bazi, pretraga, „Spremi na policu" (kopija snimke sa slikama, Edge `spremi-objavu`), javni profil, vidljivost profila.
- **3/2 sučelje** (`0f2a96e0`, ispravak `25c8a121`): poredak i pretraga u zajednici, broj „korisno", `#/u/<nadimak>`, prekidač vidljivosti.
- **`test:mreza-m3`: 285/285, palo 0, preskočeno 0** (`e2fc7b9d`, poslije zadnje izmjene SQL-a; prije nje 286/286 na `4c88b737`, tvrdnja manje jer je jedna za `link` otpala). Granice od 20 spremanja i 200 glasova sada se mjere pravim pozivima; servisni ključ pomiče samo vrijeme.
- **Nađeno i ispravljeno putem:**
  ① kriva verzija pri spremanju vraćala je `40001`, koji se sam ponavlja, pa poziv nije odgovorio ni poslije 90 s → `PT409` (HTTP 409);
  ② petlja „spremi, obriši, spremi" zaobilazila je dnevnu granicu (25 puta, jedan red) → jedan red po kopiji;
  ③ izbacivanje videa brisalo je iz kopije i **sve kartice, pitanja i dopune**: objekt bez `type` daje NULL, a `where not NULL` ga izostavi → `is not distinct from` (prolaz na `b728f9c0`: 273 prošlo, 13 palo, svih 13 od ovoga);
  ④ pretraga po nadimku skupljala je na jedno mjesto objave autora s privatnim profilom → nadimak se pretražuje samo kad je profil `public`. Ni `link` se ne pretražuje (`e2fc7b9d`), jer znači „ne nabrajaj me", a pretraga po nadimku je nabrajanje;
  ⑤ nadimak je odlazio u GA4 kroz **naslov kartice** (`dt`), ne kroz adresu → naslov javnog profila je opći, čuva ga `tests/mreza-ga.spec.js`.
- **Video u kopiji: potvrđeno pravim putem** (20/0): kopija spremljena kroz RPC i kroz Edge nema video blok, ostali blokovi i redoslijed su netaknuti. Video objavu je u testu umetnuo servisni ključ, a ugniježđen video je mjeren izravno na funkciji, jer ga shema ne dopušta.
- **Obrnute provjere:** 24 okrenute tvrdnje, sve pale. Šest mutacija SQL-a na STAGINGU u dva kruga (rang bez starenja, brojanje povučenih glasova, profil bez brave · izvor bez vlasnika, zabrana kopije preko `source_post_id`, nadimak bez vidljivosti): palo 10, odnosno 9. Drugi krug je prekinut zbog potrošene kvote, pa je jedan od 9 padova njegova posljedica. Funkcije su vraćene (md5 jednak datoteci), pa opet 286/286.
- `mcp:brava` na `b728f9c0`: 104 provjere, palo 0. M3 nosi devet novih zabrana AI-tokena.
- Sučelje: `tests/mreza*.spec.js` **340 prošlo, 0 palo, 0 preskočeno** (`25c8a121`, cijeli skup poslije spajanja sa šavom).
- **3/3 sučelje** (`66ea5999`, spojeno kao `e673eca2`). Korisnik može označiti objavu korisnom, spremiti ju na postojeću ili novu policu i otvoriti kopiju; na kopiji, na polici i u materijalu, piše „Iz zajednice · @nadimak" s poveznicom, a kad objava više nije živa samo „Iz zajednice". Autor vidi samo broj, gost broj i poziv na prijavu.
  - Sve ide kroz `prosiri`, a klik osvježava samo svoj element, pa tekst koji korisnik piše drugdje na ekranu ostaje (test).
  - Izmjereno na 4 profila uz podmetnutu bazu: 489 prošlo, 4 pala, 147 preskočeno po dizajnu. Sva 4 pada su isti test šava, čiji popis nije znao za novi element; dopunjen je i `mreza.spec` je 140/140. **Cijeli skup poslije toga nije ponovljen.**
  - **Telefon:** `tests/mreza-telefon.spec.js` 36/36, nula nalaza (9 površina × 4 veličine), uključujući `#/u/<nadimak>` i karticu vidljivosti.
  - Pet obrnutih provjera, svaka je oborila test. Preflight izlaz 0, prvi okvir 180,5 od 200 KiB, unit 79/79.
- **Nije izmjereno:** put kroz sučelje i pravu bazu, za sve tri cigle (3/4).
- **Ostavljeno za kasnije:** tko ima kopiju starije verzije vidi „Na tvojoj polici" i kroz sučelje ne može spremiti novu, iako baza to dopušta · vrlo dugo ime materijala reže se u gornjoj traci na 320 px (postojeće ponašanje) · oznake izvora nema na pločicama na stranici profila.
- **Otvoreno, nađeno čitanjem:** polica i na kopiji nudi „Objavi u zajednicu", a baza to odbija s `objava_kopija`, za što sučelje nema poruku, pa korisnik dobije opću grešku.
- **Poznato:** IT/DE nemaju nove ključeve, pa ondje ide engleski · `53400` i `P0002` izravno iz RPC-a su HTTP 500, kroz Edge 429 i 404 · padne li Edge između kopije slika i upisa, datoteke ostaju u spremačevu privatnom prefiksu · `mreza_slike_pripremi` (M2) napravi javnu kopiju slika i za materijal spremljen iz zajednice prije nego objava padne; ostaje tako jer M2 ne smije ovisiti o stupcu iz M3.

## 2026-12-24 — MREŽA: šav za usporedne faze (`SokratMreza.prosiri`)

- `60c1cf76` (`js/mreza.js`): M3 i M4 dodaju svoje na tri mjesta (`popis-glava` · `redak` · `objava`) bez prepravljanja crtanja; uz to `osvjezi`, `rpc` i `alati`. Proširenje koje baci ne ruši stranicu ni ostala. Pravila i zašto: `docs/workflow/USPOREDNO.md`.
- Izmjereno (izvještaj): unit 79/79 · `mreza.spec` 112 prošlo, 0 preskočeno (prije bumpa) · paket `mreza` 9,1 KiB · preflight poslije bumpa izlaz 0. Obrnute provjere na jednom profilu: bez `try/catch` pada 1, bez poziva `popis-glava` 3, `redak` 2, `objava` 3.
- Nije pokriveno: odbijen Promise iz proširenja · DOM dodan prije iznimke ostaje · `osvjezi()` iz klika · proširenje koje stigne usred dohvata.

## 2026-12-24 — MREŽA 4/1: baza rasprave na STAGINGU, završni prolaz zelen

- `m4-rasprava.sql` (`13e8c63b`, grana `feat/mreza-m4`; model i odluke u zaglavlju): rasprave, komentari u dvije razine, prihvaćen odgovor, prijava teksta. Dvije migracije na STAGINGU; po izvještaju je tijelo svih 16 funkcija u bazi jednako datoteci (md5). Produkcija netaknuta.
- `npm run test:mreza-rasprava` (`e870976e`, tvrdo odbija produkciju), **prvi prolaz: 319 od 321, palo 2, preskočena 1** (granice starog računa: jedini račun stariji od 7 dana je zajednički administrator, a on nema nadimak). Obrnuta provjera: 8 okrenutih očekivanja, svako palo na svojoj tvrdnji. Nad samim SQL-om obrnute provjere nema.
- Oba pada bila su greška u SQL-u, ispravljena u `a4ed45c3` (STAGING). Potvrđeni su drugim prolazom:
  ① nit je vraćala odgovor bez roditelja → uz svaki vidljiv odgovor ide i roditelj, kao prazno mjesto;
  ② nit se tiho rezala na 300, pa je prihvaćen odgovor mogao ispasti uz `rijeseno = true` → vraća se cijela, a baza prima najviše 500 živih komentara po cilju (`komentar_puno`; svjesna granica proizvoda, ne straničenje).
  Uz to: tabulator i tvrdi razmak postaju razmak · nevidljivi znakovi se odbijaju (prolazio je naslov od pet nevidljivih) · komentar se prijavljuje samo dok je vidljiv.
- **Poznato, svjesno ostavljeno:** povlačenje prije moderacije briše tekst, pa ga administrator ne vidi (kao objava u M2) · prijava rasprave nestale brisanjem računa ostaje kao siroče u `community_text_reports`, red je ne prikazuje · `autor` je null kad je nadimak maknut · `P0002` i `53400` stižu kao HTTP 500, klijent čita `code`.
- `mcp:brava`: na ovoj grani je prvo palo 1 od 105, jer `ai_lijevak_pristanci` (M1) nije bila u inventaru ni na jednoj grani (v. ispravak uz 2/1; zašto je prošlo neopaženo: `BACKLOG.md`). Razvrstana je kao servisna u `f2c38ef5` → **106 provjera, palo 0**. Vrijedi za `feat/mreza-m4`; u zajedničku bazu ulazi spajanjem.
- **Još dva nalaza čitanja**, ispravljena u `308158d7` i potvrđena drugim prolazom: zabrana nevidljivih znakova odbijala je i složene emojije (🤷‍♀️, 👩‍🎓), jer ih spaja U+200D → on i U+FE0F prolaze, ali se ne broje u najmanju duljinu · granica 500 brojila je i povučene i uklonjene, pa bi jedan račun trajno napunio tuđu raspravu → broje se samo živi.
- **Drugi prolaz** (`f2c38ef5`): **377 od 379, palo 2, preskočena 1** (isti razlog). Oba pada su jedan nalaz: prolazio je tekst bez ijednog vidljivog znaka. Ispravak `2d9d9902` (STAGING): najmanja duljina broji samo vidljive znakove. I taj je popis nevidljivih znakova nepotpun (čitanje), pa `1f5c3543` uz to traži da **naslov** rasprave ima barem jedno slovo ili brojku (ovisi o postavci baze: `BACKEND.md` §MREŽA M4); komentar od samog emojija i dalje prolazi.
- **Završni prolaz** (test `9fa502e5`, SQL iz `1f5c3543`): `test:mreza-rasprava` **411/411, palo 0, preskočena 1** (granice starog računa), vrćen poslije zadnje izmjene SQL-a. Oba ispravka su potvrđena: odbijeni su svi naslovi s popisa nevidljivih znakova, „?????" i pet emojija; prolaze „Čšžćđ", naslov miješanih pisama i komentar „👍". Poslije toga je u testu samo ćirilično slovo zapisano kao `\u0416` (`d192fb85`, rušilo je `check:docs`): šalje se isti niz, a skripta poslije te izmjene **nije** ponovno vrćena na STAGINGU (samo `node --check`).
- Obrnuta provjera za dva nevidljiva naslova: 397/399 na tadašnjem skupu, pala točno ta dva. Za samo pravilo o slovu ili brojci **nije** rađena.
- Poznato i ostavljeno: naslov „a" + četiri nevidljiva znaka prolazi; administrator ga može ukloniti.
- Obrnuta provjera novih tvrdnji: 6 okrenutih, svaka pala na svojoj. Granica 500 mjerena je tako da je 499 komentara upisao servisni ključ, a zadnja dva `komentiraj`; punjenje kroz pravi put nije mjereno.
- **Regresija M2** poslije izmjene `prijavi_objavu`, a prije ili tijekom primjene `1f5c3543` (kao i brava 106/0; ta izmjena dira samo provjeru naslova rasprave): `test:mreza-objava` 340/340, preskočeno 2 (pet objava u 24 h i video na računu starijem od 7 dana: starost računa se ne da postaviti).
- **Tri rupe nađene čitanjem SQL-a** (sesija dokumentacije), ispravljene u `d6dada70` (orkestrator; na STAGINGU):
  ① granica 20 prijava vrijedila je samo u jednom smjeru, jer `prijavi_objavu` nije brojala prijave teksta (20 + 20) → jedan brojač `_mreza_prijava_danas` u `m2-objave.sql`, zovu ga obje; ondje je da ga ponovno puštanje te datoteke ne pregazi;
  ② povlačenje rasprave ostavljalo je naslov u bazi → briše se i naslov, a najmanja duljina vrijedi samo za živu;
  ③ povlačenje je bilo izlaz iz moderacije → `ukloni` vrijedi i na povučenom i autor dobiva razlog, kao kod objave.
- Namjerno ostaje: video i dalje broji kao vanjski sadržaj, pa ga račun mlađi od 7 dana ne može objaviti. „Spremi na policu" (M3) kopira snimku na policu, gdje bi video radio; brana je stajala do mjerenja da kopija video ne prenosi. To je **izmjereno** (zapis M3); ukidanje brane nije odlučeno.
- Prva primjena je pala na sintaksi prije ijedne izmjene u bazi; pouka u `TESTING.md` („plpgsql: `case` u uvjetu `if`-a").

## 2026-12-24 — MREŽA M2: video se u objavi ne prikazuje

- Leon: *„ugasi video u tuđim objavama"*. `726375d6`: `js/mreza.js` video blok snimke pretvara u redak teksta u obilasku `pripremiSlike`, jedinom ulazu snimke u modove, pa renderer nema zastavicu, a polica i katalog su nedirnuti. Vrijedi i za vlastitu objavu. SQL nedirnut.
- Dijalog objave kaže autoru da se video neće prikazati; tekst koji je obećavao učitavanje s YouTubea je ispravljen.
- Izmjereno (izvještaj): unit 79/79 · `mreza.spec` + `mreza-objavi.spec` 212 prošlo (prije bumpa) · preflight poslije bumpa izlaz 0. Obrnuta provjera: bez retka pretvorbe tvrdnja pada na sva 4 profila.
- Nije pokriveno: cijeli tok učenja s police i iz kataloga (kontrola samo na razini renderera) · obavijest ostaje na starom jeziku dok se lekcija ponovno ne otvori · IT/DE prijevod · authed staging spec nije vrćen.

## 2026-12-24 — IGRA: Lige privremeno skrivene u sučelju

Grana `chore/lige-skrivene`; ništa nije pushano. Leon: „ja bi to privremeno maknuo dok nismo skroz završili cijeli frontend" (izgled Liga na mobitelu), samo Lige, na svim širinama. Dvoboji ostaju.

- Prekidač `LIGE_UKLJUCENE = false` u `js/igra.js`: nema poveznice „Lige", `#/igra/lige` i `#/igra/liga/<KOD>` vode na izbor predmeta, nema league RPC-ova. Kod, CSS, i18n i baza netaknuti.
- Testovi Liga čitaju prekidač (`tests/helpers/lige.js`) i preskaču se; skriveno stanje drži `tests/igra-lige-skrivene.spec.js`.
- `9d02569f`, spojeno u zajedničku bazu mreže. Na produkciji su Lige i dalje vidljive dok ovo ne izađe.
- Izmjereno (izvještaj): unit 79/79 · preflight izlaz 0 · Playwright, šest specova na svim profilima: 121 prošlo, **7 palo**, 348 preskočeno. Palih 7 (`igra-metrika` 1, `igra-naslovnica` 6: „živa kartica se nije pojavila u 30 s") prošlo je u ponovljenom prolazu 26/26; ⚠️ **uzrok nije dokazan** i nije vrćeno na bazi bez izmjene. Obrnuta provjera: uz `true` pada svih 9 novih testova.
- Nije provjereno: izgled na uređaju · STAGING · CI.
- Skrivanje danas nikoga ne zaključava: dok su Lige skrivene iz lige se ne može izaći kroz sučelje, ali na produkciji su sve četiri tablice liga prazne (izbrojeno 24.12., izvještaj). Uvjet za isporuku je u `docs/plan/IGRA.md` §4.
- Otvoreno: `privacy.html` i dalje opisuje Lige (EN i HR).

## 2026-12-24 — MREŽA M2: nalazi recenzije i testera (klijent)

Grana `feat/mreza-m2-sve`; ništa nije pushano, baza samo na STAGINGU.

- Video blok je vanjski sadržaj i u klijentu (`sazmi()`), pa pregled upozorava isto kao SQL; `test.fail` u 12c maknut.
- Red prijava zna da je objava povučena (`stanje`): oznaka umjesto „Otvori objavu", potvrda uklanjanja kaže da se materijal više neće moći objaviti.
- Administrator uklanja i neprijavljenu objavu s njezine stranice (paket `mreza-admin`, stiže samo prijavljenom koji gleda objavu; `is_admin()`).
- `objava:` ključevi napretka brišu se s diska pri promjeni računa i pri brisanju povijesti, i kad objava nije registrirana u sesiji (BUG-050). Isto ograničenje za `node:` ključeve ostaje nepopravljeno.
- KaTeX: svježa kopija makroa po pozivu (`\gdef` više ne prelazi dalje), `maxSize: 20`, `maxExpand: 1000`.
- Brisanje materijala kad `moje_objave` padne kaže da se javna objava nije mogla provjeriti. Uklonjena objava: izbornik i Studio nude razlog umjesto obrasca.
- Studio čeka `pocisti` (najviše 1 s) prije pune navigacije.

## 2026-12-23 — MREŽA M2: recenzija baze i pozitivan put na STAGINGU

- `m2-objave.sql`: utrka objave s uklanjanjem · povlačenje nije izlaz iz moderacije (uklanjanje pogađa i povučenu i svaku živu istog materijala) · odbačena prijava smije se ponoviti poslije nove verzije · video se broji kao vanjski sadržaj.
- `tests/mreza-staging.authed.spec.js`: autor, gost, prijavitelj i administrator kroz sučelje, bez podmetnutih RPC-ova.

## 2026-12-23 — MREŽA 2/4 dopune: pregled, Studio, zabrana po nadimku

- Dijalog objave pokazuje što postaje javno i traži potvrdu autorstva; isti dijalog iz Studija (nespremljen nacrt blokira); 429 iz pripreme slika ima svoju poruku; zabrana po nadimku (postavi i ukini); GA4 događaji bez id-a korisnika.

## 2026-12-23 — MREŽA 2/4: objava s police, „Moje objave", povlačenje

- `js/mreza-objavi.js` (paket `materials`, i `editor.html`): „Objavi u zajednicu", nova verzija, povlačenje, „Moje objave", upozorenje pri brisanju objavljenog materijala.

## 2026-12-23 — MREŽA 2/5: prijava objave i red za administratora

- Prijava (razlog s popisa i napomena; gost ide na prijavu). `editor.html?view=admin`: red prijava, ukloni s obrazloženjem, ostavi, zabrana objavljivanja (`js/mreza-admin.js`).

## 2026-12-23 — MREŽA 2/6–2/8: ulazi i pravila

- Treće odredište u traci, popis zajednica `#/zajednica`, kartica na predmetu (ADR-052) · pravila zajednice, objave u uvjetima i privatnosti (HR+EN; nije pravni savjet) · generirana stranica predmeta vodi u zajednicu (`build:seo`).

## 2026-12-23 — MREŽA 2/1: baza objava (+ 2/2: slike)

- `npm run mreza:zajednice` puni `community_subjects` iz `data/catalog.js` (samo dodaje; `--dry`, `--produkcija`). STAGING: 64 predmeta, svi prolaze format; produkcija nije pokrenuta. Predmeti škola (`schools[]`) nisu zajednice.
- `npm run test:mreza-objava` (STAGING, PostgREST + Storage + JWT, pravi OAuth token): 228/228, preskočena 1 (5 objava u 24 h za račun stariji od 7 dana — starost se REST-om ne da postaviti).
- Što je test našao i što je popravljeno u `supabase/m2-objave.sql` (STAGING; PROD čeka OK): `//host` i `\\host` prolazili su kao da nisu poveznica · tek stvoren materijal dobivao je `sadrzaj_neispravan` umjesto `objava_prazna` · uklonjeni materijal mogao se odmah objaviti ponovno (`objava_uklonjena`) · `povuci_objavu` brisao je sadržaj uklonjene (sada radi samo nad živom).
- 2/2 slike, model PROMIJENJEN poslije mjerenja: prva verzija (politika nad `node-images`) pustila je da anon sam sebi izda potpisani URL na 10 godina koji preživi povlačenje i uklanjanje. Sada `node-images` ostaje čisto privatan, Edge `objava-slike` kopira slike u javni `post-images` pod ključem objave, a povlačenje/uklanjanje/nova verzija/brisanje računa šalju ključ u smeće koje briše `pocisti`.
- `test:mreza-objava` (STAGING): 340/340. Brana „10 priprema u 24 h" isprva se vraćala čišćenjem (red ključa se brisao); sada red ostaje `obrisan` 24 h.
- Dostupnost: prije `pocisti` slika je još javna; poslije njega objekta nema, a CDN predmemorija smije služiti staru sliku do 60 s (`cacheControl: '60'`). `delete-account` čisti i `post-images`.
- Čišćenje ima raspored: `pg_cron` → `pg_net` → Edge `objava-slike` (`pocisti`), adresa i javni ključ iz Vaulta.
- Odluke: priprema traži pravo na objavu · brisanje materijala ne povlači objavu (klijent upozori) · predmemorija slika 60 s. Brane `53400` izlaze kao HTTP 500.
- `mcp:brava`: razvrstane funkcije mreže, servisni `mreza_slike_*` s kontrolom servisnim ključem, živa provjera Edge `objava-slike`; 94 provjere, 59 zabrana s kontrolom, „brava drži". ⚠️ **Ispravak 24.12.:** vrijedi samo za granu `feat/mreza-m2`, gdje je izmjereno. Ondje nema `m1-ai-lijevak.sql`; poslije spajanja M1 i M2 (`feat/mreza-m2-sve`, PR #80) funkcija `ai_lijevak_pristanci` nije razvrstana, pa tvrdnja za tu granu **nije vrijedila**.
- Obrnute provjere (u skripti, baza netaknuta): običan token na mjestu AI-tokena → grupa 11 pada 9/9; krivi očekivani SQLSTATE → pada ta tvrdnja; preskočen `pocisti` poslije povlačenja → pada „slika više nije dostupna"; podmetnuto „B smije A-ov ključ" → pada. Nad SQL-om i Edge kodom obrnute provjere nema.

## 2026-12-23 — mrtva bočna traka predmeta uklonjena (`chore/mrtva-bocna-traka`)

- Dokaz: `openSidebar()` je zvao samo `tests/sidebar.spec.js`; nijedan gumb, ruta, `data-action` (zatvorena bijela lista), gesta ni tipka. Odluka „obrisati" od 06.09. (`docs/archive/RASPORED.md`).
- Van: markup, `renderSubjectsSidebar`/`openSidebar`/`closeSidebar`, `PRIMARY_PROGRAM` u `navigation.js`, `css/sidebar.css`, ključevi `sidebar.*` (en/hr/de/it), `tests/sidebar.spec.js` (klik na predmet i naslov već čuva `landing.spec.js`, `name`/`icon` čuva `verify`).

## 2026-12-23 — CI: GitHub akcije na Node 24 runtime

- `ci.yml`: `actions/checkout` v4 → v7, `actions/setup-node` v4 → v7, `actions/upload-artifact` v4 → v7 (`runs.using: node24` provjeren preko `gh api`; v4 sva tri = `node20`). Stil pinanja nepromijenjen (major tag). `node-version: '24'` projekta netaknut.
- Release notes v5–v7: nijedna breaking promjena ne dira naše ulaze (`cache: 'npm'` je izričit; nema `pull_request_target`/`workflow_run`, `registry-url` ni `git push` iz workflowa). Stvarni CI run još nije vrtio — čeka push grane.

## 2026-12-23 — `mcp:brava` razlikuje AI-token od običnog

- Dug od 22.12. izmjeren na STAGINGU: s običnim tokenom umjesto AI-tokena stara skripta i dalje je propuštala `game_league_kick`, `game_league_board`, `game_duel_result`, `admin_clear_handle` (obična sesija dobiva svoju 403/42501), uz 13 internih pomoćnika i `game_*` tablice. Rupe u bravi nema.
- Sada: AI mora dobiti potpis brave (kod **i poruka** `permission denied …` / `igra_zabranjeno` / `ai_token_forbidden` / `no_authorization`), a isti poziv obične sesije imenovan drukčiji ishod. 46 zabrana s kontrolom; 15 ispisano kao `[NE RAZLIKUJE]` (zatvoreno svima — ostaju ograda, ne dokaz brave). Obje brojke zakucane. Kontrole pišu samo po jednokratnom korisniku.
- Provjera: `mcp:brava` 2× 81/0 (80 + doseg) · obrnuto (obični token na mjesto oba AI-tokena) 47 palo = svih 46 s kontrolom + `procitaj_materijale`.

## 2026-12-23 — Moderacija nadimka: zabrana 30 dana + zapis radnje (dug iz recenzije 22.12.)

- Kvar (izmjeren na STAGINGU prije popravka): poslije `admin_clear_handle` korisnik je isti čas uzeo DRUGI nadimak — pravilo 30 dana u `set_profile_handle` gleda samo `handle is not null`, a moderacija ga upravo postavi na null. Radnja nije ostavljala trag.
- `supabase/g5c-moderacija-nadimka.sql` (STAGING; PROD čeka OK): tablica `mod_actions` (samo dodavanje, RLS bez politika, bez grantova, FK `on delete set null`) · `profile_identity.handle_blocked_until` · `admin_clear_handle` postavlja zabranu i piše zapis (potpis i odgovor isti) · `set_profile_handle` odbija s postojećim `handle_cooldown` (klijent ga već prevodi, nema izmjene u `js/`).
- `test:igra-odrzavanje` 28/28 (na starom SQL-u 18/28: padaju O5 zabrana i O6 zapis). Kontrole: nemoderirani korisnik postavlja nadimak; poslije isteka zabrane moderirani opet smije; `mod_actions` ne čita ni anon, ni prijavljeni, ni admin izravno.
- `mod_actions` je namjerno opća (action · target_kind · target_id · reason · detail): faza MREŽA piše u istu tablicu.

## 2026-12-23 — MREŽA postaje tekući plan (ADR-052); IGRA pauzirana do pilota

- Leon: *„idemo prema socijalnoj mreži kao reddit, treba nam plan cijeli za sve"*; glavno su **objavljeni materijali** (editor ili MCP), a najbitnije da se korisnik **sam spoji na MCP**.
- Odluke M0 (anketa u sesiji): piše svaki prijavljeni s nadimkom · gost čita · treće odredište u traci · moderiraju administratori, 16+ · mreža ne ovisi o pilotu igre · VIDEO ostaje pauziran.
- Istraženo prije plana (5 agenata, samo čitanje): temelj `handle`/`visibility` je na PRODUKCIJI od 24.09. (rečenica u CLAUDE.md da PROD čeka bila je zastarjela — maknuta) · lige su predložak za grupe · osobni materijal je potpuno privatan, dijeljenje linkom NIJE izgrađeno · `node-images` je privatan bucket (objava mora kopirati slike) · shema pušta vanjski `href` · spajanje AI-ja: desetak ručnih radnji, ChatGPT nikad isproban, `ai.html` i prijava u imenik stoje na nespojenoj grani `feat/imenik`, naslovnica još piše „uskoro".
- `docs/plan/MREZA.md` (M0–M8; M1 SPOJI AI i M2 OBJAVA I MODERACIJA razrezani na cigle) · ADR-052 · `IGRA.md` ⏸️ (faza 5 čeka pilot) · PRD i UGC_SPEC usklađeni (kriteriji prihvaćanja za objavu i društveni sloj) · indeks i ROADMAP.
- Web-provjera uvjeta AI klijenata (službena dokumentacija, 23.12.; nije isprobano na računu): Claude Free smije 1 vlastiti konektor, put je `claude.ai/customize/connectors` → Add → Add custom connector, callback samo `claude.ai/api/mcp/auth_callback` (`claude.com` ne treba), postoji poveznica koja unaprijed ispuni obrazac (claude.com/docs/connectors/building/directory-vs-custom) · imenik: `claude.ai/directory/manage`, traži plaćeni plan, `title` i `readOnlyHint`/`destructiveHint` na svakom alatu (claude.com/docs/connectors/building/submission) · ChatGPT: vlastiti MCP samo web, po help članku Business/Enterprise/Edu (help.openai.com/en/articles/12584461), callback `chatgpt.com` · Gemini samo SAD · Mistral (besplatni, DCR) i Grok mogući, neisprobani.
- Otvoreno za Leona (plan §7): materijal izvan kataloga · licenca kopije pri „Spremi na policu" · pragovi mjerenja.

## 2026-12-23 — MREŽA 2/3: zajednica predmeta, objava i učenje iz snimke (paket `mreza`)

Grana `feat/mreza-m2-klijent`; ništa nije pushano. Rute `#/zajednica/<predmet>` i `#/zajednica/<predmet>/<objava>` (ulaz za sada samo adresom). `js/mreza.js` zove samo `zajednica_popis` i `objava_citaj` (i gost).

- Snimka se uči kao sintetički predmet `objava:<uuid>` (isti put kao `node:`); `node_content` se ne čita. Napredak pod istim ključem, prijavljenom ulazi u sinkronizaciju.
- Renderer: opt-in `podrijetlo: 'objava'` — poveznica prema van (i `legacy-html`) izlazi kao tekst; katalog i osobni materijal nepromijenjeni. Obrnuta provjera: bez zaštite padaju unit i dva speca.
- Slike snimke: oznaka `post-img:<ključ>/<broj>.<ext>` → javni URL iz bucketa `post-images`, bez potpisa (i gost); svaki drugi `src` u snimci (vanjski, `node-img:`) izostaje. Bazu i kopiranje slika ova cigla ne dira.
- Video-tab, vježbe i slijepa karta u tuđoj snimci ne postoje.
- Ključevi `mreza.*` su u `js/i18n.js` (brana traži DICT u jezgri): prvi kadar 173,2 → 174,9 KiB od 200.
- Otvoreno (nije dirano): u OSOBNOM materijalu slika u kviz-pitanju s oznakom `node-img:` se ne prikazuje (`quiz.js` je ne razrješava).

## 2026-12-23 — MREŽA 1/2 dopuna: pristanci iz sheme `auth` (SQL)

- `supabase/m1-ai-lijevak.sql` (STAGING; PROD čeka OK): `ai_lijevak_pristanci()` — samo brojevi (korisnika s pristankom, aktivnim, po AI-ju prema adresi povratka klijenta, s pristankom i predanim nacrtom, zahtjevi po stanju). `SECURITY DEFINER`, `search_path = ''`, EXECUTE samo `service_role`. Izuzima administratore, početne igrače i ispitne račune.
- `npm run ai:lijevak` je zove GET-om (ostaje read-only) i pri svakom pokretanju provjeri da je anon NE smije zvati (staging: 401). STAGING danas: 1 od 6 pravih računa ima pristanak; Auth čuva stare zahtjeve samo djelomično (`zahtjevi_od`), pa „odbijeno/isteklo" nije povijest.
- „Prvi materijal kroz AI" ne traži novu oznaku: `node_drafts_predani` već veže nacrt i materijal (čisti se poslije 7 dana → donja granica).

## 2026-12-23 — MREŽA 1/4: gumb „Dodaj u Claude"

- `js/connect-ai.js`: na kartici Claude glavni gumb vodi na Claudeovu poveznicu koja otvori „Add custom connector" s već upisanim imenom (`Sokrat Study`) i adresom; koraci s tri duga na tri kratka. Adresa za kopiranje i ručni put ostaju kao rezerva. ChatGPT ostaje ručan (takve poveznice nema). Ista poveznica u `ai.html`.
- ⚠️ Poveznica je iz službene dokumentacije (claude.com/docs/connectors/building/directory-vs-custom, 23.12.), **nije isprobana na živom računu**: preglednik pod našom kontrolom ne smije u Claudeove postavke, a Leonov račun već ima konektor. Treba je kliknuti netko čiji Claude Sokrat još nema.
- Unit: točan oblik poveznice, kodiranje adrese s `&`, ChatGPT je nema. `landing.spec`: gumb nosi poveznicu, kopiranje ostaje.

## 2026-12-23 — MREŽA 1/1: javne upute za AI konektor i istina na naslovnici

- Sadržaj grane `feat/imenik` (`0c7a8fec`) prenesen ručno: `ai.html` (HR/EN), privatnost §8 (Djeca → 9 i 9a, Izmjene → 10, Kontakt → 11), FAQ kartica, `docs/workflow/CLAUDE_IMENIK.md`, brane za novu stranicu.
- Tvrdnje provjerene prema kodu i ispravljene: token prijave AI aplikacije nosi e-adresu i podatke računa (grana je pisala da AI do njih ne dolazi); nacrti i pomoćni zapisi brišu se pri sljedećoj uporabi, ne sami (nema `pg_cron`-a za njih); Claude/ChatGPT paketi i trajanje zahtjeva nisu provjerljivi iz koda pa nisu navedeni kao činjenica.
- Naslovnica: sekcija „uskoro / Tvoj AI će ti ga napisati" zamijenjena opisom onoga što konektor danas radi, s gumbom (isti prozor kao hero) i poveznicom na upute; prozor za spajanje dobio „Detaljne upute".
- Dopuna (orkestrator): **stranica odobrenja kaže što AI aplikacija dobiva.** Izmjereno na STAGINGU pravim OAuth tokenom jednokratnog korisnika: token nosi `email` i `user_metadata`, a `/auth/v1/user` mu vrati cijeli korisnički objekt (uklj. `identities`). `oauth.scope` je dotad pisao samo „moći će vidjeti tvoje materijale" — sada: čitati, stvarati i mijenjati + e-adresa i osnovni podaci računa (HR/EN/IT/DE). `odobrenje.spec` ③ to tvrdi; 20/20 na dva profila.

## 2026-12-23 — MREŽA 1/2 + 1/3: lijevak spajanja AI-ja i prijava prije uputa

- **1/2:** `js/connect-ai.js` šalje `ai_upute_otvorene {odakle, prijavljen, ai?}`, `ai_adresa_kopirana {ai}`, `ai_otvoren {ai}` (bez pristanka tih). GA4: nov parametar `ai` (`odakle`/`prijavljen` postoje). `npm run ai:lijevak` = read-only brojke iz baze (staging po defaultu, `--produkcija` samo GET).
- **Nije ugrađeno:** `ai_odobrenje_*` (`odobrenje.html` ne učitava GA — odluka), `ai_prvi_materijal` (klijent ne zna je li materijal od AI-ja). OAuth pristanci i ishodi traže SQL funkciju nad `auth` shemom.
- **1/3:** odjavljen u prozoru „Spoji AI" prvo dobiva prijavu, poslije nje se prozor sam vrati na korake (i nakon Googleova redirecta, oznaka `sokrat-cai-nastavi`, 30 min). `odobrenje.js`: istek ima vlastitu poruku sa sljedećim korakom.
- **Recenzija, popravljeno:** nastavak je trošila stara skrivena kartica umjesto one iz potvrdnog maila (sad samo vidljiva); `ai.html` je citirao staru poruku o isteku (vezano testom); „token is expired" više se ne čita kao istekao zahtjev.
- Odustajanje od prijave briše oznaku nastavka, osim kad je mail poslan (`data-ceka-mail` u `js/auth.js`) ili je put Googleov redirect.
- Natpis gumba je cijeli ključ `connectAi.addTo` (DE više nije „Hinzufügen zu Claude"); sekcija naslovnice javlja `odakle: 'naslovnica'`, hero `'hero'`.

## 2026-12-22 — IGRA 3/7, prvi dio: BAZA na PRODUKCIJI (Leonov OK)

- Prije: `npm run backup` (`backups/2026-12-22_213720/`, 615 redova). Stanje PROD-a: `f2_temelj_mreze` i `g2_igra_tezina` već tamo (24.09. / 15.12.); `f2` se razlikovao od STAGINGA samo u CRLF/uvlaci → nije ponovljen. `pg_cron` nije bio uključen (uključuje ga `g4s`).
- Primijenjeno redom, svaka datoteka kao svoja migracija: `g2` (ponovno, zbog glasa 4/H) → `g3` → `g3b` → `g3c` → `g4` → `g4s` → `g4b` → `g4h`.
- Provjera: PROD == STAGING za sve 47 funkcija (tijelo bez komentara i razmaka · `security definer` · `search_path` · granovi), 10 tablica (RLS bez politika, granovi, stupci), 32 indeksa, okidač i 3 cron posla. Živo kroz anon REST: `game_landing`/`game_leaderboard`/`game_rank_preview`/`game_tezina` 200, `game_my_leagues` i `_igra_odrzavanje` 42501.
- Početni igrači (Leon 22.12., privremena iznimka od ADR-045): `scripts/igra-pocetni-igraci.js` dobio izričitu zastavicu `--produkcija` (bez nje i dalje samo staging; uz nju mora biti PROD ref) — obrnuto provjereno oba odbijanja; na PROD-u 20/20, nadimci prethodno provjereni (nijedan zauzet ni rezerviran), svih 15 njihovih predmeta u bazi s ≥ 54 pitanja.
- Ostaje za 3/7: PR grane na `main` (klijent faza 2–4 + privacy 2a) — zaseban izričit OK.
- Iz ranije, nezapisano: 4. Playwright shard u `ci.yml` (shard 3/3 je udario 25 min) i `overflow-wrap` na pozivu u dvoboj (320 px pucao s 'W'×20 na Linux fontovima).

## 2026-12-22 — IGRA faza 4, cigla 4/6 (drugi dio, 4/6 gotov): GA4 dijeljenja kartice

- `js/igra.js` `crtajPodijeli`: `igra_podijeli {predmet, izazov 1|0}` na klik i `igra_podijeli_ishod {predmet, nacin: share|odustao|preuzimanje|greska}`; `SokratIgraKartica.podijeli()` sad razrješuje Promise nazivom ishoda (ponašanje za korisnika isto). Nikad km, nadimak, link ni tekst.
- Testovi: `tests/igra-metrika.spec.js` +6 (4 ishoda, dvoklik na `share`, lokalna vježba, bez pristanka).

## 2026-12-22 — IGRA faza 4: spoj 4/5 u fazu (kartica × dvoboj)

- Recenzija 4/5, nalaz #1: kraj DVOBOJA nudio je „Podijeli rezultat" — prvi koji završi poslao bi km protivniku prije njegove igre (4/4 ih skriva dok oba ne završe). Popravak u spoju: `zavrsi()` u dvoboju ne crta karticu (`js/igra.js`). Test u `tests/igra-dvoboj.spec.js` (nesudionik do kraja): modul kartice JE učitan, a gumba nema; obrnuta provjera bez uvjeta pada.
- Konflikti spoja: ~80 datoteka samo `?v=` tokeni (provjereno skriptom da se hunkovi razlikuju jedino u tokenu) → `npm run bump`; PROGRESS oba unosa.

## 2026-12-22 — IGRA faza 4, cigla 4/6 (prvi dio): GA4 lige i dvoboji

- `js/igra.js` (odjeljci 6 i 7) šalje kroz `SokratMetrika.dogadaj` (gate u `consent.js` nedirnut; tamo samo popis u komentaru): `igra_liga_osnovana|ulaz|izlaz|izbacen_clan {predmet}`, `igra_liga_ulaz_neuspjeh {razlog: nema|izbacen|puna|tvoja_granica|ostalo}`, `igra_dvoboj_stvoren|prihvacen {predmet}`, `igra_dvoboj_otvoren {predmet, uloga}`, `igra_dvoboj_kraj {predmet, ishod: pobjeda|poraz|nerijeseno}`. Parametri nikad ne nose kod lige, id dvoboja ni nadimak. Liga i dvoboj okidaju tek po uspjehu RPC-a (izlaz/izbacivanje poslije potvrde); `otvoren` i `kraj` jednom po dvoboju u učitavanju stranice (`dvobojVidjeno`), pa ponovno crtanje i popstate+hashchange ne udvostručuju.
- Testovi: `tests/igra-metrika.spec.js` +14 (lažni Supabase, tvrdnja da JSON događaja ne sadrži kod/id/nadimak). Obrnuta provjera: bez `igra_liga_izlaz` i bez dedupe-a pada 5 testova.

## 2026-12-22 — IGRA faza 4, cigla 4/H: otpornost SQL-a igre (STAGING)

- Iz holističke recenzije SQL-a igre: `g2` brana PRIJE skena gradiva · `g3` `_igra_mjeri` 60/min + jedan glas po pitanju u danu, `_igra_dnevni` brava (advisory) i ne pamti prazan popis, `game_start_run` advisory lock, izazov od jučer zatvoren (`zatvoren_dan`) · `g4` indeks `game_league_bans(user_id)` · `g4s` `_igra_je_seed` · novi `g4h`: noćni posao + `admin_clear_handle` (is_admin, nadimak se REZERVIRA).
- Recenzija cigle → popravljeno: ① `game_record_answer` (put obične igre) broji u težinu samo PRVI odgovor prijavljenog na pitanje u danu (prije: skripta s jednim računom ~43 000 glasova/dan); ② noćni posao je procedura `_igra_noc()` s COMMIT-om PO PREDMETU (kao jedna funkcija držao je bravu i necommitan red svakog predmeta do kraja posla → prvi gost dana čekao). Procedura namjerno nema `security definer`/`set search_path` — Postgres inače ne dopušta COMMIT; EXECUTE nema nitko, cron radi kao vlasnik. Cron 22:01 i 23:01 UTC (HR ponoć zimi i ljeti).
- Provjera (STAGING): `test:igra-tezina` 12/12 (T7 sad na jednokratnom korisniku — zajednički račun je pitanje već odgovorio danas; novi T8 „drugi odgovor ne pomiče težinu", obrnuta provjera: s `v_glas := true` T8 pada 244→245), novi `test:igra-odrzavanje` 16/16 (anon/ne-admin = točno 42501, admin čisti i rezervira nadimak; obrnuta provjera 13/16), `test:igra-izazov` 52/52, `lige` 81/81, `dvoboj` 82/82; probni cron `call public._igra_noc()` = succeeded. Preflight zelen.
- Odgođeno (ne gubi km): `game_answer` u trenutku ponoći vraća grešku umjesto `{gotovo, razlog:'zatvoren_dan'}` → cigla klijent+SQL · `admin_clear_handle` ne pokreće 30-dnevni cooldown i nema audit. PROD ništa od ovoga nema (3/7).

## 2026-12-22 — IGRA faza 4, cigla 4/4: klijent dvoboja

- `js/igra.js` (odjeljak 7): ruta `#/igra/dvoboj/<uuid>` (neispravan uuid = poruka, nula RPC; gost = poziv na prijavu, nula `game_duel*`); stanja iz `game_duel_view` (poziv + prihvati · zauzet · isteklo · čeka · protivnik igra · nastavi · ishod). Utrke kao u ligama (`ligeSeq`), dvoklik na prihvati/nastavi = jedan poziv.
- Igra postojećeg runa: `zapocni(sid, dv)` (bez kopije logike igre); kraj dvoboja bez mjesta dana i bez „Igraj ponovno", s vezom na ishod, rekord vježbe se ne dira. Kraj izazova dana (prijavljen): `Izazovi kolegu` → link + dijeli. „Moj napredak": sekcija `.igra-dvoboji` iz `game_my_duels`.
- `js/navigation.js` (ruta), `js/i18n.js` (HR+EN `igra.duel*`), `css/igra.css`. Nije rađeno: GA4 (4/6), slika rezultata (4/5), tests/ (tester).
- Recenzija 4/4: (1) protivnik bez drugih igara vidi dvoboje (prazno stanje se provjerava i po dvobojima), (2) `game_my_duels` najviše 2,5 s čekanja, (3) ako karta ne stigne poslije prihvata, `Nastavi` ponovno zove accept.
- Provjera: `npm run preflight` izlaz 0. Playwright specove vrti tester.

## 2026-12-22 — IGRA faza 4, cigla 4/5: dijeljenje rezultata kao slike

- `js/igra-kartica.js` (`SokratIgraKartica.nacrtaj/podijeli`): canvas 1080×1350 u AKTIVNOJ temi (tokeni iz :root; zasebna svijetla paleta bila bi kopija boja), obala + ruta + točka iz `karta.json` (položaj kroz `SokratIgra.polozaj`), tekst kroz `fillText` s „…" po širini. Web Share s datotekom; bez njega preuzimanje + link u međuspremnik. Bez poslužitelja i vanjskih zahtjeva.
- Kuka u `zavrsi()`: samo `crtajPodijeli()` + gumb `.igra-podijeli-rezultat`; slika se crta unaprijed da klik ostane unutar geste. Paket `igra` u `loader.js`.
- `@handle` na kartici: kartica ga crta samo ako joj `p.ime` stigne, a `zavrsi()` u `js/igra.js` šalje `ime: null` → **danas kartica nikad nema handlea**. Čitanje `profile_identity` NIJE napravljeno (nije u opsegu 4/5; ako se želi, zasebna cigla). Bez SQL-a.
- Rezerva Web Sharea: greška iz `navigator.share` koja nije `AbortError` pada na preuzimanje + kopiranje linka; `AbortError` = tišina.

---

## 2026-12-22 — IGRA faza 4, cigla 4/3: dvoboj na isti set (SQL, STAGING)

- `supabase/g4b-igra-dvoboj.sql`: izazov iz SVOG izazova dana (ne vježbe) → link; protivnik (prvi prijavljeni) igra run s istim `dan` (isti bazen i poredak, isto prvo pitanje); ishod tek kad oba završe, samo sudionicima; rok 7 dana; 20 dnevno; napušten run (> 1 h) se zaključa pri prvom čitanju ishoda. Protivnikov run ne broji za ljestvicu.
- Recenzija: km otkriveni pa igra dalje (→ zaključavanje), niz dana kroz stari `dan` (→ `g3b` broji dan STVARNE igre po `pocetak`), branje najboljeg runa (→ samo izazov dana), indeksi FK-ova. Test našao `nastavljen: null` (→ boolean).
- Provjera: `npm run test:igra-dvoboj` 82/82 (⏭️ D10: granica 20/dan nije mjerena), `test:igra-izazov` 52/52 poslije izmjene g3b; obrnuta provjera 5 tvrdnji.

## 2026-12-22 — IGRA faza 4, cigla 4/2: klijent lige

- **4/2** `js/igra.js` (odjeljak 6 „LIGE"), `js/navigation.js`, `css/igra.css`, `js/i18n.js` (HR+EN). Rute `#/igra/lige` (moje lige · osnuj · uđi kodom) i `#/igra/liga/<KOD>` (ljestvica Danas · Ovaj tjedan · Svih vremena, podijeli, izađi, vlasnik izbacuje). Član lige odmah vidi ljestvicu (bez `join`); nečlan dobiva gumb za ulazak, `ok:false` → poruka po razlogu. Gost vidi poziv na prijavu i NE zove bazu. Ime lige ne postoji (nema slobodnog teksta): „predmet · kod". Poveznica `a.igra-lige-ulaz` na izboru predmeta i u „Moj napredak". Bez SQL-a, bez GA4 (to je 4/6).
- **4/2 recenzija:** utrka razdoblja (brojač po pozivu) · izbor predmeta samo iz `subject_content` (uz pad na puni popis) + 22023 → `igra.leagueBadSubject` · ponovljeni SIGNED_IN ne briše ekran (precrtava se samo kad se promijeni `user.id`) · oznaka koda samo uz ispravan oblik · zaštita od dvoklika (Izađi/Izbaci) · poruka ostaje u DOM-u (bez `display:none`) da čitač zvuka objavi `role=status`.

---

## 2026-12-22 — IGRA faza 4, cigla 4/1: lige s kodom (SQL, STAGING) + početni igrači (ADR-051)

- **4/1** `supabase/g4-igra-lige.sql` (STAGING): lige vezane za predmet, kod od 6 znakova (32-slovna abeceda, `gen_random_uuid`), osnivač = vlasnik, izlazak bilo kad, predaja najstarijem članu (okidač; i brisanje računa), zadnji izađe → liga nestaje. `kick` + `game_league_bans` (izbačeni ne može natrag). Ljestvica lige = pravila `game_leaderboard`, svi članovi i s 0 km, ime = handle ili NULL. Granice: 200 članova · 20 liga · 5 osnivanja/dan (zapis, ne živi retci) · 20 krivih kodova/sat. Recenzija našla 2 utrke (okidač predaje, rate-limit paralelno) → advisory lock po korisniku + `for update`; ispravljeno.
- Provjera: `npm run test:igra-lige` **81/81** dvaput (6 jednokratnih korisnika, sve pometeno uklj. račune; L13: 25 paralelnih krivih kodova → točno 20 + 5×53400) · obrnuta provjera: L6/L7/L9/L13 padaju kad se očekivanje pokvari.
- **Početni igrači (ADR-051, Leon: privremeno):** `supabase/g4s-igra-pocetni.sql` + `npm run igra:pocetni` (STAGING): 20 računa (`@sokrat-pocetni.invalid`), `game_seed_users`, `pg_cron` `igra-pocetni` svaki sat u :07 (8–23 h HR). Ručni jednokratni dan: 35 izazova; naslovnica `statistics-hr` top 3 + 19 igrača danas. Uklanjanje: `npm run igra:pocetni -- --ukloni`. ⚠️ Prije PROD-a uskladiti predmete s onima koji na PROD-u imaju dnevni izazov (na stagingu `mia_h` nema nijedan).

## 2026-12-22 — IGRA faza 4, cigla 4/0: veza s kraja igre u kartice/kviz

- Ekran kraja (gost i prijavljeni, izazov i vježba) ima `div.igra-u-gradivo` s dva pravila `<a class="igra-u-gradivo-veza" data-mod="flashcards|quiz">` (href `#/subject/<sid>/<lekcija>/<mod>`), ispod reda `igra-gumbi`. Klik: `metrika('igra_u_gradivo', {predmet, odakle:'kraj', mod})` jednom, pa `navigateTo('study')`.
- Lekcija: ona s najviše promašaja u igri (pitanja bazena sad nose `lekcija`); inače `final`/prva iz kataloga; neodrediva = veza se ne crta. Izbor lekcija izvučen u `izvorLekcija()` (dijele ga bazen, „Moj napredak" i kraj) — nema kopije.
- i18n `igra.endFlashcards`/`igra.endQuiz`; CSS u `css/igra.css`; komentar događaja u `js/consent.js` (GA ponašanje netaknuto).

## 2026-12-22 — IGRA faza 3, cigla 3/5b: top 3 naslovnice s imenima po pravilu ljestvice

- **Leonove odluke 22.12.:** 3/7 (PROD SQL + merge) **ne još** · top 3 naslovnice **imena odmah** · gosti/pejsmejker na ljestvici **kasnije** · veza s kraja igre u kartice/kviz **da** (cigla 4/0) · cigle faze 4 (4/0–4/6) **OK**, dijeljenje rezultata (4/5) **kroz Edge Function**.
- `game_landing` (g3c) više ne filtrira `visibility = 'public'`: top 3 = prva tri ljestvice „Danas", `ime` = nadimak ili NULL (prvo `limit 3`, pa tek onda join na ime). Klijent NULL crta kao „Igrač"/„Player" (`igra.player`). Primijenjeno na STAGING.
- Provjera: `npm run preflight` izlaz 0 · `test:igra-izazov` 52/52 (I13: nadimak privatnog računa JE u top 3 s točnim mjestom/km; nadimak vraćen u `finally`) · `igra-naslovnica.spec` 25/25 · obrnuta provjera: klijent bez zamjene → `1. null · 310 km`, pada; simuliran filter → I13 pada.

## 2026-12-21 — IGRA faza 3, cigla 3/6: GA4 događaji igre

- `js/igra.js` šalje kroz `SokratMetrika.dogadaj` (tih bez pristanka): `igra_start`, `igra_kraj` (km, pitanja, točnih, mjesto = stanica, prijavljen), `igra_ponovi_put`, `igra_u_gradivo` (samo s „Moj napredak"; kraj igre nema vezu u gradivo), `igra_prijava_s_kraja`. Bez teksta pitanja i nadimka. Popis u komentaru uz `SokratMetrika` u `js/consent.js` (gate nedirnut).
- `game_start_run` (g3) vraća `nastavljen`/`tocnih` — nastavljena igra ne šalje drugi `igra_start`. Izmjereno: preflight 0 · Playwright 215 passed / 0 failed / 213 skipped · `test:igra-izazov` 50/50 (te2) i 51/51 (macroeconomics-hr, put nastavka) · **CI na `7a25ef63` zelen na svim poslovima** (lint, authed, 3 sharda, gate).
- **Faza 3 staje (zastanak na kraju faze).** Ostaje 3/7: PROD SQL redom `f2-temelj-mreze` → `g3` → `g3b` → `g3c`, pa merge grane na `main` — oboje samo uz Leonov OK. Odluke 22.12. (Leon) su u zapisu 3/5b.

## 2026-12-21 — IGRA faza 3, cigla 3/5: živa kartica na naslovnici (klijent)

- `#landingIgra` dobiva `.hero-igra-uzivo` (broj igrača danas s HR množinom, predmet, top 3, poziv) iz RPC-a `game_landing`; `href` → `#/igra/<predmet>`. Bez podataka/greške kartica ostaje faza 1. Keš 5 min u `sessionStorage` (`sokrat-igra-naslovnica`); `sokrat:lang` precrta iz keša.
- Kod u `js/navigation.js` (paket `igra` se na naslovnici ne učitava); `js/igra.js` sad sprema `zadnji` predmet; `js/i18n.js`, `css/landing.css`. Treba `g3c-igra-naslovnica.sql` na bazi.
- Provjera: `npm run preflight` izlaz 0; `tests/igra.spec.js` 36 prošlo.

## 2026-12-21 — IGRA faza 3, cigla 3/4: napredak prijavljenog (klijent)

- Ruta `#/igra/napredak` (`navigateTo('igra', { napredak: true })`): niz dana, rekord po predmetu, zadnje igre, promašena pitanja (tekst + točan odgovor iz gradiva, hash `kljucTeksta`) s vezom na `#/subject/<id>/<lekcija>/quiz`; gost vidi poruku i prijavu; RPC `game_my_progress`, pad = poruka, ne greška.
- Ulazi: izbor igre i kraj izazova (`a.igra-napredak-ulaz`), profil (`.profil-igra-niz`, samostalan RPC poziv). Datoteke: `js/igra.js`, `js/navigation.js`, `js/profile.js`, `js/i18n.js`, `css/igra.css`, `css/profile.css`.
- Provjera: `npm run preflight` izlaz 0; `tests/igra.spec.js` 36 prošlo.

## 2026-12-21 — DOCS › CLAUDE.md: tim je Leon + Simon (grana `docs/claude-md-simon`)

- Zaglavlje više ne tvrdi „jedan suradnik": Simon Seifert je suosnivač od 16.12. (write na repo, Developer u Supabase orgu); push na `main` i dalje traži Leonov OK.
- Stavka o otkazanom content-suradniku skraćena (ponavljala je zaglavlje) → CLAUDE.md ostaje ispod budžeta `check:docs` bez dizanja praga.

---

## 2026-12-20 — STUDIO › nacrt preživi reload i otvara se u uređivanju (grana `fix/nacrt-reload`, issue #33)

- Uzrok: nacrt živi samo u localStorageu, a `loadNode` je čitao samo `node_content` → `_draftMode=false` → „Ova skripta još nema sadržaja"; nacrt se vraćao tek klikom na Uredi.
- Popravak: `SokratDraft.peek` (`js/draft-store.js`), `studioBridge.hasNodeDraft` (`js/admin.js`), u `loadNode` poslije `setNode` → `bridge().enter()` (`js/studio.js`).
- Testovi: 4 unit testa za `peek`; authed `reload:` u `tests/node-editor.authed.spec.js` (obrnuta provjera: bez poziva pada).

---

## 2026-12-20 — NAVIGACIJA › Natrag iz moda / kviz preživi Natrag+Naprijed (grana `fix/kviz-povijest`, issue #34)

- Uzrok: `syncSectionRoute` je mod mijenjao `replaceState`-om, pa je unos lekcije bio JEDINI unos → Natrag je izlazio na naslovnicu; Naprijed je pozivao
  `navigateTo('study')` koji lekciju učitava ispočetka (kviz resetiran).
- Popravak (`js/navigation.js`): push samo pri prijelazu home → mod, inače replace (uz `history.state`); `applyRoute` za istu učitanu lekciju zove samo
  `switchSection`; `navigateTo('study')` postavlja `nav.section` na `data.section || 'home'` (nije naslijeđen mod prošle lekcije). Pokušaj iz PR-a #40 (čuvar u
  `switchSection`) NIJE preuzet: gutao je klikove na tabove dok se lekcija učitava.
- Mjereno: `tests/kviz-povijest.spec.js` 4/4 zeleno; obrnuto (stari `navigation.js`) 4/4 pada.

---

## 2026-12-17 — JEZICI › it/de kao lijeni paketi, samo na izbor (grana `fix/lanac-jezici`, PR #66, [ADR-050](DECISIONS.md))

- Odluka (Leon, recenzija): uređaj `it`/`de` bez spremljenog izbora dobiva **engleski**; it/de samo kad ih korisnik izabere. Rječnici se ne šalju svakom posjetitelju.
- `js/i18n.js` zadržava en+hr (202 KB → 125 KB sirovo); `it`/`de` su izvučeni u `js/i18n-it.js` / `js/i18n-de.js` (964 vrijednosti svaki + `topbar.langCode` ostaje u jezgri;
  prije 965 it / 965 de, izmjereno kroz `vm` obje verzije). `i18n.js` ih dovlači dinamičkim `<script>` s istim `?v=` tokenom, pad = engleski bez petlje.
- `boot.js`: bez izbora samo `hr` uređaj → `hr`, ostalo `en`. `check:i18n` čita pakete (ključ izvan DICT-a = pad), `check:budget` pada ako paket dospije na posjetiteljev put
  (prvi kadar 188,8 → 164,2 KiB), `check:hover` sada čuva i `css/lang-picker.css` (hover bez prefiksa je bio nalaz, popravljeno).
- `legal.lang` nabraja sva četiri jezika (bez njemačkog bio netočan); komentar u `js/video-player.js` ispravljen (glas ide po `<html lang>`, ne po jeziku gradiva).
- `CLAUDE.md` vraćen ispod budžeta `check:docs` (redak o i18n skraćen na pointer).

---

## 2026-12-16 — ŠKOLA › treća jedinica „Pisano zbrajanje i oduzimanje" (grana `feat/skola-pisano-zbrajanje`)

- Motor: jedinica `pisano-zbrajanje-oduzimanje` (MAT OŠ A.4.2 i B.4.1), pet tema: `pzb` pisano zbrajanje, `poo` pisano oduzimanje (uklj. nule u
  umanjeniku), `veza` veza zbrajanja i oduzimanja (nepoznati član, provjera), `jed` nepoznati broj u jednakosti (slovo kao broj), `nej` nejednakosti.
  Izvor: `src/topics/pisano.ts`, `src/topics/jednakost.ts`, `src/written.ts` (stupci, prijenos/posudba, opis po stupcima); `Question` dobiva
  `written` i `rel` da dijagnoza i lekcija vide račun. Novi nazivi greške: prijenos, posudba, posudba preko nule, manja od veće, granica.
- Svaki odgovor se izračuna iz operanada. `test/pisano.test.ts` (3000 sjemena po generatoru) čita zadatak natrag IZ TEKSTA i ponovno ga računa
  neovisnim kodom; fuzz provjerava i „undefined/NaN". Račun je jedan veliki redak (`big`); stupčani prikaz za pitanje traži novu `Visual` + CSS (lekcija ga već ima).
- Katalog: jedinica dodana u `content.practice.units`; `tests/skola.spec.js` dobiva test treće jedinice i `compare` iz nje.

---

## 2026-12-16 — ŠKOLA › VJEŽBAJ (grana `feat/skola-vjezbaj`)

- Osnovna škola dolazi na Sokrat bez računa: `#/skola` → razred → predmet → vježbanje (4. razred, Matematika). Zadatci, provjera, lekcija o
  grešci i napredak su iz motora vježbi (`platform/packages/practice`, vitest u pnpm workspaceu), koji se esbuildom (točna verzija) pakira u
  `js/vendor/practice-engine.js`; sučelje `js/vjezbaj.js` + `js/vjezbaj-jezgra.js` (lijepilo bez DOM-a) + `css/skola.css`, paket `vjezbaj`.
- Katalog: zaseban ključ `schools[]` (ne `faculties`/`subjects`, jer ih dvadesetak potrošača čita kao špilove); `npm run verify` provjerava da svaka
  `content.practice.units` jedinica postoji u vendoranom motoru. Brana `npm run check:practice` (node-only hash izvora u zaglavlju) je u preflightu i CI-ju.
- Dječje područje: u traci nema „Sign in" ni „My materials" (`body.on-skola`), nikakav upis prema poslužitelju (test to mjeri), mete ≥ 48 px, bez
  timera/ljestvice/chata. Ljepljiva je samo donja ploča s gumbom; brojčanik teče sa stranicom (ljepljiv brojčanik je padao na `phone.spec` ② i ④).
- `privacy.html` §8a „Djeca i područje Škola" (HR+EN). **Pravni tekst čeka Leonov pregled.**

---

## 2026-12-16 — ROKOVI / MOJ STUDIJ / MERLIN (grana `feat/merlin-rokovi`)

- Nova ruta `#/rokovi` (+ `/studij`, `/merlin`) za prijavljene: rokovi (Danas / Ovaj tjedan / Kasnije, zagrebačko vrijeme,
  grupe i "Tvoj termin"), Moj studij i povezivanje Merlina (link kalendara, puni pristup uz `launch.php`). Ulaz je na
  naslovnici samo za prijavljene (`#landingRokovi`). Podaci iz Sokratova API-ja (`/v1/merlin*`) s Supabase pristupnim
  tokenom kao `Bearer`; `connect-src` u `vercel.json` dopunjen za `sokrat-api.sokrat-api.workers.dev`.
- Paket `rokovi` u `js/loader.js`; čista jezgra `js/rokovi-jezgra.js` (unit: `tests/unit/rokovi-jezgra.test.js`);
  sučelje `js/rokovi.js` + `css/rokovi.css`; `tests/rokovi.spec.js` (lažan Supabase i API, mjerač telefona 320/393/430).
- `privacy.html`: nov odlomak "Merlin u oblaku" (HR i EN) uz obrađivače Cloudflare i Neon. **Pravni tekst čeka Leonov pregled.**

---

## 2026-12-16 — MCP: `/.well-known` adrese za otkrivanje prijave (issue #58)

- Izmjereno uživo: obje `/.well-known/oauth-protected-resource[/mcp]` adrese na `www` → **404**, a dokument postoji samo na
  `/mcp/oauth-protected-resource`. Klijenti (claude.ai) traže RFC 9728 dokument na `.well-known` PRIJE prvog zahtjeva, pa je
  bez njega prijava ispadala „API key".
- `vercel.json`: 4 nova rewritea (2 adrese × prod/staging), isti host-uvjeti kao `/mcp`, destination `…/mcp/oauth-protected-resource`.
- `check:mcp-rewrite`: `OTKRIVANJE` popis; T2 za njih traži rep = METAPODACI, T4 ih ne sudi kao par, T5/T6 ih usmjeravaju
  (28 slučajeva umjesto 14), živi **Z8** traži RFC 9728 tijelo našeg resursa (`OCEKIVANO_ZIVO` 7 → 8). Mutacije: 4/4 crvene.
- Preflight EXIT 0. ⏳ Živa mjera (`--zivo`) na previewu i na `www` nakon deploya.

## 2026-12-15 — IGRA: izbor fakulteta prije predmeta

- Ulaz u igru bez predmeta (`#/igra`) sada vodi **fakultet → studij → godina/predmet**; fakultet s jednim studijem
  preskače korak studija, svaki korak ima traku `.igra-put` s gumbom „Natrag". `<select>` programa maknut; izbor se ne
  pamti između posjeta; ulaz s predmeta (`#/igra/<predmet>`) ide ravno u igru.

---

## 2026-12-15 (OPUS, večer) — IGRA faza 3, cigla 3/1: izazov koji vodi server (STAGING)

- `supabase/g3-igra-izazov.sql`: `game_daily` (popis dana, isti svima) · `game_runs` · `game_start_run` /
  `game_next_question` (bez točnog odgovora, isto neodgovoreno pitanje na ponovni poziv) / `game_answer` (serverski sat,
  server broji km i živote; gostov run se briše na kraju) · `game_leaderboard` (dan/tjedan/sve + `ja`) · `game_rank_preview`.
- Pravila u SQL-u (`_igra_pravila`) == jezgra == karta: unit test čita literal iz `.sql` (obrnuto: 50→51 pada).
  `_igra_je_racun` == `SokratIgra.jeRacun` na 29 predmeta stagingu (izmjereno).
- `npm run test:igra-izazov` **20/20** na stagingu. **Leon:** na ljestvici ime = `handle` ako postoji, inače „Igrač".
  Lažni korisnici odbijeni (ADR-045); prijedlog: brojati i goste („N igara danas") + označen pejsmejker.
- **3/2 klijent:** `#/igra/<predmet>` otvara **dnevni izazov** (server vodi pitanja, vrijeme, km, živote); bez klijenta /
  baze / kad server odbije → lokalna vježba (faza 1). Kraj: prijavljeni „danas si N. od M", gost „bio bi N." + prijava.
  Klijent stiže asinkrono → čeka se do 3 s (inače izravan dolazak uvijek pada na vježbu — uhvaćeno testom).
  `tests/igra-izazov.spec.js` (staging) zelen, obrnuto: km mimo servera pada. ⚠️ `igra.spec`, mjera telefona i
  `check:contrast:live` **blokiraju RPC-ove igre** — inače bi kao gost pisali u PRODUKCIJU.
- **3/3 ljestvica:** `#/igra/<predmet>/ljestvica` — Danas · Ovaj tjedan · Svih vremena, tvoj red i izvan top 50,
  „Igrač" bez nadimka (+ uputa), prazno stanje „budi prvi", bez baze poruka. Gumb s kraja izazova. Mjera telefona
  mjeri i `igra:ljestvica`. 65/65 Playwright, preflight zelen. **Sljedeće:** 3/4 napredak · 3/5 naslovnica · 3/6 GA4 ·
  3/7 PROD (uz OK) — ali najprije TEMELJ ZA AGENTE (Leon 15.12.).

## 2026-12-15 (OPUS, popodne) — IGRA faza 2 „PRAVA TEŽINA" (grana `feat/igra-faza-2`)

- **Leon:** gost piše anonimno kroz RPC koji SAM provjerava točnost; 24 predmeta kojih nema u bazi idu u bazu prvo.
- `supabase/g2-igra-tezina.sql` na **STAGINGU**: `game_answers` · `game_question_stats` · `game_record_answer`
  (točnost iz `subject_content`, gost ≤ 120/h po pitanju, prijavljeni ≤ 30/min, gostov redak živi 24 h) ·
  `game_tezina` (≥ 30 pokušaja). Ključ = SHA-256 teksta pitanja (27 % stavki nema `id`).
- `npm run test:igra-tezina` 11/11 na `te2` i `macroeconomics-hr`; `tests/igra-tezina.spec.js` (preglednik → staging)
  zelen, obrnuto: slanje indeksa umjesto teksta pada. Advisor: samo namjerni nalazi.
- Proba migracije na stagingu: 24 predmeta po id-u (5 → 29).
- **PROD (Leon OK):** 24 predmeta upisana po id-u (prije: 0 njihovih redaka) → **64/64 u bazi**, `diff:db` bez razlika,
  `check:final` 61 ✓ (osnovica sad imenuje 3 ne-3-dijelna umjesto 18 nemigriranih). SQL faze 2 primijenjen; kao gost
  kroz REST: `game_tezina` = [], tablica 401, nepostojeće pitanje odbijeno, 0 redaka. Klijent čeka merge.

## 2026-12-15 (OPUS, dan) — IGRA: Leonov pregled preview-a

- **Kamera uvijek drži putnika u fokusu:** pogled se više ne steže na okvir karte (na računalu je Lovran stajao u kutu,
  a kamera se nije micala). Okvir karte proširen na 13,45° / 45,8° (cijela Istra, Gorski kotar), da se iza ruba ne
  crta more; mjerilo ostaje 1 jedinica ≈ 1 km. **Let traje po prijeđenom putu** (1,4 s + 55 ms/km, najviše 4,2 s).
- **Pitanja s računanjem izbačena** (`SokratIgra.jeRacun`, 7 unit tvrdnji): glagol računa, ili svi odgovori brojke uz
  ≥ 2 podatka-broja u pitanju (godine se ne broje). Nad cijelim gradivom 883 izbačeno; najmanji bazen ostaje 101.
- **Ulaz na naslovnici** (`#landingIgra`, ispod „Poveži AI") + test u `tests/igra.spec.js`.
- **Plan faze 3 dopunjen (Leon):** gost se natječe i vidi „bio bi N.", ne ulazi na ljestvicu, ništa na serveru;
  prijavljenom se sprema cijeli napredak; ljestvica po predmetu dan · tjedan · svih vremena; GA4 događaji igre.

## 2026-12-15 (OPUS) — IGRA faza 1 dovršena (grana `feat/igra-faza-1`)

- **Karta 860 → 211 KB** (`build-karta.py`): OSM ceste dolaze u ~22 000 komadića, svaki je bio zaseban `M` →
  spajaju se u lance preko zajedničkog čvora pa tek onda Douglas–Peucker; put se piše relativnim pomacima na mreži
  0,05 (obala 0,01). Ceste 650 → 75 KB, obala 222 → 133 KB. Snimke prije/poslije na 393 px (Rijeka, Split,
  Dubrovnik, pregled rute) istovjetne. ⚠️ Izbacivanje drugog kolnika autoceste ISPROBANO i ODBAČENO: kolnici se lome
  na različitim mjestima, pa su na preklopu ispadala oba → isprekidana A1 na snimci; uz spajanje u lance ušteda ~2 KB.
- **`tests/igra.spec.js`** — cijeli tok kroz sučelje (točan odgovor se traži u gradivu, ne pogađa); signal da je
  putnik stigao = fokus na „Sljedeće pitanje", ne vrijeme. Obrnuto: bez „Ponovi put" pada, nepomičan putnik pada.
- **`check:contrast:live`** zna `#/igra` + `#/igra/te2` (19 ruta) → 0 nalaza u 4 teme.

## 2026-12-15 (OPUS, noć) — IGRA faza 1 „Igra sam" (grana `feat/igra-faza-1`)

- **Karta:** `scripts/build-karta.py` iz OSM-a (obala 450 poligona, autoceste + glavne ceste, imena) i AWS reljefa →
  `assets/igra/karta.json` (~860 KB) + `reljef.png` (~300 KB); ruta `data/igra/ruta.json` Lovran → Dubrovnik (556 km) →
  Prevlaka. Iza okvira podataka sjever/istok se crtaju kao kopno, rubovi isječka se ne crtaju kao obala.
- **Jezgra** `js/igra-jezgra.js` (`SokratIgra`, čista, 22 unit tvrdnje) i **sučelje** `js/igra.js`: izbor iz kataloga,
  3 života, 20 s, težina po dionicama, kamera prati putnika, oblačić uz putnika, odmak na cijelu rutu, „Ponovi put",
  rekord + nedavna pitanja u `localStorage`, HR/EN.
- **Telefon (Leon: „karta ne paše na mobitelu")**: visina polja = stvarni slobodni prostor (uklj. traku kolačića
  preko `--bottom-inset`), kratki odgovori 2×2, polegnuto ploča desno; traka roka se skupljala na 0 u flex-stupcu.
  `phone.spec` mjeri `igra` + `igra:pitanje` (prvo je pao na 320 px s trakom kolačića → popravljeno).
- Preflight zelen. **Nije pushano.**

## 2026-12-15 (OPUS) — IGRA: odluke faze 0 (dio)

- Leon: ime ostaje · **cilj Dubrovnik** · ~~8 pitanja po 20 s~~ → isti dan: **bez ograničenja, 3 života, 20 s;
  Dubrovnik je cilj, km se broje i dalje; težina raste po dionicama rute** (anketa) · *„svaki put pitanja druga, da ih generator generira"*
  → plan IGRA §2 t.3 (generator seta sa sjemenom, bez ponavljanja). Isti dan zatvoreno: ime **„Od Lovrana do Dubrovnika"**,
  generator = nasumičan izbor + AI dopuna malih predmeta **unaprijed** (ne uživo).

## 2026-12-14 (OPUS, večer) — plan IGRA (ADR-048): igra po predmetu, pa natjecanje

- Leon: igra unutar Sokrata po uzoru na mehaniku Dokle? — izbor predmeta, ispitna pitanja, putovanje kartom; zatim
  prijava i natjecanje (*„kao socijalna mreža"*). Odluke u anketi: ponuđeni odgovori · igraj kad hoćeš · prvo bez
  ljestvice · prvo nacrt.
- **Nacrt** (Claude artefakt „Sokrat igra po predmetu — nacrt"): izbor godine/predmeta → pitanje → karta s kamerom
  koja prati putnika, iscrtavanjem rute, oblačićem po odgovoru, odmakom na kraju i „Ponovi put". Karta je **prava**:
  obala i ceste iz OpenStreetMapa (Overpass), reljef iz AWS Terrain Tiles, ruta Lovran → Krčki most → trajekti
  Baška–Lopar i Rab–Lun → Paški most → Zadar → Split (~364 km).
- **Plan** `docs/plan/IGRA.md` (6 faza, ~9–10 sesija), **ADR-048**; `VIDEO.md` ⏸️. Otvorena pitanja za Leona u §3.

## 2026-12-14 (OPUS) — dodjele issueova; `preflight` prohodan i vanjskom suradniku

- **Dodijeljeno:** #18 → Dkhub23, #19 → arpitpatel460606. #23 mu je obećan kad otvori PR za #19 (jedan po jedan).
  arpit je ispravno primijetio da je dio #19 za `fill-blanks.js` već riješen u #42 → ostaju `learn.js` i `progress.js`.
- **`check:names` je vanjskom suradniku rušio cijeli `preflight`** (#19): popis imena je namjerno izvan gita, a issueovi
  traže „`npm run preflight` passes". Dodan izričit izlaz `CHECK_NAMES_SKIP=1` koji vrijedi **samo kad popisa nema**: na
  stroju s popisom brana uvijek mjeri, pa zaostala varijabla ne gasi mjerenje pred push na `main`. Obrnuta provjera u
  `tests/unit/check-names-gate.test.js` (bez popisa → pad; s izlazom → 0; popis postoji → izlaz se ignorira). Upisano u
  `CONTRIBUTING.md` §Checks.

## 2026-12-13 (OPUS) — PR #30 (prop `knjiga`) na produkciji; povratna informacija korisnika → issueovi #31–#35

- **Dkhub23:** PR #30 (prop `knjiga`, zatvara #21) mergan i živ (`5ae1c46d`, Vercel ✓, `knjiga` u produkcijskom
  `video-likovi.js`); zahvaljeno na PR-u.
- **`studio-mobile.authed:112` više nije „nestabilan":** pada 2/3 na čistom `main`-u (`7a2675fa`), 3/3 na PR-u. Dosad je
  vođen kao povremen (12.12. 3/3 zelen). Treba istražiti zasebno — nije od PR-a #30.
  **Istraženo isti dan → kvar je u TESTU, ne u proizvodu.** Zatvaranje ladice je animirano: `.is-open` i `aria-expanded`
  padaju odmah, a `visibility` tek nakon 220 ms (`css/studio.css`, namjerno). Test je mjerio jednom, odmah poslije `h1`
  lekcije → pada kad se lekcija učita brže od 220 ms (sonda: klasa skinuta, `visibility` još `visible`, 300 ms kasnije
  `hidden`). Popravak: odluka (klasa + `aria-expanded`) tvrdi se odmah, vidljivost kroz `expect.poll`. 18/18 u 6 krugova;
  obrat — s isključenim `toggleTree(false)` u `selectLesson` test pada na prvoj tvrdnji.
- **Povratna informacija korisnika (mejl, s Reddita):** 5 točaka → issueovi #31 (editor ne prati jezik sučelja) · #32
  (NaN% kad kviz nema pitanja, `quiz.js` `endQuiz` 0/0) · #33 (materijal s nacrtom prazan nakon reloada) · #34 (Back u
  kvizu vodi na landing i resetira) · #35 (krivi odgovor prelazi nakon fiksnih 1,5 s). #32 i #35 = good first issue.
  Korisniku zahvaljeno mejlom.

## 2026-12-12 (OPUS, večer) — prvi vanjski doprinosi na produkciji; jsonreel objavljen

- **Mugunth007:** PR #24 (`.topbar-iconbtn` maknut) i #25 („Tap for answer" na dodir, `data-i18n-touch`) mergani i živi;
  issueovi #20 i #22 zatvoreni. Authed za fork-PR-ove vrtio sam lokalno nad spojenim kodom: 155/156, pad `studio-mobile`
  (ladica) ponovljen 3/3 zelen na obje grane → nestabilan test. Na `main`-u poslije #25 pao `wipe-history` (2 retka u bazi
  nakon brisanja), lokalno 5/5 zelen → kandidat **BUG-061** (zakašnjeli push nakon `wipeAll`?), NEISTRAŽEN.
- **jsonreel** (Leon: zaseban repo, MIT za kod i crteže): player + knjižnica likova izvučeni iz Sokrata i prevedeni na
  engleski → https://github.com/leonkreso784-bit/jsonreel (Pages demo + playground, 10 testova, CI zelen). `NOTICE`
  dobiva iznimku za knjižnicu likova.
- Fork `leonkreso784-bit/kidvo` (hrvatski prijevod — issue još nije otvoren, čeka Leona).

## 2026-12-12 (OPUS, grana `fix/bug-060`) — PR #17 mergan; obnova pozicije više ne gazi korisnika (BUG-060)

- PR #17 (licenca, README, CONTRIBUTING, datoteke zajednice) mergan uz Leonov OK (`--admin`, ruleset traži approve);
  Vercel produkcija zelena, `.github/` i obrisane slike na živoj stranici 404. Postavke repozitorija (opis, teme, wiki
  isključen, Discussions), oznake i issueovi #18–#23 (good first issue).
- Pad `profile-shelf ①` na PR #17 istražen: snimka je iz čišćenja, pravi uzrok skriven → [BUG-060](BUGS.md).
  Popravak u `restoreLastPosition()` + čišćenje koje ne može pasti preko testa + `tests/restore-race.spec.js` (crven bez popravka).
- Iste večeri: `check:orphan-css` prepoznaje sastavljene klase (PR #24 brisao živi CSS po staroj osnovici), recenzije na
  PR #24/#25 (Mugunth007), CI za njih odobren, issue #22 ispravljen. **PR #26 mergan, NA PRODUKCIJI** (`f556b46b`), CI `main`
  zelen. Reddit: postovi uklonjeni (račun premlad za karmu-prag) → nacrti za Show HN i dev.to (`~/Desktop/SokratObjave/`).

## 2026-12-12 (OPUS, grana `docs/otvoreno-za-doprinose`) — licenca AGPL-3.0 + README/CONTRIBUTING za doprinositelje

- Leon želi suradnike preko Reddita → provjera: repo javan, **bez licence**, README tvrdio MIT. Odluka [ADR-046](DECISIONS.md):
  kod AGPL-3.0 (`LICENSE` iz GitHubova API-ja, `package.json`), gradivo/mediji/marka izvan nje (`NOTICE`).
- `README.md` iznova, na engleskom (64 predmeta, 3 fakulteta, video, materijali, stvarni stack i naredbe — stari je bio
  iz srpnja: 18 predmeta, `npm run dev` koji ne postoji, Node 18). Nov `CONTRIBUTING.md`: postav, tijek, 10 kućnih pravila
  s branama, gradivo, sigurnost, AI-pomoć; authed na PR-u iz forka pada namjerno.
- Reddit: proširenje i pretraga ne smiju na reddit.com (blokirano) — popis subredditova iz vanjskih vodiča.
- **Drugi krug (izlog za doprinositelje):** povijest gita (1373 commita) pretražena na uzorke ključeva — čisto.
  README dobio naslovnu sliku (`.github/media/hero.png`, 5 ekrana s iPhonea, crta je Playwright iz lokalnog
  poslužitelja), CI značku, mermaid dijagram i „gdje je pomoć najdobrodošlija". Novo: `CODE_OF_CONDUCT.md`
  (Contributor Covenant 2.0 iz GitHubova API-ja), `SECURITY.md`, predlošci za issue (bug · ideja · greška u gradivu)
  i PR. Maknuto mrtvo: `iw-*.png` (4, nitko ih ne učitava) i `spikes/`. `.github/` izlazi iz deploya (`.vercelignore`).

## 2026-12-07 (OPUS, grana `feat/video`) — glas za probu, knjižnica likova i predmeta

- **Glas:** strojni glas preglednika na HR je neupotrebljiv (Leon). Usporedba besplatnih otvorenih modela: jedini HR + slobodna
  licenca je SpeechT5-hr (MIT) — mp3 za probu u `assets/video-audio/speecht5-hr-{slt,bdl}/` (model ne zna č/ć/š/ž/đ →
  transliteracija); edge-tts odbijen za produkciju (neslužben servis, bez licence). Preporuka ostaje **Azure Neural** (čeka ključ).
- **Knjižnica likova i predmeta** (Leon: *„claude već ima nacrtane likove i predmete"*, po uzoru na njegov Best Stay video):
  `js/video-likovi.js` — crtež lika prenesen iz Best Stay knjižnice, Sokratovi likovi/predmeti/pozadine novi; novi predložak
  scene **`prizor`** (shema enumi == knjižnica, brana u `video-shema.test.js`); animacije u `css/video.css`. Video Bilance:
  scene 2–3 su sad prizori (ured; učionica s vagom AKTIVA|PASIVA). Galerija: `design/video-likovi.html`.
- **EN pilot: Accounting Theory** (Leon: *„kreni s accounting theory videima na engleskom"*, s agentima): 2 Sonnet agenta napisala
  **55 kratkih videa** (14 kategorija, M1+M2) iz Learn teksta, svaki prošao validator sheme; spojeno u `data/accounting/*.js` + export.
  Engleski glas: **Kokoro-82M** (Apache-2.0, lokalno) — `scripts/video-glas-kokoro.py`; indeks glasova je sad `{hash: mapa}` pa
  HR i EN žive zajedno. ⚠️ mp3 (~20 MB) je lokalno (gitignored) → na previewu/produkciji videi su zasad bez glasa.
- **Statistics (EN):** 38 kratkih videa (9 kategorija) istim putem (2 agenta + validator + Kokoro). Agenti su našli 2 greške u
  izvoru, ispravljene u `data/statistics/midterm-1.js`: „quartering the error needs 4× data" → **halving**; varijanca dana
  odmora 1.14 → **1.15** (Σx²P = 4.87 − 1.93² = 1.1451). KaTeX u svim formula-scenama bez greške.
- **Mathematics (EN) 37 + Microeconomics (EN) 38** istim putem (3 agenta). Izvor bez grešaka (tvrdnja „11 aksioma polja" agenta
  oborena: 4 + 4 + distributivnost = 9, izvor je točan). Brana nad svim EN videima: **158 formula, 0 KaTeX grešaka** (strogi mod);
  glas za 1 238 tekstova (Kokoro). **Ukupno EN: 168 kratkih videa** (Accounting 55 · Statistics 38 · Math 37 · Micro 38).
- **CI crven (authed) — uzrok naš:** S/2 preusmjeravanje praznog materijala u editor okidalo je i na **vraćanju zadnje
  pozicije** (sinkronizirane s računom) → aplikacija je sama skakala u editor usred profila/radionice. Sad samo na DODIR
  (`sessionStorage` oznaka `sokrat-dodir-materijala`, jednokratno); radionica ① i profile-shelf ① usklađeni (prazan → editor). ⚠️ Na čistom
  `main`-u lokalno također padaju `profile-jezik ③`, `profile-shelf ⑤` i ~12 % `profile-wall` → staging, ne ova grana.
- **Ta dva pada = zaostala slika na staging adminu:** otkazani CI run prekinuo je test slika prije `finally`, a testovi
  vraćaju ZATEČENO → slika je ostala. Uz sliku profil crta DVAPUT (`loadIdentity`: red iz baze ≠ JWT) → 4 čitanja umjesto 2
  i obrisana poruka o lozinki. Slika maknuta sa staginga → CI zelen (gate ✅). ⚠️ Svaki otkazani authed run može je vratiti.
- **Kretanje likova** (Leon: *„dodaj kretanje likova"*): `likovi[].kretanje` ∈ `ulazi · prilazi · skace · kima · miruje`
  (zatvoren skup `SokratLikovi.KRETANJA` == shema, brana u `video-shema.test.js`). Zadano: lik **dohoda s ruba** (sjedeći se
  samo pojavi) — crta se dvaput, u hodu pa u krajnjoj pozi; svima disanje i treptanje. Svih ~250 postojećih prizora dobilo je
  kretanje bez izmjene podataka. Pregled na mobitelu: Vercel **preview** iz lokalne kopije (glas + čitanje iz datoteka), produkcija netaknuta.
- **Glazbena podloga** (Leon: *„glazba u pozadinu"*): NAŠA, sintetizirana (`scripts/video-glazba.py` → `assets/video-glazba/podloga.mp3`,
  39 s petlja bez šava, 390 KB; druga verzija vedrija — dur, 98 BPM) — bez tuđih uzoraka, pa bez licence. Omjer glas/glazba (≈ 10 dB) zapečen u datoteci jer iOS ne
  dopušta JS-glasnoću. Svira samo uz uključen zvuk dok video ide; stane kad se ode s taba (brana u `tests/video.spec.js`).
- **Video na mobitelu** (Leon: *„pripremiti za mobitel"*): player je bio viši od ekrana na iPhoneu SE/13 (vrh videa odrezan).
  Sad ga `initVideo` mjeri između gornjeg kroma i GORNJEG RUBA donjeg izbornika (`--sv-h`; fiksnom elementu je `offsetParent`
  uvijek null — prva mjera je zato vraćala cijeli ekran), naslov sekcije se skriva, nizak ekran dobiva sitnija slova. Dodir
  kao u „stories" (lijeva/desna trećina = scena natrag/naprijed) i feed: na kraju videa sam kreće sljedeći. Položen telefon
  (≤ 500 px visine) svjesno ostaje 16:9 sa skrolom — prilagodba na ~300 px prelijevala je scenu preko titla.
- **Snimač vlastitog glasa** (izvan repozitorija, `Desktop/SokratGlas`): novih 1 300 rečenica iz HR gradiva (samo cijele rečenice,
  bez brojki/kratica/naslova, izbor po pokrivenosti glasova); snimač sam završava na tišinu, reže tišinu, provjerava snimku, piše `metadata.csv`.
- **Vlastiti HR glas** (Leon snima prijateljevim studijskim mikrofonom): `Desktop/SokratGlas` — tekst za kloniranje, 1 300 rečenica
  iz 34 HR predmeta, snimač u pregledniku (wav po rečenici). Put: ElevenLabs klon odmah, Piper model kasnije.
- **+13 likova** (21 ukupno): turizam (recepcionar, konobar, kuhar, sobarica, turist/turistkinja), more (kapetan, mornar),
  zdravstvo i pravo (liječnica, odvjetnica, sudac), obitelj (baka, djed); nove kape (kapetanska, šešir), pruge, leptir-mašna, stetoskop.

## 2026-12-06 (OPUS, grana `feat/video`) — smjer VIDEO (ADR-045), ZAVRŠNICA pauzirana

- **Mjerenje produkcije** (read-only, Supabase): 22 računa, 15/21 uči samo iz kataloga, **svih 7 materijala ne-admina
  prazno** (`{}`), MCP koristi samo admin. Prolaz kroz tok u pregledniku: poslije „Napravljeno" ništa; prazan materijal
  otvara prikaz za učenje; „Uredi" samo u „⋯".
- **Mockup novog izgleda** (Claude artefakt): Airbnb + staklo, naslovnice po kategoriji, desktop + mobitel, player
  videa, MCP tok, editor, kartice, video feed. Logo: Leon odbio sve smjerove (ne crta se dalje).
- **Odluke (Leon):** Sokrat usporedo s HotelixSimom · ZAVRŠNICA ⏸️ · pilot Računovodstvo → **ADR-045**, plan
  **`docs/plan/VIDEO.md`**. Lažni korisnički profili odbijeni (urednički sadržaj nosi oznaku Sokrata).
- **Faza 0 ✅** S/1–S/3 (novi i prazan materijal → editor; i18n u `learn.js`), authed brane crvene na starom kodu.
- **Faza 1 ✅** V/1 shema `shorts` (7 predložaka, `video-shema.test.js`) + ogledni video Bilance (`accounting-hr`, dijeli
  `-mor`) · V/2 `js/video-player.js` (paket `video`, `css/video.css`) · V/3 tab „Video" po podacima (`tests/video.spec.js`).
  ⚠️ Baza još nema `shorts` → na preview/produkciji tab se ne vidi dok `migrate-content.js` ne prođe (deploy, Leonov OK).
- **Glas za probu** (Leon): gumb 🔊 u playeru, naraciju čita glas preglednika (Web Speech; hrvatski glas gdje ga uređaj ima),
  scena čeka kraj govora; zadano isključen, izbor pamti `sokrat-video-zvuk`. Pravi glas ostaje faza 6.
  Leon: strojni glas je na HR neupotrebljiv → **Azure Neural** (`hr-HR-GabrijelaNeural`/`SreckoNeural`): `scripts/video-glas.js`
  jednom sintetizira mp3 po SHA-1 teksta + `assets/video-audio/index.json`; glas preglednika ostaje rezerva. Čeka ključ u `.env`.
- Sljedeće: faza 2 PILOT (scenariji za ~45 kratkih Računovodstva).

## 2026-12-05 (OPUS, stablo `sokratstudy.pravri`) — `family-law-pfri` IZGRAĐEN (19/19), 64. predmet

- **Plan** ([FAMILY_LAW_PLAN.md](../subjects/FAMILY_LAW_PLAN.md)) potvrđen 04.12. Granica iz izvedbenog plana: međuispit = cjeline 1–5
  (izvori, brak uklj. savjetovanje i medijaciju, izvanbračna zajednica i životno partnerstvo, imovina, status djeteta), završni = 6–9.
- Izvori: ObZ (do NN 156/23), Zakon o MPO, Zakon o životnom partnerstvu, **Zakon o privremenom uzdržavanju NN 145/24** (sa zakon.hr —
  izvedbeni plan još navodi stari NN 92/14). Skripta i kolokvijski popisi su **prije izmjena 2019./2023.**
- Isti obrazac: 9 Sonnet-graditelja + examPractice + 2 recenzenta. **Graditelj je ispravio moj brief:** napisao sam „od 2014. nema
  potpunog lišenja poslovne sposobnosti" — važeći čl. 234. st. 2. ga iznimno dopušta. Pouka: i brief je izvor koji se provjerava u zakonu.
- Recenzija je uhvatila: dva distraktora koja su bila **točna** (nepoznato boravište roditelja; 60 dana povjeravanja s produljenjem),
  krivo pravo na žalbu kod posebnog skrbnika (čl. 242., 245.), „ništetnost" bračnog ugovora koju zakon ne kaže, i **stil** — krive opcije
  su nosile „samo/isključivo/nikada", točne nikad (13× u jednoj kategoriji). `check:kviz` mjeri duljinu, apsolute ne vidi.
- Brojke: 435 kartica · 268 pitanja · 158 dopuna; `check:kviz` 0/268, 0 odaje; preflight zelen.

## 2026-12-04 (OPUS, stablo `sokratstudy.pravri`) — `international-law-pfri` IZGRAĐEN (28/28), 63. predmet

- **Plan prvo** ([INTERNATIONAL_LAW_PLAN.md](../subjects/INTERNATIONAL_LAW_PLAN.md)), potvrđen od Leona. Granica doslovno iz
  izvedbenog plana: međuispit = cjeline 1–5, završni = 6–10; izvedbeni plan izrijekom isključuje §37 (zavisni teritoriji) i još 9 paragrafa.
- **Tri rupe u skriptama** (provjereno grepom): pravo ugovora, NATO/VE/OESS, rat na moru i neutralci. Leon je odobrio **službene
  tekstove** (UN/NATO, engleski) u `_materials/pravri/international-law/sluzbeno/` — pravo ugovora je građeno samo iz Bečke konvencije.
- **Obrazac Kaznenog, u jednom valu:** 11 Sonnet-graditelja (brief + `selfcheck.js`) → 2 recenzenta po polovici + 1 za `examPractice`.
  Recenzija je opet nužna: skripta je griješila u Povelji (119 članaka; izbor glavnog tajnika; čl. 2. st. 3./4.), Ustavu (čl. 140 → 141),
  roku ESLJP-a (6 → 4 mj.), a jedno kviz pitanje imalo je **krivi `correct`** (personalna unija → konfederacija) uz zeleni selfcheck.
- **Dvije brane su pale tek u repou:** `check:names` na glagolu od „demarkacija“ (počinje kao prezime s popisa — preformulirano) i `check:contrast`
  na boji predmeta (indigo 13° od znaka; traži se ≥ 25° → `#0e7490`). Selfcheck to ne vidi — vrtjeti ih odmah po slaganju.
- Brojke: 618 kartica · 382 pitanja · 217 dopuna; `check:kviz` 0/382 najdulja, 0 odaje; preflight zelen.

## 2026-12-04 (OPUS, stablo `sokratstudy.pravri`) — `criminal-law-pfri` IZGRAĐEN (26/26), 62. predmet

- **Plan prvo** ([CRIMINAL_LAW_PLAN.md](../subjects/CRIMINAL_LAW_PLAN.md)), potvrđen od Leona, granica **doslovno** iz
  izvedbenog plana (međuispit = I + II + III.1–4). Katalog: 2. godina, semestar 1; fallback **62**.
- **Isti obrazac kao civil-obligations, u jednom valu:** 10 graditelja (26 kategorija) + 2 recenzenta + 1 za `examPractice`.
  **Obrazac (za Međunarodno/Obiteljsko):** ① brief s mjerilom, izvorima, tvrdim branama i id-prefiksom po agentu;
  ② `selfcheck.js` (zrcali `check:kviz` + kartica < 200 + id-ovi + ćirilica/`$`) koji agent mora proći prije predaje;
  ③ dijelovi kao `module.exports = { kljuc: {...} }` → skripta ih slaže u `midterm-*.js` (learn kao template literal);
  ④ recenzent po polovici predmeta, s popisom SUMNJIVIH tvrdnji iz izvješća graditelja. Skripte su bile u scratchpadu —
  napisati ih iznova traje ~10 min; ovaj opis je dovoljan.
- **Recenzija je opet bila nužna:** brane su prolazile, ali povijest je imala krive pripise i datume (Garofalo 1885., ne 1875.;
  „Marc Angel"), oduzimanje predmeta je bilo „fakultativno" (čl. 79. kaže obvezno), dopune su odavale odgovor **prijevodom**
  („inter partes", „praetor"). **Skripte su zastarjele** (prije NN 36/24 i 136/25) — graditelji su to uhvatili jer je KZ bio izvor.
- Brojke: 510 kartica · 347 pitanja · 199 dopuna; `check:kviz` 0/347, 0 odaje; `check:names` 0.
- **Sljedeće:** Međunarodno → Obiteljsko (materijali i zakoni već lokalno; Međunarodno nema jednog zakona — skripta + pitanja).

## 2026-12-04 (OPUS, stablo `sokratstudy.pravri`) — `civil-obligations-pfri` IZGRAĐEN (29/29) + materijali za 3 nova PFRI predmeta

- **Način:** 10 Sonnet-agenata gradilo je po 2–3 kategorije prema zajedničkom briefu i mjerilu („Osnovna načela"), svaki uz
  **samoprovjeru** koja preslikava `check:kviz` (najdulja točna opcija · dopuna koja odaje · točka) + duljinu kartice, id-ove,
  ćirilicu, `$`. Zatim su **4 recenzenta** (po pola međuispita / završnog) provjerila svaki članak i rok grepom u ZOO-u.
  Recenzija nije našla pravnu pogrešku u člancima/rokovima, ali je uhvatila ono što brane ne vide: pitanje s **dva točna
  odgovora** („mjesec dana" / „trideset dana"), pomoć koja odaje **smisleno**, ne doslovno („Pola kalendarske godine" uz
  „šest mjeseci"), citat članka **samo uz točnu opciju**. ⚠️ **`check:kviz` mjeri doslovan niz — semantičko odavanje ne vidi.**
- **Dvije netočnosti u planu** (oba puta je ZOO presudio): granica nije „Glava I–VII / VIII–IX" — Glava III ima samo čl. 20.,
  a opći dio o ugovorima (čl. 247.–375.) je u Glavi VIII/Odjeljku 1 i pripada međuispitu; čl. 1130.–1134. su javno obećanje
  nagrade, vrijednosni papiri tek 1135.–1162.
- **Katalog:** mapirane `second-midterm` i `final`; `examPractice` = usporedne tablice i slučajevi kroz cijelo gradivo.
- **Materijali (gitignored, `_materials/pravri/`):** tekst ispitnih materijala s Drivea za Kazneno (4 PDF-a), Međunarodno (4 docx)
  i Obiteljsko (7) — kroz `read_file_content` (base64 bi bio ~10× skuplji); sa zakon.hr **Kazneni zakon** (do NN 136/25),
  **Obiteljski zakon** (do NN 156/23), **Zakon o MPO**. Propisanih udžbenika za ta tri predmeta nema.

## 2026-12-04 (OPUS) — korisnička prijava (jezik gradiva) + stanje prije nastavka PFRI-ja

- **Korisnička prijava:** studentica FMTU-a nije znala da je „Hospitality Management" engleski blizanac njezina
  hrvatskog programa. Dijagnoza i cigla: `BACKLOG.md` (vrh, 04.12.) — **odgovor joj je obećao oznaku jezika**.
- **Mail je poslan sa `sokrat@sokratstudy.com` kroz Resend SMTP** (`smtp.resend.com:587`, korisnik doslovno `resend`,
  lozinka = API ključ iz `.env`), s `In-Reply-To`/`References` pa se niže u istu nit. Zašto ne drugim putem:
  Gmail MCP nema polje `from`; Gmail alias nije postavljen; Porkbun `fwd1` samo **prima**; `send-notification` je
  **masovna obavijest s filtrom privole** (ne odgovara jednoj adresi). Resend račun je prijavljen **preko GitHuba**.
- **`main` se pomaknuo bez ove grane:** PR #13 (03.12., cloud-sesija) — treći fakultet `pomfri`, ADR-044; produkcija
  izmjerena: token `20261203180524`, `/predmet/maritime-agencies-pomfri.html` 200, sitemap 71.
- ⚠️ **Ova grana i `main` su NEZAVISNO dodale 60. predmet** (`civil-obligations-pfri` ↔ `maritime-agencies-pomfri`).
  **Spajanje `origin/main` izvedeno istog dana:** 15 sukoba — 10 samo `?v=` tokeni (uzet `main`, pa `npm run bump`);
  `index.html` uzet s `main`-a uz fallback **61**; preflight = unija (`check:kviz` s grane + `build:seo --check` s
  `main`-a, isto u tablici `CLAUDE.md`); `CLAUDE_BUDGET` 33 250 → 33 450 (redak `check:kviz`); unos 27.11. o
  civil-obligations preseljen u `PROGRESS-2026-11.md` (`main` je studeni već rotirao). SEO regeneriran (+1 predmet).

## 2026-12-03 (OPUS, grana `claude/magical-davinci-ydwcgh`) — Pomorske agencije: treći fakultet u katalogu

**Povod (Leon):** skripta `Agencije_1.kol2.kol` (Word), *„s pomorskog u Rijeci, nautičar — pretraži s koje je godine i
predmeta i ubaci po normama u Sokrat"*.

**Identifikacija.** Dokument je *„Odgovori na ispitna pitanja iz Pomorskih agencija"* (I. kolokvij 45 · II. kolokvij 51
pitanje). Pretraga službenih dokumenata Pomorskog fakulteta: kolegij **Pomorske agencije** je **izborni** na
prijediplomskom studiju **Nautike i tehnologije pomorskog prometa**, u popisu nositelja 2026./27. u **V. (zimskom)
semestru** → 3. godina, sem. 1. (Popis 2024./25. ga je imao među izbornima VI. semestra — zapisano kao rub u ADR-044.)
Stranice fakulteta (`pfri.uniri.hr`) nisu bile dohvatljive iz ove okoline (mrežna politika), pa je izvor pretraga.

**Izgrađeno.** `data/maritime-agencies-pomfri/{midterm-1,midterm-2,final}.js` + JSON export, unos u katalog (novi
fakultet `pomfri` + program `nautical-studies-hr`), statični broj na naslovnici 59 → 60, `build:seo` + sitemap, bump.
Model 50 + 50 kao PFRI: 6 cjelina za K1, 7 za K2, `examPractice` s usporedbama i „brojkama napamet".

**Što je mjerenje uhvatilo:** prva verzija je u **33 od 105** pitanja imala najdulji odgovor kao točan (BUG-054) —
distraktori izjednačeni, provjera u generatoru sad pada na isti uzorak. Dopuna `674.` završavala točkom (ADR-042) →
`674`.

**Brane:** `validate:content` 0/0 · `validate:schema` · `export:json --check` · `verify` · `build:seo --check` ·
`check:seo` (71 stranica) · `bump:check` · `test:unit` · ostatak preflighta zelen. ⚠️ Lokalno **nije** prošlo:
`check:node` (okolina ima Node 22, projekt traži 24) i `check:names` (popis `.imena-zabrana.txt` je izvan gita) —
oboje okolina, ne izmjena; CI na grani vrti oboje.

**Ostaje:** Opus činjenična recenzija (letvica ADR-042) · `migrate-content.js` u bazu nakon OK-a · deploy = Leonova riječ.
