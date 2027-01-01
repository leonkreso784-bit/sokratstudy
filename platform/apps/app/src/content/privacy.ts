// The privacy policy as data. docs/legal/politika-privatnosti.md and docs/legal/privacy-policy.md are generated
// from this text (`pnpm --filter @sokrat/app privacy:docs`); scripts/privacy.test.mjs fails when they drift.
// Pure module: no imports, so the node test runner can load it. Every sentence states something checked in the code
// on 19 Nov 2026, account section on 16 Dec 2026 (lib/http.ts, notices.ts, menus.ts, xica-store.ts, reminders.ts, issp-login.tsx, connectors; lib/api.ts,
// account.ts, catalogue.ts and services/api for Sokrat račun and the catalogue). Update it, and the date, in the same change as any new fetch,
// stored key, SDK or permission.

export type Block = { p: string; contact?: boolean } | { ul: string[] };
export interface Section { h: string; blocks: Block[] }
export interface Policy { lang: 'hr' | 'en'; title: string; updatedLabel: string; updated: string; intro: string; sections: Section[] }

export const CONTACT_PLACEHOLDER = '{{KONTAKT_EMAIL}}';

const HR: Policy = {
  lang: 'hr',
  title: 'Politika privatnosti',
  updatedLabel: 'Zadnja izmjena',
  updated: '16. prosinca 2026.',
  intro:
    'Sokrat Study je studentska aplikacija za učenje, rokove, X-icu i menze. Ovdje piše što aplikacija radi s podacima, u skladu s člankom 13. Opće uredbe o zaštiti podataka (GDPR).',
  sections: [
    {
      h: 'Tko je voditelj obrade',
      blocks: [
        { p: 'Voditelj obrade je Simon Seifert, fizička osoba, koji razvija aplikaciju Sokrat Study.' },
        { p: `Kontakt: ${CONTACT_PLACEHOLDER}`, contact: true },
      ],
    },
    {
      h: 'Ukratko',
      blocks: [
        {
          ul: [
            'Sokrat Study nema obaveznu prijavu ni registraciju.',
            'Od podataka o tebi na poslužitelj Sokrat Studyja ide samo napredak u javnim predmetima iz kataloga, i to samo ako uključiš „Spremaj napredak”. Za to se prijaviš Sokrat Study računom (sokratstudy.com); poslužitelj Sokrat Studyja ne sprema ni tvoje ime ni e-mail.',
            'Nema analitike, oglasa, praćenja ni izvještaja o rušenju aplikacije.',
            'Sve ostalo (X-ica, predmeti iz tvojih datoteka, postavke) ostaje samo na tvom telefonu dok ih ne izbrišeš ili ne deinstaliraš aplikaciju.',
          ],
        },
      ],
    },
    {
      h: 'Što aplikacija sprema na tvom telefonu',
      blocks: [
        { p: 'Sve ovo postoji samo u pohrani aplikacije na tvom telefonu:' },
        {
          ul: [
            'Uči: predmeti, kartice, tvoje ocjene kartica i napredak, bilješke, datumi kolokvija i napomene koje sam upišeš uz karticu. Dio predmeta dolazi s aplikacijom, neke preuzimaš iz kataloga Sokrat Studyja, a ostale uvoziš iz svoje datoteke. Datoteku aplikacija čita na telefonu; privremenu kopiju koju sustav napravi pri odabiru aplikacija briše odmah nakon čitanja.',
            'Postavke: odabrani fakultet, koji su podsjetnici uključeni, vrijeme podsjetnika za učenje i trenutak kad si zadnji put otvorio obavijesti.',
            'Zadnja dohvaćena kopija javnih izvora (jelovnici i obavijesti), da se vide i bez interneta.',
            'X-ica, samo ako se prijaviš: razina prava, raspoloživi saldo, potrošeno danas, dnevna potpora i računi iz zadnjih 30 dana (restoran, datum, vrijeme, iznos, iznos subvencije i broj autorizacije).',
            'Pozivnica, ako je upišeš: kod pozivnice, da se otključaju Merlin i testne mogućnosti.',
            'Merlin, samo u zatvorenom testiranju i ako ga uključiš: rokovi zadaća i kvizova (predmet, naslov, vrijeme roka, poveznica), te link tvog Merlin kalendara ili pristupni ključ Merlina u zaštićenoj pohrani telefona (Keychain ili Keystore).',
          ],
        },
      ],
    },
    {
      h: 'Prijava u X-icu',
      blocks: [
        {
          p: 'Prijava otvara službene stranice AAI@EduHr (login.aaiedu.hr) i ISSP (issp.srce.hr) u prozoru unutar aplikacije. Prozor je privatni: ne pamti kolačiće ni prijavu, pa se sljedeći put prijavljuješ ponovno. Smije učitati samo te dvije adrese; ostale poveznice otvaraju se u pregledniku telefona.',
        },
        {
          p: 'Lozinku upisuješ samo na službenoj stranici. Aplikacija je ne čita niti sprema. Na stranici AAI@EduHr aplikacija samo provjerava traži li se promjena lozinke i ništa od toga ne sprema. S ISSP stranica izdvaja samo podatke navedene gore i samo njih sprema; ne sprema cijelu stranicu, OIB, JMBAG, adresu ni brojeve kartica. Za prijavu i za podatke na tim stranicama vrijede pravila Srca, koji njima upravlja.',
        },
      ],
    },
    {
      h: 'Merlin (zatvoreno testiranje)',
      blocks: [
        {
          p: 'Merlin je dostupan samo testerima s pozivnicom i samo ako ga uključiš. Sokrat Study iz Merlina samo čita: rokove zadaća i kvizova te popis tvojih kolegija s fakultetom i studijem kojemu pripadaju (Moj studij). Ne čita poruke, forume ni ocjene i ništa ne šalje u Merlin. Na telefonu se aplikacija Merlinu (moodle.srce.hr) obraća izravno; poslužitelj Sokrat Studyja u tome sudjeluje samo ako uključiš sinkronizaciju u oblaku (niže).',
        },
        {
          ul: [
            'Link kalendara: link koji sam kopiraš u Merlinu (Izvoz kalendara). Sadrži tvoj osobni ključ za kalendar, zato se čuva u zaštićenoj pohrani telefona. Aplikacija njime dohvaća tvoj kalendar i iz njega sprema samo rokove.',
            'Prijava u Merlin: otvara službenu stranicu AAI@EduHr u privatnom prozoru unutar aplikacije. Lozinku aplikacija ne vidi; Merlin joj nakon prijave vrati pristupni ključ, koji se čuva u zaštićenoj pohrani telefona.',
          ],
        },
        { p: 'Za Merlin i za podatke u njemu vrijede pravila Srca, koji njime upravlja. Sokrat Study nije službena aplikacija Srca.' },
      ],
    },
    {
      h: 'Merlin u oblaku (zatvoreno testiranje, samo ako uključiš)',
      blocks: [
        {
          p: 'Ako to izričito uključiš (u web aplikaciji Sokrat Studyja ili u aplikaciji), poslužitelj Sokrat Studyja čuva tvoj link kalendara i, ako i to uključiš, pristupni ključ Merlina, pa jednom dnevno sam provjerava Merlin. Tako rokovi i Moj studij stoje u tvom Sokrat Study računu i vidiš ih i na webu, i kad je telefon ugašen.',
        },
        {
          ul: [
            'Link i ključ čuvaju se šifrirani (AES-256). Ključ za šifriranje nije u bazi podataka, nego samo u tajnim postavkama poslužitelja. Nikad ih ne vraćamo ni prikazujemo, ni tebi ni drugima.',
            'Naš poslužitelj iz Merlina samo čita: rokove te popis kolegija, fakultet i studij. Ništa ne šalje u Merlin i ne preuzima datoteke, poruke ni ocjene. Sam pristupni ključ dopušta i više; tu granicu postavlja naš kod, koji poziva samo Merlinove funkcije za čitanje.',
            'Spremamo samo rezultate: rokove (predmet, naslov, vrijeme roka, poveznica) i Moj studij (sveučilište, fakultet, studij, kolegiji).',
            'Popis grupa za kolokvij: ako ga nastavnik objavi u Merlinu, poslužitelj ga pročita samo u memoriji da u njemu nađe tvoje ime i spremi tvoju grupu, vrijeme i dvoranu. Sama datoteka i imena drugih studenata nikad se ne spremaju ni bilježe.',
            'Lozinku za AAI@EduHr nikad ne vidimo ni ne čuvamo.',
            'Ako ključ istekne ili Merlin javi grešku, poslužitelj prestaje pitati Merlin dok se ponovno ne prijaviš.',
            'Ako Sokrat Study ne koristiš 60 dana, poslužitelj prestaje provjeravati Merlin za tebe.',
          ],
        },
        { p: 'Isključiti možeš bilo kad: „Odspoji” u web aplikaciji ili aplikaciji odmah briše link, ključ i sve spremljene rokove i podatke o studiju. Brisanje Sokrat Study računa briše i njih.' },
      ],
    },
    {
      h: 'Javni izvori koje aplikacija dohvaća',
      blocks: [
        { p: 'Telefon ove javne stranice traži izravno, ne preko našeg poslužitelja:' },
        {
          ul: [
            'Jelovnici: app.scri.hr/dnevnimeni, sedam lokacija (Restoran Index, Kampus i Mini, Bistro Mul, Pravri, Riteh i Pomorac). Vlasnik: Studentski centar u Rijeci.',
            'Obavijesti Sveučilišta u Rijeci: uniri.hr. Vlasnik: Sveučilište u Rijeci.',
            'Obavijesti Sveučilišne knjižnice Rijeka: svkri.uniri.hr. Vlasnik: Sveučilišna knjižnica Rijeka.',
            'Obavijesti Srca: srce.unizg.hr. Vlasnik: Srce (Sveučilišni računski centar).',
            'Svjetionik, studentski portal: svjetionik.scri.hr. Vlasnik: Studentski centar u Rijeci.',
            'Obavijesti tvog fakulteta, samo ako ga odabereš u Više: FIDIT (www.inf.uniri.hr), FMTU Opatija (fthm.uniri.hr), RiTeh (riteh.uniri.hr), EFRI (efri.uniri.hr), Pravni fakultet (pravri.uniri.hr), Filozofski fakultet (ffri.uniri.hr), Medicinski fakultet (medri.uniri.hr), Fakultet zdravstvenih studija (fzsri.uniri.hr) i Veleučilište u Rijeci (www.veleri.hr). Vlasnik je svaka ustanova za svoju stranicu.',
          ],
        },
        {
          p: 'Aplikacija dohvaća kad je otvoriš, kad joj se vratiš i kad povučeš zaslon za osvježavanje. Automatski dohvaća izvor najviše jednom u 30 minuta, a povlačenjem odmah. U pozadini ništa ne dohvaća.',
        },
        {
          p: 'Izvor vidi ono što vidi svaki posjetitelj: IP adresu tvoje mreže, vrijeme zahtjeva i oznaku aplikacije „Sokrat/0.2 (studentska aplikacija, samo citanje)”. Ne šaljemo ime, račun ni identifikator uređaja. Što izvor sprema, određuje on. Kad otvoriš poveznicu na članak, stranica izvora otvara se u pregledniku telefona i od tada vrijede njegova pravila.',
        },
      ],
    },
    {
      h: 'Sokrat Study račun i katalog predmeta',
      blocks: [
        {
          p: 'Katalog javnih predmeta i datoteke predmeta aplikacija preuzima sa poslužitelja Sokrat Studyja (sokrat-api, na Supabaseu) kad otvoriš katalog ili dodaš predmet, i jednom pri pokretanju provjerava ima li novih verzija preuzetih predmeta. Poslužitelj pritom vidi IP adresu tvoje mreže, vrijeme i oznaku aplikacije; u bazu ih ne spremamo. Iznimka su otvaranje i povezivanje računa, provjera pozivnice i neuspjela prijava: tada najviše pola sata čuvamo nečitljiv otisak adrese, da zaustavimo previše pokušaja.',
        },
        {
          ul: [
            'Račun je tvoj Sokrat Study račun (sokratstudy.com, vodi ga Leon Kreso; prijava i podaci o računu su u Supabaseu, u EU). Kad se prijaviš („Prijava sa Sokrat Study računom”), preglednik otvara prijavu na Sokrat Study i vraća aplikaciji jednokratni kod, koji aplikacija zamijeni za pristupni i osvježavajući token. Tokeni se čuvaju u zaštićenoj pohrani telefona (Keychain ili Keystore). Ime i e-mail drži Sokrat Study; naš poslužitelj iz prijave sprema samo identifikator tvog Study računa.',
            'Za predmete iz kataloga poslužitelj sprema: stanje svake kartice koju si ocijenio (kad je dospijeva i kako je naučena), zapis svake ocjene (vrijeme, ocjena i koliko si dugo odgovarao) i datum ispita koji si upisao za taj predmet, te kad je račun otvoren i zadnji put korišten. To se sprema samo ako si prijavljen i uključiš „Spremaj napredak”.',
            'Ako prijaviš grešku na kartici iz kataloga dok je spremanje uključeno, šalje se oznaka kartice i tekst koji upišeš. Ako uz uključeno spremanje na stranici Sokrat Study Pro dodirneš „Zanima me”, sprema se samo da je taj račun zainteresiran.',
            'Kad upišeš pozivnicu, aplikacija je pošalje poslužitelju samo da provjeri vrijedi li; pritom se ništa ne sprema.',
            'Pozivnica otključava Merlin i testne mogućnosti, ne račun. Uz pozivnicu je naša oznaka (na primjer „veleri-01”), nikad ime. Mi znamo kome smo dali koju pozivnicu, a račune testera koji su ga otvorili s pozivnicom prije prijave sa Sokrat Studyjem možemo povezati s tom pozivnicom (pseudonimizirano). Pozivnicu koristimo samo da bismo mogli zatvoriti pristup.',
            'Stari anonimni računi iz zatvorenog testiranja: novih više ne otvaramo. Tko ga ima, može ga povezati sa Sokrat Study računom ili vratiti ključem za oporavak (na poslužitelju je samo sažetak ključa i sažetak ključa sesije).',
            'poslužitelj Sokrat Studyja ne sprema ime ni e-mail (pristupni token sadrži e-mail, ali poslužitelj iz njega koristi samo identifikator računa). Na poslužitelj nikad ne idu: AAI@EduHr identitet, X-ica, predmeti iz tvojih datoteka, obavijesti ni postavke.',
          ],
        },
        {
          p: 'Spremanje napretka možeš isključiti kad želiš; tada aplikacija prestaje slati podatke, a ono što je već spremljeno ostaje dok ne obrišeš podatke na poslužitelju. Podaci Sokrat Studyja uz račun koji se 12 mjeseci nije javio poslužitelju brišu se automatski. Odjavom (Više, Sokrat Study račun, „Odjava”) aplikacija zaboravlja tokene na telefonu. Nakon ponovne instalacije aplikacija se ne prijavljuje sama; prijaviš se ponovno. Sokrat Study račun brišeš na sokratstudy.com.',
        },
      ],
    },
    {
      h: 'Podsjetnici',
      blocks: [
        {
          p: 'Podsjetnici su lokalne obavijesti koje telefon prikazuje u zakazano vrijeme. Zakazuju se na telefonu, bez poslužitelja i bez push usluge. Sadrže broj preostalih kartica, nazive tvojih predmeta i datume kolokvija te početak novog razdoblja potpore za prehranu, ovisno o tome što uključiš. Dopuštenje za obavijesti traži se tek kad uključiš podsjetnik ili prvi put upišeš datum kolokvija; možeš ga odbiti ili povući u postavkama telefona.',
        },
      ],
    },
    {
      h: 'Što ne radimo',
      blocks: [
        {
          p: 'Aplikacija nema analitiku, oglase, praćenje ni izvještaje o rušenju, a ne sadrži ni tuđe usluge za to. Ne traži lokaciju, kontakte, kameru ni mikrofon. Podatke ne prodajemo i ne dajemo drugima, osim pružateljima usluga navedenima niže, koji ih obrađuju samo za nas.',
        },
      ],
    },
    {
      h: 'Pravna osnova',
      blocks: [
        {
          p: 'Aplikacija dohvaća i sprema podatke tek kad je otvoriš, prijaviš se, uključiš podsjetnik ili uključiš spremanje napretka, dakle na tvoj zahtjev. Gdje se na to odnosi GDPR, osnova je pružanje aplikacije koju sam koristiš (čl. 6. st. 1. t. b) GDPR-a).',
        },
      ],
    },
    {
      h: 'Kome dajemo podatke',
      blocks: [
        {
          p: 'Javni izvori gore primaju samo zahtjeve tvog telefona. Podatke poslužitelja Sokrat Studyja i preuzimanja iz kataloga obrađuje za nas Supabase, Inc. (poslužitelj i baza podataka; baza je u Frankfurtu, Njemačka, u zatvorenom dijelu koji web-stranica ne može čitati). Do [DATUM_BRISANJA_HR] starija kopija ostaje i kod Neona (Frankfurt), naše prijašnje baze, a zatim se briše. Ako podaci pritom napuste Europski gospodarski prostor, prijenos je pokriven standardnim ugovornim klauzulama Europske komisije u njihovim ugovorima o obradi podataka. Popis grupa iz Merlina čita naša mala usluga kod Railway Corp. (SAD, poslužitelj u Nizozemskoj, EU): prima datoteku šifriranom vezom, čita je u memoriji, vraća samo tvoju grupu, vrijeme i dvoranu te ništa ne sprema ni ne bilježi. Nikome drugome podatke ne dajemo. Prijavu i podatke Sokrat Study računa vodi Leon Kreso na Supabaseu (EU), kao zaseban voditelj obrade; za to vrijede pravila Sokrat Studyja.',
        },
      ],
    },
    {
      h: 'Koliko dugo čuvamo podatke i kako ih brisati',
      blocks: [
        { p: 'Podaci ostaju na telefonu dok ih ne izbrišeš, a podaci Sokrat Studyja uz tvoj račun na poslužitelju dok ih ne obrišeš ili dok se račun 12 mjeseci ne koristi. Možeš izbrisati:' },
        {
          ul: [
            'X-icu: Više, X-ica, „Obriši podatke s ovog telefona” (briše saldo i račune).',
            'Merlin: Više, Merlin, „Odjavi se” ili „Odspoji kalendar” (briše pristupni ključ ili link i spremljene rokove).',
            'Predmet s napretkom, bilješkama i datumima: Uči, otvori predmet, „Ukloni predmet”.',
            'Podsjetnike: Više, Podsjetnici, isključi prekidače.',
            'Fakultet: Više, Obavijesti, promijeni ili ukloni odabir.',
            'Račun: Više, Sokrat Study račun, „Obriši podatke na poslužitelju” (odmah briše sve što Sokrat Study sprema na poslužitelju; na telefonu ostaje), a sam Sokrat Study račun brišeš na sokratstudy.com.',
            'Sve na telefonu odjednom: deinstaliraj aplikaciju. Time se brišu svi podaci aplikacije s tvog telefona, ali ne i podatke na poslužitelju Sokrat Studyja; njih obriši prije deinstalacije.',
          ],
        },
        {
          p: 'Na Androidu je sigurnosna kopija aplikacije u oblaku isključena: tvoji predmeti i podaci X-ice ne idu u Googleov backup. Na iPhoneu su podaci aplikacije u pohrani aplikacije na telefonu i ulaze u sigurnosnu kopiju uređaja (iCloud ili računalo) ako je ti imaš uključenu. Ta je kopija šifrirana i pod tvojom kontrolom, a mi je ne vidimo.',
        },
      ],
    },
    {
      h: 'Automatizirano odlučivanje',
      blocks: [{ p: 'Ne donosimo odluke o tebi isključivo automatiziranom obradom.' }],
    },
    {
      h: 'Tvoja prava',
      blocks: [
        {
          ul: [
            'znati obrađujemo li tvoje podatke i dobiti njihovu kopiju (pristup, čl. 15. GDPR-a)',
            'tražiti ispravak netočnih podataka (čl. 16.)',
            'tražiti brisanje (čl. 17.)',
            'tražiti da obradu ograničimo (čl. 18.)',
            'dobiti podatke u uobičajenom elektroničkom obliku (prenosivost, čl. 20.)',
            'uložiti prigovor na obradu (čl. 21.)',
          ],
        },
        { p: 'Podatke možeš sam izbrisati gumbima u aplikaciji ili deinstalacijom (vidi gore). Ostale zahtjeve, primjerice uvid u podatke ili njihovu kopiju, pošalji na kontaktnu e-adresu niže. Aplikacija nema izvoz podataka.' },
        { p: `Za sva pitanja i zahtjeve: ${CONTACT_PLACEHOLDER}. Odgovorit ćemo najkasnije u roku od mjesec dana.`, contact: true },
      ],
    },
    {
      h: 'Pritužba nadzornom tijelu',
      blocks: [
        {
          p: 'Ako smatraš da tvoje podatke obrađujemo protivno propisima, možeš podnijeti pritužbu Agenciji za zaštitu osobnih podataka (AZOP), Ulica Metela Ožegovića 16, 10000 Zagreb, azop@azop.hr, +385 1 4609 000, azop.hr.',
        },
      ],
    },
    {
      h: 'Izmjene',
      blocks: [
        {
          p: 'Prije nego što aplikacija počne obrađivati podatke za novu svrhu ili dohvaćati novi izvor, izmijenit ćemo ovu stranicu. Datum zadnje izmjene je na vrhu.',
        },
      ],
    },
  ],
};

const EN: Policy = {
  lang: 'en',
  title: 'Privacy policy',
  updatedLabel: 'Last updated',
  updated: '16 December 2026',
  intro:
    'Sokrat Study is a student app for studying, deadlines, X-ica and canteen menus. This page explains what the app does with data, in line with Article 13 of the General Data Protection Regulation (GDPR).',
  sections: [
    {
      h: 'Who is the controller',
      blocks: [
        { p: 'The controller is Simon Seifert, a natural person, who develops the Sokrat Study app.' },
        { p: `Contact: ${CONTACT_PLACEHOLDER}`, contact: true },
      ],
    },
    {
      h: 'In short',
      blocks: [
        {
          ul: [
            'Sokrat Study needs no sign-up or login.',
            'Of the data about you, only progress in public courses from the catalogue goes to the Sokrat Study server, and only if you switch on “Spremaj napredak” (save progress). For that you sign in with your Sokrat Study account (sokratstudy.com); the Sokrat Study server stores neither your name nor your email.',
            'No analytics, ads, tracking or crash reporting.',
            'Everything else (X-ica, courses from your own files, settings) stays only on your phone until you delete it or uninstall the app.',
          ],
        },
      ],
    },
    {
      h: 'What the app stores on your phone',
      blocks: [
        { p: 'All of this exists only in the app storage on your phone:' },
        {
          ul: [
            'Study: courses, cards, your card grades and progress, notes, exam dates and any note you type on a card. Some courses ship with the app, some you download from the Sokrat Study catalogue, and you import others from your own file. The app reads the file on the phone; the temporary copy the system makes when you pick it is deleted right after reading.',
            'Settings: the faculty you picked, which reminders are on, the study reminder time and when you last opened notices.',
            'The last fetched copy of public sources (menus and notices), so they show without internet.',
            'X-ica, only if you sign in: level of entitlement, available balance, spent today, daily subsidy and receipts from the last 30 days (restaurant, date, time, amount, subsidy amount and authorisation number).',
            'Invite, if you enter one: the invite code, so Merlin and test features can be unlocked.',
            'Merlin, only in closed testing and only if you turn it on: assignment and quiz deadlines (course, title, due time, link), and your Merlin calendar link or Merlin access key in the phone’s protected storage (Keychain or Keystore).',
          ],
        },
      ],
    },
    {
      h: 'Signing in to X-ica',
      blocks: [
        {
          p: 'Signing in opens the official AAI@EduHr (login.aaiedu.hr) and ISSP (issp.srce.hr) pages in a window inside the app. The window is private: it keeps no cookies or login, so you sign in again next time. It may load only those two addresses; other links open in the phone’s browser.',
        },
        {
          p: 'You type your password only on the official page. The app does not read or store it. On the AAI@EduHr page the app only checks whether a password change is being demanded and stores none of it. From the ISSP pages it extracts only the data listed above and stores only that; it does not store the whole page, your OIB, JMBAG, address or card numbers. Srce, which runs those pages, has its own rules for signing in and for the data on them.',
        },
      ],
    },
    {
      h: 'Merlin (closed testing)',
      blocks: [
        {
          p: 'Merlin is available only to testers with an invite and only if you turn it on. Sokrat Study only reads from Merlin: assignment and quiz deadlines, and the list of your courses with the faculty and programme they belong to (Moj studij). It does not read messages, forums or grades and sends nothing to Merlin. On the phone the app talks to Merlin (moodle.srce.hr) directly; the Sokrat Study server takes part only if you turn on cloud sync (below).',
        },
        {
          ul: [
            'Calendar link: a link you copy yourself in Merlin (Export calendar). It contains your personal calendar key, so it is kept in the phone’s protected storage. The app uses it to fetch your calendar and keeps only the deadlines.',
            'Signing in to Merlin: opens the official AAI@EduHr page in a private window inside the app. The app never sees your password; after you sign in, Merlin returns an access key, which is kept in the phone’s protected storage.',
          ],
        },
        { p: 'Srce, which runs Merlin, has its own rules for Merlin and the data in it. Sokrat Study is not an official Srce app.' },
      ],
    },
    {
      h: 'Merlin in the cloud (closed testing, only if you turn it on)',
      blocks: [
        {
          p: 'If you explicitly turn it on (in the Sokrat Study web app or the app), the Sokrat Study server keeps your calendar link and, if you also turn that on, your Merlin access key, and checks Merlin itself once a day. Your deadlines and Moj studij then live in your Sokrat Study account, so you see them on the web too, even when your phone is off.',
        },
        {
          ul: [
            'The link and key are stored encrypted (AES-256). The encryption key is not in the database, only in the server’s secret settings. We never return or show them, to you or anyone else.',
            'Our server only reads from Merlin: deadlines and the list of courses, faculty and programme. It sends nothing to Merlin and does not download files, messages or grades. The access key itself would allow more; this limit is set by our code, which only calls Merlin\'s read functions.',
            'We keep only the results: deadlines (course, title, due time, link) and Moj studij (university, faculty, programme, courses).',
            'Exam group lists: if a teacher posts one in Merlin, the server reads it in memory only, to find your name and keep your group, time and room. The file itself and other students’ names are never stored or logged.',
            'We never see or keep your AAI@EduHr password.',
            'If the key expires or Merlin reports an error, the server stops asking Merlin until you sign in again.',
            'If you don’t use Sokrat Study for 60 days, the server stops checking Merlin for you.',
          ],
        },
        { p: 'You can turn it off at any time: “Odspoji” in the web app or the app immediately deletes the link, the key and all saved deadlines and study data. Deleting your Sokrat Study account deletes them too.' },
      ],
    },
    {
      h: 'Public sources the app fetches',
      blocks: [
        { p: 'The phone requests these public pages directly, not through a server of ours:' },
        {
          ul: [
            'Menus: app.scri.hr/dnevnimeni, seven locations (Restoran Index, Kampus and Mini, Bistro Mul, Pravri, Riteh and Pomorac). Owner: Studentski centar u Rijeci (Student Centre Rijeka).',
            'University of Rijeka notices: uniri.hr. Owner: Sveučilište u Rijeci (University of Rijeka).',
            'Rijeka University Library notices: svkri.uniri.hr. Owner: Sveučilišna knjižnica Rijeka.',
            'Srce notices: srce.unizg.hr. Owner: Srce (University Computing Centre).',
            'Svjetionik, a student portal: svjetionik.scri.hr. Owner: Studentski centar u Rijeci.',
            'Notices of your faculty, only if you pick it in Više: FIDIT (www.inf.uniri.hr), FMTU Opatija (fthm.uniri.hr), RiTeh (riteh.uniri.hr), EFRI (efri.uniri.hr), Pravni fakultet (pravri.uniri.hr), Filozofski fakultet (ffri.uniri.hr), Medicinski fakultet (medri.uniri.hr), Fakultet zdravstvenih studija (fzsri.uniri.hr) and Veleučilište u Rijeci (www.veleri.hr). Each institution owns its own site.',
          ],
        },
        {
          p: 'The app fetches when you open it, when you come back to it and when you pull the screen down to refresh. Automatically it fetches a source at most once every 30 minutes, and at once when you pull to refresh. It fetches nothing in the background.',
        },
        {
          p: 'A source sees what every visitor shows: the IP address of your network, the time of the request and the app’s label “Sokrat/0.2 (studentska aplikacija, samo citanje)”. We send no name, account or device identifier. What a source stores is up to it. When you open a link to an article, the source’s page opens in the phone’s browser and its rules apply from then on.',
        },
      ],
    },
    {
      h: 'Sokrat Study account and course catalogue',
      blocks: [
        {
          p: 'The app downloads the catalogue of public courses and course files from the Sokrat Study server (sokrat-api, on Supabase) when you open the catalogue or add a course, and checks once per launch for new versions of downloaded courses. The server sees your network’s IP address, the time and the app’s label; we do not store them in the database. The exceptions are opening or linking an account, checking an invite and a failed sign-in: then we keep an unreadable fingerprint of the address for at most half an hour, to stop too many attempts.',
        },
        {
          ul: [
            'The account is your Sokrat Study account (sokratstudy.com, run by Leon Kreso; sign-in and account data are in Supabase, in the EU). When you sign in (“Prijava sa Sokrat Study računom”), the browser opens the Sokrat Study sign-in page and hands the app a one-time code, which the app swaps for an access and a refresh token. The tokens are kept in the phone’s protected storage (Keychain or Keystore). Sokrat Study holds your name and email; from the sign-in our server stores only the identifier of your Study account.',
            'For catalogue courses the server stores: the state of each card you graded (when it is due and how well it is learned), a record of each grade (time, grade and how long you took to answer) and the exam date you entered for that course, plus when the account was opened and last used. This is stored only while you are signed in and have “Spremaj napredak” on.',
            'If you report a mistake on a catalogue card while saving is on, the card’s id and the text you type are sent. If you tap “Zanima me” on the Sokrat Study Pro page while saving is on, only the fact that this account is interested is stored.',
            'Old anonymous accounts from closed testing: we no longer open new ones. Whoever has one can link it to a Sokrat Study account or restore it with a recovery key (the server holds only a hash of the key and a hash of the session key).',
            'When you enter an invite, the app sends it to the server only to check that it is valid; nothing is stored by that.',
            'An invite unlocks Merlin and test features, not the account. The invite keeps our tag (for example “veleri-01”), never a name. We know whom we gave which invite, and the accounts of testers who opened one with an invite before signing in with Sokrat Study can be tied to that invite (pseudonymised). We use the invite only to be able to close access.',
            'The Sokrat Study server does not store your name or email (the access token contains the email, but the server uses only the account identifier from it). Never sent to the server: AAI@EduHr identity, X-ica, courses from your own files, notices or settings.',
          ],
        },
        {
          p: 'You can switch saving progress off at any time; the app then stops sending data, and what is already stored stays until you delete your data on the server. The Sokrat Study data of an account that has not contacted the server for 12 months is deleted automatically. “Odjava” (Više, Sokrat Study račun) makes the app forget the tokens on the phone. After a reinstall the app does not sign in by itself; you sign in again. You delete the Sokrat Study account itself at sokratstudy.com.',
        },
      ],
    },
    {
      h: 'Reminders',
      blocks: [
        {
          p: 'Reminders are local notifications the phone shows at the scheduled time. They are scheduled on the phone, with no server and no push service. They contain the number of cards left, your course names and exam dates, and the start of a new meal subsidy period, depending on what you switch on. Notification permission is asked only when you switch a reminder on or enter your first exam date; you can refuse it or withdraw it in the phone settings.',
        },
      ],
    },
    {
      h: 'What we do not do',
      blocks: [
        {
          p: 'The app has no analytics, ads, tracking or crash reporting, and contains no third-party services for them. It does not ask for location, contacts, camera or microphone. We do not sell or pass on data, except to the service providers named below, who process it only for us.',
        },
      ],
    },
    {
      h: 'Legal basis',
      blocks: [
        {
          p: 'The app fetches and stores data only when you open it, sign in, switch on a reminder or switch on saving progress, so at your request. Where the GDPR applies to this, the basis is providing the app you use yourself (Article 6(1)(b) GDPR).',
        },
      ],
    },
    {
      h: 'Who receives data',
      blocks: [
        {
          p: 'The public sources above receive only your phone’s requests. Data on the Sokrat Study server and catalogue downloads are processed for us by Supabase, Inc. (the server and the database; the database is in Frankfurt, Germany, in a closed part that the website cannot read). Until [DATUM_BRISANJA_EN] an older copy also stays with Neon (Frankfurt), our previous database, and is then deleted. Where data leaves the European Economic Area in the process, the transfer is covered by the European Commission’s standard contractual clauses in their data processing agreements. Exam group lists from Merlin are read by a small service of ours at Railway Corp. (US, server in the Netherlands, EU): it receives the file over an encrypted connection, reads it in memory, returns only your group, time and room, and keeps and logs nothing. We give data to nobody else. The sign-in and the data of the Sokrat Study account are run by Leon Kreso on Supabase (EU), as a separate controller; Sokrat Study’s own rules apply to them.',
        },
      ],
    },
    {
      h: 'How long data is kept and how to delete it',
      blocks: [
        { p: 'Data stays on the phone until you delete it, and Sokrat Study data tied to your account on the server until you delete it or the account goes unused for 12 months. You can delete:' },
        {
          ul: [
            'X-ica: Više, X-ica, “Obriši podatke s ovog telefona” (deletes the balance and receipts).',
            'Merlin: Više, Merlin, “Odjavi se” or “Odspoji kalendar” (deletes the access key or link and the saved deadlines).',
            'A course with its progress, notes and dates: Uči, open the course, “Ukloni predmet”.',
            'Reminders: Više, Podsjetnici, switch them off.',
            'Faculty: Više, Obavijesti, change or remove the choice.',
            'Account: Više, Sokrat Study račun, “Obriši podatke na poslužitelju” (deletes everything Sokrat Study stores on the server at once; the phone keeps its copy). You delete the Sokrat Study account at sokratstudy.com.',
            'Everything on the phone at once: uninstall the app. That deletes all of the app’s data from your phone, but not the data on the Sokrat Study server; delete that before uninstalling.',
          ],
        },
        {
          p: 'On Android the app’s cloud backup is switched off: your courses and X-ica data do not go into Google’s backup. On iPhone the app’s data sits in the app’s storage on the phone and is part of your device backup (iCloud or computer) if you have that on. That backup is encrypted and under your control, and we cannot see it.',
        },
      ],
    },
    {
      h: 'Automated decision-making',
      blocks: [{ p: 'We make no decisions about you based solely on automated processing.' }],
    },
    {
      h: 'Your rights',
      blocks: [
        {
          ul: [
            'know whether we process your data and get a copy (access, Article 15 GDPR)',
            'have inaccurate data corrected (Article 16)',
            'have data erased (Article 17)',
            'have processing restricted (Article 18)',
            'receive your data in a common electronic format (portability, Article 20)',
            'object to processing (Article 21)',
          ],
        },
        { p: 'You can delete your data yourself with the buttons in the app or by uninstalling it (see above). Send other requests, for example to see your data or get a copy, to the contact email below. The app has no export feature.' },
        { p: `For any question or request: ${CONTACT_PLACEHOLDER}. We will answer within one month at the latest.`, contact: true },
      ],
    },
    {
      h: 'Complaint to the supervisory authority',
      blocks: [
        {
          p: 'If you think we process your data against the rules, you can complain to the Croatian Personal Data Protection Agency (AZOP), Ulica Metela Ožegovića 16, 10000 Zagreb, azop@azop.hr, +385 1 4609 000, azop.hr.',
        },
      ],
    },
    {
      h: 'Changes',
      blocks: [
        {
          p: 'Before the app starts processing data for a new purpose or fetching a new source, we will change this page. The date of the last change is at the top.',
        },
      ],
    },
  ],
};

export const PRIVACY: Record<'hr' | 'en', Policy> = { hr: HR, en: EN };

/** Markdown for docs/legal. The contact placeholder stays in the text. */
export function toMarkdown(p: Policy): string {
  const out: string[] = [`# ${p.title}`, '', `${p.updatedLabel}: ${p.updated}`, '', p.intro];
  for (const s of p.sections) {
    out.push('', `## ${s.h}`);
    for (const b of s.blocks) {
      out.push('');
      if ('ul' in b) out.push(...b.ul.map((i) => `- ${i}`));
      else out.push(b.p);
    }
  }
  return `${out.join('\n')}\n`;
}

/** The sections as the screen shows them: contact blocks are dropped without an address, otherwise the placeholder is filled. */
export function forScreen(p: Policy, contactEmail: string | null): Section[] {
  return p.sections.map((s) => ({
    h: s.h,
    blocks: s.blocks.flatMap((b): Block[] => {
      if ('ul' in b || !b.contact) return [b];
      if (!contactEmail) return [];
      return [{ p: b.p.split(CONTACT_PLACEHOLDER).join(contactEmail) }];
    }),
  }));
}
