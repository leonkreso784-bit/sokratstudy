// Opći dio građanskog prava i obvezno pravo (PFRI) — Final (cijelo gradivo)
// Spaja M1 + M2 + examPractice (pitanja kroz cijelo gradivo).
// MORA se učitati POSLIJE midterm-1/2.

const ogpPfriFinalExamPractice = {
  id: "xexpra",
  name: "Ispitna pitanja kroz cijelo gradivo",
  icon: "fa-graduation-cap",
  color: "#4d7c0f",
  flashcards: [
    { id: "x01nis", question: "Kada je ugovor ništetan (čl. 322.)?", answer: "Kad je protivan Ustavu, prisilnim propisima ili moralu društva, osim ako cilj povrijeđenog pravila upućuje na drugu pravnu posljedicu.", explanation: "Ako je zabranjeno sklapanje samo jednoj strani, ugovor je valjan, a strana koja je povrijedila zabranu snosi posljedice (čl. 322. st. 2.)." },
    { id: "x02pob", question: "Kada je ugovor pobojan (čl. 330.)?", answer: "Kad ga je sklopila ograničeno poslovno sposobna strana, kad je pri sklapanju bilo mana volje te kad to zakon ili poseban propis određuje.", explanation: "Pobojan ugovor vrijedi dok se ne poništi; ništetan ne proizvodi učinak od početka." },
    { id: "x03tko", question: "Tko ističe ništetnost, a tko pobojnost (čl. 327., 331.)?", answer: "Na ništetnost pazi sud po službenoj dužnosti, a poziva se svaka zainteresirana osoba. Poništaj traži samo strana u čijem je interesu pobojnost ustanovljena.", explanation: "Uz to ništetnost može utvrđivati i državni odvjetnik (čl. 327. st. 2.)." },
    { id: "x04vri", question: "Hoće li protek vremena ukloniti ništetnost, a hoće li pobojnost (čl. 326., 328., 335.)?", answer: "Pravo na isticanje ništetnosti se ne gasi, a ništetan ugovor ne postaje valjan. Pravo na poništaj prestaje rokom: 1 godina od saznanja, najkasnije 3 od sklapanja.", explanation: "Subjektivni rok od 1 godine teče i od prestanka prisile (čl. 335. st. 1.). Iznimka: ništetnost zabrane manjeg značenja, uz ispunjen ugovor, ne može se isticati (čl. 326. st. 2.)." },
    { id: "x05pos", question: "Koje su posljedice ništetnosti i poništaja ugovora (čl. 323., 332.)?", answer: "Vraća se sve primljeno; ako nije moguće, daje se novčana naknada po cijenama u vrijeme sudske odluke. Kriva strana odgovara za štetu suugovaratelju koji za uzrok nije znao.", explanation: "Posljedice su u oba slučaja iste; razlika je u tome tko i kada može zahtijevati nevaljanost." },
    { id: "x06zel", question: "Što je zelenaški ugovor i što može oštećeni (čl. 329.)?", answer: "Ništetan je ugovor kojim netko iskoristi nuždu, nedovoljno iskustvo ili zavisnost drugoga za korist u očitom nerazmjeru. Oštećeni može tražiti smanjenje obveze u roku od 5 godina.", explanation: "Primjenjuju se pravila o posljedicama i djelomičnoj ništetnosti; uz smanjenje ugovor ostaje na snazi." },
    { id: "x07zak", question: "Čime se razlikuju zakup, najam i posudba (čl. 519., 550., 509.)?", answer: "Zakup: stvar na korištenje uz zakupninu. Najam: stvar na uporabu uz najamninu. Posudba: besplatna uporaba stvari, nastaje njezinom predajom.", explanation: "Posebni zakoni (zakup poslovnog prostora, najam stanova) imaju prednost; ZOO se primjenjuje podredno (čl. 520., 551.)." },
    { id: "x08nal", question: "Kako se razlikuju nalog, komisija i trgovinsko zastupanje (čl. 763., 785., 804.)?", answer: "Nalog: posao za račun nalogodavca. Komisija: posao u svoje ime, a za račun komitenta. Trgovinski zastupnik: pregovara i sklapa u ime i za račun nalogodavca.", explanation: "Na komisiju se podredno primjenjuju pravila o nalogu (čl. 786.). Posrednik samo dovodi osobe u vezu (čl. 835.)." },
    { id: "x09nak", question: "Tko ima pravo na naknadu i kad nije ugovorena (čl. 763., 785.)?", answer: "Nalogoprimac ima pravo na naknadu za trud osim ako je drukčije ugovoreno ili proizlazi iz naravi odnosa; komisionar ima pravo na proviziju i kad nije ugovorena.", explanation: "Kod posudbe naknade nema po definiciji; kod zakupa i najma plaća se zakupnina odnosno najamnina." },
    { id: "x10ces", question: "Što se mijenja kod cesije, preuzimanja duga i subrogacije (čl. 80., 90., 96.)?", answer: "Cesija: vjerovnik (ugovorom ustupa tražbinu). Preuzimanje duga: dužnik. Subrogacija: vjerovnika zamjenjuje ispunitelj koji je ispunio tuđu obvezu.", explanation: "Zakonska subrogacija nastaje kad obvezu ispuni osoba s pravnim interesom (čl. 91.); inače ugovorom prije ili pri ispunjenju (čl. 90.)." },
    { id: "x11pri", question: "Čiji je pristanak potreban za cesiju, a čiji za preuzimanje duga (čl. 82., 96.)?", answer: "Za ustup tražbine nije potreban pristanak dužnika, ali ga ustupitelj mora obavijestiti. Preuzimanje duga vrijedi tek uz pristanak vjerovnika.", explanation: "Do vjerovnikova pristanka ugovor o preuzimanju duga ima učinak preuzimanja ispunjenja (čl. 96. st. 5.)." },
    { id: "x12pre", question: "Po čemu se razlikuju pristupanje dugu i preuzimanje ispunjenja (čl. 101., 103.)?", answer: "Pristupanje dugu: treći se obveže vjerovniku i stupa uz dužnika. Preuzimanje ispunjenja: ugovor dužnika i trećeg, vjerovnik nema nikakvo pravo prema trećem.", explanation: "Kod preuzimanja duga prijašnji se dužnik oslobađa (čl. 98.); kod pristupanja ostaju oboje obvezani." },
    { id: "x13kap", question: "Što je kapara i što slijedi kad ugovor ne bude ispunjen (čl. 303., 304.)?", answer: "Novac dan pri sklapanju kao znak da je ugovor sklopljen. Kriva strana koja je kaparu primila: druga može tražiti ispunjenje, štetu uz vraćanje kapare ili dvostruku kaparu.", explanation: "Ako je kriva strana koja je kaparu dala, druga može tražiti ispunjenje ili štetu ili se zadovoljiti primljenom kaparom. Sud može smanjiti pretjeranu kaparu." },
    { id: "x14odu", question: "Što je odustatnina i čime se razlikuje od kapare (čl. 306., 303.)?", answer: "Ugovorom ovlaštena strana odustaje davanjem odustatnine istodobno s izjavom, pa ne može tražiti ispunjenje. Kapara sama po sebi ne daje pravo odustati.", explanation: "Odustajanje prestaje kad strana u čiju je korist ugovoreno počne ispunjavati ili primati ispunjenje (čl. 306. st. 5.)." },
    { id: "x15kaz", question: "Kada se ugovara ugovorna kazna i što vjerovnik može (čl. 350., 353.)?", answer: "Za neispunjenje, zakašnjenje ili neuredno ispunjenje, ali ne za novčane obveze. Za neispunjenje vjerovnik traži ispunjenje ili kaznu; za zakašnjenje oboje.", explanation: "Kazna mora biti u obliku propisanom za glavni ugovor (čl. 351.) i dijeli sudbinu obveze (čl. 352.)." },
    { id: "x16zas", question: "Koji su glavni rokovi zastare (čl. 225.–233.)?", answer: "Opći 5 godina; 3 godine: trgovački ugovori, zakupnina i najamnina, povremena davanja, šteta (subjektivno); 1 godina: komunalne usluge kućanstvu; 10 godina: utvrđeno pravomoćno.", explanation: "Šteta zastarijeva za 3 godine od saznanja za štetu i štetnika, a najkasnije za 5 od nastanka (čl. 230.). Rokovi osiguranja: čl. 234." },
    { id: "x17pru", question: "Čime se zastara razlikuje od prekluzivnog roka (čl. 224.)?", answer: "Pravila o zastari ne primjenjuju se kad zakon određuje rok za tužbu ili radnju pod prijetnjom gubitka prava (npr. poništaj ugovora, obavijest o nedostatku).", explanation: "Prekluzivni rok ne miruje i ne prekida se po pravilima o zastari; ugovorom se zastara ne može mijenjati (čl. 218.)." },
    { id: "x18zas", question: "Što je zastoj, a što prekid zastare (čl. 235., 238., 240., 241., 245.)?", answer: "Zastoj: zastara ne teče dok traje uzrok (npr. bračni drugovi), protekli dio se računa. Prekid (priznanje duga, tužba): nakon njega zastara teče iznova.", explanation: "Pozivanje dužnika na ispunjenje samo po sebi ne prekida zastaru (čl. 244.)." },
    { id: "x19obl", question: "Koja su opća pravila o obliku ugovora (čl. 286., 290.)?", answer: "Ugovor se sklapa u bilo kojem obliku osim ako zakon drukčije određuje; ugovor bez propisanog oblika nema učinka, osim ako cilj propisa ne upućuje drukčije.", explanation: "Zahtjev za oblik vrijedi i za kasnije izmjene; usmena potvrda ugovora može se tražiti pisano (čl. 287.)." },
    { id: "x20pis", question: "Koji ugovori posebnog dijela traže pisani oblik ili javnobilježnički akt?", answer: "Kupoprodaja nekretnine, najam nekretnine, građenje, licencija, trgovinsko zastupanje, darovanje nekretnine; doživotno uzdržavanje uz ovjeru ili solemnizaciju.", explanation: "Čl. 377., 552., 620., 700., 806., 482. st. 1., 580. st. 3.; darovanje bez prave predaje i za slučaj smrti: javnobilježnički akt ili solemnizirana isprava (čl. 482. st. 2., 491.)." }
  ],
  quiz: [
    { id: "x1q001", question: "Na ništetnost ugovora sud pazi:", options: ["samo na prijedlog strane u čijem je interesu ništetnost ustanovljena","po službenoj dužnosti, a poziva se svaka zainteresirana osoba","samo ako je tužba podnesena u roku od godine dana od sklapanja","samo na zahtjev državnog odvjetnika u javnom interesu"], correct: 1 },
    { id: "x2q002", question: "Poništaj pobojnog ugovora može se tražiti najdulje:", options: ["godinu dana od sklapanja, bez obzira na saznanje za razlog","pet godina od saznanja za razlog pobojnosti ugovora","bez vremenskog ograničenja dok ugovor nije potpuno ispunjen","godinu dana od saznanja, a u svakom slučaju tri godine"], correct: 3 },
    { id: "x3q003", question: "A i B sklopili su ništetan ugovor i oboje su ga ispunili. Što slijedi?", options: ["svaka strana vraća primljeno, a ako ne može, novčanu naknadu","ugovor postaje valjan jer je u cijelosti ispunjen od obje strane","svaka strana zadržava ono što je primila jer su oboje ispunili","vraća samo ona strana koja je znala za uzrok ništetnosti ugovora"], correct: 0 },
    { id: "x4q004", question: "A je prodao B-u stroj (trgovački ugovor). Skriveni nedostatak pokazao se sedam mjeseci nakon predaje, a A za njega nije znao. Prodavatelj:", options: ["odgovara jer rok iznosi dvije godine i u trgovačkim ugovorima","odgovara ako je B nedostatak prijavio u roku od osam dana","ne odgovara jer je istekao šestomjesečni rok od predaje","odgovara jer rok počinje teći tek od pregleda stvari"], correct: 2 },
    { id: "x5q005", question: "Isti slučaj, ali A je za nedostatak znao ili mu nije mogao ostati nepoznat. B:", options: ["gubi pravo jer je istekao rok od šest mjeseci od predaje","ima pravo samo na sniženje cijene bez raskida ugovora","može se pozvati na nedostatak i nakon proteka tih rokova","može tražiti samo naknadu štete, ali ne i raskid ugovora"], correct: 2 },
    { id: "x6q006", question: "B je dao kaparu A-u, a za neispunjenje je odgovoran A. B može, među ostalim, tražiti:", options: ["samo vraćanje jednostruke kapare bez naknade štete","vraćanje dvostruke kapare","ugovornu kaznu u visini cijene robe","isključivo ispunjenje ugovora bez ikakve naknade"], correct: 1 },
    { id: "x7q007", question: "Strana u čiju je korist ugovorena odustatnina izjavila je da će je dati. Što više ne može?", options: ["zahtijevati ispunjenje ugovora","ostvariti pravo na naknadu štete","odustati od već dane izjave","pozvati se na bilo koji pravni lijek"], correct: 0 },
    { id: "x8q008", question: "Ugovorna kazna ne može se ugovoriti za:", options: ["zakašnjenje s ispunjenjem obveze predaje stvari","novčane obveze","neuredno ispunjenje ugovora o djelu","neispunjenje obveze izvođenja radova"], correct: 1 },
    { id: "x9q009", question: "Ugovorna kazna ugovorena za slučaj zakašnjenja daje vjerovniku pravo da zahtijeva:", options: ["samo ugovornu kaznu, ali ne i ispunjenje obveze","samo ispunjenje obveze, ali ne i kaznu","ispunjenje obveze i ugovornu kaznu","ispunjenje ili kaznu, po izboru dužnika"], correct: 2 },
    { id: "x10q10", question: "A je ustupio tražbinu C-u. Dužnik B, ne znajući za ustup, platio je A-u prije obavijesti. B:", options: ["mora platiti ponovno novom vjerovniku C-u","je oslobođen obveze","ostaje obvezan jer je za valjanost ustupa potreban njegov pristanak","je oslobođen samo za polovicu duga"], correct: 1 },
    { id: "x11q11", question: "Dužnik i preuzimatelj sklopili su ugovor o preuzimanju duga, a vjerovnik još nije pristao. Ugovor do tada ima učinak:", options: ["pristupanja dugu uz solidarnu odgovornost","ustupa tražbine s dužnika na preuzimatelja","preuzimanja ispunjenja","ništetnog ugovora bez ikakvih učinaka"], correct: 2 },
    { id: "x12q12", question: "Jamac je ispunio obvezu glavnog dužnika jer ima pravni interes. Što je nastalo?", options: ["zakonska subrogacija: tražbina prelazi na njega","novacija: nastala je nova obveza uz prestanak stare","ustup tražbine koji zahtijeva pristanak dužnika","preuzimanje duga uz pristanak vjerovnika"], correct: 0 },
    { id: "x13q13", question: "Tražbina zakupnine zastarijeva za:", options: ["jednu godinu, kao i komunalne usluge","pet godina, kao opći rok","šest mjeseci od povrata stvari","tri godine"], correct: 3 },
    { id: "x14q14", question: "Koji od navedenih ugovora ZOO ne veže uz pisani oblik?", options: ["kupoprodaja pokretne stvari","najam nekretnine","ugovor o građenju","ugovor o trgovinskom zastupanju"], correct: 0 },
    { id: "x15q15", question: "Darovanje bez prave predaje stvari mora biti sklopljeno u obliku:", options: ["običnog pisanog ugovora bez ikakve ovjere potpisa","usmenog dogovora sklopljenog pred dva svjedoka","javnobilježničkog akta ili solemnizirane isprave","isprave koju je ovjerila općina na području obdarenika"], correct: 2 },
    { id: "x16q16", question: "Komisionar obavlja posao:", options: ["u ime i za račun komitenta","u svoje ime i za račun komitenta","u svoje ime i za svoj račun","u ime komitenta, a za svoj račun"], correct: 1 },
    { id: "x17q17", question: "Šteta zastarijeva za tri godine od saznanja za štetu i štetnika, a u svakom slučaju za:", options: ["pet godina od nastanka štete","deset godina od nastanka štete","tri godine od nastanka štete","jednu godinu od saznanja za štetnika"], correct: 0 },
    { id: "x18q18", question: "Dužnik je platio zastarjelu obvezu ne znajući da je zastarjela. Može li zahtijevati povrat?", options: ["može, jer nije znao da je obveza zastarjela","može, ali samo ako je platio više od polovice duga","ne može, čak i ako nije znao za zastaru","može u roku od tri mjeseca od plaćanja"], correct: 2 },
    { id: "x19q19", question: "Tražbine iz ugovora o osiguranju života zastarijevaju za:", options: ["tri godine, kao i kod ostalih osiguranja","pet godina","jednu godinu od osiguranog slučaja","deset godina od sklapanja ugovora"], correct: 1 }
  ],
  fillBlanks: [
    { id: "x1f001", sentence: "Pravo na isticanje ništetnosti se ne _______.", answer: "gasi", hint: "Protek vremena ga ne uklanja." },
    { id: "x2f002", sentence: "Pravo na poništaj pobojnog ugovora u svakom slučaju prestaje nakon _______ od sklapanja.", answer: "tri godine", hint: "Apsolutni rok; subjektivni je kraći." },
    { id: "x3f003", sentence: "Komisionar posluje u svoje ime, a za račun _______.", answer: "komitenta", hint: "Osoba koja mu daje nalog." },
    { id: "x4f004", sentence: "Ugovor o preuzimanju duga vrijedi tek uz pristanak _______.", answer: "vjerovnika", hint: "Osoba kojoj se dug duguje." },
    { id: "x5f005", sentence: "Ugovorna kazna ne može se ugovoriti za _______ obveze.", answer: "novčane", hint: "Činidba koja se ispunjava isplatom iznosa." },
    { id: "x6f006", sentence: "Ugovor o darovanju nekretnine sklapa se u _______ obliku.", answer: "pisanom", hint: "Suprotno od usmenog." },
    { id: "x7f007", sentence: "Kad obvezu ispuni osoba s pravnim interesom, tražbina na nju prelazi po zakonu: to je zakonska _______.", answer: "subrogacija", hint: "Zamjena vjerovnika ispunjenjem." },
    { id: "x8f008", sentence: "Ugovor o posudbi nastaje predajom stvari na _______ uporabu.", answer: "besplatnu", hint: "Posuditelj za to ne traži naknadu." }
  ],
  learn: {
    id: "x1lrn0",
    title: "Ispitna pitanja kroz cijelo gradivo",
    content: `<h3>Kako se uči za pismeni dio</h3>
<p>Ispitna pitanja rijetko pitaju jedan institut izolirano. Najčešće traže <strong>usporedbu</strong> (čime se razlikuju A i B), <strong>rok</strong> (koliko traje i od kada teče) ili <strong>slučaj</strong> (što strana može zahtijevati). Ova lekcija povezuje gradivo iz opće i posebne cjeline u pregledne tablice. Svi članci odnose se na ZOO (pročišćeni tekst, NN 69/26).</p>

<h3>1. Nevaljanost ugovora: ništetnost i pobojnost</h3>
<table>
<thead><tr><th>obilježje</th><th>ništetan ugovor</th><th>pobojan ugovor</th></tr></thead>
<tbody>
<tr><td>Kad nastaje</td><td>Protivan Ustavu, prisilnim propisima ili moralu društva, osim ako cilj pravila upućuje na drugu posljedicu (čl. 322.)</td><td>Sklopila ga je ograničeno poslovno sposobna strana, bile su mane volje ili to zakon određuje (čl. 330.)</td></tr>
<tr><td>Tko ističe</td><td>Sud po službenoj dužnosti, svaka zainteresirana osoba, državni odvjetnik (čl. 327.)</td><td>Strana u čijem je interesu pobojnost ustanovljena (čl. 331. st. 1.)</td></tr>
<tr><td>Vrijeme</td><td>Pravo se ne gasi (čl. 328.); uzrok koji naknadno nestane ne čini ugovor valjanim (čl. 326. st. 1.)</td><td>1 godina od saznanja za razlog ili od prestanka prisile, najkasnije 3 godine od sklapanja (čl. 335.)</td></tr>
<tr><td>Kako se rješava</td><td>Utvrđuje se da ugovor ne proizvodi učinak</td><td>Poništaj; suugovaratelj može pozvati stranu da se očituje u roku ne kraćem od 30 dana, inače se ugovor smatra poništenim (čl. 331. st. 2.–3.)</td></tr>
<tr><td>Posljedice</td><td>Povrat primljenog ili novčana naknada; kriva strana odgovara za štetu (čl. 323.)</td><td>Iste posljedice (čl. 332.); ograničeno poslovno sposobna osoba vraća samo ono što je u njezinoj imovini ili je upotrijebljeno u njezinu korist (čl. 333.)</td></tr>
</tbody>
</table>
<ul>
<li><strong>Djelomična ništetnost</strong> (čl. 324.): ugovor opstaje bez ništetne odredbe ako ona nije bila uvjet ni odlučujuća pobuda.</li>
<li><strong>Konverzija</strong> (čl. 325.): ništetan ugovor može vrijediti kao drugi ugovor čije pretpostavke ispunjava.</li>
<li><strong>Zelenaški ugovor</strong> (čl. 329.) je ništetan, ali oštećeni u roku od 5 godina može tražiti smanjenje obveze na pravičan iznos pa ugovor ostaje na snazi.</li>
<li><strong>Prividan ugovor</strong> (čl. 285.) nema učinka među stranama; ako prikriva drugi ugovor, vrijedi taj drugi uz njegove pretpostavke. Prividnost se ne može isticati prema trećoj savjesnoj osobi.</li>
</ul>

<h3>2. Zakup, najam i posudba</h3>
<table>
<thead><tr><th>obilježje</th><th>zakup</th><th>najam</th><th>posudba</th></tr></thead>
<tbody>
<tr><td>Pojam</td><td>Zakupodavac predaje stvar na <em>korištenje</em> (čl. 519.)</td><td>Najmodavac predaje stvar na <em>uporabu</em> (čl. 550.)</td><td>Posuditelj predaje stvar na <em>besplatnu uporabu</em> (čl. 509.)</td></tr>
<tr><td>Naknada</td><td>Zakupnina</td><td>Najamnina</td><td>Nema (besplatno)</td></tr>
<tr><td>Nastanak</td><td>Dogovorom</td><td>Dogovorom</td><td>Nastaje predajom stvari</td></tr>
<tr><td>Posebni propisi</td><td>ZOO podredno (čl. 520.)</td><td>ZOO podredno (čl. 551.)</td><td>-</td></tr>
<tr><td>Oblik</td><td>-</td><td>Najam nekretnine pisano (čl. 552.)</td><td>-</td></tr>
<tr><td>Otkaz (neodređeno trajanje)</td><td>Osam dana ako ništa drugo nije određeno (čl. 547.)</td><td>Osam dana za pokretninu, 30 dana za nekretninu; otkaz nekretnine pisano (čl. 576.)</td><td>-</td></tr>
<tr><td>Zastara</td><td>Zakupnina 3 godine (čl. 229.)</td><td>Najamnina 3 godine (čl. 229.)</td><td>Uzajamni zahtjevi 6 mjeseci od povrata stvari (čl. 518.)</td></tr>
</tbody>
</table>
<p>Zakupodavac može otkazati zakup zbog neplaćanja ako zakupnik ne plati ni u roku od 15 dana od poziva (čl. 535.); ugovor ostaje na snazi ako zakupnik plati prije nego mu otkaz bude priopćen.</p>

<h3>3. Nalog, komisija, trgovinsko zastupanje i posredovanje</h3>
<table>
<thead><tr><th>ugovor</th><th>što se obvezuje</th><th>ime i račun</th><th>naknada</th></tr></thead>
<tbody>
<tr><td>Nalog (čl. 763.)</td><td>Nalogoprimac poduzima određene poslove (obvezuje se i ovlašćuje)</td><td>Za račun nalogodavca</td><td>Za trud, osim ako je drukčije ugovoreno ili proizlazi iz naravi odnosa</td></tr>
<tr><td>Komisija (čl. 785.)</td><td>Komisionar obavlja poslove uz proviziju</td><td>U svoje ime, za račun komitenta</td><td>Provizija i kad nije ugovorena</td></tr>
<tr><td>Trgovinsko zastupanje (čl. 804.)</td><td>Zastupnik pregovara, a ako je ugovoreno i sklapa ugovore s trećima</td><td>U ime i za račun nalogodavca</td><td>Provizija; ugovor mora biti pisan (čl. 806.)</td></tr>
<tr><td>Posredovanje (čl. 835.)</td><td>Posrednik dovodi u vezu osobu koja bi pregovarala o ugovoru</td><td>Ne sklapa posao</td><td>Provizija ako ugovor bude sklopljen</td></tr>
</tbody>
</table>
<ul>
<li>Na komisiju se podredno primjenjuju pravila o nalogu (čl. 786.).</li>
<li>Nalogodavac može imati više trgovinskih zastupnika na istom području za istu vrstu poslova (čl. 804. st. 3.).</li>
<li>Trgovinski zastupnik odgovara za ispunjenje ugovora samo ako je za to posebno pisano jamčio (čl. 816.).</li>
</ul>

<h3>4. Promjena vjerovnika i dužnika</h3>
<table>
<thead><tr><th>institut</th><th>tko se mijenja</th><th>pristanak</th><th>učinak</th></tr></thead>
<tbody>
<tr><td>Ustup tražbine, cesija (čl. 80.)</td><td>Vjerovnik: novi vjerovnik je primatelj</td><td>Dužnikov nije potreban, ali ga treba obavijestiti (čl. 82.)</td><td>Prelaze i sporedna prava (čl. 81.)</td></tr>
<tr><td>Subrogacija (čl. 90.–91.)</td><td>Vjerovnika zamjenjuje ispunitelj tuđe obveze</td><td>Ugovorna: dogovor ispunitelja s vjerovnikom ili dužnikom; zakonska: kad ispunitelj ima pravni interes</td><td>Ne može tražiti od dužnika više nego što je platio (čl. 94.)</td></tr>
<tr><td>Preuzimanje duga (čl. 96.–98.)</td><td>Dužnik: preuzimatelj stupa na njegovo mjesto</td><td>Potreban pristanak vjerovnika</td><td>Prijašnji dužnik se oslobađa; do pristanka vrijedi preuzimanje ispunjenja</td></tr>
<tr><td>Pristupanje dugu (čl. 101.)</td><td>Treći stupa u obvezu uz dužnika</td><td>Ugovor trećeg s vjerovnikom</td><td>Oboje odgovaraju</td></tr>
<tr><td>Preuzimanje ispunjenja (čl. 103.)</td><td>Nitko; treći se obveže dužniku</td><td>Ugovor dužnika i trećeg</td><td>Vjerovnik nema pravo prema trećem</td></tr>
</tbody>
</table>
<p><strong>Slučaj:</strong> A je ustupio tražbinu C-u, a dužnik B je platio A-u ne znajući za ustup. B je oslobođen (čl. 82. st. 2.). Da je znao za ustup, morao bi platiti ponovno. Kad je tražbina ustupljena naplatnim ugovorom, ustupitelj odgovara za postojanje tražbine (čl. 86.), a za naplativost samo ako je to ugovoreno i do visine primljenog (čl. 87.).</p>

<h3>5. Kapara, odustatnina i ugovorna kazna</h3>
<table>
<thead><tr><th>obilježje</th><th>kapara</th><th>odustatnina</th><th>ugovorna kazna</th></tr></thead>
<tbody>
<tr><td>Pojam</td><td>Novac ili zamjenjive stvari dane pri sklapanju kao znak da je ugovor sklopljen (čl. 303.)</td><td>Iznos kojim ovlaštena strana odustaje od ugovora (čl. 306.)</td><td>Novčani iznos ili druga korist koju dužnik plaća ako ne ispuni, zakasni ili neuredno ispuni (čl. 350.)</td></tr>
<tr><td>Odustajanje</td><td>Ne može se odustati ostavljanjem kapare ni vraćanjem dvostruke, ako nije drukčije ugovoreno (čl. 303. st. 3.)</td><td>Da, davanjem odustatnine istodobno s izjavom</td><td>Dužnik ne može platiti kaznu i odustati, osim ako je to bila namjera ugovaratelja (čl. 353. st. 3.)</td></tr>
<tr><td>Kad ugovor propadne</td><td>Kriva strana je primila kaparu: druga traži ispunjenje ili štetu uz vraćanje kapare, ili dvostruku kaparu. Kriva je dala kaparu: druga traži ispunjenje ili štetu ili se zadovolji kaparom (čl. 304.)</td><td>Strana koja je izjavila da će dati odustatninu više ne može zahtijevati ispunjenje (čl. 306. st. 2.)</td><td>Za neispunjenje: ispunjenje ili kazna; za zakašnjenje i neuredno ispunjenje: i ispunjenje i kazna (čl. 353.)</td></tr>
<tr><td>Ograničenja</td><td>Sud može smanjiti pretjeranu kaparu (čl. 304. st. 4.)</td><td>Prestaje kad strana u čiju je korist ugovorena počne ispunjavati ili primati ispunjenje (čl. 306. st. 5.)</td><td>Ne za novčane obveze (čl. 350. st. 3.); oblik kao glavni ugovor (čl. 351. st. 2.)</td></tr>
</tbody>
</table>

<h3>6. Zastara i prekluzivni rokovi kroz gradivo</h3>
<p><strong>Zastarni rokovi</strong> (opće pravilo: zastara ne može se mijenjati pravnim poslom, čl. 218.):</p>
<table>
<thead><tr><th>rok</th><th>tražbine</th><th>članak</th></tr></thead>
<tbody>
<tr><td>5 godina</td><td>Opći rok, ako zakon ne određuje drugi</td><td>225.</td></tr>
<tr><td>3 godine</td><td>Povremena davanja (od dospjelosti svakog); trgovački ugovori o prometu robe i usluga; zakupnina i najamnina</td><td>226., 228., 229.</td></tr>
<tr><td>3 / 5 godina</td><td>Šteta: 3 od saznanja za štetu i štetnika, najkasnije 5 od nastanka (za povredu ugovorne obveze vrijedi rok te obveze)</td><td>230.</td></tr>
<tr><td>1 godina</td><td>Energija, plin, voda i čistoća za potrebe kućanstva; radio, televizija, telefon i pošta (tromjesečni ili kraći obračun); pretplata na tiskovine</td><td>232.</td></tr>
<tr><td>10 godina</td><td>Tražbine utvrđene pravomoćnom odlukom, nagodbom ili javnobilježničkim aktom</td><td>233.</td></tr>
<tr><td>5 / 3 godine</td><td>Osiguranje života: 5; ostala osiguranja: 3; tražbine osiguratelja 3</td><td>234.</td></tr>
<tr><td>6 mjeseci</td><td>Uzajamni zahtjevi iz posudbe od povrata stvari</td><td>518.</td></tr>
</tbody>
</table>
<ul>
<li><strong>Odricanje:</strong> dužnik se ne može odreći zastare prije nego što protekne (čl. 219.); pisano priznanje zastarjele obveze smatra se odricanjem (čl. 220.).</li>
<li><strong>Ispunjenje zastarjele obveze</strong> ne može se tražiti natrag, ni kad dužnik nije znao za zastaru (čl. 221.).</li>
<li><strong>Zastoj</strong> (čl. 235.–239.): zastara ne teče npr. među bračnim drugovima ili roditeljima i djecom dok traje roditeljsko pravo; protekli dio se računa. <strong>Prekid</strong> (čl. 240.–245.): priznanje duga, tužba; zastara teče iznova.</li>
<li>Zastara teče i prema poslovno nesposobnoj osobi, ali ne može nastupiti dok ne prođu dvije godine od potpune sposobnosti ili dobivanja zastupnika (čl. 239.).</li>
</ul>
<p><strong>Prekluzivni rokovi</strong> (čl. 224.): ne primjenjuju se pravila o zastari kad zakon određuje rok pod prijetnjom gubitka prava.</p>
<table>
<thead><tr><th>ugovor / institut</th><th>rok</th><th>članak</th></tr></thead>
<tbody>
<tr><td>Poništaj pobojnog ugovora</td><td>1 godina od saznanja, najkasnije 3 od sklapanja</td><td>335.</td></tr>
<tr><td>Smanjenje zelenaškog ugovora</td><td>5 godina od sklapanja</td><td>329. st. 4.</td></tr>
<tr><td>Predugovor: zahtjev za glavni ugovor</td><td>6 mjeseci od isteka roka za sklapanje</td><td>268. st. 5.</td></tr>
<tr><td>Kupoprodaja: vidljivi nedostaci</td><td>Obavijest u 8 dana, kod trgovačkog bez odgađanja; potrošač 2 mjeseca od otkrića</td><td>403.</td></tr>
<tr><td>Kupoprodaja: skriveni nedostaci</td><td>Obavijest u 2 mjeseca od otkrića (trgovački: bez odgađanja); prodavatelj ne odgovara nakon 2 godine od predaje, trgovački 6 mjeseci, osim ako je znao za nedostatak (čl. 407.)</td><td>404.</td></tr>
<tr><td>Kupoprodaja: prava kupca nakon obavijesti</td><td>Gase se za 2 godine od odašiljanja obavijesti</td><td>422.</td></tr>
<tr><td>Djelo: skriveni nedostaci</td><td>Obavijest u mjesec dana od otkrića; nakon 2 godine od primitka posla više se ne može pozvati na nedostatke</td><td>605.</td></tr>
<tr><td>Djelo: gubitak prava</td><td>2 godine od obavijesti o nedostacima</td><td>606.</td></tr>
<tr><td>Građenje: nedostaci</td><td>Obavijest u 6 mjeseci od utvrđenja; pravo prestaje za godinu dana od obavijesti</td><td>634.</td></tr>
<tr><td>Prijevoz: oštećenje koje se nije moglo opaziti</td><td>Obavijest odmah po otkriću, najkasnije 8 dana od predaje</td><td>686.</td></tr>
<tr><td>Trgovinsko zastupanje: posebna naknada i šteta</td><td>Obavijest nalogodavcu u godini dana od prestanka ugovora</td><td>832.</td></tr>
<tr><td>Osiguranje: poništaj zbog netočne prijave</td><td>Osiguratelj izjavljuje u 3 mjeseca od saznanja</td><td>932. st. 3.</td></tr>
</tbody>
</table>

<h3>7. Oblik ugovora kroz posebni dio</h3>
<p><strong>Opće pravilo</strong> (čl. 286.): ugovor se sklapa u bilo kojem obliku osim ako zakon drukčije određuje; zahtjev za oblik vrijedi i za kasnije izmjene. <strong>Posljedica</strong> (čl. 290.): ugovor bez propisanog oblika nema pravni učinak, osim ako iz cilja propisa ne proizlazi drukčije. Strana može tražiti pisanu potvrdu usmeno sklopljenog ugovora (čl. 287.).</p>
<table>
<thead><tr><th>ugovor</th><th>oblik</th><th>članak</th></tr></thead>
<tbody>
<tr><td>Kupoprodaja nekretnine</td><td>Pisani</td><td>377.</td></tr>
<tr><td>Kupoprodaja s obročnom otplatom cijene</td><td>Pisani; pod prijetnjom ništetnosti mora sadržavati odredbu o kupčevu raskidu u roku od 3 dana</td><td>465., 466.</td></tr>
<tr><td>Darovanje nekretnine</td><td>Pisani</td><td>482. st. 1.</td></tr>
<tr><td>Darovanje bez prave predaje stvari; darovanje za slučaj smrti</td><td>Javnobilježnički akt ili solemnizirana isprava</td><td>482. st. 2., 491.</td></tr>
<tr><td>Najam nekretnine</td><td>Pisani (i otkaz)</td><td>552., 576.</td></tr>
<tr><td>Doživotno uzdržavanje</td><td>Pisani uz ovjeru suca ili solemnizaciju, ili javnobilježnički akt</td><td>580. st. 3.</td></tr>
<tr><td>Građenje</td><td>Pisani</td><td>620. st. 2.</td></tr>
<tr><td>Licencija</td><td>Pisani</td><td>700.</td></tr>
<tr><td>Trgovinsko zastupanje</td><td>Pisani</td><td>806.</td></tr>
<tr><td>Raspolaganje ugostiteljskim smještajem</td><td>Pisani</td><td>910.</td></tr>
</tbody>
</table>
<p>Za kupoprodaju pokretne stvari ZOO ne propisuje poseban oblik: vrijedi neobvezatnost oblika (čl. 286.).</p>

<h3>8. Kako rješavati slučajeve</h3>
<ul>
<li><strong>Prvo kvalificiraj posao:</strong> koji je ugovor i je li trgovački (čl. 14.) jer o tome ovise rokovi i pažnja.</li>
<li><strong>Provjeri valjanost:</strong> poslovna sposobnost, mane volje, zabrana, oblik. Nevaljanost je ništetna ili pobojna, a posljedice su povrat i naknada.</li>
<li><strong>Odredi prava i rok:</strong> je li to zastarni ili prekluzivni rok, od kada teče i je li prekinut.</li>
<li><strong>Zamke:</strong> kapara i odustatnina nisu isto; ustup ne traži dužnikov pristanak, a preuzimanje duga traži vjerovnikov; kazna za zakašnjenje daje i ispunjenje i kaznu; zastarjelu obvezu dužnik ne može tražiti natrag.</li>
</ul>`
  }
};

const ogpPfriFinal = Object.assign(
    {},
    (typeof window !== 'undefined' && window.ogpPfriM1) ? window.ogpPfriM1 : {},
    (typeof window !== 'undefined' && window.ogpPfriM2) ? window.ogpPfriM2 : {},
    { examPractice: ogpPfriFinalExamPractice }
  );

if (typeof window !== 'undefined') { window.ogpPfriFinal = ogpPfriFinal; }
