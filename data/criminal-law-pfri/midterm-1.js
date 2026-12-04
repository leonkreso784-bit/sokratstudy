// Kazneno pravo (PFRI) — Međuispit
// Granica iz izvedbenog plana: dio I. (Kazneno pravo), dio II. (Kazneni zakon), dio III. točke 1–4 (do bića kaznenog djela).
// Plan i izvori: docs/subjects/CRIMINAL_LAW_PLAN.md
// ⚠️ Piše se PROTIV Kaznenog zakona (pročišćeni tekst do NN 136/25) — gdje postoji broj članka, navodi se.

const kpPfriM1 = {
  pojamPodjela: {
    id: "p1cat0",
    name: "Pojam, podjela i funkcije kaznenog prava",
    icon: "fa-gavel",
    color: "#0369a1",
    flashcards: [
      { id: "p1c01a", question: "Što je sadržaj kaznenog prava?", answer: "Pravne norme kojima se propisuju kaznena djela i kaznenopravne sankcije.", explanation: "Dva sloja norma: što je kažnjivo (kaznena djela) i što slijedi (sankcije za počinitelje)." },
      { id: "p1c02b", question: "Što riječ „kazneno“ znači prema podrijetlu?", answer: "Potječe od praslavenskog i staroslavenskog korijena kazo — ono što je izrečeno, dosuđeno.", explanation: "Naziv „krivično pravo“ vuče na krivnju kao središnji pojam; danas se rabi „kazneno“." },
      { id: "p1c03c", question: "Zašto kazneno pravo pripada javnom pravu (ius publicum)?", answer: "Država pravo kažnjavanja (ius puniendi) vrši u interesu svih članova društva, a ne pojedinca.", explanation: "Zato je kazneno pravo istodobno sredstvo državne represije i njezina ograničenja." },
      { id: "p1c04d", question: "Kako se definira kazneno pravo kao grana prava?", answer: "Sustav propisa kojima se štite temeljne vrijednosti: ugrožavajuća ponašanja su kaznena djela, a za počinitelje se propisuju sankcije.", explanation: "Definicija sadrži formalne i materijalne elemente kaznenog prava." },
      { id: "p1c05e", question: "Koje vrijednosti štiti kazneno pravo?", answer: "Individualne (npr. privatnost, čast i ugled) i društvene (npr. pravni poredak, javni moral).", explanation: "Individualne pripadaju pojedincu, društvene su zajedničke svima." },
      { id: "p1c06f", question: "Što znači da je kazneno pravo ultima ratio societatis?", answer: "Kazneno pravo je posljednje sredstvo društvene zaštite; koristi se tek kad drugi načini ne bi bili dovoljni.", explanation: "Izraz načela supsidijarnosti kaznenopravne prisile." },
      { id: "p1c07g", question: "Što propisuje čl. 1. KZ-a (temelj i ograničenje kaznenopravne prisile)?", answer: "Kaznena djela i sankcije propisuju se samo za ponašanja koja se ne bi mogla zaštititi bez kaznenopravne prisile.", explanation: "Štiti se prava zajamčena Ustavom i međunarodnim pravom; prisila je ograničena na nužno." },
      { id: "p1c08h", question: "Što je načelo razmjernosti (čl. 16. Ustava RH) u kaznenom pravu?", answer: "Ograničenje sloboda i prava kaznenopravnom prisilom mora biti razmjerno naravi potrebe za zaštitom.", explanation: "Ustavni temelj ultima ratio: što je zahvat teži, to mora biti jače opravdan." },
      { id: "p1c09i", question: "Što je zaštitna funkcija kaznenog prava?", answer: "Osnovni joj je smisao prevencija — štiti pojedinca i društvo, tj. njihove temeljne vrijednosti.", explanation: "Zaštita se postiže prijetnjom kaznom i njezinim izricanjem." },
      { id: "p1c10j", question: "Što je garantivna funkcija kaznenog prava?", answer: "Jamči da se čovjeka može teretiti samo za ponašanja određena zakonom kao kaznena djela i izreći mu samo zakonom propisanu sankciju.", explanation: "Izražava načelo zakonitosti (čl. 2. KZ-a)." },
      { id: "p1c11k", question: "Što je materijalno kazneno pravo?", answer: "Norme koje propisuju kaznena djela, kaznenopravne sankcije i uvjete njihove primjene prema počiniteljima.", explanation: "Prva od tri podjele po sadržaju: materijalno, formalno, izvršno." },
      { id: "p1c12l", question: "Što je formalno kazneno pravo?", answer: "Norme o kaznenom postupku i odnosima svih sudionika u njemu pri utvrđivanju je li djelo počinjeno i postoje li uvjeti za sankciju.", explanation: "Najvažniji izvor je zakon o kaznenom postupku." },
      { id: "p1c13m", question: "Što je izvršno kazneno pravo?", answer: "Uređuje način izvršenja kaznenopravnih sankcija, uključujući prava i obveze osuđenih osoba.", explanation: "Nastavak je materijalnog prava: sankcija mora biti i provedena." },
      { id: "p1c14n", question: "Kako se razlikuju opće i posebno kazneno pravo?", answer: "Opće vrijedi za sve građane države, posebno samo za pojedinu kategoriju osoba (npr. maloljetnike).", explanation: "Posebno pravo je lex specialis prema općem, npr. zakon o sudovima za mladež." },
      { id: "p1c15o", question: "Kako se razlikuju redovno i izvanredno kazneno pravo?", answer: "Redovno se primjenjuje u normalnim uvjetima života, izvanredno u izvanrednim prilikama (npr. rat ili neposredna ratna ugroženost).", explanation: "Obje podjele pripadaju kriteriju vremena i prilika primjene." },
      { id: "p1c16p", question: "Koje su razine kaznenog prava prema izvoru i dosegu?", answer: "Nacionalno, europsko (direktive koje se implementiraju) i međunarodno (odgovornost pojedinca neovisno o nacionalnom pravu).", explanation: "Nacionalno je izraz suvereniteta države nad vlastitim kaznenim zakonodavstvom." },
      { id: "p1c17q", question: "Što razlikuje formalni i materijalni pojam kaznenog prava?", answer: "Formalni: skup propisa o kaznenim djelima i sankcijama. Materijalni: bit, tj. sadržaj kaznenog prava.", explanation: "Definicija kaznenog prava sadrži oba elementa." }
    ],
    quiz: [
      { id: "p1q01a", question: "Kazneno pravo kao „ultima ratio societatis“ znači da se kaznenopravna prisila koristi:", options: ["kao posljednje sredstvo zaštite","kao prvo sredstvo zaštite","samo prema maloljetnim osobama","samo u izvanrednim ratnim prilikama"], correct: 0 },
      { id: "p1q02b", question: "Pravo kažnjavanja države (ius puniendi) vrši se u interesu:", options: ["žrtve kaznenog djela","svih članova društva","tijela kaznenog progona","međunarodne zajednice"], correct: 1 },
      { id: "p1q03c", question: "Garantivna funkcija kaznenog prava izražava načelo:", options: ["razmjernosti","krivnje","zakonitosti","oduzimanja imovinske koristi"], correct: 2 },
      { id: "p1q04d", question: "Norme koje uređuju kazneni postupak pripadaju:", options: ["materijalnom kaznenom pravu","izvršnom kaznenom pravu","međunarodnom kaznenom pravu","formalnom kaznenom pravu"], correct: 3 },
      { id: "p1q05e", question: "Primjer individualne vrijednosti koju štiti kazneno pravo je:", options: ["pravo na privatnost","javni moral društva","pravni poredak države","javni red i mir"], correct: 0 },
      { id: "p1q06f", question: "Zakon o sudovima za mladež u odnosu na druge zakone je:", options: ["lex posterior","lex specialis","lex generalis","lex fori"], correct: 1 },
      { id: "p1q07g", question: "Načelo razmjernosti kao ograničenje prava i sloboda proizlazi iz:", options: ["čl. 2. Kaznenog zakona","čl. 31. Ustava RH","čl. 16. Ustava RH","čl. 20. Kaznenog zakona"], correct: 2 },
      { id: "p1q08h", question: "Prema čl. 1. KZ-a kaznena djela i sankcije propisuju se samo za ponašanja čija se zaštita:", options: ["može ostvariti i građanskopravnim sredstvima","ne bi mogla ostvariti bez kaznenopravne prisile","traži izričito Hrvatski sabor u postupku","smatra zadaćom isključivo međunarodnih kaznenih sudova"], correct: 1 },
      { id: "p1q09i", question: "Što od navedenog uređuje izvršno kazneno pravo?", options: ["opis bića kaznenih djela","pravila dokazivanja pred sudom","uvjete zastare kaznenog progona i izvršenja","način izvršenja sankcija i prava osuđenika"], correct: 3 },
      { id: "p1q10j", question: "Naziv „kazneno“ potječe od praslavenskog korijena koji znači:", options: ["ono što je izrečeno, dosuđeno","ono što je zabranjeno zakonom","ono što je nanijeto drugome","ono što je počinjeno namjerno"], correct: 0 },
      { id: "p1q11k", question: "Primjenjuje se u izvanrednim prilikama, npr. u ratu, kazneno pravo koje je:", options: ["redovno","izvanredno","međunarodno","posebno"], correct: 1 },
      { id: "p1q12l", question: "Kaznenopravna odgovornost pojedinca neovisna o njegovu nacionalnom pravu obilježje je:", options: ["nacionalnog kaznenog prava","redovnog izvršnog kaznenog prava","međunarodnog kaznenog prava","izvanrednog kaznenog prava"], correct: 2 }
    ],
    fillBlanks: [
      { id: "p1f01a", sentence: "Država svoje pravo kažnjavanja, lat. ius _______, vrši u interesu svih članova društva.", answer: "puniendi", hint: "Latinski izraz za državno pravo kažnjavanja." },
      { id: "p1f02b", sentence: "Kazneno pravo se naziva _______ ratio societatis.", answer: "ultima", hint: "Latinski superlativ uz riječ „ratio“." },
      { id: "p1f03c", sentence: "Norme koje uređuju kazneni postupak čine _______ kazneno pravo.", answer: "formalno", hint: "Nije ni materijalno ni izvršno." },
      { id: "p1f04d", sentence: "Načelo _______ proizlazi iz čl. 16. Ustava RH i ograničava kaznenopravnu prisilu.", answer: "razmjernosti", hint: "Imenica; odnos cilja i sredstva." },
      { id: "p1f05e", sentence: "Kazneno pravo koje vrijedi za sve građane države zove se _______ kazneno pravo.", answer: "opće", hint: "Suprotno od posebnog." },
      { id: "p1f06f", sentence: "Jamstvo da se može kazniti samo za zakonom određena ponašanja izražava _______ funkcija kaznenog prava.", answer: "garantivna", hint: "Povezana s načelom zakonitosti." }
    ],
    learn: {
      id: "p1lrn0",
      title: "Pojam, podjela i funkcije kaznenog prava",
      content: `<h3>Pojam kaznenog prava</h3>
<p><strong>Pravni sustav</strong> je skup mnogobrojnih i vrlo različitih pravnih pravila spojenih u homogenu cjelinu. Jedna od njegovih najstarijih grana je <strong>kazneno pravo</strong>. Naziv potječe od praslavenske, odnosno staroslavenske riječi <em>kazo</em> — ono što je izrečeno, dosuđeno. U prošlosti se rabio i naziv <em>krivično pravo</em>, jer je <strong>krivnja</strong> središnji pojam kaznenog prava.</p>
<p><strong>Sadržaj kaznenog prava</strong> su pravne norme kojima se propisuju <strong>kaznena djela</strong> i <strong>kaznenopravne sankcije</strong>.</p>

<h3>Kazneno pravo kao grana prava</h3>
<p>Kao grana prava, kazneno pravo je sustav zakonskih propisa kojima se <strong>štite temeljne vrijednosti</strong> pojedinca i društvene zajednice: ponašanja koja ih ugrožavaju ili povređuju određuju se kao kaznena djela, a za njihove se počinitelje propisuju kaznenopravne sankcije. Ta definicija sadrži i <em>formalne</em> i <em>materijalne</em> elemente:</p>
<ul>
<li><strong>formalni element</strong> — kazneno pravo je skup zakonskih propisa o kaznenim djelima i sankcijama za njihove počinitelje; sve mora biti propisano zakonom,</li>
<li><strong>materijalni element</strong> — ukazuje na bit, tj. sadržaj: zaštita temeljnih vrijednosti od ponašanja koja ih ugrožavaju.</li>
</ul>
<p><strong>Temeljne vrijednosti</strong> dijele se na <strong>individualne</strong> (npr. pravo na privatnost, pravo na čast i ugled) i <strong>društvene</strong> (bitne za zajedničke vrijednosti društva, npr. pravni poredak, javni moral).</p>
<p>Država svoje pravo kažnjavanja (<em>ius puniendi</em>) vrši u interesu svih članova društva, zbog čega kazneno pravo pripada <strong>javnom pravu</strong> (<em>ius publicum</em>). Zato je ono istodobno i <strong>sredstvo državne represije</strong> i njezina <strong>ograničenja</strong>.</p>

<h3>Ultima ratio i razmjernost</h3>
<p>Kazneno pravo je <strong>ultima ratio societatis</strong> — posljednje sredstvo društvene zaštite. Državi stoje na raspolaganju i blaža sredstva (građanskopravna, prekršajna, stegovna), a kaznenopravna prisila dolazi tek kad se zaštita vrijednosti drukčije ne može ostvariti. To izražava <strong>čl. 1. KZ-a</strong>: kaznena djela i kaznenopravne sankcije propisuju se samo za ponašanja kojima se tako povređuju ili ugrožavaju osobne slobode i prava čovjeka te druga prava i društvene vrijednosti zajamčene Ustavom RH i međunarodnim pravom da se njihova zaštita ne bi mogla ostvariti bez kaznenopravne prisile.</p>
<p>Ustavni oslonac je <strong>načelo razmjernosti</strong> (<em>čl. 16. Ustava RH</em>): ograničenje sloboda i prava mora biti razmjerno naravi potrebe za zaštitom.</p>

<h3>Funkcije kaznenog prava</h3>
<table>
<tr><th>Funkcija</th><th>Sadržaj</th></tr>
<tr><td><strong>zaštitna</strong></td><td>osnovni smisao je prevencija; štiti pojedinca i društvo, tj. njihove temeljne vrijednosti</td></tr>
<tr><td><strong>garantivna</strong></td><td>jamči da se čovjeka može teretiti samo za ponašanja koja zakon određuje kao kaznena djela i da mu se može izreći samo zakonom propisana sankcija — <em>načelo zakonitosti</em> (čl. 2. KZ-a)</td></tr>
</table>

<h3>Podjele kaznenog prava</h3>
<p><strong>1) Prema sadržaju:</strong></p>
<ul>
<li><strong>materijalno</strong> — norme koje propisuju kaznena djela, kaznenopravne sankcije i uvjete njihove primjene prema počiniteljima,</li>
<li><strong>formalno</strong> — norme koje uređuju kazneni postupak i odnose svih njegovih sudionika pri utvrđivanju je li određena osoba počinila kazneno djelo i postoje li uvjeti za primjenu sankcije,</li>
<li><strong>izvršno</strong> — način izvršenja kaznenopravnih sankcija, uključujući prava i obveze osuđenih osoba.</li>
</ul>
<p><strong>2) Opće i posebno:</strong> <em>opće</em> kazneno pravo vrijedi za sve građane u državi; <em>posebno</em> vrijedi za pojedinu kategoriju osoba (npr. zakon o sudovima za mladež, koji je <em>lex specialis</em> u odnosu na druge zakone).</p>
<p><strong>3) Redovno i izvanredno:</strong> <em>redovno</em> se primjenjuje u normalnim uvjetima života, <em>izvanredno</em> u izvanrednim prilikama, npr. u ratu ili pri neposrednoj ratnoj ugroženosti.</p>
<p><strong>4) Nacionalno, europsko i međunarodno:</strong></p>
<ul>
<li><strong>nacionalno</strong> — izraz suvereniteta države da na svom teritoriju samostalno donosi i primjenjuje kazneno zakonodavstvo,</li>
<li><strong>europsko</strong> — europske direktive koje se moraju implementirati u nacionalno pravo,</li>
<li><strong>međunarodno</strong> — odgovornost pojedinca bez obzira na njegovo nacionalno pravo; nadnacionalan karakter.</li>
</ul>
<p><em>Pazi:</em> podjela po sadržaju (materijalno / formalno / izvršno) nije isto što i formalni i materijalni <em>pojam</em> kaznenog prava u definiciji — ondje je „formalno“ skup propisa, a „materijalno“ njegova bit.</p>`
    }
  },

  graneZnanosti: {
    id: "p2cat0",
    name: "Kazneno pravo, druge grane prava i znanosti",
    icon: "fa-book-open",
    color: "#b45309",
    flashcards: [
      { id: "p2c01a", question: "Što znači da je kazneno pravo autonomno, a istodobno akcesorno?", answer: "Autonomno je u svojim pojmovima i sankcijama, no akcesorno jer štiti dobra koja su već uređena drugim granama prava.", explanation: "Povezanost s drugim granama izražava njegov akcesorni (dopunski) karakter." },
      { id: "p2c02b", question: "Što je načelo dvostruke pravne zaštite dobara?", answer: "Isto dobro istodobno uživa i građanskopravnu i kaznenopravnu zaštitu.", explanation: "Primjer: vlasništvo štiti građansko pravo, a krađa i oštećenje tuđe stvari kazneno." },
      { id: "p2c03c", question: "Kako ustavno pravo posredno utječe na kazneno pravo?", answer: "Kaznena djela štite temeljna prava i slobode iz Ustava (npr. život, slobodu, osobnu nepovredivost).", explanation: "Ponašanja koja ih povređuju kazneno pravo određuje kao kaznena djela." },
      { id: "p2c04d", question: "Kako ustavno pravo neposredno utječe na kazneno pravo?", answer: "Ustav sadrži odredbe kaznenopravne naravi: ukidanje smrtne kazne i načelo zakonitosti kaznenog djela i kazne.", explanation: "Te odredbe imaju rang ustavnih načela." },
      { id: "p2c05e", question: "Kako kazneno pravo štiti dobra građanskog prava?", answer: "Inkriminacijama (krađa, oštećenje tuđe stvari) štiti vlasništvo, imovinu i druga imovinska prava.", explanation: "Dobra su definirana građanskim pravom, a kazneno ih dopunski štiti." },
      { id: "p2c06f", question: "Kako kazneno pravo štiti brak i obitelj?", answer: "Propisuje kao kaznena djela ponašanja kojima se ugrožava njihova opstojnost (npr. dvobračnost, nedozvoljeni brak, povreda djetetovih prava).", explanation: "Pojam braka preuzima iz obiteljskog prava." },
      { id: "p2c07g", question: "Što je odnos kaznenog prava i morala?", answer: "Moral i kazneno pravo se djelomice dodiruju, ali nije svako nemoralno ponašanje kazneno djelo.", explanation: "Prema čl. 1. KZ-a kažnjava se samo ono čija se zaštita ne može ostvariti bez kaznenopravne prisile." },
      { id: "p2c08h", question: "Što proučava znanost kaznenog prava?", answer: "Kazneno pravo (materijalno, formalno i izvršno): kakvo jest (de lege lata) i kakvo bi trebalo biti (de lege ferenda).", explanation: "Mora kritički ocjenjivati zakonodavstvo i predlagati bolja rješenja." },
      { id: "p2c09i", question: "Što je kriminologija?", answer: "Znanost koja istražuje uzroke i pojavne oblike kažnjivih ponašanja; kriminalitet kao masovnu pojavu i kao pojedinačni slučaj.", explanation: "Dijeli se na kriminalnu etiologiju i kriminalnu fenomenologiju." },
      { id: "p2c10j", question: "Po čemu se razlikuju kriminalna etiologija i fenomenologija?", answer: "Etiologija proučava uzroke kriminaliteta, a fenomenologija njegove pojavne oblike, strukturu i kretanje.", explanation: "Fenomenologija: npr. organizirani ili gospodarski kriminalitet." },
      { id: "p2c11k", question: "Što je kriminalna politika?", answer: "Interdisciplinarna disciplina koja planiranim mjerama djeluje na vlasti i izvandržavne institucije radi suzbijanja kriminaliteta.", explanation: "Dijeli se na preventivnu i represivnu." },
      { id: "p2c12l", question: "Kako se razlikuje prevencija od represije u kriminalnoj politici?", answer: "Prevencija djeluje prije počinjenja djela (ante delictum), represija nakon njega (post delictum) izricanjem i izvršavanjem sankcija.", explanation: "Mjerilo razlikovanja je trenutak društvene akcije." },
      { id: "p2c13m", question: "Što je penologija?", answer: "Znanost o izvršenju kaznenopravnih sankcija, osobito institucionalnom tretmanu osuđene osobe.", explanation: "Predstavlja produžetak kaznenog prava jer se bavi izvršenjem izrečenih sankcija." },
      { id: "p2c14n", question: "Što je kriminalistika i koje su joj grane?", answer: "Znanost o prikupljanju dokaza radi razjašnjenja djela i otkrivanja počinitelja: tehnika, taktika i metodika.", explanation: "Tehnika: tragovi i dokazi. Taktika: očevid, ispitivanje. Metodika: metode po vrstama djela." },
      { id: "p2c15o", question: "Što je viktimologija?", answer: "Interdisciplinarna znanost o žrtvama kažnjivih radnji i nesretnih slučajeva; analizira ulogu žrtve i rizike viktimizacije.", explanation: "Proučava interakciju žrtve i napadača." },
      { id: "p2c16p", question: "Što je sudska (forenzička) medicina?", answer: "Dio medicine koji sustavno obrađuje medicinske pojave radi primjene pravnih propisa (tanatologija, traumatologija, toksikologija).", explanation: "Tanatologija: smrt. Traumatologija: tjelesne ozljede. Toksikologija: otrovi." },
      { id: "p2c17q", question: "Što je sudska psihijatrija?", answer: "Grana psihijatrije koja se bavi osobama s psihičkim poremećajima koje zahtijevaju posebnu pravnu regulativu.", explanation: "Za kazneno pravo je važna zbog poremećaja koji utječu na ubrojivost te ovisnosti o alkoholu i drogama." },
      { id: "p2c18r", question: "Što je sudska psihologija?", answer: "Disciplina koja psihološkim znanjem sudjeluje u oblikovanju kaznenog prava, osobito kod maloljetnika i žrtava; važna i za ispitivanje svjedoka.", explanation: "Primjenjuje se u kaznenom postupku." }
    ],
    quiz: [
      { id: "p2q01a", question: "Načelo prema kojem isto dobro uživa građanskopravnu i kaznenopravnu zaštitu je načelo:", options: ["dvostruke pravne zaštite dobara","supsidijarne pravne zaštite dobara","akcesornosti kaznenog progona stranke","zabrane dvostruke kažnjivosti osobe"], correct: 0 },
      { id: "p2q02b", question: "Ukidanje smrtne kazne primjer je:", options: ["posrednog utjecaja obiteljskog prava","neposrednog utjecaja Ustava","utjecaja kriminalne politike","utjecaja sudske psihijatrije"], correct: 1 },
      { id: "p2q03c", question: "Dvobračnost i nedozvoljeni brak kao kaznena djela pokazuju vezu kaznenog prava s:", options: ["ustavnim pravom","građanskim pravom","obiteljskim pravom","međunarodnim javnim pravom"], correct: 2 },
      { id: "p2q04d", question: "Koja znanost proučava uzroke i pojavne oblike kažnjivih ponašanja?", options: ["penologija","viktimologija","kriminalistika","kriminologija"], correct: 3 },
      { id: "p2q05e", question: "Politika koja djeluje prije počinjenja kaznenog djela (ante delictum) je:", options: ["preventivna","represivna","penološka","forenzičko-medicinska"], correct: 0 },
      { id: "p2q06f", question: "Znanost koja se bavi izvršenjem kaznenopravnih sankcija i tretmanom osuđenika je:", options: ["kriminalistika","penologija","viktimologija","kriminologija"], correct: 1 },
      { id: "p2q07g", question: "Kriminalistička taktika bavi se:", options: ["pronalaženjem tragova uz pomoć prirodnih i tehničkih znanosti","metodama istraživanja pojedinih vrsta djela","načinima izvršenja radnji poput očevida i ispitivanja","ulogom žrtve u nastanku zločina i viktimizaciji"], correct: 2 },
      { id: "p2q08h", question: "Kakvo kazneno pravo jest, a ne kakvo bi trebalo biti, izražava izraz:", options: ["de lege ferenda","ex post facto","ante delictum","de lege lata"], correct: 3 },
      { id: "p2q09i", question: "Tanatologija kao dio sudske medicine proučava:", options: ["uzroke i vrijeme smrti","djelovanje otrova na ljude","tjelesne ozljede","utjecaj ovisnosti na ubrojivost"], correct: 0 },
      { id: "p2q10j", question: "Za ubrojivost je osobito važan onaj dio sudske psihijatrije koji se bavi:", options: ["ispitivanjem svjedoka i okrivljenika","psihičkim poremećajima i ovisnostima","tragovima na mjestu događaja","preventivnim mjerama prema žrtvama"], correct: 1 },
      { id: "p2q11k", question: "Kriminalna fenomenologija proučava:", options: ["faktore koji potiču nastanak kriminaliteta","izvršenje zatvorskih kazni i tretman","pojavne oblike, strukturu i kretanje kriminaliteta","tehnike pronalaženja dokaza i tragova u kaznenom postupku"], correct: 2 },
      { id: "p2q12l", question: "Sudska psihologija osobito je značajna kad se radi o:", options: ["tjelesnim ozljedama i otrovima na ljudima","maloljetnim počiniteljima i žrtvama","pravnim osobama kao počiniteljima kaznenih djela","međunarodnim ugovorima o izručenju"], correct: 1 }
    ],
    fillBlanks: [
      { id: "p2f01a", sentence: "Kazneno pravo štiti dobra koja su već uređena drugim granama, pa se govori o njegovu _______ karakteru.", answer: "akcesornom", hint: "Pridjev; suprotno od potpune samostalnosti." },
      { id: "p2f02b", sentence: "Znanost koja proučava kakvo bi kazneno pravo trebalo biti ima izraz de lege _______.", answer: "ferenda", hint: "Posljednja riječ latinskog izraza." },
      { id: "p2f03c", sentence: "Kriminalna _______ proučava uzroke, a fenomenologija pojavne oblike kriminaliteta.", answer: "etiologija", hint: "Grčki izraz za proučavanje uzroka." },
      { id: "p2f04d", sentence: "Znanost o žrtvama kažnjivih radnji naziva se _______.", answer: "viktimologija", hint: "Naziv potječe od latinskog victima." },
      { id: "p2f05e", sentence: "Djelovanje nakon počinjenja kaznenog djela, lat. post _______, zove se represija.", answer: "delictum", hint: "Latinska riječ za kazneno djelo." },
      { id: "p2f06f", sentence: "Proučavanje tjelesnih ozljeda u sudskoj medicini zove se _______.", answer: "traumatologija", hint: "Povezana s grčkim izrazom za ranu." }
    ],
    learn: {
      id: "p2lrn0",
      title: "Kazneno pravo, druge grane prava i znanosti",
      content: `<h3>Autonomnost i akcesornost kaznenog prava</h3>
<p>Kazneno pravo je jedno od najstarijih i uživa <strong>znatan stupanj autonomnosti</strong>: ima vlastite pojmove, načela i sankcije. No kroz povezanost s drugim pravnim granama dolazi do izražaja i njegov <strong>akcesorni karakter</strong> — ono je <em>dopunski način pravne zaštite</em> dobara koja su već konstituirana i zaštićena u drugim granama (npr. vlasništvo i imovina predmet su uređenja građanskog prava; za pojam braka u kaznenom pravu relevantna je njegova definicija iz obiteljskog prava).</p>
<p>Ovdje vrijedi <strong>načelo dvostruke pravne zaštite dobara</strong>: jedno dobro istodobno uživa građanskopravnu i kaznenopravnu zaštitu.</p>

<h3>Odnos prema pojedinim granama prava</h3>
<table>
<tr><th>Grana</th><th>Veza s kaznenim pravom</th></tr>
<tr><td><strong>ustavno pravo</strong></td><td><em>posredni utjecaj</em>: ponašanja koja povređuju ustavna prava i slobode (život, sloboda, osobna nepovredivost) kazneno pravo određuje kao kaznena djela; <em>neposredni utjecaj</em>: Ustav sadrži kaznenopravne odredbe — ukidanje smrtne kazne, načelo zakonitosti kaznenog djela i kazne (rang ustavnih načela)</td></tr>
<tr><td><strong>građansko pravo</strong></td><td>inkriminacijama (krađa, oštećenje tuđe stvari…) štiti vlasništvo, imovinu i druga imovinska prava iz građanskog prava</td></tr>
<tr><td><strong>obiteljsko pravo</strong></td><td>štiti brak i obitelj kaznenim djelima protiv braka i obitelji (dvobračnost, sklapanje nedozvoljenog braka, obveze prema djeci, napuštanje, povreda djetetovih prava)</td></tr>
</table>
<p><strong>Kazneno pravo i moral.</strong> Pravo i moral se dodiruju, ali se ne pokrivaju: kazneno pravo kažnjava samo ona ponašanja čija se zaštita ne može ostvariti bez kaznenopravne prisile (čl. 1. KZ-a), pa nije svaki nemoralan postupak kazneno djelo.</p>

<h3>Znanost kaznenog prava</h3>
<p><strong>Znanost kaznenog prava</strong> je znanstvena disciplina koja proučava kazneno pravo — materijalno, formalno i izvršno. Ne ograničava se na propise kakvi jesu (<em>de lege lata</em>), već proučava i kakvi bi trebali biti (<em>de lege ferenda</em>). Mora se kritički osvrtati na postojeće zakonodavstvo, upućivati na nedostatke i predlagati bolja rješenja.</p>

<h3>Kaznene (kriminalne) znanosti</h3>
<ul>
<li><strong>Kriminologija</strong> — istražuje uzroke i pojavne oblike kažnjivih ponašanja, i kao masovnu pojavu i kao pojedinačni slučaj. Dijeli se na <strong>kriminalnu etiologiju</strong> (uzroci i faktori koji potiču kriminalitet) i <strong>kriminalnu fenomenologiju</strong> (pojavni oblici, struktura, kretanje; npr. organizirani i gospodarski kriminalitet).</li>
<li><strong>Kriminalna politika</strong> (politika suzbijanja kažnjivih radnji) — interdisciplinarna disciplina koja planiranim sustavom mjera djeluje na zakonodavnu, izvršnu i sudsku vlast te izvandržavne institucije radi suzbijanja kriminaliteta. <em>Preventivna</em> djeluje prije počinjenja djela (<em>ante delictum</em>), <em>represivna</em> nakon njega (<em>post delictum</em>) izricanjem i izvršavanjem sankcija.</li>
<li><strong>Penologija</strong> — izvršenje kaznenopravnih sankcija, osobito institucionalni tretman osuđene osobe; produžetak kaznenog prava.</li>
<li><strong>Kriminalistika</strong> — prikupljanje i utvrđivanje dokaza radi otkrivanja i razjašnjavanja djela i počinitelja. Obuhvaća <em>kriminalističku tehniku</em> (načini, metode i sredstva pronalaženja tragova i dokaza), <em>taktiku</em> (izvršenje pojedinih radnji, npr. očevid, ispitivanje svjedoka i okrivljenika) i <em>metodiku</em> (metode istraživanja pojedinih vrsta djela).</li>
<li><strong>Viktimologija</strong> — interdisciplinarna znanost o žrtvama kažnjivih radnji i nesretnih slučajeva: ulogu žrtve u nastanku zločina, interakciju s napadačem, uzroke viktimizacije i rizike da osoba postane žrtvom.</li>
</ul>

<h3>Nekaznene (pomoćne) znanosti</h3>
<ul>
<li><strong>Sudska (forenzička) medicina</strong> — medicinske pojave obrađene radi primjene pravnih propisa. Za kazneno pravo osobito: <em>tanatologija</em> (uzroci i vrijeme smrti), <em>traumatologija</em> (tjelesne ozljede), <em>toksikologija</em> (djelovanje otrova).</li>
<li><strong>Sudska psihijatrija</strong> (psihopatologija) — osobe s duševnim smetnjama; za kazneno pravo posebno važni poremećaji koji utječu na <strong>ubrojivost</strong> te ovisnosti o alkoholu i drogama.</li>
<li><strong>Sudska psihologija</strong> — psihološko znanje u oblikovanju kaznenog prava, osobito kod maloljetnih počinitelja i žrtava; značajna i za kazneni postupak, osobito ispitivanje svjedoka.</li>
</ul>
<p><em>Pazi:</em> kriminologija i penologija proučavaju kriminalitet i sankcije, ali nisu pravne znanosti u užem smislu; sudska medicina, psihijatrija i psihologija su nekaznene znanosti koje samo pomažu kaznenom pravu.</p>`
    }
  },

  kaznjiveRadnje: {
    id: "p3cat0",
    name: "Kažnjive radnje — pojam, vrste, odnos",
    icon: "fa-scale-unbalanced",
    color: "#7c3aed",
    flashcards: [
      { id: "p3c01a", question: "Što su kažnjive radnje?", answer: "Protupravna ponašanja za koja pozitivni propisi određene zajednice kao sankciju predviđaju kaznu.", explanation: "Zajednički je nazivnik: protupravnost + zakonom predviđena sankcija." },
      { id: "p3c02b", question: "Koje su vrste kažnjivih radnji?", answer: "Kaznena djela, prekršaji i stegovna (disciplinska) djela.", explanation: "Razlikuju se po težini, zaštićenoj vrijednosti, aktu koji ih propisuje i tijelu koje sankcionira." },
      { id: "p3c03c", question: "Što su kaznena djela u odnosu na ostale kažnjive radnje?", answer: "Najteža vrsta kažnjivih radnji, za koje su predviđene i najteže kazne.", explanation: "Kaznenopravna prisila je ultima ratio (čl. 1. KZ-a)." },
      { id: "p3c04d", question: "Koja je najteža kazna u domaćem pravu (čl. 46. KZ-a)?", answer: "Kazna dugotrajnog zatvora: od dvadeset i jedne do četrdeset godina (iznimno pedeset u stjecaju, čl. 46. st. 2.).", explanation: "Prijeti se za najpogibeljnije oblike djela, npr. teško ubojstvo (čl. 111.) i genocid." },
      { id: "p3c05e", question: "Tko propisuje kaznena djela, a tko izriče kaznenopravne sankcije?", answer: "Kaznena djela propisuju se zakonom (načelo zakonitosti, čl. 2. KZ-a); kaznenopravne sankcije izriče isključivo sud.", explanation: "Prekršajne sankcije izriču i sudovi i upravna tijela — za razliku od kaznenih." },
      { id: "p3c06f", question: "Što su prekršaji?", answer: "Ponašanja koja povređuju ili ugrožavaju javni poredak, društvenu disciplinu i vrijednosti, a čija zaštita traži prekršajnopravno sankcioniranje.", explanation: "Preduvjet: vrijednost se istodobno ne štiti kaznenopravnom prisilom." },
      { id: "p3c07g", question: "Tko izriče prekršajne sankcije?", answer: "Sudovi i upravna tijela (npr. carinska ili porezna uprava).", explanation: "Kod kaznenih djela sankciju izriče samo sud." },
      { id: "p3c08h", question: "Koje se sankcije u pravilu izriču za prekršaje?", answer: "Novčane kazne; za najteže povrede iznimno i zatvorska kazna, znatno kraća nego za kaznena djela.", explanation: "Prekršajna kazna zatvora ne smije se miješati s kaznom zatvora iz čl. 44. KZ-a." },
      { id: "p3c09i", question: "Što su stegovna (disciplinska) djela?", answer: "Povrede pravila o ponašanju u vezi s obavljanjem određenog posla ili dužnosti.", explanation: "Primjer: povreda službene dužnosti zaposlenika, odvjetnika, liječnika." },
      { id: "p3c10j", question: "Gdje su propisana stegovna djela?", answer: "U raznim aktima: zakonu, pravilnicima, odlukama ili statutima.", explanation: "Najčešće se čine u obavljanju javnih službi." },
      { id: "p3c11k", question: "Kako se razrješava odnos kaznenog djela i prekršaja?", answer: "Kažnjivost za težu vrstu radnje isključuje kažnjivost za lakšu: kazneno djelo konzumira prekršaj.", explanation: "Tko je proglašen krivim za kazneno djelo, ne odgovara kasnije i za prekršaj za isto ponašanje." },
      { id: "p3c12l", question: "Kako se razlikuje odnos kaznene i stegovne odgovornosti?", answer: "Stegovna odgovornost ne isključuje kaznenu: počinitelj može biti dvaput sankcioniran za isto ponašanje.", explanation: "Postoji višestruka odgovornost za jedno protupravno ponašanje." },
      { id: "p3c13m", question: "Koje su kazne propisane u čl. 40. KZ-a?", answer: "Novčana kazna, zatvor i dugotrajni zatvor.", explanation: "Zatvor i dugotrajni zatvor izriču se samo kao glavne kazne; novčana kao glavna i sporedna." },
      { id: "p3c14n", question: "Koliko traje kazna zatvora prema čl. 44. KZ-a?", answer: "Ne može biti kraća od tri mjeseca niti dulja od dvadeset godina.", explanation: "Iznimka kraćeg trajanja: zamjena neplaćene novčane kazne." },
      { id: "p3c15o", question: "Koji je kriterij razgraničenja kaznenih djela od prekršaja?", answer: "Težina povrede i vrijednost koja se štiti: samo ono čija se zaštita ne može ostvariti bez kaznenopravne prisile je kazneno djelo.", explanation: "Razlika je u stupnju, ne u naravi zabranjenog ponašanja; temelj je čl. 1. KZ-a." },
      { id: "p3c16p", question: "Isključuju li se kaznena i stegovna odgovornost?", answer: "Ne — mogu postojati istodobno, pa počinitelj odgovara i kazneno i stegovno.", explanation: "Za razliku od prekršaja, koji kazneno djelo konzumira." }
    ],
    quiz: [
      { id: "p3q01a", question: "Najteža vrsta kažnjivih radnji su:", options: ["kaznena djela","prekršaji","stegovna djela","upravni prijestupi"], correct: 0 },
      { id: "p3q02b", question: "Kazna dugotrajnog zatvora traje:", options: ["od tri mjeseca do dvadeset godina","od dvadeset i jedne do četrdeset godina","od pet do trideset i pet godina zatvora","od dvadeset do četrdeset godina"], correct: 1 },
      { id: "p3q03c", question: "Kaznenopravne sankcije izriče:", options: ["upravno tijelo","državno odvjetništvo","isključivo sud","tijelo koje vodi istragu"], correct: 2 },
      { id: "p3q04d", question: "Prekršajne sankcije mogu izreći:", options: ["samo Hrvatski sabor u zakonu","samo državni odvjetnik u postupku","samo županijski sud nadležan","sudovi i upravna tijela"], correct: 3 },
      { id: "p3q05e", question: "Odgovornost za kazneno djelo prema prekršaju:", options: ["konzumira odgovornost za prekršaj","dodaje se odgovornosti za prekršaj","ne utječe na prekršajnu odgovornost","isključuje samo stegovnu odgovornost"], correct: 0 },
      { id: "p3q06f", question: "Povrede pravila o ponašanju u vezi s obavljanjem određenog posla ili dužnosti su:", options: ["kaznena djela","stegovna djela","prekršaji","građanskopravni delikti"], correct: 1 },
      { id: "p3q07g", question: "Počinitelj može biti dvaput sankcioniran za isto ponašanje kad se radi o odnosu kaznene i:", options: ["prekršajne odgovornosti","ustavne odgovornosti","stegovne odgovornosti","međunarodne odgovornosti"], correct: 2 },
      { id: "p3q08h", question: "Prema čl. 40. KZ-a vrste kazni su:", options: ["novčana kazna, zatvor i rad za opće dobro","zatvor, uvjetna osuda i novčana kazna","novčana kazna, opomena i zatvor","novčana kazna, zatvor i dugotrajni zatvor"], correct: 3 },
      { id: "p3q09i", question: "Stegovna djela mogu biti propisana:", options: ["pravilnicima, odlukama ili statutima","isključivo Kaznenim zakonom Republike Hrvatske","samo ustavnim zakonom RH","samo međunarodnim ugovorima RH"], correct: 0 },
      { id: "p3q10j", question: "Kazna zatvora ne može biti kraća od:", options: ["jednog mjeseca","tri mjeseca","šest mjeseci","jedne godine"], correct: 1 },
      { id: "p3q11k", question: "Prekršaji su ponašanja kojima se povređuje:", options: ["samo imovina pojedinca","samo služba u državnim tijelima","javni poredak i društvena disciplina","isključivo ugovor među stranama ugovora"], correct: 2 },
      { id: "p3q12l", question: "Kažnjive radnje su protupravna ponašanja za koja je predviđena:", options: ["naknada štete","ništetnost posla","mjera opreza","kazna"], correct: 3 }
    ],
    fillBlanks: [
      { id: "p3f01a", sentence: "Tri vrste kažnjivih radnji su kaznena djela, prekršaji i _______ djela.", answer: "stegovna", hint: "Sinonim: disciplinska." },
      { id: "p3f02b", sentence: "Kazna dugotrajnog zatvora u pravilu ne može biti dulja od _______ godina.", answer: "četrdeset", hint: "Gornja granica iz čl. 46. KZ-a." },
      { id: "p3f03c", sentence: "Kaznenopravne sankcije izriče isključivo _______.", answer: "sud", hint: "Za razliku od prekršajnih, ne i upravna tijela." },
      { id: "p3f04d", sentence: "Odgovornost za kazneno djelo _______ u sebi odgovornost za prekršaj.", answer: "konzumira", hint: "Glagol; obuhvaća i upija lakšu odgovornost." },
      { id: "p3f05e", sentence: "Za jedno ponašanje počinitelj može odgovarati i kazneno i stegovno, što je _______ odgovornost.", answer: "višestruka", hint: "Pridjev koji govori o broju odgovornosti." },
      { id: "p3f06f", sentence: "Kazna zatvora prema čl. 44. KZ-a ne može biti dulja od _______ godina.", answer: "dvadeset", hint: "Gornja granica iz čl. 44. KZ-a." }
    ],
    learn: {
      id: "p3lrn0",
      title: "Kažnjive radnje — pojam, vrste, odnos",
      content: `<h3>Pojam kažnjivih radnji</h3>
<p><strong>Kažnjive radnje</strong> su ona <strong>protupravna ponašanja</strong> za koja pozitivni propisi određene zajednice kao sankciju predviđaju <strong>kaznu</strong>. To je zajednički nadpojam za tri vrste ponašanja koja se razlikuju po težini, po vrijednosti koju štite, po aktu koji ih propisuje i po tijelu koje izriče sankciju.</p>
<h3>Vrste kažnjivih radnji</h3>
<ol>
<li><strong>kaznena djela</strong>,</li>
<li><strong>prekršaji</strong>,</li>
<li><strong>stegovna (disciplinska) djela</strong>.</li>
</ol>

<h3>Kaznena djela</h3>
<p>Kaznena djela su <strong>najteža vrsta kažnjivih radnji</strong>, za koje su predviđene i <strong>najteže kazne</strong>. Prema <em>čl. 40. KZ-a</em> kazne su <strong>novčana kazna, zatvor i dugotrajni zatvor</strong>. Kazna zatvora ne može biti kraća od tri mjeseca niti dulja od dvadeset godina (<em>čl. 44.</em>), a <strong>kazna dugotrajnog zatvora</strong> od dvadeset i jedne do četrdeset godina (<em>čl. 46. st. 1.</em>); iznimno, za kaznena djela u stjecaju jedinstvena kazna dugotrajnog zatvora može se izreći u trajanju od pedeset godina (<em>čl. 46. st. 2.</em>), a ne izriče se počinitelju koji u vrijeme djela nije navršio osamnaest godina (<em>st. 4.</em>). Dugotrajni zatvor je najteža kazna koju poznaje domaće pravo; prijeti se za najpogibeljnije oblike djela, npr. za teško ubojstvo (<em>čl. 111.</em>) i genocid.</p>
<p>Kaznena djela se propisuju <strong>zakonom</strong> (načelo zakonitosti, <em>čl. 2. KZ-a</em>), a kaznenopravne sankcije izriče <strong>isključivo sud</strong>.</p>
<p>⚠️ <em>Pazi na brojke:</em> studentske skripte donose donju granicu dugotrajnog zatvora kao dvadeset godina; Kazneni zakon (čl. 46.) propisuje <strong>dvadeset i jednu</strong> godinu, jer zatvor seže do dvadeset godina.</p>

<h3>Prekršaji</h3>
<p><strong>Prekršaji</strong> su ponašanja kojima se tako povređuje ili ugrožava <strong>javni poredak, društvena disciplina i društvene vrijednosti</strong> da njihova zaštita nije moguća bez prekršajnopravnog sankcioniranja. Pritom je preduvjet da se radi o vrijednostima čija se zaštita istodobno ne ostvaruje kaznenopravnom prisilom.</p>
<ul>
<li>sankcije izriču <strong>sudovi i upravna tijela</strong> (npr. carinska ili porezna uprava),</li>
<li>u pravilu se izriču <strong>novčane kazne</strong>; za najteže povrede moguća je i zatvorska kazna, ali znatno kraća nego za kaznena djela.</li>
</ul>

<h3>Stegovna (disciplinska) djela</h3>
<p><strong>Stegovna djela</strong> su povrede pravila o ponašanju u vezi s obavljanjem određenog posla ili dužnosti. Propisana su u različitim aktima — <strong>zakonu, pravilnicima, odlukama ili statutima</strong> — a praksa pokazuje da se najčešće čine pri obavljanju javnih službi.</p>

<h3>Zašto se kažnjive radnje razgraničuju</h3>
<p>Isto ponašanje ne može biti istodobno kazneno djelo i prekršaj po istoj osnovi: <strong>čl. 1. KZ-a</strong> kaznenopravnu prisilu veže uz ponašanja čija se zaštita ne može ostvariti drukčije. Što je povreda blaža i što se vrijednost može zaštititi lakšim sredstvima, to se sankcionira prekršajem ili stegovno. Granica nije u naravi ponašanja, nego u <strong>stupnju povrede</strong> i u zakonodavčevoj ocjeni potrebe za kaznenopravnom prisilom.</p>
<p><em>Primjer:</em> A u službi povrijedi dužnost. Ako ponašanje ispunjava obilježja kaznenog djela, A odgovara kazneno; njegov poslodavac pritom može voditi i stegovni postupak. Ako je riječ samo o lakšoj povredi javnog poretka, odgovara prekršajno.</p>

<h3>Razgraničenje i odnos</h3>
<table>
<tr><th>Obilježje</th><th>Kazneno djelo</th><th>Prekršaj</th><th>Stegovno djelo</th></tr>
<tr><td>težina</td><td>najteža vrsta</td><td>lakša povreda javnog poretka</td><td>povreda dužnosti u poslu</td></tr>
<tr><td>propisuje</td><td>zakon</td><td>zakon i drugi propisi</td><td>zakon, pravilnik, odluka, statut</td></tr>
<tr><td>sankciju izriče</td><td>isključivo sud</td><td>sud ili upravno tijelo</td><td>tijelo određeno aktom</td></tr>
<tr><td>glavna sankcija</td><td>kazna (novčana, zatvor, dugotrajni zatvor)</td><td>u pravilu novčana kazna</td><td>stegovna mjera</td></tr>
</table>
<p><strong>Kazneno djelo i prekršaj:</strong> odnos se razrješava pravilom da <em>kažnjivost za težu vrstu kažnjive radnje isključuje kažnjivost za lakšu</em>. Tko je u kaznenom postupku proglašen krivim za kazneno djelo, neće kasnije odgovarati i za prekršaj, jer odgovornost za kazneno djelo <strong>konzumira</strong> u sebi odgovornost za prekršaj.</p>
<p><strong>Kaznena i stegovna odgovornost:</strong> odnos je potpuno drukčiji — te se dvije odgovornosti ne isključuju pa počinitelj može biti <strong>dvaput kažnjen za isto ponašanje</strong> (višestruka odgovornost za jedno protupravno ponašanje).</p>`
    }
  },

  povijestKP: {
    id: "q4pov1",
    name: "Povijest kaznenog prava",
    icon: "fa-landmark",
    color: "#be123c",
    flashcards: [
      { id: "q4razd", question: "Kojim se redoslijedom prikazuje povijest kaznenog prava?", answer: "Prvobitna zajednica, stari vijek, srednji vijek, prosvjetiteljstvo, kazneno pravo 19. i 20. stoljeća te zasebno povijest hrvatskog kaznenog prava.", explanation: "Kroz sva razdoblja kazneno pravo gubi na surovosti i postaje humanije, a javnopravni karakter potiskuje privatnu osvetu." },
      { id: "q4prvo", question: "Kakvo je kazneno pravo prvobitne zajednice?", answer: "Preddržavno i običajno: nepisane zapovijedi i zabrane; instinktivne reakcije društva na ekscese koje ponavljanjem prelaze u običaje.", explanation: "Nema zakonodavca ni pisanog prava; kažnjavanje ovisi o volji oštećenika i njegova roda." },
      { id: "q4sank", question: "Koje su sankcije prvobitne zajednice?", answer: "Privatna osveta, krvna osveta (odgovara cijeli rod počinitelja), otkupnina (kompozicija) i progonstvo, koje je često značilo sigurnu smrt.", explanation: "Krvna osveta je kolektivna odgovornost obitelji, plemena ili roda počinitelja za zločin." },
      { id: "q4tali", question: "Što su talion i kompozicija?", answer: "Talion je jednakost zla za zlo („oko za oko“), doslovna ili simbolična; kompozicija (otkupnina) je naknada štete koja se plaća umjesto osvete.", explanation: "Simbolični talion: klevetniku se odsijeca jezik, kradljivcu ruka. Kompozicija cilja na imovinu počinitelja." },
      { id: "q4zako", question: "Koji su najpoznatiji zakonici staroga vijeka?", answer: "Ur-Namuov (21. st. pr. n. e.), Hamurabijev (18. st. pr. n. e.), Drakonovi zakoni (7. st. pr. n. e.) i Zakonik XII. ploča (5. st. pr. n. e.).", explanation: "Hamurabijev zakonik kodificira babilonsko običajno pravo; Zakonik XII. ploča je glavni izvor iz razdoblja rimske republike." },
      { id: "q4obil", question: "Koja su obilježja kaznenog prava staroga vijeka?", answer: "Nesistematičnost, kazuistika, primarna zaštita privatnog vlasništva, staleška i spolna nejednakost te okrutnost (smrtna kazna, talion, progonstvo).", explanation: "Kazuistika znači usmjerenost na rješavanje pojedinačnih slučajeva umjesto općih pravila." },
      { id: "q4rimo", question: "Što propisuje Zakonik XII. ploča i kamo vodi rimsko kazneno pravo?", answer: "Smrtnu kaznu i talion, a kod lakših tjelesnih ozljeda samo kompoziciju; u kasnom Carstvu država nastoji uspostaviti monopol kažnjavanja.", explanation: "Kazneno djelo sve se više shvaća kao povreda javnog poretka, a kazna kao reakcija javne vlasti." },
      { id: "q4sred", question: "Koja su obilježja kaznenog prava srednjeg vijeka?", answer: "Partikularnost, arbitrarnost, okrutnost, nejednakost (povlastice staleža) i snažan utjecaj crkve (bogohuljenje, inkvizicija, progon vještica).", explanation: "Izvor ranog srednjeg vijeka kod germanskih plemena je Salijski zakonik (Lex Salica, 5. st.), temeljen na običaju i privatnoj osveti." },
      { id: "q4caro", question: "Što je Constitutio Criminalis Carolina (1532.)?", answer: "Zakonik cara Karla V.: korak prema uklanjanju privatne osvete i javnopravnom karakteru kaznenog prava; spoj germanske i rimske tradicije, sadrži salvatornu klauzulu.", explanation: "Imala je veliku ulogu u osuvremenjivanju kaznenog prava europskih zemalja." },
      { id: "q4becc", question: "Što zastupa Beccaria u djelu „O zločinima i kaznama“ (1764.)?", answer: "Reformu srednjovjekovnog prava: zakonitost i legitimitet kažnjavanja iz društvenog ugovora, protivljenje torturi i smrtnoj kazni; svrha kazne je prevencija.", explanation: "Djelo je napisao s 26 godina i izdao ga anonimno; kažnjavati treba samo koliko je apsolutno nužno." },
      { id: "q4mont", question: "Što zastupa Montesquieu („O duhu zakona“)?", answer: "Humanizaciju kaznenog zakonodavstva (blaže kazne, veća izvjesnost kažnjavanja), trodiobu vlasti i suca kao „usta koja izgovaraju riječi zakona“.", explanation: "Trodioba vlasti, prema kojoj sudac samo primjenjuje zakon, pretpostavka je načela zakonitosti; zakone treba odvojiti od religijskih načela." },
      { id: "q4aust", question: "Što su Theresiana (1769.) i Josephina (1787.)?", answer: "Austrijski zakonici: Theresiana ima opći dio i olakotne i otegotne okolnosti, ali je feudalna i okrutna; Josephina ukida analogiju i smrtnu kaznu.", explanation: "Josephina je hrabar pokušaj reforme, ali široko propisuje kaznu zatvora koja se izvršavala izuzetno okrutno." },
      { id: "q4fran", question: "Što su za kazneno pravo donijeli Deklaracija iz 1789. i Code pénal iz 1791.?", answer: "Deklaracija dopušta zabranu samo društveno štetnog ponašanja; Code pénal uvodi zakonitost u ekstremnom obliku, sa sustavom apsolutno određenih kazni.", explanation: "Sudovi nisu mogli zlorabiti odmjeravanje, ali ni individualizirati kaznu; relativno određene kazne vratio je Napoleonov Code pénal iz 1810." },
      { id: "q4kant", question: "Kako klasična škola vidi svrhu kazne (Kant, Hegel)?", answer: "Kao retribuciju: Kant traži bezuvjetnu odmazdu kao imperativ pravednosti, Hegel kaznu vidi kao negaciju negacije prava, to jest zločina.", explanation: "Središte je kazneno djelo, a ne počinitelj; vodeći je slijed kazneno djelo, krivnja, kazna." },
      { id: "q4feue", question: "Koji je Feuerbachov doprinos?", answer: "Teorija psihološke prisile (generalna prevencija) i izreka „nullum crimen, nulla poena sine lege“; nacrt bavarskog Kaznenog zakonika iz 1813.", explanation: "Da zakon prijetnjom kazne djeluje, građani unaprijed moraju znati što je zabranjeno, pa djela i kazne moraju biti propisani." },
      { id: "q4pozi", question: "Što zastupa pozitivistička škola (Lombroso, Ferri, Garofalo)?", answer: "Apsolutni determinizam: počinitelj se biološki razlikuje od nedelikventa; umjesto kazne zbog krivnje traže se mjere društvene obrane prema opasnom stanju.", explanation: "Lombroso (1876.) govori o rođenom zločincu i atavizmu; Ferri razlikuje pet vrsta zločinaca; Garofalo polazi od opasnog stanja." },
      { id: "q4lisz", question: "Što je Franz von Liszt unio u kazneno pravo (moderna škola)?", answer: "Specijalnu prevenciju (zaštita, popravljanje, zastrašivanje počinitelja) i dvostruki kolosijek: kazna prema krivnji uz sigurnosne mjere prema opasnosti.", explanation: "Sigurnosne mjere prvi je put predvidio norveški Kazneni zakonik iz 1902.; Liszt je suosnivač Međunarodne udruge za kazneno pravo." },
      { id: "q4drus", question: "Što je pokret (nove) društvene obrane?", answer: "Gramatica traži zamjenu kaznenog prava mjerama društvene obrane; Ancel je umjereniji: odbacuje kaznu, a svrha sankcija je resocijalizacija i tretman.", explanation: "Prigovori: nema načela zakonitosti, zanemarena je žrtva, rješenja su preblaga." },
      { id: "q4inte", question: "Kako teče internacionalizacija kaznenog prava?", answer: "Vojni sudovi u Nürnbergu i Tokiju, ad hoc tribunali 1990-ih (bivša Jugoslavija, Ruanda) i stalni Međunarodni kazneni sud u Haagu (1998.).", explanation: "Ad hoc tribunali imaju vremenski i prostorno ograničenu nadležnost; statut stalnog suda smatra se prvom kodifikacijom međunarodnog kaznenog prava." },
      { id: "q4hrsr", question: "Koji su glavni izvori srednjovjekovnog hrvatskog kaznenog prava?", answer: "Vinodolski zakonik (1288.), prvi sačuvani pravni tekst na hrvatskom; gradski statuti (prvi Korčulanski 1214.); Tripartit (1514.) kao kodifikacija običajnog prava.", explanation: "Prevladavaju tjelesne i imovinske kazne te smrtna kazna; Carolina nije bila službeni izvor, osim u dijelu Istre." },
      { id: "q4hrno", question: "Koje su etape hrvatskog kaznenog zakonodavstva od 1852.?", answer: "Austrijski zakon 1852.; Krivični zakonik 1929.; OKZ 1947.; 1951.; KZ 1976.; Ustav 1990. ukida smrtnu kaznu; KZ 1997.; novi KZ 2011., na snazi od 1. 1. 2013.", explanation: "Zakon iz 1852. prvi je jedinstveni kazneni kodeks Hrvatske; OKZ iz 1947. dopušta kažnjavanje po analogiji." }
    ],
    quiz: [
      { id: "q4qu01", question: "Hamurabijev zakonik, kodifikacija babilonskog običajnog prava, potječe iz:", options: ["21. stoljeća prije Krista","18. stoljeća prije Krista","7. stoljeća prije Krista","5. stoljeća prije Krista"], correct: 1 },
      { id: "q4qu02", question: "Obilježje krvne osvete kao sankcije prvobitne zajednice je:", options: ["kolektivna odgovornost roda","novčana naknada štete oštećeniku","odluka vijeća plemenskih staraca","odmjeravanje kazne prema krivnji počinitelja"], correct: 0 },
      { id: "q4qu03", question: "Sustav taliona u simboličkom smislu znači da se, na primjer:", options: ["kradljivac vraća dvostruki iznos štete","obitelj počinitelja protjeruje iz plemena","klevetniku odsijeca jezik, kradljivcu ruka","počinitelj prisilnim radom otplaćuje štetu"], correct: 2 },
      { id: "q4qu04", question: "Izvor prava germanskih plemena u ranom srednjem vijeku bio je:", options: ["Carolina iz 1532. godine","Zakonik XII. ploča iz 5. stoljeća pr. n. e.","Theresiana iz vremena Marije Terezije","Salijski zakonik (Lex Salica)"], correct: 3 },
      { id: "q4qu05", question: "Constitutio Criminalis Carolina iz 1532. je:", options: ["zakonik Karla V., spoj germanske i rimske tradicije","zbirka ugarskih zakona iz 16. stoljeća","prvi francuski kazneni zakonik nakon revolucije","kodifikacija rimskog kaznenog prava u kasnom Carstvu"], correct: 0 },
      { id: "q4qu06", question: "Za Theresianu iz 1769. točno je da:", options: ["je ukinula smrtnu kaznu i kažnjavanje po analogiji","je zabranila sudsko odmjeravanje kazne","sadrži opći dio, ali duhom pripada feudalnom dobu","propisuje samo kaznu zatvora i novčanu kaznu"], correct: 2 },
      { id: "q4qu07", question: "Francuski Code pénal iz 1791. uveo je načelo zakonitosti kroz:", options: ["široko sudsko odmjeravanje kazne","sustav apsolutno određenih kazni","mjere društvene obrane prema opasnosti","isključivo novčane kazne"], correct: 1 },
      { id: "q4qu08", question: "Teoriju psihološke prisile, prema kojoj prijetnja kaznom odvraća građane, zastupa:", options: ["Lombroso, polazeći od rođenog zločinca","Kant, polazeći od bezuvjetne odmazde","Gramatica, polazeći od društvene obrane i mjera","Feuerbach, polazeći od generalne prevencije"], correct: 3 },
      { id: "q4qu09", question: "Tvrdnja da je sklonost zločinu nasljedna i da se rođeni zločinac prepoznaje po tjelesnim obilježjima pripada:", options: ["Beccariji","Lombrosu","Lisztu","Hegelu"], correct: 1 },
      { id: "q4qu10", question: "Dvostruki kolosijek kaznenopravnih sankcija znači da uz kaznu temeljenu na krivnji postoje i:", options: ["sigurnosne mjere prema opasnosti počinitelja","mjere kojima se zamjenjuje svaka kazna u sustavu","kolektivne sankcije prema rodu počinitelja","apsolutno određene kazne bez odmjeravanja"], correct: 0 },
      { id: "q4qu11", question: "Sigurnosne mjere kao nova vrsta sankcija prvi su put predviđene:", options: ["Codice Rocco iz 1930.","švicarskim Kaznenim zakonikom iz 1937.","norveškim Kaznenim zakonikom iz 1902.","bavarskim Kaznenim zakonikom iz 1813."], correct: 2 },
      { id: "q4qu12", question: "Prvi međunarodni kazneni sudovi, osnovani nakon Drugog svjetskog rata, imali su sjedište u:", options: ["Haagu i Ženevi","Parizu i Bruxellesu","Nürnbergu i Beču","Nürnbergu i Tokiju"], correct: 3 },
      { id: "q4qu13", question: "Vinodolski zakonik iz 1288. poznat je kao:", options: ["prvi sačuvani pravni tekst na hrvatskom jeziku","prvi jedinstveni kazneni kodeks cijele Hrvatske","kodifikacija običajnog prava iz 1514. godine","zbirka gradskih statuta Istre i Dalmacije"], correct: 0 },
      { id: "q4qu14", question: "Koji je zakonik iz 1947. omogućavao kažnjavanje po analogiji?", options: ["Krivični zakonik iz 1929. godine","Krivični zakonik iz 1951. godine","Opći dio Krivičnog zakonika","Kazneni zakon iz 1997. godine"], correct: 2 }
    ],
    fillBlanks: [
      { id: "q4fi01", sentence: "Sustav „oko za oko, zub za zub“ naziva se _______.", answer: "talion", hint: "Doslovna ili simbolična jednakost zla." },
      { id: "q4fi02", sentence: "Prvi sačuvani pravni tekst na hrvatskom jeziku je _______ zakonik iz 1288. godine.", answer: "Vinodolski", hint: "Naziv prema primorskom kraju u Kvarneru." },
      { id: "q4fi03", sentence: "Montesquieu suce vidi kao „usta koja izgovaraju riječi _______“.", answer: "zakona", hint: "Suci ne stvaraju pravo, samo ga primjenjuju." },
      { id: "q4fi04", sentence: "Code pénal iz 1791. uveo je sustav _______ određenih kazni.", answer: "apsolutno", hint: "Sudac ne može odmjeravati kaznu." },
      { id: "q4fi05", sentence: "Feuerbachova teorija o odvraćanju građana prijetnjom kaznom je teorija psihološke _______.", answer: "prisile", hint: "Utječe na odluku građana prije djela." },
      { id: "q4fi06", sentence: "Sigurnosne mjere prvi su put predviđene _______ Kaznenim zakonikom iz 1902.", answer: "norveškim", hint: "Skandinavska država." },
      { id: "q4fi07", sentence: "Stalni Međunarodni kazneni sud osnovan je 1998. godine u _______.", answer: "Haagu", hint: "Grad u Nizozemskoj." },
      { id: "q4fi08", sentence: "Ustavom RH iz 1990. ukinuta je _______ kazna.", answer: "smrtna", hint: "Najteža kazna u povijesti." }
    ],
    learn: {
      id: "q4lea1",
      title: "Povijest kaznenog prava",
      content: `<h3>Pregled razdoblja</h3>
<p>Povijest kaznenog prava prikazuje se kroz razdoblja: <strong>prvobitna zajednica</strong> (preddržavno razdoblje), <strong>stari vijek</strong> (antičko doba), <strong>srednji vijek</strong>, <strong>razdoblje prosvjetiteljstva</strong>, <strong>kazneno pravo 19. stoljeća</strong>, <strong>kazneno pravo 20. stoljeća</strong> te zasebno <strong>povijest hrvatskog kaznenog prava</strong>. Opći trend: kazneno pravo kroz vrijeme <em>gubi na surovosti i postaje humanije</em>, a javnopravni karakter kažnjavanja potiskuje privatnu osvetu.</p>

<h3>Prvobitna zajednica (preddržavno razdoblje)</h3>
<p>Kazneno pravo se očituje kroz <strong>ekscese i reakcije društva</strong> na njih. Postoje nepisane zapovijedi i zabrane kojima se održava društveni red. Reakcije su impulsivne, gotovo instinktivne, a ponavljanjem prakse prelaze u <strong>običaje</strong>. Sankcije su:</p>
<ul>
<li><strong>privatna osveta</strong> — kažnjavanje ovisi o volji žrtve i njezinih bližih rođaka;</li>
<li><strong>krvna osveta</strong> — kolektivna odgovornost: za zločin odgovara obitelj, pleme ili rod počinitelja;</li>
<li><strong>otkupnina (kompozicija)</strong> — usmjerena na imovinu počinitelja, sastoji se u naknadi štete prouzročene djelom;</li>
<li><strong>progonstvo</strong> — rjeđi oblik; izgon iz zajednice često je značio sigurnu smrt.</li>
</ul>

<h3>Stari vijek</h3>
<p>Plemenski ustrojenu prvobitnu zajednicu zamijenile su starovijekovne države. Sankcije su: <strong>sustav taliona</strong> (u materijalnom smislu doslovno „oko za oko, zub za zub“, u simboličkom smislu npr. klevetniku se odsijeca jezik, kradljivcu ruka), <strong>otkupnina</strong>, <strong>smrtna kazna</strong> (surovi načini izvršenja, kako bi počinitelj prije smrti osjetio što veću patnju), tjelesne ozljede, prisilni rad i novčana kazna. Postoji staleška nejednakost i nejednakost u odnosu na spol.</p>
<p><strong>Opća obilježja:</strong> nesistematičnost; kazuistički karakter odredbi (usmjerenost na rješavanje pojedinačnih slučajeva); primarna zaštita privatnog vlasništva; nejednakost; okrutnost (smrtna kazna, talion, progonstvo, tjelesne ozljede).</p>
<table>
<tr><th>Izvor</th><th>Vrijeme</th><th>Napomena</th></tr>
<tr><td>Ur-Namuov zakonik</td><td>21. st. pr. n. e.</td><td>najstariji</td></tr>
<tr><td>Hamurabijev zakonik</td><td>18. st. pr. n. e.</td><td>najpoznatiji; kodifikacija babilonskog običajnog prava</td></tr>
<tr><td>Drakonovi zakoni</td><td>7. st. pr. n. e.</td><td>antička Atena</td></tr>
<tr><td>Zakonik XII. ploča</td><td>5. st. pr. n. e.</td><td>rimska republika; smrtna kazna, talion, kod lakših tjelesnih ozljeda samo kompozicija</td></tr>
</table>
<p><strong>Misao o kazni u antičkoj Ateni:</strong> sofisti traže da kazna bude racionalna — kažnjava se radi zastrašivanja i popravljanja, a ne iz puke osvete; Platon smatra da sudac kaznu mora prilagoditi ne samo težini djela nego i osobi počinitelja; Aristotel svrhu kazne vidi u osveti koja je u čovjekovoj prirodi, ali osuda treba samo smiriti bijes i ponovno uspostaviti pravednost.</p>
<p><strong>Rim:</strong> u završnoj fazi Carstva kažnjavanje sve više ovisi o samovolji vladara, a velik je utjecaj crkve. Kazneno djelo se sve češće shvaća kao <em>povreda javnog poretka</em>, a kazna kao <em>reakcija javne vlasti</em> — država nastoji ostvariti <strong>monopol u kažnjavanju</strong> i suzbiti privatnu osvetu.</p>

<h3>Srednji vijek</h3>
<p>Kazneno pravo germanskih plemena u ranom srednjem vijeku temeljilo se na običajima i privatnoj osveti; izvor je <strong>Salijski zakonik (Lex Salica, 5. st.)</strong>. Obilježja razdoblja: <strong>heterogeno i partikularno</strong> (mnogo malih različitih izvora), <strong>arbitrarno</strong> (nema sigurnosti što je kazneno djelo i kakva sankcija čeka počinitelja), <strong>okrutno</strong>, <strong>nejednakost</strong> (povlastice višeg staleža), <strong>utjecaj crkve</strong> (bogohuljenje, inkvizicija, progon vještica) i <strong>anakrono</strong>.</p>
<p><strong>Constitutio Criminalis Carolina (1532.)</strong>, zakonik cara Karla V., ima veliku ulogu u osuvremenjivanju kaznenog prava europskih zemalja: predstavlja daljnji korak u eliminaciji privatne osvete i učvršćenju javnopravnog karaktera kaznenog prava, sadrži <em>salvatornu klauzulu</em> i spoj je germanske i rimske pravne tradicije.</p>

<h3>Razdoblje prosvjetiteljstva</h3>
<p>Prije Francuske revolucije 1789. filozofi prosvjetiteljstva zalažu se za reviziju cjelokupnog kaznenog prava:</p>
<ul>
<li><strong>Hobbes</strong> — „rat sviju protiv svih“ zaustavlja jedino jaka državna vlast; kazna i prisila imaju važnu ulogu, a njezina je svrha ponajprije zastrašivanje;</li>
<li><strong>Grotius</strong> — začetnik škole prirodnog prava („O pravu rata i mira“); pojam pravde temelji na razumu, a ne na religijskim dogmama;</li>
<li><strong>Locke</strong> — sloboda i jednakost; uloga društva je štititi prava građana;</li>
<li><strong>Spinoza</strong> — sloboda misli i vjeroispovijesti ne smije se ograničiti;</li>
<li><strong>Montesquieu</strong> („O duhu zakona“) — humanizacija kaznenog zakonodavstva (blaže kazne, veća izvjesnost kažnjavanja), trodioba vlasti, zakoni odvojeni od religijskih načela; suci trebaju biti samo „usta koja izgovaraju riječi zakona“;</li>
<li><strong>Rousseau</strong> („Društveni ugovor“) — odricanje prava i njegov prijenos na državu;</li>
<li><strong>Voltaire</strong> — protivnik torture i dogme;</li>
<li><strong>Beccaria</strong> („O zločinima i kaznama“, 1764.; napisao ga je s 26 godina i izdao anonimno) — reforma srednjovjekovnog kaznenog prava; zagovornik legaliteta i legitimiteta kažnjavanja; društveni ugovor je izvor prava države na kažnjavanje; protivnik torture i smrtne kazne; predlaže lišenje slobode prisilnim radom; počinitelja treba kazniti samo ako je djelo opasno za državu ili drugog građanina i samo u mjeri u kojoj je kažnjavanje apsolutno nužno; svrha kazne je prevencija, ne retribucija.</li>
</ul>
<p><strong>Austrijsko zakonodavstvo 18. st.:</strong> <strong>Constitutio Criminalis Theresiana (1769.)</strong> značajan je napredak (ima opći dio, vodi računa o olakotnim i otegotnim okolnostima; svrha kažnjavanja je popravljanje počinitelja, odmazda države i zastrašivanje javnosti), ali duhom pripada feudalnom dobu, a kazne su okrutnije nego u Carolini. Nasljeđuje je <strong>Josephina (1787.)</strong>, po caru Josipu II.: ukida kažnjavanje po analogiji, ograničava sudsku samovolju u odmjeravanju kazne i ukida smrtnu kaznu, ali široko propisuje kaznu zatvora koja se izvršavala izuzetno okrutno. Pod Beccarijinim je utjecajem i toskanski zakonik (Leopoldina, 1786.) koji je ukinuo smrtnu kaznu.</p>
<p><strong>Francuska:</strong> prema Deklaraciji o pravima čovjeka i građanina (1789.) zakonom se mogu zabraniti samo društveno štetna ponašanja, a kazne se smiju propisivati samo ako su nužne i očito potrebne. <strong>Code pénal iz 1791.</strong> propisuje načelo zakonitosti u ekstremnom obliku: sustav apsolutno određenih kazni onemogućuje suce da zlorabe odmjeravanje, ali i da individualiziraju kaznu. Relativno određene sankcije vraćene su Napoleonovim Code pénal iz 1810., 19 godina kasnije.</p>

<h3>Kazneno pravo 19. stoljeća</h3>
<table>
<tr><th>Škola</th><th>Misao</th><th>Predstavnici</th></tr>
<tr><td>Klasična</td><td>apsolutni indeterminizam volje; slijed kazneno djelo – krivnja – kazna; središte je djelo</td><td>Kant, Hegel, Feuerbach, Bentham</td></tr>
<tr><td>Pozitivistička</td><td>apsolutni determinizam; slijed počinitelj – opasnost – mjere društvene obrane</td><td>Lombroso, Ferri, Garofalo</td></tr>
</table>
<p><strong>Klasična škola.</strong> <strong>Kant</strong> svrhom kažnjavanja smatra odmazdu (retribuciju): bezuvjetna odmazda je imperativ pravednosti bez obzira na učinke, a buduće učinke (prevenciju) smatra irelevantnima; odobrava talion i smrtnu kaznu. <strong>Hegel</strong> je također pobornik retribucije: zločin je negacija prava, a kazna negacija negacije, tj. ponovno uspostavljanje prava. Prema <strong>utilitarizmu</strong> (najveća sreća najvećeg broja ljudi) <strong>Bentham</strong> traži da se ponašanja čije kažnjavanje ne bi bilo korisno ostave nekažnjenima. <strong>Paul Anselm Feuerbach</strong> se protivi kazni kao odmazdi i zastupa generalnu prevenciju: jedan je od začetnika <em>teorije psihološke prisile</em> — zakon prijetnjom kaznom utječe na građane da se suzdrže od kaznenih djela. Zato građani unaprijed moraju znati što je zabranjeno, pa djela i kazne moraju biti unaprijed propisani — odatle izreka koju je skovao <em>nullum crimen, nulla poena sine lege</em>. Kazna mora biti razmjerna težini djela i stupnju krivnje, a jedina sankcija je kazna. Izradio je nacrt bavarskog Kaznenog zakonika iz 1813.</p>
<p><strong>Pozitivistička škola</strong> djeluje u Italiji; ne smatra znanstvenim tvrdnje koje nisu empirijski provjerene. <strong>Lombroso</strong> (zatvorski liječnik) u djelu „Čovjek zločinac“ (1876.) tvrdi da je sklonost zločinu nasljedna i da se <em>rođeni zločinac</em> prepoznaje po fizičkim obilježjima (atavizam). <strong>Ferri</strong> uzroke zločina vidi i u fizičkim (klima, godišnje doba) i duševnim (socijalne prilike, religija) uvjetima te razlikuje pet vrsta zločinaca: rođenog, duševno bolesnog, iz navike, iz strasti i slučajnog. <strong>Garofalo</strong> („Criminologia“, 1885.) odgovornost temelji na opasnom stanju, a ne krivnji. Umjesto kazne temeljene na krivnji uvode se <strong>mjere društvene obrane</strong>; misija pravosuđa je zaštita društva od opasnosti koju predstavlja delikvent.</p>

<h3>Kazneno pravo 20. stoljeća</h3>
<p><strong>Moderna (sociološka) škola</strong> djeluje u Njemačkoj. <strong>Franz von Liszt</strong>, vodeća figura njemačke kaznenopravne znanosti i suosnivač Međunarodne kriminalističke udruge (kasnije Međunarodne udruge za kazneno pravo, AIDP; uz njega van Hamel i Prins), svrhom kazne smatra <strong>specijalnu prevenciju</strong> — odvraćanje konkretnog počinitelja od daljnjih djela, s tri cilja: <em>zaštita, popravljanje i zastrašivanje</em>. U središtu je počinitelj, a ne djelo; kazna se prilagođava karakteru počinitelja, a uzroke njegova ponašanja treba znanstveno istražiti. Delikvente dijeli na prirodne (dovoljna uvjetna kazna), popravljive kronične (duga kazna radi resocijalizacije) i nepopravljive kronične (trajno zatvaranje). Time se uvodi <strong>dvostruki kolosijek</strong>: kazna temeljena na krivnji i <strong>sigurnosne mjere</strong> temeljene na opasnom stanju počinitelja. Sucu se daje veća diskrecija pri odmjeravanju, usvaja se ublažavanje kazne te uvjetna osuda i uvjetni otpust. Sigurnosne mjere prvi je put predvidio <strong>norveški Kazneni zakonik iz 1902.</strong>; do Drugog svjetskog rata najznačajniji su talijanski Codice Rocco (1930.) i švicarski Kazneni zakonik (1937.).</p>
<p><strong>Društvena obrana i nova društvena obrana</strong> (nakon Drugog svjetskog rata): kazneno pravo treba temeljito revidirati na osnovi empirijskih znanosti. <strong>Gramatica</strong>, začetnik pokreta (Načela društvene obrane, 1961.), traži da se sve kazneno pravo zamijeni pravom društvene obrane: kazneno djelo je indicij antisocijalnosti, a kazna mjera društvene obrane — pretjerano radikalno učenje. <strong>Marc Ancel</strong> zastupa umjerenu struju („Nova društvena obrana“): kazna se odbacuje jer počiva na metafizičkim shvaćanjima moralne odgovornosti i odmazdi; sve sankcije služe tretmanu i resocijalizaciji, pa jedina svrha postaje specijalna prevencija. Prigovori: nema načela zakonitosti, žrtva je zanemarena, rješenja su preblaga. Od nove društvene obrane „preživjeli“ su terapeutsko kazneno pravo, individualizacija sankcija i kaznena odgovornost utemeljena na osjećaju odgovornosti počinitelja.</p>
<p><strong>Suvremene tendencije:</strong> kazneno pravo 19. i 20. st. temelji se na kaznenom djelu, a ne na karakteru počinitelja; temelji se na krivnji (objektivna odgovornost se ne prihvaća); kazna se temelji na krivnji, a sigurnosne mjere na opasnosti počinitelja. Zagovornici <em>pozitivne generalne prevencije</em> tvrde da represija ne smije biti sama sebi svrha, nego treba izgrađivati društveni moral i osvijestiti važnost pravnog poretka.</p>

<h3>Internacionalizacija kaznenog prava</h3>
<p>U okviru međunarodnih organizacija sklapaju se ugovori koji državama obvezuju usklađivanje kaznenog zakonodavstva s međunarodnim standardima. <strong>Međunarodno kazneno pravo</strong> nastalo je radi kažnjavanja međunarodnih zločina. Prvi međunarodni kazneni sudovi osnovani su nakon Drugog svjetskog rata: Međunarodni vojni sud u <strong>Nürnbergu</strong> i Međunarodni vojni sud za Daleki istok u <strong>Tokiju</strong>. Devedesetih godina 20. st. osnovani su <strong>ad hoc tribunali</strong> (nadležnost vremenski i prostorno ograničena): za teška kršenja međunarodnog humanitarnog prava na području bivše Jugoslavije te za Ruandu. <strong>Međunarodni kazneni sud</strong> osnovan je 1998. u <strong>Haagu</strong> kao prvi stalni sud za progon počinitelja međunarodnih zločina; njegov statut (Rimski statut) smatra se prvom kodifikacijom međunarodnog kaznenog prava.</p>

<h3>Povijest hrvatskog kaznenog prava</h3>
<p>Srednjovjekovno hrvatsko kazneno pravo bilo je običajnog karaktera, a prvi pisani izvori kodificiraju lokalne običaje. Najpoznatiji je <strong>Vinodolski zakonik (1288.)</strong>, prvi sačuvani pravni tekst na hrvatskom jeziku i jedan od prvih na slavenskim jezicima. Na području Istre, Kvarnera i Dalmacije od 13. do 17. st. doneseni su <strong>gradski statuti</strong> (prvi Korčulanski 1214., zatim Dubrovnik, Rab, Poreč, Vrbnik, Senj, Kastav, Cres i dr.) u kojima prevladavaju tjelesne i imovinske kazne te smrtna kazna. <strong>Tripartit</strong> je kodifikacija običajnog prava iz 1514. <strong>Corpus iuris Hungarici</strong> (16. st.) zbirka je tadašnjih zakona, uključujući kaznenopravne sadržaje. Utjecaj je imala i <em>Carolina</em>, iako nikada nije bila službeni izvor prava u hrvatskim zemljama, osim u dijelu Istre.</p>
<table>
<tr><th>Godina</th><th>Događaj</th></tr>
<tr><td>1852.</td><td>u cijeloj Hrvatskoj stupa na snagu austrijski Kazneni zakon o zločinstvima, prijestupima i prekršajima — prvi jedinstveni kazneni kodeks Hrvatske (strog, česta smrtna kazna i surove kazne lišenja slobode)</td></tr>
<tr><td>1929.</td><td>zajednički jugoslavenski Krivični zakonik — moderan kodeks: poseban režim za maloljetnike, dualistički sustav sankcija (kazne i sigurnosne mjere), široke mogućnosti individualizacije kazne</td></tr>
<tr><td>1947.</td><td>Krivični zakonik – opći dio (OKZ): ne poštuje u cijelosti načelo zakonitosti jer dopušta kažnjavanje po analogiji; velik broj kazni, uključujući smrtnu i prisilni rad</td></tr>
<tr><td>1951.</td><td>novi Krivični zakonik zamjenjuje OKZ i šest posebnih kaznenih zakona</td></tr>
<tr><td>1976.</td><td>Hrvatska dobiva vlastiti Krivični zakon; iste godine donesen je i savezni — zajedno čine cjelinu</td></tr>
<tr><td>1990.</td><td>Ustav RH ukida smrtnu kaznu</td></tr>
<tr><td>1992.</td><td>savezni zakon preimenovan u Osnovni krivični zakon RH (OKZRH), a republički postaje Krivični zakon RH (KZRH)</td></tr>
<tr><td>1997.</td><td>Sabor donosi Kazneni zakon (na snazi od 1. 1. 1998.)</td></tr>
<tr><td>2011.</td><td>Sabor donosi novi Kazneni zakon (21. 10. 2011.), na snazi od 1. 1. 2013.</td></tr>
</table>
<p><em>Za načelo zakonitosti i njegov povijesni razvoj vidi kategoriju o izvorima kaznenog prava; za tumačenje i primjenu zakona vidi sljedeće kategorije.</em></p>`
    }
  },

  izvoriKP: {
    id: "q5izv1",
    name: "Izvori kaznenog prava i načelo zakonitosti",
    icon: "fa-scale-balanced",
    color: "#0f766e",
    flashcards: [
      { id: "q5zako", question: "Što propisuje načelo zakonitosti (čl. 2.)?", answer: "Nitko ne može biti kažnjen za djelo koje prije počinjenja nije bilo utvrđeno zakonom ili međunarodnim pravom kao kazneno djelo, niti mu se može izreći nepropisana sankcija.", explanation: "Latinski: nullum crimen sine lege, nulla poena sine lege. Temeljno je načelo kaznenog prava; u Ustavu RH je u čl. 31. st. 1." },
      { id: "q5lati", question: "Tko je skovao izreku „nullum crimen, nulla poena sine lege“?", answer: "Paul Anselm Feuerbach, predstavnik klasične škole: nema kaznenog djela bez zakona i nema kazne bez zakona.", explanation: "Izreka proizlazi iz teorije psihološke prisile: građani unaprijed moraju znati što je zabranjeno." },
      { id: "q5funk", question: "Što je garantivna funkcija načela zakonitosti?", answer: "Država jamči građanima da neće biti izloženi samovolji sudova, jer kaznena djela i sankcije propisuje ovlašteno tijelo zakonom.", explanation: "Potvrđuje i trodiobu vlasti: što je kazneno djelo ne odlučuje sudbena, nego zakonodavna vlast." },
      { id: "q5sadr", question: "Koja četiri zahtjeva sadrži načelo zakonitosti?", answer: "Pisani zakon (scripta), zabrana analogije (stricta), određenost zakonskih opisa (certa) i zabrana povratnog djelovanja (praevia).", explanation: "Latinski: lex scripta, lex stricta, lex certa, lex praevia." },
      { id: "q5anal", question: "Kakva je analogija u kaznenom pravu?", answer: "Analogija izvan zakona (extra legem) je zabranjena ako stvara nova kaznena djela ili sankcije; unutar zakona (infra legem) dopuštena je kad zakon sam na nju upućuje.", explanation: "Analogija unutar zakona su generalne klauzule, npr. „ili na drugi način“ u zakonskom opisu." },
      { id: "q5retr", question: "Što znači zabrana povratnog djelovanja i koja je iznimka?", answer: "Kazneno djelo i sankcija moraju biti propisani prije počinjenja; iznimno se retroaktivno primjenjuje novi zakon ako je blaži za počinitelja (čl. 3. st. 2.).", explanation: "Primjenjuje se zakon najblaži za počinitelja ako se zakon promijeni prije pravomoćne presude. Pojedinosti o vremenskom važenju su u zasebnoj kategoriji." },
      { id: "q5pova", question: "Kako se povijesno razvijalo načelo zakonitosti?", answer: "Prosvjetitelji (npr. Montesquieu, Beccaria); ustavi Virginije i Marylanda 1776.; Deklaracija 1789.; francuski Code pénal 1791.; Feuerbachova formulacija.", explanation: "Začetke ima u prosvjetiteljstvu; Beccaria traži zakone jasne, jednostavne i jednake za sve." },
      { id: "q5mate", question: "Koja je razlika između materijalnih i formalnih izvora prava?", answer: "Materijalni su društveni odnosi koji određuju pravni poredak; formalni su oblici u kojima su sadržane pravne norme što te odnose prisilno uređuju.", explanation: "Formalni izvori zabranjuju ili nalažu određena ponašanja." },
      { id: "q5nepo", question: "Što su neposredni, a što posredni izvori kaznenog prava?", answer: "Neposredni propisuju kaznena djela i kaznenopravne sankcije; posredni samo sadrže odredbe kaznenopravnog karaktera, ali ne propisuju djela ni sankcije.", explanation: "Neposredni izvori su zakon i iznimno uredba sa zakonskom snagom; posredni Ustav, međunarodni ugovori i podzakonski akti." },
      { id: "q5zakn", question: "Kada neki propis predstavlja zakon i koji je glavni izvor kaznenog prava?", answer: "Zakon je glavni, temeljni i neposredni izvor; donosi ga Hrvatski sabor po postupku iz Ustava, proglašava predsjednik RH, a objavljuje se u Narodnim novinama.", explanation: "Samo tako donesen propis smije propisati kazneno djelo i sankciju." },
      { id: "q5ured", question: "Kada se kaznenopravna norma smije donijeti uredbom sa zakonskom snagom?", answer: "Samo iznimno: predsjednik RH ih donosi u ratnom stanju ili neposrednoj ugroženosti, a Saboru ih mora podnijeti na potvrdu čim se bude mogao sastati.", explanation: "To je neposredan izvor, ali samo u izvanrednim okolnostima." },
      { id: "q5glav", question: "Što su glavno, a što sporedno kazneno zakonodavstvo?", answer: "Glavno čine zakoni koji primarno uređuju kaznenu odgovornost (Kazneni zakon, o sudovima za mladež, o odgovornosti pravnih osoba); sporedno propisuje djela uz drugu materiju.", explanation: "Primjer sporednog: Zakon o trgovačkim društvima. Zajedno čine jedinstven kaznenopravni sustav RH." },
      { id: "q5disp", question: "Kojih je pet vrsta zakonske dispozicije?", answer: "Obična (čl. 147. st. 1.), opisna (čl. 228. st. 1.), upućujuća (čl. 229. st. 1.), blanketna (čl. 227. st. 1.) i alternativna (čl. 142. st. 1.).", explanation: "Dispozicija je opis kaznenog djela u posebnom dijelu; uz nju norma ima sankciju." },
      { id: "q5sank", question: "Kako se propisuje sankcija uz pojedino kazneno djelo?", answer: "Relativno određeno, u rasponu: minimalna i maksimalna kazna, samo minimalna ili samo maksimalna.", explanation: "Apsolutno određene kazne nisu dopuštene; sud odmjerava kaznu unutar raspona." },
      { id: "q5posr", question: "Koji su posredni izvori kaznenog prava?", answer: "Ustav, međunarodni ugovori i podzakonski pravni akti: sadrže odredbe općeg karaktera koje vežu zakonodavca ili norme bez sankcija.", explanation: "Ustav sadrži kaznenopravne odredbe: načelo zakonitosti i ukidanje smrtne kazne; imaju rang ustavnih načela." },
      { id: "q5medj", question: "Kakav je položaj međunarodnih ugovora (čl. 141. Ustava)?", answer: "Čine dio unutarnjeg pravnog poretka, a po pravnoj su snazi iznad zakona; posredan su izvor kad ih Kazneni zakon upućuje (blanketne dispozicije).", explanation: "Ne propisuju kaznenopravne sankcije, pa se zabrane iz njih ne mogu neposredno primijeniti." },
      { id: "q5podz", question: "Zašto su podzakonski akti samo posredni izvor?", answer: "Ne mogu stvarati kaznena djela ni propisivati sankcije, ali ih blanketna dispozicija upućuje i oni utječu na primjenu i tumačenje zakona.", explanation: "Primjer: propisi o sigurnosti prometa uz čl. 227. KZ-a." },
      { id: "q5obic", question: "Imaju li običaji i znanost kaznenog prava ulogu izvora?", answer: "Nisu izvori prava; običajem se ponekad utvrđuje smisao pojma iz dispozicije, a znanost kritikom prava utječe na zakonodavca.", explanation: "Kazneno djelo i sankcija mogu se propisati samo zakonom, pa običaj ne može stvoriti djelo." },
      { id: "q5prak", question: "Je li sudska praksa izvor kaznenog prava?", answer: "Nije izvor prava; iznimka su pravna shvaćanja sjednica sudskih odjela Vrhovnog suda i županijskih sudova, obvezna za drugostupanjska vijeća ili suce pojedince.", explanation: "Sud nije vezan ni svojim ranijim tumačenjem; praksa djeluje snagom argumentacije." }
    ],
    quiz: [
      { id: "q5qu01", question: "Prema čl. 2. KZ-a, kazneno djelo mora biti utvrđeno:", options: ["zakonom ili međunarodnim pravom","samo zakonom i podzakonskim aktom","običajem koji je prihvatila sudska praksa","uredbom Vlade i pravnim shvaćanjem suda"], correct: 0 },
      { id: "q5qu02", question: "Latinsku izreku „nullum crimen, nulla poena sine lege“ skovao je:", options: ["Beccaria","Montesquieu","Feuerbach","Liszt"], correct: 2 },
      { id: "q5qu03", question: "Analogija koja stvara novo kazneno djelo na temelju sličnosti s postojećim je:", options: ["dopuštena u svim slučajevima","dopuštena samo u korist počinitelja","dopuštena kad to odluči sud","zabranjena (analogia extra legem)"], correct: 3 },
      { id: "q5qu04", question: "Analogija unutar zakona (infra legem) dopuštena je kada:", options: ["sud smatra da je to pravedno","zakon sam na nju upućuje generalnom klauzulom","to zahtijeva javni interes u konkretnom slučaju","nema odgovarajuće odredbe u posebnom dijelu"], correct: 1 },
      { id: "q5qu05", question: "Retroaktivna primjena kaznenog zakona iznimno je dopuštena ako je novi zakon:", options: ["stroži za počinitelja","blaži za počinitelja","donesen u ratnom stanju","objavljen prije suđenja"], correct: 1 },
      { id: "q5qu06", question: "Blanketna dispozicija je ona koja:", options: ["sadrži samo naziv kaznenog djela","opisuje sva obilježja djela","upućuje na drugu odredbu istoga Kaznenog zakona","upućuje na propise izvan Kaznenog zakona"], correct: 3 },
      { id: "q5qu07", question: "Obična dispozicija (npr. čl. 147. st. 1. KZ-a) sadrži:", options: ["samo naziv kaznenog djela bez obilježja","popis alternativnih radnji počinjenja djela","upućivanje na propise izvan Kaznenog zakona","opis svih obilježja djela u zakonu"], correct: 0 },
      { id: "q5qu08", question: "Međunarodni ugovori sklopljeni u skladu s Ustavom po pravnoj su snazi:", options: ["ispod zakona","jednaki zakonu","iznad zakona","jednaki Ustavu"], correct: 2 },
      { id: "q5qu09", question: "Uredbe sa zakonskom snagom koje donosi predsjednik RH:", options: ["donose se redovito uz zakone","traže potvrdu Sabora","ne zahtijevaju ničiju potvrdu","vrijede samo za prekršaje"], correct: 1 },
      { id: "q5qu10", question: "Sudska praksa u hrvatskom kaznenom pravu je:", options: ["neposredni izvor prava","posredni izvor prava","izvor samo za novčane kazne","u pravilu nije izvor prava"], correct: 3 },
      { id: "q5qu11", question: "Zakon o trgovačkim društvima, koji propisuje i neka kaznena djela, pripada:", options: ["glavnom kaznenom zakonodavstvu","sporednom kaznenom zakonodavstvu","posrednim izvorima kaznenog prava","međunarodnom kaznenom pravu"], correct: 1 },
      { id: "q5qu12", question: "Posredni izvori kaznenog prava razlikuju se od neposrednih po tome što:", options: ["ne propisuju kaznena djela ni sankcije","ne vežu ni kaznenog zakonodavca","vrijede isključivo za sudove i tužiteljstvo","se ne objavljuju u službenom glasilu države"], correct: 0 }
    ],
    fillBlanks: [
      { id: "q5fi01", sentence: "Načelo zakonitosti izraženo je izrekom „nullum crimen, nulla poena sine _______“.", answer: "lege", hint: "Latinska riječ u ablativu." },
      { id: "q5fi02", sentence: "Analogija koja stvara nova kaznena djela ili sankcije (analogia extra legem) je _______.", answer: "zabranjena", hint: "Slično ponašanje ne smije se podvoditi pod normu." },
      { id: "q5fi03", sentence: "Opis kaznenog djela koji upućuje na propise izvan Kaznenog zakona naziva se _______ dispozicija.", answer: "blanketna", hint: "Primjer: čl. 227. i propisi o sigurnosti prometa." },
      { id: "q5fi04", sentence: "Prema čl. 141. Ustava međunarodni ugovori po pravnoj su snazi iznad _______.", answer: "zakona", hint: "Čine dio unutarnjeg pravnog poretka." },
      { id: "q5fi05", sentence: "Zakon koji je donio Hrvatski sabor i proglasio predsjednik objavljuje se u _______ novinama.", answer: "Narodnim", hint: "Službeno glasilo Republike Hrvatske." },
      { id: "q5fi06", sentence: "Kazna uz pojedino kazneno djelo propisuje se u rasponu, tj. kao _______ određena sankcija.", answer: "relativno", hint: "Nije ni apsolutno određena." },
      { id: "q5fi07", sentence: "Zakon o trgovačkim društvima pripada _______ kaznenom zakonodavstvu jer primarno uređuje drugu materiju.", answer: "sporednom", hint: "Kazneno zakonodavstvo se dijeli na dva dijela." }
    ],
    learn: {
      id: "q5lea1",
      title: "Izvori kaznenog prava i načelo zakonitosti",
      content: `<h3>Pojam izvora prava</h3>
<p><strong>Materijalni izvori</strong> su društveni odnosi koji postoje u određenoj državi i u velikoj mjeri određuju njezin pravni poredak. <strong>Formalni izvori</strong> su izražajni oblici u kojima su sadržane pravne norme kojima se društveni odnosi prisilno uređuju, bilo da se određena ponašanja zabranjuju, bilo da se nalažu. Formalni izvori kaznenog prava dijele se na <strong>neposredne</strong> i <strong>posredne</strong>.</p>
<table>
<tr><th></th><th>Neposredni izvori</th><th>Posredni izvori</th></tr>
<tr><td>Što sadrže</td><td>propisuju kaznena djela i kaznenopravne sankcije</td><td>samo odredbe kaznenopravnog karaktera, bez djela i sankcija</td></tr>
<tr><td>Koji su</td><td>zakon; iznimno uredba sa zakonskom snagom</td><td>Ustav, međunarodni ugovori, podzakonski pravni akti</td></tr>
</table>

<h3>Neposredni izvori</h3>
<p><strong>Zakon</strong> je glavni, temeljni i neposredni izvor hrvatskog kaznenog prava. Da bi propis bio zakon, potrebno je da ga u postupku propisanom Ustavom donese <strong>Hrvatski sabor</strong>, proglasi <strong>predsjednik RH</strong> i objavi se u <strong>Narodnim novinama</strong>.</p>
<p><strong>Uredbe sa zakonskom snagom</strong> dolaze u obzir samo iznimno: predsjednik RH u slučaju ratnog stanja ili neposredne ugroženosti može donositi uredbe sa zakonskom snagom koje mora podnijeti na potvrdu Hrvatskom saboru čim se bude mogao sastati.</p>
<p>Jedinstveni kaznenopravni sustav RH sastoji se od <strong>glavnog</strong> i <strong>sporednog</strong> kaznenog zakonodavstva:</p>
<ul>
<li><strong>glavno</strong> — zakoni koji primarno uređuju kaznenu odgovornost: Kazneni zakon, Zakon o sudovima za mladež, Zakon o odgovornosti pravnih osoba za kaznena djela;</li>
<li><strong>sporedno</strong> — zakoni koji primarno uređuju neku drugu materiju, ali propisuju kaznena djela i sankcije (npr. Zakon o trgovačkim društvima).</li>
</ul>

<h3>Struktura Kaznenog zakona</h3>
<p><strong>Opći dio</strong> je zajednički svim kaznenim djelima: sadrži pretpostavke kažnjivosti i kaznenopravne sankcije. <strong>Posebni dio</strong> odnosi se na određeno kazneno djelo i sadrži <strong>dispoziciju</strong> (opis kaznenog djela) i <strong>sankciju</strong>.</p>
<table>
<tr><th>Vrsta dispozicije</th><th>Obilježje</th><th>Primjer</th></tr>
<tr><td>Obična</td><td>iznimno rijetka; samo naziv djela bez obilježja</td><td>čl. 147. st. 1. (uvreda)</td></tr>
<tr><td>Opisna</td><td>navodi karakteristična obilježja djela</td><td>čl. 228. st. 1. (krađa)</td></tr>
<tr><td>Upućujuća</td><td>upućuje na drugu odredbu KZ-a</td><td>čl. 229. st. 1. (teška krađa upućuje na krađu iz čl. 228.)</td></tr>
<tr><td>Blanketna</td><td>upućuje na propise izvan KZ-a</td><td>čl. 227. st. 1. (izazivanje prometne nesreće kršenjem propisa o sigurnosti prometa)</td></tr>
<tr><td>Alternativna</td><td>za kazneno djelo dovoljno je ostvarenje jednog od navedenih obilježja</td><td>čl. 142. st. 1. (povreda tajnosti pisama i drugih pošiljaka)</td></tr>
</table>
<p><strong>Sankcija</strong> uz pojedina kaznena djela je <em>relativno određena</em>: može biti propisana minimalna i maksimalna kazna, samo minimalna ili samo maksimalna.</p>

<h3>Posredni izvori</h3>
<p><strong>Ustav RH</strong> sadrži odredbe općeg karaktera koje vežu kaznenog zakonodavca i jamče određena prava, kao i odredbe kaznenopravne naravi (načelo zakonitosti, ukidanje smrtne kazne), koje imaju rang ustavnih načela. Ne propisuje kaznenopravne sankcije.</p>
<p><strong>Međunarodni ugovori</strong> sklopljeni i potvrđeni u skladu s Ustavom, objavljeni i na snazi čine dio unutarnjeg pravnog poretka i po pravnoj su snazi <em>iznad zakona</em> (čl. 141. Ustava). Posredan su izvor kad na njih upućuje sam Kazneni zakon, tj. kod blanketnih dispozicija. Sadrže norme koje zabranjuju određena ponašanja, ali ne predviđaju sankcije koje bi se mogle izreći počiniteljima, pa se ne mogu neposredno primijeniti.</p>
<p><strong>Podzakonski pravni akti</strong> nisu izvori kaznenog prava: ne mogu stvarati kaznena djela ni propisivati sankcije, ali utječu na primjenu i tumačenje zakona (npr. kad ih blanketna dispozicija upućuje).</p>

<h3>Običaji, sudska praksa i znanost</h3>
<ul>
<li><strong>Običajno pravo</strong> — nije izvor; ponekad se običajem utvrđuje smisao pojma iz dispozicije koji zakonom nije definiran.</li>
<li><strong>Sudska praksa</strong> — u našem sustavu nije izvor prava. Iznimka su pravna shvaćanja prihvaćena na sjednicama sudskih odjela Vrhovnog suda RH i županijskih sudova, obvezna za sva drugostupanjska vijeća ili suce pojedince tih sudova.</li>
<li><strong>Znanost kaznenog prava</strong> — kritičkim ocjenama pozitivnog prava ima velik utjecaj na zakonodavca pri izmjenama zakona ili donošenju novog.</li>
</ul>

<h3>Načelo zakonitosti</h3>
<p>Načelo zakonitosti je temeljno načelo kaznenog prava (Ustav RH čl. 31. st. 1., <strong>KZ čl. 2.</strong>). Prema KZ-u nitko ne može biti kažnjen za djelo koje prije nego je počinjeno nije bilo utvrđeno zakonom ili međunarodnim pravom kao kazneno djelo, niti mu se može izreći kazna ili druga kaznenopravna sankcija koja nije bila određena zakonom. Latinski: <em>nullum crimen sine lege, nulla poena sine lege</em> — ponašanje, da bi bilo kazneno djelo, mora prethodno biti propisano kao takvo, a da bi se počinitelju mogla izreći kazna, i ona mora prethodno biti propisana.</p>
<p><strong>Garantivna funkcija:</strong> država jamči građanima sigurnost da neće biti izloženi samovolji sudova, jer će kaznena djela i sankcije biti propisani zakonima koje donosi ovlašteno tijelo. Načelo potvrđuje i <strong>trodiobu vlasti</strong>: o tome što je kazneno djelo ne odlučuje sudbena, nego zakonodavna vlast.</p>

<h3>Povijesni razvoj načela</h3>
<p>Začetke načela nalazimo u prosvjetiteljstvu, čiji su se mislioci zalagali za reviziju cjelokupnog kaznenog prava. Među njima su <strong>Montesquieu</strong> („O duhu zakona“) i <strong>Beccaria</strong> („O zločinima i kaznama“ — zakoni trebaju biti jasni, jednostavni i jednaki za sve) te predstavnici klasične škole, napose <strong>Anselm von Feuerbach</strong>, koji je prvi formulirao danas općeprihvaćenu izreku. U kaznenom zakonodavstvu načelo je prvi put izraženo <strong>1776.</strong> u ustavima sjevernoameričkih država Virginije i Marylanda, u Europi <strong>1789.</strong> u Deklaraciji o pravima i slobodama čovjeka i građanina, a za kazneno pravo je ključno njegovo propisivanje u francuskom Kaznenom zakoniku iz <strong>1791.</strong></p>

<h3>Sadržaj načela zakonitosti</h3>
<table>
<tr><th>Zahtjev</th><th>Latinski</th><th>Značenje</th></tr>
<tr><td>Pisani zakon</td><td>nullum crimen sine lege scripta</td><td>nema kaznenog djela bez pisanog zakona</td></tr>
<tr><td>Zabrana analogije</td><td>sine lege stricta</td><td>nema kaznenog djela bez uskog (strogog) zakona</td></tr>
<tr><td>Određenost</td><td>sine lege certa</td><td>nema kaznenog djela bez određenog zakona</td></tr>
<tr><td>Zabrana povratnog djelovanja</td><td>sine lege praevia</td><td>nema kaznenog djela bez prethodnog zakona</td></tr>
</table>
<p><strong>Analogija</strong> je metoda tumačenja kojom se pravne praznine popunjavaju na temelju sličnosti. <strong>Analogija izvan zakona (analogia extra legem)</strong> je <em>zabranjena</em> ako se njome na temelju sličnosti s postojećim djelima stvaraju nova kaznena djela ili poništavaju postojeća, tj. ako se ponašanje koje zakon ne predviđa kao kazneno djelo podvodi pod normu koja sadrži slično ponašanje; isto vrijedi za sankcije. <strong>Analogija unutar zakona (analogia infra legem)</strong> <em>dopuštena</em> je kad sam zakon na nju upućuje uvodeći generalne klauzule i obuhvaćajući situacije slične onima koje neposredno opisuje (npr. „ili na drugi način“).</p>
<p><strong>Određenost:</strong> iz opisa kaznenog djela mora biti jasno tko može biti počinitelj, u čemu se sastoji radnja i koja se sankcija može izreći; sustav je relativno određenih kazni. <strong>Zabrana povratnog djelovanja:</strong> kazneno djelo može biti samo ponašanje koje je prije počinjenja bilo propisano kao kazneno djelo, a sankcija se može izreći samo ako je unaprijed propisana. <strong>Iznimka:</strong> retroaktivna primjena dopuštena je ako je novi zakon blaži za počinitelja (čl. 3. KZ-a).</p>
<p><em>Napomena:</em> pojedinosti o vremenskom važenju i primjeni blažeg zakona te o metodama tumačenja obrađuju se u zasebnim kategorijama.</p>`
    }
  },

  tumacenjeZakona: {
    id: "t6um1k",
    name: "Tumačenje kaznenog zakona",
    icon: "fa-magnifying-glass",
    color: "#a16207",
    flashcards: [
      { id: "tm1poj", question: "Što je tumačenje (interpretacija) kaznenog zakona?", answer: "Misaona djelatnost kojom se utvrđuje sadržaj i pravni smisao kaznenopravne odredbe kako bi se mogla primijeniti na konkretan slučaj.", explanation: "Primjena je podvođenje konkretnog ponašanja pod apstraktni opis kaznenog djela; tumačenje joj prethodi." },
      { id: "tm2sub", question: "Kako se tumačenje dijeli prema subjektu koji ga daje?", answer: "Na autentično (zakonsko), sudsko i doktrinarno tumačenje.", explanation: "Ostale podjele su prema metodi (gramatička, logička, sustavna, poredbena, povijesna, teleološka) i prema opsegu." },
      { id: "tm3aut", question: "Što je autentično tumačenje i kakav mu je učinak?", answer: "Daje ga sam zakonodavac; obvezujuće je, djeluje prema svima (erga omnes) i retroaktivno (ex tunc).", explanation: "Posebna vrsta je tumačenje sadržano u samom zakonu — zakonska određenja pojedinih izraza (npr. čl. 87.)." },
      { id: "tm4sud", question: "Što je sudsko tumačenje i koga obvezuje?", answer: "Daje ga sud pri primjeni zakona; djeluje samo između stranaka postupka (inter partes), a sud nije vezan svojim ranijim tumačenjem.", explanation: "Iznimka: pravna shvaćanja sjednica sudskih odjela Vrhovnog suda i županijskih sudova obvezna su za drugostupanjska vijeća." },
      { id: "tm5dok", question: "Što je doktrinarno tumačenje?", answer: "Tumačenje znanstvenika i znanstvenih ustanova; nije obvezujuće i na praksu djeluje samo snagom argumentacije.", explanation: "Nije izvor kaznenog prava, ali oblikuje sudsku praksu." },
      { id: "tm6gra", question: "Što obilježava gramatičku metodu tumačenja?", answer: "Utvrđuje se značenje riječi; mjerodavno je značenje iz svakodnevnog govora, osim ako riječ ima posebno pravno značenje.", explanation: "Gramatički tekst je polazište, ali i granica svakog tumačenja." },
      { id: "tm7log", question: "Koji se zaključci primjenjuju u logičkoj metodi?", answer: "Argumentum a contrario (razlog suprotnosti) i argumentum a fortiori, osobito a maiore ad minus (s većeg na manje).", explanation: "A contrario: ako je pretpostavka nužan uvjet posljedice, bez nje posljedice nema." },
      { id: "tm8sus", question: "Što je sustavna metoda tumačenja?", answer: "Smisao odredbe utvrđuje se iz njezina odnosa prema drugim odredbama zakona i pravnog sustava u cjelini.", explanation: "Polazi se od toga da je svaka odredba dio sustava i mora biti s njim usklađena." },
      { id: "tm9por", question: "Što je poredbena (komparativna) metoda?", answer: "Smisao norme traži se usporedbom teksta s istovjetnim tekstom na stranom jeziku ili sa stranom kaznenopravnom znanošću.", explanation: "Pri značenju pravnog izraza prednost se daje značenju prema izvornom tekstu." },
      { id: "t10pov", question: "Što je povijesna metoda tumačenja?", answer: "Utvrđuje se volja zakonodavca u trenutku donošenja zakona, uzimajući u obzir zbivanja koja su prethodila njegovu donošenju.", explanation: "Oslanja se na pripremne materijale i okolnosti nastanka propisa." },
      { id: "t11tel", question: "Što je teleološka metoda i koji joj je položaj?", answer: "Traži svrhu zakona (ratio legis); odredbu nije moguće protumačiti bez pitanja čemu služi. Smatra se krunskom metodom.", explanation: "Mjerilo je svrha koju je zakonodavac želio ostvariti propisivanjem." },
      { id: "t12res", question: "Što je restriktivno tumačenje?", answer: "Izrazu se daje uže značenje od onog u svakodnevnom govoru.", explanation: "Podjela prema opsegu; suprotno je ekstenzivno tumačenje." },
      { id: "t13ekt", question: "Što je ekstenzivno tumačenje?", answer: "Pojam se uzima u njegovu najširem značenju.", explanation: "Dopušteno je samo unutar mogućeg značenja riječi i u skladu sa svrhom zakona." },
      { id: "t14gra", question: "Gdje su granice dopuštenog tumačenja?", answer: "Tumačenje je dopušteno dok se kreće u okviru mogućeg značenja riječi i odgovara svrsi zakonske odredbe.", explanation: "Prekoračenje te granice je analogija, a ona je u kaznenom pravu ograničena načelom zakonitosti (čl. 2.)." },
      { id: "t15ana", question: "Što je analogija i je li dopuštena u kaznenom pravu?", answer: "Popunjavanje pravne praznine po sličnosti. Zabranjena je kad stvara nova ili proširuje postojeća djela i sankcije na štetu počinitelja.", explanation: "Izraz je zabrane: nullum crimen sine lege stricta (čl. 2.)." },
      { id: "t16ext", question: "Što je analogija izvan zakona (analogia extra legem)?", answer: "Podvođenje ponašanja koje zakon ne propisuje kao kazneno djelo pod normu sa sličnim ponašanjem; zabranjena je (i za sankcije).", explanation: "Stvarala bi nova kaznena djela ili sankcije mimo volje zakonodavca." },
      { id: "t17inf", question: "Što je analogija unutar zakona (analogia infra legem)?", answer: "Dopuštena je kad sam zakon na nju upućuje generalnom klauzulom, npr. formulacijom „ili na drugi način“.", explanation: "Ne radi se o popunjavanju praznine nego o tumačenju otvorenog zakonskog opisa." },
      { id: "t18zak", question: "Kako se zakonski određuju pojedini izrazi i što to znači za tumačenje?", answer: "Posebnom odredbom o značenju izraza (čl. 87.); takvo određenje je autentično tumačenje i obvezuje sud.", explanation: "Primjeri: službena osoba, dijete, član obitelji, bliska osoba." }
    ],
    quiz: [
      { id: "tq1sub", question: "Tumačenje koje daje sam zakonodavac naziva se:", options: ["doktrinarno tumačenje","autentično tumačenje","sudsko tumačenje","poredbeno tumačenje"], correct: 1 },
      { id: "tq2uca", question: "Autentično tumačenje djeluje:", options: ["samo među strankama postupka","samo za buduće slučajeve","prema svima i retroaktivno","samo za sudove istog stupnja"], correct: 2 },
      { id: "tq3sud", question: "Sudsko tumačenje u pravilu djeluje:", options: ["inter partes","erga omnes","ex tunc prema svima","kao izvor kaznenog prava"], correct: 0 },
      { id: "tq4dok", question: "Doktrinarno tumačenje utječe na praksu:", options: ["snagom svoje argumentacije","obvezujućom snagom zakona","odlukom Ustavnog suda","odlukom ministarstva pravosuđa"], correct: 0 },
      { id: "tq5tel", question: "Koja se metoda tumačenja smatra krunskom?", options: ["gramatička","sustavna","povijesna","teleološka"], correct: 3 },
      { id: "tq6ana", question: "Analogija izvan zakona u kaznenom pravu je:", options: ["dopuštena u svim slučajevima kad zakon šuti","zabranjena kad stvara ili proširuje kažnjivost","dopuštena radi popunjavanja svih zakonskih praznina","dopuštena samo uz odobrenje višeg suda"], correct: 1 },
      { id: "tq7inf", question: "Analogija unutar zakona (infra legem) dopuštena je kad:", options: ["sud procijeni da je zakon nepravedan prema počinitelju","to zatraži državni odvjetnik u optužnici","zakon sam na nju upućuje generalnom klauzulom","od počinjenja djela nije prošlo više od godinu dana"], correct: 2 },
      { id: "tq8gra", question: "Argumentum a contrario znači da, ako je pretpostavka nužan uvjet posljedice:", options: ["posljedica nastupa i bez ispunjenja pretpostavke","posljedica nije moguća bez ispunjenja pretpostavke","pravilo vrijedi i za sve slične slučajeve","pretpostavku utvrđuje sud po slobodnoj ocjeni dokaza"], correct: 1 },
      { id: "tq9mai", question: "Zaključivanje „ako je dopušteno veće, dopušteno je i manje“ jest:", options: ["argumentum a contrario sensu","argumentum ad hominem","argumentum a maiore ad minus","argumentum ex silentio legis"], correct: 2 },
      { id: "t10res", question: "Restriktivno tumačenje znači da se izrazu daje:", options: ["uže značenje od svakodnevnog","najšire moguće značenje","značenje prema stranom tekstu","značenje iz pripremnih materijala"], correct: 0 },
      { id: "t11por", question: "Usporedba zakonskog teksta s istovjetnim tekstom na stranom jeziku obilježje je metode:", options: ["sustavne","logičke","gramatičke","poredbene"], correct: 3 },
      { id: "t12mog", question: "Tumačenje kaznenog zakona dopušteno je dok se kreće u okviru:", options: ["mogućeg značenja riječi i svrhe zakona","volje stranaka u kaznenom postupku","pravnog shvaćanja državnog odvjetnika u predmetu","uobičajene prakse svih nižih sudova u zemlji"], correct: 0 }
    ],
    fillBlanks: [
      { id: "tf1tel", sentence: "Metoda koja traži svrhu zakona (ratio legis) naziva se _______ metoda.", answer: "teleološka", hint: "Smatra se krunskom metodom." },
      { id: "tf2int", sentence: "Sudsko tumačenje djeluje samo _______, a ne prema svima.", answer: "inter partes", hint: "Latinski izraz od dvije riječi." },
      { id: "tf3leg", sentence: "Zabranjena je analogija izvan zakona, lat. analogia extra _______.", answer: "legem", hint: "Jedna latinska riječ." },
      { id: "tf4aut", sentence: "Autentično tumačenje daje sam _______.", answer: "zakonodavac", hint: "Nije ni sud ni znanost." },
      { id: "tf5mai", sentence: "Zaključak s većeg na manje zove se argumentum a _______ ad minus.", answer: "maiore", hint: "Latinski komparativ." },
      { id: "tf6arg", sentence: "Doktrinarno tumačenje nije obvezujuće i djeluje samo snagom svoje _______.", answer: "argumentacije", hint: "Jedina snaga nauke." }
    ],
    learn: {
      id: "tl6um1",
      title: "Tumačenje kaznenog zakona",
      content: `<h3>Pojam tumačenja</h3>
<p>Primjena kaznenog zakona je <strong>podvođenje konkretnog ponašanja pod apstraktni opis kaznenog djela</strong>. Da bi se to moglo učiniti, odredba se prvo mora razumjeti: <strong>tumačenje (interpretacija)</strong> je misaona djelatnost kojom se utvrđuje <em>sadržaj i pravni smisao</em> kaznenopravne odredbe, kako bi se ona mogla primijeniti na konkretan slučaj.</p>
<p>Tumačenje se dijeli na tri načina: <strong>prema subjektu</strong> (tko tumači), <strong>prema metodi</strong> (kako se tumači) i <strong>prema opsegu</strong> (koliko široko se tumači).</p>

<h3>Tumačenje prema subjektu</h3>
<table>
  <thead><tr><th>Vrsta</th><th>Tko daje</th><th>Učinak</th></tr></thead>
  <tbody>
    <tr><td><strong>Autentično (zakonsko)</strong></td><td>sam zakonodavac</td><td>obvezujuće; djeluje <em>erga omnes</em> (prema svima) i <em>ex tunc</em> (retroaktivno)</td></tr>
    <tr><td><strong>Sudsko</strong></td><td>sud pri primjeni zakona</td><td>djeluje <em>inter partes</em> (među procesnim subjektima); sud nije vezan svojim ranijim tumačenjem</td></tr>
    <tr><td><strong>Doktrinarno</strong></td><td>znanstvenici i znanstvene ustanove</td><td>nije obvezujuće; djeluje samo snagom argumentacije</td></tr>
  </tbody>
</table>
<p>Posebna vrsta autentičnog tumačenja je ono <strong>sadržano u samom zakonu</strong>: zakonska određenja pojedinih izraza, npr. službena osoba, odgovorna osoba, dijete, član obitelji, bliska osoba (<em>čl. 87.</em>). Takvo određenje obvezuje sud.</p>
<p>⚠️ Sudsko tumačenje ima jednu <strong>iznimku</strong>: pravna shvaćanja prihvaćena na sjednicama sudskih odjela Vrhovnog suda i županijskih sudova obvezna su za sva drugostupanjska vijeća ili suce pojedince tih sudova. Inače sudska praksa u našem sustavu <em>nije izvor prava</em>.</p>

<h3>Tumačenje prema metodi</h3>
<ul>
  <li><strong>Gramatička metoda</strong> — utvrđuje značenje riječi. Mjerodavno je značenje iz svakodnevnog života, osim ako riječ ima posebno pravno značenje.</li>
  <li><strong>Logička metoda</strong> — koristi pravila zaključivanja. <em>Argumentum a contrario</em> (razlog suprotnosti): ako je zakonom određena pretpostavka nužan uvjet posljedice, posljedica nije moguća kad pretpostavka nije ispunjena. <em>Argumentum a fortiori</em>, najčešće kao <em>a maiore ad minus</em> (s većeg na manje): ako je dopušteno nešto veće ili teže, dopušteno je i ono manje ili lakše.</li>
  <li><strong>Sustavna metoda</strong> — smisao odredbe određuje se iz njezina odnosa prema drugim odredbama istog ili drugih zakona, jer je svaka odredba dio sustava i mora biti s njim usklađena.</li>
  <li><strong>Poredbena (komparativna) metoda</strong> — usporedba zakonskog teksta s istovjetnim tekstom na stranom jeziku ili sa stranom kaznenopravnom znanošću; pri značenju pravnog izraza prednost ima izvorni tekst.</li>
  <li><strong>Povijesna metoda</strong> — traži volju zakonodavca u trenutku donošenja zakona, uzimajući u obzir sva zbivanja i činjenice koje su donošenju prethodile.</li>
  <li><strong>Teleološka metoda</strong> — traži svrhu zakona (<em>ratio legis</em>): odredbu je nemoguće protumačiti bez pitanja čemu ona uopće služi. Smatra se <strong>krunskom metodom</strong>.</li>
</ul>

<h3>Tumačenje prema opsegu</h3>
<p><strong>Restriktivno</strong> (usko) tumačenje daje izrazu <em>uže</em> značenje od onog u svakodnevnom govoru. <strong>Ekstenzivno</strong> (široko) tumačenje uzima pojam u njegovu <em>najširem</em> značenju. Oba su dopuštena samo dok se kreću u granicama dane zakonske odredbe, dakle u okviru <strong>mogućeg značenja riječi</strong> i u skladu sa svrhom zakona.</p>

<h3>Analogija i njezine granice</h3>
<p><strong>Analogija</strong> je metoda kojom se pravne praznine popunjavaju na temelju sličnosti. U kaznenom pravu to je ograničeno <strong>načelom zakonitosti</strong> (<em>čl. 2.</em>), a konkretno njegovim sadržajem <em>nullum crimen sine lege stricta</em> — nema kaznenog djela bez uskog (strogo tumačenog) zakona.</p>
<ul>
  <li><strong>Analogija izvan zakona (<em>analogia extra legem</em>)</strong> — <em>zabranjena</em>. Zabranjeno je da se ponašanje koje zakon ne propisuje kao kazneno djelo podvede pod normu sa sličnim ponašanjem; tako bi se stvarala nova kaznena djela ili poništavala postojeća. Isto vrijedi za sankcije.</li>
  <li><strong>Analogija unutar zakona (<em>analogia infra legem</em>)</strong> — <em>dopuštena</em> kad sam zakon na nju upućuje generalnim klauzulama, tj. obuhvaća situacije slične onima koje neposredno opisuje (npr. formulacija „ili na drugi način“). Zapravo se radi o tumačenju otvorenog zakonskog opisa.</li>
</ul>
<p>Granica između ekstenzivnog tumačenja i zabranjene analogije je <strong>moguće značenje riječi</strong>: dok je značenje obuhvaćeno tekstom, radi se o tumačenju; kad se zakon primjenjuje na nešto što tekst više ne obuhvaća, radi se o analogiji.</p>

<h3>Veza s drugim temama</h3>
<p>Načelo zakonitosti i njegovi sadržaji (pisani zakon, zabrana analogije, određenost, zabrana povratnog djelovanja) obrađeni su u kategoriji o izvorima. Pravila o tome koji se zakon primjenjuje u vremenu, prostoru i prema osobama su u kategoriji o primjeni kaznenog zakonodavstva.</p>`
    }
  },

  primjenaZakonodavstva: {
    id: "p7pr1m",
    name: "Primjena kaznenog zakonodavstva: vremenska, prostorna, osobna",
    icon: "fa-globe",
    color: "#4338ca",
    flashcards: [
      { id: "pr1bla", question: "Koji se zakon primjenjuje na počinitelja i što ako se zakon mijenja do presude (čl. 3. st. 1.–2.)?", answer: "Zakon važeći u vrijeme počinjenja; ako se do pravomoćne presude izmijeni, primjenjuje se zakon najblaži za počinitelja.", explanation: "Iznimka od zabrane povratnog djelovanja: retroaktivnost je dopuštena samo u korist počinitelja." },
      { id: "pr2int", question: "Što je interimni zakon?", answer: "Zakon koji je stupio na snagu nakon počinjenja djela i prestao važiti prije donošenja pravomoćne presude.", explanation: "Sud mora uzeti u obzir i njega: zakon iz vremena počinjenja, interimni i zakon iz vremena presude (čl. 3. st. 2.)." },
      { id: "pr3kon", question: "Što je pravni kontinuitet (čl. 3. st. 3.)?", answer: "Kad se samo promijeni naziv ili opis djela, sud ispituje može li se činjenično stanje podvesti pod djelo iz novog zakona; ako ne može, nema kaznenog djela.", explanation: "Treba razlikovati brisanje djela od premještanja, preimenovanja ili izmjene opisa." },
      { id: "pr4dov", question: "Koji se zakon primjenjuje ako se zakon izmijeni za vrijeme počinjenja djela (čl. 3. st. 4.)?", answer: "Zakon koji je bio na snazi u vrijeme dovršenja radnje.", explanation: "Zakon na snazi samo određeno vrijeme primjenjuje se i nakon prestanka važenja ako nije drukčije propisano (st. 5.)." },
      { id: "pr5vri", question: "Kada je kazneno djelo počinjeno (čl. 8. st. 1.)?", answer: "Kad je počinitelj poduzeo radnju ili je bio dužan poduzeti radnju, bez obzira na to kad je nastupila posljedica.", explanation: "Zakon slijedi teoriju djelatnosti (tempus criminis)." },
      { id: "pr6vi2", question: "Kada je počinjeno djelo sastavljeno od više radnji ili trajno djelo (čl. 8. st. 2.)?", answer: "Više vremenski odvojenih radnji: danom posljednje radnje; kod djela s trajnom radnjom: danom prestanka radnje.", explanation: "Primjeri: uzastopne provale; trajno djelo kao što je otmica." },
      { id: "pr7mje", question: "Kako se određuje mjesto počinjenja (čl. 9. st. 1.)?", answer: "Mjesto gdje je počinitelj radio ili bio dužan raditi te mjesto gdje je posljedica u cijelosti ili djelomično nastupila ili je prema zamisli trebala nastupiti.", explanation: "Zakon je prihvatio teoriju ubikviteta. Kod sudioništva (st. 2.) mjesto je i svugdje gdje je radio bilo koji sudionik." },
      { id: "pr8ter", question: "Što propisuje teritorijalno načelo (čl. 10.)?", answer: "Hrvatsko kazneno zakonodavstvo primjenjuje se na svakoga tko počini kazneno djelo na području RH, i na pravne osobe uz pretpostavke odgovornosti.", explanation: "Primarno načelo: strana pravomoćna presuda ne sprječava automatski postupak u RH (čl. 12.)." },
      { id: "pr9bro", question: "Primjenjuje li se hrvatsko zakonodavstvo na djela počinjena na brodu ili zrakoplovu (čl. 11.)?", answer: "Da, na domaćem brodu ili zrakoplovu, bez obzira na to gdje se brod ili zrakoplov nalazi u vrijeme počinjenja (načelo zastave i registracije).", explanation: "Vrijedi i za pravne osobe uz pretpostavke kaznene odgovornosti." },
      { id: "p10odo", question: "Što ako je kazneni postupak za djelo na području RH pravomoćno dovršen u stranoj državi (čl. 12.)?", answer: "Postupak u RH može se pokrenuti samo po odobrenju glavnog državnog odvjetnika.", explanation: "Teritorijalno načelo je primarno pa ne bis in idem ne vrijedi automatski." },
      { id: "p11zas", question: "Što je zaštitno (realno) načelo (čl. 13.)?", answer: "Primjena hrvatskog prava na svakoga tko izvan RH počini djelo protiv RH, krivotvorenje novca RH, lažni iskaz pred hrvatskim tijelima i dr.", explanation: "Nije bitno je li djelo kažnjivo i u državi počinjenja; nema dvostruke kažnjivosti." },
      { id: "p12akt", question: "Što je načelo aktivnog personaliteta (čl. 14.)?", answer: "Hrvatski državljanin ili osoba s prebivalištem u RH koja u inozemstvu počini djelo kažnjivo i prema tamošnjem zakonu podliježe hrvatskom pravu.", explanation: "Supsidijarno načelo; vrijedi i ako počinitelj stekne državljanstvo nakon djela (st. 4.)." },
      { id: "p13pas", question: "Što je načelo pasivnog personaliteta (čl. 15.)?", answer: "Primjena na stranca koji u inozemstvu počini djelo protiv hrvatskog državljanina, osobe s prebivalištem u RH ili pravne osobe iz RH, uz dvostruku kažnjivost.", explanation: "Sud ne može izreći težu kaznu od one propisane zakonom zemlje počinjenja (st. 2.)." },
      { id: "p14uni", question: "Što je univerzalno načelo u užem smislu (čl. 16.)?", answer: "Primjena na svakoga tko izvan RH počini djelo protiv vrijednosti zaštićenih međunarodnim pravom (npr. genocid, ratni zločin, ropstvo).", explanation: "Nastalo iz međunarodne solidarnosti; ne traži se veza s RH niti dvostruka kažnjivost." },
      { id: "p15zas", question: "Što je načelo zastupničke sudbenosti (čl. 17.)?", answer: "Primjena na stranca koji izvan RH počini djelo za koje se može izreći kazna zatvora od pet godina ili teža, ako je izručenje dopušteno, ali do njega nije došlo.", explanation: "Uz dvostruku kažnjivost; sud ne može izreći težu kaznu od one u zemlji počinjenja." },
      { id: "p16nal", question: "Što traži čl. 18. st. 7. za pokretanje postupka zbog djela počinjenih izvan RH?", answer: "U slučajevima čl. 14., 15., 16. i 17. postupak se pokreće samo ako se počinitelj nalazi na području RH.", explanation: "Iznimka (st. 8.): protiv pravne osobe iz čl. 14. st. 2. i 3. postupak se pokreće i kad odgovorna osoba nije u RH." },
      { id: "p17sch", question: "Što propisuje čl. 18.a (Schengen)?", answer: "Postupak se ne može pokrenuti ako je u državi ugovornici Schengena za isto djelo i istog počinitelja pravomoćno dovršen, uz izvršenje izrečene kazne.", explanation: "Primjena načela ne bis in idem unutar Schengenskog prostora." },
      { id: "p18ura", question: "Što se uračunava u kaznu zatvora koju izrekne domaći sud (čl. 19.)?", answer: "Pritvor, istražni zatvor, izdržavanje kazne i svako drugo oduzimanje slobode u stranoj državi; druge sankcije prema pravičnoj ocjeni suda.", explanation: "Odnosi se na slučajeve primjene hrvatskog zakonodavstva za djelo već (djelomično) kažnjeno u inozemstvu." },
      { id: "p19mla", question: "Primjena kaznenog zakonodavstva prema mladim osobama (čl. 7.)?", answer: "Ne primjenjuje se prema djetetu mlađem od 14 godina. Od 14 do 21 godine primjenjuje se KZ ako posebnim zakonom nije drukčije propisano.", explanation: "Država se u interesu razvoja djeteta odriče kažnjavanja i prepušta ga roditeljima i stručnim službama." },
      { id: "p20imu", question: "Koji su imuniteti isključenje osobnog važenja ili jurisdikcije?", answer: "Zastupnički indemnitet (materijalnopravni), procesnopravni imuniteti prema unutarnjem pravu te imunitet stranih šefova država i diplomata prema međunarodnom pravu.", explanation: "Indemnitet trajno onemogućuje progon za izraženo mišljenje i glasovanje u Saboru, i nakon mandata." }
    ],
    quiz: [
      { id: "pq1bla", question: "Ako se zakon nakon počinjenja djela više puta mijenja, do pravomoćne presude primijenit će se:", options: ["zakon iz vremena počinjenja","zakon najblaži za počinitelja","zakon iz vremena presude","zakon koji odredi sud po slobodnoj ocjeni"], correct: 1 },
      { id: "pq2vri", question: "Vrijeme počinjenja djela određuje se prema teoriji:", options: ["rezultata (posljedice)","ubikviteta (svugdje)","djelatnosti (radnje)","svrhe (cilja) zakona"], correct: 2 },
      { id: "pq3mje", question: "Za mjesto počinjenja djela Zakon je prihvatio teoriju:", options: ["ubikviteta (mjesto radnje i posljedice)","samo mjesta gdje je počinitelj radio","samo mjesta gdje je posljedica nastupila","mjesta državljanstva počinitelja djela"], correct: 0 },
      { id: "pq4ode", question: "A počini djelo u RH, a zbog istog je djela u inozemstvu već pravomoćno osuđen. Postupak u RH:", options: ["nije dopušten ni u kojem slučaju, zbog ne bis in idem","pokreće se po odobrenju glavnog državnog odvjetnika","pokreće se bez ikakvog odobrenja, po službenoj dužnosti","pokreće se po odobrenju ministra pravosuđa RH"], correct: 1 },
      { id: "pq5bro", question: "Djelo počinjeno na domaćem brodu na otvorenom moru podliježe hrvatskom zakonodavstvu zbog načela:", options: ["pasivnog personaliteta","zaštitnog načela","zastave broda","univerzalnog načela"], correct: 2 },
      { id: "pq6akt", question: "Načelo aktivnog personaliteta u pravilu traži da je djelo:", options: ["kažnjivo i prema zakonu države u kojoj je počinjeno","počinjeno na štetu hrvatskog državljanina u inozemstvu","kažnjivo kaznom zatvora od pet godina ili težom","počinjeno na brodu koji plovi pod hrvatskom zastavom"], correct: 0 },
      { id: "pq7pas", question: "Stranac u inozemstvu počini djelo na štetu hrvatskog državljanina. Primjenjuje se načelo:", options: ["aktivnog personaliteta","teritorijalno","zaštitno","pasivnog personaliteta"], correct: 3 },
      { id: "pq8zas", question: "Lažni iskaz dan pred hrvatskim tijelima, a počinjen u inozemstvu, obuhvaćen je:", options: ["zaštitnim načelom","teritorijalnim načelom","načelom zastave","zastupničkom sudbenošću"], correct: 0 },
      { id: "pq9zst", question: "Načelo zastupničke sudbenosti odnosi se na djela za koja se po hrvatskom zakonu može izreći kazna zatvora od:", options: ["jedne godine ili teža","tri godine ili teža","pet godina ili teža","deset godina ili teža"], correct: 2 },
      { id: "p10dje", question: "Kazneno zakonodavstvo ne primjenjuje se na dijete koje u vrijeme djela nije navršilo:", options: ["dvanaest godina","četrnaest godina","šesnaest godina","osamnaest godina"], correct: 1 },
      { id: "p11uvj", question: "Postupak za djela iz čl. 14. do 17. pokreće se samo ako se počinitelj:", options: ["nalazi na području RH","nalazi u državi počinjenja djela","nalazi u zatvoru strane države","pozove pred sud putem diplomatskog puta"], correct: 0 },
      { id: "p12imu", question: "Zastupnički indemnitet štiti zastupnika od kaznenog progona zbog:", options: ["svakog kaznenog djela počinjenog za vrijeme mandata","izraženog mišljenja i glasovanja u Saboru","svih djela počinjenih izvan zgrade Sabora","svih djela počinjenih prije početka mandata"], correct: 1 }
    ],
    fillBlanks: [
      { id: "pf1int", sentence: "Zakon koji je stupio na snagu nakon počinjenja djela i prestao važiti prije presude zove se _______ zakon.", answer: "interimni", hint: "Prijelazni zakon." },
      { id: "pf2kon", sentence: "Kad se mijenja samo naziv ili opis djela, sud ispituje postoji li pravni _______.", answer: "kontinuitet", hint: "Neprekinutost." },
      { id: "pf3ubi", sentence: "Za mjesto počinjenja djela Zakon je prihvatio teoriju _______.", answer: "ubikviteta", hint: "Latinski: svugdje." },
      { id: "pf4dou", sentence: "Uvjet iz načela aktivnog i pasivnog personaliteta da je djelo kažnjivo i u državi počinjenja zove se _______ kažnjivost.", answer: "dvostruka", hint: "Zakon države počinjenja i hrvatski zakon." },
      { id: "pf5mlk", sentence: "Prema osobi koja u vrijeme počinjenja djela nije navršila četrnaest godina kazneno zakonodavstvo se _______.", answer: "ne primjenjuje", hint: "Država se odriče kažnjavanja." },
      { id: "pf6sch", sentence: "Postupak se ne može pokrenuti ako je u državi ugovornici Konvencije o provedbi Sporazuma iz _______ pravomoćno dovršen zbog istog djela.", answer: "Schengena", hint: "Prostor bez graničnih kontrola." }
    ],
    learn: {
      id: "pl7im1",
      title: "Primjena kaznenog zakonodavstva: vremenska, prostorna, osobna",
      content: `<h3>Tri pitanja primjene</h3>
<p>Prije nego što se kazneni zakon primijeni, mora se odgovoriti na tri pitanja: <strong>kad</strong> (koji zakon u vremenu), <strong>gdje</strong> (obuhvaća li hrvatsko zakonodavstvo djelo počinjeno na određenom mjestu) i <strong>prema kome</strong> (postoje li osobe izuzete od primjene). Odredbe su u Općem dijelu KZ-a (<em>čl. 3.–19.</em>; vremensko važenje u čl. 3., a Glava II. obuhvaća čl. 6.–19.); prema <em>čl. 6.</em> opći dio odnosi se na djela iz KZ-a i drugih zakona.</p>

<h3>Vremensko važenje</h3>
<p>Polazište je <strong>vrijeme počinjenja</strong> (<em>tempus criminis</em>): prema počinitelju se primjenjuje zakon koji je bio na snazi u to vrijeme (<em>čl. 3. st. 1.</em>). To je izraz zabrane povratnog djelovanja iz načela zakonitosti.</p>
<p><strong>Načelo primjene blažeg zakona</strong> (<em>čl. 3. st. 2.</em>) je iznimka: ako se zakon nakon počinjenja, a prije donošenja pravomoćne presude izmijeni jednom ili više puta, primijenit će se <strong>zakon najblaži za počinitelja</strong>. Sud uspoređuje tri zakona:</p>
<ol>
  <li>zakon koji je vrijedio u vrijeme počinjenja,</li>
  <li><strong>interimni zakon</strong> — stupio na snagu nakon počinjenja i prestao važiti prije presude,</li>
  <li>zakon koji je na snazi u vrijeme presude.</li>
</ol>
<p><strong>Kriteriji blažeg zakona</strong> (polazi se od konkretnog slučaja): djelo više nije kazneno; više ne postoji kvalificirani oblik; blaži je kazneni okvir; uvedena je mogućnost ublažavanja ili oslobođenja od kazne; prošireni su razlozi isključenja krivnje ili protupravnosti; progon je vezan uz prijedlog, privatnu tužbu ili odobrenje.</p>
<p><strong>Pravni kontinuitet</strong> (<em>čl. 3. st. 3.</em>): izmjena <em>naziva ili opisa</em> kaznenog djela (ili premještanje u posebnom dijelu) nije isto što i brisanje. Sud ispituje može li se činjenično stanje podvesti pod biće odgovarajućeg djela iz novog zakona. Ako može, primjenjuje se blaži zakon; ako pravni kontinuitet ne postoji, <strong>nema kaznenog djela</strong>.</p>
<p>Ostale odredbe: ako se zakon izmijeni <em>za vrijeme počinjenja</em> djela, primjenjuje se zakon koji je bio na snazi u vrijeme <strong>dovršenja radnje</strong> (<em>st. 4.</em>); zakon na snazi samo određeno vrijeme primjenjuje se na djela počinjena u tom vremenu i nakon prestanka važenja, ako nije drukčije propisano (<em>st. 5.</em>).</p>

<h3>Vrijeme počinjenja djela (čl. 8.)</h3>
<p>Za odlučivanje o trenutku počinjenja postoje dvije mogućnosti: vrijeme radnje i vrijeme posljedice. KZ je usvojio <strong>teoriju djelatnosti</strong>: djelo je počinjeno kad je počinitelj poduzeo radnju ili je bio dužan poduzeti radnju, <strong>bez obzira na to kad je nastupila posljedica</strong> (<em>st. 1.</em>). Razlika je važna kod <em>temporalnih delikata</em>, gdje između radnje i posljedice postoji vremenski razmak.</p>
<p>Ako se djelatnost sastoji od <strong>više vremenski odvojenih radnji</strong>, djelo je počinjeno danom posljednje radnje; kod djela s <strong>trajnom radnjom</strong> danom prestanka radnje (<em>st. 2.</em>).</p>

<h3>Mjesto počinjenja (čl. 9.) i prostorno važenje</h3>
<p>O mjestu počinjenja (<em>locus delicti commissi</em>) postoje tri teorije: <em>radnje</em>, <em>posljedice</em> i <em>ubikviteta</em>. KZ prihvaća <strong>ubikvitet</strong>: djelo je počinjeno u mjestu gdje je počinitelj radio ili bio dužan raditi <em>i</em> u mjestu gdje je posljedica u cijelosti ili djelomično nastupila ili je prema zamisli trebala nastupiti. Kod <strong>sudioništva</strong> mjesto je i ono gdje je radio ili bio dužan raditi bilo koji sudionik (<em>st. 2.</em>).</p>
<table>
  <thead><tr><th>Načelo</th><th>Članak</th><th>Bit</th><th>Obilježja</th></tr></thead>
  <tbody>
    <tr><td><strong>Teritorijalno</strong> (+ zastave broda i registracije zrakoplova)</td><td>10., 11., 12.</td><td>djelo na području RH, odnosno na domaćem brodu ili zrakoplovu</td><td>primarno; moguće dvostruko suđenje (nakon stranog pravomoćnog postupka samo uz odobrenje glavnog državnog odvjetnika)</td></tr>
    <tr><td><strong>Zaštitno (realno)</strong></td><td>13.</td><td>djela protiv RH, krivotvorenje novca RH, protiv hrvatskog dužnosnika, lažni iskaz pred hrvatskim tijelima, biračko pravo, neka djela protiv okoliša</td><td>primarno; ne traži se dvostruka kažnjivost</td></tr>
    <tr><td><strong>Aktivni personalitet</strong></td><td>14.</td><td>hrvatski državljanin / osoba s prebivalištem u RH u inozemstvu</td><td>supsidijarno; dvostruka kažnjivost (iznimka: taksativno nabrojena djela, npr. spolna djela prema djeci)</td></tr>
    <tr><td><strong>Pasivni personalitet</strong></td><td>15.</td><td>stranac u inozemstvu prema hrvatskom državljaninu, osobi s prebivalištem u RH ili pravnoj osobi iz RH</td><td>supsidijarno; dvostruka kažnjivost; ne teža kazna nego u zemlji počinjenja</td></tr>
    <tr><td><strong>Univerzalno u užem smislu</strong></td><td>16.</td><td>djela protiv vrijednosti zaštićenih međunarodnim pravom (npr. genocid, ratni zločin, ropstvo)</td><td>ne traži se dvostruka kažnjivost</td></tr>
    <tr><td><strong>Zastupnička sudbenost</strong> (univerzalno u širem smislu)</td><td>17.</td><td>stranac, djelo s kaznom zatvora od pet godina ili težom, izručenje dopušteno, ali nije provedeno</td><td>supsidijarno; dvostruka kažnjivost; ne teža kazna nego u zemlji počinjenja</td></tr>
  </tbody>
</table>
<p><strong>Posebnosti pokretanja postupka</strong> (<em>čl. 18.</em>): kod djela iz čl. 14. postupak se neće pokrenuti ako je kazna izvršena ili se više ne može izvršiti, ako je počinitelj u stranoj državi oslobođen ili mu je kazna oproštena, ili ako je nastupila zastara; za čl. 15. i 17. vrijedi slično. Kod čl. 13. glavni državni odvjetnik <em>može odustati</em> od progona ako je postupak u stranoj državi pravomoćno dovršen. U slučajevima čl. 14.–17. postupak se pokreće <strong>samo ako se počinitelj nalazi na području RH</strong> (<em>st. 7.</em>). <em>Čl. 18.a</em> sprječava pokretanje postupka ako je u državi ugovornici Schengena za isto djelo i istog počinitelja postupak pravomoćno dovršen, uz izvršenu kaznu.</p>
<p><strong>Uračunavanje</strong> (<em>čl. 19.</em>): vrijeme provedeno u pritvoru, istražnom zatvoru, na izdržavanju kazne i svako drugo oduzimanje slobode u stranoj državi uračunava se u kaznu zatvora koju izrekne domaći sud za isto djelo; druge sankcije prema pravičnoj ocjeni suda.</p>

<h3>Osobno važenje</h3>
<p>Načelo je da se kazneno zakonodavstvo primjenjuje <strong>prema svim osobama</strong>. Iznimke:</p>
<ul>
  <li><strong>Mlade osobe</strong> (<em>čl. 7.</em>): ne primjenjuje se prema djetetu koje u vrijeme djela nije navršilo <strong>14 godina</strong>; prema osobi od 14 do 21 godine primjenjuje se KZ ako posebnim zakonom nije drukčije propisano.</li>
  <li><strong>Osuđenici</strong> (<em>čl. 53. st. 3.</em>): tko za vrijeme izdržavanja kazne zatvora, dugotrajnog ili maloljetničkog zatvora počini djelo za koje je propisana kazna do jedne godine ili blaža, kažnjava se <em>stegovnom mjerom</em>.</li>
  <li><strong>Materijalnopravni imunitet (indemnitet)</strong>: zastupnici u Saboru ne mogu biti pozvani na odgovornost za izraženo mišljenje ili glasovanje u Saboru. Vrijedi za verbalna djela i trajno onemogućuje progon, i nakon mandata.</li>
  <li><strong>Procesnopravni imunitet</strong>: onemogućuje samo vođenje postupka. Prema unutarnjem pravu — predsjednik RH, zastupnici, suci Ustavnog suda, državni odvjetnici (pritvor ili postupak traže odobrenje nadležnog tijela; prestankom dužnosti imunitet prestaje). Prema međunarodnom pravu — šefovi stranih država, diplomatski i konzularni predstavnici, dužnosnici određenih međunarodnih organizacija; oni nisu oslobođeni odgovornosti u državi slanja.</li>
</ul>
<p>Kad RH ima kaznenu vlast, ima i <em>jurisdikciju</em> — osim kod osoba s procesnopravnim imunitetom.</p>

<h3>Veza s drugim temama</h3>
<p>Zastara i njezino utjecanje na pokretanje postupka obrađeni su u zasebnoj kategoriji; načelo zakonitosti (<em>čl. 2.</em>) u kategoriji o izvorima.</p>`
    }
  },

  zastaraKaznenog: {
    id: "z8as1k",
    name: "Zastara kaznenog progona i izvršenja",
    icon: "fa-hourglass-end",
    color: "#c2410c",
    flashcards: [
      { id: "zs1poj", question: "Što je zastara u kaznenom pravu?", answer: "Opći institut zbog kojeg se kazneno zakonodavstvo ne može primijeniti kad protekne određeno vrijeme od djela, izrečene kazne ili određivanja sankcije.", explanation: "Država gubi pravo pokrenuti postupak, izreći sankciju ili izvršiti izrečenu sankciju." },
      { id: "zs2vrs", question: "Koje su temeljne vrste zastare?", answer: "Zastara kaznenog progona i zastara izvršenja kaznenopravnih sankcija (kazne, sigurnosnih mjera i dr.).", explanation: "Dvije se razlikuju po tome što teče: prvo prije presude, drugo nakon pravomoćne presude." },
      { id: "zs3arg", question: "Koji su argumenti za i protiv zastare?", answer: "Protiv: pravo žrtve, interesi pravde. Za: nemogućnost ostvarenja svrhe kažnjavanja, pravna sigurnost (teže dokazivanje, nepouzdani iskazi).", explanation: "Zbog težine tih argumenata neka djela ne zastarijevaju." },
      { id: "zs4rok", question: "Koji su rokovi zastare kaznenog progona (čl. 81. st. 1.)?", answer: "40 g. (dugotrajni zatvor / više od 15), 25 (više od 10), 20 (više od 5), 15 (više od 3), 10 (više od 1), 6 godina za ostala djela.", explanation: "Rok ovisi o PROPISANOJ kazni, tj. o najvišoj kazni koja se za djelo može izreći." },
      { id: "zs5nez", question: "Koja kaznena djela ne zastarijevaju (čl. 81. st. 2.)?", answer: "Genocid, zločin agresije, zločin protiv čovječnosti, ratni zločin, terorizam (čl. 97. st. 4.), teško ubojstvo i dr. te djela koja ne zastarijevaju po Ustavu ili međunarodnom pravu.", explanation: "Također: trgovanje ljudima (čl. 106. st. 5.), teško ubojstvo ženske osobe, teška djela spolnog zlostavljanja djeteta (čl. 166.), ubojstvo osobe pod međunarodnom zaštitom." },
      { id: "zs6prv", question: "Što ako je prije proteka roka donesena prvostupanjska presuda (čl. 81. st. 3.)?", answer: "Zastara kaznenog progona produljuje se za dvije godine.", explanation: "Sud je slučaj ipak riješio prije zastare pa se drugostupanjskom sudu daje vrijeme za pravomoćnu odluku." },
      { id: "zs7poc", question: "Kada počinje teći zastara kaznenog progona (čl. 82. st. 1.)?", answer: "Danom kad je djelo počinjeno; ako posljedica koja je obilježje djela nastupi kasnije, od tog trenutka.", explanation: "Odstupa od teorije djelatnosti (čl. 8.) kod djela s naknadnom posljedicom." },
      { id: "zs8mir", question: "Što je mirovanje zastare kaznenog progona (čl. 82. st. 2.)?", answer: "Zastara ne teče za vrijeme za koje se prema zakonu progon ne može poduzeti ili nastaviti; rok se produljuje za toliko vremena.", explanation: "Razlog mirovanja mora biti propisan zakonom (npr. zastupnički imunitet)." },
      { id: "zs9dje", question: "Od kada teče zastara kod djela počinjenih na štetu djeteta (čl. 82. st. 3.)?", answer: "Od punoljetnosti žrtve, za popisana djela (npr. ubojstvo, teška tjelesna ozljeda, spolna zlouporaba djeteta, iskorištavanje djece za pornografiju).", explanation: "Popis je u čl. 82. st. 3. Dijete je osoba mlađa od 18 godina (čl. 87. st. 7.)." },
      { id: "z10izv", question: "Koji su rokovi zastare izvršenja kazne (čl. 83. st. 1.)?", answer: "40 g. (dugotrajni zatvor), 25 (izrečeno više od 10), 20 (više od 5), 15 (više od 3), 10 (više od 1), 6 godina (do jedne godine, novčana kazna).", explanation: "Rok ovisi o IZREČENOJ kazni i teče od pravomoćne presude." },
      { id: "z11raz", question: "Po čemu se rokovi zastare progona razlikuju od rokova zastare izvršenja?", answer: "Progon: prema propisanoj kazni, kategorija „ostala djela“. Izvršenje: prema izrečenoj kazni, najniži rok od 6 godina obuhvaća i novčanu kaznu.", explanation: "Brojke rokova su iste (40–25–20–15–10–6), razlikuje se mjerilo." },
      { id: "z12nez", question: "Koje se kazne ne mogu zastarjeti (čl. 83. st. 2.)?", answer: "Kazne izrečene za genocid, zločin agresije, zločin protiv čovječnosti, ratni zločin, terorizam, trgovanje ljudima, teško ubojstvo i druga nezastariva djela.", explanation: "Isti popis kao kod nezastarijevanja progona (čl. 81. st. 2.)." },
      { id: "z13poc", question: "Kada počinje teći zastara izvršenja kazne (čl. 84. st. 1.)?", answer: "Danom pravomoćnosti presude kojom je kazna izrečena; kod opozvane uvjetne osude od pravomoćnosti presude o opozivu.", explanation: "Kazna iz uvjetne osude izvršava se tek nakon opoziva." },
      { id: "z14izd", question: "Teče li zastara izvršenja kazne za vrijeme izdržavanja kazne (čl. 84. st. 3.)?", answer: "Ne, zastara ne teče za vrijeme izdržavanja kazne; u slučaju bijega počinje teći ponovno.", explanation: "Mirovanje vrijedi i kad se izvršenje prema zakonu ne može započeti ili nastaviti (st. 2.)." },
      { id: "z15sig", question: "Kad zastarijeva izvršenje sigurnosnih mjera (čl. 85. st. 1.)?", answer: "Kad od pravomoćnosti presude protekne dvostruko vrijeme od vremena na koje su mjere izrečene.", explanation: "Zastara teče od pravomoćnosti presude kojom je mjera izrečena." },
      { id: "z16vez", question: "Kako su s kaznom povezane sigurnosne mjere iz čl. 68.–70. (čl. 85. st. 2.)?", answer: "Ne mogu se izvršiti kad nastupi zastara izvršenja kazne uz koju su izrečene, odnosno kad protekne vrijeme provjeravanja iz uvjetne osude.", explanation: "To su psihijatrijsko liječenje, liječenje od ovisnosti i psihosocijalni tretman." },
      { id: "z17pre", question: "Za koliko zastarijeva oduzimanje predmeta (čl. 85. st. 3.)?", answer: "Po proteku pet godina od pravomoćnosti presude kojom je izrečeno.", explanation: "Za razliku od njega, oduzimanje imovinske koristi ne zastarijeva." },
      { id: "z18nez", question: "Što ne zastarijeva među sigurnosnim mjerama i oduzimanjem (čl. 85. st. 4.)?", answer: "Izvršenje sigurnosnih mjera izrečenih doživotno i oduzimanje imovinske koristi.", explanation: "Načelo: nitko ne može zadržati imovinsku korist ostvarenu protupravnom radnjom (čl. 5.)." },
      { id: "z19nov", question: "Koji se rokovi primjenjuju ako se rok zastare promijeni prije nastupa zastare (čl. 86.)?", answer: "Primijenit će se zastarni rokovi novog zakona.", explanation: "Odstupanje od načela blažeg zakona: i duži rok novog zakona vrijedi ako zastara još nije nastupila." }
    ],
    quiz: [
      { id: "zq1bez", question: "Kazneni progon zastarijeva nakon 10 godina za djela za koja se može izreći kazna zatvora dulja od:", options: ["jedne godine","tri godine","pet godina","deset godina"], correct: 0 },
      { id: "zq2kat", question: "Djelo kojemu je propisana kazna zatvora od jedne do deset godina zastarijeva (progon) nakon:", options: ["15 godina","10 godina","25 godina","20 godina"], correct: 3 },
      { id: "zq3pet", question: "Djelo s propisanom kaznom zatvora do pet godina zastarijeva (progon) nakon:", options: ["15 godina","6 godina","20 godina","10 godina"], correct: 0 },
      { id: "zq4ost", question: "Djelo s propisanom kaznom zatvora do jedne godine zastarijeva (progon) nakon:", options: ["10 godina","3 godine","6 godina","15 godina"], correct: 2 },
      { id: "zq5dug", question: "Progon za djelo za koje je propisana kazna dugotrajnog zatvora zastarijeva nakon:", options: ["25 godina","30 godina","20 godina","40 godina"], correct: 3 },
      { id: "zq6izr", question: "Izrečena kazna zatvora od četiri godine zastarijeva za izvršenje nakon:", options: ["20 godina","15 godina","10 godina","25 godina"], correct: 1 },
      { id: "zq7jed", question: "Izrečena kazna zatvora od točno jedne godine zastarijeva za izvršenje nakon:", options: ["10 godina","15 godina","3 godine","6 godina"], correct: 3 },
      { id: "zq8nov", question: "Izrečena novčana kazna kao glavna kazna zastarijeva za izvršenje nakon:", options: ["6 godina","10 godina","3 godine","15 godina"], correct: 0 },
      { id: "zq9nez", question: "Koje se djelo ubraja među ona koja ne zastarijevaju?", options: ["teška tjelesna ozljeda","razbojništvo","teško ubojstvo","silovanje"], correct: 2 },
      { id: "z10poc", question: "Zastara izvršenja kazne počinje teći:", options: ["danom počinjenja djela","danom pravomoćnosti presude","danom početka izdržavanja kazne","danom podnošenja optužnice"], correct: 1 },
      { id: "z11izd", question: "Zastara izvršenja kazne za vrijeme izdržavanja kazne:", options: ["teče uobičajeno","teče dvostruko brže","ne teče","teče samo za novčanu kaznu"], correct: 2 },
      { id: "z12sig", question: "Sigurnosna mjera ne može se izvršiti kad od pravomoćnosti presude protekne:", options: ["jednako vrijeme kao što je izrečena mjera","dvostruko vrijeme od vremena izricanja","pet godina od pravomoćnosti presude","deset godina od pravomoćnosti presude"], correct: 1 },
      { id: "z13pre", question: "Oduzimanje predmeta zastarijeva po proteku:", options: ["pet godina od pravomoćnosti presude","dvije godine od pravomoćnosti presude","deset godina od počinjenja djela","ne zastarijeva uopće"], correct: 0 }
    ],
    fillBlanks: [
      { id: "zf1pro", sentence: "Rok zastare kaznenog progona ovisi o _______ kazni za djelo.", answer: "propisanoj", hint: "Odnosi se na zakonski okvir, ne na presudu." },
      { id: "zf2izr", sentence: "Rok zastare izvršenja kazne ovisi o _______ kazni.", answer: "izrečenoj", hint: "Odnosi se na presudu." },
      { id: "zf3dvi", sentence: "Ako je prije proteka roka donesena prvostupanjska presuda, zastara se produljuje za _______ godine.", answer: "dvije", hint: "Broj kojim se računa vrijeme drugostupanjskog postupka." },
      { id: "zf4pun", sentence: "Kod djela na štetu djeteta zastara počinje teći od _______ žrtve.", answer: "punoljetnosti", hint: "Navršenih 18 godina." },
      { id: "zf5mir", sentence: "Razdoblje u kojem zastara ne teče jer se progon prema zakonu ne može poduzeti zove se _______ zastare.", answer: "mirovanje", hint: "Zastarni rok se produljuje za to vrijeme." },
      { id: "zf6dvo", sentence: "Sigurnosne mjere ne mogu se izvršiti kad protekne _______ vrijeme od vremena na koje su izrečene.", answer: "dvostruko", hint: "Umnožak broja dva." },
      { id: "zf7ime", sentence: "Izvršenje sigurnosnih mjera izrečenih doživotno i oduzimanje imovinske _______ ne zastarijeva.", answer: "koristi", hint: "Ostvarena protupravnom radnjom." }
    ],
    learn: {
      id: "zl8as1",
      title: "Zastara kaznenog progona i izvršenja",
      content: `<h3>Pojam i opravdanje zastare</h3>
<p><strong>Zastara</strong> je opći institut kaznenog prava zbog kojeg se kazneno zakonodavstvo ne može primijeniti kad protekne određeno vrijeme od počinjenog djela, izrečene kazne ili određivanja druge sankcije. Protekom zakonom određenog vremena <em>država gubi pravo</em> pokrenuti kazneni postupak i izreći sankciju počinitelju, odnosno izvršiti već izrečenu sankciju. Zastara je uređena u Glavi VII. Općeg dijela (<em>čl. 81.–86.</em>).</p>
<p>Dvije su temeljne vrste: <strong>zastara kaznenog progona</strong> i <strong>zastara izvršenja kaznenopravnih sankcija</strong> (kazne, sigurnosnih mjera, oduzimanja).</p>
<ul>
  <li><strong>Argumenti protiv zastare:</strong> pravo žrtve, interesi pravde, mogućnost da počinitelji svojim aktivnostima otežaju ili onemoguće progon ili izvršenje.</li>
  <li><strong>Argumenti za zastaru:</strong> nemogućnost ostvarenja svrhe kažnjavanja nakon dugog vremena te razlozi pravne sigurnosti (otežano prikupljanje dokaza, nepouzdani iskazi svjedoka).</li>
</ul>

<h3>Zastara kaznenog progona</h3>
<p><strong>Rokovi</strong> (<em>čl. 81. st. 1.</em>) ovise o <strong>propisanoj kazni</strong>, tj. o najvišoj kazni koja se za djelo može izreći:</p>
<table>
  <thead><tr><th>Za djela za koja se može izreći</th><th>Zastara progona</th></tr></thead>
  <tbody>
    <tr><td>kazna dugotrajnog zatvora i kazna zatvora dulja od 15 godina</td><td><strong>40 godina</strong></td></tr>
    <tr><td>kazna zatvora dulja od 10 godina</td><td><strong>25 godina</strong></td></tr>
    <tr><td>kazna zatvora dulja od 5 godina</td><td><strong>20 godina</strong></td></tr>
    <tr><td>kazna zatvora dulja od 3 godine</td><td><strong>15 godina</strong></td></tr>
    <tr><td>kazna zatvora dulja od jedne godine</td><td><strong>10 godina</strong></td></tr>
    <tr><td>ostala kaznena djela</td><td><strong>6 godina</strong></td></tr>
  </tbody>
</table>
<p>⚠️ Mjerodavna je <em>gornja granica</em> propisane kazne. Djelo za koje je propisano „od jedne do deset godina“ može se kazniti do deset godina, dakle kaznom dužom od pet, ali ne dužom od deset godina: zastarijeva za <strong>20 godina</strong>. Djelo s propisanom kaznom „do pet godina“ zastarijeva za <strong>15 godina</strong> (duža od tri, ali ne duža od pet).</p>
<p><strong>Djela koja ne zastarijevaju</strong> (<em>čl. 81. st. 2.</em>): genocid (čl. 88.), zločin agresije (čl. 89.), zločin protiv čovječnosti (čl. 90.), ratni zločin (čl. 91.), terorizam (čl. 97. st. 4.), trgovanje ljudima (čl. 106. st. 5.), teško ubojstvo (čl. 111.), teško ubojstvo ženske osobe (čl. 111.a), teška kaznena djela spolnog zlostavljanja i iskorištavanja djeteta (čl. 166.), ubojstvo osobe pod međunarodnom zaštitom (čl. 352.) te druga djela koja ne zastarijevaju prema Ustavu ili međunarodnom pravu.</p>
<p><strong>Produljenje:</strong> ako je prije proteka roka donesena prvostupanjska presuda, zastara se produljuje za <strong>dvije godine</strong> (<em>čl. 81. st. 3.</em>). Smisao: sud je slučaj ipak riješio prije zastare pa se drugostupanjskom sudu daje vrijeme za pravomoćnu odluku.</p>

<h3>Tijek zastare kaznenog progona (čl. 82.)</h3>
<ul>
  <li><strong>Početak:</strong> danom počinjenja djela. Ako posljedica koja je obilježje djela nastupi kasnije, zastara teče od tog trenutka (<em>st. 1.</em>).</li>
  <li><strong>Mirovanje:</strong> zastara ne teče za vrijeme za koje se prema zakonu progon ne može poduzeti ili nastaviti (<em>st. 2.</em>), npr. zbog zastupničkog imuniteta. Razlog mirovanja mora biti propisan zakonom, a zastarni rok se produljuje za onoliko vremena koliko je zastara mirovala.</li>
  <li><strong>Djela na štetu djeteta:</strong> za popisana djela (npr. ubojstvo, teška tjelesna ozljeda, spolna zlouporaba djeteta, iskorištavanje djece za pornografiju, trgovanje ljudima — <em>st. 3.</em>, popis je taksativan) zastara počinje teći od <strong>punoljetnosti žrtve</strong>.</li>
</ul>

<h3>Zastara izvršenja kazne</h3>
<p><strong>Rokovi</strong> (<em>čl. 83. st. 1.</em>) računaju se od pravomoćne presude, a mjerilo je <strong>izrečena kazna</strong>:</p>
<ul>
  <li>40 godina od izrečene kazne dugotrajnog zatvora,</li>
  <li>25 godina od izrečene kazne zatvora duljeg od deset godina,</li>
  <li>20 godina — duljeg od pet godina,</li>
  <li>15 godina — duljeg od tri godine,</li>
  <li>10 godina — duljeg od jedne godine,</li>
  <li>6 godina od izrečene kazne zatvora do jedne godine, odnosno <strong>novčane kazne</strong> kao glavne ili sporedne kazne.</li>
</ul>
<p>⚠️ Granica „do jedne godine“ je <em>uključivo</em>: kazna od točno jedne godine zastarijeva za 6 godina, a već kazna od jedne godine i jednog mjeseca za 10 godina.</p>
<p><strong>Ne zastarijeva</strong> izvršenje kazni izrečenih za nezastariva djela (<em>čl. 83. st. 2.</em>) — isti popis kao kod zastare progona.</p>
<p><strong>Tijek</strong> (<em>čl. 84.</em>): zastara počinje teći danom pravomoćnosti presude; kod kazne iz opozvane uvjetne osude danom pravomoćnosti presude o opozivu. Ne teče dok se izvršenje prema zakonu ne može započeti ili nastaviti (mirovanje) niti <strong>za vrijeme izdržavanja kazne</strong>; u slučaju bijega počinje teći ponovno.</p>

<h3>Zastara izvršenja sigurnosnih mjera, oduzimanja imovinske koristi i predmeta (čl. 85.)</h3>
<ul>
  <li><strong>Sigurnosne mjere:</strong> ne mogu se izvršiti kad od pravomoćnosti presude protekne <strong>dvostruko vrijeme</strong> od vremena na koje su izrečene (<em>st. 1.</em>).</li>
  <li><strong>Mjere iz čl. 68., 69. i 70.</strong> (obvezno psihijatrijsko liječenje, obvezno liječenje od ovisnosti, obvezan psihosocijalni tretman) ne mogu se izvršiti kad nastupi zastara izvršenja kazne uz koju su izrečene, odnosno kad protekne vrijeme provjeravanja iz uvjetne osude (<em>st. 2.</em>).</li>
  <li><strong>Oduzimanje predmeta</strong> zastarijeva po proteku <strong>pet godina</strong> od pravomoćnosti presude (<em>st. 3.</em>).</li>
  <li><strong>Ne zastarijeva</strong> izvršenje sigurnosnih mjera izrečenih doživotno i oduzimanje imovinske koristi (<em>st. 4.</em>).</li>
  <li>Zastara ne teče za vrijeme za koje se izvršenje mjere prema zakonu ne može započeti ili nastaviti (<em>st. 5.</em>).</li>
</ul>

<h3>Primjena rokova zastare (čl. 86.)</h3>
<p>Ako se prije nastupa zastare kaznenog progona ili izvršenja kazne <strong>promijeni rok zastare</strong>, primijenit će se <strong>zastarni rokovi novog zakona</strong>. To je izuzetak od načela blažeg zakona: načelo zakonitosti odnosi se na propisanu kaznu (ona se određuje prema zakonu iz vremena počinjenja ili blažem), a novi zakon primjenjuje se na zastaru jer ona još nije nastupila.</p>

<h3>Usporedba</h3>
<table>
  <thead><tr><th></th><th>Progon (čl. 81.–82.)</th><th>Izvršenje kazne (čl. 83.–84.)</th></tr></thead>
  <tbody>
    <tr><td>Mjerilo</td><td>propisana kazna</td><td>izrečena kazna</td></tr>
    <tr><td>Početak</td><td>dan počinjenja (ili nastupa posljedice)</td><td>pravomoćnost presude</td></tr>
    <tr><td>Rokovi</td><td>40 / 25 / 20 / 15 / 10 / 6 godina</td><td>isti brojevi; 6 godina i za novčanu kaznu</td></tr>
    <tr><td>Produljenje</td><td>+2 godine nakon prvostupanjske presude; mirovanje</td><td>mirovanje; ne teče za vrijeme izdržavanja kazne</td></tr>
  </tbody>
</table>`
    }
  },

  pojamRadnja: {
    id: "s9cat0",
    name: "Pojam kaznenog djela i radnja",
    icon: "fa-gavel",
    color: "#15803d",
    flashcards: [
      { id: "s9c01a", question: "Što je kazneno djelo u formalnom smislu?", answer: "Radnja kojom se ostvaruje biće kaznenog djela, koja je protupravna i skrivljena.", explanation: "Formula: kazneno djelo = radnja + biće + protupravnost + krivnja. Nedostaje li jedan element, nema kaznenog djela (vidi i čl. 4. — nema kazne bez krivnje)." },
      { id: "s9c02a", question: "Što je kazneno djelo u materijalnom smislu?", answer: "Ponašanje čovjeka kojim se povređuju osobito vrijedna pravna dobra.", explanation: "Materijalni pojam kaže ZAŠTO nešto jest kazneno djelo (sadržaj), formalni KAKO se utvrđuje (pretpostavke kažnjivosti). Uz njega idu supsidijarnost i fragmentarnost." },
      { id: "s9c03a", question: "Što znače supsidijarnost i fragmentarnost kaznenog prava?", answer: "Supsidijarnost: kazneno pravo je ultima ratio, posljednje sredstvo društva. Fragmentarnost: štite se samo osobito vrijedna pravna dobra.", explanation: "Kao najteži oblik državne prisile, kazneno pravo ne smije intervenirati gdje dostaju blaža sredstva, a ne štiti sva dobra, nego samo ona najvažnija." },
      { id: "s9c04a", question: "Zašto je radnja viši rodni pojam kaznenog djela?", answer: "Jer povezuje sve oblike ljudske aktivnosti (činjenje, nečinjenje, namjerne i nehajne radnje), a na nju se nadovezuju ostali elementi.", explanation: "Radnja služi i za određivanje vremena i mjesta počinjenja (čl. 8. i 9.): djelo je počinjeno kad je počinitelj radio ili bio dužan raditi, bez obzira na nastup posljedice." },
      { id: "s9c05a", question: "Kako glasi definicija radnje u kaznenom pravu?", answer: "Voljno ponašanje čovjeka koje ima vanjsku manifestaciju i dovodi do promjene u vanjskom svijetu.", explanation: "Volja je bitna samo kao pokretač (voljni impuls); njezin sadržaj (namjera, nehaj) razmatra se tek kod krivnje i kasnijih elemenata." },
      { id: "s9c06a", question: "Što je negativna funkcija pojma radnje?", answer: "Iz kaznenog prava isključuje ono što nije ljudska radnja: misli, refleksne pokrete, pokrete u nesvijesti, apsolutnu silu, procese u prirodi.", explanation: "Pet skupina: (1) fizikalni i kemijski procesi i ponašanje životinja, (2) neizražene misli i osobine, (3) pokreti bez veze s voljom (san), (4) vis absoluta, (5) refleksi." },
      { id: "s9c07a", question: "Što tvrdi naturalistička (kauzalna) teorija radnje?", answer: "Radnja je svako voljno ponašanje koje dovodi do promjene u vanjskom svijetu; sadržaj volje nije bitan, bitan je samo voljni impuls.", explanation: "Prednost: isključuje ponašanja bez volje. Mana: ne objašnjava u čemu se sastoji radnja kod nečinjenja." },
      { id: "s9c08a", question: "Što tvrdi finalna teorija radnje?", answer: "Radnja je izvršenje ciljane djelatnosti, finalno djelovanje u dva stadija: postavljanje cilja i njegovo ostvarenje u vanjskom svijetu.", explanation: "Sadržaj volje (cilj) ulazi već u pojam radnje, za razliku od kauzalne teorije." },
      { id: "s9c09a", question: "Što tvrde socijalna i personalna teorija radnje?", answer: "Socijalna: radnja je socijalno relevantno ljudsko ponašanje. Personalna: radnja je očitovanje ličnosti, ono što se može pripisati čovjeku.", explanation: "Obje obuhvaćaju i činjenje i nečinjenje jedinstvenim pojmom; personalna uvodi vrijednosne (normativne) kriterije." },
      { id: "s9c10a", question: "Po čemu se razlikuju vis absoluta i vis compulsiva?", answer: "Vis absoluta je sila protiv koje je otpor nemoguć (nema radnje). Vis compulsiva je sila ili prijetnja kojoj se može oduprijeti (radnja postoji).", explanation: "Kod kompulzivne sile postoji mogućnost izbora: učiniti traženo ili trpjeti zlo; to je pitanje ispričavajućih razloga, ne nepostojanja radnje." },
      { id: "s9c11a", question: "Kako se kazneno djelo može počiniti (čl. 20. st. 1.)?", answer: "Činjenjem ili nečinjenjem.", explanation: "Činjenje: aktivno djelovanje, povreda zabranjujuće (prohibitivne) norme, komisivni delikti. Nečinjenje: pasivno ponašanje, povreda naređujuće (imperativne) norme, omisivni delikti." },
      { id: "s9c12a", question: "Što je nečinjenje i što ograničava odgovornost za njega?", answer: "Nije svako pasivno držanje, nego propuštanje aktivnog ponašanja koje je počinitelj bio dužan poduzeti. Granica: ultra posse nemo tenetur.", explanation: "Nitko ne odgovara za ono što je iznad njegovih mogućnosti: potrebna je sposobnost za radnju, opća (svi) i individualna (konkretna osoba u konkretnoj situaciji)." },
      { id: "s9c13a", question: "Kako se razvrstava djelo koje ima elemente i činjenja i nečinjenja?", answer: "Po kriteriju kauzaliteta: djelo je počinjeno činjenjem ako je posljedica prouzročena aktivnom radnjom; nečinjenje samo ako ona nije protupravna ili skrivljena.", explanation: "Prednost se daje činjenju." },
      { id: "s9c14a", question: "Što su prava kaznena djela nečinjenja i koji su primjeri?", answer: "Djela koja se mogu počiniti samo nečinjenjem: čl. 123. (nepružanje pomoći), 124., 183., 301. i 302.", explanation: "Većina nema posljedice u zakonskom opisu. Kazne po KZ-u: čl. 123. st. 1. do 1 god. (st. 2. do 3 god.), čl. 124. do 3 god., čl. 183. do 3 god., čl. 301. st. 1. do 1 god., čl. 302. st. 1. do 3 god." },
      { id: "s9c15a", question: "Što su neprava kaznena djela nečinjenja?", answer: "Djela koja se mogu počiniti i činjenjem i nečinjenjem: zakonski regulirana (npr. čl. 291. st. 1.) i zakonski neregulirana (npr. čl. 110.).", explanation: "Regulirana: nečinjenje je u opisu izričito navedeno (ne obavi dužnost). Neregulirana: opis sadrži samo činjenje (ubojstvo), pa odgovornost za nečinjenje proizlazi iz čl. 20. st. 2." },
      { id: "s9c16a", question: "Koji su uvjeti odgovornosti za nepravo nečinjenje (čl. 20. st. 2.)?", answer: "Počinitelj je pravno obvezan spriječiti posljedicu (garantna dužnost) i propuštanje je po djelovanju i značenju jednako počinjenju činjenjem.", explanation: "Klauzula jednake vrijednosti: za nju je nužna garantna dužnost. Ne vrijedi za djela koja se mogu počiniti samo nečinjenjem." },
      { id: "s9c17a", question: "Tko je garant i koje skupine garantnih dužnosti postoje?", answer: "Garant je osoba pravno obvezna spriječiti posljedicu. Dužnosti: skrb o pravnom dobru i nadzor nad izvorima opasnosti.", explanation: "Skrb: članovi obitelji, dobrovoljno preuzeta skrb, imovinski interesi. Nadzor: opasne stvari, treće osobe, prethodna opasna radnja (ingerencija)." },
      { id: "s9c18a", question: "Kada nečinjenje nije jednako činjenju unatoč garantnoj dužnosti?", answer: "Kod djela s posebnim načinom počinjenja: npr. teško ubojstvo na okrutan način (čl. 111.) nečinjenjem se u pravilu ne ostvaruje.", explanation: "Garantna dužnost je nužna, ali ne i dovoljna: nečinjenje mora i po značenju odgovarati modalitetu radnje koji zakon traži." },
      { id: "s9c19a", question: "Što propisuje čl. 20. st. 3. o kažnjavanju za nečinjenje?", answer: "Počinitelj koji je djelo počinio nečinjenjem može se blaže kazniti (fakultativno), osim kod djela koje se može počiniti samo nečinjenjem.", explanation: "Praktično značenje razlikovanja pravih i nepravih djela: ublažavanje je moguće samo kod nepravih djela nečinjenja." },
      { id: "s9c20a", question: "Koje su kazne za neprava djela nečinjenja iz primjera u skripti?", answer: "Ubojstvo (čl. 110.): najmanje 5 god. Teško ubojstvo (čl. 111.): najmanje 10 god. ili dugotrajni. Zlouporaba položaja (čl. 291. st. 1.): 6 mj. do 5 god.", explanation: "Ubojstvo nečinjenjem (npr. majka ne hrani dijete) kažnjava se po čl. 110., uz mogućnost ublažavanja iz čl. 20. st. 3." }
    ],
    quiz: [
      { id: "s9q01a", question: "Kazneno djelo u formalnom smislu je:", options: ["radnja koja ostvaruje biće djela, protupravna i skrivljena","svako ponašanje kojim se povređuje bilo koje pravno dobro pojedinca","protupravno ponašanje neovisno o tome je li ono i skrivljeno","ponašanje koje društvo općenito smatra moralno neprihvatljivim"], correct: 0 },
      { id: "s9q02a", question: "Fragmentarnost kaznenog prava znači da:", options: ["kazneno pravo ne štiti niti jedno pravno dobro u cijelosti","kazneno pravo intervenira tek kad sva ostala sredstva zakažu","se štite samo osobito vrijedna pravna dobra","se svako pravno dobro štiti jednako strogom kaznom"], correct: 2 },
      { id: "s9q03a", question: "Koji je od navedenih događaja radnja u kaznenopravnom smislu?", options: ["pokret u snu koji uopće nije povezan s voljom osobe","refleksni pokret zbog iznenadnog i jakog tjelesnog bola","pokret tijela izazvan apsolutnom silom druge osobe","voljno ponašanje pod prijetnjom (vis compulsiva)"], correct: 3 },
      { id: "s9q04a", question: "Za finalnu teoriju radnje bitno je da radnja:", options: ["bude samo voljni impuls bez ikakvog sadržaja volje","bude ciljana djelatnost, finalno djelovanje","bude očitovanje ličnosti samog počinitelja djela","bude socijalno relevantno ljudsko ponašanje"], correct: 1 },
      { id: "s9q05a", question: "Nečinjenje u kaznenopravnom smislu je:", options: ["svako pasivno držanje počinitelja u opasnoj situaciji","svako propuštanje prijavljivanja kaznenog djela vlastima","ponašanje potpuno bez ikakve vanjske manifestacije","propuštanje radnje koju je počinitelj bio dužan poduzeti"], correct: 3 },
      { id: "s9q06a", question: "Prema čl. 20. st. 3. KZ-a, počinitelj koji je djelo počinio nečinjenjem:", options: ["mora se blaže kazniti kod svakog kaznenog djela bez iznimke","ne može se kazniti ako nije postupao s namjerom","kažnjava se jednako kao da je djelo počinio činjenjem","može se blaže kazniti, osim kod djela samo nečinjenja"], correct: 3 },
      { id: "s9q07a", question: "Koje je od navedenih djela PRAVO kazneno djelo nečinjenja?", options: ["ubojstvo (čl. 110.) počinjeno nečinjenjem garanta","nepružanje pomoći u životnoj opasnosti (čl. 123.)","teško ubojstvo (čl. 111.) počinjeno nečinjenjem garanta","krađa (čl. 228.) počinjena nečinjenjem garanta"], correct: 1 },
      { id: "s9q08a", question: "Za koje nečinjenje odgovara garant prema čl. 20. st. 2.?", options: ["za posljedicu koju je bio pravno obvezan spriječiti","za svako propuštanje, neovisno o vezi s pravnim dobrom","samo za propuste prema članovima svoje obitelji","samo za propuste učinjene tijekom službene dužnosti"], correct: 0 },
      { id: "s9q09a", question: "Koja je od navedenih dužnosti garantna dužnost nadzora nad izvorom opasnosti?", options: ["skrb o malodobnom djetetu iz zajedničkog kućanstva","dobrovoljno preuzeta skrb o bolesnoj osobi u kući","nadzor nad opasnom životinjom koju počinitelj drži","skrb o imovinskim interesima druge osobe u poslu"], correct: 2 },
      { id: "s9q10a", question: "Skretničar propusti postaviti skretnicu i izazove sudar vlakova. To je:", options: ["činjenje, jer je posljedica izrazito teška","činjenje, povreda zabranjujuće norme","nečinjenje, povreda naređujuće norme","radnja bez ikakve vanjske manifestacije"], correct: 2 },
      { id: "s9q11a", question: "Čl. 20. st. 2. KZ-a (klauzula jednake vrijednosti) traži da je propuštanje:", options: ["po djelovanju i značenju jednako počinjenju činjenjem","po težini posljedice jednako teško kao i svako činjenje","po namjeri počinitelja jednako kao i kod činjenja djela","po propisanoj kazni jednako kao i kod činjenja djela"], correct: 0 }
    ],
    fillBlanks: [
      { id: "s9f01a", sentence: "Načelo supsidijarnosti znači da je kazneno pravo uvijek _______ societatis.", answer: "ultima ratio", hint: "Latinski izraz." },
      { id: "s9f02a", sentence: "Radnja je voljno ponašanje čovjeka koje ima _______ manifestaciju.", answer: "vanjsku", hint: "Misli same ne dostaju." },
      { id: "s9f03a", sentence: "Pokret izazvan silom kojoj se ne može oduprijeti, tzv. _______, nije radnja.", answer: "vis absoluta", hint: "Latinski naziv." },
      { id: "s9f04a", sentence: "Kaznena djela nepružanja pomoći (čl. 123.) ubrajaju se u _______ kaznena djela nečinjenja.", answer: "prava", hint: "Za razliku od nepravih." },
      { id: "s9f05a", sentence: "Osoba koja je pravno obvezna spriječiti nastupanje zakonom opisane posljedice naziva se _______.", answer: "garant", hint: "Kod nepravih djela nečinjenja odgovara samo ona." },
      { id: "s9f06a", sentence: "Dvije skupine garantnih dužnosti su dužnost skrbi o pravnom dobru i dužnost nadzora nad izvorima _______.", answer: "opasnosti", hint: "Npr. opasne stvari, treće osobe." },
      { id: "s9f07a", sentence: "Uvjet da propuštanje po djelovanju i značenju odgovara počinjenju djela činjenjem naziva se klauzula _______.", answer: "jednake vrijednosti", hint: "Čl. 20. st. 2." },
      { id: "s9f08a", sentence: "Djelo koje ima elemente činjenja i nečinjenja razvrstava se po kriteriju _______.", answer: "kauzaliteta", hint: "Pita se što je prouzročilo posljedicu." }
    ],
    learn: {
      id: "s9l00a",
      title: "Pojam kaznenog djela i radnja",
      content: `<h3>Pojam kaznenog djela</h3>
<p>Kazneno djelo može se shvatiti na dva načina. <strong>Materijalni pojam</strong> odgovara na pitanje zašto je neko ponašanje kazneno djelo: to je ponašanje čovjeka kojim se povređuju <strong>osobito vrijedna pravna dobra</strong>. Uz njega idu dva načela: <strong>supsidijarnost</strong> (kazneno pravo je najteži oblik državne prisile, pa je uvijek <em>ultima ratio societatis</em>, posljednje sredstvo društva) i <strong>fragmentarnost</strong> (ne štite se sva, nego samo osobito vrijedna pravna dobra).</p>
<p><strong>Formalni pojam</strong> obuhvaća pravne pretpostavke kažnjivosti svojstvene svim kaznenim djelima. Kazneno djelo u formalnom smislu je <strong>radnja kojom se ostvaruje biće kaznenog djela, koja je protupravna i skrivljena</strong>. Dakle:</p>
<p><strong>kazneno djelo = radnja + biće kaznenog djela + protupravnost + krivnja</strong></p>
<p>Nedostaje li samo jedan element, nema kaznenog djela. U skladu s tim čl. 4. KZ-a (načelo krivnje) određuje da nitko ne može biti kažnjen ako nije kriv za počinjeno kazneno djelo. U ovoj lekciji obrađujemo prvi element, <em>radnju</em>; biće je tema sljedeće lekcije, a protupravnost i krivnja pripadaju završnom dijelu gradiva.</p>

<h3>Radnja</h3>
<p>Radnja je <strong>viši rodni pojam</strong> (<em>genus proximum</em>) na koji se nadovezuju svi ostali elementi. Povezuje različite oblike ljudske aktivnosti: činjenje i nečinjenje, namjerne i nehajne radnje. Ima tri zadaće:</p>
<ul>
<li><strong>pozitivna</strong> — povezuje sve oblike ponašanja u jedinstven temelj kaznenog djela,</li>
<li><strong>negativna</strong> — isključuje iz kaznenog prava ono što nije ljudska radnja,</li>
<li><strong>određivanje vremena i mjesta počinjenja</strong> — prema čl. 8. djelo je počinjeno kad je počinitelj poduzeo radnju ili bio dužan poduzeti radnju, bez obzira na to kad je nastupila posljedica; čl. 9. isto vrijedi za mjesto.</li>
</ul>
<p>Radnjom se smatra <strong>voljno ponašanje čovjeka koje ima vanjsku manifestaciju</strong> i dovodi do promjene u vanjskom svijetu. Volja je pritom važna samo kao pokretač (voljni impuls); njezin sadržaj razmatra se tek kod kasnijih elemenata.</p>

<h3>Negativna funkcija: što nije radnja</h3>
<ol>
<li>kemijski i fizikalni procesi te ponašanje životinja (osim ako ih je pokrenuo čovjek),</li>
<li>sve što prethodi radnji: misli koje se nisu očitovale, osobine, uvjerenja, osjećaji,</li>
<li>pokreti bez veze s voljom (u besvjesnom stanju): pokreti u snu, iznimno teška opijenost,</li>
<li>tjelesni pokreti izazvani <strong>apsolutnom silom</strong> (<em>vis absoluta</em>),</li>
<li><strong>refleksni pokreti</strong> — izravan odgovor živčanog sustava bez posredovanja svijesti.</li>
</ol>
<p><em>Vis absoluta</em> je sila protiv koje je fizički otpor nemoguć, pa osoba nema mogućnost voljnog nadzora nad pokretima — radnje nema. <em>Vis compulsiva</em> (kompulzivna, psihološka sila, prijetnja) je sila kojoj se počinitelj može oduprijeti: osoba može učiniti što se traži ili trpjeti zlo. Radnja ovdje <strong>postoji</strong>, jer postoji mogućnost izbora; pitanje se rješava kasnije, kod ispričavajućih razloga.</p>

<h3>Teorije o radnji</h3>
<table>
<tr><th>Teorija</th><th>Bit</th><th>Ocjena</th></tr>
<tr><td>pretklasična</td><td>jedinstvo htijenja i činjenja; radnja nije događaj koji nije rezultat voljne aktivnosti</td><td>polazište kasnijih teorija</td></tr>
<tr><td>naturalistička (kauzalna)</td><td>svako voljno ponašanje koje mijenja vanjski svijet; važan samo voljni impuls, ne sadržaj volje</td><td>isključuje ponašanja bez volje; ne objašnjava nečinjenje</td></tr>
<tr><td>finalna</td><td>izvršenje ciljane djelatnosti u dva stadija: postavljanje cilja i ostvarenje u vanjskom svijetu</td><td>sadržaj volje već u pojmu radnje</td></tr>
<tr><td>socijalna</td><td>socijalno relevantno ljudsko ponašanje</td><td>obuhvaća i činjenje i nečinjenje</td></tr>
<tr><td>personalna</td><td>očitovanje ličnosti, ono što se može pripisati čovjeku kao duševno-duhovnom središtu djelovanja</td><td>napredak prema naturalističkoj i finalnoj; uvodi normativne kriterije</td></tr>
</table>

<h3>Oblici radnje: činjenje i nečinjenje (čl. 20. st. 1.)</h3>
<p>Kazneno djelo može se počiniti <strong>činjenjem ili nečinjenjem</strong>.</p>
<ul>
<li><strong>Činjenje</strong> — aktivno djelovanje počinitelja (npr. pucanje iz puške kod ubojstva). Povređuje se <em>zabranjujuća (prohibitivna)</em> norma; to su komisivni delikti (<em>delicta commissiva</em>). Većina kaznenih djela su djela činjenja.</li>
<li><strong>Nečinjenje</strong> — pasivno ponašanje (npr. skretničar ne postavi skretnicu u pravilan položaj i izazove željezničku nesreću). Povređuje se <em>naređujuća (imperativna)</em> norma; to su omisivni delikti (<em>delicta omissiva</em>).</li>
</ul>
<p>U nečinjenje ne spada svako pasivno držanje, nego jedino propuštanje aktivnog ponašanja koje je počinitelj bio dužan poduzeti. Vrijedi <em>ultra posse nemo tenetur</em>: ni od koga se ne može zahtijevati ono što je iznad njegovih mogućnosti, pa je nečinjenje moguće samo ako je počinitelj imao <strong>sposobnost za radnju</strong> — opću (imaju je svi) i individualnu (konkretna osoba u konkretnoj situaciji).</p>
<p>Kako razvrstati djela koja imaju elemente i činjenja i nečinjenja? Prema <strong>kriteriju kauzaliteta</strong>: djelo je počinjeno činjenjem ako je posljedica prouzročena aktivnom radnjom. Odgovornost za nečinjenje dolazi u obzir samo ako aktivna radnja nije protupravna ili nije skrivljena; u suprotnom prednost se daje činjenju.</p>

<h3>Prava i neprava kaznena djela nečinjenja</h3>
<table>
<tr><th></th><th>Prava</th><th>Neprava</th></tr>
<tr><td>način počinjenja</td><td>mogu se počiniti samo nečinjenjem</td><td>mogu se počiniti činjenjem i nečinjenjem</td></tr>
<tr><td>posljedica u opisu</td><td>većinom nema</td><td>zakonom opisana posljedica</td></tr>
<tr><td>podvrste</td><td>—</td><td>zakonski regulirana (nečinjenje izričito u opisu, npr. čl. 291. st. 1.) i zakonski neregulirana (opis sadrži samo činjenje, npr. čl. 110.)</td></tr>
<tr><td>garantna dužnost</td><td>nije potrebna</td><td>potrebna</td></tr>
<tr><td>blaže kažnjavanje (čl. 20. st. 3.)</td><td>nije moguće</td><td>moguće, fakultativno</td></tr>
</table>
<p>Primjeri pravih djela: nepružanje pomoći (čl. 123. — st. 1. do jedne godine, st. 2. za opasnost koju je sam prouzročio do tri godine), napuštanje nemoćne osobe (čl. 124. — do tri godine), nepružanje medicinske pomoći u hitnim stanjima (čl. 183. — do tri godine), neprijavljivanje pripremanja kaznenog djela (čl. 301. — st. 1. do jedne godine, st. 2. do tri godine) i neprijavljivanje počinjenog kaznenog djela (čl. 302. — st. 1. do tri godine). Primjeri nepravih djela: ubojstvo (čl. 110. — najmanje pet godina) i zlouporaba položaja i ovlasti, koja izričito navodi i „ne obavi dužnost" (čl. 291. st. 1. — od šest mjeseci do pet godina). Teško ubojstvo (čl. 111.) kažnjava se najmanje deset godina zatvora ili dugotrajnim zatvorom.</p>

<h3>Čl. 20. st. 2.: odgovornost za nečinjenje i garantne dužnosti</h3>
<p>Kod nepravih djela za posljedicu ne odgovara svatko, nego samo <strong>garant</strong> — osoba koja je <strong>pravno obvezna spriječiti</strong> nastupanje zakonom opisane posljedice. Uvjeti iz čl. 20. st. 2.: (1) pravna obveza sprječavanja posljedice i (2) propuštanje je po djelovanju i značenju <strong>jednako počinjenju činjenjem</strong> (<em>klauzula jednake vrijednosti</em>). Veza je ovakva: odgovornost za nečinjenje traži jednakovrijednost nečinjenja i činjenja, a ta jednakovrijednost traži garantnu dužnost.</p>
<p>Garantna dužnost proizlazi iz odnosa osobe prema određenom pravnom dobru. Prema funkcionalnoj teoriji pravnih dužnosti postoje dvije skupine:</p>
<ul>
<li><strong>dužnost skrbi o pravnom dobru</strong> — skrb o članovima obitelji, dobrovoljno preuzimanje skrbi, skrb o imovinskim interesima,</li>
<li><strong>dužnost nadzora nad izvorima opasnosti</strong> — nadzor nad opasnim stvarima u vlasništvu počinitelja, nadzor nad trećim osobama, nadzor na temelju prethodne opasne radnje.</li>
</ul>
<p>Čak i uz garantnu dužnost nečinjenje ponekad nije jednako činjenju: kod djela s posebnim modalitetom radnje (npr. ubojstvo koje prelazi u teško ubojstvo ako je počinjeno <em>na okrutan način</em>, čl. 111.) propust ne mora odgovarati tom načinu. Doseg garantnih dužnosti ograničen je na neprava djela nečinjenja — kod pravih djela zakon sam određuje tko i što mora učiniti.</p>

<h3>Čl. 20. st. 3.: blaže kažnjavanje</h3>
<p>Počinitelj koji je djelo počinio nečinjenjem <strong>može se blaže kazniti</strong> (fakultativno), osim ako se radi o djelu koje se može počiniti samo nečinjenjem. To je jedino praktično značenje razlikovanja pravih i nepravih djela uz pitanje garantne dužnosti.</p>
<p><em>Pointer:</em> biće kaznenog djela, klasifikacije djela i uzročnost obrađeni su u sljedećoj lekciji; protupravnost i krivnja u završnom dijelu.</p>`
    }
  },

  biceUzrocnost: {
    id: "sacat0",
    name: "Biće kaznenog djela, uzročnost i objektivno uračunavanje",
    icon: "fa-diagram-project",
    color: "#6d28d9",
    flashcards: [
      { id: "sac01a", question: "Što je biće kaznenog djela?", answer: "Skup obilježja određenog kaznenog djela; izražava u čemu se sastoji zabranjeno ponašanje i po čemu se djelo razlikuje od drugih.", explanation: "Biće je povezano sa zakonskim opisom, ali nije isto što i on. Biće je element kaznenog djela (uz radnju, protupravnost i krivnju)." },
      { id: "sac02a", question: "Što je sustavna funkcija bića kaznenog djela?", answer: "Pokazuje što je tipično za pojedino djelo. Ostvarenje bića ne znači da je djelo i počinjeno: protupravnost ili krivnja mogu biti isključene.", explanation: "Biće je tek prvi sloj ocjene: počinitelj je ostvario ono što je tipično za djelo, ali još nije utvrđeno da je kažnjiv." },
      { id: "sac03a", question: "Što je garantivna funkcija bića i s kojim je načelom povezana?", answer: "Jamči da kažnjavanje ne ovisi o samovolji sudaca, nego je ograničeno zakonom. Povezana je s načelom zakonitosti (čl. 2.).", explanation: "Kroz zakonski opis ostvaruje se načelo zakonitosti: radnja mora biti unaprijed opisana u zakonu kao kazneno djelo." },
      { id: "sac04a", question: "Koja je funkcija bića u odnosu na namjeru i zabludu?", answer: "Određuje kojih okolnosti počinitelj mora biti svjestan da bi mu se pripisala namjera; neznanje o nekoj od njih je zabluda o biću (čl. 30.).", explanation: "Prema čl. 30. ne postupa s namjerom tko nije bio svjestan nekog zakonskog obilježja; otklonjiva zabluda vodi nehaju ako je on kažnjiv. Detalj: završni dio." },
      { id: "sac05a", question: "U kakvom su odnosu zakonski opis i biće djela?", answer: "Zakonski opis nije element djela. Širi je od bića ako sadrži objektivne uvjete kažnjivosti, a uži ako biće sadrži nepisana obilježja.", explanation: "Objektivni uvjeti kažnjivosti su pretpostavke kažnjivosti izvan svih elemenata djela, koje ne moraju biti obuhvaćene krivnjom." },
      { id: "sac06a", question: "Po čemu se razlikuju pravno dobro i objekt radnje?", answer: "Pravno dobro je apstraktna društvena vrijednost koju kazneno pravo štiti; objekt radnje je konkretan predmet na kojem se radnja poduzima.", explanation: "Npr. dobro: život; objekt radnje: konkretan čovjek. Poredak dobara vidi se po smještaju djela u KZ-u, a dobra su individualna i univerzalna." },
      { id: "sac07a", question: "Koja su objektivna, a koja subjektivna obilježja bića?", answer: "Objektivna: radnja, objekt radnje, posljedica, oznaka počinitelja. Subjektivna: izrazi poput „s ciljem“ ili „znajući“ koji traže poseban unutarnji odnos.", explanation: "Biće je jedinstvo objektivnih i subjektivnih obilježja. Posljedica je promjena u vanjskom svijetu koja povređuje zaštićeno pravno dobro." },
      { id: "sac08a", question: "Što su temeljna, kvalificirana i privilegirana kaznena djela?", answer: "Temeljni oblik ima osnovna obilježja. Kvalificirani dodaje obilježja koja ga čine težim (teža kazna), privilegirani ona koja ga čine lakšim (blaža kazna).", explanation: "Primjer: ubojstvo (čl. 110., najmanje 5 god.), teško ubojstvo (čl. 111., najmanje 10 god. ili dugotrajni), usmrćenje (čl. 112. st. 1., 1 do 10 god.)." },
      { id: "sac09a", question: "Što su materijalna, a što formalna kaznena djela?", answer: "Materijalna: biće je ostvareno nastupom posljedice odvojene od radnje (ubojstvo, krađa). Formalna: dovoljna je sama radnja (čl. 141.).", explanation: "Narušavanje nepovredivosti doma (čl. 141. st. 1.: do 1 god.) ostvareno je prodorom u tuđi dom, neovisno o daljnjoj posljedici." },
      { id: "sac11a", question: "Što su kaznena djela povrede, a što ugrožavanja (konkretna i apstraktna)?", answer: "Povreda: objekt se uništava ili oštećuje. Konkretno ugrožavanje: opasnost je sastojak bića. Apstraktno: opasno po iskustvu, opasnost nije u biću i sud je ne utvrđuje.", explanation: "Apstraktno ugrožavanje pomiče zaštitu u vrlo rani stadij (npr. nadriliječništvo, čl. 184. st. 1.: do 1 god.). Ugrožavanja se razlikuju od povreda po intenzitetu utjecaja na objekt radnje." },
      { id: "sac12a", question: "Po čemu se razlikuju trajna kaznena djela i kaznena djela stanja?", answer: "Trajna: počinitelj protupravno stanje održava voljom (otmica). Stanja: protupravno stanje, jednom stvoreno, postoji neovisno o volji (ubojstvo, krađa).", explanation: "Trajno djelo traje dok ga počinitelj ne prekine ili ga ne prekinu vanjske okolnosti. Primjer: protupravno oduzimanje slobode (čl. 136.) i otmica (čl. 137.)." },
      { id: "sac13a", question: "Što su jednostavna, a što složena kaznena djela?", answer: "Jednostavna (jednokratna) sastoje se od jedne radnje (ubojstvo). Složena (višekratna) od dvije ili više radnji.", explanation: "Primjer složenog djela je razbojništvo (čl. 230. st. 1.): uporaba sile ili prijetnje i oduzimanje tuđe pokretne stvari; kazna od 1 do 10 god." },
      { id: "sac14a", question: "Što su opća, a što posebna kaznena djela i kako se dijele posebna?", answer: "Opća (delicta communia) može počiniti svatko. Posebna (delicta propria) samo osoba s određenim svojstvom. Prava posebna: svojstvo je uvjet djela; neprava: kvalifikatorna okolnost.", explanation: "Prava posebna: primanje mita (čl. 293.) — samo službena ili odgovorna osoba. Neprava: čl. 141., kvalificirani oblik kad ga počini službena osoba (st. 2., do 3 god.)." },
      { id: "sac15a", question: "Što je smisao uzročnosti i kako se odnosi prema krivnji?", answer: "Počinitelj odgovara za promjene koje su njegovo djelo, a ne za one koje se slučajno nadovežu. Uzročnost uvijek prethodi krivnji i ne smije se s njom miješati.", explanation: "Nema li uzročne veze radnje i posljedice, pitanje krivnje se ni ne postavlja. Uzročna veza može postojati, a krivnja izostati." },
      { id: "sac16a", question: "Što tvrdi teorija ekvivalencije i kako se provodi?", answer: "Uzrok je svaka radnja koja je na bilo koji način doprinijela posljedici. Provodi se hipotetičkom eliminacijom: formula conditio sine qua non.", explanation: "U mislima se isključi radnja pa se pita bi li posljedica nastupila: ako ne bi, radnja je uzrok. Doprinos žrtve ili trećeg je irelevantan, osim kod prekida uzročnosti." },
      { id: "sac17a", question: "Koji su nedostaci teorije ekvivalencije?", answer: "Preširok krug uzroka (i rođenje ubojice bi bio uzrok), ne rješava kumulativni i hipotetički kauzalitet, ne primjenjuje se kad uzročnost nije poznata.", explanation: "Kumulativni kauzalitet: više istodobnih radnji, svaka sama dovoljna. Hipotetički: posljedica bi nastupila i bez radnje. Selekcija se kod ekvivalencije obavlja tek na razini krivnje." },
      { id: "sac18a", question: "Što tvrde teorija ravnoteže i teorija kvalitativnog razlikovanja uzroka od uvjeta?", answer: "Ravnoteže: uzrok je radnja koja remeti ravnotežu u svijetu. Kvalitativnog razlikovanja: uzrok je radnja koja je najviše doprinijela posljedici ili je posljednja u nizu.", explanation: "Obje sužavaju krug uzroka u odnosu na ekvivalenciju, ali ostaju neodređene. Ekvivalencija je ipak ostala u dijelu doktrine i sudske prakse." },
      { id: "sac19a", question: "Što je teorija adekvatne uzročnosti i kako se utvrđuje adekvatnost?", answer: "Relevantni su samo adekvatni uzroci: tipična posljedica radnje po općem životnom iskustvu. Utvrđuje se metodom naknadne prognoze.", explanation: "Promatrač se mislima vraća u vrijeme radnje i ocjenjuje vjerojatnost posljedice, uzimajući u obzir i posebno znanje počinitelja. Isključuje atipične tokove; hipotetički i kumulativni kauzalitet ostaju nerješeni." },
      { id: "sac20a", question: "Što je objektivno uračunavanje i koji su mu uvjeti?", answer: "Pripisivanje posljedice u objektivno biće. Uz uzročnu vezu (cond. sine qua non) traži: nedopuštenu opasnost stvorenu radnjom i ostvarenje te opasnosti u posljedici.", explanation: "Ne uračunava se radnja koja smanjuje opasnost, ne povećava je na pravno relevantan način ili je ostala u granicama dopuštenog rizika. Pojam uzročnosti je preuzak: traži se i vrijednosna (normativna) ocjena." },
      { id: "sac22a", question: "Kada je objektivno uračunavanje isključeno zato što se opasnost nije ostvarila u posljedici?", answer: "Kad posljedica nastaje slučajno (npr. zbog nepredvidivog vanjskog faktora), izvan zaštitnog područja povrijeđene norme, ili bi nastala i uz dužnu pažnju.", explanation: "Tri skupine slučajeva: slučajan odnos s radnjom, posljedica izvan zaštitnog područja norme, posljedica koja bi sigurno nastupila i da je počinitelj postupio s dužnom pažnjom." }
    ],
    quiz: [
      { id: "sbq01a", question: "Sustavna funkcija bića kaznenog djela pokazuje:", options: ["što je tipično za pojedino kazneno djelo","koja je kazna propisana za pojedino djelo","tko je nadležan za suđenje u pojedinom djelu","koliko traje zastara kaznenog progona djela"], correct: 0 },
      { id: "sbq02a", question: "Zakonski opis kaznenog djela širi je od njegova bića kada:", options: ["biće sadrži nepisana obilježja koja zakon ne navodi","opis sadrži objektivne uvjete kažnjivosti","opis navodi samo posljedicu bez radnje počinitelja","biće ne obuhvaća objekt radnje na kojem se djeluje"], correct: 1 },
      { id: "sbq03a", question: "Koje je od navedenih djela privilegirani oblik ubojstva?", options: ["teško ubojstvo (čl. 111.) iz niskih pobuda","ubojstvo (čl. 110.) počinjeno prema bliskoj osobi","teško ubojstvo ženske osobe (čl. 111.a)","usmrćenje (čl. 112.) pod utjecajem napada"], correct: 3 },
      { id: "sbq04a", question: "Formalno kazneno djelo je ono kod kojeg:", options: ["je biće ostvareno nastupom odvojene posljedice","je biće ostvareno samom radnjom, bez posljedice","posljedica mora nastupiti na mjestu radnje djela","počinitelj mora imati posebno osobno svojstvo djela"], correct: 1 },
      { id: "sbq05a", question: "Kod kaznenih djela apstraktnog ugrožavanja:", options: ["sud mora utvrditi konkretnu opasnost za objekt radnje","djelo je dovršeno tek povredom objekta radnje","opasnost nije u biću pa je sud ne utvrđuje","kažnjava se samo ako je nastupila teža posljedica"], correct: 2 },
      { id: "sbq06a", question: "Koje je od navedenih djela kazneno djelo stanja?", options: ["protupravno oduzimanje slobode (čl. 136.)","otmica (čl. 137.) dok traje oduzimanje slobode","krađa (čl. 228.) nakon oduzimanja stvari","trajno držanje osobe zatvorenom u prostoriji"], correct: 2 },
      { id: "sbq07a", question: "Prava posebna kaznena djela su ona kod kojih:", options: ["svojstvo počinitelja čini kvalificirani oblik djela","djelo može počiniti svatko, ali se kažnjava teže","svojstvo počinitelja uvjet je postojanja djela","se kazna određuje prema svojstvu žrtve djela"], correct: 2 },
      { id: "sbq08a", question: "Teorija ekvivalencije uzrokom smatra:", options: ["samo radnju koja je najviše doprinijela posljedici djela","samo radnju koja je posljednja u nizu uzročnih radnji","samo radnju koja je tipična po općem životnom iskustvu","svaku radnju bez koje posljedica ne bi nastupila"], correct: 3 },
      { id: "sbq09a", question: "Koji je nedostatak teorije ekvivalencije?", options: ["obuhvaća preširok krug uzroka djela","ne postavlja nikakvu formulu za provjeru","ne poznaje pojam hipotetičke eliminacije","uzročnost miješa s pitanjem namjere"], correct: 0 },
      { id: "sbq10a", question: "Adekvatnost uzroka utvrđuje se metodom:", options: ["hipotetičke eliminacije radnje počinitelja","naknadne prognoze iz aspekta promatrača","ocjene stupnja krivnje počinitelja u času djela","usporedbe radnje s radnjama trećih osoba"], correct: 1 },
      { id: "sbq11a", question: "Prvi uvjet objektivnog uračunavanja je da je počinitelj radnjom:", options: ["ostvario opasnost u nastaloj posljedici djela","stvorio nedopuštenu opasnost za objekt radnje","djelovao s namjerom prema objektu radnje","povrijedio dužnu pažnju prema trećoj osobi"], correct: 1 },
      { id: "sbq12a", question: "Objektivno uračunavanje je isključeno kada posljedica:", options: ["nastaje izvan zaštitnog područja norme","nastaje nakon duljeg vremena od radnje","nastaje kod osobe koja je bila ranjiva","nastaje uz doprinos nehaja same žrtve"], correct: 0 }
    ],
    fillBlanks: [
      { id: "sbf01a", sentence: "Biće kaznenog djela je skup _______ određenog kaznenog djela.", answer: "obilježja", hint: "Tipična su za pojedino djelo." },
      { id: "sbf02a", sentence: "Zakonski opis je širi od bića ako sadrži objektivne uvjete _______.", answer: "kažnjivosti", hint: "Pretpostavke izvan svih elemenata djela." },
      { id: "sbf03a", sentence: "Kaznena djela kod kojih je biće ostvareno tek nastupom posljedice odvojene od radnje (npr. krađa) zovu se _______ djela.", answer: "materijalna", hint: "Za razliku od formalnih." },
      { id: "sbf04a", sentence: "Kod kaznenih djela _______ ugrožavanja opasnost ne pripada biću, pa je sud ne mora utvrđivati.", answer: "apstraktnog", hint: "Npr. nadriliječništvo." },
      { id: "sbf05a", sentence: "Djelo kod kojeg počinitelj protupravno stanje održava svojom voljom, npr. oduzimanje slobode (čl. 136.), je _______ kazneno djelo.", answer: "trajno", hint: "Za razliku od djela stanja." },
      { id: "sbf06a", sentence: "Posebna kaznena djela, koja može počiniti samo osoba s određenim svojstvom, latinski se zovu delicta _______.", answer: "propria", hint: "Opća su delicta communia." },
      { id: "sbf07a", sentence: "Formula conditio sine qua non temelj je teorije _______.", answer: "ekvivalencije", hint: "Provodi se hipotetičkom eliminacijom." },
      { id: "sbf08a", sentence: "Adekvatnost uzroka utvrđuje se metodom naknadne _______.", answer: "prognoze", hint: "Promatrač se mislima vraća u vrijeme radnje." }
    ],
    learn: {
      id: "sal00a",
      title: "Biće kaznenog djela, uzročnost i objektivno uračunavanje",
      content: `<h3>Biće kaznenog djela</h3>
<p><strong>Biće kaznenog djela</strong> je skup obilježja određenog kaznenog djela. Izražava u čemu se sastoji zabranjeno ponašanje i sadrži obilježja tipična za pojedino djelo, po kojima se ono razlikuje od drugih. Biće je povezano sa <strong>zakonskim opisom</strong> djela, ali to nije isto. Biće je <em>element</em> kaznenog djela (uz radnju, protupravnost i krivnju); zakonski opis nije element, no ima veliko značenje: da bi neka radnja bila kazneno djelo, mora biti prethodno opisana u zakonu.</p>

<h3>Funkcije bića</h3>
<ul>
<li><strong>Sustavna funkcija</strong> — pokazuje što je tipično za pojedino djelo. Ostvarenje bića ne znači da je djelo i počinjeno: protupravnost ili krivnja mogu biti isključene, pa je ostvareno samo ono što je tipično za to djelo.</li>
<li><strong>Garantivna funkcija</strong> — jamči da kažnjavanje neće ovisiti o samovolji sudaca, nego će biti ograničeno zakonom. Kroz zakonski opis ostvaruje se načelo zakonitosti (<em>čl. 2.</em>: nitko ne može biti kažnjen za djelo koje prije počinjenja nije bilo utvrđeno zakonom kao kazneno djelo).</li>
<li><strong>Funkcija u odnosu na namjeru</strong> — određuje kojih okolnosti počinitelj mora biti svjestan da bi mu se mogla pripisati namjera. Ako nije svjestan neke od njih, nalazi se u <strong>zabludi o biću</strong> (<em>čl. 30.</em>: ne postupa s namjerom tko nije bio svjestan nekog zakonskog obilježja; je li zabluda otklonjiva, odgovara se za nehaj kad je on kažnjiv). Pojedinosti pripadaju završnom dijelu gradiva.</li>
</ul>

<h3>Zakonski opis i biće</h3>
<p>Zakonski opis je <strong>širi</strong> od bića ako sadrži <strong>objektivne uvjete kažnjivosti</strong> — pretpostavke kažnjivosti koje ne pripadaju niti jednom elementu djela i ne moraju biti obuhvaćene krivnjom. Zakonski opis je <strong>uži</strong> od bića kad biće sadrži nepisana obilježja, tj. obilježja koja nisu izričito navedena u opisu.</p>

<h3>Pravno dobro, objekt radnje i obilježja bića</h3>
<p><strong>Pravno dobro</strong> je apstraktna društvena vrijednost koju štiti kazneno pravo; <strong>objekt radnje</strong> je konkretan predmet na kojem se radnja poduzima. Poredak pravnih dobara vidi se po smještaju djela u KZ-u, a dobra su individualna i univerzalna.</p>
<p>Biće je <strong>jedinstvo objektivnih i subjektivnih obilježja</strong>:</p>
<ul>
<li><strong>objektivna</strong> — radnja (npr. ubijanje, oduzimanje), objekt radnje (drugi čovjek, tuđa pokretna stvar), posljedica (smrt, tjelesna ozljeda) i oznaka počinitelja („tko", službena osoba),</li>
<li><strong>subjektivna</strong> — izrazi kao „s ciljem", „znajući", koji traže specifičan unutarnji odnos počinitelja.</li>
</ul>
<p><strong>Posljedica</strong> je promjena u vanjskom svijetu, rezultat aktivnog ili pasivnog ponašanja čovjeka koja povređuje zaštićeno pravno dobro.</p>

<h3>Klasifikacija kaznenih djela prema tipovima bića</h3>
<table>
<tr><th>Podjela</th><th>Značenje i primjer</th></tr>
<tr><td>temeljna · kvalificirana · privilegirana</td><td>temeljni oblik + obilježja koja djelo čine težim ili lakšim. Ubojstvo (čl. 110., najmanje pet godina) — teško ubojstvo (čl. 111., najmanje deset godina ili dugotrajni zatvor) — usmrćenje (čl. 112. st. 1., jedna do deset godina; st. 2. majka pod utjecajem jakog duševnog opterećenja zbog trudnoće ili poroda, šest mjeseci do pet godina). Okolnosti se mogu odnositi na način počinjenja, svojstva počinitelja, pobude i dr.</td></tr>
<tr><td>materijalna · formalna</td><td>materijalna: biće ostvareno nastupom posljedice odvojene od radnje (ubojstvo, krađa). Formalna: dovoljna je radnja; npr. narušavanje nepovredivosti doma (čl. 141. st. 1., do jedne godine)</td></tr>
<tr><td>povrede · ugrožavanja</td><td>povreda: objekt se uništava ili oštećuje (ubojstvo). Ugrožavanje: kažnjava se već ugrožavanje objekta</td></tr>
<tr><td>konkretno · apstraktno ugrožavanje</td><td>konkretno: opasnost (visoka mogućnost povrede) je sastojak bića. Apstraktno: opasno po općem iskustvu, opasnost nije u biću i sud je ne utvrđuje (npr. nadriliječništvo, čl. 184. st. 1., do jedne godine)</td></tr>
<tr><td>trajna · stanja</td><td>trajna: počinitelj stvoreno protupravno stanje održava voljom (npr. protupravno oduzimanje slobode, čl. 136.; otmica, čl. 137.). Stanja: stanje postoji neovisno o volji (ubojstvo, tjelesna ozljeda, krađa)</td></tr>
<tr><td>jednostavna · složena</td><td>jednostavna: jedna radnja (ubojstvo). Složena: dvije ili više radnji, npr. razbojništvo (čl. 230. st. 1., jedna do deset godina) = uporaba sile ili prijetnja + oduzimanje tuđe pokretne stvari</td></tr>
<tr><td>opća · posebna</td><td>opća (<em>delicta communia</em>): može ih počiniti svatko. Posebna (<em>delicta propria</em>): traže osobno svojstvo (službena osoba, vojna osoba, doktor medicine, majka); opis im obično počinje zamjenicom „tko"</td></tr>
<tr><td>prava · neprava posebna</td><td>prava: svojstvo je uvjet postojanja djela (primanje mita, čl. 293.); drugi mogu biti samo poticatelji i pomagatelji. Neprava: može ih počiniti svatko, svojstvo je kvalifikatorna okolnost (čl. 141. st. 2.: službena osoba, do tri godine)</td></tr>
<tr><td>činjenje · nečinjenje</td><td>vidi prethodnu lekciju (oblici radnje)</td></tr>
</table>

<h3>Uzročnost</h3>
<p>Smisao uzročnosti je da počinitelj odgovara za promjene u vanjskom svijetu koje su <strong>njegovo djelo</strong>, a ne za one koje se slučajno nadovežu na njegovu radnju. Uzročnost se <strong>ne smije miješati s krivnjom</strong>: ona uvijek prethodi krivnji, pa se pitanje krivnje ne postavlja ako nema uzročne veze radnje i posljedice. Uzročna veza može postojati, a krivnja izostati.</p>
<table>
<tr><th>Teorija</th><th>Što je uzrok</th></tr>
<tr><td>ravnoteže</td><td>radnja koja remeti ravnotežu u svijetu i očituje se nastankom posljedice</td></tr>
<tr><td>kvalitativnog razlikovanja uzroka od uvjeta</td><td>radnja koja je najviše doprinijela posljedici ili je posljednja u nizu</td></tr>
<tr><td>ekvivalencije</td><td>svaka radnja koja je na bilo koji način doprinijela posljedici</td></tr>
<tr><td>adekvatne uzročnosti</td><td>radnja koja je po općem životnom iskustvu tipično sposobna izazvati posljedicu</td></tr>
</table>

<h3>Teorija ekvivalencije</h3>
<p>Temelji se na formuli <em>conditio sine qua non</em> (nužni uvjet): uzrok je svaka prethodna radnja koja se ne može eliminirati, a da ne otpadne posljedica. Provodi se <strong>hipotetička eliminacija</strong> — u mislima se isključi radnja i pita bi li posljedica nastupila; ako ne bi, uzročnost postoji. <strong>Prednosti:</strong> rješava slučajeve kad istodobno djeluju i drugi uzroci (radnje trećih osoba ili žrtve), jer je njihov doprinos za ekvivalenciju irelevantan, no valja razlikovati situacije u kojima treća osoba ili sama žrtva otvara novi uzročni niz neovisan o počiniteljevoj radnji (<em>prekid uzročnosti</em>).</p>
<p><strong>Nedostaci:</strong></p>
<ul>
<li>preširok krug uzroka, bez razlike između radnji relevantnih za kazneno pravo i onih koje to nisu (dosljedno bi i rođenje ubojice, pa majke i bake, bilo uzrok ubojstva); selekcija se tek na razini krivnje, što nije dobro rješenje,</li>
<li>nije prihvatljiva kod netipičnih uzročnih tokova,</li>
<li>ne daje rješenje za <strong>kumulativni kauzalitet</strong> (više istodobnih radnji, svaka sama dovoljna za posljedicu),</li>
<li>zakazuje kod <strong>hipotetičkog kauzaliteta</strong> (posljedica bi nastupila i bez radnje) — paradoksalno bi radnja bila bez uzročnosti,</li>
<li>ne može se primijeniti kad stvarna uzročnost nije poznata.</li>
</ul>
<p>Unatoč tome, ekvivalencija je ostala u dijelu doktrine i sudske prakse.</p>

<h3>Teorija adekvatne uzročnosti</h3>
<p>Sužava krug uzroka: posljedica mora biti <strong>tipična</strong> za radnju, tj. prema općem životnom iskustvu postoji vjerojatnost da će radnja izazvati takvu posljedicu. Relevantni su samo <strong>adekvatni uzroci</strong>, a atipični uzročni tokovi isključuju se. Adekvatnost se utvrđuje metodom <strong>naknadne prognoze</strong>: u mislima se vraćamo u vrijeme radnje i iz aspekta objektivnog promatrača ocjenjujemo vjerojatnost posljedice, uzimajući u obzir i posebno znanje počinitelja. Pogodna je za isključenje slučajnih posljedica, ali hipotetički i kumulativni kauzalitet ostaju nerješeni.</p>

<h3>Objektivno uračunavanje</h3>
<p>Novija doktrina uzročnost raspravlja u širem konceptu <strong>objektivnog uračunavanja</strong> (uračunavanja u objektivno biće), jer je pojam uzročnosti preuzak: ne traži se samo uzrok u naturalističkom smislu, nego i da se posljedica može <strong>pripisati</strong> počinitelju kao njegovo djelo. Dvije su faze: (1) utvrđuje se uzročna veza formulom <em>conditio sine qua non</em>, (2) provodi se vrijednosna (normativna) ocjena.</p>
<p>Za uračunavanje moraju biti ispunjena dva uvjeta:</p>
<ol>
<li><strong>počinitelj je radnjom stvorio nedopuštenu opasnost</strong> za objekt radnje. Pravni poredak dopušta neke opasne radnje, a zabranjuje one kojima se prekoračuju granice dopuštenog rizika. Radnja se ne uračunava ako smanjuje opasnost, ako je na pravno relevantan način ne povećava, ili ako je ostala u granicama dopuštenog rizika,</li>
<li><strong>opasnost se ostvarila u nastaloj posljedici.</strong> Ako je počinitelj stvorio nedopuštenu opasnost, ali se ona nije ostvarila u konkretnoj posljedici, radnja se ne uračunava.</li>
</ol>
<p>Tipični slučajevi isključenja zbog neostvarenja opasnosti: (a) posljedica nastaje, ali ne kao rezultat radnje kojom je stvorena opasnost, već u slučajnom odnosu s njom (npr. nepredvidiv vanjski faktor); (b) posljedica je izvan zaštitnog područja povrijeđene norme — počinitelj je povrijedio dužnu pažnju, ali norma nije namijenjena sprječavanju takvih posljedica; (c) posljedica bi sigurno nastupila i da je počinitelj poštovao dužnu pažnju.</p>`
    }
  }
};

if (typeof window !== 'undefined') window.kpPfriM1 = kpPfriM1;
if (typeof module !== 'undefined' && module.exports) module.exports = kpPfriM1;
