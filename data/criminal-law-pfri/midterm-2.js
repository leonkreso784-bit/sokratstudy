// Kazneno pravo (PFRI) — Gradivo završnog ispita
// Granica: dio III. točke 5–9, IV. sankcije, V. posebne mjere, VI. pravne osobe, VII. posebni dio (popis iz izvedbenog plana).
// Plan i izvori: docs/subjects/CRIMINAL_LAW_PLAN.md
// ⚠️ Piše se PROTIV Kaznenog zakona (pročišćeni tekst do NN 136/25); posebni dio je građen iz samog KZ-a.

const kpPfriM2 = {
  protupravnost: {
    id: "t1prot",
    name: "Protupravnost i razlozi isključenja",
    icon: "fa-shield-halved",
    color: "#0369a1",
    flashcards: [
      { id: "t01pro", question: "Što je protupravnost i kako se još naziva?", answer: "Ocjena o nedopuštenosti radnje sa stajališta pravnog poretka u cjelini; istoznačnica je nepravo.", explanation: "Treći element kaznenog djela, poslije radnje i bića; krivnja dolazi tek iza protupravnosti." },
      { id: "t02for", question: "Što je formalna, a što materijalna protupravnost?", answer: "Formalna: povređuje se kaznenopravna norma. Materijalna: društveno štetna povreda pravnog dobra koja se može suzbiti samo kaznenopravnim sredstvima.", explanation: "Ostvarenje bića još ne znači materijalnu protupravnost: žrtvovanje imovine radi spašavanja života povređuje normu, ali nije društveno štetno." },
      { id: "t03ind", question: "Kako biće kaznenog djela stoji prema protupravnosti i koje su dvije faze njezina utvrđivanja?", answer: "Biće je indicij protupravnosti. Prvo se utvrđuje ostvarenje bića, zatim postoji li razlog isključenja protupravnosti.", explanation: "Sve pozitivne pretpostavke sadržane su u biću, pa se ispitivanje svodi na traženje razloga isključenja." },
      { id: "t04raz", question: "Koja dva razloga isključenja protupravnosti propisuje Opći dio KZ-a (čl. 21. i 22.)?", answer: "Nužnu obranu (čl. 21.) i krajnju nuždu (čl. 22.); mogu se javiti uz svako kazneno djelo.", explanation: "Razlozi iz Posebnog dijela vrijede samo za djela za koja su propisani; ima ih i izvan KZ-a." },
      { id: "t05nuz", question: "Što je nužna obrana (čl. 21. st. 2.)?", answer: "Obrana prijeko potrebna da se od sebe ili drugoga odbije istodobni ili izravno predstojeći protupravni napad.", explanation: "Djelo počinjeno u nužnoj obrani nije protupravno (čl. 21. st. 1.), pa kaznenog djela nema." },
      { id: "t06nac", question: "Na kojim se dvama načelima temelji nužna obrana?", answer: "Na načelu samozaštite (vim vi repellere licet; ne traži se bijeg) i na načelu zaštite pravnog poretka.", explanation: "Napadač svojim nepravom negira pravni poredak, a branitelj svojom obranom štiti i njega." },
      { id: "t07nap", question: "Koje uvjete mora ispuniti napad da bi se priznala nužna obrana?", answer: "Mora potjecati od čovjeka, biti protupravan i stvaran te istodoban ili izravno predstojeći.", explanation: "Napad životinje nije napad, osim ako se čovjek njome služi kao sredstvom. Dob i krivnja napadača nisu bitne." },
      { id: "t08pro", question: "Kakav je odnos nužne obrane prema izazvanom i isprovociranom napadu?", answer: "Napad ostaje protupravan ako ga je napadnuti izazvao bez namjere da povrijedi napadača; kod isprovociranog napada (insceniranog) nema prava na nužnu obranu.", explanation: "Razlika je u namjeri: provokator namjerno koristi napad kao izliku da ozlijedi napadača." },
      { id: "t09put", question: "Što je putativna nužna obrana?", answer: "Počinitelj pogrešno smatra da je napadnut; djelo ostaje protupravno, ali se ne kažnjava za namjeru, eventualno za nehaj.", explanation: "To je zabluda o okolnostima koje isključuju protupravnost; kažnjivost za nehaj ovisi o otklonjivosti zablude." },
      { id: "t10ist", question: "Kada je napad istodoban, a kada izravno predstojeći?", answer: "Istodoban dok traje; izravno predstoji kad bi svako odlaganje obrane dovelo u pitanje njezin uspjeh. Ne vrijedi za buduće i već prestale napade.", explanation: "Prekid napada (npr. punjenje pištolja) nije prestanak napada: pravo na obranu traje." },
      { id: "t11pri", question: "Što znači da obrana mora biti prijeko potrebna?", answer: "Napad se nije mogao odbiti drukčije nego povredom dobra napadača; bira se najblaži način koji štedi napadača.", explanation: "Prema djeci, duševnim bolesnicima i teško pijanima traži se veća obazrivost." },
      { id: "t12raz", question: "Je li potrebna razmjernost napadnutog i povrijeđenog dobra?", answer: "Načelno nije: smije se povrijediti i vrjednije dobro. Iznimka je očit nesrazmjer, npr. usmrćenje napadača radi zaštite imovine.", explanation: "Eksploziv na ulaznim vratima nije nužna obrana: nije prijeko potreban i nesrazmjer je očit." },
      { id: "t13eks", question: "Što je ekstenzivno prekoračenje nužne obrane i koji je učinak?", answer: "Obrana kad napad nije istodoban (već je prestao). To nije prekoračenje u smislu KZ-a; počinitelj odgovara za djelo, bez ublažavanja.", explanation: "KZ pod prekoračenjem razumije samo intenzivno prekoračenje." },
      { id: "t14int", question: "Što je intenzivno prekoračenje i koji su učinci (čl. 21. st. 3. i 4.)?", answer: "Svi uvjeti postoje, ali obrana nije bila prijeko potrebna. Može se blaže kazniti; nije kriv tko prekorači zbog ispričive jake prepasti.", explanation: "Primjer: golorukog slabijeg napadača napadnuti ubode nožem u prsa." },
      { id: "t15kra", question: "Koje dvije vrste krajnje nužde razlikuje KZ (čl. 22.)?", answer: "Opravdavajuću (čl. 22. st. 1.; isključuje protupravnost) i ispričavajuću (čl. 22. st. 2.; isključuje krivnju).", explanation: "KZ slijedi diferencirajuće teorije: opravdana radnja nije društveno štetna, ispričiva jest, ali pravni poredak pokazuje razumijevanje." },
      { id: "t16opr", question: "Koji su uvjeti opravdavajuće krajnje nužde (čl. 22. st. 1.)?", answer: "Istodobna opasnost, radnja kojom se opasnost nije mogla otkloniti drukčije te učinjeno zlo manje od onoga koje je prijetilo.", explanation: "Temelj je načelo pretežnog interesa; opasnost ne mora biti neskrivljena." },
      { id: "t18isp", question: "Koji su uvjeti ispričavajuće krajnje nužde (čl. 22. st. 2.)?", answer: "Neskrivljena opasnost, zlo nije nerazmjerno teže od prijetećeg i počinitelj nije bio dužan izložiti se opasnosti.", explanation: "Dužni su npr. vatrogasci i policija: kad se ne izlože opasnosti, ne vrijedi isključenje krivnje, ali se mogu blaže kazniti." },
      { id: "t20sil", question: "Kako se razlikuju apsolutna i kompulzivna sila te prijetnja?", answer: "Apsolutna sila isključuje radnju; kompulzivna sila i prijetnja ostavljaju izbor pa se rješavaju krajnjom nuždom.", explanation: "Apsolutna sila: neodoljiva fizička sila (vis absoluta); kompulzivna: sila kojoj se moglo odoljeti (vis compulsiva)." },
      { id: "t21pri", question: "Kada pristanak oštećenika isključuje protupravnost?", answer: "Kad je valjan (slobodan, prije djela, neopozvan, od svjesne osobe) i odnosi se na dobra kojima može slobodno raspolagati.", explanation: "Volenti non fit iniuria; ne vrijedi za dobra u čijem održanju postoji interes društva." },
      { id: "t22sre", question: "Što je razlog isključenja protupravnosti izvan KZ-a?", answer: "Dopuštenost prema drugim granama prava, međunarodnom i običajnom pravu, npr. zakonita uporaba sredstava prisile.", explanation: "Zbog jedinstva pravnog poretka ono što je drugdje dopušteno dopušteno je i u kaznenom pravu." }
    ],
    quiz: [
      { id: "tq01ab", question: "Nužna obrana nije dopuštena protiv:", options: ["napada koji potječe od neubrojive ili maloljetne osobe","nehajne radnje kojom se ugrožava tuđe zdravlje","radnje počinjene u opravdavajućoj krajnjoj nuždi","napada koji izravno predstoji napadnutom osobi"], correct: 2 },
      { id: "tq02cd", question: "Prekoračenje nužne obrane (intenzivno) postoji kada:", options: ["napad i obrana nisu međusobno istodobni u vremenu","obrana nije prijeko potrebna, ostalo je ispunjeno","je napad izazvao sam napadnuti bez ikakve namjere","napadnuti pogrešno smatra da je napadnut"], correct: 1 },
      { id: "tq03ef", question: "Počinitelj koji prekorači granice nužne obrane (čl. 21. st. 3.):", options: ["može se blaže kazniti","odgovara bez mogućnosti ublažavanja","mora se osloboditi kazne","ne ostvaruje protupravno djelo"], correct: 0 },
      { id: "tq04gh", question: "Napad životinje smatra se napadom u smislu nužne obrane kada:", options: ["je životinja opasna za veći broj osoba","vlasnik životinje nije poznat ni dostupan","je životinja pobjegla iz ograđenog prostora","se čovjek njome služi kao sredstvom napada"], correct: 3 },
      { id: "tq05ij", question: "Neskrivljenost opasnosti KZ izričito traži kod:", options: ["opravdavajuće krajnje nužde","ispričavajuće krajnje nužde","obiju vrsta krajnje nužde","nužne obrane od napada"], correct: 1 },
      { id: "tq06kl", question: "Za djelo počinjeno u putativnoj nužnoj obrani vrijedi:", options: ["isključena je protupravnost jer napad subjektivno postoji","isključena je krivnja bez obzira na otklonjivost zablude","djelo ostaje protupravno, ali nema kazne za namjeru","uvijek se kažnjava kao namjerno počinjeno djelo"], correct: 2 },
      { id: "tq07mn", question: "Opravdavajuća krajnja nužda traži da je učinjeno zlo:", options: ["manje od onoga koje je prijetilo","jednako onome koje je prijetilo","ne nerazmjerno teže od onoga koje je prijetilo","usmjereno na sam izvor opasnosti"], correct: 0 },
      { id: "tq08op", question: "Na ispričavajuću krajnju nuždu u pravilu se NE može pozvati:", options: ["putnik koji razbije prozor da se spasi iz požara","ronilac koji u nuždi uzme tuđu bocu zraka","turist koji se zbog oluje skloni u tuđi objekt","vatrogasac koji odbije spasiti ukućane iz stana"], correct: 3 },
      { id: "tq09qr", question: "Apsolutna sila (vis absoluta):", options: ["rješava se pravilima o krajnjoj nuždi","isključuje samo krivnju počinitelja djela","isključuje radnju kao temeljni element","isključuje samo protupravnost djela"], correct: 2 },
      { id: "tq10st", question: "Pristanak oštećenika isključuje protupravnost samo kada se odnosi na:", options: ["svako pravno dobro bez ograničenja","dobra kojima oštećenik slobodno raspolaže","dobra zaštićena Ustavom Republike Hrvatske","ona dobra koja štiti kaznenopravna sankcija"], correct: 1 },
      { id: "tq11uv", question: "Napad izravno predstoji kada:", options: ["bi odlaganje obrane dovelo u pitanje uspjeh","se napad tek planira i priprema u budućnosti","napadač prijeti iz veće udaljenosti i bez oružja","je napad već prestao ili je uspješno odbijen"], correct: 0 },
      { id: "tq12wx", question: "Razlog isključenja protupravnosti izvan KZ-a jest:", options: ["bitno smanjena ubrojivost počinitelja","zabluda o biću kaznenog djela","prekoračenje granica nužne obrane","zakonita uporaba policijske prisile"], correct: 3 }
    ],
    fillBlanks: [
      { id: "tf01ab", sentence: "Načelo samozaštite izriče se latinskom izrekom: dopušteno je silu odbiti _______.", answer: "silom", hint: "Latinski: vim vi repellere licet; prevedi zadnju riječ." },
      { id: "tf02cd", sentence: "Napadnuti koji namjerno izaziva napad kako bi povrijedio napadača nema pravo na nužnu obranu jer je riječ o _______ napadu.", answer: "isprovociranom", hint: "Inscenirana nužna obrana." },
      { id: "tf03ef", sentence: "Pogrešno uvjerenje da napad postoji vodi do _______ nužne obrane.", answer: "putativne", hint: "Od latinskog puto: mislim." },
      { id: "tf04gh", sentence: "Obrana protiv napada koji je već prestao naziva se _______ prekoračenje nužne obrane.", answer: "ekstenzivno", hint: "Napad i obrana nisu istodobni." },
      { id: "tf05ij", sentence: "Krajnja nužda kao razlog isključenja krivnje zove se _______ krajnja nužda.", answer: "ispričavajuća", hint: "Djelo ostaje protupravno, ali počinitelj nije kriv." },
      { id: "tf06kl", sentence: "Opravdavajuća krajnja nužda temelji se na načelu zaštite _______ interesa.", answer: "pretežnog", hint: "Spašava se vrjednije dobro." },
      { id: "tf07mn", sentence: "Sila kojoj se osoba nije mogla nikako oduprijeti zove se _______ sila.", answer: "apsolutna", hint: "Isključuje samu radnju." },
      { id: "tf08op", sentence: "Pristanak oštećenika temelji se na načelu volenti non fit _______.", answer: "iniuria", hint: "Onome tko pristaje ne čini se nepravda." }
    ],
    learn: {
      id: "tl1pro",
      title: "Protupravnost i razlozi isključenja",
      content: `<h3>Pojam protupravnosti</h3>
<p><strong>Protupravnost</strong> je ocjena o nedopuštenosti određene radnje sa stajališta <em>pravnog poretka u cjelini</em>; istoznačnica je <strong>nepravo</strong>. Dolazi poslije radnje i bića kaznenog djela, a prije krivnje. Razlikuju se dva smisla:</p>
<ul>
<li><strong>formalna</strong> protupravnost: radnjom se povređuje određena kaznenopravna norma;</li>
<li><strong>materijalna</strong> protupravnost: u radnji se očituje društveno štetna povreda pravnih dobara koja se na zadovoljavajući način može suzbiti samo kaznenopravnim sredstvima.</li>
</ul>
<p>Ostvarenje bića kaznenog djela nije dovoljno. Ima situacija u kojima počinitelj ostvaruje biće, ali pravno dobro ne povređuje na društveno štetan način (npr. žrtvovanje dobra nižeg ranga, imovine, da se spasi dobro višeg ranga, život). Takve radnje kazneno pravo dopušta.</p>
<h3>Biće kao indicij; dvije faze</h3>
<p>Biće kaznenog djela je <strong>indicij protupravnosti</strong>: ostvarenje bića u tipičnom slučaju znači i protupravnost, ali zaključak može biti pogrešan ako postoji razlog isključenja. Zato se protupravnost utvrđuje u <strong>dvije faze</strong>: (1) ostvaruje li se radnjom biće kaznenog djela; (2) je li protupravnost iznimno isključena unatoč ostvarenju bića. Sve pozitivne pretpostavke već su u biću, pa se utvrđivanje svodi na traženje razloga isključenja. Nema li ih, radnja kojom se ostvaruje biće uvijek je protupravna.</p>
<h3>Razlozi isključenja protupravnosti</h3>
<p>Dijele se na one u KZ-u i one izvan njega. U <strong>Općem dijelu</strong> KZ-a propisana su dva: <strong>nužna obrana</strong> (čl. 21.) i <strong>krajnja nužda</strong> (čl. 22., prva vrsta), koji se barem teoretski mogu pojaviti uz svako kazneno djelo. Razlozi iz Posebnog dijela vrijede samo za djela za koja su propisani.</p>
<h3>Nužna obrana (čl. 21.)</h3>
<p>Prema <em>čl. 21. st. 2.</em> nužna je ona obrana koja je <strong>prijeko potrebna</strong> da se od sebe ili drugoga odbije <strong>istodobni ili izravno predstojeći protupravni napad</strong>. Djelo počinjeno u nužnoj obrani nije protupravno (st. 1.), pa kaznenog djela nema. To je jedan od najstarijih instituta kaznenog prava. Temelji se na dva načela:</p>
<ul>
<li><strong>načelo samozaštite</strong>: nitko nije dužan trpjeti povredu svojih dobara kad mu obranu ne može pružiti država (<em>vim vi repellere licet</em>, dopušteno je silu odbiti silom); od napadnutoga se ne očekuje da bježi;</li>
<li><strong>načelo zaštite pravnog poretka</strong>: napadač svojim nepravom negira pravni poredak, a branitelj brani i njega.</li>
</ul>
<p>Elementi nužne obrane su <strong>napad</strong> i <strong>obrana</strong>.</p>
<h3>Napad</h3>
<p>Napad je svaka ljudska radnja kojom se ugrožava ili povređuje pravno dobro napadnutog ili druge osobe; može biti činjenje, nečinjenje ili nehajna radnja. Mora ispunjavati ove uvjete:</p>
<table>
<tr><th>Uvjet</th><th>Značenje</th></tr>
<tr><td>od čovjeka</td><td>dob i krivnja napadača nisu bitne; napad životinje nije napad, osim ako se čovjek njome služi kao sredstvom (tada je napadač čovjek)</td></tr>
<tr><td>protupravan</td><td>objektivno protivan pravnom propisu (ne nužno kaznenopravnom); ostaje protupravan i kad ga je napadnuti izazvao bez namjere da povrijedi napadača</td></tr>
<tr><td>stvaran</td><td>mora zaista postojati ili neposredno predstojati; samo uvjerenje napadnutoga nije dovoljno</td></tr>
<tr><td>istodoban ili izravno predstojeći</td><td>ne protiv budućih, planiranih ili udaljenih napada, niti protiv napada koji je već prestao</td></tr>
</table>
<p><strong>Isprovocirani napad</strong> (inscenirana nužna obrana): napadnuti namjerno izaziva napad kako bi u „obrani" povrijedio napadača; tada nema prava na nužnu obranu. Treba ga razlikovati od izazivanja napada bez te namjere, kad protupravnost napada ostaje.</p>
<p>Napad izravno predstoji kad bi svako odlaganje obrane dovelo u pitanje njezin uspjeh. Istodobnost traje dok napad traje; prestao je kad je napadač definitivno odustao, kad je napad uspješno odbijen ili kad je povreda dobra već nastupila. Treba razlikovati <em>prestanak</em> od <em>prekida</em> napada (npr. napadač puni pištolj): u prekidu pravo na obranu traje.</p>
<p><strong>Putativna nužna obrana</strong>: počinitelj pogrešno smatra da je napadnut (lat. <em>puto</em>, mislim). Djelo ostaje protupravno, a počinitelj se ne kažnjava za namjerno djelo, nego eventualno za nehajno, jer je u zabludi o okolnostima koje isključuju protupravnost; ishod ovisi o otklonjivosti zablude (podrobnije u kategoriji o zabludama).</p>
<h3>Obrana</h3>
<p>Obrana je radnja kojom se napad odbija od sebe ili druge osobe (u korist drugoga to je <strong>nužna pomoć</strong>), a koja istodobno povređuje ili ugrožava dobro napadača. Mora biti <strong>prijeko potrebna</strong>: napad se nije mogao odbiti drukčije nego povredom dobra napadača. Ima li napadnuti izbor, dužan je izabrati način koji napadača najviše štedi, a prema napadačima koji nisu krivi ili im je krivnja bitno smanjena (djeca, duševni bolesnici, teško pijani) traži se veća obazrivost.</p>
<p><strong>Razmjernost</strong> napadnutog i povrijeđenog dobra načelno nije potrebna: obranom se smije povrijediti i vrjednije dobro (npr. usmrćenje napadača koji želi silovati). <em>Iznimka</em>: očit nesrazmjer, pa nije dopušteno usmrtiti napadača radi zaštite imovine. Slično vrijedi za zaštitne mjere u očekivanju budućeg napada (zamke, eksploziv na vratima): dopuštene su samo ako su prijeko potrebne, a usmrćenje provalnika radi zaštite kuće nije nužna obrana jer se kuća može zaštititi i na manje opasan način.</p>
<h3>Prekoračenje nužne obrane</h3>
<ul>
<li><strong>Ekstenzivno prekoračenje</strong> (ekstenzivni eksces): napad i obrana nisu istodobni, npr. obrana poslije napada ili protiv osobe od koje napad ne predstoji. To nije nužna obrana, a ni prekoračenje u smislu KZ-a (KZ razumije samo intenzivno). Počinitelj odgovara za djelo; nema isključenja krivnje ni ublažavanja.</li>
<li><strong>Intenzivno prekoračenje</strong> (intenzivni eksces): ispunjeni su svi uvjeti nužne obrane osim uvjeta prijeko potrebne obrane, jer je napadnuti mogao napad odbiti i blažim sredstvom (npr. golorukog slabijeg napadača ubode nožem u prsa). <em>Čl. 21. st. 3.</em>: počinitelj se može blaže kazniti (fakultativno ublažavanje). <em>Čl. 21. st. 4.</em>: nije kriv tko prekorači granice zbog <strong>ispričive jake prepasti</strong> prouzročene napadom; to je jedan od dva ispričavajuća razloga u hrvatskom pravu.</li>
</ul>
<h3>Krajnja nužda (čl. 22.)</h3>
<p>Odnosi se na opasnost za neko pravno dobro koja se može otkloniti samo žrtvovanjem drugog, tuđeg dobra, čime se ostvaruje biće kaznenog djela. Za razliku od nužne obrane (napad nepravom, obrana pravom), ovdje se sukobljavaju dva prava, a radnja često pogađa osobu koja nije izazvala opasnost. KZ slijedi <strong>diferencirajuće teorije</strong> i razlikuje:</p>
<table>
<tr><th>Obilježje</th><th>Opravdavajuća (st. 1.)</th><th>Ispričavajuća (st. 2.)</th></tr>
<tr><td>učinak</td><td>isključuje protupravnost</td><td>isključuje krivnju</td></tr>
<tr><td>odnos zala</td><td>učinjeno zlo manje od prijetećeg</td><td>počinjeno zlo nije nerazmjerno teže od prijetećeg</td></tr>
<tr><td>opasnost</td><td>ne traži se izrijekom neskrivljenost</td><td>mora biti neskrivljena</td></tr>
<tr><td>dužnost izlaganja</td><td>ne postavlja se</td><td>nije bio dužan izložiti se opasnosti</td></tr>
<tr><td>nužna obrana protiv radnje</td><td>nedopuštena (radnja nije protupravna)</td><td>dopuštena (radnja ostaje protupravna napad)</td></tr>
</table>
<p>Opravdane radnje nisu društveno štetne (razbiti prozor automobila da se spasi dijete); ispričive jesu društveno štetne, ali pravni poredak pokazuje razumijevanje zbog snažnog psihičkog pritiska (oprašta se počinitelju).</p>
<h3>Opravdavajuća krajnja nužda</h3>
<p>Temelji se na načelu <strong>pretežnog interesa</strong>, ne na zaštiti pravnog poretka. Uvjeti:</p>
<ul>
<li><strong>stanje opasnosti</strong>: stanje u kojem postoji vjerojatnost povrede pravnog dobra, procijenjeno objektivno (prosječno razuman čovjek); izvor može biti radnja čovjeka, napad životinje, elementarna nepogoda, fiziološki ili patološki procesi (glad, žeđ, bolest) ili tehnički uređaj (otkazivanje kočnica). Opasnost mora biti <em>stvarna</em>: kad je nema, a počinitelj je pogrešno drži stvarnom, riječ je o putativnoj krajnjoj nuždi, a djelo je protupravno. Opasnost je <strong>istodobna</strong> i onda kad je šteta vremenski udaljenija ako bi kasnije otklanjanje bilo nemoguće ili vrlo rizično (za razliku od napada, koji je istodoban samo dok šteta izravno prijeti). Ne traži se izrijekom da opasnost bude neskrivljena: planinar koji se usprkos upozorenju popeo u nevrijeme može provaliti u kolibu da se spasi;</li>
<li><strong>radnja kojom se opasnost otklanja</strong>: žrtvuje se jedno dobro da bi se spasilo drugo, vlastito ili tuđe; opasnost se nije mogla otkloniti drukčije, a bira se sredstvo koje najmanje povređuje tuđe dobro; žrtvovano dobro češće je slučajno uključeno u događaj, ali može biti i sam uzrok opasnosti (usmrćenje psa koji napada);</li>
<li><strong>učinjeno zlo manje od prijetećeg</strong>: prevladava <em>teorija odvagivanja interesa</em>; ne vaga se mehanički rang dobara (uspoređuju se i kaznene prijetnje: život prema imovini), nego i intenzitet povrede, stupanj ugroženosti, temeljne društvene vrijednosti te opći interesi. Krajnja nužda otpada ako je radnja protivna propisu koji je već odvagnuo interese (npr. lov u lovostaju).</li>
</ul>
<h3>Ispričavajuća krajnja nužda</h3>
<p><em>Čl. 22. st. 2.</em>: nije kriv tko počini protupravnu radnju da bi od sebe ili drugoga otklonio istodobnu <strong>neskrivljenu</strong> opasnost koja se na drugi način nije mogla otkloniti, ako zlo koje je počinjeno nije bilo <strong>nerazmjerno teže</strong> od prijetećeg i ako nije bio <strong>dužan izložiti se opasnosti</strong>. Radnja ostaje društveno štetna, ali se krivnja isključuje zbog snažnog psihičkog pritiska. Počinjeno zlo smije biti jednako ili teže, ali ne nerazmjerno teže.</p>
<p>Dužni izložiti se opasnosti su npr. vojnici, policija, vatrogasci, spasioci, liječnici. Vatrogasac koji odbije ući u gorući stan ne može se pozvati na ispričavajuću krajnju nuždu, ali se <strong>može blaže kazniti</strong>. Dužnost ima granice: nitko nije obvezan ući u kuću pred urušavanjem ni braniti banku ako pljačkaši prijete smrću. Ako je počinitelj u otklonjivoj zabludi o okolnostima ispričavajuće krajnje nužde (st. 3.), kažnjava se prema pravilima o nehaju kad za djelo postoji nehajna kažnjivost (putativna ispričavajuća krajnja nužda; zablude se obrađuju zasebno).</p>
<h3>Sila i prijetnja</h3>
<ul>
<li><strong>Apsolutna sila</strong> (<em>vis absoluta</em>): osoba je fizičkom silom prisiljena na radnju kojoj se nije mogla oduprijeti (gurnuta osoba pada i razbija umjetninu). Nema izbora, pa je isključena <strong>radnja</strong> kao temeljni element kaznenog djela.</li>
<li><strong>Kompulzivna sila</strong> (<em>vis compulsiva</em>) i <strong>prijetnja</strong>: ostaje izbor (učiniti traženo ili trpjeti zlo; npr. ravnatelj banke zatvoren dok ne oda šifru sefa). Rješavaju se prema pravilima o krajnjoj nuždi.</li>
</ul>
<h3>Razlozi isključenja protupravnosti izvan KZ-a</h3>
<p>Zbog jedinstva pravnog poretka ono što je dopušteno prema normama druge grane prava dopušteno je i u kaznenom pravu. Razlozi mogu biti u drugim zakonima, međunarodnom pravu ili običajnom pravu:</p>
<ul>
<li><strong>zakonita uporaba sredstava prisile</strong> (policija, uz Zakon o kaznenom postupku i Zakon o policijskim poslovima i ovlastima; carinski službenici, vojna policija, zaštitari); psihijatar koji zadrži osobu s težim duševnim smetnjama koja ozbiljno i izravno ugrožava sebe ili druge ostvaruje biće protupravnog oduzimanja slobode, ali je protupravnost isključena ako su uvjeti ispunjeni;</li>
<li><strong>pravila međunarodnog prava o vođenju rata</strong>: ratna postupanja (npr. usmrćenje) nisu kaznena djela ako su u skladu s tim pravilima;</li>
<li><strong>pristanak oštećenika</strong> (običajno pravo; <em>volenti non fit iniuria</em>): mora biti <em>valjan</em> (slobodan, bez prisile, dan prije djela, izražen prema van, neopozvan do dovršetka djela, od osobe koja shvaća njegovo značenje i može odlučivati) te se odnosi na dobra kojima oštećenik slobodno raspolaže (individualna dobra, i to ne sva, nego ona u čijem održanju nema interesa društva).</li>
</ul>
<h3>Kamo dalje</h3>
<p>Krivnja i njezini sastojci obrađuju se u sljedećoj kategoriji; ispričavajući razlozi (ispričavajuća krajnja nužda, prekoračenje zbog prepasti) i zablude o okolnostima koje isključuju protupravnost vraćaju se u kategoriji o svijesti o protupravnosti i zabludama.</p>`
    }
  },

  krivnja: {
    id: "t2kriv",
    name: "Krivnja: ubrojivost, namjera, nehaj, teža posljedica",
    icon: "fa-brain",
    color: "#b45309",
    flashcards: [
      { id: "t21kri", question: "Što je načelo krivnje (čl. 4.) i kako se KZ opredjeljuje o pojmu krivnje?", answer: "Nitko ne može biti kažnjen ako nije kriv (nulla poena sine culpa). KZ slijedi psihološko-normativnu koncepciju krivnje.", explanation: "Psihološke teorije: krivnja je psihički odnos prema djelu. Normativne: vrijednosni sud o prijekoru, uz svijest o protupravnosti." },
      { id: "t22sas", question: "Koji su sastojci krivnje (čl. 23.)?", answer: "Ubrojivost; namjera ili nehaj; svijest o protupravnosti ili mogućnost te svijesti; nepostojanje ispričavajućih razloga.", explanation: "Prva dva sastojka obrađuju se ovdje; svijest o protupravnosti i ispričavajući razlozi u idućoj kategoriji." },
      { id: "t23neu", question: "Tko je neubrojiv (čl. 24. st. 2.)?", answer: "Tko u času ostvarenja djela nije mogao shvatiti značenje svojeg postupanja ili vladati svojom voljom zbog duševne bolesti, poremećenosti ili razvitka.", explanation: "Zakon definira neubrojivost, a ne ubrojivost: ubrojivost je pravilo, neubrojivost iznimka." },
      { id: "t24bio", question: "Koje su biopsihološke osnove neubrojivosti?", answer: "Duševna bolest, privremena duševna poremećenost, nedovoljni duševni razvitak i druge teže duševne smetnje.", explanation: "Opijenost, afekt visokog stupnja ili delirij primjeri su privremene poremećenosti; psihopatija je druga teža smetnja." },
      { id: "t25met", question: "Koje metode utvrđivanja neubrojivosti postoje i koju prihvaća KZ?", answer: "Psihološka, biološka i biološko-psihološka (mješovita). KZ i suvremeno pravo slijede mješovitu: dijagnoza + utjecaj na shvaćanje i volju.", explanation: "Kod mješovite metode sudac o neubrojivosti odlučuje kao o pravnom pitanju, a ne samo prema vještaku." },
      { id: "t26uci", question: "Koji su učinci neubrojivosti (čl. 24.)?", answer: "Neubrojiva osoba nije kriva i ne kažnjava se; postupa se po Zakonu o zaštiti osoba s duševnim smetnjama; moguće su pojedine sigurnosne mjere.", explanation: "Sigurnosne mjere: zabrana dužnosti ili djelatnosti, upravljanja vozilom, približavanja, udaljenje iz kućanstva, zabrana pristupa internetu." },
      { id: "t27sma", question: "Što je bitno smanjena ubrojivost (čl. 26. i čl. 68.)?", answer: "Fakultativna osnova za blaže kažnjenje. Uz kaznu za djelo kažnjivo zatvorom od jedne godine ili više moguće je obvezno psihijatrijsko liječenje.", explanation: "Mjera uz opasnost težeg djela; traje najdulje do prestanka izvršenja kazne ili roka provjeravanja. Nebitno smanjena ubrojivost samo se vrednuje pri odmjeravanju (čl. 47.)." },
      { id: "t28alc", question: "Što je samoskrivljena neubrojivost (čl. 25.)?", answer: "Tko se krivnjom doveo u neubrojivost (alkohol, droge) ne smatra se neubrojivim ako je djelo bilo obuhvaćeno namjerom ili nehajem pri dovođenju u stanje.", explanation: "Actio libera in causa: radnja slobodna u uzroku. Zakon mora propisivati kažnjivost i za taj oblik krivnje." },
      { id: "t29ist", question: "Kada je kažnjivo postupanje s namjerom, a kada iz nehaja (čl. 27. st. 1.)?", answer: "Namjera se uvijek kažnjava; nehaj samo kad je zakonom izričito propisano.", explanation: "Namjera je viši stupanj krivnje, pa su kazne za namjerna djela strože od nehajnih." },
      { id: "t30izr", question: "Što je izravna namjera (čl. 28. st. 2.) i koja su njezina dva stupnja?", answer: "Počinitelj je svjestan obilježja djela i hoće (1. stupanj) ili je siguran (2. stupanj) u njihovo ostvarenje.", explanation: "Primjer: bomba u zrakoplovu radi jedne osobe; prema njoj namjera 1. stupnja, prema ostalim putnicima 2. stupnja (smrt je sigurna)." },
      { id: "t31niz", question: "Što je neizravna namjera (čl. 28. st. 3.)?", answer: "Počinitelj je svjestan da može ostvariti obilježja djela pa na to pristaje, premda nije siguran u ostvarenje.", explanation: "Granični oblik namjere; ravnodušnost prema mogućoj povredi dobra, a ne njezino izravno htijenje." },
      { id: "t32pos", question: "Koji su posebni nazivi namjere (dolus)?", answer: "Predumišljaj (praemeditatus), iznenadna namjera (repentinus), prethodna (antecedens), naknadna (subsequens) i opća (generalis).", explanation: "Iznenadna namjera je privilegirajuća kod usmrćenja (čl. 112.); predumišljaj samo otegotno pri odmjeravanju." },
      { id: "t33ant", question: "Što su dolus antecedens, subsequens i generalis i imaju li učinak?", answer: "Antecedens i subsequens ne postoje u času djela pa su bezučinkoviti; generalis (opća) ne odstupa bitno od zamišljenog toka pa je odgovornost za namjerno djelo.", explanation: "Primjer opće namjere: žrtva misleći da je mrtva bačena u rijeku i utopi se; počinitelj odgovara za ubojstvo." },
      { id: "t34svj", question: "Što je svjesni nehaj (čl. 29. st. 2.)?", answer: "Počinitelj je svjestan da može ostvariti obilježja djela, ali lakomisleno smatra da se to neće dogoditi ili da će to moći spriječiti.", explanation: "Latinski luxuria. Pouzdaje se u povoljan ishod; precjenjuje okolnosti ili vlastite sposobnosti." },
      { id: "t35nes", question: "Što je nesvjesni nehaj (čl. 29. st. 3.)?", answer: "Počinitelj nije svjestan mogućnosti ostvarenja obilježja djela, iako je prema okolnostima bio dužan i prema osobnim svojstvima mogao biti svjestan.", explanation: "Latinski negligentia. Počinitelj je kriv jer je povrijedio dužnu pažnju." },
      { id: "t36raz", question: "Po čemu se razlikuju neizravna namjera i svjesni nehaj?", answer: "Svijest o mogućnosti im je ista; razlika je u volji: kod neizravne namjere počinitelj pristaje, kod svjesnog nehaja ne pristaje.", explanation: "Kod sumnje sud uzima svjesni nehaj (in dubio pro reo). Svjesni nehaj je lakomislenost, ne napad na društvene vrijednosti." },
      { id: "t37paz", question: "Što su objektivna i subjektivna dužna pažnja?", answer: "Objektivna: pažnja savjesnog čovjeka iz kruga počinitelja (npr. vozača). Subjektivna: ono što se može tražiti od konkretnog počinitelja.", explanation: "Nehajni počinitelj nije kriv ako osobno ne može udovoljiti objektivnoj dužnoj pažnji; kod materijalnih djela mora nastupiti zabranjena posljedica." },
      { id: "t38tez", question: "Kada se odgovara za težu posljedicu (čl. 27. st. 2.)?", answer: "Kad je odgovornost zakonom izričito propisana i kad je počinitelj glede posljedice postupao barem s nehajem.", explanation: "Bez krivnje nema odgovornosti: tada se odgovara samo za temeljno djelo. Teža posljedica koja nije propisana vrednuje se kao otegotna okolnost." },
      { id: "t39kom", question: "Koje su kombinacije krivnje kod kaznenih djela kvalificiranih težom posljedicom?", answer: "Namjera + nehaj (najčešće), nehaj + nehaj te iznimno namjera + namjera; ako je teža posljedica samostalno djelo, vrijede pravila o stjecaju.", explanation: "Namjera glede smrti znači ubojstvo, a ne tešku tjelesnu ozljedu s posljedicom smrti." },
      { id: "t40tto", question: "Kako se kažnjava teška tjelesna ozljeda s posljedicom smrti (čl. 120. st. 1.)?", answer: "Zatvorom od tri do petnaest godina; osnovni oblik (čl. 118. st. 1.) ima šest mjeseci do pet godina.", explanation: "Odgovara se samo za to djelo, ne za stjecaj teške tjelesne ozljede i prouzročenja smrti iz nehaja (čl. 113.)." }
    ],
    quiz: [
      { id: "tq21ab", question: "Koje NIJE sastojak krivnje prema čl. 23. KZ-a?", options: ["ubrojivost počinitelja u času djela","uzročna veza radnje i posljedice djela","namjera ili nehaj počinitelja kao oblik","nepostojanje ispričavajućih razloga za djelo"], correct: 1 },
      { id: "tq22cd", question: "Neubrojivost se u suvremenom pravu i prema KZ-u utvrđuje:", options: ["isključivo psihološkom metodom utvrđivanja","isključivo biološkom metodom, samo dijagnozom","prema slobodnom nahođenju suda bez vještaka","biološko-psihološkom (mješovitom) metodom"], correct: 3 },
      { id: "tq23ef", question: "Počinitelj koji se krivnjom opio i u tom stanju počinio djelo obuhvaćeno namjerom:", options: ["ne smatra se neubrojivim (čl. 25.)","neubrojiv je i oslobađa se kazne","smanjeno je ubrojiv pa se kažnjava blaže","odgovara samo za nehajno počinjenje"], correct: 0 },
      { id: "tq24gh", question: "Izravna namjera drugog stupnja postoji kada je počinitelj:", options: ["svjestan obilježja i hoće njihovo ostvarenje","svjestan mogućnosti i pristaje na ostvarenje","svjestan obilježja i siguran u njihovo ostvarenje","svjestan mogućnosti, ali drži da se neće ostvariti"], correct: 2 },
      { id: "tq25ij", question: "Neizravna namjera i svjesni nehaj razgraničavaju se prema:", options: ["svijesti o mogućnosti ostvarenja djela","težini posljedice koja je u konačnici nastupila","pristanku na ostvarenje obilježja","imovnom stanju i obrazovanju samog počinitelja"], correct: 2 },
      { id: "tq26kl", question: "Postupanje iz nehaja kažnjivo je:", options: ["samo kad je to zakonom izričito propisano","uvijek, jednako kao i postupanje s namjerom","samo kad nastupi smrt neke druge osobe","samo uz privatnu tužbu oštećene osobe"], correct: 0 },
      { id: "tq27mn", question: "Nesvjesni nehaj znači da počinitelj:", options: ["je svjestan mogućnosti, ali se pouzdaje da se neće dogoditi","pristaje na moguće ostvarenje obilježja djela","je siguran u ostvarenje obilježja kaznenog djela","nije svjestan mogućnosti, iako je bio dužan i mogao biti"], correct: 3 },
      { id: "tq28op", question: "Za težu posljedicu počinitelj odgovara ako je glede nje postupao:", options: ["isključivo s izravnom namjerom prvog stupnja","barem s nehajem, uz izričitu zakonsku odredbu","samo s nesvjesnim nehajem, a nikako s namjerom","bez ikakve krivnje, jer je odgovornost objektivna"], correct: 1 },
      { id: "tq29qr", question: "Kazna za tešku tjelesnu ozljedu s posljedicom smrti (čl. 120. st. 1.) iznosi:", options: ["od šest mjeseci do pet godina zatvora","od tri do petnaest godina zatvora","najmanje pet godina zatvora","od jedne do deset godina zatvora"], correct: 1 },
      { id: "tq30st", question: "Bitno smanjena ubrojivost (čl. 26.) je:", options: ["razlog koji isključuje krivnju počinitelja","okolnost bez ikakva učinka na kaznu","okolnost koja obvezno ublažava kaznu","fakultativna osnova za blaže kažnjavanje"], correct: 3 },
      { id: "tq31uv", question: "Obvezno psihijatrijsko liječenje (čl. 68.) izriče se počinitelju bitno smanjene ubrojivosti za djelo za koje je propisan zatvor od:", options: ["jedne godine ili više","tri mjeseca ili više","pet godina ili više","deset godina ili više"], correct: 0 },
      { id: "tq32wx", question: "Naknadna namjera (dolus subsequens):", options: ["smatra se oblikom izravne namjere drugog stupnja","pretvara nehajno usmrćenje u ubojstvo","nije relevantna jer ne postoji u času djela","isključuje odgovornost za nehajno djelo"], correct: 2 }
    ],
    fillBlanks: [
      { id: "tf21ab", sentence: "Nitko ne može biti kažnjen ako nije kriv, što izriče načelo _______ (čl. 4.).", answer: "krivnje", hint: "Latinski: nulla poena sine culpa." },
      { id: "tf22cd", sentence: "Samoskrivljena neubrojivost latinski se naziva actio libera in _______.", answer: "causa", hint: "Radnja slobodna u uzroku." },
      { id: "tf23ef", sentence: "Počinitelj koji je svjestan obilježja djela i siguran u njihovo ostvarenje postupa s izravnom namjerom _______ stupnja.", answer: "drugog", hint: "Siguran, a ne samo htijenje." },
      { id: "tf24gh", sentence: "Tko je svjestan mogućnosti ostvarenja djela, ali lakomisleno drži da se to neće dogoditi, postupa sa _______ nehajem.", answer: "svjesnim", hint: "Latinski: luxuria." },
      { id: "tf25ij", sentence: "Latinski naziv za nesvjesni nehaj, nemarnost i bezbrižnost, glasi _______.", answer: "negligentia", hint: "Povreda dužne pažnje bez svijesti o mogućnosti." },
      { id: "tf26kl", sentence: "Počinitelj postupa s neizravnom namjerom kad je svjestan da može ostvariti obilježja djela pa na to _______.", answer: "pristaje", hint: "Voljna sastavnica neizravne namjere." },
      { id: "tf27mn", sentence: "Teža kazna za težu posljedicu može se izreći kad je počinitelj glede nje postupao barem s _______ (čl. 27. st. 2.).", answer: "nehajem", hint: "Najniži oblik krivnje za težu posljedicu." },
      { id: "tf28op", sentence: "Namjera stvorena na mah, bez prethodnog razmišljanja, naziva se dolus _______.", answer: "repentinus", hint: "Iznenadna namjera." }
    ],
    learn: {
      id: "tl2kri",
      title: "Krivnja: ubrojivost, namjera, nehaj, teža posljedica",
      content: `<h3>Načelo krivnje i pojam krivnje</h3>
<p>Prema <em>čl. 4.</em> nitko ne može biti kažnjen ako nije kriv za počinjeno kazneno djelo (<em>nulla poena sine culpa</em>); to je temeljno načelo kaznenog prava. Nije dovoljno da je radnja protupravna: počinitelju se mora moći uputiti prijekor zbog njegova subjektivnog odnosa prema djelu. Razlikuju se dvije skupine teorija:</p>
<ul>
<li><strong>psihološke teorije</strong> (kraj XIX. stoljeća): krivnja je psihički odnos počinitelja prema djelu i iscrpljuje se u namjeri ili nehaju, a ubrojivost je pretpostavka krivnje;</li>
<li><strong>normativne teorije</strong> (početak XX. stoljeća): bit krivnje je vrijednosni sud o djelu koji zaslužuje prijekor, a u pojam krivnje uključuju svijest o protupravnosti (normativni element).</li>
</ul>
<p>KZ slijedi <strong>psihološko-normativnu koncepciju</strong>. Prema <em>čl. 23.</em> kriv je počinitelj koji je u času djela bio ubrojiv, postupao s namjerom ili iz nehaja, bio svjestan ili dužan i mogao biti svjestan da je djelo zabranjeno, a ne postoji nijedan ispričavajući razlog. Dakle <strong>četiri sastojka krivnje</strong>: (1) ubrojivost, (2) namjera ili nehaj, (3) svijest o protupravnosti ili mogućnost te svijesti, (4) nepostojanje ispričavajućih razloga. Ova kategorija obrađuje prva dva; ostala dva u kategoriji o svijesti o protupravnosti i ispričavajućim razlozima.</p>
<h3>Ubrojivost</h3>
<p>Ubrojivost je <strong>sposobnost za krivnju</strong>: čovjek posjeduje intelektualne sposobnosti (svijest o tome što se događa u njemu i oko njega, razumijevanje društvenog značenja djela i uzročne veze radnje i posljedice) i voljne sposobnosti (mogućnost odlučivanja o poduzimanju ili propuštanju radnji). Mjerodavan je čas počinjenja djela (<em>tempore criminis</em>). Pitanje slobode volje apsolutni indeterminizam rješava punom slobodom izbora, apsolutni determinizam njezinim poricanjem; oba stajališta čine kažnjavanje besmislenim, pa prevladavaju <strong>relativni</strong> pristupi: većina ljudi je duševno zdrava, sposobna rasuđivati i odlučivati. Zato je ubrojivost <em>pravilo</em>, a neubrojivost <em>iznimka</em>; zakon definira neubrojivost, a ne ubrojivost.</p>
<h3>Neubrojivost (čl. 24.)</h3>
<p>Neubrojiva je osoba koja u času ostvarenja protupravnog djela <strong>nije mogla shvatiti značenje svojeg postupanja ili nije mogla vladati svojom voljom</strong> zbog duševne bolesti, privremene duševne poremećenosti, nedovoljnog duševnog razvitka ili neke druge teže duševne smetnje (st. 2.). Psihijatrijsko vještačenje obvezno je kad postoji sumnja u isključenu ili smanjenu ubrojivost. Ako sud sumnja u nalaz, najprije ga nastoji ukloniti ponovnim ispitivanjem vještaka, zatim novim vještačenjem; ako činjenica ostane neutvrđena, primjenjuje se <em>in dubio pro reo</em>.</p>
<p>Metode utvrđivanja:</p>
<table>
<tr><th>Metoda</th><th>Sadržaj</th><th>Ocjena</th></tr>
<tr><td>psihološka</td><td>utvrđuju se psihičke smetnje i njihov utjecaj na rasuđivanje i odlučivanje, bez obzira na uzrok</td><td>napuštena: protivna zaključcima psihijatrije, vodi pravnoj nesigurnosti</td></tr>
<tr><td>biološka</td><td>dijagnoza (bolest, poremećenost) automatski isključuje ubrojivost, bez utjecaja na funkcije</td><td>uglavnom napuštena: i teže bolesni mogu biti različito odgovorni</td></tr>
<tr><td>biološko-psihološka (mješovita)</td><td>prvo biološka osnova, zatim utjecaj na shvaćanje i volju</td><td>prevladava; prihvaća je KZ; sudac odlučuje kao o pravnom pitanju</td></tr>
</table>
<p><strong>Biopsihološke osnove</strong>:</p>
<ul>
<li><strong>duševna bolest</strong> (psihoze): organske (egzogene, vidljive promjene u mozgu: progresivna paraliza, senilna demencija) i funkcionalne (endogene: shizofrenija, manično-depresivna psihoza);</li>
<li><strong>privremena duševna poremećenost</strong>: poremećaj većine psihičkih funkcija dok traje utjecaj izazivača (hipnoza, opijenost, trovanje, san, iscrpljenost, grozničavi delirij, afekti visokog stupnja);</li>
<li><strong>nedovoljan duševni razvitak</strong>: mentalna retardacija (laka, umjerena, teška, duboka); kod teže zaostalih ubrojivost je najčešće isključena, kod umjerenih može biti smanjena;</li>
<li><strong>druge teže duševne smetnje</strong>: poremećaji ličnosti (psihopatije), poremećaji nagona, teške neuroze, ako dosegnu stupanj koji utječe na rasuđivanje ili kontrolu postupaka.</li>
</ul>
<p><strong>Učinci</strong> (čl. 24.): neubrojiva osoba nije kriva i ne može joj se izreći kazna; prema njoj se postupa po Zakonu o zaštiti osoba s duševnim smetnjama; mogu joj se izreći sigurnosne mjere zabrane obavljanja dužnosti ili djelatnosti, zabrane upravljanja motornim vozilom, zabrane približavanja, udaljenja iz zajedničkog kućanstva i zabrane pristupa internetu.</p>
<h3>Bitno smanjena ubrojivost (čl. 26. i 68.)</h3>
<p>Ubrojivost se stupnjuje: između ubrojivosti i neubrojivosti postoji niz prijelaznih stanja. Razlika prema neubrojivosti je <em>kvantitativna</em> (stupanj poremećaja iz istih osnova). Počinitelj je ubrojiv, ali mu je otežano ponašanje u skladu s pravilima, pa postupa s nižim stupnjem krivnje. KZ (<em>čl. 26.</em>) je <strong>bitno</strong> smanjenu ubrojivost odredio kao <strong>fakultativnu osnovu</strong> za blaže kažnjavanje (kazna ispod posebnog minimuma), osim ako je do nje došlo samoskrivljeno (čl. 25.). Smanjena ubrojivost koja nije bitna vrednuje se samo pri odmjeravanju kazne (čl. 47.), ali nije osnova za ublažavanje.</p>
<p>Prema <em>čl. 68.</em> sud će uz kaznu izreći <strong>obvezno psihijatrijsko liječenje</strong> počinitelju koji je djelo za koje je propisan zatvor od <strong>jedne godine ili više</strong> počinio u stanju bitno smanjene ubrojivosti, ako postoji opasnost da bi zbog tih duševnih smetnji mogao ubuduće počiniti teže kazneno djelo. Mjera nije samostalna sankcija (izriče se uz kaznu zatvora, novčanu kaznu, rad za opće dobro ili uvjetnu osudu). Traje najdulje do prestanka izvršenja kazne zatvora ili rada za opće dobro, proteka roka provjeravanja, odnosno isteka vremena zatvora koji odgovara novčanoj kazni; sud je obustavlja ako su prestali razlozi, a nakon prve godine najmanje jednom godišnje preispituje uvjete.</p>
<h3>Samoskrivljena neubrojivost (čl. 25.)</h3>
<p>Neki ljudi u neubrojivost dospijevaju vlastitom krivnjom (alkohol, droge). Radnja nije slobodna u času djela, ali je <strong>slobodna u uzroku</strong>: <em>actio libera in causa</em>. Ne smatra se neubrojivim tko se svojom krivnjom doveo u takvo stanje ako je u času dovođenja u stanje djelo bilo <strong>obuhvaćeno njegovom namjerom</strong> ili je glede njega postojao <strong>nehaj</strong>, a zakon propisuje kažnjivost i za taj oblik krivnje. Pretpostavke: (1) neubrojivost u času djela, (2) krivnja za dovođenje u to stanje, (3) u tom času postojala je namjera ili nehaj glede djela, (4) počinjeno djelo odgovara djelu obuhvaćenom namjerom ili nehajem.</p>
<h3>Namjera i nehaj: opće</h3>
<p>Namjera je viši stupanj krivnje od nehaja, pa se za namjerna djela propisuju strože kazne. <em>Čl. 27. st. 1.</em>: kažnjivo je postupanje s <strong>namjerom</strong>; postupanje iz <strong>nehaja</strong> kažnjivo je samo kad je to zakonom izričito propisano. U opisu djela ne mora se isticati namjera (podrazumijeva se); nehajna kažnjivost mora biti izričita (npr. prouzročenje smrti iz nehaja, čl. 113.).</p>
<h3>Namjera (čl. 28.)</h3>
<p>Namjera je <strong>svijest o obilježjima kaznenog djela praćena voljom da se ostvare</strong>; KZ zasebno uređuje dva oblika (st. 1.). <em>Intelektualna sastavnica</em> je svijest o djelu: obuhvaća sva obilježja bića (radnju, posljedicu, uzročnu vezu); počinitelj ne mora poznavati pravnu terminologiju, a dovoljna je tzv. prisvjesnost (svijest na rubu). Nesvjesnost nekog obilježja bića znači zabludu o biću djela.</p>
<table>
<tr><th>Oblik</th><th>Intelektualna sastavnica</th><th>Voljna sastavnica</th></tr>
<tr><td>izravna namjera 1. stupnja (čl. 28. st. 2.)</td><td>svjestan obilježja djela</td><td>hoće njihovo ostvarenje (ne traži se motiv ni konačni cilj)</td></tr>
<tr><td>izravna namjera 2. stupnja (čl. 28. st. 2.)</td><td>svjestan obilježja djela</td><td>siguran u ostvarenje (dovoljna je svijest o vrlo visokoj vjerojatnosti)</td></tr>
<tr><td>neizravna namjera (čl. 28. st. 3.)</td><td>svjestan da može ostvariti obilježja djela</td><td>pristaje na to, premda nije siguran</td></tr>
</table>
<p>Primjer: atentator postavi bombu u zrakoplov da usmrti određenu osobu, a siguran je da će poginuti i ostali putnici. Prema meti postupa s izravnom namjerom 1. stupnja, prema ostalim putnicima s izravnom namjerom 2. stupnja. Neizravna namjera je granični oblik: počinitelj ne priželjkuje ostvarenje, ali pristaje; razlikuje se od izravne namjere 1. stupnja time što je odnos prema zaštićenoj vrijednosti ravnodušnost, a ne nedvosmislena negacija.</p>
<h3>Posebne vrste namjere</h3>
<ul>
<li><strong>Dolus praemeditatus</strong> (predumišljaj): odluka nakon dužeg razmišljanja; nije kvalifikatorna okolnost, sud ga može uzeti kao otegotnu okolnost.</li>
<li><strong>Dolus repentinus</strong> (iznenadna namjera): odluka na mah, bez prethodnog razmišljanja; kod ubojstva je privilegirajuća (usmrćenje, čl. 112.), kod ostalih djela olakotna okolnost.</li>
<li><strong>Dolus antecedens</strong> (prethodna): stvorena prije djela, ali se nije ostvarila u radnji; bezučinkovita (žena koja je isplanirala ubojstvo muža pa ga nehajno usmrti u prometnoj nesreći ne odgovara za ubojstvo).</li>
<li><strong>Dolus subsequens</strong> (naknadna): stvorena nakon dovršenja djela; nerelevantna (nehajno usmrćenje u lovu odgovara kao prouzročenje smrti iz nehaja, ne kao ubojstvo, čak i ako počinitelj poslije priželjkuje smrt).</li>
<li><strong>Dolus generalis</strong> (opća): počinitelj posljedicu ostvaruje drugom radnjom od zamišljene, pogrešno smatrajući da je već nastupila (misleći da je žrtva mrtva, baca je u rijeku i ona se utopi); to je nebitno odstupanje kauzalnog toka i počinitelj odgovara za namjerno djelo.</li>
</ul>
<h3>Nehaj (čl. 29.)</h3>
<p>KZ zasebno definira <strong>svjesni nehaj</strong> (<em>luxuria</em>) i <strong>nesvjesni nehaj</strong> (<em>negligentia</em>). Nehajni počinitelj ne odlučuje se protiv pravnog dobra, pa zaslužuje blaži prijekor; kazne su blaže od onih za namjeru (teška tjelesna ozljeda iz namjere: šest mjeseci do pet godina, čl. 118.; iz nehaja: do jedne godine, čl. 121. st. 1.). Nehajna djela česta su pri rizičnim djelatnostima (promet, industrija, medicina). Zajedničko je povreda <strong>dužne pažnje</strong>:</p>
<ul>
<li><strong>objektivna dužna pažnja</strong>: pažnja koja se zahtijeva od savjesnog čovjeka iz kruga kojem počinitelj pripada (vozač, liječnik); kod materijalnih djela nije dovoljna povreda pažnje, mora nastupiti i zabranjena posljedica koja se počinitelju objektivno može uračunati;</li>
<li><strong>subjektivna dužna pažnja</strong>: ono što se može tražiti od konkretnog počinitelja; nehajni počinitelj nije kriv ako osobno ne može udovoljiti objektivnoj pažnji (žena koja je pohitala na mjesto nesreće muža i zaboravila isključiti glačalo).</li>
</ul>
<p><strong>Svjesni nehaj</strong> (st. 2.): počinitelj je svjestan da može ostvariti obilježja djela, ali lakomisleno smatra da se to neće dogoditi ili da će to moći spriječiti. Razlika je u tome precjenjuje li objektivne okolnosti u svoju korist ili vlastite sposobnosti. <strong>Nesvjesni nehaj</strong> (st. 3.): počinitelj nije svjestan mogućnosti, iako je prema okolnostima bio dužan (objektivna pažnja) i prema osobnim svojstvima mogao biti svjestan (subjektivna pažnja). Nema ni svijesti ni volje; kriv je jer je povrijedio dužnu pažnju.</p>
<h3>Neizravna namjera i svjesni nehaj</h3>
<p>Najvažnije razgraničenje u praksi. Intelektualna sastavnica je ista (svijest o mogućnosti djela), pa se razlika traži u <strong>volji</strong>: kod neizravne namjere počinitelj na ostvarenje <strong>pristaje</strong> (odlučuje se protiv određenog pravnog dobra), kod svjesnog nehaja <strong>ne pristaje</strong> i pouzdaje se u povoljan ishod. Teorije: razlika između pouzdanja u nenastupanje (ima osnovu) i isprazne nade; prema <em>prvoj formuli</em> neizravna namjera postoji ako se počinitelj ne bi suzdržao od radnje ni da je štetni ishod predvidio kao siguran, prema <em>drugoj formuli</em> ako si kaže „bilo ovako ili onako, u svakom slučaju poduzet ću radnju". U sumnji se uzima svjesni nehaj (<em>in dubio pro reo</em>).</p>
<h3>Teža posljedica</h3>
<p>Kazneno djelo kvalificirano težom posljedicom postoji kad iz temeljnog oblika proizađe daljnja teža, zakonom propisana posljedica obuhvaćena krivnjom. Primjer: teška tjelesna ozljeda (čl. 118. st. 1.: šest mjeseci do pet godina) s posljedicom smrti, <strong>čl. 120. st. 1.: tri do petnaest godina</strong>. Prema <em>čl. 27. st. 2.</em> teža kazna za težu posljedicu može se izreći kad je počinitelj glede nje postupao <strong>barem s nehajem</strong>. Uvjeti:</p>
<ul>
<li>odgovornost za težu posljedicu <strong>izričito je propisana</strong> zakonom; inače se posljedica uzima samo kao otegotna okolnost pri odmjeravanju;</li>
<li>počinitelj je glede nje postupao <strong>barem s nehajem</strong>; ako se posljedica ne može pripisati ni nehaju, odgovara samo za temeljno djelo.</li>
</ul>
<p>Počinitelj ne odgovara za stjecaj temeljnog djela i djela koje sadrži težu posljedicu, nego samo za djelo kvalificirano težom posljedicom (teška tjelesna ozljeda s posljedicom smrti, a ne stjecaj teške tjelesne ozljede i prouzročenja smrti iz nehaja). Zakonodavac je ta djela uveo zbog opasnosti svojstvene određenim radnjama; ako se ostvari, kažnjava ih strože nego što bi bilo moguće pravilima o stjecaju.</p>
<p>Kombinacije krivnje:</p>
<ul>
<li><strong>namjera + nehaj</strong>: najčešća (namjerna teška tjelesna ozljeda uz nehaj glede smrti); ako postoji namjera i glede smrti, radi se o ubojstvu;</li>
<li><strong>nehaj + nehaj</strong>: nehaj i glede temeljnog djela i glede posljedice (npr. izazivanje prometne nesreće s nehajem glede ugrožavanja i smrti);</li>
<li><strong>namjera + namjera</strong>: iznimno, jer je namjerno izazivanje teže posljedice u načelu samostalno djelo (ubojstvo); ako je ono samostalno djelo, pravila o stjecaju, a institut težih posljedica rabi se samo kad teža posljedica nije propisana kao zasebno djelo.</li>
</ul>
<h3>Kamo dalje</h3>
<p>Svijest o protupravnosti, ispričavajući razlozi i zablude (o biću djela, o protupravnosti) obrađuju se u sljedećoj kategoriji; zabluda o biću djela isključuje namjeru (čl. 30.).</p>`
    }
  },

  zabludeKrivnja: {
    id: "u3zab1",
    name: "Svijest o protupravnosti, ispričavajući razlozi, zablude; beznačajno djelo",
    icon: "fa-circle-question",
    color: "#7c3aed",
    flashcards: [
      { id: "u3c01a", question: "Što je svijest o protupravnosti kao sastojak krivnje (čl. 23.)?", answer: "Počinitelj je bio svjestan ili je bio dužan i mogao biti svjestan da je njegovo djelo zabranjeno.", explanation: "Traži se laička svijest o zabranjenosti, ne poznavanje propisa. To je treći od četiri sastojka krivnje." },
      { id: "u3c02b", question: "Koji su ispričavajući razlozi u KZ-u?", answer: "Dva: prekoračenje nužne obrane zbog ispričive jake prepasti (čl. 21. st. 4.) i ispričavajuća krajnja nužda (čl. 22. st. 2.).", explanation: "Krivnja se definira negativno: da bi počinitelj bio kriv, ne smije postojati nijedan ispričavajući razlog." },
      { id: "u3c03c", question: "Kakav je učinak ispričavajućeg razloga i ostaje li djelo protupravno?", answer: "Isključuje krivnju, ali djelo ostaje protupravno; prema takvoj radnji i dalje je dopuštena nužna obrana.", explanation: "Pravni poredak ne odobrava radnju, ali pokazuje razumijevanje za počinitelja. Razlika od razloga koji isključuju protupravnost." },
      { id: "u3c04d", question: "Koji su uvjeti ispričavajuće krajnje nužde (čl. 22. st. 2.)?", answer: "Istodobna neskrivljena opasnost koja se nije mogla drukčije otkloniti; zlo nije nerazmjerno teže od prijetećeg; počinitelj nije dužan izložiti se opasnosti.", explanation: "Ako je bio dužan izložiti se opasnosti (npr. vatrogasac), može se blaže kazniti." },
      { id: "u3c05e", question: "Koje četiri vrste zablude razlikuje KZ?", answer: "Zabludu o biću djela (čl. 30.), o okolnostima koje isključuju protupravnost (čl. 31.), o protupravnosti (čl. 32.) i o okolnostima koje isključuju krivnju (čl. 22. st. 3.).", explanation: "Zablude djeluju na krivnju: ublažavaju je ili isključuju. Na elemente koji prethode krivnji ne utječu." },
      { id: "u3c06f", question: "Što je zabluda o biću djela i koji joj je učinak (čl. 30. st. 1.)?", answer: "Počinitelj u vrijeme djela nije svjestan nekog zakonskog obilježja. Ne postupa s namjerom.", explanation: "Izostaje intelektualna sastavnica namjere. Primjer: plaća lažnim novčanicama ne znajući da su lažne." },
      { id: "u3c07g", question: "Kada se kažnjava počinitelj otklonjive zablude o biću djela (čl. 30. st. 2.)?", answer: "Kaznit će se za nehaj, ali samo ako zakon za počinjeno djelo propisuje kažnjavanje i za nehaj.", explanation: "Neotklonjiva zabluda isključuje i nehaj, pa počinitelj nije kriv. Otklonjiva je ona koju je počinitelj mogao izbjeći." },
      { id: "u3c08h", question: "Kako se tretira zabluda o objektu radnje (error in persona)?", answer: "Kod jednakovrijednih objekata je pravno irelevantna: tko ubije A misleći da je B odgovara za dovršeno ubojstvo.", explanation: "Drukčije je kad je identitet objekta kvalifikatorna okolnost; tada se djelo ocjenjuje prema predodžbi počinitelja." },
      { id: "u3c09i", question: "Što je aberratio ictus i za što odgovara počinitelj?", answer: "Pogodi drugi objekt umjesto ciljanog. Odgovara za pokušaj prema ciljanom objektu, a prema pogođenom ovisno o odnosu prema posljedici (neizravna namjera ili nehaj).", explanation: "Primjer: gađa A, pogodi B. Pokušaj ubojstva A u stjecaju s ubojstvom ili prouzročenjem smrti iz nehaja (čl. 113.) osobe B." },
      { id: "u3c10j", question: "Što je zabluda o okolnostima koje isključuju protupravnost (čl. 31.)?", answer: "Počinitelj pogrešno smatra da postoje okolnosti prema kojima bi djelo bilo dozvoljeno (npr. putativna nužna obrana). Ne kažnjava se za namjerno djelo.", explanation: "Ako je zabluda otklonjiva, kažnjava se prema pravilima o nehaju kad zakon propisuje kažnjavanje i za nehaj." },
      { id: "u3c11k", question: "Kakav je učinak zablude o protupravnosti (čl. 32.)?", answer: "Neotklonjiva: počinitelj nije kriv. Otklonjiva: može se blaže kazniti.", explanation: "Neotklonjiva je kad počinitelj nije bio dužan niti je mogao znati da je djelo protupravno. Suvremena koncepcija napušta pravilo da nepoznavanje zakona ne ispričava." },
      { id: "u3c12l", question: "Po čemu se razlikuju izravna i neizravna zabluda o protupravnosti?", answer: "Izravna: ne zna da postoji norma koja zabranjuje radnju. Neizravna: zna za zabranu, ali pogrešno smatra da postoji razlog isključenja protupravnosti.", explanation: "Primjer neizravne: smatra da pristanak oštećenika na usmrćenje isključuje protupravnost." },
      { id: "u3c13m", question: "Što su delicta per se, a što delicta mere prohibita i gdje je zabluda o protupravnosti češća?", answer: "Per se su djela s očitom zabranjenošću (ubojstvo, krađa). Mere prohibita su 'čisto zabranjena' djela, a zabluda je češća kod njih.", explanation: "Kod njih se protupravnost može spoznati tek poznavanjem propisa, pa su česta u sporednom kaznenom zakonodavstvu." },
      { id: "u3c14n", question: "Što je zabluda o okolnostima koje isključuju krivnju (čl. 22. st. 3.)?", answer: "Putativna ispričavajuća krajnja nužda: otklonjiva zabluda vodi kažnjavanju prema pravilima o nehaju, a neotklonjiva isključuje krivnju.", explanation: "Prema KZ to je jedini slučaj te zablude. Primjer: počinitelj vjeruje da je prijeteći pištolj pravi." },
      { id: "u3c15o", question: "Što KZ propisuje za otklonjivu zabludu o pristanku kod silovanja (čl. 153. st. 3.)?", answer: "Počinitelj otklonjive zablude glede postojanja pristanka iz st. 1. kaznit će se kaznom zatvora do tri godine.", explanation: "Zakonodavac je izričito propisao kažnjavanje za takvu zabludu (za teži oblik iz st. 2. kazna je od jedne do pet godina, st. 4.), iako se inače nehaj kažnjava samo kad je to propisano." },
      { id: "u3c16p", question: "Što je beznačajno djelo i koji mu je pravni učinak (čl. 33.)?", answer: "Nema kaznenog djela iako su ostvarena njegova obilježja, ako je krivnja niska, posljedica nema ili je neznatna i nema potrebe za kažnjavanjem.", explanation: "Negativna dodatna pretpostavka kažnjivosti; razlog isključenja kažnjivosti. Filtar za bagatelni kriminalitet." },
      { id: "u3c17q", question: "Koje tri pretpostavke moraju biti ispunjene za beznačajno djelo?", answer: "Nizak stupanj krivnje; izostanak ili neznatnost posljedica; nepostojanje potrebe da počinitelj bude kažnjen (kriminalnopolitička).", explanation: "Procjenjuje se u svakom slučaju zasebno, sa stajališta pravnog poretka u cjelini, prema okolnostima u vrijeme djela." },
      { id: "u3c18r", question: "Što su objektivni uvjeti kažnjivosti i koji je primjer?", answer: "Sastavni dio zakonskog opisa koji nije dio bića: ne obuhvaća ga namjera ni nehaj. Primjer: smrt ili teška ozljeda kod sudjelovanja u tučnjavi (čl. 122.).", explanation: "To su pozitivne dodatne pretpostavke: bez njih nema kaznenog djela. Takva su djela u KZ-u rijetka." }
    ],
    quiz: [
      { id: "u3q01a", question: "Od počinitelja se kao svijest o protupravnosti traži:", options: ["poznavanje zakonskih tekstova","laička svijest o zabranjenosti djela","stručno znanje o pravnoj kvalifikaciji","pravni savjet prije počinjenja djela"], correct: 1 },
      { id: "u3q02b", question: "Radnja počinjena u ispričavajućoj krajnjoj nuždi:", options: ["ostaje protupravna, ali počinitelj nije kriv","nije protupravna jer je počinjeno manje zlo","isključuje kažnjivost zbog beznačajnosti djela","ostaje kažnjiva uz obvezno ublažavanje kazne"], correct: 0 },
      { id: "u3q03c", question: "Ispričavajući razlog u smislu KZ-a je i:", options: ["pristanak oštećenika na počinjeno djelo","bitno smanjena ubrojivost počinitelja kod djela","prekoračenje nužne obrane zbog jake prepasti","dobrovoljni odustanak počinitelja od pokušaja"], correct: 2 },
      { id: "u3q04d", question: "Počinitelj u neotklonjivoj zabludi o biću djela:", options: ["kaznit će se blaže za namjerno djelo","odgovara za nehaj ako je to propisano","oslobađa se kazne samo po odluci suda","nije kriv jer je isključen i nehaj"], correct: 3 },
      { id: "u3q05e", question: "Počinitelj ubije osobu A misleći da je B (jednakovrijedan objekt). Odgovara za:", options: ["dovršeno ubojstvo osobe A","pokušaj ubojstva osobe B","prouzročenje smrti iz nehaja","stjecaj pokušaja i nehaja"], correct: 0 },
      { id: "u3q06f", question: "Putativna nužna obrana je slučaj zablude o:", options: ["biću kaznenog djela koje se čini","protupravnosti djela koje se čini","okolnostima koje isključuju protupravnost","okolnostima koje isključuju kažnjivost djela"], correct: 2 },
      { id: "u3q07g", question: "Počinitelj otklonjive zablude o okolnostima koje isključuju protupravnost kaznit će se:", options: ["za namjerno djelo uz ublažavanje","prema pravilima o nehaju, ako je kažnjiv","samo ako djelo nije dovršeno nego pokušano","ni po kojoj osnovi zbog te zablude"], correct: 1 },
      { id: "u3q08h", question: "Neotklonjiva zabluda o protupravnosti (čl. 32.) ima učinak da počinitelj:", options: ["može biti blaže kažnjen","odgovara za nehajno djelo","nije kriv","odgovara samo za pokušaj"], correct: 2 },
      { id: "u3q09i", question: "Počinitelj koji zna da je ubojstvo zabranjeno, ali vjeruje da ga pristanak žrtve čini dopuštenim, nalazi se u:", options: ["zabludi o biću djela","izravnoj zabludi o protupravnosti","neizravnoj zabludi o protupravnosti","zabludi o objektu radnje"], correct: 3 },
      { id: "u3q10j", question: "Za beznačajno djelo nije potrebno da:", options: ["krivnja počinitelja bude niska","počinitelj naknadno nadoknadi štetu","posljedice izostanu ili budu neznatne","ne postoji potreba za kažnjavanjem"], correct: 1 },
      { id: "u3q11k", question: "Beznačajno djelo može se primijeniti:", options: ["samo na prekršajna djela","samo na djela s kaznom do jedne godine","samo na nehajna kaznena djela","u načelu na svako kazneno djelo"], correct: 3 },
      { id: "u3q12l", question: "Objektivni uvjet kažnjivosti obilježava to što:", options: ["ga mora obuhvatiti izravna namjera počinitelja","ga mora obuhvatiti barem nehaj počinitelja","ne traži nikakav subjektivni odnos počinitelja","isključuje protupravnost djela počinitelja"], correct: 2 },
      { id: "u3q13m", question: "Zabluda o protupravnosti češća je kod:", options: ["čisto zabranjenih djela (mere prohibita)","ubojstva, razbojništva i teške krađe osoba","djela kod kojih je zabrana očita svima redom","svih kaznenih djela podjednako često"], correct: 0 }
    ],
    fillBlanks: [
      { id: "u3f01a", sentence: "Prema KZ-u, kriv je samo onaj počinitelj kod kojeg ne postoji nijedan _______ razlog.", answer: "ispričavajući", hint: "Krivnja se definira negativno." },
      { id: "u3f02b", sentence: "Zabluda koju je počinitelj mogao izbjeći da je iskoristio svoje sposobnosti naziva se _______ zabluda.", answer: "otklonjiva", hint: "Pridjev iz čl. 30. st. 2." },
      { id: "u3f03c", sentence: "Tko ubije osobu A misleći da je B, nalazi se u zabludi o _______ radnje.", answer: "objektu", hint: "Pojam iz učenja o biću djela." },
      { id: "u3f04d", sentence: "Počinitelj koji pogrešno smatra da je napadnut i zato ozlijedi drugoga čini _______ nužnu obranu.", answer: "putativnu", hint: "Pridjev izveden iz latinskog." },
      { id: "u3f05e", sentence: "Prema čl. 33. KZ-a, kod beznačajnog djela nema kaznenog djela, iako su ostvarena njegova _______.", answer: "obilježja", hint: "Sve što zakon opisuje u biću djela." },
      { id: "u3f06f", sentence: "Latinska maksima o bagatelnim stvarima glasi de minimis non curat _______.", answer: "praetor", hint: "Latinska maksima o bagatelama." },
      { id: "u3f07g", sentence: "Smrt ili teška tjelesna ozljeda kod sudjelovanja u tučnjavi primjer je objektivnog uvjeta _______.", answer: "kažnjivosti", hint: "Pozitivna dodatna pretpostavka." }
    ],
    learn: {
      id: "u3lea1",
      title: "Svijest o protupravnosti, ispričavajući razlozi, zablude; beznačajno djelo",
      content: `<h3>Sastojci krivnje i mjesto ove cjeline</h3>
<p>Prema <em>čl. 23.</em> kriv je počinitelj koji je u vrijeme djela bio <strong>ubrojiv</strong>, postupao s <strong>namjerom ili iz nehaja</strong>, bio <strong>svjestan ili dužan i mogao biti svjestan</strong> da je djelo zabranjeno, a <strong>ne postoji nijedan ispričavajući razlog</strong>. Ubrojivost, namjeru i nehaj obrađuje cjelina o krivnji; ovdje su treći i četvrti sastojak te zablude, koje posredno djeluju upravo na krivnju. Razlozi isključenja protupravnosti (nužna obrana, krajnja nužda) obrađuju se zasebno; ovdje ih spominjemo samo koliko je potrebno za razumijevanje ispričavajućih razloga i putativnih situacija.</p>

<h3>Svijest o protupravnosti</h3>
<p>Svijest o protupravnosti je znanje počinitelja da čini nešto što je pravno zabranjeno i što društvo ocjenjuje kao nedopušteno. Ne traži se poznavanje zakonskih tekstova, nego <strong>laička svijest</strong> o tome da svojim ponašanjem ugrožava ili povređuje temeljne društvene vrijednosti. Kod većine djela (ubojstvo, krađa) zabranjenost je očita pa je počinitelj gotovo uvijek svjestan nedopuštenosti. Ona je ipak uvedena kao sastojak krivnje jer neka djela nije lako prepoznati kao zabranjena: propisa je mnogo (hipernormiranost), a globalizacija i mobilnost stanovništva dovode ljude iz sredina s drukčijim normama.</p>
<p>Zakon je formulira dvostruko: dovoljno je da je počinitelj bio <em>svjestan</em>, ali i da je bio <em>dužan i mogao biti svjestan</em>. Izostanak te svijesti nije bez učinka: krivnju ublažava ili posve isključuje (<em>čl. 32.</em>).</p>

<h3>Ispričavajući razlozi</h3>
<p>Nepostojanje ispričavajućih razloga je <strong>negativno</strong> koncipiran sastojak krivnje. KZ poznaje <strong>dva</strong> ispričavajuća razloga:</p>
<ul>
  <li><strong>prekoračenje granica nužne obrane zbog ispričive jake prepasti</strong> prouzročene napadom (<em>čl. 21. st. 4.</em>),</li>
  <li><strong>ispričavajuća krajnja nužda</strong> (<em>čl. 22. st. 2.</em>).</li>
</ul>
<p>Pri <em>ispričavajućoj krajnjoj nuždi</em> počinitelj počini protupravnu radnju da bi od sebe ili drugoga otklonio <strong>istodobnu neskrivljenu opasnost</strong> koja se drukčije nije mogla otkloniti. Zlo koje je počinjeno ne smije biti <strong>nerazmjerno teže</strong> od onoga koje je prijetilo, a počinitelj ne smije biti <strong>dužan izložiti se opasnosti</strong>. Ako je bio dužan (npr. vatrogasac pri intervenciji), krivnja nije isključena, ali se <strong>može blaže kazniti</strong>.</p>
<p>Za razliku od opravdavajućih razloga (nužna obrana, opravdavajuća krajnja nužda), ovdje <strong>djelo ostaje protupravno</strong>; isključena je samo krivnja jer pravni poredak razumije snažan psihički pritisak u kojem se počinitelj našao. Zato je prema takvoj radnji i dalje dopuštena nužna obrana.</p>

<h3>Zablude — pregled</h3>
<p>Zabluda (<em>error</em>) je nesklad između predodžbe i stvarnosti. KZ razlikuje <strong>četiri vrste</strong>, s različitim učincima:</p>
<table>
<tr><th>Vrsta zablude</th><th>Članak</th><th>Učinak</th></tr>
<tr><td>o biću djela</td><td>čl. 30.</td><td>ne postupa s namjerom; otklonjiva: nehaj (ako je kažnjiv)</td></tr>
<tr><td>o okolnostima koje isključuju protupravnost</td><td>čl. 31.</td><td>ne kažnjava se za namjerno djelo; otklonjiva: nehaj</td></tr>
<tr><td>o protupravnosti</td><td>čl. 32.</td><td>neotklonjiva: nije kriv; otklonjiva: blaže kazniti</td></tr>
<tr><td>o okolnostima koje isključuju krivnju</td><td>čl. 22. st. 3.</td><td>otklonjiva: pravila o nehaju; neotklonjiva: nije kriv</td></tr>
</table>
<p><strong>Otklonjiva</strong> je zabluda koju je počinitelj mogao izbjeći da je iskoristio svoje sposobnosti (rezultat nepažnje); <strong>neotklonjiva</strong> je rezultat okolnosti na koje nije mogao utjecati.</p>

<h3>Zabluda o biću djela (čl. 30.)</h3>
<p>Počinitelj nije svjestan nekog <strong>zakonskog obilježja</strong> bića: radnje, objekta radnje, posljedice, uzročne veze ili modaliteta. Izostaje svijest o djelu, tj. intelektualna sastavnica namjere, pa takav počinitelj <strong>ne postupa s namjerom</strong> (st. 1.). Primjer: plaća lažnim novčanicama ne znajući da su lažne.</p>
<p>Ako je zabluda bila <strong>otklonjiva</strong>, kaznit će se za <strong>nehaj</strong>, ali samo ako zakon za to djelo propisuje kažnjavanje i za nehaj (st. 2.); nehajna djela kažnjiva su samo kad je to izričito propisano. Kod neotklonjive zablude otpada i nehaj, pa počinitelj nije kriv. Primjer izričitog propisivanja: kod silovanja zakon kažnjava počinitelja koji je bio u <em>otklonjivoj zabludi glede postojanja pristanka</em> kaznom zatvora do tri godine (<em>čl. 153. st. 3.</em>), odnosno od jedne do pet godina za teži oblik (st. 4.).</p>
<h3>Posebni slučajevi zablude o biću</h3>
<p><strong>Zabluda o objektu radnje</strong> (<em>error in persona vel in objecto</em>): počinitelj pogađa onu osobu koju je nanišanio, ali je pogrešno procijenio njezin identitet. Ako su objekti jednakovrijedni, zabluda je <strong>pravno irelevantna</strong>: tko ubije A misleći da je B, odgovara za dovršeno ubojstvo (<em>čl. 110.</em>). Ako je svojstvo objekta kvalifikatorna okolnost (npr. službena osoba kod teškog ubojstva iz <em>čl. 111.</em>), a počinitelj ga ne zna, kvalificira se prema njegovoj predodžbi (obično ubojstvo, ne teško).</p>
<p><strong>Aberratio ictus</strong> ('skretanje udarca'): počinitelj ispravno prepoznaje objekt, ali ga promaši i pogodi drugi. U svakom slučaju odgovara za <strong>pokušaj</strong> prema ciljanoj osobi. Za pogođenu osobu ovisi o njegovu odnosu prema njezinoj smrti: pristao li je (neizravna namjera), radi se o ubojstvu u stjecaju s pokušajem; ako je lakomisleno smatrao da se to neće dogoditi (svjesni nehaj), o prouzročenju smrti iz nehaja (<em>čl. 113.</em>). Neznatno odstupanje kauzalnog toka koje nije bitno za zamišljeni tijek također je irelevantno.</p>

<h3>Zabluda o okolnostima koje isključuju protupravnost (čl. 31.)</h3>
<p>Počinitelj pogrešno smatra da postoje okolnosti prema kojima bi djelo bilo <strong>dozvoljeno</strong>. Najčešći oblik je <strong>putativna nužna obrana</strong> (<em>puto</em> = mislim): počinitelj vjeruje da je napadnut, a napada nema. Takvo djelo ostaje protupravno, ali počinitelj <strong>nije kažnjiv za namjerno</strong> djelo (st. 1.). Ako je zabluda otklonjiva, kaznit će se prema pravilima o nehaju kad je nehaj propisan (st. 2.); ako je neotklonjiva, nije kriv. Isto vrijedi za <em>putativnu opravdavajuću krajnju nuždu</em> (umišljena opasnost).</p>

<h3>Zabluda o protupravnosti (čl. 32.)</h3>
<p>Počinitelj zna sva obilježja djela, ali ne zna da je ono zabranjeno. <strong>Neotklonjiva</strong> (nije bio dužan niti je mogao znati): <strong>nije kriv</strong>. <strong>Otklonjiva</strong> (bio je dužan i mogao znati): <strong>može se blaže kazniti</strong>. Tradicionalno pravilo <em>ignorantia legis neminem excusat</em> suvremeno je kazneno pravo napustilo, pa je ovo i stajalište KZ-a.</p>
<ul>
  <li><strong>Izravna</strong> zabluda: počinitelj ne zna da postoji norma koja njegovu radnju zabranjuje.</li>
  <li><strong>Neizravna</strong> zabluda: zna da je djelo u načelu zabranjeno, ali pogrešno smatra da u konkretnom slučaju postoji razlog isključenja protupravnosti koji zakon ne priznaje ili mu proširuje granice (npr. vjeruje da pristanak oštećenika na usmrćenje isključuje protupravnost).</li>
</ul>
<p>Razlikuju se i djela koja su zabranjena <em>po sebi</em> (<em>delicta per se</em>: ubojstvo, krađa, razbojništvo) od <em>čisto zabranjenih</em> (<em>delicta mere prohibita</em>), čija se protupravnost može spoznati samo poznavanjem propisa. Zabluda o protupravnosti vrlo je rijetka kod prvih, a češća kod drugih (sporedno kazneno zakonodavstvo).</p>

<h3>Zabluda o okolnostima koje isključuju krivnju (čl. 22. st. 3.)</h3>
<p>Počinitelj je u zabludi o okolnostima <em>ispričavajuće krajnje nužde</em> (putativna ispričavajuća krajnja nužda). Primjer: tko je pod prijetnjom pištoljem prisiljen ubiti drugoga, a pištolj je lažan, ali je počinitelj smatrao da je pravi. Ako je zabluda otklonjiva (npr. pištolj je očito lažan), kaznit će se prema pravilima o nehaju kad je nehaj propisan; ako je neotklonjiva, nije kriv. To je prema KZ-u jedini slučaj zablude o okolnostima koje isključuju krivnju.</p>

<h3>Dodatne pretpostavke kažnjivosti</h3>
<p>Katkad kaznenog djela nema, iako su ostvarena sva četiri formalna elementa (radnja, biće, protupravnost, krivnja) ili ga ima samo uz neku <strong>dodatnu</strong> okolnost koja ne pripada nijednom elementu. Dodatne pretpostavke mogu biti <strong>pozitivne</strong> (bez njih nema djela: objektivni uvjeti kažnjivosti) ili <strong>negativne</strong> (isključuju djelo: beznačajno djelo).</p>

<h3>Objektivni uvjeti kažnjivosti</h3>
<p>To su okolnosti uključene u zakonski opis koje <strong>ne pripadaju biću</strong> djela. Ne moraju biti obuhvaćene ni namjerom ni nehajem, pa se prema njima ne traži nikakav subjektivni odnos počinitelja. Primjer je <strong>sudjelovanje u tučnjavi</strong> (<em>čl. 122. st. 1.</em>, kazna zatvora do tri godine): kažnjava se samo sudjelovanje u tučnjavi ili napadu više osoba koji je imao za posljedicu <strong>smrt ili tešku tjelesnu ozljedu</strong>, a ta je posljedica objektivni uvjet kažnjivosti. Svrha propisa je dokazno rasterećenje: u masovnoj tučnjavi teško je utvrditi čiji je udarac izazvao posljedicu. Ako se utvrdi tko je neposredno kriv, odgovara za teže djelo (ubojstvo, tešku tjelesnu ozljedu, prouzročenje smrti iz nehaja), a ostali za sudjelovanje u tučnjavi. Takva su djela u KZ-u rijetka.</p>

<h3>Beznačajno djelo (čl. 33.)</h3>
<p>Nema kaznenog djela, iako su ostvarena njegova obilježja, ako su ispunjene <strong>tri pretpostavke</strong>:</p>
<ul>
  <li><strong>stupanj krivnje je nizak</strong>;</li>
  <li>djelo <strong>nije imalo posljedice ili su one neznatne</strong> (visina štete, jakost povrede pravnog dobra);</li>
  <li><strong>ne postoji potreba da počinitelj bude kažnjen</strong> (kriminalnopolitička pretpostavka).</li>
</ul>
<p>To je <strong>razlog isključenja kažnjivosti</strong>, filtar za bagatelni kriminalitet: biće obuhvaća i najmanje povrede dobra (uzimanje tuđe olovke ostvaruje biće krađe), a institut ispravlja nesklad između formalno ostvarenog bića i sadržajno beznačajnog djela. Načelo je staro: <em>de minimis non curat praetor</em>. Može se primijeniti na <strong>svako</strong> kazneno djelo (pa i na razbojništvo, npr. oduzimanje sladoleda djetetu), a pitanje se razmatra zasebno u svakom slučaju, sa stajališta <strong>pravnog poretka u cjelini</strong>, prema okolnostima u vrijeme djela. Počinitelj ne dobiva etiketu delikventa i ne ulazi u kaznenu evidenciju. <em>Naknadne</em> okolnosti (npr. naknada štete) ne utječu na beznačajnost, ali mogu biti olakotne pri odmjeravanju kazne.</p>
<p><strong>Za ispit:</strong> za svaku vrstu zablude pamtite tri stvari — na što se odnosi, što isključuje (namjeru, kažnjivost za namjerno djelo, krivnju) i što ako je otklonjiva.</p>`
    }
  },

  fazeDjela: {
    id: "u4faz1",
    name: "Faze: pripremanje, pokušaj, dobrovoljni odustanak",
    icon: "fa-stairs",
    color: "#be123c",
    flashcards: [
      { id: "u4c01a", question: "Koje faze čine kriminalni put (iter criminis) i kod kojih su djela moguće?", answer: "Odluka, pripremne radnje, pokušaj i dovršeno djelo. Faze su moguće samo kod namjernih djela; nehajna se javljaju samo kao dovršena.", explanation: "Odluka je jedina nužna faza; počinitelj ne mora proći sve. Nehaj isključuje odluku, pa i pripremu i pokušaj." },
      { id: "u4c02b", question: "Zašto se odluka o počinjenju djela ne kažnjava?", answer: "Ostaje u psihičkom životu osobe bez vanjske radnje: nitko ne smije biti kažnjen zbog misli (cogitationis poenam nemo patitur).", explanation: "Uz to se odluka uvijek može promijeniti i teško ju je dokazati." },
      { id: "u4c03c", question: "Što su pripremne radnje i koja je načelna kaznenopravna reakcija?", answer: "Radnje koje omogućuju ili olakšavaju počinjenje djela, a ne ulaze u biće (npr. nabava oružja). U pravilu se ne kažnjavaju.", explanation: "Iz njih se ne može sa sigurnošću zaključiti da će osoba ostvariti odluku. Vremenski i prostorno udaljene od bića." },
      { id: "u4c04d", question: "Zašto zakonodavac iznimno kažnjava pripremne radnje?", answer: "Radi zaštite osobito važnih pravnih dobara u ranijoj fazi i zbog posebne opasnosti pojedinih pripremnih radnji.", explanation: "Iznimka se propisuje u posebnom dijelu KZ-a." },
      { id: "u4c05e", question: "Po čemu se razlikuju delicta preparata i delicta sui generis?", answer: "Preparata kriminaliziraju pripremu točno određene skupine djela (čl. 103.). Sui generis su samostalna djela s općenitom pripremnom radnjom (čl. 330.).", explanation: "Čl. 103.: priprema djela iz čl. 88.–91. i 97.–102., zatvor 6 mj. do 5 g. Čl. 330.: izrada i nabava oružja, zatvor do 3 g." },
      { id: "u4c06f", question: "Odgovara li počinitelj i za pripremu i za djelo kad pripremano djelo pokuša ili dovrši?", answer: "Ne. Kažnjiva priprema gubi samostalno značenje: odgovara samo za pokušano ili dovršeno djelo (prolazni delikt).", explanation: "Primjer: nabavi sredstva za krivotvorenje pa izradi lažni novac, odgovara samo za krivotvorenje novca, ne i za čl. 283." },
      { id: "u4c07g", question: "Kako KZ određuje pokušaj (čl. 34. st. 1.)?", answer: "Tko s namjerom da počini kazneno djelo poduzme radnju koja prostorno i vremenski neposredno prethodi ostvarenju bića djela.", explanation: "Određenje daje i kriterij razgraničenja pripremnih radnji i pokušaja." },
      { id: "u4c08h", question: "Koja su tri elementa pokušaja?", answer: "Namjera počinjenja djela, započinjanje počinjenja (radnja neposredno prije bića) i nedovršenost djela (izostanak posljedice).", explanation: "Jedna subjektivna i dvije objektivne pretpostavke. Namjera je ista kao kod dovršenog djela." },
      { id: "u4c09i", question: "Što je nedovršeni, a što dovršeni pokušaj?", answer: "Nedovršeni: počinitelj započne radnju, ali je ne dovrši. Dovršeni: dovrši radnju, ali posljedica izostane.", explanation: "Razlika se procjenjuje prema planu počinitelja i važna je za vrstu dobrovoljnog odustanka." },
      { id: "u4c10j", question: "Kada je počinjenje započeto: koji se kriterij primjenjuje?", answer: "Radnjom koja barem djelomično ostvaruje biće ili je prema planu počinitelja neposredno vremenski i prostorno povezana s radnjom bića.", explanation: "Primjer: kanta benzina u podrumu je pokušaj ako se kuća pali odmah, a priprema ako za nekoliko dana." },
      { id: "u4c11k", question: "Kada je pokušaj kažnjiv?", answer: "Kad se za djelo može izreći kazna zatvora od pet godina ili teža kazna, ili zakon izričito propisuje kažnjavanje i za pokušaj.", explanation: "Primjeri: ubojstvo (čl. 110.) i silovanje (čl. 153.) po kazni; krađa (čl. 228. st. 5.) i krivotvorenje isprave (čl. 278. st. 4.) izričito." },
      { id: "u4c12l", question: "Kako se kažnjava počinitelj pokušaja (čl. 34. st. 2.)?", answer: "Može se blaže kazniti: ublažavanje je fakultativno pa sud može kazniti i u granicama propisanim za dovršeno djelo.", explanation: "Pokušaj je fakultativna osnova za ublažavanje kazne." },
      { id: "u4c13m", question: "Što je neprikladni pokušaj i što KZ dopušta (čl. 34. st. 3.)?", answer: "Počinitelj iz grube nerazumnosti pokuša djelo neprikladnim sredstvom ili prema neprikladnom objektu; može se osloboditi kazne.", explanation: "Primjer: pucanje iz plastičnog pištolja. Mora postupati iz grube nerazumnosti i držati da je pokušaj moguć." },
      { id: "u4c14n", question: "Što je temelj kažnjivosti pokušaja prema teorijama i što prihvaća KZ?", answer: "Objektivne: ugrožavanje pravnog dobra. Subjektivne: zločinačka volja. Mješovite (kao KZ): i volja i ugrožavanje.", explanation: "Subjektivna teorija ne razlikuje običan i neprikladni pokušaj. Objektivna razlikuje apsolutno i relativno neprikladan pokušaj." },
      { id: "u4c15o", question: "Što je dobrovoljni odustanak (čl. 35. st. 1.) i koji je učinak?", answer: "Počinitelj dobrovoljno prekine započeto djelo iako ga je mogao dovršiti ili nakon radnje spriječi posljedicu; može se osloboditi kazne.", explanation: "Fakultativna osnova oslobođenja od kazne; sud može kazniti i u okviru propisane kazne." },
      { id: "u4c16p", question: "Što znači dobrovoljnost odustanka?", answer: "Odluka je rezultat slobodnog samoodređenja počinitelja svjesnog da može dovršiti djelo (neću, iako bih mogao). Motiv je nebitan.", explanation: "Nije dobrovoljno ako ga je spriječio treći, ako se otkriven osjeća nesposobnim ili ga vanjske okolnosti pretežno uvjetuju." },
      { id: "u4c17q", question: "Po čemu se razlikuje odustanak od nedovršenog i od dovršenog pokušaja?", answer: "Nedovršeni: počinitelj prestaje s radnjom (pasivnost). Dovršeni: nakon radnje aktivno sprječava posljedicu (npr. hitna pomoć). Mora biti uspješan.", explanation: "Ako posljedica nastupi unatoč naporima, nema dobrovoljnog odustanka. Kod dovršenog je potrebno vrijeme do nastupa posljedice." },
      { id: "u4c18r", question: "Što propisuju čl. 35. st. 2. i st. 3.?", answer: "Oslobođenje od kazne i kad je počinitelj poduzeo radnju koja bi spriječila djelo, a ono je ostalo nedovršeno neovisno o njoj; isto za supočinitelja i sudionika.", explanation: "Primjer: obavijesti policiju o bombi koja je već uklonjena." },
      { id: "u4c19s", question: "Po čemu se dobrovoljni odustanak razlikuje od stvarnog kajanja?", answer: "Odustankom se sprječava dovršenje djela (samo u pokušaju); stvarno kajanje slijedi nakon dovršenja, a u posebnom dijelu je osnova oslobođenja (čl. 228. st. 4.).", explanation: "Primjer stvarnog kajanja: počinitelj vrati ukradenu stvar prije nego sazna da je otkriven." },
      { id: "u4c20t", question: "Što je formalno, a što materijalno dovršenje djela?", answer: "Formalno: ostvarena sva obilježja bića. Materijalno: počinitelj u potpunosti ostvari cilj. Često se poklapaju, razilaze kod trajnih djela i djela s ciljem.", explanation: "Primjer: krađa je formalno dovršena oduzimanjem, materijalno spremanjem stvari na sigurno." }
    ],
    quiz: [
      { id: "u4q01a", question: "Faze počinjenja djela (odluka, priprema, pokušaj) moguće su:", options: ["kod svih kaznenih djela","samo kod nehajnih djela","samo kod djela s teškom posljedicom","samo kod namjernih djela"], correct: 3 },
      { id: "u4q02b", question: "Pripremne radnje se u pravilu:", options: ["kažnjavaju kao pokušaj","ne kažnjavaju","kažnjavaju samo kod ubojstva","kažnjavaju blaže od pokušaja"], correct: 1 },
      { id: "u4q03c", question: "Počinitelj nabavi sredstva za krivotvorenje novca i zatim izradi lažni novac. Odgovara za:", options: ["samo krivotvorenje novca","krivotvorenje i izradu sredstava u stjecaju","samo izradu sredstava za krivotvorenje","pripremu kao samostalno djelo"], correct: 0 },
      { id: "u4q04d", question: "Pokušaj postoji kad počinitelj poduzme radnju koja:", options: ["prethodi odluci o počinjenju djela","se tek planira za dalju budućnost","olakšava počinjenje bilo kojeg djela","neposredno prethodi biću djela"], correct: 3 },
      { id: "u4q05e", question: "Počinitelj koji ispali hitac u žrtvu i promaši je, odgovara za:", options: ["dovršeno djelo prema namjeri","pokušaj prema svojoj namjeri","nehajno prouzročenje posljedice","pripremanje kaznenog djela"], correct: 1 },
      { id: "u4q06f", question: "Pokušaj je kažnjiv ako se za djelo može izreći kazna zatvora od:", options: ["jedne godine ili teža kazna","tri godine ili teža kazna","pet godina ili teža kazna","deset godina ili teža kazna"], correct: 2 },
      { id: "u4q07g", question: "Kazna za pokušaj je:", options: ["obvezno blaža od kazne za dovršeno djelo","uvijek jednaka kao za dovršeno djelo","u pravilu uvjetna osuda","fakultativno blaža"], correct: 3 },
      { id: "u4q08h", question: "Neprikladni pokušaj iz grube nerazumnosti:", options: ["nikada nije kažnjiv","uvijek se kažnjava kao dovršeno djelo","može se osloboditi kazne","pretvara se u pripremnu radnju"], correct: 2 },
      { id: "u4q09i", question: "Dobrovoljni odustanak nije moguć ako je počinitelj:", options: ["odustao iz sažaljenja prema žrtvi","odustao iz straha od osvete","prekinut radnjom trećeg koji ga spriječi","prekinuo radnju iako ju je mogao dovršiti"], correct: 2 },
      { id: "u4q10j", question: "Pri odustanku od dovršenog pokušaja počinitelj:", options: ["samo prestaje s radnjom počinjenja","aktivno sprječava posljedicu","čeka da posljedica sama izostane","predaje se policiji i priznaje"], correct: 1 },
      { id: "u4q11k", question: "Učinak dobrovoljnog odustanka prema KZ-u je da se počinitelj:", options: ["može osloboditi kazne","mora osloboditi kazne","kažnjava kao za pripremu","mora blaže kazniti"], correct: 0 },
      { id: "u4q12l", question: "Vraćanje ukradene stvari prije saznanja za otkrivanje je primjer:", options: ["dobrovoljnog odustanka od pokušaja","stvarnog kajanja","neprikladnog pokušaja","beznačajnog djela"], correct: 1 },
      { id: "u4q13m", question: "Kod nehajnih kaznenih djela pokušaj:", options: ["je moguć i kažnjiv","je moguć ako je posljedica teška","ne postoji jer nema odluke","postoji samo kod svjesnog nehaja"], correct: 2 }
    ],
    fillBlanks: [
      { id: "u4f01a", sentence: "Nitko ne smije biti kažnjen zbog misli: cogitationis poenam nemo _______.", answer: "patitur", hint: "Latinska maksima." },
      { id: "u4f02b", sentence: "Pripremna radnja koja gubi značenje kad djelo pređe u sljedeću fazu naziva se _______ delikt.", answer: "prolazni", hint: "Vrsta delikta prema funkciji u fazama." },
      { id: "u4f03c", sentence: "Pokušaj se prema KZ-u smije blaže kazniti, a ublažavanje je _______ osnova.", answer: "fakultativna", hint: "Vrsta osnove za ublažavanje kazne." },
      { id: "u4f04d", sentence: "Počinitelj koji iz grube nerazumnosti puca iz plastičnog pištolja čini _______ pokušaj.", answer: "neprikladni", hint: "Vrsta pokušaja iz čl. 34. st. 3." },
      { id: "u4f05e", sentence: "Odustanak je dobrovoljan kad počinitelj sam odluči da neće dovršiti djelo, iako je to _______.", answer: "mogao", hint: "Prošlo vrijeme modalnog glagola." },
      { id: "u4f06f", sentence: "Kod dobrovoljnog odustanka od dovršenog pokušaja počinitelj nakon radnje _______ nastup posljedice.", answer: "sprječava", hint: "Aktivno djelovanje, npr. poziv hitnoj." },
      { id: "u4f07g", sentence: "Uklanjanje posljedica nakon dovršenja djela, npr. vraćanje ukradene stvari, naziva se stvarno _______.", answer: "kajanje", hint: "Slijedi nakon dovršenja djela." },
      { id: "u4f08h", sentence: "Prema čl. 34. st. 1., pokušaj postoji ako radnja prethodi biću _______ i vremenski neposredno.", answer: "prostorno", hint: "Uz vremensku, druga dimenzija bliskosti." }
    ],
    learn: {
      id: "u4lea1",
      title: "Faze: pripremanje, pokušaj, dobrovoljni odustanak",
      content: `<h3>Faze počinjenja namjernog djela</h3>
<p>Od trenutka kad se kod počinitelja rodi ideja do nastupa posljedice namjerno djelo prolazi kroz više faza (<em>iter criminis</em>):</p>
<ol>
  <li><strong>stvaranje odluke</strong> o počinjenju djela,</li>
  <li><strong>pripremne radnje</strong>,</li>
  <li><strong>pokušaj</strong>,</li>
  <li><strong>dovršeno djelo</strong>.</li>
</ol>
<p>Faze su moguće <strong>samo kod namjernih djela</strong>. Kod nehajnih djela počinitelj ne stvara odluku o počinjenju, pa su pripremne radnje i pokušaj isključeni; nehajna se djela javljaju isključivo kao dovršena. Počinitelj ne mora proći sve faze: <strong>odluka je jedina nužna</strong> (npr. ubojstvo nožem nakon svađe bez ikakve pripreme), pokušaj postoji samo ako djelo nije dovršeno, a djelo može i ostati u pokušaju.</p>

<h3>Odluka o počinjenju djela</h3>
<p>Razmišljanje, planiranje i sama odluka odvijaju se u <strong>psihičkom životu</strong> osobe, bez vanjske manifestacije, pa nisu predmet kaznenog prava: <em>cogitationis poenam nemo patitur</em> (nitko ne trpi kaznu za misli). Uz to, i najčvršća se odluka može promijeniti i teško ju je dokazati.</p>

<h3>Pripremne radnje</h3>
<p><strong>Pripremne radnje</strong> su radnje koje <strong>omogućuju ili olakšavaju</strong> počinjenje djela, sadržajno su različite od radnje počinjenja i vremenski joj prethode. Mogu biti nabava sredstava (oružje, otrov), uklanjanje prepreka (isključivanje alarma radi krađe) ili druge radnje (namamljivanje žrtve u stan). One <strong>ne ulaze u biće</strong> djela kojem služe: nabava pištolja nije dio bića ubojstva i sama po sebi ne ugrožava život.</p>
<p>U suvremenom pravu prihvaćeno je da se one <strong>u pravilu ne kažnjavaju</strong>, jer se iz njih ne može sa sigurnošću zaključiti da će osoba ostvariti odluku. Iznimke postoje iz dva razloga: pojedina dobra zbog iznimne važnosti treba zaštititi već u ranoj fazi, a neke su pripremne radnje posebno opasne. Objektivne teorije traže da je radnjom ugroženo ili povrijeđeno dobro, a subjektivne smatraju da je dovoljno iskazana zločinačka volja.</p>
<h3>Delicta preparata i delicta sui generis</h3>
<p>Zakonodavac je u posebnom dijelu propisao djela koja su po sadržaju pripremne radnje:</p>
<ul>
  <li><strong>Delicta preparata</strong> — kriminaliziraju sve moguće pripremne radnje za određenu skupinu djela. Primjer: <em>pripremanje kaznenih djela protiv vrijednosti zaštićenih međunarodnim pravom</em> (<em>čl. 103.</em>): tko priprema počinjenje djela iz čl. 88.–91. i 97.–102., kaznit će se zatvorom od šest mjeseci do pet godina.</li>
  <li><strong>Delicta sui generis</strong> — samostalna djela s općenito opisanim pripremnim radnjama, koje nisu vezane uz točno određeno djelo. Primjeri: <em>izrada i nabavljanje oružja i sredstava namijenjenih počinjenju kaznenog djela</em> (<em>čl. 330.</em>, zatvor do tri godine: oružje, eksplozivne tvari, otrovi za koje zna da su namijenjeni počinjenju djela; st. 2. lažni ključ i sredstva za provaljivanje, do jedne godine) te <em>izrada, nabavljanje, posjedovanje, prodaja ili davanje na uporabu sredstava za krivotvorenje</em> (<em>čl. 283.</em>, zatvor do tri godine).</li>
</ul>
<p>Pravilo je jednako za obje skupine: <strong>stjecaj s pripremanim djelom nije moguć</strong>. Kažnjiva je samo ona priprema nakon koje nije došlo do pokušaja ni dovršenja. Ako počinitelj uđe u sljedeću fazu, priprema gubi svako značenje (<em>prolazni delikt</em>) i odgovara se samo za pokušano ili dovršeno djelo. Primjer: tko nabavi sredstva za krivotvorenje i izradi lažni novac, odgovara za krivotvorenje novca, ne i za čl. 283.; tko priprema ratni zločin (<em>čl. 91.</em>) pa ga pokuša, odgovara samo za pokušaj ratnog zločina, ne i za čl. 103.</p>

<h3>Pokušaj (čl. 34.)</h3>
<p>Prema <em>čl. 34. st. 1.</em> tko s <strong>namjerom</strong> da počini kazneno djelo poduzme radnju koja <strong>prostorno i vremenski neposredno prethodi ostvarenju bića</strong>, kaznit će se za pokušaj. Zakonska definicija ujedno daje kriterij razgraničenja pripreme i pokušaja.</p>
<h3>Elementi pokušaja</h3>
<ol>
  <li><strong>Namjera počinjenja djela</strong> (subjektivni element): počinitelj mora htjeti, biti siguran ili barem pristati na dovršenje; namjera je ista kao kod dovršenog djela i bez nje nema pokušaja. Usmjerenost namjere odlučuje o kvalifikaciji: isti događaj (hitac koji promaši) može biti pokušaj tjelesne ozljede, teške ozljede ili ubojstva.</li>
  <li><strong>Započinjanje počinjenja</strong> (objektivni element): počinitelj je započeo radnju koja se barem djelomično ostvaruje u biću (provala u kiosk s namjerom krađe, hitac iz pištolja). Uz biće se, kao dodatni kriterij, uzima <strong>plan počinitelja</strong>: i pripremna radnja je pokušaj ako je po planu neposredno povezana s radnjom počinjenja, tj. počinitelj odmah može prijeći na počinjenje bez daljnjih priprema. Isto kad posljednju radnju treba poduzeti žrtva (eksploziv u automobilu, otrov u vinu koje žrtva svakodnevno pije).</li>
  <li><strong>Nedovršenost djela</strong> (objektivni element): nisu ostvarena sva zakonska obilježja; kod materijalnih djela dovršeno je tek kad nastupi posljedica.</li>
</ol>
<p>Razlikuju se <strong>nedovršeni pokušaj</strong> (započeta radnja nije dovršena) i <strong>dovršeni pokušaj</strong> (radnja dovršena, a posljedica izostala).</p>

<h3>Kažnjavanje pokušaja</h3>
<p>Pokušaj je kažnjiv samo ako se za djelo može izreći <strong>kazna zatvora od pet godina ili teža kazna</strong>, ili ako zakon <strong>izričito</strong> propisuje kažnjavanje i za pokušaj (<em>čl. 34. st. 1.</em>). Primjeri: pokušaj ubojstva (<em>čl. 110.</em>, najmanje pet godina) i silovanja (<em>čl. 153.</em>, tri do osam godina) kažnjiv je po visini kazne; pokušaj krađe (<em>čl. 228. st. 5.</em>) i krivotvorenja isprave (<em>čl. 278. st. 4.</em>, zatvor do tri godine) izričito je propisan. Počinitelj pokušaja <strong>može se blaže kazniti</strong> (st. 2.), dakle ublažavanje je <strong>fakultativno</strong>.</p>
<p>Zašto se kažnjava pokušaj? <strong>Objektivne</strong> teorije: pokušaj je napad koji ugrožava pravno dobro. <strong>Subjektivne</strong>: temelj je zločinačka volja manifestirana u vanjskom svijetu. <strong>Mješovite</strong>, koje prevladavaju i prihvaćene su u KZ-u, polaze od oboje.</p>

<h3>Neprikladni pokušaj</h3>
<p>Počinitelj koji je <strong>iz grube nerazumnosti</strong> pokušao djelo <strong>neprikladnim sredstvom</strong> (plastični pištolj, vitamini kao 'otrov') ili <strong>prema neprikladnom objektu</strong> (pucanje u leš) <strong>može se osloboditi kazne</strong> (<em>čl. 34. st. 3.</em>). Počinitelj mora smatrati da će ostvariti sva obilježja (da ne zna da su sredstvo ili objekt neprikladni); neprikladnost se ocjenjuje objektivno, a bez grube nerazumnosti radi se o običnom pokušaju. Kažnjiv je za ista djela kao i običan pokušaj. Objektivne teorije razlikuju <strong>apsolutno</strong> neprikladan pokušaj (nikada ne može dovesti do posljedice: nekažnjiv) i <strong>relativno</strong> neprikladan (npr. nedovoljna količina otrova: kažnjiv uz obvezno ublažavanje); KZ te razlike ne poznaje i oslanja se na subjektivno-objektivne teorije.</p>

<h3>Dobrovoljni odustanak (čl. 35.)</h3>
<p>Postoji kad je počinitelj <strong>dobrovoljno prekinuo</strong> započeto počinjenje, iako je bio svjestan da je prema svim okolnostima radnju mogao dovršiti, ili je nakon dovršetka radnje <strong>spriječio nastupanje posljedice</strong> (<em>st. 1.</em>). Učinak: <strong>može se osloboditi kazne</strong> — fakultativna osnova, od kažnjavanja u granicama propisane kazne do potpunog oslobođenja.</p>
<h3>Elementi dobrovoljnog odustanka</h3>
<ul>
  <li><strong>Dobrovoljnost</strong>: odluku donosi samostalno, kao rezultat slobodnog samoodređenja, svjestan da može dovršiti djelo (formula 'neću dovršiti iako bih mogao'). Motiv je nebitan (sažaljenje ili strah od osvete). Nije dobrovoljno ako je odustanak isključivo ili pretežito uvjetovan vanjskim uzrocima (uočio da je otkriven, smatra da nije pripremljen, nepredviđene okolnosti), ako ga je spriječio treći ili je nesposoban dovršiti. Mora biti svjesno i voljno, ne slučajno ni iz neznanja.</li>
  <li><strong>Izostanak posljedice</strong>: odustanak mora biti uspješan; ako posljedica nastupi unatoč naporima, nema odustanka.</li>
</ul>
<h3>Vrste dobrovoljnog odustanka</h3>
<p>O vrsti odlučuje <strong>plan počinitelja</strong> (je li poduzeo sve što je smatrao potrebnim):</p>
<ul>
  <li><strong>od nedovršenog pokušaja</strong>: prekida započetu radnju (pasivnost; počinje daviti žrtvu, pa je pusti prije smrti),</li>
  <li><strong>od dovršenog pokušaja</strong>: nakon radnje aktivno sprječava posljedicu (hitac pogodi žrtvu, pa pozove hitnu pomoć). Moguće samo dok postoji razdoblje do posljedice; tko ispuca sve metke i promaši, ne može dobrovoljno odustati — to je običan pokušaj.</li>
</ul>
<p><em>St. 2.</em>: oslobođenje od kazne i kad je počinitelj dobrovoljno poduzeo radnju koja bi spriječila djelo, a ono je ostalo nedovršeno iz razloga neovisnog od njegove radnje (obavijesti policiju o eksplozivu koji je već uklonjen). <em>St. 3.</em>: isto za <strong>supočinitelja ili sudionika</strong>. Dobrovoljni odustanak moguć je <strong>samo u stadiju pokušaja</strong>.</p>
<h3>Stvarno kajanje i dovršenje djela</h3>
<p>Od odustanka valja razlikovati <strong>stvarno kajanje</strong>: djelo je već dovršeno, a počinitelj uklanja štetne posljedice. Zakon ga uzima u obzir u posebnom dijelu kao osnovu za oslobođenje od kazne, npr. <em>čl. 228. st. 4.</em>: tko vrati ukradenu stvar oštećeniku prije nego što je saznao da je otkriven.</p>
<p><strong>Dovršeno djelo</strong>: formalno dovršenje nastupa kad su ostvarena sva obilježja bića (kod djela povrede kad nastupi povreda, kod djela ugrožavanja kad nastupi opasnost). <strong>Materijalno</strong> dovršenje nastupa kad počinitelj ostvari cilj (krađa: formalno oduzimanjem, materijalno spremanjem na sigurno). Razilaze se kod trajnih djela i djela s ciljem; u međuvremenu je moguć pristup novih počinitelja i sudionika, a počinitelju se uračunavaju kvalifikatorna obilježja ostvarena nakon formalnog, a prije materijalnog dovršenja.</p>
<p><strong>Za ispit:</strong> pamtite redoslijed odluka, priprema, pokušaj, dovršeno djelo; što je kažnjivo, kada (pet godina ili izričito) i da su ublažavanje (čl. 34. st. 2.) i oslobođenje (čl. 34. st. 3., čl. 35.) <em>fakultativni</em>.</p>`
    }
  },

  sudjelovanjeStjecaj: {
    id: "u5sud1",
    name: "Sudjelovanje više osoba i stjecaj kaznenih djela",
    icon: "fa-people-arrows",
    color: "#0f766e",
    flashcards: [
      { id: "u5c01a", question: "Koje oblike sudjelovanja više osoba razlikuje KZ (čl. 36.–39.)?", answer: "Počinitelje (jedan, posredni, supočinitelji) i sudionike: poticatelja i pomagača.", explanation: "Razlikuju se prema doprinosu: počinitelji vladaju djelom, sudionici ga samo potiču ili olakšavaju." },
      { id: "u5c02b", question: "Što je restriktivno, a što ekstenzivno shvaćanje počinitelja i što prihvaća KZ?", answer: "Restriktivno: počinitelj je samo tko ostvari biće. Ekstenzivno: svi su počinitelji. KZ je blizu mješovite teorije vlasti nad djelom.", explanation: "Prema teoriji vlasti nad djelom počinitelj je tko doprinosom vlada procesom počinjenja; poticatelji i pomagači nemaju vlast nad djelom." },
      { id: "u5c04d", question: "Što je posredno počiniteljstvo (čl. 36. st. 1.)?", answer: "Počinitelj je osoba koja djelo počini posredstvom druge osobe, koristeći je kao oruđe i vladajući djelom.", explanation: "Primjer: liječnik daje sestri injekciju s otrovom ne znajući ona da je otrov; ili osoba pištoljem prisili liječnika." },
      { id: "u5c05e", question: "Koji su uvjeti supočiniteljstva (čl. 36. st. 2.)?", answer: "Više osoba, zajednička odluka i svaka sudjeluje u radnji ili na drugi način bitno pridonosi počinjenju. Svaka se kažnjava kao počinitelj.", explanation: "Zajednička odluka obuhvaća i podjelu uloga; može biti izričita ili konkludentna." },
      { id: "u5c06f", question: "Što je funkcionalna vlast nad djelom?", answer: "Supočinitelj je i tko poduzme radnju izvan bića ako bitno pridonosi: doprinos je conditio sine qua non planiranog počinjenja.", explanation: "Radnja koja samo olakšava je pomaganje. Kod delicta propria bez svojstva osoba ne može biti počinitelj." },
      { id: "u5c07g", question: "Po čemu se paralelno i sukcesivno supočiniteljstvo razlikuju od običnog?", answer: "Paralelno: nema zajedničke odluke, svatko odgovara za svoj doprinos. Sukcesivno: odluka naknadna, odgovara samo za dio u kojem je sudjelovao.", explanation: "Primjer sukcesivnog: pridruži se nakon provale u skladište i odgovara za običnu, ne tešku krađu." },
      { id: "u5c08h", question: "Na čemu se temelji nehajna odgovornost supočinitelja (čl. 36. st. 3.)?", answer: "Na zajedničkoj povredi dužne pažnje.", explanation: "U teoriji je sporno postoji li nehajno supočiniteljstvo jer nema zajedničke odluke; dio teoretičara to pokriva paralelnim počiniteljstvom." },
      { id: "u5c09i", question: "Što je poticanje (čl. 37. st. 1.) i kako se kažnjava poticatelj?", answer: "Namjerno utjecanje na drugoga da počini djelo; kažnjava se kao da ga je sam počinio.", explanation: "Poticatelj je u pravilu spiritus movens. Moguće samo prije odluke, na konkretno djelo, činjenjem, dvostrukom namjerom." },
      { id: "u5c10j", question: "Kada se poticatelj kažnjava iako djelo nije ni pokušano (čl. 37. st. 2.)?", answer: "Kao za pokušaj, ako je potaknuo na djelo za koje je pokušaj kažnjiv (neuspjelo poticanje). Osoba koju se neuspješno poticalo ne kažnjava se.", explanation: "Kad je osoba već odlučila, radi se o neprikladnom pokušaju poticanja pa se poticatelj može osloboditi kazne (st. 3.)." },
      { id: "u5c11k", question: "Što je pomaganje (čl. 38.) i kako se pomagač kažnjava?", answer: "Namjerno pomaganje drugome u počinjenju djela. Kažnjava se kao da ga je sam počinio, a može se i blaže kazniti.", explanation: "Fizičko (sredstva, uklanjanje prepreka) ili psihičko (unaprijed obećano prikrivanje). Moguće prije i tijekom, ne nakon počinjenja." },
      { id: "u5c12l", question: "Može li se pomagati nakon počinjenja djela?", answer: "Ne kao sudioništvo, osim ako je pomoć obećana unaprijed. Inače je to samostalno djelo, npr. pomoć počinitelju (čl. 303.) ili prikrivanje (čl. 244.).", explanation: "Neuspjelo pomaganje (djelo nije ni pokušano) nikada nije kažnjivo." },
      { id: "u5c13m", question: "Koju teoriju akcesornosti prihvaća KZ?", answer: "Limitiranu: za kažnjivost sudionika dovoljna je protupravna radnja počinitelja, njegova krivnja je irelevantna.", explanation: "Stroga akcesornost traži i krivnju počinitelja. Kod neuspjelog poticanja KZ se oslanja na principalnu teoriju." },
      { id: "u5c14n", question: "Kako se kažnjavaju supočinitelji i sudionici (čl. 39. st. 1.) i što je eksces?", answer: "Svaki prema svojoj krivnji. Za radnje izvan dogovora (eksces) odgovara samo onaj koji ih je počinio.", explanation: "Supočinitelji odgovaraju za sve dogovoreno, sudionici samo za ono obuhvaćeno njihovom namjerom i ostvareno." },
      { id: "u5c15o", question: "Koje osobne okolnosti nisu prenosive (čl. 39. st. 2.)?", answer: "Posebne osobne okolnosti zbog kojih zakon propisuje oslobođenje, ublažavanje kazne, blaži ili teži oblik djela uzimaju se u obzir samo kod koga postoje.", explanation: "Primjer: svojstvo majke kod usmrćenja djeteta (čl. 112. st. 2.) ne prenosi se na ostale." },
      { id: "u5c16p", question: "Što je idealni, a što realni stjecaj?", answer: "Idealni: jednom radnjom više djela. Realni: s više radnji više djela. Uvjet je da im se sudi istodobno u istom postupku.", explanation: "Mogu biti homogeni (istovrsna djela) ili heterogeni. KZ ih pri odmjeravanju kazne tretira jednako." },
      { id: "u5c17q", question: "Kako se kažnjava stjecaj (čl. 51. st. 1.–3.)?", answer: "Kazna za svako djelo, pa jedinstvena kazna: povišenje najviše pojedinačne, ali manje od zbroja; dugotrajni zatvor najviše pedeset godina.", explanation: "Jedinstvena kazna ne smije premašiti najveću mjeru dugotrajnog zatvora; uz zatvor i novčanu kaznu izriču se jedinstvene obje." },
      { id: "u5c18r", question: "Što je prividni stjecaj i koje odnose obuhvaća?", answer: "Radnjom se ostvaruju bića više djela, ali se osuđuje samo za jedno jer se nepravo iscrpljuje u njemu: specijalnost, supsidijarnost i konsumpcija.", explanation: "Primjer: ubojstvo na okrutan način ostvaruje čl. 110. i čl. 111., osuđuje se samo za teško ubojstvo." },
      { id: "u5c19s", question: "Što je formalna, a što materijalna supsidijarnost?", answer: "Formalna izričito proizlazi iz zakona (bludne radnje, čl. 155.). Materijalna iz smisla djela (zlouporaba položaja, čl. 291.; poticanje, pomaganje, supočiniteljstvo).", explanation: "Supsidijarno djelo primjenjuje se samo ako nije počinjeno primarno. Priprema je prolazni delikt prema pokušaju." },
      { id: "u5c20t", question: "Što je konsumpcija kao oblik prividnog stjecaja?", answer: "Nepravo je iscrpljeno u glavnom djelu: nekažnjivo naknadno djelo i tipično prateće djelo (npr. narušavanje doma uz tešku krađu).", explanation: "Nekažnjivo naknadno djelo ne smije povrijediti novo dobro, npr. pretaljivanje ukradenog nakita." },
      { id: "u5c21u", question: "Što je produljeno kazneno djelo (čl. 52.) i koja su ograničenja?", answer: "Više odvojenih namjernih radnji istih ili istovrsnih djela koje čine pravnu cjelinu. Ne može se raditi o napadu na život, tijelo, spolnu ili druge slobode osobe.", explanation: "Kazna do polovice veća od gornje mjere za utvrđeno djelo. Za krađu (do 3 g.) to je do 4 g. i 6 mj." }
    ],
    quiz: [
      { id: "u5q01a", question: "Restriktivno shvaćanje počinitelja polazi od toga da je počinitelj:", options: ["svaka osoba koja je utjecala na djelo","samo osoba koja je ostvarila biće","samo osoba koja je djelo smislila prva","osoba s najvećim udjelom u plijenu"], correct: 1 },
      { id: "u5q02b", question: "Tko pod prijetnjom pištolja prisili liječnika na prekid trudnoće, odgovara kao:", options: ["poticatelj liječnika","pomagač liječnika","posredni počinitelj","supočinitelj s liječnikom"], correct: 2 },
      { id: "u5q03c", question: "Supočiniteljstvo prema KZ-u traži:", options: ["samo istodobnu prisutnost na mjestu djela","samo nagovaranje drugoga na djelo","pomoć u prikrivanju nakon počinjenja djela","zajedničku odluku i bitan doprinos svakoga"], correct: 3 },
      { id: "u5q04d", question: "A i B bez dogovora i ne znajući jedan za drugoga daju otrov žrtvi. To je:", options: ["paralelno počiniteljstvo","sukcesivno supočiniteljstvo","posredno počiniteljstvo","lančano poticanje"], correct: 0 },
      { id: "u5q05e", question: "Supočinitelj koji se pridruži nakon provale u skladište odgovara za:", options: ["tešku krađu kao i ostali","samo za pomaganje u krađi","običnu krađu, za svoj doprinos","nijedno djelo, jer nije provalio"], correct: 2 },
      { id: "u5q06f", question: "Poticanje je moguće samo ako osoba:", options: ["još nije odlučila počiniti djelo","je već odlučila počiniti djelo","ima svojstvo službene osobe u službi","je maloljetna ili je neubrojiva"], correct: 0 },
      { id: "u5q07g", question: "Poticatelj koji je potaknuo na djelo za koje je pokušaj kažnjiv, ali djelo nije ni pokušano:", options: ["ne kažnjava se nikako","kažnjava se kao za dovršeno djelo","kažnjava se kao za pokušaj","kažnjava se samo ako je potaknuti kriv"], correct: 2 },
      { id: "u5q08h", question: "Pomagač se kažnjava:", options: ["uvijek blaže od počinitelja djela","kao počinitelj, a može se blaže kazniti","samo kad je počinitelj dovršio djelo","samo uz obvezno ublažavanje kazne na pola"], correct: 1 },
      { id: "u5q09i", question: "Osoba koja i potakne i pomogne u počinjenju djela odgovara za:", options: ["poticanje i pomaganje u stjecaju","samo za pomaganje, kao lakši oblik","poticanje i supočiniteljstvo zajedno","samo za poticanje, kao teži oblik"], correct: 3 },
      { id: "u5q10j", question: "Prema limitiranoj akcesornosti, sudionik se kažnjava ako je počinitelj:", options: ["ostvario protupravno djelo, makar neubrojiv","bio kriv za počinjeno djelo prije toga","osuđen pravomoćnom presudom prvog stupnja za to djelo","dovršio djelo i nanio imovinsku štetu"], correct: 0 },
      { id: "u5q11k", question: "Posebna osobna okolnost koja privilegira jednog supočinitelja:", options: ["prenosi se na sve ostale supočinitelje","prenosi se samo na pomagače i poticatelje djela","vrijedi samo za onoga kod koga postoji","isključuje krivnju svih ostalih supočinitelja"], correct: 2 },
      { id: "u5q12l", question: "Počinitelj jednom izjavom uvrijedi više osoba. Riječ je o:", options: ["realnom stjecaju","idealnom stjecaju","produljenom djelu","prividnom stjecaju"], correct: 1 },
      { id: "u5q13m", question: "Jedinstvena kazna za stjecaj:", options: ["jednaka je zbroju svih pojedinačnih kazni","jednaka je najvišoj pojedinačnoj kazni","povišenje najviše kazne, ispod zbroja","prosjek svih pojedinačnih kazni"], correct: 2 },
      { id: "u5q14n", question: "Produljeno kazneno djelo ne može se pravno označiti kod djela protiv:", options: ["imovine i novca","isprava i povjerenja","službene dužnosti","života i tijela"], correct: 3 }
    ],
    fillBlanks: [
      { id: "u5f01a", sentence: "Posredni počinitelj koristi drugu osobu kao _______ za počinjenje djela.", answer: "oruđe", hint: "Predmet kojim se nešto izvršava." },
      { id: "u5f02b", sentence: "Doprinos supočinitelja izvan bića mora biti conditio sine qua _______ planiranog počinjenja.", answer: "non", hint: "Latinski, završetak izraza." },
      { id: "u5f03c", sentence: "Tko potakne drugoga na djelo koje ne bude ni pokušano, čini _______ poticanje.", answer: "neuspjelo", hint: "Pokušaj poticanja." },
      { id: "u5f04d", sentence: "Prema načelu limitirane _______ sudionik odgovara ako počinitelj ostvari protupravno djelo.", answer: "akcesornosti", hint: "Ovisnost o radnji počinitelja." },
      { id: "u5f05e", sentence: "Radnje koje prelaze dogovoreno nazivaju se _______ i idu na teret samo onoga tko ih počini.", answer: "ekscesi", hint: "Odstupanje od zajedničke odluke." },
      { id: "u5f06f", sentence: "Odnos u kojem poseban zakon isključuje opći izražava maksima lex _______ derogat legi generali.", answer: "specialis", hint: "Prividni stjecaj." },
      { id: "u5f07g", sentence: "Prema čl. 52. KZ-a, za produljeno kazneno djelo može se izreći kazna za polovicu _______ od gornje mjere propisane za utvrđeno djelo.", answer: "veća", hint: "Komparativ pridjeva." },
      { id: "u5f08h", sentence: "Kod prividnog stjecaja počinitelj se osuđuje samo za jedno djelo jer se nepravo _______ u njemu.", answer: "iscrpljuje", hint: "Glagol u prezentu, 3. lice." }
    ],
    learn: {
      id: "u5lea1",
      title: "Sudjelovanje više osoba i stjecaj kaznenih djela",
      content: `<h3>Sudjelovanje više osoba u počinjenju djela</h3>
<p>Sudjelovanje više osoba je posebno opasan oblik kriminaliteta; KZ ga uređuje u <em>čl. 36.–39.</em> Prema doprinosu razlikuju se:</p>
<ul>
  <li><strong>počinitelji</strong>: počinitelj koji djelo čini sam, posredni počinitelj i supočinitelji,</li>
  <li><strong>sudionici</strong>: <strong>poticatelj</strong> (utječe na drugoga da počini djelo) i <strong>pomagač</strong> (olakšava, podupire počinjenje).</li>
</ul>
<p>Primjer: A i B zajedno provale u stan i uzmu novac (supočinitelji), C ih je nagovorio (poticatelj), D im je nabavio alat (pomagač). Tko prvo potiče ili pomaže, a zatim se pridruži kao počinitelj, odgovara samo kao počinitelj (prividni stjecaj: teži oblik isključuje lakši); tko istodobno potiče i pomaže, odgovara samo za poticanje, kao teži oblik sudioništva.</p>

<h3>Počiniteljstvo: teorije</h3>
<p><strong>Ekstenzivno</strong> shvaćanje (jedinstveni počinitelj) ne razlikuje osobe prema doprinosu: svaka je počinitelj, pa se sudioništvo zapravo niječe kao poseban institut. <strong>Restriktivno</strong> shvaćanje: počinitelj je samo tko počini radnju koju zakon određuje kao radnju počinjenja, tj. ostvari biće; ostali su sudionici. Prema tome nastale su tri skupine teorija:</p>
<ul>
  <li><strong>objektivne</strong> (restriktivne): formalno-objektivna teorija vezana uz radnju iz bića; preuska, jer zanemaruje osobe čiji je doprinos bio bitan; KZ je ne prihvaća,</li>
  <li><strong>subjektivne</strong> (ekstenzivne): počinitelj djelo hoće kao svoje (<em>animus auctoris</em>), sudionik kao tuđe (<em>animus socii</em>); ne vodi računa o doprinosu,</li>
  <li><strong>mješovite</strong>: osobito <strong>teorija vlasti nad djelom</strong>; počinitelj je tko je, s obzirom na doprinos, vladao procesom počinjenja djela. Subjektivna je komponenta volja za vladanje procesom, objektivna doprinos određene težine.</li>
</ul>

<h3>Počinitelj i posredni počinitelj (čl. 36. st. 1.)</h3>
<p>Počinitelj je osoba koja <strong>sama ili posredstvom druge osobe</strong> počini djelo. <strong>Posredni počinitelj</strong> koristi drugu osobu kao <em>oruđe</em> i ima <strong>posrednu vlast nad djelom</strong>: na strani neposrednog počinitelja postoje okolnosti zbog kojih djelo nije u njegovoj vlasti. To je zabluda (liječnik s namjerom ubojstva daje sestri injekciju s otrovom, a ona ne zna da je otrov) ili prisila (osoba pištoljem prisili liječnika). Sporno je radi li se o posrednom počiniteljstvu ili poticanju kad se koriste osobe koje nisu krive (djeca, neubrojive osobe): ako su potpuno ovisne o tuđoj volji, posredno počiniteljstvo (otac nagovori petogodišnjeg sina da ubije majku), a ako same odlučuju, poticanje.</p>

<h3>Supočiniteljstvo (čl. 36. st. 2.)</h3>
<p>Više osoba <strong>na temelju zajedničke odluke</strong> počini djelo tako da <strong>svaka sudjeluje u počinjenju radnje ili na drugi način bitno pridonese</strong>; svaka se kažnjava kao počinitelj. Pretpostavke:</p>
<ul>
  <li><strong>zajednička odluka</strong>: svijest i volja o zajedničkom počinjenju s podjelom uloga; može biti izričita, šutnjom ili konkludentnim radnjama; donosi se prije počinjenja, ali i nakon početka a prije dovršetka (<strong>sukcesivno</strong> supočiniteljstvo: naknadno pridruženi odgovara samo za svoj doprinos),</li>
  <li><strong>zajedničko sudjelovanje</strong>: radnja iz bića (izravna vlast nad djelom) ili radnja izvan bića koja <strong>bitno pridonosi</strong> (funkcionalna vlast nad djelom); doprinos mora biti <em>conditio sine qua non</em> planiranog počinjenja, a ne bilo koja radnja koja samo olakšava.</li>
</ul>
<p>Kod <strong>delicta propria</strong> i neprave nečinjenja teorija vlasti nad djelom ne dolazi u obzir: osoba bez zakonom određenog svojstva ne može biti počinitelj, nego najviše pomagač (npr. kod neovlaštenog otkrivanja profesionalne tajne, <em>čl. 145. st. 1.</em>, zatvor do jedne godine, počinitelj može biti samo osoba kojoj je podatak povjeren u obavljanju zvanja).</p>
<p><strong>Paralelno počiniteljstvo</strong>: više osoba zajedno prouzroči posljedicu bez zajedničke odluke. Svatko odgovara za <strong>vlastiti kauzalni doprinos</strong> (A daje otrov, a B prije toga ustrijeli žrtvu: A za pokušaj, B za dovršeno ubojstvo; da su se dogovorili, oboje za dovršeno). Dva vozača koja neovisno izazovu nesreću nisu supočinitelji.</p>
<p><strong>Nehajno supočiniteljstvo</strong>: nehajna odgovornost temelji se na <strong>zajedničkoj povredi dužne pažnje</strong> (<em>čl. 36. st. 3.</em>). U teoriji je sporno jer nedostaje zajednička odluka.</p>

<h3>Sudioništvo: poticanje (čl. 37.)</h3>
<p>Poticanje je <strong>namjerno</strong> utjecanje na drugu osobu da počini određeno djelo; poticatelj se kažnjava <strong>kao da je sam počinio djelo</strong> (st. 1.) i u pravilu je <em>spiritus movens</em>. Značajke:</p>
<ul>
  <li>moguće samo ako osoba još <strong>nije odlučila</strong> počiniti djelo; ako jest, radi se o neprikladnom pokušaju poticanja,</li>
  <li><strong>dvostruka namjera</strong> prema određenom počinitelju (ili krugu osoba) i određenom, konkretiziranom djelu; poticanje neodređenog kruga (čitatelji novina) može biti samostalno djelo, npr. <em>javno poticanje na nasilje i mržnju</em> (<em>čl. 325.</em>, zatvor do tri godine),</li>
  <li>samo <strong>činjenjem</strong> (nagovaranje, obećanje nagrade, molba), nikad nečinjenjem,</li>
  <li><strong>lančano poticanje</strong>: svaki u lancu mora imati predodžbu o glavnom djelu i poznavati sljedećeg, ne nužno počinitelja.</li>
</ul>
<h3>Neuspjelo poticanje</h3>
<p>Ako potaknuti ne počini ni pokušaj, radi se o neuspjelom poticanju: poticatelj se kažnjava kao za pokušaj, ali samo ako je potaknuo na djelo za koje je pokušaj kažnjiv (<em>čl. 37. st. 2.</em>). Osoba koju se neuspješno poticalo ne kažnjava se jer nije učinila ništa protupravno. <em>St. 3.</em>: kod neprikladnog pokušaja poticanja poticatelj se može osloboditi kazne.</p>

<h3>Pomaganje (čl. 38.)</h3>
<p>Pomagač <strong>namjerno</strong> pomaže drugome u počinjenju: podupire, olakšava, ubrzava, ali ne sudjeluje u radnji niti bitno doprinosi. Kažnjava se <strong>kao da je sam počinio djelo, a može se i blaže kazniti</strong>. Namjera mora obuhvatiti određenog počinitelja i djelo u glavnim crtama. Radnje mogu biti <strong>fizičke</strong> (sredstva, uklanjanje prepreka) i <strong>psihičke</strong> (unaprijed obećano prikrivanje), a i nečinjenjem (čuvar ostavi vrata otključana). Psihičko pomaganje sliči poticanju: razlika je je li odluka već donesena (pomaganje) ili ne (poticanje).</p>
<p>Pomaganje je moguće <strong>prije i tijekom, ne nakon</strong> počinjenja. Naknadna pomoć može biti samostalno djelo (<em>čl. 303.</em>, pomoć počinitelju: zatvor od šest mjeseci do pet godina; <em>čl. 244.</em>, prikrivanje: do tri godine) ili iznimno pomaganje ako je pomoć obećana unaprijed. Neuspjelo pomaganje nikad nije kažnjivo; ako djelo ostane u pokušaju, pomagač se kažnjava samo ako je pokušaj kažnjiv.</p>

<h3>Akcesornost sudioništva</h3>
<p>Prema <strong>akcesornoj</strong> teoriji doprinos sudionika postaje relevantan tek kad je počinitelj ušao u kažnjivu zonu (npr. kod krađe dovoljan je pokušaj, kod privilegirane krađe nužno je dovršenje jer pokušaj nije kažnjiv). Prema <strong>strogoj</strong> akcesornosti potrebno je da je počinitelj i kriv, što stvara praznine u kažnjavanju. KZ je prihvatio <strong>limitiranu</strong> akcesornost: dovoljno je da počinitelj ostvari biće i da nema razloga isključenja protupravnosti; njegova je <strong>krivnja irelevantna</strong> (tko pomogne neubrojivom u ubojstvu, kažnjava se za pomaganje u ubojstvu). Kod <em>neuspjelog poticanja</em> KZ se oslanja na <strong>principalnu</strong> teoriju (samostalna radnja sudionika), ali ograničeno: kažnjivost ovisi o kažnjivosti pokušaja.</p>

<h3>Krivnja i kažnjavanje (čl. 39.)</h3>
<p>Svaki supočinitelj i sudionik kažnjava se <strong>prema svojoj krivnji</strong> (st. 1.). Krivnja je individualna: supočinitelji odgovaraju za sve što je izričito ili prešutno dogovoreno (za sav ukradeni novac, ne samo za svoj dio), a <strong>eksces</strong> idu na teret samo počinitelja (supočinitelj koji samovoljno ubije blagajnicu odgovara za ubojstvo, ostali za razbojništvo). Sudionici odgovaraju samo za namjeru: ne odgovaraju za ekscese počinitelja, a ako počinitelj počini manje, samo za ostvareno.</p>
<p><strong>Neprenosive okolnosti</strong> (st. 2.): posebne osobne okolnosti zbog kojih zakon propisuje oslobođenje od kazne, ublažavanje, blaži ili teži oblik djela uzimaju se u obzir samo onome kod koga postoje (npr. svojstvo majke kod usmrćenja djeteta, <em>čl. 112. st. 2.</em>; otac koji zajedno s majkom usmrti novorođenče odgovara za teško ubojstvo; bezobzirna osveta). Ista je priroda isključenja krivnje (neubrojivost). <strong>Prenosive</strong> su okolnosti koje nisu strogo osobne (mala vrijednost ukradene stvari koristi i pomagaču; okrutan način ubojstva tereti i pomagača ako ga je obuhvatio namjerom).</p>

<h3>Stjecaj kaznenih djela</h3>
<p>Stjecaj postoji kad se počinitelju u <strong>jednom postupku sudi za više djela</strong>. <strong>Idealni</strong> stjecaj: jednom radnjom više djela (jednom izjavom uvrijedi više osoba). <strong>Realni</strong>: više radnji, više djela (krađa, pa silovanje); ne treba vremenska, prostorna ni sadržajna povezanost. Oba mogu biti <strong>homogena</strong> (dva ubojstva) ili <strong>heterogena</strong> (prijevara i tjelesna ozljeda); KZ ih kod odmjeravanja kazne tretira jednako.</p>
<p>Prethodno pitanje je je li riječ o jednoj ili više radnji (učenje o jedinstvu radnje). Jedinstvena radnja u <strong>prirodnom</strong> smislu: više činova obuhvaćeno jedinstvenom odlukom, vremenski i prostorno usko povezano. U <strong>pravnom</strong> smislu jedinstvena radnja su složena djela (silovanje: sila i spolni odnošaj), trajna djela i produljeno djelo.</p>
<h3>Kažnjavanje stjecaja (čl. 51.)</h3>
<ol>
  <li>sud utvrdi <strong>kaznu za svako djelo</strong>, pa izrekne <strong>jedinstvenu kaznu</strong> na temelju ocjene osobnosti počinitelja i djela u njihovoj ukupnosti;</li>
  <li>jedinstvena kazna je <strong>povišenje najviše pojedinačne</strong>, ali <strong>ne smije doseći zbir</strong> pojedinačnih kazni niti premašiti najveću mjeru dugotrajnog zatvora, odnosno novčane kazne;</li>
  <li>ako zbroj pojedinačnih kazni dugotrajnog zatvora prelazi pedeset godina, može se izreći jedinstvena kazna dugotrajnog zatvora od <strong>pedeset godina</strong>;</li>
  <li>ako su utvrđene i zatvor i novčana kazna, izriče se jedinstvena kazna zatvora i jedinstvena novčana kazna.</li>
</ol>

<h3>Prividni stjecaj</h3>
<p>Počinitelj ostvaruje bića više djela, ali se osuđuje <strong>samo za jedno</strong>, jer se cjelokupno nepravo iscrpljuje u njemu. Tri odnosa:</p>
<ul>
  <li><strong>Specijalnost</strong> (<em>lex specialis derogat legi generali</em>): jedno djelo sadrži sva obilježja drugoga i još barem jedno. Najčešće odnos temeljnog i kvalificiranog ili privilegiranog oblika: ubojstvo na okrutan način ostvaruje biće ubojstva (<em>čl. 110.</em>, zatvor najmanje pet godina) i teškog ubojstva (<em>čl. 111.</em>, najmanje deset godina ili dugotrajni zatvor), a osuđuje se za teško. Razbojništvo (<em>čl. 230.</em>) specijalno je prema krađi.</li>
  <li><strong>Supsidijarnost</strong> (<em>lex primaria derogat legi subsidiariae</em>): supsidijarno djelo šire je i primjenjuje se samo ako nije počinjeno primarno. <strong>Formalna</strong> proizlazi iz zakona: bludne radnje (<em>čl. 155.</em>) postoje samo ako nije počinjen ni pokušan teži spolni delikt. <strong>Materijalna</strong> iz smisla: zlouporaba položaja i ovlasti (<em>čl. 291.</em>), odnos poticanja, pomaganja i supočiniteljstva te prethodni (prolazni) delikti: priprema prema pokušaju, pokušaj prema dovršenju.</li>
  <li><strong>Konsumpcija</strong> (<em>lex consumens derogat legi consumptae</em>): iz kriminalnopolitičkih razloga nepotrebno je kažnjavati za sva djela. <em>Nekažnjivo naknadno djelo</em>: počinitelj osigurava ili iskorištava korist od prethodnog djela, a ne povređuje novo dobro (ukrade nakit pa ga pretali: samo krađa). <em>Tipično prateće djelo</em>: lakše djelo koje redovito prati glavno, npr. narušavanje nepovredivosti doma (<em>čl. 141.</em>) uz tešku krađu provaljivanjem (<em>čl. 229.</em>).</li>
</ul>

<h3>Produljeno kazneno djelo (čl. 52.)</h3>
<p>Počinitelj <strong>s namjerom</strong> izvrši više odvojenih radnji u prirodnom smislu kojima ostvaruje <strong>biće istog ili istovrsnih djela</strong>, ako one zbog <strong>prostorne i vremenske povezanosti</strong> čine jedinstvenu cjelinu u pravnom smislu. Pretpostavke su kumulativne. To je povoljna konstrukcija za serijske počinitelje (blagajnica koja svakodnevno potkrada, provale u više automobila na istom parkiralištu). Ograničenja:</p>
<ul>
  <li>samo <strong>namjerna</strong> djela (ne nehajna),</li>
  <li><strong>ne može</strong> se raditi o djelima koja su napad na život, tijelo, spolnu ili druge slobode osobe (ubojstvo više osoba je stjecaj),</li>
  <li>kod <strong>istovrsnih</strong> djela označava se prema najtežem; kod <strong>istih</strong> uzima se zbroj vrijednosti svih pribavljenih stvari, prava i koristi.</li>
</ul>
<p>Kazna: može se izreći <strong>za polovicu veća od gornje mjere</strong> propisane za utvrđeno djelo, ali ne preko gornje mjere za tu vrstu kazne (<em>čl. 52. st. 5.</em>). Za krađu (<em>čl. 228. st. 1.</em>, zatvor do tri godine) to je do četiri godine i šest mjeseci.</p>
<p><strong>Za ispit:</strong> razlikujte sudjelovanje (tko ima vlast nad djelom, što je akcesornost, što je prenosivo) i stjecaj (idealni/realni, jedinstvena kazna, tri odnosa prividnog stjecaja, ograničenja produljenog djela).</p>`
    }
  },

  kazneSvrhaVrste: {
    id: "v06k01",
    name: "Kazne: svrha, vrste, zatvor, novčana kazna, rad za opće dobro",
    icon: "fa-gavel",
    color: "#a16207",
    flashcards: [
      { id: "v06c01", question: "Što je svrha kažnjavanja (čl. 41.)?", answer: "Izraziti društvenu osudu, jačati povjerenje u pravni poredak, utjecati na počinitelja i druge te omogućiti počinitelju ponovno uključivanje u društvo.", explanation: "Mješovita (retributivno-preventivna) svrha: osuda, generalna i specijalna prevencija te rehabilitacija." },
      { id: "v06c02", question: "Koje su vrste kazni prema KZ-u (čl. 40. st. 1.)?", answer: "Novčana kazna, zatvor i dugotrajni zatvor.", explanation: "Hrvatska nema doživotni zatvor. Maloljetnički zatvor je posebna kazna maloljetničkog kaznenog prava, ne dio ove trojke." },
      { id: "v06c03", question: "Koje se kazne izriču kao glavne, a koje i kao sporedne (čl. 40. st. 2.–3.)?", answer: "Novčana kazna može biti glavna i sporedna; zatvor i dugotrajni zatvor mogu se izreći samo kao glavne kazne.", explanation: "Glavna kazna se izriče samostalno; sporedna samo uz glavnu." },
      { id: "v06c04", question: "Kada sud može izreći novčanu kaznu kao glavnu umjesto zatvora, a kada kao sporednu (čl. 40. st. 4.–5.)?", answer: "Kao glavnu kad je propisan zatvor do tri godine; kao sporednu za djela iz koristoljublja, i kad nije propisana, ako je izrečen zatvor.", explanation: "Kumulacija zatvora i novčane kazne moguća je samo za koristoljubiva djela ili kad je zakon tako propisao." },
      { id: "v06c05", question: "Što je rad za opće dobro u sustavu kazni (čl. 40. st. 6.)?", answer: "Nije samostalna kazna, nego se izriče kao zamjena za kaznu zatvora ili novčanu kaznu.", explanation: "Zato ne stoji na popisu vrsta kazni iz st. 1." },
      { id: "v06c06", question: "Koliko traje kazna zatvora (čl. 44. st. 1.)?", answer: "Najmanje tri mjeseca, najviše dvadeset godina.", explanation: "Opći minimum i maksimum. Kod zamjene novčane kazne zatvor može biti i kraći od tri mjeseca (čl. 44. st. 3.)." },
      { id: "v06c07", question: "Na što se odmjerava kazna zatvora (čl. 44. st. 2. i 4.)?", answer: "Do šest mjeseci na pune mjesece i dane; dulja od šest mjeseci na pune godine i mjesece. Zatvor do jedne godine može se izvršavati u domu.", explanation: "U stjecaju se jedinstvena kazna dulja od šest mjeseci može izreći i na pune dane." },
      { id: "v06c08", question: "Kada se smije izreći kratkotrajna kazna zatvora do šest mjeseci (čl. 45.)?", answer: "Samo ako se očekuje da se novčana kazna ili rad za opće dobro neće moći izvršiti, ili se njima ni uvjetnom osudom ne bi ostvarila svrha kažnjavanja.", explanation: "Iznimnost se ne odnosi na zatvor kao zamjenu za neplaćenu novčanu kaznu, neizvršen rad ili opozvanu uvjetnu osudu." },
      { id: "v06c09", question: "Što je kazna dugotrajnog zatvora (čl. 46.)?", answer: "Kazna od 21 do 40 godina (iznimno 50 u stjecaju), izriče se na pune godine, a ne može se izreći osobi mlađoj od osamnaest godina u vrijeme djela.", explanation: "Najteža kazna; nijednom djelu nije propisana kao jedina kazna. Zamjena za ukinutu smrtnu kaznu." },
      { id: "v06c10", question: "Kako se novčana kazna izriče i u kojem rasponu (čl. 42. st. 1.)?", answer: "U dnevnim iznosima: od 30 do 360; do 500 kad je to izričito propisano, a za koristoljubiva djela do 1000 dnevnih iznosa.", explanation: "Sustav dnevnih globa: broj dnevnih iznosa × visina dnevnog iznosa." },
      { id: "v06c11", question: "Kako se utvrđuje broj, a kako visina dnevnog iznosa (čl. 42. st. 3.–4.)?", answer: "Broj prema okolnostima iz čl. 47. (bez imovinskih prilika); visina prema prihodima, imovini i troškovima uzdržavanja, od 5,00 do 2500,00 eura.", explanation: "Dvije faze omogućuju da isti broj iznosa pogodi bogatijeg i siromašnijeg počinitelja razmjerno." },
      { id: "v06c12", question: "Kada se plaća novčana kazna (čl. 42. st. 6.–7.)?", answer: "U roku koji odredi sud, od 30 dana do šest mjeseci; može se naložiti obročna otplata do jedne godine; uz pogoršanje prilika rok se produljuje do 24 mjeseca.", explanation: "Produljenje traži zahtjev osuđenika i pogoršanje bez njegove krivnje nakon presude." },
      { id: "v06c13", question: "Što slijedi ako novčana kazna nije plaćena (čl. 43.)?", answer: "Prisilna naplata; ako ne uspije u tri mjeseca, uz pristanak rad za opće dobro (2 sata po dnevnom iznosu, najviše 720 sati); naposljetku zatvor.", explanation: "Zatvor: jedan dnevni iznos = jedan dan, najviše dvanaest mjeseci. Plaćanjem se izvršenje zamjene obustavlja." },
      { id: "v06c14", question: "Što se rada za opće dobro tiče: što se zamjenjuje i uz koje uvjete (čl. 55. st. 1., 2., 5.)?", answer: "Novčana kazna manja od 360 dnevnih iznosa ili zatvor kraći od jedne godine; samo uz pristanak osuđenika; ne već osuđenima na zatvor dulji od šest mjeseci.", explanation: "Bez pristanka se izvršava kazna koju je sud zamijenio radom." },
      { id: "v06c15", question: "Kako se rad za opće dobro izvršava (čl. 55. st. 3., 6., 10.)?", answer: "Dva sata rada za jedan dan zatvora ili dnevni iznos; u roku od mjesec dana do dvije godine, bez naknade, uz nadzor tijela za probaciju.", explanation: "Sadržaj rada određuje probacija u dogovoru s osuđenikom, prema njegovim sposobnostima." },
      { id: "v06c16", question: "Što se uračunava u izrečenu kaznu (čl. 54.)?", answer: "Vrijeme u pritvoru, istražnom zatvoru i svako drugo oduzimanje slobode; jedan dan izjednačen je s jednim danom zatvora i jednim dnevnim iznosom.", explanation: "Uračunava se u zatvor, dugotrajni zatvor i novčanu kaznu." }
    ],
    quiz: [
      { id: "v06q01", question: "Svrha kažnjavanja prema KZ-u (čl. 41.) obuhvaća i:", options: ["osvetu u ime žrtve i njezine obitelji","isključivo zastrašivanje budućih počinitelja","ponovno uključivanje počinitelja u društvo","naknadu štete oštećeniku iz počiniteljeve imovine"], correct: 2 },
      { id: "v06q02", question: "Vrste kazni prema čl. 40. st. 1. KZ-a jesu:", options: ["novčana kazna, zatvor i dugotrajni zatvor","novčana kazna, zatvor i doživotni zatvor","zatvor, dugotrajni zatvor i rad za opće dobro","novčana kazna, zatvor i uvjetna osuda"], correct: 0 },
      { id: "v06q03", question: "Opći raspon kazne zatvora (čl. 44. st. 1.) je:", options: ["od šest mjeseci do dvadeset godina","od jednog mjeseca do petnaest godina","od tri mjeseca do trideset godina","od tri mjeseca do dvadeset godina"], correct: 3 },
      { id: "v06q04", question: "Kazna dugotrajnog zatvora traje:", options: ["od 20 do 40 godina, iznimno 50 u stjecaju","od 21 do 40 godina, iznimno 50 u stjecaju","od 21 do 30 godina, iznimno 40 u stjecaju","od 25 do 50 godina, iznimno 60 u stjecaju"], correct: 1 },
      { id: "v06q05", question: "Opći raspon broja dnevnih iznosa novčane kazne (čl. 42. st. 1.) je:", options: ["od 10 do 360 dnevnih iznosa","od 30 do 500 dnevnih iznosa","od 30 do 360 dnevnih iznosa","od 60 do 720 dnevnih iznosa"], correct: 2 },
      { id: "v06q06", question: "Visina jednog dnevnog iznosa kreće se od:", options: ["5,00 do 2500,00 eura","10,00 do 2500,00 eura","5,00 do 5000,00 eura","20,00 do 10 000,00 eura"], correct: 0 },
      { id: "v06q07", question: "Kratkotrajni zatvor do šest mjeseci smije se izreći samo:", options: ["ako je počinitelj ranije osuđivan za isto ili slično kazneno djelo","ako je djelo počinjeno s izravnom namjerom i uz otegotne okolnosti","ako počinitelj sam zatraži izdržavanje zatvora umjesto novčane kazne","ako se alternative ne mogu izvršiti ili ne ostvaruju svrhu"], correct: 3 },
      { id: "v06q08", question: "Pri zamjeni novčane kazne radom za opće dobro jedan dnevni iznos zamjenjuje se s:", options: ["jednim satom rada","dva sata rada","četiri sata rada","osam sati rada"], correct: 1 },
      { id: "v06q09", question: "Sud određuje rok plaćanja novčane kazne od trideset dana do najviše:", options: ["tri mjeseca","devet mjeseci","šest mjeseci","jedne godine"], correct: 2 },
      { id: "v06q10", question: "Zatvor kao zamjena za nenaplaćenu novčanu kaznu (čl. 43. st. 4.) ne može biti dulji od:", options: ["šest mjeseci","dvanaest mjeseci","dvadeset četiri mjeseca","tri mjeseca"], correct: 1 },
      { id: "v06q11", question: "Kazna dugotrajnog zatvora ne može se izreći počinitelju koji u vrijeme djela nije navršio:", options: ["osamnaest godina","šesnaest godina","dvadeset jednu godinu","četrnaest godina"], correct: 0 },
      { id: "v06q12", question: "Rad za opće dobro može se izvršiti:", options: ["na odluku suda, neovisno o volji osuđenika","uz naknadu prema tarifi tijela za probaciju","isključivo kao sporedna kazna uz zatvor","samo uz pristanak osuđenika"], correct: 3 }
    ],
    fillBlanks: [
      { id: "v06f01", sentence: "Novčana kazna izriče se u _______ iznosima.", answer: "dnevnim", hint: "Sustav koji omogućuje uvažavanje imovinskih prilika počinitelja." },
      { id: "v06f02", sentence: "Kazna zatvora ne može biti kraća od tri mjeseca niti dulja od _______ godina.", answer: "dvadeset", hint: "Opći maksimum kazne zatvora." },
      { id: "v06f03", sentence: "Rad za opće dobro izvršava se samo uz _______ osuđenika.", answer: "pristanak", hint: "Bez toga se rad ne smije provesti." },
      { id: "v06f04", sentence: "Zatvor koji dolazi kao zamjena za nenaplaćenu novčanu kaznu naziva se _______ zatvor.", answer: "supletorni", hint: "Krajnje sredstvo nakon iscrpljenih mogućnosti naplate." },
      { id: "v06f05", sentence: "Kazna dugotrajnog zatvora izriče se samo na pune _______.", answer: "godine", hint: "Jedinica odmjeravanja, grublja od mjeseci i dana." },
      { id: "v06f06", sentence: "Zatvor i dugotrajni zatvor mogu se izreći samo kao _______ kazne.", answer: "glavne", hint: "Pridjev iz podjele kazni prema samostalnosti izricanja." },
      { id: "v06f07", sentence: "Pri zamjeni nenaplaćene novčane kazne radom za opće dobro, rad ne smije premašiti _______ sati.", answer: "sedamsto dvadeset", hint: "Gornja granica izražena u satima." }
    ],
    learn: {
      id: "v06l01",
      title: "Kazne: svrha, vrste, zatvor, novčana kazna, rad za opće dobro",
      content: `<h3>Kaznenopravne sankcije i mjesto kazne u njima</h3>
<p>Kaznenopravne sankcije su reakcija društva na kazneno djelo. Povijesno je kazna bila jedina sankcija (<em>monistički sustav</em>); uvođenjem sigurnosnih mjera početkom XX. stoljeća nastaje <em>dualistički sustav</em> (kazne temeljene na <strong>krivnji</strong>, sigurnosne mjere temeljene na <strong>opasnosti</strong> počinitelja), a danas se, uz uvjetnu osudu i rad za opće dobro, govori o <em>pluralističkom sustavu</em>. Kazna je i dalje središnja i najteža sankcija, pa se primjenjuje samo koliko je neizbježno (<em>ultima ratio</em>).</p>

<h3>Svrha kažnjavanja (čl. 41.)</h3>
<p>Prema KZ-u svrha kažnjavanja je:</p>
<ul>
<li><strong>izraziti društvenu osudu</strong> zbog počinjenog kaznenog djela,</li>
<li><strong>jačati povjerenje građana</strong> u pravni poredak utemeljen na vladavini prava,</li>
<li><strong>utjecati na počinitelja i sve druge</strong> da ne čine kaznena djela (jačanjem svijesti o pogibeljnosti kaznenih djela i o pravednosti kažnjavanja),</li>
<li><strong>omogućiti počinitelju ponovno uključivanje u društvo</strong> (rehabilitacija).</li>
</ul>
<p>Time je zakonodavac prihvatio <em>mješovitu teoriju</em>. Teorije o svrsi kazne tradicionalno se dijele na dvije skupine:</p>
<table>
<tr><th>Skupina</th><th>Bit</th><th>Poznati zagovornici</th></tr>
<tr><td><strong>Apsolutne</strong></td><td>Kazna je sama sebi svrha, odmazda (<em>punitur quia peccatum est</em>): kažnjava se jer je počinjeno zlo</td><td>Kant, Hegel</td></tr>
<tr><td><strong>Relativne</strong></td><td>Kazna je sredstvo sprječavanja budućih djela (<em>punitur ne peccetur</em>): generalna i specijalna prevencija</td><td>Feuerbach (psihička prisila), von Liszt (specijalna prevencija)</td></tr>
</table>
<p><strong>Generalna prevencija</strong> djeluje na sve građane i potencijalne počinitelje, <strong>specijalna</strong> na samog počinitelja (zastrašivanje, preodgoj). Retributivni element današnje kazne očituje se u zahtjevu da kazna bude <em>pravedna</em>, tj. utemeljena na krivnji i ograničena njezinim stupnjem.</p>

<h3>Vrste kazni (čl. 40.)</h3>
<p>KZ poznaje tri kazne: <strong>novčanu kaznu, zatvor i dugotrajni zatvor</strong>. Doživotnog zatvora nema. <strong>Maloljetnički zatvor</strong> posebna je kazna maloljetničkog kaznenog prava (stariji maloljetnik, 16 do 18 godina), a ovdje se ne ubraja u trojku.</p>
<ul>
<li>Novčana kazna može se izreći kao <strong>glavna i kao sporedna</strong> kazna.</li>
<li>Zatvor i dugotrajni zatvor mogu se izreći <strong>samo kao glavne</strong>.</li>
<li>Kad je za djelo propisan zatvor do tri godine, sud može izreći novčanu kaznu kao glavnu (st. 4.).</li>
<li>Za djela počinjena iz <strong>koristoljublja</strong> novčana kazna kao sporedna može se izreći i kad nije propisana, ako sud izrekne zatvor (st. 5.).</li>
<li><strong>Rad za opće dobro</strong> nije samostalna kazna: izriče se kao zamjena za zatvor ili novčanu kaznu (st. 6.).</li>
</ul>

<h3>Kazna zatvora (čl. 44.–45.)</h3>
<p>Zatvor ne može biti kraći od <strong>tri mjeseca</strong> niti dulji od <strong>dvadeset godina</strong>. Do šest mjeseci odmjerava se na pune mjesece i dane, dulje od šest mjeseci na pune godine i mjesece, osim kod stjecaja, kad se jedinstvena kazna može izreći i na pune dane. Kod zamjene novčane kazne zatvorom kazna se izriče na pune dane i može biti kraća od tri mjeseca. Zatvor do jedne godine može se izvršavati <strong>u domu</strong> osuđenika, prema posebnom zakonu.</p>
<p><strong>Iznimnost kratkotrajne kazne.</strong> Kratkotrajne kazne (do šest mjeseci) stigmatiziraju, prekidaju radni odnos, potiču „kriminalnu infekciju" i ne ostvaruju ni generalnu ni specijalnu prevenciju. Zato sud zatvor do šest mjeseci smije izreći samo ako se očekuje da se novčana kazna ili rad za opće dobro neće moći izvršiti, ili se njima ni uvjetnom osudom ne bi ostvarila svrha kažnjavanja. Ograničenje se ne odnosi na zatvor kao zamjenu za neplaćenu novčanu kaznu, neizvršen rad za opće dobro ili opozvanu uvjetnu osudu (tzv. supletorni zatvor).</p>

<h3>Dugotrajni zatvor (čl. 46.)</h3>
<p>Traje od <strong>21 do 40 godina</strong>; iznimno, za kaznena djela u stjecaju, jedinstvena kazna može iznositi <strong>50 godina</strong>. Izriče se na <strong>pune godine</strong> i ne može se izreći počinitelju koji u vrijeme djela nije navršio <strong>osamnaest godina</strong>. Za nijedno djelo nije propisana kao jedina kazna. Uvedena je umjesto ukinute smrtne kazne; prednost pred doživotnim zatvorom jest što je najdulje trajanje unaprijed izvjesno. Na dugotrajni zatvor primjenjuju se odredbe o zatvoru ako zakon ne propisuje drugačije.</p>

<h3>Novčana kazna (čl. 42.–43.)</h3>
<p>KZ rabi sustav <strong>dnevnih iznosa</strong> u dvije faze: sud najprije utvrđuje <em>broj</em> dnevnih iznosa (prema okolnostima odmjeravanja iz čl. 47., ali bez imovinskih prilika), zatim <em>visinu</em> jednog dnevnog iznosa (prema prihodima, imovini i prosječnim troškovima uzdržavanja počinitelja i obitelji). Presuda navodi broj iznosa, visinu iznosa i njihov umnožak.</p>
<table>
<tr><th>Obilježje</th><th>Pravilo</th></tr>
<tr><td>Broj dnevnih iznosa</td><td>od 30 do 360; do 500 kad je izričito propisano; do 1000 za djela iz koristoljublja</td></tr>
<tr><td>Visina dnevnog iznosa</td><td>od 5,00 do 2500,00 eura</td></tr>
<tr><td>Rok plaćanja</td><td>od 30 dana do 6 mjeseci; obročno do jedne godine</td></tr>
<tr><td>Produljenje roka</td><td>do 24 mjeseca, na zahtjev, uz znatno pogoršanje prilika bez krivnje osuđenika</td></tr>
</table>
<p><strong>Nenaplaćena novčana kazna</strong> (čl. 43.) prvo se naplaćuje prisilno. Ako se ne može naplatiti u roku od tri mjeseca, sud uz pristanak osuđenika zamjenjuje je radom za opće dobro (jedan dnevni iznos = dva sata rada, najviše 720 sati). Ako osuđenik ne pristane ili rad ne izvrši, slijedi zatvor (jedan dnevni iznos = jedan dan, najviše dvanaest mjeseci). Naknadnom isplatom izvršenje zamjene se obustavlja. Osuđenik bez prebivališta ili boravišta u Hrvatskoj, ako ne plati u roku, odmah dobiva zatvor.</p>

<h3>Rad za opće dobro (čl. 55.)</h3>
<p>Sud može novčanu kaznu manju od 360 dnevnih iznosa ili zatvor kraći od jedne godine zamijeniti radom za opće dobro. Ne može se izreći već osuđenima na zatvor dulji od šest mjeseci. Uvjet je <strong>pristanak osuđenika</strong>, koji daje tijelu za probaciju. Mjerilo je <strong>dva sata rada za jedan dan zatvora ili jedan dnevni iznos</strong>. Rok izvršenja određuje probacija (od mjesec dana do dvije godine), rad je <strong>bez naknade</strong>, a sadržaj se određuje prema sposobnostima osuđenika. Uz rad sud može odrediti zaštitni nadzor, najdulje koliko traje rad. Ako osuđenik svojom krivnjom ne izvrši rad, sud određuje izvršenje izrečene kazne; ako bez krivnje, probacija produljuje rok.</p>

<h3>Uračunavanje (čl. 54.)</h3>
<p>Vrijeme u pritvoru, istražnom zatvoru i svako drugo oduzimanje slobode u vezi s kaznenim djelom uračunava se u zatvor, dugotrajni zatvor i novčanu kaznu; jedan dan oduzete slobode izjednačuje se s jednim danom zatvora i jednim dnevnim iznosom.</p>
<p><em>Dalje u gradivu:</em> odmjeravanje, ublažavanje, oslobođenje i uvjetna osuda opisani su u idućoj cjelini; stjecaj i jedinstvena kazna pripadaju cjelini o sudioništvu i stjecaju.</p>`
    }
  },

  odmjeravanjeUvjetna: {
    id: "v07k01",
    name: "Odmjeravanje, ublažavanje, oslobođenje; uvjetna osuda",
    icon: "fa-hourglass-half",
    color: "#4338ca",
    flashcards: [
      { id: "v07c01", question: "Što su temelji odmjeravanja kazne i koja je njegova granica (čl. 47.)?", answer: "Stupanj krivnje i svrha kažnjavanja; visina kazne ne smije prekoračiti stupanj krivnje.", explanation: "Krivnja je gornja granica, a prevencija se ostvaruje unutar nje." },
      { id: "v07c02", question: "Koje okolnosti sud osobito cijeni pri odmjeravanju (čl. 47. st. 1.)?", answer: "Jačinu povrede dobra i posljedice za žrtvu, pobude, način počinjenja, prijašnji život, prilike, ponašanje nakon djela, odnos prema žrtvi i trud da se šteta naknadi.", explanation: "Popis je primjeran; svaka okolnost može biti olakotna ili otegotna ovisno o sadržaju." },
      { id: "v07c03", question: "Koje su tri osnove ublažavanja kazne (čl. 48.)?", answer: "Izričita zakonska odredba; naročite olakotne okolnosti (npr. pomirba, naknada štete); sporazum državnog odvjetnika i okrivljenika.", explanation: "Kod naročitih olakotnih okolnosti svrha se mora moći postići i blažom kaznom." },
      { id: "v07c04", question: "Koje su granice ublažavanja kazne (čl. 49. st. 1.)?", answer: "Najmanja mjera 10 g: do 3 g; 5 g: do 2 g; 3 g: do 1 g; 1 g: do 6 mjeseci; 6 mjeseci: do 3 mjeseca zatvora.", explanation: "Primjenjuje se za ublažavanje po izričitoj odredbi i zbog naročitih olakotnih okolnosti." },
      { id: "v07c05", question: "Koliko se kazna može ublažiti sporazumom (čl. 49. st. 2.)?", answer: "Do polovice najniže kazne dobivene ublažavanjem prema st. 1., ali ne ispod tri mjeseca zatvora.", explanation: "Jedini slučaj u kojem se ide ispod granica iz st. 1., no i tu vrijedi opći minimum zatvora." },
      { id: "v07c06", question: "Kada sud može osloboditi počinitelja kazne (čl. 50. st. 1.)?", answer: "Kad zakon izričito dopušta; kad nehajno djelo teško pogađa počinitelja ili je ublažio posljedice i naknadio štetu; pomirba sa žrtvom i naknada štete (novčana kazna ili zatvor do 1 g).", explanation: "Najveći domet sudskih ovlasti: postoji djelo i krivnja, ali nema kazne." },
      { id: "v07c07", question: "Je li sud kod ovlasti oslobođenja vezan granicama ublažavanja (čl. 50. st. 2.)?", answer: "Nije: ako može osloboditi od kazne, može počinitelja i blaže kazniti, bez obzira na granice iz čl. 49. st. 1.", explanation: "Neograničeno ublažavanje dolazi u obzir uvijek kad je moguće oslobođenje." },
      { id: "v07c08", question: "Što je uvjetna osuda i kada se može izreći (čl. 56. st. 1.–2.)?", answer: "Izrečena kazna zatvora do jedne godine ili novčana kazna neće se izvršiti ako počinitelj u vremenu provjeravanja ne počini novo djelo i ispuni obveze.", explanation: "Presuđuje se prognoza da neće činiti djela, ne apstraktna težina djela; izricanje je uvijek fakultativno." },
      { id: "v07c09", question: "Koliko traje vrijeme provjeravanja kod uvjetne osude (čl. 56. st. 3.)?", answer: "Od jedne do pet godina, na pune godine, a teče od pravomoćnosti presude.", explanation: "Mjerilo je prognoza potrebna za specijalnu prevenciju, a ne visina izrečene kazne." },
      { id: "v07c10", question: "Što je djelomična uvjetna osuda (čl. 57.)?", answer: "Uvjetuje se samo dio kazne kad je izrečena novčana kazna ili zatvor dulji od jedne a kraći od tri godine; neuvjetovani dio zatvora je najmanje 6 mjeseci, najviše polovina.", explanation: "Neuvjetovani dio novčane kazne: od jedne petine do polovine. Na njega se ne primjenjuje uvjetni otpust." },
      { id: "v07c11", question: "Kada je opoziv uvjetne osude obvezan (čl. 58. st. 1.)?", answer: "Kad je za djelo počinjeno u vremenu provjeravanja izrečen zatvor dulji od jedne godine, ili osuđenik ne vrati imovinsku korist u roku određenom presudom.", explanation: "Mjerodavna je izrečena kazna, i kad je jedinstvena zbog stjecaja." },
      { id: "v07c12", question: "Kada je opoziv fakultativan i do kada je moguć (čl. 58. st. 2., 7., 8.)?", answer: "Kad je za novo djelo izrečen zatvor do godinu dana ili novčana kazna. Opoziv više nije moguć 2 godine nakon isteka vremena provjeravanja; zbog neispunjenja obveza godinu dana.", explanation: "Dodatni rok postoji jer pravomoćna presuda za novo djelo može stići tek poslije isteka provjeravanja." },
      { id: "v07c13", question: "Koje su posebne obveze uz uvjetnu osudu (čl. 62. st. 1.)?", answer: "Popravak štete počinjene djelom i uplata svote u korist javne ustanove, humanitarne ili karitativne svrhe ili fonda za naknadu štete žrtvama.", explanation: "Uz njih sud može odrediti i obveze iz st. 2. (obrazovanje, zaposlenje, liječenje, zabrane, javljanje)." },
      { id: "v07c14", question: "Koja su ograničenja izricanja posebnih obveza (čl. 63.)?", answer: "Ne smiju biti nerazumne, nemoguće ni vrijeđati dostojanstvo; liječenje i odvikavanje od ovisnosti samo uz pristanak; odvikavanje do tri godine.", explanation: "Sud može naknadno obvezu ukinuti, zamijeniti ili izmijeniti trajanje, na prijedlog tijela za provedbu." },
      { id: "v07c15", question: "Što je zaštitni nadzor i kada se u pravilu određuje (čl. 64.)?", answer: "Pomoć, vođenje i nadzor tijela za probaciju prema pojedinačnom programu; u pravilu uz zatvor dulji od šest mjeseci osobi mlađoj od dvadeset pet godina.", explanation: "Određuje se uz uvjetnu osudu, rad za opće dobro ili uvjetni otpust; ne može trajati dulje od vremena provjeravanja." },
      { id: "v07c16", question: "Uz koje uvjete se odobrava uvjetni otpust (čl. 59.)?", answer: "Osuđenik je izdržao najmanje polovinu kazne, ali ne manje od tri mjeseca, osnovano se očekuje da neće počiniti djelo i na otpust pristaje.", explanation: "Vrijeme provjeravanja odgovara neizdržanom dijelu kazne; odlučuje se po posebnom zakonu." }
    ],
    quiz: [
      { id: "v07q01", question: "Visina kazne pri odmjeravanju ne smije prekoračiti:", options: ["težinu nastale posljedice za žrtvu","stupanj krivnje počinitelja","zakonom propisani opći maksimum","imovinske mogućnosti počinitelja"], correct: 1 },
      { id: "v07q02", question: "Ako je za djelo propisana najmanja kazna zatvora od pet godina, kazna se može ublažiti do:", options: ["jedne godine zatvora","tri godine zatvora","šest mjeseci zatvora","dvije godine zatvora"], correct: 3 },
      { id: "v07q03", question: "Kazna ublažena sporazumom državnog odvjetnika i okrivljenika ne može biti blaža od:", options: ["tri mjeseca zatvora","šest mjeseci zatvora","jedne godine zatvora","jednog mjeseca zatvora"], correct: 0 },
      { id: "v07q04", question: "Uvjetna osuda može se izreći počinitelju osuđenom na:", options: ["zatvor do dvije godine ili novčanu kaznu","samo novčanu kaznu bez zatvora","zatvor do jedne godine ili novčanu kaznu","zatvor do tri godine bez ikakvih uvjeta"], correct: 2 },
      { id: "v07q05", question: "Vrijeme provjeravanja kod uvjetne osude traje:", options: ["od šest mjeseci do tri godine","od jedne do pet godina","od jedne do deset godina","od dvije do pet godina"], correct: 1 },
      { id: "v07q06", question: "Djelomična uvjetna osuda moguća je kad je izrečen zatvor:", options: ["dulji od tri godine","do jedne godine","dulji od šest mjeseci, a kraći od dvije godine","dulji od jedne, a kraći od tri godine"], correct: 3 },
      { id: "v07q07", question: "Neuvjetovani dio kazne zatvora kod djelomične uvjetne osude iznosi:", options: ["najmanje šest mjeseci, a najviše polovinu izrečene kazne","najmanje tri mjeseca, a najviše trećinu izrečene kazne","najmanje petinu, a najviše polovinu izrečene kazne","najmanje godinu dana, a najviše dvije trećine izrečene kazne"], correct: 0 },
      { id: "v07q08", question: "Uvjetna osuda mora se opozvati ako je za novo djelo u vremenu provjeravanja izrečen zatvor dulji od:", options: ["šest mjeseci","dvije godine","jedne godine","tri godine"], correct: 2 },
      { id: "v07q09", question: "Posebna obveza koja se može izreći samo uz pristanak počinitelja je:", options: ["popravak štete počinjene djelom","liječenje ili odvikavanje od ovisnosti","redovito javljanje tijelu za probaciju","zabrana posjećivanja određenih mjesta"], correct: 1 },
      { id: "v07q10", question: "Zaštitni nadzor uz uvjetnu osudu u pravilu se određuje ako je izrečen zatvor dulji od šest mjeseci i okrivljenik je mlađi od:", options: ["osamnaest godina","dvadeset jedne godine","trideset godina","dvadeset pet godina"], correct: 3 },
      { id: "v07q11", question: "Uvjetni otpust može se odobriti osuđeniku koji je izdržao najmanje:", options: ["trećinu kazne, ali ne manje od tri mjeseca","dvije trećine kazne, ali ne manje od šest mjeseci","polovinu kazne, ali ne manje od tri mjeseca","četvrtinu kazne, ali ne manje od mjesec dana"], correct: 2 },
      { id: "v07q12", question: "Za djelo s propisanom samo novčanom kaznom ili zatvorom do jedne godine sud može osloboditi kazne počinitelja koji se:", options: ["pomirio sa žrtvom i naknadio štetu","obvezao na rad za opće dobro u zajednici","izjasnio krivim na prvom ročištu","javio policiji u roku od osam dana"], correct: 0 }
    ],
    fillBlanks: [
      { id: "v07f01", sentence: "Visina kazne ne smije prekoračiti stupanj _______.", answer: "krivnje", hint: "Gornja granica odmjeravanja." },
      { id: "v07f02", sentence: "Vrijeme provjeravanja kod uvjetne osude ne može biti dulje od _______ godina.", answer: "pet", hint: "Gornja granica izražena punim godinama." },
      { id: "v07f03", sentence: "Neuvjetovani dio zatvora kod djelomične uvjetne osude iznosi najviše _______ izrečene kazne.", answer: "polovinu", hint: "Razlomak izrečene kazne." },
      { id: "v07f04", sentence: "Uvjetna osuda zbog novog djela ne može se opozvati nakon što protekne _______ godine od isteka vremena provjeravanja.", answer: "dvije", hint: "Dodatni rok za opoziv." },
      { id: "v07f05", sentence: "Zaštitni nadzor provodi se prema pojedinačnom programu koji izrađuje nadležno tijelo za _______.", answer: "probaciju", hint: "Služba koja prati osuđenika na slobodi." },
      { id: "v07f06", sentence: "Uvjetni otpust moguć je nakon izdržane polovine kazne, ali ne manje od _______ mjeseca.", answer: "tri", hint: "Apsolutni donji prag u mjesecima." },
      { id: "v07f07", sentence: "Posebne obveze uz uvjetnu osudu ne smiju vrijeđati počiniteljevo _______.", answer: "dostojanstvo", hint: "Vrijednost koju štiti čl. 63. st. 1." }
    ],
    learn: {
      id: "v07l01",
      title: "Odmjeravanje, ublažavanje, oslobođenje; uvjetna osuda",
      content: `<h3>Odmjeravanje kazne (čl. 47.)</h3>
<p>Zakonodavac propisuje kaznene okvire, a sud u konkretnom slučaju <strong>odmjerava</strong> kaznu. Temelji odmjeravanja su <strong>stupanj krivnje</strong> i <strong>svrha kažnjavanja</strong>, a <strong>visina kazne ne smije prekoračiti stupanj krivnje</strong> (čl. 47. st. 2.). Sud cijeni sve okolnosti koje kaznu čine lakšom ili težom (olakotne i otegotne), a osobito:</p>
<ul>
<li>jačinu ugrožavanja ili povrede zaštićenog dobra i posljedice koje je pretrpjela žrtva,</li>
<li>pobude iz kojih je djelo počinjeno i stupanj povrede počiniteljevih dužnosti,</li>
<li>način počinjenja i skrivljene učinke djela,</li>
<li>prijašnji život, osobne i imovinske prilike počinitelja,</li>
<li>ponašanje nakon djela, odnos prema žrtvi i trud da se šteta naknadi.</li>
</ul>
<p>Popis nije taksativan. Svaka okolnost, ovisno o sadržaju, može djelovati i olakotno i otegotno.</p>

<h3>Ublažavanje kazne (čl. 48.–49.)</h3>
<p>Ublažiti kaznu znači izreći <strong>blažu kaznu od propisane</strong> za djelo. KZ poznaje tri osnove:</p>
<ol>
<li><strong>izričita zakonska odredba</strong> (npr. prekoračenje nužne obrane, pomaganje, pokušaj, nečinjenje, bitno smanjena ubrojivost; i svi slučajevi u kojima je moguće oslobođenje od kazne),</li>
<li><strong>naročite olakotne okolnosti</strong>, osobito pomirba sa žrtvom, potpuna ili većim dijelom naknada štete ili ozbiljan trud oko nje, uz uvjet da se svrha može postići i blažom kaznom,</li>
<li><strong>sporazum državnog odvjetnika i okrivljenika</strong>.</li>
</ol>
<p>Ograničeno ublažavanje (osnove 1. i 2.) vezano je granicama iz čl. 49. st. 1.:</p>
<table>
<tr><th>Propisana najmanja mjera zatvora</th><th>Kazna se može ublažiti do</th></tr>
<tr><td>deset godina</td><td>tri godine</td></tr>
<tr><td>pet godina</td><td>dvije godine</td></tr>
<tr><td>tri godine</td><td>jedna godina</td></tr>
<tr><td>jedna godina</td><td>šest mjeseci</td></tr>
<tr><td>šest mjeseci</td><td>tri mjeseca</td></tr>
</table>
<p>Kod <strong>sporazuma</strong> kazna se može ublažiti i ispod tih granica: do <em>polovice najniže kazne dobivene ublažavanjem</em> prema st. 1., ali ne blaže od <strong>tri mjeseca zatvora</strong> (čl. 49. st. 2.), što je opći minimum zatvora. <strong>Neograničeno</strong> ublažavanje dolazi u obzir uvijek kad je moguće oslobođenje od kazne.</p>

<h3>Oslobođenje od kazne (čl. 50.)</h3>
<p>Najveći domet sudskih ovlasti: počinitelj je ostvario djelo i kriv je, ali ga sud <strong>može</strong> osloboditi kazne (ovlast je fakultativna):</p>
<ol>
<li>kad se ovlast temelji na <strong>izričitoj zakonskoj odredbi</strong> (npr. dobrovoljni odustanak, kod pojedinih djela u posebnom dijelu),</li>
<li>kad posljedice djela počinjenog <strong>iz nehaja</strong> počinitelja tako teško pogađaju da je kažnjavanje nepotrebno,</li>
<li>kad je počinitelj <strong>nastojao otkloniti ili umanjiti posljedice</strong> nehajnog djela i naknadio štetu,</li>
<li>kad se počinitelj djela za koje je propisana <strong>samo novčana kazna ili zatvor do jedne godine</strong> pomirio sa žrtvom i naknadio štetu.</li>
</ol>
<p>Ako je sud ovlašten osloboditi kazne, <strong>može i blaže kazniti</strong>, i to bez obzira na granice iz čl. 49. st. 1.</p>

<h3>Uvjetna osuda (čl. 56.)</h3>
<p>Uvjetnom osudom određuje se da se izrečena kazna <strong>neće izvršiti</strong> ako počinitelj u vremenu provjeravanja ne počini novo kazneno djelo i ispuni određene mu obveze. Povijesno postoje probacijski sustav (odgađa se odluka o kazni, nadzor je obvezan) i kontinentalni sustav (kazna se izriče, odgađa se izvršenje); KZ je <em>mješoviti</em>: kazna se izriče, a uz nju se mogu odrediti posebne obveze i zaštitni nadzor. Uvjetna osuda nije samostalna kazna nego <em>zamjena za kaznu</em>, sankcija upozorenja (admonitivna).</p>
<ul>
<li><strong>Formalni uvjet:</strong> izrečen je <strong>zatvor do jedne godine ili novčana kazna</strong>. Važna je stvarno izrečena kazna (i nakon ublažavanja ili jedinstvene kazne u stjecaju), a ne apstraktna težina djela.</li>
<li><strong>Materijalni uvjet:</strong> sud ocjenjuje da počinitelj i bez izvršenja kazne neće činiti nova djela (ličnost, raniji život, osuđivanost, obiteljske prilike, okolnosti djela, ponašanje nakon djela, odnos prema žrtvi i popravljanje štete). Izricanje je uvijek <em>fakultativno</em>.</li>
<li><strong>Vrijeme provjeravanja:</strong> od jedne do pet godina, na pune godine, teče od pravomoćnosti presude.</li>
<li>Uz zatvor i novčanu kaznu sud može odlučiti da se uvjetuje samo zatvor.</li>
</ul>

<h3>Djelomična uvjetna osuda (čl. 57.)</h3>
<p>Moguća kad je izrečena <strong>novčana kazna ili zatvor dulji od jedne, a kraći od tri godine</strong>, uz <em>visok stupanj vjerojatnosti</em> da počinitelj i bez izvršenja cijele kazne neće činiti djela. Dio kazne mora se izvršiti:</p>
<table>
<tr><th>Vrsta kazne</th><th>Neuvjetovani dio</th></tr>
<tr><td>zatvor</td><td>najmanje šest mjeseci, najviše polovina izrečene kazne</td></tr>
<tr><td>novčana kazna</td><td>najmanje petina, najviše polovina izrečene kazne</td></tr>
</table>
<p>Na neuvjetovani dio zatvora ne primjenjuje se uvjetni otpust, a vrijeme provjeravanja ne teče dok se on izdržava. Na uvjetovani dio shodno se primjenjuju odredbe o uvjetnoj osudi, opozivu, posebnim obvezama i zaštitnom nadzoru.</p>

<h3>Opoziv uvjetne osude (čl. 58.)</h3>
<ul>
<li><strong>Obvezan</strong> je kad je za djelo počinjeno u vremenu provjeravanja izrečen zatvor <strong>dulji od jedne godine</strong>, ili osuđenik bez opravdanog razloga ne vrati imovinsku korist u roku iz presude.</li>
<li><strong>Fakultativan</strong> je kad je za novo djelo izrečen zatvor do jedne godine ili novčana kazna; ako ne opozove, sud može izreći kaznu za novo djelo uz zadržavanje uvjetne osude ili jedinstvenu kaznu uz novo vrijeme provjeravanja.</li>
<li>Opoziv je moguć i zbog <strong>ranijeg djela</strong> za koje se nije znalo, ako uvjetna osuda ne bi bila izrečena da se znalo, te zbog <strong>neispunjavanja obveza</strong> (kršenje sigurnosne mjere, neizvršavanje posebnih obveza, izbjegavanje zaštitnog nadzora). Ako je razlog opravdan, sud obveze može zamijeniti, odrediti nadzor, osloboditi obveza ili produljiti rok.</li>
<li><strong>Rokovi:</strong> opoziv zbog novog ili ranijeg djela nije moguć nakon <strong>dvije godine</strong> od isteka vremena provjeravanja; zbog neispunjenja obveza nakon <strong>godinu dana</strong> od isteka roka za njihovo izvršenje. Pri opozivu sud ranije izrečenu kaznu i novu kaznu uzima kao utvrđene i izriče jedinstvenu kaznu (čl. 53.).</li>
</ul>

<h3>Posebne obveze (čl. 62.–63.)</h3>
<p>Uz uvjetnu i djelomičnu uvjetnu osudu (te rad za opće dobro i uvjetni otpust) sud može naložiti u određenom roku: <strong>popravak štete</strong> počinjene djelom i <strong>uplatu svote</strong> javnoj ustanovi, u humanitarne ili karitativne svrhe ili u fond za naknadu štete žrtvama. Ako je nužno radi zaštite žrtve ili otklanjanja okolnosti koje potiču nova djela, mogu se izreći i: nastavak obrazovanja, zaposlenje, nadzirano raspolaganje prihodima, liječenje, odvikavanje od ovisnosti u terapijskoj zajednici, zabrana posjećivanja mjesta, zabrana druženja, zabrana napuštanja doma u dijelu dana, zabrana oružja, izvršavanje uzdržavanja, redovito javljanje nadležnom tijelu i druge primjerene obveze.</p>
<p>Obveze ne smiju biti nerazumne, nemoguće niti vrijeđati dostojanstvo; liječenje i odvikavanje samo uz <strong>pristanak</strong> počinitelja, a odvikavanje najdulje <strong>tri godine</strong>. Trajanje obveza i nadzora ne smije biti dulje od vremena provjeravanja.</p>

<h3>Zaštitni nadzor (čl. 64.)</h3>
<p>Određuje se kad počinitelju treba <strong>pomoć, vođenje i nadzor tijela za probaciju</strong>, prema pojedinačnom programu postupanja. U pravilu se uz uvjetnu osudu, rad za opće dobro ili uvjetni otpust određuje ako je izrečen zatvor dulji od šest mjeseci, a okrivljenik je <strong>mlađi od dvadeset pet godina</strong>. Osuđenik se mora redovito javljati probacijskom službeniku, primati ga u domu, tražiti suglasnost suca izvršenja za put u inozemstvo te dojaviti promjenu zaposlenja ili adrese u roku od dva dana.</p>

<h3>Uvjetni otpust (čl. 59.–61.)</h3>
<p>Sud može otpustiti osuđenika koji je izdržao <strong>najmanje polovinu kazne, ali ne manje od tri mjeseca</strong>, ako se osnovano očekuje da neće počiniti djelo i ako pristaje. Vrijeme provjeravanja odgovara neizdržanom dijelu kazne; moguće su posebne obveze i zaštitni nadzor. Opoziv je obvezan ako u tom razdoblju počini djelo za koje je izrečen zatvor od jedne godine ili teži.</p>`
    }
  },

  sigurnosneMjere: {
    id: "v08k01",
    name: "Sigurnosne mjere",
    icon: "fa-shield-halved",
    color: "#c2410c",
    flashcards: [
      { id: "v08c01", question: "Koje su sigurnosne mjere prema KZ-u (čl. 65.)?", answer: "Psihijatrijsko liječenje, liječenje od ovisnosti, psihosocijalni tretman, zabrane (djelatnost, vozilo, približavanje, internet, životinje), udaljenje iz kućanstva, zaštitni nadzor po punom izvršenju.", explanation: "Ukupno deset mjera. Zabrana držanja i nabavljanja životinja je čl. 76.a." },
      { id: "v08c02", question: "Koja je svrha sigurnosnih mjera i kako se razlikuju od kazne (čl. 66.–67.)?", answer: "Otklanjanje okolnosti koje omogućuju ili potiču novo djelo; temelj im je počiniteljeva opasnost, a ne krivnja. Moraju biti razmjerne djelu i stupnju opasnosti.", explanation: "Dualistički sustav: kazne se temelje na krivnji, mjere na opasnosti (specijalna prevencija)." },
      { id: "v08c03", question: "Od kada teku sigurnosne mjere (čl. 67.a)?", answer: "Od izvršnosti presude.", explanation: "Mjere se izriču uz kaznu ili njezinu zamjenu (rad za opće dobro, uvjetna osuda), a ne samostalno." },
      { id: "v08c04", question: "Što je obvezno psihijatrijsko liječenje (čl. 68.)?", answer: "Mjera za počinitelja djela s propisanim zatvorom od jedne godine ili više, u stanju bitno smanjene ubrojivosti, uz opasnost da zbog duševnih smetnji počini teže djelo.", explanation: "Preispituje se nakon prve godine pa najmanje jednom godišnje; traje najdulje koliko i kazna ili njezina zamjena." },
      { id: "v08c05", question: "Što je obvezno liječenje od ovisnosti (čl. 69.)?", answer: "Mjera za počinitelja koji je djelo počinio pod odlučujućim djelovanjem ovisnosti, uz opasnost teže djela zbog ovisnosti; traje najdulje tri godine.", explanation: "Preispituje se najmanje svakih šest mjeseci; može se izvršavati i u terapijskoj zajednici izvan zatvora." },
      { id: "v08c06", question: "Što je obvezan psihosocijalni tretman (čl. 70.)?", answer: "Mjera za počinitelja djela s obilježjem nasilja uz opasnost da počini isto ili slično djelo; traje najdulje dvije godine.", explanation: "Izvršava se u zatvoru, zdravstvenoj ustanovi ili kod pravne ili fizičke osobe specijalizirane za nasilničko ponašanje." },
      { id: "v08c07", question: "Što je zabrana obavljanja određene dužnosti ili djelatnosti (čl. 71.)?", answer: "Za djelo počinjeno u obavljanju dužnosti ili djelatnosti, uz opasnost zlouporabe; traje od jedne do deset godina.", explanation: "Zabrana vrijedi samostalno, za drugu osobu, u pravnoj osobi i preko opunomoćenika." },
      { id: "v08c08", question: "Koja je iznimka zabrane djelatnosti kod djela na štetu djeteta (čl. 71. st. 3.)?", answer: "Zabrana poslova s redovitim kontaktom s djecom izriče se i kad djelo nije počinjeno u obavljanju djelatnosti, a može i doživotno.", explanation: "Odnosi se na teška djela protiv života i tijela, spolnog zlostavljanja i iskorištavanja djeteta (Glava XVII.)." },
      { id: "v08c09", question: "Što je zabrana upravljanja motornim vozilom (čl. 72.)?", answer: "Mjera za počinitelja kaznenog djela protiv sigurnosti prometa uz opasnost ugrožavanja prometa; traje od jedne do pet godina, a iznimno doživotno.", explanation: "Odnosi se na sve kategorije; privremeno oduzimanje dozvole uračunava se; nakon ukidanja doživotne zabrane vozački ispit se ponovno polaže." },
      { id: "v08c10", question: "Što je zabrana približavanja, uznemiravanja ili uhođenja (čl. 73.)?", answer: "Zabrana približavanja žrtvi, osobi, grupi ili mjestu uz opasnost novog djela; razdaljina najmanje 100 metara; traje od jedne do pet godina.", explanation: "Sud o presudi obavještava policiju." },
      { id: "v08c11", question: "Što je udaljenje iz zajedničkog kućanstva (čl. 74.)?", answer: "Mjera za počinitelja nasilja prema osobi iz zajedničkog kućanstva uz visok stupanj opasnosti od novog nasilja; traje od tri mjeseca do tri godine.", explanation: "Osuđenik odmah po pravomoćnosti, uz policijskog službenika, napušta stan ili kuću." },
      { id: "v08c12", question: "Što je zabrana pristupa internetu (čl. 75.)?", answer: "Mjera za djelo počinjeno putem interneta uz opasnost zlouporabe interneta; traje od šest mjeseci do dvije godine.", explanation: "Provedbu osigurava regulatorno tijelo nadležno za elektroničke komunikacije." },
      { id: "v08c13", question: "Kada se izriče zaštitni nadzor po punom izvršenju kazne zatvora (čl. 76.)?", answer: "Uz zatvor od pet ili više godina za namjerno djelo, dvije ili više za namjerno nasilno djelo, ili zatvor za drugo djelo iz Glava XVI.–XVIII., ako je kazna izdržana u cijelosti.", explanation: "Vrijeme provjeravanja je od jedne do tri godine, a kad je žrtva dijete od jedne do pet godina." },
      { id: "v08c14", question: "Što je zabrana držanja i nabavljanja životinja (čl. 76.a)?", answer: "Fakultativna mjera za počinitelja djela nad životinjom uz opasnost istog ili sličnog djela; traje od jedne do pet godina.", explanation: "Sud obavještava tijelo nadležno za veterinarsku inspekciju." },
      { id: "v08c15", question: "Kako traju zabrane kad je izrečen zatvor bez uvjetne osude i zamjene radom?", answer: "Trajanje je dulje od izrečenog zatvora za najmanje i najviše vrijeme propisano za mjeru (npr. 1 do 5 godina dulje za zabranu vozila).", explanation: "Tako zabrana stvarno teče i nakon izdržane kazne." },
      { id: "v08c16", question: "Što slijedi ako osuđenik krši sigurnosnu mjeru?", answer: "Kazneno djelo neizvršavanja sudske odluke (čl. 311. st. 2.), do dvije godine zatvora; uz rad, uvjetnu osudu ili otpust opoziv ili izvršenje kazne.", explanation: "Ako je kršenje dovelo do čl. 55. st. 9. ili čl. 58. st. 5., nema kaznenog djela iz čl. 311. st. 2." }
    ],
    quiz: [
      { id: "v08q01", question: "Koliko sigurnosnih mjera propisuje KZ u čl. 65.?", options: ["sedam","osam","devet","deset"], correct: 3 },
      { id: "v08q02", question: "Svrha sigurnosnih mjera (čl. 66.) je:", options: ["otklanjanje okolnosti koje potiču novo djelo","izražavanje društvene osude zbog počinjenog djela","nagrađivanje dobrog ponašanja za vrijeme izvršenja","naknada štete koju je žrtva pretrpjela djelom"], correct: 0 },
      { id: "v08q03", question: "Obvezno psihijatrijsko liječenje izriče se počinitelju koji je djelo počinio u stanju:", options: ["potpune neubrojivosti i nesposobnosti","prekoračenja granica nužne obrane","bitno smanjene ubrojivosti","dobrovoljnog odustanka od djela"], correct: 2 },
      { id: "v08q04", question: "Obvezno liječenje od ovisnosti traje najdulje:", options: ["dvije godine","tri godine","pet godina","jednu godinu"], correct: 1 },
      { id: "v08q05", question: "Obvezan psihosocijalni tretman traje najdulje:", options: ["dvije godine","tri godine","pet godina","deset godina"], correct: 0 },
      { id: "v08q06", question: "Zabrana obavljanja određene dužnosti ili djelatnosti izriče se u trajanju:", options: ["od šest mjeseci do pet godina","od jedne do pet godina","od tri mjeseca do tri godine","od jedne do deset godina"], correct: 3 },
      { id: "v08q07", question: "Zabrana upravljanja motornim vozilom izriče se u trajanju:", options: ["od šest mjeseci do dvije godine","od jedne do deset godina","od jedne do pet godina","od tri mjeseca do tri godine"], correct: 2 },
      { id: "v08q08", question: "Razdaljina ispod koje se osuđenik ne smije približiti žrtvi ne može biti manja od:", options: ["50 metara","100 metara","200 metara","500 metara"], correct: 1 },
      { id: "v08q09", question: "Udaljenje iz zajedničkog kućanstva izriče se u trajanju:", options: ["od tri mjeseca do tri godine","od jedne do pet godina","od šest mjeseci do dvije godine","od jedne do deset godina"], correct: 0 },
      { id: "v08q10", question: "Zabrana pristupa internetu izriče se u trajanju:", options: ["od tri mjeseca do tri godine","od jedne do pet godina","od šest mjeseci do dvije godine","od četiri mjeseca do tri godine"], correct: 2 },
      { id: "v08q11", question: "Zaštitni nadzor po punom izvršenju kazne zatvora izriče se uz zatvor od pet ili više godina za:", options: ["bilo koje kazneno djelo","kazneno djelo počinjeno iz nehaja","kazneno djelo protiv imovine","namjerno kazneno djelo"], correct: 3 },
      { id: "v08q12", question: "Kršenje sigurnosne mjere određene pravomoćnom presudom kažnjivo je (čl. 311. st. 2.) zatvorom:", options: ["do jedne godine","do dvije godine","do tri godine","od šest mjeseci do pet godina"], correct: 1 }
    ],
    fillBlanks: [
      { id: "v08f01", sentence: "Sigurnosne mjere teku od _______ presude.", answer: "izvršnosti", hint: "Stupanj pravne snage presude, čl. 67.a." },
      { id: "v08f02", sentence: "Sigurnosna mjera mora biti razmjerna težini djela i stupnju počiniteljeve _______.", answer: "opasnosti", hint: "Temelj sigurnosnih mjera, različit od krivnje." },
      { id: "v08f03", sentence: "Obvezno psihijatrijsko liječenje izriče se počinitelju u stanju bitno smanjene _______.", answer: "ubrojivosti", hint: "Pojam iz učenja o krivnji." },
      { id: "v08f04", sentence: "Zabrana približavanja određuje razdaljinu koja ne može biti manja od 100 _______.", answer: "metara", hint: "Jedinica duljine." },
      { id: "v08f05", sentence: "Udaljenje iz zajedničkog kućanstva izriče se uz visok stupanj opasnosti od ponovnog _______.", answer: "nasilja", hint: "Obilježje djela zbog kojeg se mjera izriče." },
      { id: "v08f06", sentence: "Zabrana obavljanja određene dužnosti ili djelatnosti izriče se u trajanju od jedne do _______ godina.", answer: "deset", hint: "Gornja granica trajanja." },
      { id: "v08f07", sentence: "Zaštitni nadzor po punom izvršenju kazne izriče se uz zatvor od pet ili više godina za _______ kazneno djelo.", answer: "namjerno", hint: "Oblik krivnje." },
      { id: "v08f08", sentence: "Kršenje sigurnosne mjere kažnjivo je kao neizvršavanje sudske _______.", answer: "odluke", hint: "Kazneno djelo iz čl. 311." }
    ],
    learn: {
      id: "v08l01",
      title: "Sigurnosne mjere",
      content: `<h3>Pojam, svrha i načela (čl. 65.–67.a)</h3>
<p>Sigurnosne mjere uvedene su početkom XX. stoljeća pa uz kazne tvore <em>dualistički sustav</em> kaznenopravnih sankcija. Razlika je u temelju: <strong>kazna se temelji na krivnji</strong> počinitelja, a <strong>sigurnosna mjera na njegovoj opasnosti</strong> (vjerojatnosti ponovnog činjenja djela). Zato su usmjerene na uzroke, a ne na posljedice delinkventnog ponašanja, i služe <em>specijalnoj prevenciji</em>.</p>
<ul>
<li><strong>Svrha</strong> (čl. 66.): otklanjanje okolnosti koje omogućavaju ili poticajno djeluju na počinjenje novog kaznenog djela.</li>
<li><strong>Načelo razmjernosti</strong> (čl. 67.): mjera mora biti u razmjeru s težinom počinjenog djela i djela koja se mogu očekivati te sa stupnjem počiniteljeve opasnosti.</li>
<li><strong>Početak</strong> (čl. 67.a): sigurnosne mjere teku od izvršnosti presude.</li>
</ul>
<p>Prema skripti se mjere ubrojivim počiniteljima ne izriču samostalno, nego kao dopunska sankcija uz kaznu ili njezinu zamjenu (rad za opće dobro, uvjetna osuda); KZ nema izričito takvo opće pravilo, ali ono proizlazi iz čl. 68.–70., 71.–76.a, koji mjere vežu uz izvršenje kazne, rada ili provjeravanja. Izuzetak je zabrana upravljanja vozilom neubrojivoj osobi čije radnje pokazuju nesposobnost za vožnju (čl. 72. st. 2.).</p>

<h3>Popis mjera (čl. 65.)</h3>
<p>KZ propisuje deset sigurnosnih mjera: obvezno psihijatrijsko liječenje, obvezno liječenje od ovisnosti, obvezan psihosocijalni tretman, zabranu obavljanja određene dužnosti ili djelatnosti, zabranu upravljanja motornim vozilom, zabranu približavanja, uznemiravanja i uhođenja, udaljenje iz zajedničkog kućanstva, zabranu pristupa internetu, zaštitni nadzor po punom izvršenju kazne zatvora i zabranu držanja i nabavljanja životinja.</p>

<h3>Medicinske i terapijske mjere (čl. 68.–70.)</h3>
<table>
<tr><th>Mjera</th><th>Pretpostavke</th><th>Trajanje i preispitivanje</th></tr>
<tr><td><strong>Obvezno psihijatrijsko liječenje</strong> (čl. 68.)</td><td>djelo s propisanim zatvorom od jedne godine ili više, počinjeno u stanju <em>bitno smanjene ubrojivosti</em>; opasnost da zbog tih duševnih smetnji počini teže djelo</td><td>do prestanka izvršenja kazne ili rada za opće dobro, isteka provjeravanja ili vremena koje odgovara novčanoj kazni; sud preispituje nakon prve godine, potom najmanje jednom godišnje</td></tr>
<tr><td><strong>Obvezno liječenje od ovisnosti</strong> (čl. 69.)</td><td>djelo počinjeno pod <em>odlučujućim djelovanjem ovisnosti</em> (alkohol, droga, druga ovisnost); opasnost teže djela zbog ovisnosti</td><td>kao gore, ali najdulje <strong>tri godine</strong>; sudac izvršenja preispituje najmanje svakih šest mjeseci</td></tr>
<tr><td><strong>Obvezan psihosocijalni tretman</strong> (čl. 70.)</td><td>djelo s <em>obilježjem nasilja</em>; opasnost da počini isto ili slično djelo</td><td>kao gore, ali najdulje <strong>dvije godine</strong></td></tr>
</table>
<p>Uz kaznu zatvora psihijatrijsko liječenje i ovisnost izvršavaju se u zatvorskom sustavu (ovisnost i u specijaliziranoj ustanovi izvan njega); uz novčanu kaznu, rad za opće dobro i uvjetnu osudu izvršavaju se izvan zatvora uz nadzor probacije. Ako je vrijeme liječenja kraće od kazne, sud može odrediti izvršenje ostatka ili uvjetni otpust.</p>

<h3>Zabrane (čl. 71.–73., 75., 76.a)</h3>
<table>
<tr><th>Mjera</th><th>Pretpostavke</th><th>Trajanje</th></tr>
<tr><td><strong>Zabrana obavljanja dužnosti ili djelatnosti</strong> (čl. 71.)</td><td>djelo počinjeno u obavljanju dužnosti ili djelatnosti; opasnost zlouporabe</td><td>od jedne do deset godina; za djela na štetu djeteta i doživotno</td></tr>
<tr><td><strong>Zabrana upravljanja motornim vozilom</strong> (čl. 72.)</td><td>kazneno djelo protiv sigurnosti prometa; opasnost ugrožavanja prometa</td><td>od jedne do pet godina; doživotno uz ranija teška kršenja propisa</td></tr>
<tr><td><strong>Zabrana približavanja, uznemiravanja, uhođenja</strong> (čl. 73.)</td><td>opasnost novog djela prema žrtvi, osobi, grupi ili mjestu</td><td>od jedne do pet godina; razdaljina najmanje <strong>100 metara</strong></td></tr>
<tr><td><strong>Zabrana pristupa internetu</strong> (čl. 75.)</td><td>djelo počinjeno putem interneta; opasnost zlouporabe</td><td>od šest mjeseci do dvije godine</td></tr>
<tr><td><strong>Zabrana držanja i nabavljanja životinja</strong> (čl. 76.a)</td><td>djelo nad životinjom; opasnost istog ili sličnog djela; sud je <em>može</em> izreći</td><td>od jedne do pet godina</td></tr>
</table>
<p><strong>Zabrana djelatnosti.</strong> Osuđenik se ne smije baviti zabranjenom djelatnošću samostalno, za drugu osobu, u pravnoj osobi, u tuđe ime niti ovlastiti drugoga da to čini u njegovo ime. Za teška djela na štetu djeteta (među ostalim određena djela protiv života i tijela te djela iz Glave XVI. na štetu djeteta i Glave XVII.) sud izriče zabranu svih poslova s redovitim kontaktom s djecom <em>i kad djelo nije počinjeno u obavljanju djelatnosti</em>, a može je izreći i doživotno. O presudi se obavještava upisnik osoba koje obavljaju određene djelatnosti.</p>
<p><strong>Zabrana vozila.</strong> Odnosi se na sve kategorije; iznimno se određena kategorija može izuzeti. Doživotna zabrana ukida se tek na prijedlog osuđenika nakon najdužeg roka, ako opasnost više ne postoji, a nakon ukidanja vozački se ispit mora ponovno polagati. Privremeno oduzimanje dozvole uračunava se u trajanje zabrane; o presudi se obavještava policija.</p>

<h3>Udaljenje iz zajedničkog kućanstva (čl. 74.)</h3>
<p>Za počinitelja nasilja prema osobi s kojom živi u zajedničkom kućanstvu, uz <strong>visok stupanj opasnosti</strong> od ponovnog nasilja. Traje od <strong>tri mjeseca do tri godine</strong>. Osuđenik je dužan odmah po pravomoćnosti, uz prisutnost policijskog službenika, napustiti stan, kuću ili drugi stambeni prostor.</p>

<h3>Zaštitni nadzor po punom izvršenju kazne zatvora (čl. 76.)</h3>
<p>Izriče se uz zatvor od <strong>pet ili više godina za namjerno djelo</strong>, ili od <strong>dvije ili više godina za namjerno djelo s obilježjem nasilja</strong> ili za drugo djelo iz Glave XVI., XVII. ili XVIII., ako je kazna izdržana u cijelosti jer uvjetni otpust nije odobren. Započinje odmah po izlasku iz zatvora (prema čl. 64.), uz mogućnost posebnih obveza (zabrana posjećivanja mjesta, približavanja, druženja, uznemiravanja, napuštanja doma, oružja). Vrijeme provjeravanja je <strong>od jedne do tri godine</strong>, a kad je djelo počinjeno na štetu djeteta od jedne do pet godina; može se produljiti za godinu dana. Sud može odlučiti da se nadzor ne provodi ako ima razloga vjerovati da osoba neće ponovno počiniti djelo.</p>

<h3>Zajednička pravila</h3>
<ul>
<li><strong>Trajanje uz zatvor.</strong> Kad je izrečen zatvor, a nije uvjetna osuda ni zamjena radom, zabrane djelatnosti, vozila, približavanja, kućanstva, interneta i životinja traju od najkraćeg do najduljeg vremena <em>dulje od izrečene kazne</em> (npr. za vozilo od jedne do pet godina dulje).</li>
<li><strong>Prijevremena obustava.</strong> Osuđenik može predložiti obustavu po proteku polovine trajanja (zabrana životinja nakon godine dana); prijedlog se ponavlja najranije nakon godine dana (kod udaljenja iz kućanstva nakon šest mjeseci).</li>
<li><strong>Kršenje.</strong> Tko krši sigurnosnu mjeru određenu pravomoćnom presudom čini kazneno djelo <em>neizvršavanja sudske odluke</em> (čl. 311. st. 2.) kažnjivo zatvorom do dvije godine; uz rad za opće dobro, uvjetnu osudu ili uvjetni otpust primjenjuje se izvršenje kazne odnosno opoziv (čl. 55. st. 9., čl. 58. st. 5., čl. 61. st. 3.).</li>
</ul>`
    }
  },

  posebneMjerePravneOsobe: {
    id: "v09k01",
    name: "Posebne kaznenopravne mjere i odgovornost pravnih osoba",
    icon: "fa-building",
    color: "#15803d",
    flashcards: [
      { id: "v09c01", question: "Što propisuje načelo oduzimanja imovinske koristi (čl. 5.) i što je imovinska korist (čl. 87. st. 22.)?", answer: "Nitko ne može zadržati korist ostvarenu protupravnom radnjom. Korist je i neposredna korist, imovina u koju je pretvorena te svaka druga korist od nje, u zemlji i inozemstvu.", explanation: "Mjera je restorativna: vraća se prijašnje stanje koje je narušeno protupravnom radnjom." },
      { id: "v09c02", question: "Uz koje se uvjete oduzima imovinska korist (čl. 77. st. 1.)?", answer: "Sudskom odlukom kojom je utvrđena protupravna radnja, dakle i bez krivnje počinitelja; oduzima se i od osobe na koju je prenesena ako nije stečena u dobroj vjeri.", explanation: "Dovoljna je protupravna radnja, pa se korist oduzima i neubrojivom počinitelju." },
      { id: "v09c03", question: "Kako se oduzimanje odnosi prema oštećeniku i kad oduzimanje nije moguće (čl. 77. st. 2.–6.)?", answer: "Oduzima se dio koji prelazi dosuđeni imovinskopravni zahtjev; ako nije moguće, plaća se protuvrijednost (i obročno). Neznatna korist ne mora se oduzeti.", explanation: "Ulaganja u kriminalnu djelatnost ne umanjuju oduzetu korist (st. 5.). Oštećenik ima prednost pred državom." },
      { id: "v09c04", question: "Što je prošireno oduzimanje imovinske koristi (čl. 78. st. 1.–3.)?", answer: "Za djela iz nadležnosti USKOK-a, Glava XVII. i XXV. te čl. 190. i 191.a: imovina nerazmjerna zakonitim prihodima smatra se koristi, osim ako počinitelj učini vjerojatnim zakonito podrijetlo.", explanation: "Teret se prebacuje na počinitelja. Pomiješana imovina oduzima se do procijenjene vrijednosti koristi." },
      { id: "v09c05", question: "Od koga se još može oduzeti korist kod proširenog oduzimanja (čl. 78. st. 4.–6.)?", answer: "Od člana obitelji (neovisno o zajedničkom kućanstvu), od druge osobe koja ne učini vjerojatnim da je stekla u dobroj vjeri i po razumnoj cijeni, te od sljednika umrlog.", explanation: "Dobra vjera i razumna cijena su teret osobe u čijoj se imovini korist nalazi." },
      { id: "v09c06", question: "Što je oduzimanje predmeta (čl. 79. st. 1.–2.)?", answer: "Predmeti i sredstva nastali počinjenjem djela oduzet će se; namijenjeni ili uporabljeni za počinjenje djela sud može oduzeti.", explanation: "Producta sceleris (npr. krivotvoreni novac) i instrumenta sceleris (oruđa, oružje). Oduzimanje producta je obvezno, a instrumenta fakultativno." },
      { id: "v09c07", question: "Može li se predmet oduzeti kad počinitelj nije kriv i čije vlasništvo postaje (čl. 79. st. 3.–4.)?", answer: "Može, i kad počinitelj protupravne radnje nije kriv; oduzeti predmeti i sredstva postaju vlasništvo Republike Hrvatske.", explanation: "Treće osobe zadržavaju pravo na naknadu štete prema počinitelju." },
      { id: "v09c08", question: "Koja prava ima vlasnik oduzetog predmeta koji nije počinitelj (čl. 79. st. 4.–6.)?", answer: "Povrat ili naknadu tržišne vrijednosti iz proračuna, osim ako je krajnjom nepažnjom pridonio uporabi ili je znao za okolnosti oduzimanja; nema naknade kad je oduzimanje zakonom obvezno.", explanation: "Sud može naložiti i uništenje oduzetog predmeta." },
      { id: "v09c09", question: "Kada se presuda javno objavljuje (čl. 80. st. 1.–2.)?", answer: "Kad je djelo počinjeno javnim objavljivanjem, na zahtjev zainteresirane osobe ili državnog odvjetnika, u interesu oštećene osobe ili javnom interesu, o trošku počinitelja.", explanation: "Sredstvo i način objave moraju odgovarati načinu kojim je djelo počinjeno." },
      { id: "v09c10", question: "Objavljuje li se i oslobađajuća presuda (čl. 80. st. 3.)?", answer: "Da, na zahtjev oslobođene osobe, u njezinu ili javnom interesu, o trošku državnog proračuna ili privatnog tužitelja.", explanation: "Sredstvo, vrijeme i način objave određuje sud." },
      { id: "v09c11", question: "Što se promijenilo uvođenjem odgovornosti pravnih osoba?", answer: "Napušteno je načelo societas delinquere non potest; Zakon o odgovornosti pravnih osoba za kaznena djela donesen je 2003., a na snazi je od 25. ožujka 2004.", explanation: "Razlog je porast gospodarskog kriminaliteta; odgovornost samo pojedinca i oduzimanje koristi bili su nedovoljni." },
      { id: "v09c12", question: "Koje pravne osobe mogu odgovarati za kaznena djela?", answer: "Trgovačka društva i druge pravne osobe (zadruge, ustanove, udruge, političke stranke); jedinice samouprave samo kao ravnopravni sudionici prometa. Država ne.", explanation: "Radnje iure imperii (javne ovlasti) ne mogu biti osnova odgovornosti; država ne može sama sebe kazniti." },
      { id: "v09c13", question: "Koji je model odgovornosti pravne osobe prihvaćen i tko je odgovorna osoba?", answer: "Izvođenje krivnje pravne osobe iz krivnje odgovorne osobe, fizičke osobe koja vodi poslove pravne osobe ili joj je povjeren posao iz njezina djelokruga.", explanation: "Kazneno djelo odgovorne osobe je conditio sine qua non odgovornosti pravne osobe." },
      { id: "v09c14", question: "U kojim slučajevima pravna osoba odgovara za djelo odgovorne osobe?", answer: "Ako je djelom povrijeđena dužnost pravne osobe ili je ona ostvarila ili trebala ostvariti protupravnu imovinsku korist za sebe ili drugoga.", explanation: "Primjeri: nepoduzimanje mjera zaštite okoliša; ugovor sklopljen lažnim prikazivanjem činjenica u korist društva." },
      { id: "v09c15", question: "Koje se kazne mogu izreći pravnoj osobi?", answer: "Novčana kazna (glavna; raspon prema težini propisanog zatvora u četiri kategorije) i, iznimno, ukidanje pravne osobe osnovane radi činjenja djela ili pretežito tako iskorištene.", explanation: "Ukidanje je isključeno za jedinice samouprave i političke stranke. Moguće je oslobođenje od kazne ako pravna osoba sama prijavi djelo prije otkrivanja." },
      { id: "v09c16", question: "Koje još sankcije i mjere pogađaju pravnu osobu?", answer: "Uvjetna osuda (provjeravanje od jedne do tri godine), sigurnosne mjere zabrane djelatnosti i poslovanja te oduzimanje koristi, predmeta i javno objavljivanje presude.", explanation: "Presuda se dostavlja registru u koji je osoba upisana i ministarstvu pravosuđa radi upisa u kaznenu evidenciju." }
    ],
    quiz: [
      { id: "v09q01", question: "Načelo iz čl. 5. KZ-a glasi:", options: ["korist iz djela uvijek pripada oštećeniku","korist se oduzima samo pravomoćno osuđenima","nitko ne smije zadržati korist od protupravne radnje","korist se oduzima samo ako prelazi određenu vrijednost"], correct: 2 },
      { id: "v09q02", question: "Za oduzimanje imovinske koristi (čl. 77.) dovoljno je da je ostvarena:", options: ["protupravna radnja, bez obzira na krivnju","kazneno djelo s utvrđenom krivnjom počinitelja","radnja za koju je izrečena kazna zatvora","radnja zbog koje je podignuta optužnica"], correct: 0 },
      { id: "v09q03", question: "Sud može odlučiti da se imovinska korist ne oduzme ako je:", options: ["ostvarena iz nehaja","pribavljena u inozemstvu","stečena prije više godina","neznatna"], correct: 3 },
      { id: "v09q04", question: "Kod proširenog oduzimanja teret dokazivanja zakonitog podrijetla nerazmjerne imovine pada na:", options: ["državnog odvjetnika","počinitelja","oštećenika","sud po službenoj dužnosti"], correct: 1 },
      { id: "v09q05", question: "Predmeti i sredstva koji su nastali počinjenjem kaznenog djela (čl. 79. st. 1.):", options: ["sud može oduzeti","oduzimaju se samo uz pristanak vlasnika","oduzet će se","ostaju vlasniku uz zabranu uporabe"], correct: 2 },
      { id: "v09q06", question: "Oduzeti predmeti i sredstva postaju vlasništvo:", options: ["Republike Hrvatske","oštećenika","jedinice lokalne samouprave","državnog odvjetništva"], correct: 0 },
      { id: "v09q07", question: "Vlasnik oduzetog predmeta koji nije počinitelj nema pravo na naknadu ako je:", options: ["predmet u međuvremenu izgubio većinu vrijednosti","predmet bio u vlasništvu pravne osobe","predmet oduzet bez znanja nadležnog suda","krajnjom nepažnjom pridonio uporabi predmeta"], correct: 3 },
      { id: "v09q08", question: "Javno objavljivanje presude moguće je kad je kazneno djelo počinjeno:", options: ["putem računala ili mreže","javnim objavljivanjem","u stjecaju s drugim djelom","iz koristoljublja ili osvete"], correct: 1 },
      { id: "v09q09", question: "Za kaznena djela ne može odgovarati:", options: ["trgovačko društvo","udruga ili ustanova","Republika Hrvatska","zadruga ili sindikat"], correct: 2 },
      { id: "v09q10", question: "Prihvaćeni model odgovornosti pravnih osoba temelji se na:", options: ["izvođenju krivnje pravne osobe iz krivnje odgovorne osobe","objektivnoj odgovornosti zbog samog prouzročenja povrede dobra","autonomnoj krivnji neovisnoj o krivnji fizičkih osoba","odgovornosti vlasnika društva i njegova nasljednika"], correct: 0 },
      { id: "v09q11", question: "Ukidanje pravne osobe kao kazna dolazi u obzir:", options: ["za svako djelo za koje je propisan zatvor preko pet godina","uvijek uz novčanu kaznu kad je počinjeno više djela","kad pravna osoba ne plati novčanu kaznu u roku iz presude","iznimno, ako je osnovana radi činjenja djela"], correct: 3 },
      { id: "v09q12", question: "Pravnoj osobi ne može se izreći:", options: ["novčana kazna","kazna zatvora","uvjetna osuda","ukidanje pravne osobe"], correct: 1 }
    ],
    fillBlanks: [
      { id: "v09f01", sentence: "Nitko ne može zadržati _______ korist ostvarenu protupravnom radnjom.", answer: "imovinsku", hint: "Načelo iz čl. 5. KZ-a." },
      { id: "v09f02", sentence: "Predmeti koji su bili uporabljeni za počinjenje djela nazivaju se instrumenta _______.", answer: "sceleris", hint: "Latinski izraz, uz koji stoji i par producta." },
      { id: "v09f03", sentence: "Oduzeti predmeti i sredstva postaju vlasništvo _______.", answer: "Republike Hrvatske", hint: "Čl. 79. st. 4." },
      { id: "v09f04", sentence: "Osuđujuća presuda javno se objavljuje o trošku _______.", answer: "počinitelja", hint: "Tko snosi trošak, za razliku od oslobađajuće presude." },
      { id: "v09f05", sentence: "Pravna osoba kažnjava se za kazneno djelo _______ osobe.", answer: "odgovorne", hint: "Fizička osoba koja vodi poslove pravne osobe." },
      { id: "v09f06", sentence: "Uvođenjem odgovornosti pravnih osoba napušteno je načelo societas delinquere non _______.", answer: "potest", hint: "Završna riječ latinske izreke." },
      { id: "v09f07", sentence: "Prošireno oduzimanje primjenjuje se uz djela iz nadležnosti Ureda za suzbijanje korupcije i organiziranog _______.", answer: "kriminaliteta", hint: "Završni dio punog naziva te ustanove." }
    ],
    learn: {
      id: "v09l01",
      title: "Posebne kaznenopravne mjere i odgovornost pravnih osoba",
      content: `<h3>Posebne kaznenopravne mjere: što su i gdje su uređene</h3>
<p>Uz kazne i sigurnosne mjere KZ poznaje <strong>posebne kaznenopravne mjere</strong> (Glava VI.): oduzimanje imovinske koristi, oduzimanje predmeta i javno objavljivanje presude. Prema skripti one nisu kazne u pravom smislu (ne temelje se na krivnji), ali imaju snažno preventivno djelovanje. Povijesno su se pojavljivale kao kazna, sigurnosna mjera ili pravna posljedica osude; u hrvatsko pravo oduzimanje imovinske koristi ušlo je 1959. kao sigurnosna mjera.</p>

<h3>Oduzimanje imovinske koristi (čl. 77.)</h3>
<p>Ostvaruje načelo iz <strong>čl. 5.</strong>: nitko ne može zadržati imovinsku korist ostvarenu protupravnom radnjom. <strong>Imovinska korist od kaznenog djela</strong> (čl. 87. st. 22.) je neposredna korist, imovina u koju je ona promijenjena ili pretvorena te svaka druga korist od nje, bez obzira nalazi li se u Hrvatskoj ili izvan nje.</p>
<ul>
<li><strong>Uvjet:</strong> sudska odluka kojom je utvrđena <em>protupravna radnja</em>. Krivnja nije potrebna pa se korist oduzima i neubrojivom počinitelju. Oduzima se i od osobe na koju je prenesena ako je nije stekla u <strong>dobroj vjeri</strong> (st. 1.).</li>
<li><strong>Oštećenik ima prednost:</strong> ako mu je dosuđen imovinskopravni zahtjev, oduzima se samo dio koji ga prelazi (st. 2.); korist se oduzima i kad ga sud uputi na parnicu (st. 3.).</li>
<li><strong>Protuvrijednost:</strong> ako se stvar ili pravo ne mogu oduzeti, plaća se novčana protuvrijednost, i obročno (st. 4.).</li>
<li>Oduzeta korist <strong>ne umanjuje se</strong> za sredstva uložena u kriminalnu djelatnost (st. 5.); sud može <strong>ne oduzeti neznatnu</strong> korist (st. 6.).</li>
</ul>

<h3>Prošireno oduzimanje (čl. 78.)</h3>
<p>Posebna, stroža forma za djela iz nadležnosti <strong>Ureda za suzbijanje korupcije i organiziranog kriminaliteta</strong>, djela iz Glave XVII. (spolno zlostavljanje i iskorištavanje djeteta) i Glave XXV. (protiv računalnih sustava, programa i podataka) te čl. 190. i 191.a (droga i tvari zabranjene u sportu), ako je ostvarena imovinska korist.</p>
<ul>
<li>Ako počinitelj ima ili je imao imovinu <strong>nerazmjernu zakonitim prihodima</strong>, pretpostavlja se da je ona imovinska korist, <em>osim ako počinitelj učini vjerojatnim da je podrijetlo zakonito</em> (obrnut teret dokaza).</li>
<li>Pomiješana imovina oduzima se do procijenjene vrijednosti koristi.</li>
<li>Korist se oduzima od <strong>člana obitelji</strong> (neovisno o zajedničkom kućanstvu), od <strong>druge osobe</strong> koja ne učini vjerojatnim da je stekla u dobroj vjeri i po razumnoj cijeni, te od <strong>sljednika</strong> umrle osobe protiv koje je pokrenut postupak.</li>
</ul>

<h3>Oduzimanje predmeta (čl. 79.)</h3>
<table>
<tr><th>Vrsta predmeta</th><th>Pravilo</th></tr>
<tr><td><strong>Producta sceleris</strong>: nastali počinjenjem djela (npr. krivotvoreni novac, isprave, proizvedena droga)</td><td>oduzet će se (st. 1.)</td></tr>
<tr><td><strong>Instrumenta sceleris</strong>: namijenjeni ili uporabljeni za počinjenje (oružje, oruđa, sredstva za krivotvorenje)</td><td>sud može oduzeti (st. 2.)</td></tr>
</table>
<p>Predmeti se mogu oduzeti i kad počinitelj protupravne radnje <strong>nije kriv</strong> (st. 3.). Oduzeti predmeti i sredstva postaju <strong>vlasništvo Republike Hrvatske</strong>, a pravo trećih na naknadu štete prema počinitelju ostaje. Vlasnik koji nije počinitelj ima pravo na <strong>povrat ili naknadu tržišne vrijednosti</strong> iz proračuna, osim ako je najmanje krajnjom nepažnjom pridonio uporabi predmeta ili ga je pribavio znajući za okolnosti oduzimanja. Kad zakon za neko djelo izričito propisuje oduzimanje (npr. lažni novac), vlasnik nema pravo na naknadu, osim ako posebni zakon drukčije određuje. Sud može naložiti i <strong>uništenje</strong> (st. 6.).</p>

<h3>Javno objavljivanje presude (čl. 80.)</h3>
<ul>
<li><strong>Osuđujuća presuda:</strong> za djelo počinjeno <em>javnim objavljivanjem</em> sud može, na zahtjev zainteresirane osobe ili državnog odvjetnika, kad je to u interesu oštećene osobe ili u javnom interesu, odrediti da se presuda u cijelosti ili djelomično objavi <strong>o trošku počinitelja</strong>. Sredstvo, vrijeme i način moraju odgovarati načinu kojim je djelo počinjeno.</li>
<li><strong>Oslobađajuća presuda:</strong> na zahtjev oslobođene osobe, u njezinu ili javnom interesu, o trošku proračuna ili privatnog tužitelja.</li>
</ul>

<h3>Odgovornost pravnih osoba za kaznena djela</h3>
<p>Načelo <em>societas delinquere non potest</em> (društvo ne može činiti kaznena djela) napušteno je u većini europskih zakonodavstava, pa i u hrvatskom. Ovaj dio gradiva temelji se na skripti: odgovornost uređuje poseban zakon izvan KZ-a, <strong>Zakon o odgovornosti pravnih osoba za kaznena djela</strong> (ZOPOKD), donesen 2003., a na snazi od <strong>25. ožujka 2004.</strong> Razlog je porast gospodarskog kriminaliteta: kažnjavanje samo pojedinca i oduzimanje koristi pokazalo se nedovoljnim. Iznosi novčanih kazni i uvjeti uvjetne osude ovdje se namjerno ne navode: skripta je starija od prelaska na euro pa ih treba provjeriti u važećem tekstu Zakona.</p>
<ul>
<li><strong>Tko odgovara.</strong> Trgovačka društva i druge pravne osobe (zadruge, ustanove, udruge, sindikati, političke stranke) te strane grupacije koje po hrvatskom pravu imaju status pravne osobe. <strong>Republika Hrvatska ne odgovara</strong> (država ne bi sama sebe kaznila). Pravne osobe javnog prava i jedinice lokalne i područne samouprave odgovaraju samo kad nastupaju kao ravnopravni sudionici u prometu; <em>iure imperii</em> ne odgovaraju.</li>
<li><strong>Modeli krivnje:</strong> objektivna odgovornost, izvođenje krivnje iz krivnje fizičkih osoba i autonomna odgovornost zbog loše organizacije. Hrvatski zakonodavac prihvatio je <strong>izvođenje krivnje pravne osobe iz krivnje odgovorne osobe</strong>: kazneno djelo odgovorne osobe je <em>conditio sine qua non</em>. Odgovorna osoba je fizička osoba koja vodi poslove pravne osobe ili joj je povjereno obavljanje poslova iz njezina djelokruga (čl. 87. st. 6. KZ-a).</li>
<li><strong>Za koja djela.</strong> Za sva djela iz KZ-a i drugih zakona, a sud u svakom slučaju procjenjuje je li odgovornost moguća. Pravna osoba odgovara za djelo odgovorne osobe ako je time <strong>povrijeđena dužnost pravne osobe</strong> (npr. izostanak mjera zaštite okoliša) ili je <strong>ostvarena ili trebala biti ostvarena protupravna imovinska korist</strong> za nju ili drugoga.</li>
</ul>

<h3>Sankcije za pravne osobe</h3>
<table>
<tr><th>Sankcija</th><th>Obilježja (prema skripti)</th></tr>
<tr><td><strong>Novčana kazna</strong></td><td>najvažnija sankcija; djela su rangirana u četiri kategorije prema propisanom zatvoru, a za svaku je raspon novčane kazne; moguće oslobođenje ako pravna osoba sama prijavi djelo prije otkrivanja</td></tr>
<tr><td><strong>Ukidanje pravne osobe</strong></td><td>iznimno, ako je osnovana radi činjenja djela ili ju je pretežito iskoristila za njih; isključeno za jedinice samouprave i političke stranke</td></tr>
<tr><td><strong>Uvjetna osuda</strong></td><td>samo za nižu novčanu kaznu (granicu određuje zakon); vrijeme provjeravanja od jedne do tri godine</td></tr>
<tr><td><strong>Sigurnosne mjere</strong></td><td>zabrana obavljanja određene djelatnosti ili poslova; zabrana stjecanja dozvola, ovlasti, koncesija ili subvencija; zabrana poslovanja s korisnicima državnog i lokalnog proračuna</td></tr>
<tr><td><strong>Posebne mjere</strong></td><td>oduzimanje imovinske koristi i predmeta (kao kod fizičkih osoba) te javno objavljivanje presude kad to zahtijeva značenje djela</td></tr>
</table>
<p>Pravnoj osobi se, dakle, ne može izreći kazna zatvora. Sud o presudi obavještava sudski ili drugi registar u koji je upisana te ministarstvo nadležno za pravosuđe radi upisa u kaznenu evidenciju.</p>`
    }
  },

  posebniCovjecnost: {
    id: "w10zzz",
    name: "Posebni dio: čovječnost i javni red",
    icon: "fa-people-group",
    color: "#6d28d9",
    flashcards: [
      { id: "w10c01", question: "Što je biće genocida (čl. 88.)?", answer: "Radnja iz pet točaka počinjena s ciljem da se potpuno ili djelomice uništi nacionalna, etnička, rasna ili vjerska skupina kao takva.", explanation: "Cilj uništenja SKUPINE (a ne pojedinca) razlikuje genocid od običnog ubojstva." },
      { id: "w10c02", question: "Koje se radnje genocida nabrajaju u čl. 88. st. 1.?", answer: "Ubijanje članova, teške tjelesne ozljede, životni uvjeti usmjereni na uništenje, mjere protiv rađanja, prisilno preseljenje djece u drugu skupinu.", explanation: "Pet taksativnih oblika; svaki traži isti posebni cilj." },
      { id: "w10c03", question: "Kolika je kazna za genocid (čl. 88.)?", answer: "Kazna zatvora najmanje deset godina ili kazna dugotrajnog zatvora.", explanation: "Dugotrajni zatvor traje od 21 do 40 godina (čl. 46.)." },
      { id: "w10c04", question: "Što je obilježje terorizma iz čl. 97. st. 1.?", answer: "Jedno od nabrojenih djela (napadi na život, otmica, uništenje objekata…) počinjeno s ciljem zastrašivanja stanovništva, prisile države ili narušavanja njezinih struktura.", explanation: "Radnje su zasebna kaznena djela; terorizmom ih čini posebni cilj." },
      { id: "w10c05", question: "Kolika je osnovna kazna za terorizam (čl. 97. st. 1.)?", answer: "Kazna zatvora od tri do petnaest godina.", explanation: "Za prijetnju terorizmom (st. 2.) kazna je blaža: jedna do osam godina." },
      { id: "w10c06", question: "Kako se kažnjava terorizam sa smrću ili velikim razaranjem (čl. 97. st. 3. i 4.)?", answer: "Velika razaranja ili smrt: najmanje pet godina. Namjerno usmrćenje: najmanje deset godina ili dugotrajni zatvor.", explanation: "Velika razaranja = šteta iznad 79.633,69 eura (čl. 87. st. 27.)." },
      { id: "w10c07", question: "Što čini financiranje terorizma (čl. 98.)?", answer: "Izravno ili neizravno davanje ili prikupljanje sredstava s ciljem ili znajući da će se koristiti za terorizam. Kazna: jedna do deset godina.", explanation: "Sredstva se oduzimaju (st. 3.)." },
      { id: "w10c08", question: "Što je javno poticanje na terorizam (čl. 99.)?", answer: "Javno iznošenje ili pronošenje zamisli kojima se izravno ili neizravno potiče na počinjenje terorističkih djela; zatvor od jedne do deset godina.", explanation: "Kažnjiva je sama javna poruka, ne mora doći do terorističkog čina." },
      { id: "w10c09", question: "Što je novačenje za terorizam (čl. 100.)?", answer: "Vrbovanje drugoga da se pridruži terorističkom udruženju radi počinjenja ili doprinosa u počinjenju terorizma; zatvor od jedne do deset godina.", explanation: "Radnja je vrbovanje; cilj je pridruživanje udruženju." },
      { id: "w10c10", question: "Što je obuka za terorizam (čl. 101.) i kako se kažnjava?", answer: "Davanje uputa o izradi i uporabi oružja ili opasnih tvari (1–10 god.) te primanje uputa ili samostalno stjecanje znanja (1–8 god.), znajući za terorističku svrhu.", explanation: "Kažnjiv je i polaznik i sam učitelj, uz svijest o terorističkoj svrsi." },
      { id: "w10c11", question: "Koje radnje obuhvaća terorističko udruženje (čl. 102.)?", answer: "Organiziranje ili vođenje udruženja (3–15 god.); pripadništvo ili doprinos cilju udruženja (1–8 god.).", explanation: "Stavak 3. omogućuje oslobođenje od kazne onome tko pravodobno otkrije udruženje." },
      { id: "w10c12", question: "Što kažnjava čl. 103.?", answer: "Pripremanje djela iz čl. 88.–91. i 97.–102. (genocid, terorizam i srodna); kazna zatvora od šest mjeseci do pet godina.", explanation: "Kažnjava se već pripremanje, prije pokušaja." },
      { id: "w10c13", question: "Koje je biće nasilničkog ponašanja (čl. 323.a st. 1.)?", answer: "Nasiljem, zlostavljanjem, iživljavanjem ili drugim osobito drskim ponašanjem na javnom mjestu dovesti drugoga u ponižavajući položaj; zatvor do tri godine.", explanation: "Mjesto počinjenja mora biti javno." },
      { id: "w10c14", question: "Zašto je nasilničko ponašanje supsidijarno djelo?", answer: "Kažnjivo je samo ako time nije počinjeno teže kazneno djelo (čl. 323.a st. 1.); inače ga to teže djelo isključuje.", explanation: "Uobičajena formula: „a time nije počinjeno teže kazneno djelo”." },
      { id: "w10c15", question: "Kada je nasilničko ponašanje kvalificirano (čl. 323.a st. 2.)?", answer: "Ako je počinjeno iz mržnje, prema bliskoj osobi ili prema osobi posebno ranjivoj zbog dobi, teže smetnje ili trudnoće: zatvor od šest mjeseci do pet godina.", explanation: "Bliske osobe određuje čl. 87. st. 9." },
      { id: "w10c16", question: "Što je javno poticanje na nasilje i mržnju (čl. 325. st. 1.)?", answer: "Javno poticanje ili činjenje dostupnim materijala kojima se poziva na nasilje ili mržnju prema skupini zbog rase, vjere, nacije, spola i sl.; zatvor do tri godine.", explanation: "Zaštitne osobine su otvorene („ili kakvih drugih osobina”)." },
      { id: "w10c17", question: "Koji su još oblici iz čl. 325.?", answer: "Organiziranje ili vođenje grupe (6 mj.–5 god.), sudjelovanje u njoj (do 1 god.), javno odobravanje ili poricanje genocida i sl. (kao st. 1.); pokušaj je kažnjiv.", explanation: "Pokušaj je kažnjiv za st. 1. i 4. (st. 5.)." },
      { id: "w10c18", question: "Što je dogovor za počinjenje kaznenog djela (čl. 327.)?", answer: "Dogovor s drugim da će se počiniti djelo za koje se može izreći zatvor dulji od tri godine; zatvor do tri godine. Otkrivanje dogovora može osloboditi kazne.", explanation: "Kažnjiv dogovor, prije faze pokušaja; oslobođenje vrijedi ako se dogovor otkrije prije počinjenja djela." },
      { id: "w10c19", question: "Što je zločinačko udruženje (čl. 328. st. 4.) i kako se kažnjava njegovo organiziranje?", answer: "Najmanje tri osobe udružene radi djela s kaznom od tri godine ili težom. Organiziranje ili vođenje: zatvor od šest mjeseci do pet godina.", explanation: "Nije udruženje osoba slučajno povezanih za jedno neposredno djelo." },
      { id: "w10c20", question: "Kako se kažnjava djelo počinjeno u sastavu zločinačkog udruženja (čl. 329.)?", answer: "Kazna je pooštrena i ovisi o gornjoj granici kazne za počinjeno djelo, od 6 mj.–5 god. do najmanje deset godina ili dugotrajnog zatvora.", explanation: "Šest stupnjeva po gornjoj granici: 3, 5, 8, 10 ili 12, 15 i 20 godina." }
    ],
    quiz: [
      { id: "w10q01", question: "Kazna propisana za genocid (čl. 88.) jest:", options: ["zatvor najmanje pet godina ili novčana kazna","zatvor od tri do petnaest godina","zatvor od jedne do deset godina","najmanje deset godina ili dugotrajni zatvor"], correct: 3 },
      { id: "w10q02", question: "Genocid se razlikuje od ubojstva po tome što se čini:", options: ["s ciljem uništenja skupine kao takve","samo u vrijeme oružanog sukoba u državi","isključivo uz uporabu vatrenog oružja","radi stjecanja imovinske koristi"], correct: 0 },
      { id: "w10q03", question: "Osnovni oblik terorizma (čl. 97. st. 1.) kažnjava se zatvorom od:", options: ["jedne do osam godina","tri do petnaest godina","najmanje deset godina","šest mjeseci do pet godina"], correct: 1 },
      { id: "w10q04", question: "Ako je terorizmom prouzročena smrt jedne ili više osoba (čl. 97. st. 3.), kazna je:", options: ["od tri do petnaest godina","do tri godine","najmanje pet godina","dugotrajni zatvor bez iznimke"], correct: 2 },
      { id: "w10q05", question: "Sredstva dana ili prikupljena za financiranje terorizma (čl. 98.):", options: ["vraćaju se osobi koja ih je dala","predaju se u korist žrtava","ostaju počinitelju do pravomoćnosti","oduzet će se"], correct: 3 },
      { id: "w10q06", question: "Tko samostalno stječe znanja o izradi eksploziva znajući da će se koristiti za terorizam (čl. 101. st. 2.), kaznit će se zatvorom:", options: ["od jedne do osam godina","od jedne do deset godina","od tri do petnaest godina","do jedne godine"], correct: 0 },
      { id: "w10q07", question: "Pripadnik terorističkog udruženja (čl. 102. st. 2.) kaznit će se zatvorom:", options: ["od tri do petnaest godina","od jedne do osam godina","od šest mjeseci do pet godina","najmanje pet godina"], correct: 1 },
      { id: "w10q08", question: "Pripremanje djela protiv vrijednosti zaštićenih međunarodnim pravom (čl. 103.) kažnjava se zatvorom:", options: ["od jedne do osam godina zatvora","do tri godine ili novčana kazna","od šest mjeseci do pet godina","od tri do dvanaest godina zatvora"], correct: 2 },
      { id: "w10q09", question: "Nasilničko ponašanje (čl. 323.a st. 1.) postoji samo ako:", options: ["je drugi tjelesno ozlijeđen","time nije počinjeno teže kazneno djelo","je počinitelj bio u grupi od tri osobe","je djelo snimljeno i javno objavljeno"], correct: 1 },
      { id: "w10q10", question: "Najmanji broj osoba koji čini zločinačko udruženje (čl. 328. st. 4.) jest:", options: ["dvije osobe","pet osoba","tri osobe","deset osoba"], correct: 2 },
      { id: "w10q11", question: "Dogovor za počinjenje kaznenog djela (čl. 327.) kažnjiv je ako je za dogovoreno djelo propisan zatvor dulji od:", options: ["tri godine","jedne godine","pet godina","osam godina"], correct: 0 },
      { id: "w10q12", question: "Za pokušaj javnog poticanja na nasilje i mržnju (čl. 325. st. 1.):", options: ["počinitelj se ne kažnjava","počinitelj će se kazniti","kažnjava se samo organizator grupe","kažnjava se uz odobrenje državnog odvjetnika"], correct: 1 },
      { id: "w10q13", question: "Za djelo počinjeno u sastavu zločinačkog udruženja (čl. 329.) vrsta i visina kazne ovise o:", options: ["broju članova udruženja u trenutku djela","gornjoj granici kazne za počinjeno djelo","trajanju članstva u udruženju","visini nastale imovinske štete djelom"], correct: 1 },
      { id: "w10q14", question: "Tko izradi ili drugome ustupi lažni ključ znajući da je namijenjen počinjenju kaznenog djela (čl. 330. st. 2.), kaznit će se zatvorom:", options: ["do tri godine","od šest mjeseci do pet godina","do jedne godine","od jedne do tri godine"], correct: 2 }
    ],
    fillBlanks: [
      { id: "w10f01", sentence: "Genocid se čini s ciljem da se potpuno ili djelomice uništi nacionalna, etnička, rasna ili vjerska skupina _______.", answer: "kao takva", hint: "Dodatak koji pokazuje da je meta skupina, a ne pojedinci." },
      { id: "w10f02", sentence: "Kazna za genocid je zatvor najmanje deset godina ili kazna _______ zatvora.", answer: "dugotrajnog", hint: "Najteža kazna po KZ-u." },
      { id: "w10f03", sentence: "Terorizam (čl. 97.) čini tko s ciljem ozbiljnog _______ stanovništva počini jedno od nabrojenih djela.", answer: "zastrašivanja", hint: "Jedan od triju alternativnih ciljeva terorizma." },
      { id: "w10f04", sentence: "Sredstva iz čl. 98. KZ-a (financiranje terorizma) _______ se.", answer: "oduzet će", hint: "Obvezna posljedica propisana stavkom 3." },
      { id: "w10f05", sentence: "Nasilničko ponašanje (čl. 323.a) počinje se na javnom _______.", answer: "mjestu", hint: "Obilježje koje razlikuje djelo od nasilja u privatnom prostoru." },
      { id: "w10f06", sentence: "Zločinačko udruženje čini najmanje _______ osobe udružene sa zajedničkim ciljem počinjenja kaznenih djela.", answer: "tri", hint: "Brojka iz definicije u čl. 328. st. 4." },
      { id: "w10f07", sentence: "Počinitelj koji otkrije dogovor prije nego što je dogovoreno kazneno djelo počinjeno može se _______ kazne.", answer: "osloboditi", hint: "Fakultativna posljedica iz čl. 327. st. 2." },
      { id: "w10f08", sentence: "Pripremanje kaznenih djela iz čl. 103. kažnjava se zatvorom od šest mjeseci do _______ godina.", answer: "pet", hint: "Gornja granica raspona." }
    ],
    learn: {
      id: "w10l01",
      title: "Posebni dio: čovječnost i javni red",
      content: `<h3>Kako čitati posebni dio</h3>
<p>Za svako kazneno djelo u posebnom dijelu KZ-a treba znati četiri stvari: <strong>biće</strong> (radnja, objekt, posljedica, oblik krivnje), <strong>kvalificirane oblike</strong> (teža kazna zbog okolnosti), <strong>privilegirane oblike</strong> (blaža kazna) i <strong>propisanu kaznu</strong>. Zatvor traje od tri mjeseca do dvadeset godina (<em>čl. 44.</em>), a <strong>dugotrajni zatvor</strong> od 21 do 40 godina (<em>čl. 46.</em>). Ova kategorija obuhvaća dvije skupine: djela protiv čovječnosti (genocid i terorizam) te djela protiv javnog reda.</p>

<h3>Genocid (čl. 88.)</h3>
<p>Genocid čini tko <strong>s ciljem da potpuno ili djelomice uništi nacionalnu, etničku, rasnu ili vjersku skupinu kao takvu</strong> poduzme jednu od pet radnji:</p>
<ul>
  <li>ubija članove skupine,</li>
  <li>nanosi članovima skupine teške tjelesne ozljede ili im teško narušava zdravlje,</li>
  <li>stavlja skupinu u životne uvjete kojima je cilj dovesti do njezina uništenja,</li>
  <li>primjenjuje mjere kojima je cilj spriječiti rađanje unutar skupine,</li>
  <li>prisilno preseljava djecu u drugu skupinu.</li>
</ul>
<p>Radi se o djelu s <strong>posebnim ciljem</strong>: počinitelj djeluje s izravnom namjerom da uništi skupinu, a ne samo pojedinca. Objekt zaštite je opstanak skupine. Kazna je <strong>najmanje deset godina ili dugotrajni zatvor</strong>. Pripremanje genocida kažnjivo je samostalno (<em>čl. 103.</em>).</p>

<h3>Terorizam (čl. 97.)</h3>
<p>Terorizam je <strong>djelo s posebnim ciljem</strong>. Počinitelj mora djelovati s ciljem <strong>ozbiljnog zastrašivanja stanovništva</strong>, <strong>prisiljavanja države ili međunarodne organizacije</strong> da nešto učini ili ne učini, ili <strong>ozbiljnog narušavanja ili uništavanja temeljnih ustavnih, političkih, gospodarskih ili društvenih struktura</strong>. Uz taj cilj počini jedno od desetak nabrojenih djela koje može ozbiljno naštetiti državi ili međunarodnoj organizaciji, primjerice napad na život ili tijelo, otmicu ili uzimanje talaca, uništenje objekata ili infrastrukture, otmicu zrakoplova ili broda, izradu i uporabu oružja (uključujući NRBK), izazivanje požara, eksplozija ili poplava, ometanje opskrbe vodom i energijom te ometanje računalnih sustava kritične infrastrukture.</p>
<table>
  <tr><th>Stavak</th><th>Oblik</th><th>Kazna</th></tr>
  <tr><td>1.</td><td>osnovni oblik (cilj + nabrojeno djelo)</td><td>zatvor od 3 do 15 godina</td></tr>
  <tr><td>2.</td><td>prijetnja počinjenjem djela iz st. 1.</td><td>zatvor od 1 do 8 godina</td></tr>
  <tr><td>3.</td><td>velika razaranja ili smrt jedne ili više osoba</td><td>zatvor najmanje 5 godina</td></tr>
  <tr><td>4.</td><td>namjerno usmrćenje jedne ili više osoba</td><td>najmanje 10 godina ili dugotrajni zatvor</td></tr>
</table>
<p>Razaranja su velika ako prelaze <strong>79.633,69 eura</strong> (<em>čl. 87. st. 27.</em>).</p>

<h3>Djela povezana s terorizmom (čl. 98.–103.)</h3>
<table>
  <tr><th>Čl.</th><th>Djelo</th><th>Radnja</th><th>Kazna</th></tr>
  <tr><td>98.</td><td>financiranje terorizma</td><td>izravno ili neizravno daje ili prikuplja sredstva s ciljem ili znajući da će služiti terorizmu (ili terorističkom udruženju)</td><td>1–10 god.; sredstva se oduzimaju</td></tr>
  <tr><td>99.</td><td>javno poticanje na terorizam</td><td>javno iznosi ili pronosi zamisli kojima se potiče na terorizam</td><td>1–10 god.</td></tr>
  <tr><td>100.</td><td>novačenje za terorizam</td><td>vrbuje drugoga da se pridruži terorističkom udruženju</td><td>1–10 god.</td></tr>
  <tr><td>101. st. 1.</td><td>obuka za terorizam (poučavatelj)</td><td>daje upute o izradi i uporabi eksploziva, oružja ili opasnih tvari znajući za terorističku svrhu</td><td>1–10 god.</td></tr>
  <tr><td>101. st. 2.</td><td>obuka za terorizam (polaznik)</td><td>prima upute ili samostalno stječe takva znanja</td><td>1–8 god.</td></tr>
  <tr><td>102. st. 1.</td><td>terorističko udruženje</td><td>organizira ili vodi zločinačko udruženje čiji je cilj terorizam</td><td>3–15 god.</td></tr>
  <tr><td>102. st. 2.</td><td>pripadništvo</td><td>postane pripadnik ili poduzme radnju za koju zna da pridonosi cilju udruženja</td><td>1–8 god.</td></tr>
  <tr><td>103.</td><td>pripremanje</td><td>priprema djela iz čl. 88.–91. i 97.–102.</td><td>6 mj.–5 god.</td></tr>
</table>
<p>Kod <strong>terorističkog udruženja</strong> počinitelj koji pravodobnim otkrivanjem spriječi počinjenje djela, ili pripadnik koji udruženje otkrije prije nego što u njegovu sastavu počini djelo, <strong>može se osloboditi kazne</strong> (<em>čl. 102. st. 3.</em>). Uz navedena djela postoji i <em>putovanje u svrhu terorizma</em> (čl. 101.a, zatvor 1–8 godina), ali ono nije na popisu za ispit.</p>

<h3>Nasilničko ponašanje (čl. 323.a)</h3>
<p><strong>Radnja:</strong> nasiljem, zlostavljanjem, iživljavanjem ili drugim osobito drskim ponašanjem <strong>na javnom mjestu</strong> dovesti drugoga u <strong>ponižavajući položaj</strong>. Djelo je <strong>supsidijarno</strong>: kažnjivo je samo ako time <strong>nije počinjeno teže kazneno djelo</strong>. Kazna: zatvor do tri godine. <strong>Kvalificirani oblik</strong> (st. 2.): počinjeno <em>iz mržnje, prema bliskoj osobi ili prema osobi posebno ranjivoj</em> zbog dobi, teže tjelesne ili duševne smetnje ili trudnoće, kazna je <strong>od šest mjeseci do pet godina</strong>. Bliske osobe određuje <em>čl. 87. st. 9.</em>, a zločin iz mržnje <em>čl. 87. st. 21.</em></p>

<h3>Javno poticanje na nasilje i mržnju (čl. 325.)</h3>
<ul>
  <li><strong>st. 1.:</strong> tko putem tiska, radija, televizije, računalnog sustava ili mreže, na javnom skupu ili na drugi način javno potiče ili učini dostupnim materijale kojima se poziva na nasilje ili mržnju prema skupini ljudi zbog rasne, vjerske, nacionalne ili etničke pripadnosti, jezika, podrijetla, boje kože, spola, spolnog opredjeljenja, rodnog identiteta, invaliditeta ili kakvih drugih osobina — <strong>zatvor do tri godine</strong>;</li>
  <li><strong>st. 2.:</strong> organiziranje ili vođenje grupe od tri ili više osoba radi počinjenja tog djela — <strong>6 mjeseci do 5 godina</strong>;</li>
  <li><strong>st. 3.:</strong> sudjelovanje u takvom udruženju — <strong>do jedne godine</strong>;</li>
  <li><strong>st. 4.:</strong> javno odobravanje, poricanje ili znatno umanjivanje genocida, zločina agresije, zločina protiv čovječnosti ili ratnog zločina na način prikladan za poticanje nasilja ili mržnje — kazna kao u st. 1.;</li>
  <li><strong>st. 5.:</strong> pokušaj iz st. 1. i 4. je <strong>kažnjiv</strong>.</li>
</ul>

<h3>Dogovor za počinjenje kaznenog djela (čl. 327.)</h3>
<p>Tko se s drugim dogovori da će počiniti kazneno djelo za koje se može izreći <strong>zatvor dulji od tri godine</strong>, kaznit će se <strong>zatvorom do tri godine</strong>. Počinitelj koji dogovor otkrije <strong>prije nego što je dogovoreno djelo počinjeno</strong> može se osloboditi kazne (st. 2.).</p>

<h3>Zločinačko udruženje (čl. 328.) i djelo u njegovu sastavu (čl. 329.)</h3>
<p><strong>Zločinačko udruženje</strong> čine <strong>najmanje tri osobe</strong> udružene sa zajedničkim ciljem počinjenja jednog ili više kaznenih djela za koja se može izreći zatvor od tri godine ili teži; ne ulaze osobe slučajno povezane radi jednog neposrednog djela (st. 4.).</p>
<ul>
  <li><strong>st. 1.:</strong> organiziranje ili vođenje udruženja — zatvor od 6 mjeseci do 5 godina;</li>
  <li><strong>st. 2.:</strong> sudjelovanje u udruženju prije nego što je počinjeno djelo, radnja koja doprinosi cilju ili financijsko odnosno drugo podupiranje — zatvor do tri godine;</li>
  <li><strong>st. 3.:</strong> pravodobno otkrivanje udruženja — mogućnost oslobođenja od kazne.</li>
</ul>
<p>Čl. 329. kažnjava <strong>počinjenje djela u sastavu udruženja</strong> (znajući za cilj udruženja) strože, a kazna ovisi o <strong>gornjoj granici kazne propisane za počinjeno djelo</strong>:</p>
<table>
  <tr><th>Gornja granica propisane kazne</th><th>Kazna prema čl. 329.</th></tr>
  <tr><td>3 godine</td><td>6 mjeseci do 5 godina</td></tr>
  <tr><td>5 godina</td><td>1 do 10 godina</td></tr>
  <tr><td>8 godina</td><td>3 do 12 godina</td></tr>
  <tr><td>10 ili 12 godina</td><td>3 do 15 godina</td></tr>
  <tr><td>15 godina</td><td>5 do 20 godina</td></tr>
  <tr><td>20 godina</td><td>najmanje 10 godina ili dugotrajni zatvor</td></tr>
</table>
<p>Pomagač (st. 2.) kažnjava se istom kaznom, ali se <em>može i blaže kazniti</em>; tko bitno pridonese otkrivanju udruženja, može se blaže kazniti (st. 3.).</p>

<h3>Izrada i nabavljanje oružja i sredstava (čl. 330.)</h3>
<p><strong>St. 1.:</strong> tko oružje, eksplozivne tvari ili sredstva potrebna za njihovu izradu, kao i otrove za koje zna da su namijenjeni počinjenju kaznenog djela, izrađuje, nabavlja ili drugome omogućuje da do njih dođe — <strong>zatvor do tri godine</strong>. <strong>St. 2.:</strong> izrada ili ustupanje lažnog ključa, otpirača, elektroničkog uređaja ili drugog sredstva za provaljivanje uz znanje o namjeni — <strong>zatvor do jedne godine</strong>. Sredstva se <strong>oduzimaju</strong> (st. 3.). Obilježje je znanje o namjeni sredstva (izravna namjera ili svijest o toj namjeni).</p>

<h3>Sažetak za ispit</h3>
<ul>
  <li>Genocid i terorizam su djela s <strong>posebnim ciljem</strong>; za genocid je kazna najmanje 10 godina ili dugotrajni zatvor, za terorizam 3–15 godina.</li>
  <li>Oko terorizma grupirana su <strong>pripremna i potporna djela</strong>: financiranje, poticanje, novačenje, obuka, udruženje, pripremanje.</li>
  <li><strong>Nasilničko ponašanje</strong> traži javno mjesto i ponižavajući položaj, a supsidijarno je.</li>
  <li><strong>Dogovor</strong> i <strong>zločinačko udruženje</strong> kažnjavaju pripremne i organizacijske oblike, uz mogućnost oslobođenja od kazne za onoga koji otkrije dogovor ili udruženje.</li>
</ul>`
    }
  },

  posebniZivotTijelo: {
    id: "w11zzz",
    name: "Posebni dio: život i tijelo",
    icon: "fa-heart-pulse",
    color: "#0e7490",
    flashcards: [
      { id: "w11c01", question: "Što je biće ubojstva (čl. 110.) i kolika je kazna?", answer: "Tko ubije drugoga (namjerno), kaznit će se zatvorom najmanje pet godina.", explanation: "Osnovni oblik; teže i blaže oblike KZ uređuje zasebnim člancima (111., 111.a, 112.)." },
      { id: "w11c02", question: "Kolika je kazna za teško ubojstvo (čl. 111.)?", answer: "Zatvor najmanje deset godina ili dugotrajni zatvor.", explanation: "Dugotrajni zatvor traje 21–40 godina (čl. 46.)." },
      { id: "w11c03", question: "Koje su okolnosti teškog ubojstva iz čl. 111. točke 1.–3.?", answer: "Okrutan ili podmukao način; ubojstvo osobe posebno ranjive zbog dobi, teže smetnje ili trudnoće; ubojstvo bliske osobe ili osobe koju je ranije zlostavljao.", explanation: "Bliske osobe određuje čl. 87. st. 9." },
      { id: "w11c04", question: "Koje su okolnosti teškog ubojstva iz čl. 111. točke 4.–6.?", answer: "Koristoljublje, bezobzirna osveta, mržnja ili druge niske pobude; radi počinjenja ili prikrivanja drugog djela; ubojstvo službene osobe u vezi sa službenom dužnošću.", explanation: "Ukupno šest taksativnih oblika." },
      { id: "w11c05", question: "Što je teško ubojstvo ženske osobe (čl. 111.a)?", answer: "Rodno utemeljeno ubojstvo ženske osobe; zatvor najmanje deset godina ili dugotrajni zatvor.", explanation: "Stavak 2. nabraja okolnosti koje se uzimaju u obzir (bliska ili ranjiva osoba, spolno nasilje, neravnopravnost)." },
      { id: "w11c06", question: "Što je usmrćenje iz čl. 112. st. 1.?", answer: "Usmrćenje drugoga u stanju dugotrajne patnje, jake razdraženosti ili prepasti u koje je počinitelj doveden bez svoje krivnje napadom, teškim vrijeđanjem ili zlostavljanjem; zatvor 1–10 god.", explanation: "Privilegirani oblik ubojstva: ublažena krivnja zbog provokacije." },
      { id: "w11c07", question: "Koje još privilegirane oblike usmrćenja poznaje čl. 112.?", answer: "Majka koja usmrti dijete pod utjecajem jakog duševnog opterećenja zbog trudnoće ili poroda (6 mj.–5 god.); usmrćenje na zahtjev iz suosjećanja (do 3 god.).", explanation: "Treći oblik traži izričit i ozbiljan zahtjev i teško zdravstveno stanje." },
      { id: "w11c08", question: "Što je prouzročenje smrti iz nehaja (čl. 113.)?", answer: "Prouzročenje smrti drugoga iz nehaja; zatvor od šest mjeseci do pet godina.", explanation: "Jedino nehajno ubojstvo; nehaj je oblik krivnje, ne radnje." },
      { id: "w11c09", question: "Što je tjelesna ozljeda (čl. 117.) i kolika je kazna?", answer: "Tko drugoga tjelesno ozlijedi ili mu naruši zdravlje: zatvor do jedne godine. Kvalificirani oblik: od jedne do tri godine.", explanation: "Stavak 1. se progoni po privatnoj tužbi (st. 3.)." },
      { id: "w11c10", question: "Koje su kvalifikatorne okolnosti za tjelesne ozljede (čl. 117. st. 2., 118. st. 2., 119. st. 2.)?", answer: "Mržnja, bliska osoba, osoba posebno ranjiva zbog dobi, smetnje ili trudnoće, ili počinitelj službena osoba u službi odnosno odgovorna osoba u javnoj ovlasti.", explanation: "Ista formula ponavlja se u sva tri članka." },
      { id: "w11c11", question: "Što je teška tjelesna ozljeda (čl. 118.)?", answer: "Teška tjelesna ozljeda ili teško narušenje zdravlja: zatvor od šest mjeseci do pet godina; kvalificirano (st. 2.) od tri do osam godina.", explanation: "KZ ne definira pojam teške ozljede (ni čl. 87. ni čl. 118.); granicu povlače teorija i praksa, a čl. 119. nabraja osobito teške posljedice." },
      { id: "w11c12", question: "Koje su posljedice osobito teške tjelesne ozljede (čl. 119. st. 1.)?", answer: "Opasnost za život; uništenje ili trajno slabljenje važnog dijela tijela ili organa; trajna nesposobnost za rad; trajno narušenje zdravlja; iznakaženost; nesposobnost za reprodukciju.", explanation: "Nadovezuje se na čl. 116. st. 1. i 2. te čl. 118. st. 1." },
      { id: "w11c13", question: "Kolika je kazna za osobito tešku tjelesnu ozljedu (čl. 119.)?", answer: "Osnovno: jedna do osam godina. Kvalificirano (st. 2.): tri do deset godina. Ako je posljedicu prouzročio namjerno (st. 3.): tri do dvanaest godina.", explanation: "Namjerno prouzročena posljedica posebna je kvalifikacija." },
      { id: "w11c14", question: "Što je teška tjelesna ozljeda s posljedicom smrti (čl. 120.)?", answer: "Ako je djelima iz čl. 116., 118. ili 119. prouzročena smrt: tri do petnaest godina; kod kvalificiranih oblika pet do petnaest godina.", explanation: "Teža posljedica: smrt nastupa kao posljedica ozljede." },
      { id: "w11c15", question: "Kako se kažnjava teška tjelesna ozljeda iz nehaja (čl. 121.)?", answer: "Djelo iz čl. 118. iz nehaja: zatvor do jedne godine. Djelo iz čl. 119. iz nehaja: zatvor do tri godine.", explanation: "Nehajno ostvarenje težih ozljeda kažnjivo je zasebno." },
      { id: "w11c16", question: "Što je sudjelovanje u tučnjavi (čl. 122. st. 1.)?", answer: "Sudjelovanje u tučnjavi ili napadu više osoba ako su imali za posljedicu smrt ili tešku tjelesnu ozljedu, za samo takvo sudjelovanje; zatvor do tri godine.", explanation: "Kažnjava se samo sudjelovanje, a ne ozljeda koju je počinio netko drugi." },
      { id: "w11c17", question: "Što su kvalificirani oblici i isključenje kod tučnjave (čl. 122. st. 2.–5.)?", answer: "Mržnja, bliska ili ranjiva osoba (6 mj.–5 god.); organizator ili voditelj grupe (1–8, odnosno 1–10 god.). Nema djela ako je osoba uvučena bez krivnje, samo se branila ili razdvajala sudionike.", explanation: "Isključenje iz st. 5. vrijedi za st. 1. i 2." },
      { id: "w11c18", question: "Što je nepružanje pomoći (čl. 123.)?", answer: "Nepružanje pomoći osobi u životnoj opasnosti iako je to bilo moguće bez veće opasnosti za sebe ili drugoga; zatvor do jedne godine.", explanation: "Uvjet: pomoć je mogla biti pružena bez veće opasnosti." },
      { id: "w11c19", question: "Kada je nepružanje pomoći kvalificirano (čl. 123. st. 2.)?", answer: "Ako je opasnost u koju je osoba dospjela sam prouzročio; zatvor do tri godine.", explanation: "Preklapa se s nečinjenjem uz garantnu dužnost iz prethodnog ponašanja." },
      { id: "w11c20", question: "Koja je razlika između ubojstva (čl. 110.) i usmrćenja (čl. 112.)?", answer: "Ubojstvo ima kaznu od najmanje pet godina; usmrćenje je privilegirani oblik s blažom kaznom zbog provokacije, duševnog stanja majke ili zahtjeva žrtve.", explanation: "Privilegirane okolnosti smanjuju krivnju." }
    ],
    quiz: [
      { id: "w11q01", question: "Osnovni oblik ubojstva (čl. 110.) kažnjava se zatvorom:", options: ["najmanje pet godina","od jedne do deset godina","najmanje deset godina","od šest mjeseci do pet godina"], correct: 0 },
      { id: "w11q02", question: "Teško ubojstvo (čl. 111.) kažnjava se:", options: ["zatvorom od tri do petnaest godina","zatvorom najmanje pet godina ili novčanom kaznom","zatvorom od pet do petnaest godina","najmanje deset godina ili dugotrajnim zatvorom"], correct: 3 },
      { id: "w11q03", question: "Koja od navedenih okolnosti NIJE oblik teškog ubojstva iz čl. 111.?", options: ["ubojstvo drugoga iz koristoljublja ili osvete","ubojstvo drugoga na okrutan ili podmukao način","ubojstvo osobe koju je počinitelj ranije zlostavljao","usmrćenje u razdraženosti izazvanoj napadom"], correct: 3 },
      { id: "w11q04", question: "Majka koja usmrti svoje dijete pod utjecajem jakog duševnog opterećenja zbog trudnoće ili poroda kaznit će se zatvorom:", options: ["najmanje pet godina zatvora","do tri godine zatvora","od jedne do deset godina zatvora","od šest mjeseci do pet godina"], correct: 3 },
      { id: "w11q05", question: "Usmrćenje na izričit i ozbiljan zahtjev iz suosjećanja zbog teškog zdravstvenog stanja kažnjava se zatvorom:", options: ["do tri godine","od šest mjeseci do pet godina","od jedne do osam godina","najmanje pet godina"], correct: 0 },
      { id: "w11q06", question: "Prouzročenje smrti iz nehaja (čl. 113.) kažnjava se zatvorom:", options: ["do tri godine zatvora","od jedne do deset godina zatvora","do jedne godine zatvora","od šest mjeseci do pet godina"], correct: 3 },
      { id: "w11q07", question: "Tjelesna ozljeda iz čl. 117. st. 1. progoni se:", options: ["po službenoj dužnosti","po prijedlogu oštećenika","po privatnoj tužbi","samo uz odobrenje ministra pravosuđa"], correct: 2 },
      { id: "w11q08", question: "Teška tjelesna ozljeda (čl. 118. st. 1.) kažnjava se zatvorom:", options: ["do jedne godine zatvora","od šest mjeseci do pet godina","od jedne do osam godina zatvora","od tri do osam godina zatvora"], correct: 1 },
      { id: "w11q09", question: "Trajna iznakaženost žrtve kao posljedica ozljede obilježje je:", options: ["obične tjelesne ozljede (čl. 117.)","teške tjelesne ozljede u osnovnom obliku (čl. 118.)","osobito teške tjelesne ozljede (čl. 119.)","sudjelovanja u tučnjavi (čl. 122.)"], correct: 2 },
      { id: "w11q10", question: "Ako je osobito teškom tjelesnom ozljedom (čl. 119. st. 1.) prouzročena smrt, kazna je:", options: ["od tri do petnaest godina","od jedne do deset godina","najmanje deset godina","od tri do dvanaest godina"], correct: 0 },
      { id: "w11q11", question: "Teška tjelesna ozljeda iz čl. 118. počinjena iz nehaja (čl. 121. st. 1.) kažnjava se zatvorom:", options: ["do tri godine","do jedne godine","od šest mjeseci do pet godina","od jedne do tri godine"], correct: 1 },
      { id: "w11q12", question: "Nema kaznenog djela sudjelovanja u tučnjavi (čl. 122. st. 5.) ako je osoba:", options: ["sudjelovala u tučnjavi samo kratko","bila pod utjecajem alkohola ili droga","u tučnjavu uvučena bez svoje krivnje","prva udarila drugog sudionika"], correct: 2 },
      { id: "w11q13", question: "Nepružanje pomoći osobi u opasnosti koju je počinitelj sam prouzročio (čl. 123. st. 2.) kažnjava se zatvorom:", options: ["do jedne godine","do tri godine","od šest mjeseci do pet godina","od jedne do tri godine"], correct: 1 },
      { id: "w11q14", question: "Pomoć iz čl. 123. mora se pružiti ako je to moguće:", options: ["bez veće opasnosti za sebe ili drugoga","uz naknadu troškova od oštećene osobe","samo uz odobrenje hitne službe i policije","bez ikakvog rizika za pomagača"], correct: 0 }
    ],
    fillBlanks: [
      { id: "w11f01", sentence: "Osnovni oblik ubojstva (čl. 110.) kažnjava se zatvorom od najmanje _______ godina.", answer: "pet", hint: "Donja granica raspona." },
      { id: "w11f02", sentence: "Teško ubojstvo kažnjava se zatvorom najmanje deset godina ili kaznom _______ zatvora.", answer: "dugotrajnog", hint: "Traje od 21 do 40 godina." },
      { id: "w11f03", sentence: "Tjelesna ozljeda iz čl. 117. st. 1. progoni se po privatnoj _______.", answer: "tužbi", hint: "Postupak pokreće oštećenik, ne državni odvjetnik." },
      { id: "w11f04", sentence: "Usmrćenje drugoga u stanju jake razdraženosti u koje je počinitelj doveden bez svoje krivnje privilegirani je oblik _______.", answer: "ubojstva", hint: "Najteže djelo protiv života." },
      { id: "w11f05", sentence: "Osobito teška tjelesna ozljeda: ako je neku od posljedica iz st. 1. počinitelj prouzročio _______, kazna je od tri do dvanaest godina.", answer: "namjerno", hint: "Oblik krivnje." },
      { id: "w11f06", sentence: "Tko ne pruži pomoć osobi u životnoj opasnosti, iako je to mogao učiniti bez veće opasnosti za sebe ili drugoga, kaznit će se zatvorom do _______ godine.", answer: "jedne", hint: "Granica iz čl. 123. st. 1." },
      { id: "w11f07", sentence: "Sudjelovanje u tučnjavi kažnjava se samo ako su tučnjava ili napad imali za posljedicu smrt ili tešku tjelesnu _______.", answer: "ozljedu", hint: "Teža posljedica kod čl. 122." },
      { id: "w11f08", sentence: "Teška tjelesna ozljeda s posljedicom smrti (čl. 120. st. 1.) kažnjava se zatvorom od tri do _______ godina.", answer: "petnaest", hint: "Gornja granica raspona." }
    ],
    learn: {
      id: "w11l01",
      title: "Posebni dio: život i tijelo",
      content: `<h3>Pregled djela</h3>
<p>Kaznena djela protiv života i tijela (<em>čl. 110.–123.</em>) štite dva temeljna dobra: <strong>život</strong> (ubojstva i usmrćenja) i <strong>tjelesni integritet</strong> (tjelesne ozljede). Uz njih tu su <strong>tučnjava</strong> i <strong>nepružanje pomoći</strong>. Za sva ubojstva i ozljede obilježje je <em>posljedica</em> (smrt, ozljeda) pa uzročnost i krivnja prema posljedici imaju presudnu ulogu. Zatvor traje od tri mjeseca do dvadeset godina (<em>čl. 44.</em>), dugotrajni od 21 do 40 godina (<em>čl. 46.</em>).</p>

<h3>Ubojstvo (čl. 110.) i teško ubojstvo (čl. 111.)</h3>
<p><strong>Osnovni oblik:</strong> tko ubije drugoga — zatvor <strong>najmanje pet godina</strong>. Radi se o namjernom oduzimanju života drugoj osobi.</p>
<p><strong>Teško ubojstvo</strong> (čl. 111.) je <strong>kvalificirani oblik</strong>; kazna je <strong>najmanje deset godina ili dugotrajni zatvor</strong>. Čine ga ubojstvo:</p>
<ol>
  <li>na <strong>okrutan ili podmukao</strong> način,</li>
  <li>osobe <strong>posebno ranjive</strong> zbog dobi, teže tjelesne ili duševne smetnje ili trudnoće,</li>
  <li><strong>bliske osobe</strong> ili osobe koju je počinitelj već ranije <strong>zlostavljao</strong>,</li>
  <li>iz <strong>koristoljublja, bezobzirne osvete, mržnje</strong> ili drugih niskih pobuda,</li>
  <li>radi <strong>počinjenja ili prikrivanja drugog kaznenog djela</strong>,</li>
  <li><strong>službene osobe</strong> u vezi s obavljanjem službene dužnosti.</li>
</ol>
<p>Pojam bliskih osoba određuje <em>čl. 87. st. 9.</em> (članovi obitelji, bivši bračni drugovi i partneri, osobe koje žive u zajedničkom kućanstvu), a službene osobe <em>čl. 87. st. 3.</em></p>

<h3>Teško ubojstvo ženske osobe (čl. 111.a)</h3>
<p>Tko počini <strong>rodno utemeljeno ubojstvo ženske osobe</strong>, kaznit će se zatvorom <strong>najmanje deset godina ili dugotrajnim zatvorom</strong>. Prema st. 2. pri utvrđivanju djela uzet će se u obzir da je počinjeno prema bliskoj osobi, osobi koju je počinitelj već ranije zlostavljao, ranjivoj osobi, osobi u odnosu podređenosti ili zavisnosti, u okolnostima spolnog nasilja ili zbog odnosa koji žene stavlja u neravnopravan položaj. Rodno utemeljeno nasilje nad ženama definira <em>čl. 87. st. 32.</em></p>

<h3>Usmrćenje (čl. 112.) — privilegirani oblici</h3>
<table>
  <tr><th>Stavak</th><th>Oblik</th><th>Kazna</th></tr>
  <tr><td>1.</td><td>usmrćenje drugoga doveden <em>bez svoje krivnje</em> njegovim napadom, teškim vrijeđanjem ili zlostavljanjem u stanje dugotrajne patnje, jake razdraženosti ili prepasti</td><td>zatvor 1–10 god.</td></tr>
  <tr><td>2.</td><td>majka koja usmrti svoje dijete pod utjecajem jakog duševnog opterećenja zbog trudnoće ili poroda</td><td>zatvor 6 mj.–5 god.</td></tr>
  <tr><td>3.</td><td>usmrćenje na izričit i ozbiljan zahtjev iz suosjećanja zbog teškog zdravstvenog stanja žrtve</td><td>zatvor do 3 god.</td></tr>
</table>
<p>Kazna je blaža jer je <strong>krivnja smanjena</strong> (provokacija, posebno psihičko stanje) ili je motiv suosjećanje. Svi su oblici namjerni.</p>

<h3>Prouzročenje smrti iz nehaja (čl. 113.)</h3>
<p>Tko prouzroči smrt drugoga <strong>iz nehaja</strong>, kaznit će se zatvorom <strong>od šest mjeseci do pet godina</strong>. Nehaj (svjesni ili nesvjesni) razlikuje ovo djelo od ubojstva; uzročnost i predvidljivost posljedice ocjenjuju se prema pravilima općeg dijela.</p>

<h3>Tjelesne ozljede (čl. 117.–121.)</h3>
<p>KZ razlikuje <strong>tri stupnja</strong> tjelesnih ozljeda prema težini posljedice. KZ ne daje definiciju „teške” ozljede; razgraničenje se oslanja na težinu posljedice koju zakon nabraja kod osobito teške ozljede.</p>
<table>
  <tr><th>Čl.</th><th>Djelo</th><th>Osnovni oblik</th><th>Kvalificirano (st. 2.)</th></tr>
  <tr><td>117.</td><td>tjelesna ozljeda</td><td>zatvor do 1 god. (privatna tužba)</td><td>1–3 god.</td></tr>
  <tr><td>118.</td><td>teška tjelesna ozljeda</td><td>6 mj.–5 god.</td><td>3–8 god.</td></tr>
  <tr><td>119.</td><td>osobito teška tjelesna ozljeda</td><td>1–8 god.</td><td>3–10 god.; namjerna posljedica (st. 3.) 3–12 god.</td></tr>
</table>
<p><strong>Kvalifikatorne okolnosti</strong> iste su kod sva tri članka: djelo je počinjeno <em>iz mržnje</em>, <em>prema bliskoj osobi</em>, <em>prema osobi posebno ranjivoj</em> zbog dobi, teže tjelesne ili duševne smetnje ili trudnoće, ili ga je počinila <em>službena osoba u obavljanju službe</em> odnosno <em>odgovorna osoba u obavljanju javne ovlasti</em>.</p>
<p><strong>Osobito teška ozljeda</strong> (čl. 119. st. 1.) postoji ako je djelom iz čl. 116. st. 1. i 2. ili čl. 118. st. 1. doveden u opasnost život ozlijeđenog, uništen ili trajno i u znatnoj mjeri oslabljen važan dio tijela ili organ, prouzročena trajna nesposobnost za rad, trajno i teško narušenje zdravlja, trajna iznakaženost ili trajna nesposobnost za reprodukciju.</p>
<p><strong>Teška ozljeda s posljedicom smrti</strong> (čl. 120.) je djelo s <em>težom posljedicom</em>: ako je djelima iz čl. 116. st. 1. i 2., čl. 118. st. 1. ili čl. 119. st. 1. prouzročena smrt — zatvor <strong>od tri do petnaest godina</strong>; ako je smrt prouzročena kvalificiranim oblicima (čl. 116. st. 3., čl. 118. st. 2., čl. 119. st. 2. i 3.) — <strong>od pet do petnaest godina</strong>.</p>
<p><strong>Nehajne ozljede</strong> (čl. 121.): teška ozljeda iz čl. 118. iz nehaja — zatvor <strong>do jedne godine</strong>; osobito teška iz čl. 119. iz nehaja — <strong>do tri godine</strong>.</p>

<h3>Sudjelovanje u tučnjavi (čl. 122.)</h3>
<ul>
  <li><strong>st. 1.:</strong> tko sudjeluje u tučnjavi ili napadu više osoba, ako su imali za posljedicu smrt ili tešku tjelesnu ozljedu jedne ili više osoba, <em>za samo takvo sudjelovanje</em> — zatvor <strong>do tri godine</strong>;</li>
  <li><strong>st. 2.:</strong> iz mržnje, prema bliskoj osobi ili osobi posebno ranjivoj — <strong>6 mjeseci do 5 godina</strong>;</li>
  <li><strong>st. 3.:</strong> organiziranje ili vođenje grupe od tri ili više osoba (ili organiziranje tučnjave) — <strong>1 do 8 godina</strong>;</li>
  <li><strong>st. 4.:</strong> isto za oblik iz st. 2. — <strong>1 do 10 godina</strong>;</li>
  <li><strong>st. 5.:</strong> <strong>nema djela</strong> ako je osoba u tučnjavu uvučena bez svoje krivnje, ako se samo branila ili ako je razdvajala druge sudionike.</li>
</ul>
<p>Kažnjava se samo sudjelovanje; nastup smrti ili teške ozljede je uvjet kažnjivosti, a počinitelj odgovara samo za sudjelovanje, ne za ozljedu koju je nanio netko drugi.</p>

<h3>Nepružanje pomoći (čl. 123.)</h3>
<p>Tko ne pruži pomoć osobi u <strong>životnoj opasnosti</strong>, iako je to mogao učiniti <strong>bez veće opasnosti za sebe ili drugoga</strong>, kaznit će se zatvorom <strong>do jedne godine</strong>. Ako je tu opasnost <strong>sam prouzročio</strong> (st. 2.), kazna je <strong>do tri godine</strong>. Djelo je <em>pravo nečinjenje</em>: kažnjava se sam propust pomoći.</p>

<h3>Sažetak za ispit</h3>
<ul>
  <li>Ubojstvo: najmanje 5 god.; teško ubojstvo: najmanje 10 god. ili dugotrajni zatvor (6 oblika); ubojstvo ženske osobe (rodno utemeljeno): isto.</li>
  <li>Usmrćenje: 3 privilegirana oblika (1–10 god., 6 mj.–5 god., do 3 god.); nehaj: 6 mj.–5 god.</li>
  <li>Ozljede po težini: 117 (do 1 god.), 118 (6 mj.–5 god.), 119 (1–8 god.); kvalificirani oblici ujednačeni.</li>
  <li>Smrt kao teža posljedica ozljede: 3–15 god. (čl. 120.).</li>
  <li>Tučnjava: kažnjivo samo sudjelovanje; st. 5. isključuje djelo.</li>
  <li>Nepružanje pomoći: do 1 god., a do 3 god. ako je opasnost sam prouzročio.</li>
</ul>`
    }
  },

  posebniSlobodaCast: {
    id: "w12zzz",
    name: "Posebni dio: osobna sloboda, privatnost, čast i ugled",
    icon: "fa-lock-open",
    color: "#9f1239",
    flashcards: [
      { id: "w12c01", question: "Što je biće protupravnog oduzimanja slobode (čl. 136. st. 1.) i kolika je kazna?", answer: "Protupravno zatvoriti, držati zatvorenom ili na drugi način oduzeti ili ograničiti slobodu kretanja drugoga; zatvor do tri godine.", explanation: "Zaštićeno dobro je sloboda kretanja." },
      { id: "w12c02", question: "Što je protupravno oduzimanje slobode s ciljem prisile (čl. 136. st. 2.)?", answer: "Oduzimanje slobode radi toga da se ta ista osoba prisili da što učini, ne učini ili trpi; zatvor od šest mjeseci do pet godina.", explanation: "Prisila se usmjerava na osobu kojoj je oduzeta sloboda." },
      { id: "w12c03", question: "Koje okolnosti kvalificiraju oduzimanje slobode (čl. 136. st. 3.)?", answer: "Dijete, osoba s težim invaliditetom, bliska osoba; trajanje dulje od 15 dana; okrutan način; teška ozljeda; službena osoba u službi. Kazna: jedna do deset godina.", explanation: "Pojam djeteta i bliskih osoba određuje čl. 87." },
      { id: "w12c04", question: "Koje su ostale odredbe čl. 136. (st. 4.–6.)?", answer: "Smrt osobe kojoj je oduzeta sloboda: zatvor 3–15 godina. Dobrovoljno puštanje na slobodu prije ostvarenja cilja može osloboditi kazne. Pokušaj st. 1. je kažnjiv.", explanation: "Puštanje je fakultativni razlog oslobođenja od kazne." },
      { id: "w12c05", question: "Što je otmica (čl. 137.) i kolika je osnovna kazna?", answer: "Protupravno oduzimanje slobode drugome s ciljem da se TREĆI prisili da što učini, ne učini ili trpi; zatvor od šest mjeseci do pet godina.", explanation: "Primjer: oduzimanje slobode radi iznude otkupnine od obitelji." },
      { id: "w12c06", question: "Po čemu se otmica razlikuje od oduzimanja slobode iz čl. 136. st. 2.?", answer: "Kod otmice se prisiljava treća osoba (ne ona kojoj je oduzeta sloboda); kod čl. 136. st. 2. prisiljava se sama osoba kojoj je sloboda oduzeta.", explanation: "Razlika je u adresatu prisile." },
      { id: "w12c07", question: "Koje su kvalifikacije otmice (čl. 137. st. 2. i 3.)?", answer: "Prijetnja ubojstvom, okrutan način, teška ozljeda, dijete, osoba s težim invaliditetom ili bliska osoba: 1–10 god. Smrt otete osobe: 3–15 god.", explanation: "Dobrovoljno puštanje otete osobe može osloboditi kazne (st. 4.)." },
      { id: "w12c08", question: "Što je prisila (čl. 138. st. 1.) i kolika je kazna?", answer: "Silom ili ozbiljnom prijetnjom prisiliti drugoga da što učini, ne učini ili trpi; zatvor do tri godine.", explanation: "Opći oblik prisile." },
      { id: "w12c09", question: "Kako se progoni prisila (čl. 138. st. 2.)?", answer: "Po privatnoj tužbi, osim ako je počinjena iz mržnje, prema djetetu, osobi s težim invaliditetom, bliskoj osobi, odvjetniku ili odgovornoj osobi u javnoj ovlasti.", explanation: "U tim je slučajevima progon po službenoj dužnosti." },
      { id: "w12c10", question: "Što je prijetnja (čl. 139. st. 1.)?", answer: "Ozbiljno prijetiti drugome kakvim zlom da bi se ustrašio ili uznemirio; zatvor do jedne godine.", explanation: "Prijetnja mora biti ozbiljna, a cilj je strah ili uznemirenost." },
      { id: "w12c11", question: "Koji je kvalificirani oblik prijetnje (čl. 139. st. 2.)?", answer: "Ozbiljna prijetnja da će se drugoga ili njemu blisku osobu usmrtiti, teško ozlijediti, oteti, ili uništiti društveni položaj ili materijalni opstanak; zatvor do tri godine.", explanation: "Uključuje prijetnju požarom, eksplozijom, oružjem i sl." },
      { id: "w12c12", question: "Kada je prijetnja teže kažnjiva (čl. 139. st. 3.)?", answer: "Prema službenoj ili odgovornoj osobi, novinaru ili odvjetniku, iz mržnje, prema ranjivoj osobi, većem broju ljudi i sl.: zatvor od šest mjeseci do pet godina.", explanation: "Okolnosti vezane uz žrtvu ili posljedicu." },
      { id: "w12c13", question: "Kako se progoni prijetnja (čl. 139. st. 4.)?", answer: "Prijetnja iz st. 1. progoni se po privatnoj tužbi, a prijetnja iz st. 2. po prijedlogu.", explanation: "Kvalificirani oblik iz st. 3. progoni se po službenoj dužnosti." },
      { id: "w12c14", question: "Što je nametljivo ponašanje (čl. 140.) i kako se kažnjava?", answer: "Praćenje, uhođenje, neželjeni kontakt ili drugo zastrašivanje uz izazivanje tjeskobe ili straha; zatvor do jedne godine, do tri prema bliskoj osobi ili djetetu.", explanation: "Progoni se po prijedlogu (st. 3.). Posljedica: tjeskoba ili strah za sigurnost." },
      { id: "w12c15", question: "Što je zlouporaba snimke spolno eksplicitnog sadržaja (čl. 144.a st. 1.)?", answer: "Zlouporabom povjerenja i bez pristanka učiniti dostupnom trećoj osobi snimku nastalu uz pristanak za osobnu uporabu; povreda privatnosti; zatvor do jedne godine.", explanation: "Snimka je nastala dopušteno, a kažnjava se njezino širenje." },
      { id: "w12c16", question: "Što obuhvaća čl. 144.a st. 2. i 3.?", answer: "Izrada ili preinaka snimke spolno eksplicitnog sadržaja i njezina uporaba kao prave (kazna do 1 god.); dostupnost većem broju osoba putem mreže: do tri godine.", explanation: "Obuhvaća i lažne snimke izrađene računalnim sustavom. Progon po prijedlogu; snimke i naprave se oduzimaju." },
      { id: "w12c17", question: "Što je uvreda (čl. 147.) i kolika je kazna?", answer: "Tko uvrijedi drugoga: novčana kazna do devedeset dnevnih iznosa; javno (tisak, mreža, skup): do sto osamdeset dnevnih iznosa.", explanation: "Jedina kazna je novčana, nema zatvora." },
      { id: "w12c18", question: "Kada sud može osloboditi kazne za uvredu (čl. 147. st. 3. i 4.)?", answer: "Ako uvrijeđeni uzvrati uvredu (oba počinitelja) ili ako je počinitelj bio izazvan nedoličnim ponašanjem oštećenika ili je oštećenik prihvatio ispriku.", explanation: "Fakultativni razlozi oslobođenja od kazne." },
      { id: "w12c19", question: "Što isključuje protupravnost uvrede (čl. 148.a)?", answer: "Obilježja uvrede ostvarena u znanstvenom, stručnom, književnom ili umjetničkom djelu, javnoj informaciji, novinarskom poslu ili obrani prava, u javnom interesu ili iz opravdanih razloga.", explanation: "Primjer razloga isključenja protupravnosti u posebnom dijelu." },
      { id: "w12c20", question: "Što je kleveta (čl. 149.) i kolika je kazna?", answer: "Pred drugim iznijeti ili pronijeti neistinitu činjeničnu tvrdnju koja može škoditi časti ili ugledu, znajući da je neistinita; novčana kazna do 360 dnevnih iznosa.", explanation: "Javna kleveta (tisak, mreža): do 500 dnevnih iznosa (st. 2.)." }
    ],
    quiz: [
      { id: "w12q01", question: "Protupravno oduzimanje slobode (čl. 136. st. 1.) kažnjava se zatvorom:", options: ["do jedne godine","od šest mjeseci do pet godina","do tri godine","od jedne do deset godina"], correct: 2 },
      { id: "w12q02", question: "Oduzimanje slobode radi prisile same oduzete osobe da što učini (čl. 136. st. 2.) kažnjava se zatvorom:", options: ["od šest mjeseci do pet godina","do tri godine zatvora","od jedne do deset godina zatvora","od tri do petnaest godina zatvora"], correct: 0 },
      { id: "w12q03", question: "Protupravno oduzimanje slobode kvalificirano je ako je trajalo dulje od:", options: ["osam dana","trideset dana","tri mjeseca","petnaest dana"], correct: 3 },
      { id: "w12q04", question: "Otmica (čl. 137.) se od protupravnog oduzimanja slobode razlikuje po tome što se prisiljava:", options: ["sama oteta osoba","treća osoba","državno tijelo isključivo","bliska osoba počinitelja"], correct: 1 },
      { id: "w12q05", question: "Ako je otmicom prouzročena smrt otete osobe (čl. 137. st. 3.), kazna je:", options: ["od jedne do deset godina","najmanje deset godina","od tri do petnaest godina","od pet do petnaest godina"], correct: 2 },
      { id: "w12q06", question: "Prisila iz čl. 138. st. 1. u pravilu se progoni:", options: ["po privatnoj tužbi","po službenoj dužnosti","po prijedlogu oštećenika","samo na zahtjev ministra"], correct: 0 },
      { id: "w12q07", question: "Prijetnja iz čl. 139. st. 1. progoni se po privatnoj tužbi, a ona iz st. 2. po:", options: ["službenoj dužnosti","privatnoj tužbi","odluci suda","prijedlogu"], correct: 3 },
      { id: "w12q08", question: "Ozbiljna prijetnja da će se drugoga usmrtiti ili teško ozlijediti (čl. 139. st. 2.) kažnjava se zatvorom:", options: ["do tri godine","do jedne godine","od šest mjeseci do pet godina","od jedne do tri godine"], correct: 0 },
      { id: "w12q09", question: "Nametljivo ponašanje počinjeno prema djetetu (čl. 140. st. 2.) kažnjava se zatvorom:", options: ["do jedne godine","od šest mjeseci do pet godina","do tri godine","od jedne do tri godine"], correct: 2 },
      { id: "w12q11", question: "Čl. 144.a kažnjava širenje spolno eksplicitne snimke koja je izvorno snimljena:", options: ["bez znanja i pristanka snimane osobe","uz pristanak osobe za osobnu uporabu","u službene svrhe nadležnog državnog tijela","u javnom prostoru bez ikakve ograde ili zaštite"], correct: 1 },
      { id: "w12q12", question: "Osnovni oblik uvrede (čl. 147. st. 1.) kažnjava se:", options: ["zatvorom do jedne godine","novčanom kaznom do tristo šezdeset dnevnih iznosa","radom za opće dobro","novčanom kaznom do devedeset dnevnih iznosa"], correct: 3 },
      { id: "w12q13", question: "Za klevetu iz čl. 149. st. 1. propisana je:", options: ["novčana kazna do tristo šezdeset dnevnih iznosa","zatvor do jedne godine ili novčana kazna","novčana kazna do devedeset dnevnih iznosa uvijek","zatvor do šest mjeseci ili rad za opće dobro"], correct: 0 },
      { id: "w12q14", question: "Kleveta zahtijeva da počinitelj o neistinitoj činjeničnoj tvrdnji:", options: ["nije bio dužan provjeriti istinitost","zna da je neistinita","pretpostavlja da bi mogla biti neistinita","ne zna je li istinita ili ne"], correct: 1 },
      { id: "w12q15", question: "Nema kaznenog djela uvrede ako je obilježje ostvareno npr. u novinarskom poslu, i to:", options: ["u javnom interesu ili iz opravdanih razloga","uz pristanak oštećenika dan u pisanom obliku","samo uz naknadnu javnu ispriku oštećeniku djela","isključivo pod pseudonimom u tiskanom mediju"], correct: 0 }
    ],
    fillBlanks: [
      { id: "w12f01", sentence: "Protupravno oduzimanje slobode (čl. 136. st. 1.) kažnjava se zatvorom do _______ godine.", answer: "tri", hint: "Gornja granica osnovnog oblika." },
      { id: "w12f02", sentence: "Otmica (čl. 137.) postoji kad se oduzme sloboda radi prisiljavanja _______ osobe da što učini, ne učini ili trpi.", answer: "treće", hint: "Razlika prema čl. 136. st. 2." },
      { id: "w12f04", sentence: "Prisila (čl. 138.) čini se silom ili ozbiljnom _______.", answer: "prijetnjom", hint: "Dva sredstva prisile." },
      { id: "w12f05", sentence: "Prijetnja iz čl. 139. st. 2. progoni se po _______.", answer: "prijedlogu", hint: "Nije ni službena dužnost ni privatna tužba." },
      { id: "w12f06", sentence: "Nametljivo ponašanje (čl. 140.) uključuje praćenje ili _______ druge osobe.", answer: "uhođenje", hint: "Radnja uz praćenje; izaziva tjeskobu." },
      { id: "w12f07", sentence: "Osnovni oblik uvrede kažnjava se novčanom kaznom do devedeset _______ iznosa.", answer: "dnevnih", hint: "Jedinica novčane kazne." },
      { id: "w12f08", sentence: "Klevetu čini tko iznese neistinitu činjeničnu tvrdnju koja može škoditi časti ili ugledu, pri čemu _______ da je neistinita.", answer: "zna", hint: "Subjektivno obilježje djela." },
      { id: "w12f09", sentence: "Zlouporaba snimke spolno eksplicitnog sadržaja (čl. 144.a) odnosi se na snimku nastalu uz pristanak za osobnu _______.", answer: "uporabu", hint: "Svrha snimanja koja je bila dopuštena." }
    ],
    learn: {
      id: "w12l01",
      title: "Posebni dio: osobna sloboda, privatnost, čast i ugled",
      content: `<h3>Pregled</h3>
<p>Ova skupina štiti <strong>slobodu pojedinca</strong> (kretanja i odlučivanja), <strong>privatnost</strong> te <strong>čast i ugled</strong>. Mnoga djela ovdje progone se <strong>po prijedlogu</strong> ili <strong>po privatnoj tužbi</strong>, dakle ne po službenoj dužnosti — to je važno za svako pitanje o postupku. Pojmove <em>dijete</em>, <em>bliska osoba</em> i <em>službena osoba</em> određuje <em>čl. 87.</em></p>

<h3>Protupravno oduzimanje slobode (čl. 136.)</h3>
<table>
  <tr><th>Stavak</th><th>Oblik</th><th>Kazna</th></tr>
  <tr><td>1.</td><td>protupravno zatvoriti, držati zatvorenom ili na drugi način oduzeti ili ograničiti slobodu kretanja</td><td>zatvor do 3 god.</td></tr>
  <tr><td>2.</td><td>oduzimanje slobode s ciljem da se ta osoba prisili da što učini, ne učini ili trpi</td><td>6 mj.–5 god.</td></tr>
  <tr><td>3.</td><td>dijete, osoba s težim invaliditetom, bliska osoba; trajanje dulje od 15 dana; okrutan način; teška ozljeda; počinitelj službena osoba u službi ili odgovorna osoba u javnoj ovlasti</td><td>1–10 god.</td></tr>
  <tr><td>4.</td><td>prouzročena smrt osobe kojoj je oduzeta sloboda</td><td>3–15 god.</td></tr>
</table>
<p>Počinitelj koji <strong>dobrovoljno pusti</strong> osobu na slobodu prije nego što je ostvario cilj iz st. 2. <strong>može se osloboditi kazne</strong> (st. 5.). <strong>Pokušaj</strong> osnovnog oblika (st. 1.) je kažnjiv (st. 6.). Djelo se može počiniti i činjenjem i nečinjenjem (držanje zatvorenom).</p>

<h3>Otmica (čl. 137.)</h3>
<p><strong>Biće:</strong> protupravno oduzeti slobodu drugome <strong>s ciljem da nekog trećeg prisili</strong> da što učini, ne učini ili trpi — zatvor od <strong>šest mjeseci do pet godina</strong>. Za razliku od čl. 136. st. 2., prisila je usmjerena na <strong>treću osobu</strong> (taoca se koristi kao sredstvo).</p>
<ul>
  <li><strong>st. 2.</strong> (1–10 god.): prijetnja da će se oteta osoba usmrtiti, okrutan način, teška tjelesna ozljeda otete osobe, otmica djeteta, osobe s težim invaliditetom ili bliske osobe;</li>
  <li><strong>st. 3.</strong> (3–15 god.): prouzročena smrt otete osobe;</li>
  <li><strong>st. 4.:</strong> dobrovoljno puštanje otete osobe prije ostvarenja cilja — moguće oslobođenje od kazne.</li>
</ul>

<h3>Prisila (čl. 138.)</h3>
<p><strong>Radnja:</strong> <strong>silom ili ozbiljnom prijetnjom</strong> prisiliti drugoga da što učini, ne učini ili trpi — zatvor <strong>do tri godine</strong>. Djelo se <strong>progoni po privatnoj tužbi</strong>, osim ako je počinjeno <em>iz mržnje, prema djetetu, osobi s težim invaliditetom, bliskoj osobi, odvjetniku u obavljanju djelatnosti ili odgovornoj osobi u obavljanju javne ovlasti</em> — tada se progoni po službenoj dužnosti.</p>

<h3>Prijetnja (čl. 139.)</h3>
<table>
  <tr><th>Stavak</th><th>Oblik</th><th>Kazna</th><th>Progon</th></tr>
  <tr><td>1.</td><td>ozbiljno prijetiti kakvim zlom da bi se drugi ustrašio ili uznemirio</td><td>do 1 god.</td><td>privatna tužba</td></tr>
  <tr><td>2.</td><td>ozbiljna prijetnja usmrćenjem, teškom ozljedom, otmicom, oduzimanjem slobode, podmetanjem požara, eksplozijom, oružjem; uništenjem društvenog položaja ili materijalnog opstanka</td><td>do 3 god.</td><td>prijedlog</td></tr>
  <tr><td>3.</td><td>prema službenoj ili odgovornoj osobi, novinaru, odvjetniku; iz mržnje, prema bliskoj ili ranjivoj osobi, većem broju ljudi; veća uznemirenost stanovništva; dulje stavljanje u težak položaj</td><td>6 mj.–5 god.</td><td>službena dužnost</td></tr>
</table>
<p>Prijetnja mora biti <strong>ozbiljna</strong> i usmjerena na izazivanje straha ili uznemirenosti; zlo se prijeti drugome ili njemu bliskoj osobi.</p>

<h3>Nametljivo ponašanje (čl. 140.)</h3>
<p>Tko <strong>prati ili uhodi</strong> drugu osobu, nastoji uspostaviti ili uspostavlja <strong>neželjeni kontakt</strong> ili je na drugi način zastrašuje i time kod nje izazove <strong>tjeskobu ili strah</strong> za njezinu sigurnost ili sigurnost njoj bliskih osoba — zatvor <strong>do jedne godine</strong>. Prema <strong>bliskoj osobi ili djetetu</strong> kazna je <strong>do tri godine</strong>. Djelo se progoni <strong>po prijedlogu</strong>. Posljedica (tjeskoba ili strah) je obilježje djela; ponašanje se obično ponavlja kroz neko vrijeme.</p>

<h3>Zlouporaba snimke spolno eksplicitnog sadržaja (čl. 144.a)</h3>
<ul>
  <li><strong>st. 1.:</strong> tko <strong>zlouporabi odnos povjerenja</strong> i bez pristanka snimane osobe učini dostupnom trećoj osobi snimku spolno eksplicitnog sadržaja koja je <strong>snimljena uz pristanak</strong> te osobe <strong>za osobnu uporabu</strong>, i time povrijedi njezinu privatnost — zatvor do jedne godine;</li>
  <li><strong>st. 2.:</strong> tko računalnim sustavom ili na drugi način <strong>izradi novu ili preinači postojeću</strong> snimku spolno eksplicitnog sadržaja i uporabi je kao pravu — kazna kao u st. 1.;</li>
  <li><strong>st. 3.:</strong> putem računalnog sustava ili mreže, pa je snimka postala dostupna <strong>većem broju osoba</strong> — zatvor do tri godine;</li>
  <li><strong>st. 4.</strong> progon po prijedlogu; <strong>st. 5.</strong> snimke i naprave se oduzimaju.</li>
</ul>

<h3>Uvreda (čl. 147.) i isključenje protupravnosti (čl. 148.a)</h3>
<p><strong>Uvreda:</strong> tko uvrijedi drugoga — <strong>novčana kazna do devedeset dnevnih iznosa</strong>; ako je djelo počinjeno putem tiska, radija, televizije, računalnog sustava ili mreže, na javnom skupu ili tako da je uvreda postala pristupačna većem broju osoba — <strong>do sto osamdeset dnevnih iznosa</strong> (st. 2.). Uvreda ne zahtijeva činjeničnu tvrdnju. Zakon ne predviđa zatvor.</p>
<p><strong>Oslobođenje od kazne</strong> (fakultativno): ako uvrijeđeni uzvrati uvredu, sud može oba počinitelja osloboditi kazne (st. 3.); sud može osloboditi kazne počinitelja koji je bio <em>izazvan nedoličnim ponašanjem</em> oštećenika ili kojemu je oštećenik prihvatio ispriku (st. 4.).</p>
<p><strong>Čl. 148.a</strong> je poseban <strong>razlog isključenja protupravnosti</strong>: nema djela iz čl. 147. ako su obilježja ostvarena u znanstvenom, stručnom, književnom ili umjetničkom djelu, javnoj informaciji, u obavljanju dužnosti propisane zakonom, političke ili druge javne djelatnosti, novinarskom poslu ili obrani nekog prava, a učinjeno je <strong>u javnom interesu ili zbog drugih opravdanih razloga</strong>.</p>

<h3>Kleveta (čl. 149.)</h3>
<p><strong>Radnja:</strong> pred drugim za nekoga iznijeti ili pronijeti <strong>neistinitu činjeničnu tvrdnju</strong> koja može škoditi njegovoj časti ili ugledu, <strong>znajući da je neistinita</strong>. Kazna: <strong>novčana kazna do tristo šezdeset dnevnih iznosa</strong>; ako je počinjena putem tiska, radija, televizije, računalnog sustava ili mreže ili na javnom skupu pa je postala pristupačna većem broju osoba — <strong>do petsto dnevnih iznosa</strong> (st. 2.). Subjektivno obilježje je <strong>izravna namjera</strong> u odnosu na neistinitost tvrdnje.</p>
<p>Kaznena djela protiv časti i ugleda <strong>progone se po privatnoj tužbi</strong> (čl. 150.).</p>

<h3>Usporedba uvrede i klevete</h3>
<table>
  <tr><th></th><th>Uvreda (čl. 147.)</th><th>Kleveta (čl. 149.)</th></tr>
  <tr><td>sadržaj</td><td>uvrijediti drugoga</td><td>neistinita činjenična tvrdnja</td></tr>
  <tr><td>krivnja</td><td>namjera</td><td>znanje da je tvrdnja neistinita</td></tr>
  <tr><td>osnovna kazna</td><td>novčana, do 90 dnevnih iznosa</td><td>novčana, do 360 dnevnih iznosa</td></tr>
  <tr><td>javno počinjeno</td><td>do 180 dnevnih iznosa</td><td>do 500 dnevnih iznosa</td></tr>
</table>

<h3>Sažetak za ispit</h3>
<ul>
  <li>Sloboda: 136 (do 3 god.), otmica 137 (prisila treće osobe), prisila 138, prijetnja 139, nametljivo ponašanje 140.</li>
  <li>Progon: prisila, prijetnja iz st. 1. i uvreda/kleveta — privatna tužba; prijetnja iz st. 2. i nametljivo ponašanje — prijedlog.</li>
  <li>Dobrovoljno puštanje na slobodu (136., 137.) — mogućnost oslobođenja od kazne.</li>
  <li>Čast i ugled: samo novčane kazne; čl. 148.a isključuje protupravnost uvrede.</li>
</ul>`
    }
  },

  spolnaSlobodaObitelj: {
    id: "x13kat",
    name: "Posebni dio: spolna sloboda, zlostavljanje djeteta, nasilje u obitelji",
    icon: "fa-shield-heart",
    color: "#1d4ed8",
    flashcards: [
      { id: "x13c01", question: "Što je osnovni oblik silovanja (čl. 153. st. 1.) i koja je kazna?", answer: "Spolni odnošaj ili s njim izjednačena spolna radnja s drugom osobom bez njezina pristanka (ili navođenje na takvu radnju). Kazna zatvora od tri do osam godina.", explanation: "Radnja je spolni odnošaj ili izjednačena spolna radnja; ključno obilježje je izostanak pristanka. Počinitelj može biti bilo tko, a djelo je moguće samo s namjerom." },
      { id: "x13c02", question: "Kada prema čl. 153. st. 5. pristanak postoji, a kada se smatra da ga nema?", answer: "Postoji ako je osoba svojom voljom odlučila i bila sposobna odluku donijeti i izraziti. Nema ga osobito uz prijetnju, prijevaru, zlouporabu zavisnosti, nesposobnost odbijanja ili oduzetu slobodu.", explanation: "Nabrajanje je primjerično („osobito“). Pristanak je zakonski definiran pojam i središte bića osnovnog oblika." },
      { id: "x13c03", question: "Koja je kazna za silovanje počinjeno silom ili prijetnjom (čl. 153. st. 2.)?", answer: "Uporaba sile ili prijetnje da će se izravno napasti na život ili tijelo silovane ili druge osobe: zatvor od pet do dvanaest godina.", explanation: "To je kvalificirani oblik u odnosu na st. 1. (tri do osam godina)." },
      { id: "x13c04", question: "Što propisuju čl. 153. st. 3. i 4. o zabludi glede pristanka?", answer: "Otklonjiva zabluda o postojanju pristanka: uz osnovni oblik zatvor do tri godine, uz kvalificirani (sila ili prijetnja) od jedne do pet godina.", explanation: "Privilegirani oblici: počinitelj je krivo držao da pristanak postoji, a zabludu je mogao izbjeći." },
      { id: "x13c05", question: "Koji su kvalifikatorni uvjeti teških kaznenih djela protiv spolne slobode (čl. 154. st. 1.)?", answer: "Počinjenje prema bliskoj osobi, posebno ranjivoj žrtvi, osobito okrutno ili ponižavajuće, iz mržnje, skupno uz više odnošaja, uz oružje ili opasno oruđe, uz tešku ozljedu ili trudnoću.", explanation: "Sedam alternativnih okolnosti; dovoljna je jedna. Odnosi se na djelo iz čl. 153. st. 1." },
      { id: "x13c06", question: "Koje su kazne za teška kaznena djela protiv spolne slobode (čl. 154.)?", answer: "Zatvor od pet do dvanaest godina (st. 1.); za djelo iz čl. 153. st. 2. pod tim okolnostima pet do petnaest godina (st. 2.); uz smrt žrtve najmanje pet godina (st. 3.).", explanation: "Kazna uz smrt silovane osobe ima samo donju granicu." },
      { id: "x13c07", question: "Tko su bliske osobe prema čl. 87. st. 9. KZ-a?", answer: "Članovi obitelji, bivši i sadašnji bračni ili izvanbračni drug, životni i neformalni životni partner, partner u intimnoj vezi, osobe sa zajedničkim djetetom i osobe u zajedničkom kućanstvu.", explanation: "Pojam se koristi, među ostalim, u čl. 154., 156., 166. i 179.a." },
      { id: "x13c08", question: "Što su bludne radnje (čl. 155.) i kada se kažnjavaju kao samostalno djelo?", answer: "Bludna radnja pod uvjetima iz čl. 153. i 154., kad nije počinjen ni pokušaj tih djela. Kazne: do dvije godine, do tri godine, odnosno šest mjeseci do pet godina.", explanation: "Supsidijarno djelo: ako je počinjen barem pokušaj silovanja, primjenjuje se čl. 153. odnosno 154." },
      { id: "x13c09", question: "Što je spolno uznemiravanje (čl. 156. st. 1.) i koja je kazna?", answer: "Spolno uznemiravanje ili grubo uznemiravanje osobe kojoj je počinitelj nadređen ili koja je prema njemu u odnosu zavisnosti. Zatvor do dvije godine.", explanation: "Subjekt-objekt odnos nadređenosti ili zavisnosti je obilježje bića." },
      { id: "x13c10", question: "Kako st. 2. i 3. čl. 156. dopunjuju spolno uznemiravanje?", answer: "St. 2.: do tri godine ako je žrtva bliska ili posebno ranjiva osoba. St. 3.: definicija — neželjeno ponašanje spolne naravi koje povređuje dostojanstvo i stvara strah ili ponižavajuće okruženje.", explanation: "Definicija obuhvaća verbalno, neverbalno i fizičko ponašanje." },
      { id: "x13c11", question: "Što kažnjava osnovni oblik prostitucije (čl. 157. st. 1.)?", answer: "Radi zarade: namamljivanje, vrbovanje ili poticanje druge osobe na pružanje spolnih usluga, odnosno organiziranje ili omogućavanje. Zatvor šest mjeseci do pet godina.", explanation: "Kažnjava se iskorištavanje tuđe prostitucije, ne osoba koja pruža usluge." },
      { id: "x13c12", question: "Koji su teži oblici prostitucije (čl. 157. st. 2.–4.)?", answer: "Prisila ili navođenje silom, obmanom ili zlouporabom odnosa zavisnosti (te korištenje takvih usluga uz naplatu) 1–10 god.; oglašavanje do tri godine. Pristanak žrtve nije bitan.", explanation: "Čl. 157. st. 4.: pristanak osobe i raniji bavljenje prostitucijom nemaju utjecaja na postojanje djela." },
      { id: "x13c13", question: "Koja je kazna za spolnu zlouporabu djeteta mlađeg od petnaest godina (čl. 158. st. 1. i 2.)?", answer: "Spolni odnošaj ili izjednačena radnja: zatvor od tri do dvanaest godina. Bludna radnja nad djetetom: od jedne do osam godina.", explanation: "Dijete je osoba mlađa od 18 godina (čl. 87. st. 7.), ali ovdje je granica 15 godina." },
      { id: "x13c14", question: "Što propisuju st. 3. i 4. čl. 158. (dobna razlika, zabluda)?", answer: "Nema djela ako razlika u dobi nije veća od tri godine. Otklonjiva zabluda o dobi (najmanje 15): 1–8 god. za odnošaj, 6 mj.–5 god. za bludnu radnju.", explanation: "Klauzula o dobnoj razlici isključuje kažnjivost vršnjačkih odnosa." },
      { id: "x13c15", question: "Koji su kvalificirani oblici spolne zlouporabe djeteta (čl. 158. st. 5. i 6.)?", answer: "Uz silu, prijetnju, obmanu, prijevaru, zlouporabu ovlasti ili odnosa zavisnosti: za odnošaj pet do petnaest godina, za bludnu radnju jedna do deset godina.", explanation: "Kvalifikacija se veže uz osnovne oblike iz st. 1. odnosno st. 2." },
      { id: "x13c16", question: "Što je spolna zlouporaba djeteta starijeg od petnaest godina (čl. 159.)?", answer: "Odnošaj s djetetom (15+) povjerenim radi odgoja, učenja, čuvanja, dušebrižništva ili njege, ili od strane srodnika u ravnoj lozi, očuha, maćehe i sl. Zatvor tri do osam godina.", explanation: "Obilježje je posebna zaštitna ili obiteljska veza s djetetom." },
      { id: "x13c17", question: "Što je mamljenje djece za zadovoljenje spolnih potreba (čl. 161.)?", answer: "Punoljetna osoba predloži osobi mlađoj od 15 godina susret u namjeri počinjenja djela iz čl. 158. i sl. te poduzme mjere za susret: 6 mj.–5 god. Prikupljanje podataka: do tri godine.", explanation: "Kažnjiva je pripremna radnja; djelo je gotovo bez spolnog čina." },
      { id: "x13c18", question: "Kako čl. 166. kvalificira spolno zlostavljanje i iskorištavanje djeteta?", answer: "Teška ozljeda, narušen razvoj, trudnoća, više počinitelja, ranjivo dijete, bliska osoba, okrutan način: 5–15 god. (st. 1.), najmanje 5 (st. 2.). Smrt djeteta: najmanje 10 god. ili dugotrajni zatvor.", explanation: "Odnosi se na čl. 158., 162., 163. i 164.; st. 2. na njihove kvalificirane oblike." },
      { id: "x13c19", question: "Što je biće nasilja u obitelji (čl. 179.a)?", answer: "Grubo, učestalo ili teško kršenje propisa o zaštiti od nasilja u obitelji čime se kod člana obitelji ili bliske osobe izaziva strah za sigurnost ili ponižavajući položaj. Zatvor jedna do tri godine.", explanation: "Opisano je kao kršenje propisa; posljedica je strah ili ponižavajući položaj." },
      { id: "x13c20", question: "Zašto je nasilje u obitelji supsidijarno djelo?", answer: "Postoji samo ako time nije počinjeno teže kazneno djelo (npr. tjelesna ozljeda, prijetnja, silovanje); tada se primjenjuje teže djelo.", explanation: "Zakonska klauzula „a time nije počinjeno teže kazneno djelo“; žrtva je član obitelji ili druga bliska osoba (čl. 87. st. 9.)." }
    ],
    quiz: [
      { id: "x13q01", question: "Kazna za osnovni oblik silovanja (čl. 153. st. 1.) je zatvor:", options: ["od tri do osam godina","od jedne do osam godina","od pet do dvanaest godina","od šest mjeseci do pet godina"], correct: 0 },
      { id: "x13q02", question: "Silovanje počinjeno uporabom sile ili prijetnje (čl. 153. st. 2.) kažnjava se:", options: ["od tri do deset godina","od pet do petnaest godina","od pet do dvanaest godina","od dvije do osam godina"], correct: 2 },
      { id: "x13q03", question: "Prema čl. 153. st. 5. pristanak postoji ako je osoba:", options: ["nije izrazila protivljenje ni riječju ni pokretom","svojom voljom odlučila i bila sposobna je izraziti","u početku je pristala, ali se kasnije nije protivila","pristala zbog ranije uspostavljene bliske veze"], correct: 1 },
      { id: "x13q04", question: "Bludna radnja iz čl. 155. kažnjava se kao samostalno djelo:", options: ["ako nije počinjen ni pokušaj silovanja","samo ako je silovanje dovršeno","isključivo ako je žrtva bliska počinitelju","samo ako je počinjena prema djetetu"], correct: 0 },
      { id: "x13q05", question: "Spolno uznemiravanje iz čl. 156. st. 1. kažnjava se zatvorom:", options: ["do jedne godine","do dvije godine","do tri godine","od šest mjeseci do dvije godine"], correct: 1 },
      { id: "x13q06", question: "Prisila na pružanje spolnih usluga (čl. 157. st. 2.) kažnjava se zatvorom:", options: ["od šest mjeseci do pet godina","od tri do deset godina","od jedne do deset godina","od jedne do pet godina"], correct: 2 },
      { id: "x13q07", question: "Spolni odnošaj s djetetom mlađim od petnaest godina (čl. 158. st. 1.) kažnjava se:", options: ["od tri do osam godina","od pet do petnaest godina","od jedne do osam godina","od tri do dvanaest godina"], correct: 3 },
      { id: "x13q08", question: "Nema kaznenog djela iz čl. 158. st. 1. i 2. ako razlika u dobi osoba nije veća od:", options: ["tri godine","pet godina","dvije godine","osam godina"], correct: 0 },
      { id: "x13q09", question: "Mamljenje djece (čl. 161. st. 1.) čini punoljetna osoba koja:", options: ["djetetu mlađem od petnaest godina proda pornografski sadržaj radi uporabe","dijete mlađe od petnaest godina odvede iz mjesta stanovanja bez pristanka","mlađoj od petnaest godina predloži susret i poduzme mjere za to","pred djetetom mlađim od petnaest godina čini spolne radnje radi pohote"], correct: 2 },
      { id: "x13q10", question: "Ako je kaznenim djelom iz čl. 158.–164. prouzročena smrt djeteta (čl. 166. st. 3.), kazna je:", options: ["najmanje petnaest godina ili dugotrajni zatvor","najmanje deset godina ili dugotrajni zatvor","najmanje pet godina ili dugotrajni zatvor","od deset do dvadeset godina zatvora"], correct: 1 },
      { id: "x13q11", question: "Nasilje u obitelji iz čl. 179.a kažnjava se zatvorom:", options: ["od šest mjeseci do tri godine","od jedne do tri godine","od jedne do pet godina","do tri godine"], correct: 1 },
      { id: "x13q12", question: "Nasilje u obitelji (čl. 179.a) ne postoji kao samostalno djelo ako je:", options: ["počinitelj bio pod utjecajem alkohola","žrtva odustala od prijave počinitelju","događaj počinjen bez nazočnosti svjedoka","počinjeno teže kazneno djelo"], correct: 3 },
      { id: "x13q13", question: "Silovanje prema bliskoj osobi (čl. 154. st. 1.) kažnjava se zatvorom:", options: ["od tri do osam godina","od osam do petnaest godina","od pet do dvanaest godina","od pet do petnaest godina"], correct: 2 }
    ],
    fillBlanks: [
      { id: "x13f01", sentence: "Silovanje iz čl. 153. st. 1. temelji se na izostanku _______ druge osobe.", answer: "pristanka", hint: "Središnji pojam definiran u st. 5." },
      { id: "x13f02", sentence: "Dijete je prema KZ-u osoba koja nije navršila _______ godina života.", answer: "osamnaest", hint: "Granica punoljetnosti." },
      { id: "x13f03", sentence: "Nema spolne zlouporabe djeteta ako razlika u dobi nije veća od _______ godine.", answer: "tri", hint: "Klauzula iz čl. 158. st. 3." },
      { id: "x13f04", sentence: "Nasilje u obitelji ne postoji ako je time počinjeno _______ kazneno djelo.", answer: "teže", hint: "Klauzula supsidijarnosti." },
      { id: "x13f05", sentence: "Mamljenje djece (čl. 161.) štiti osobe mlađe od _______ godina.", answer: "petnaest", hint: "Ista dobna granica kao u čl. 158." },
      { id: "x13f06", sentence: "Spolno uznemiravanje čini tko uznemirava osobu kojoj je nadređen ili koja je u odnosu _______ prema njemu.", answer: "zavisnosti", hint: "Drugi alternativni uvjet uz nadređenost." },
      { id: "x13f07", sentence: "Smrt silovane osobe prema čl. 154. st. 3. povlači kaznu zatvora od najmanje _______ godina.", answer: "pet", hint: "Zakon propisuje samo donju granicu." }
    ],
    learn: {
      id: "x13l01",
      title: "Posebni dio: spolna sloboda, zlostavljanje djeteta, nasilje u obitelji",
      content: `<h3>Pojam i sistematika</h3>
<p>Kaznena djela protiv <strong>spolne slobode</strong> (glava XVI., čl. 153.–157.) štite pravo na samoodređenje u spolnom životu. Kaznena djela <strong>spolnog zlostavljanja i iskorištavanja djeteta</strong> (glava XVII., čl. 158.–166.) štite nesmetan tjelesni, emocionalni i spolni razvoj djeteta. Kazneno djelo <strong>nasilja u obitelji</strong> (čl. 179.a) smješteno je u glavu protiv braka, obitelji i djece. Dijete je osoba koja nije navršila osamnaest godina (čl. 87. st. 7.), a <em>bliske osobe</em> su članovi obitelji, bivši i sadašnji bračni, izvanbračni, životni i neformalni životni partneri, partneri u intimnoj vezi, osobe sa zajedničkim djetetom i osobe koje žive u zajedničkom kućanstvu (čl. 87. st. 9.).</p>

<h3>Silovanje (čl. 153.)</h3>
<p><strong>Radnja:</strong> izvršenje spolnog odnošaja ili s njim izjednačene spolne radnje s drugom osobom <em>bez njezina pristanka</em>, odnosno navođenje druge osobe da bez pristanka takvu radnju izvrši s trećom osobom ili nad samom sobom. <strong>Krivnja:</strong> namjera. Središnje je obilježje izostanak <strong>pristanka</strong>, koji je zakonski definiran u st. 5.: pristanak postoji ako je osoba svojom voljom odlučila stupiti u odnos i bila sposobna donijeti i izraziti takvu odluku. Smatra se da ga nema osobito kad je radnja izvršena uz prijetnju, prijevaru, zlouporabu položaja prema osobi u odnosu zavisnosti, iskorištavanjem stanja u kojem osoba nije mogla izraziti odbijanje ili nad osobom kojoj je protupravno oduzeta sloboda.</p>
<table>
<tr><th>Oblik</th><th>Obilježje</th><th>Kazna zatvora</th></tr>
<tr><td>osnovni (st. 1.)</td><td>bez pristanka</td><td>tri do osam godina</td></tr>
<tr><td>kvalificirani (st. 2.)</td><td>sila ili prijetnja izravnim napadom na život ili tijelo</td><td>pet do dvanaest godina</td></tr>
<tr><td>privilegirani (st. 3.)</td><td>otklonjiva zabluda o pristanku (osnovni oblik)</td><td>do tri godine</td></tr>
<tr><td>privilegirani (st. 4.)</td><td>otklonjiva zabluda o pristanku (kvalificirani oblik)</td><td>jedna do pet godina</td></tr>
</table>

<h3>Teška kaznena djela protiv spolne slobode (čl. 154.)</h3>
<p>Ako je osnovno silovanje počinjeno pod jednom od okolnosti iz st. 1., kazna je <strong>pet do dvanaest godina</strong>. Okolnosti su: <strong>prema bliskoj osobi</strong>; prema <strong>posebno ranjivoj žrtvi</strong> (dob, bolest, ovisnost, trudnoća, invaliditet, teška tjelesna ili duševna smetnja); <strong>osobito okrutno ili ponižavajuće</strong>; <strong>iz mržnje</strong>; zajedno s jednim ili više počinitelja uz više odnošaja prema istoj osobi; <strong>uz oružje ili opasno oruđe</strong>; uz tešku tjelesnu ozljedu ili trudnoću žrtve. Silovanje uz silu ili prijetnju (čl. 153. st. 2.) pod tim okolnostima kažnjava se <strong>pet do petnaest godina</strong> (st. 2.). Ako je prouzročena <strong>smrt</strong> silovane osobe, kazna je <strong>najmanje pet godina</strong> (st. 3.).</p>

<h3>Bludne radnje (čl. 155.)</h3>
<p>Bludna radnja kažnjava se samostalno <strong>samo ako nije počinjen ni pokušaj</strong> silovanja odnosno teškog kaznenog djela protiv spolne slobode (supsidijarnost). Kazne: do dvije godine (uvjeti čl. 153. st. 1., 3., 5.), do tri godine (čl. 153. st. 2. i 4.) te šest mjeseci do pet godina (uvjeti čl. 154.).</p>

<h3>Spolno uznemiravanje (čl. 156.)</h3>
<p>Osnovni oblik čini tko spolno uznemirava ili grubo uznemiri osobu kojoj je <strong>nadređen</strong> ili koja se prema njemu nalazi u <strong>odnosu zavisnosti</strong> — zatvor do dvije godine. Ako je žrtva bliska osoba ili posebno ranjiva osoba, kazna je do tri godine. Spolno uznemiravanje je svako verbalno, neverbalno ili fizičko neželjeno ponašanje spolne naravi koje ima za cilj ili stvarno predstavlja povredu dostojanstva i uzrokuje strah, neprijateljsko, ponižavajuće ili uvredljivo okruženje (st. 3.).</p>

<h3>Prostitucija (čl. 157.)</h3>
<ul>
<li><strong>st. 1.</strong> — radi zarade ili druge koristi namamljivanje, vrbovanje, poticanje ili organiziranje i omogućavanje pružanja spolnih usluga: šest mjeseci do pet godina;</li>
<li><strong>st. 2.</strong> — prisila ili navođenje na usluge silom, prijetnjom, obmanom, prijevarom ili zlouporabom ovlasti, teškog položaja ili odnosa zavisnosti, te korištenje takvih usluga uz naplatu uz svijest ili mogućnost svijesti o okolnostima: jedna do deset godina;</li>
<li><strong>st. 3.</strong> — oglašavanje prostitucije putem sredstava javnog informiranja: do tri godine;</li>
<li><strong>st. 4.</strong> — pristanak i raniji bavljenje prostitucijom bez utjecaja su na postojanje djela.</li>
</ul>

<h3>Spolna zlouporaba djeteta (čl. 158. i 159.)</h3>
<p>Za dijete <strong>mlađe od petnaest godina</strong> (čl. 158.) pristanak nije relevantan. Spolni odnošaj ili s njim izjednačena radnja kažnjava se zatvorom <strong>od tri do dvanaest godina</strong>, a bludna radnja <strong>od jedne do osam godina</strong>. Nema djela ako razlika u dobi nije veća od <strong>tri godine</strong> (st. 3.). Otklonjiva zabluda o dobi (da dijete ima najmanje petnaest godina) privilegira: jedna do osam godina odnosno šest mjeseci do pet godina (st. 4.). Uz silu, prijetnju, obmanu, prijevaru ili zlouporabu ovlasti, teškog položaja ili odnosa zavisnosti kazna je <strong>pet do petnaest godina</strong> (odnošaj), odnosno <strong>jedna do deset godina</strong> (bludna radnja).</p>
<p>Čl. 159. štiti dijete koje je <strong>navršilo petnaest godina</strong>: kazna <strong>tri do osam godina</strong> za spolni odnošaj s djetetom koje je počinitelju povjereno radi odgoja, učenja, čuvanja, dušebrižništva ili njege te za srodnika u ravnoj lozi, očuha, maćehu ili partnera roditelja.</p>

<h3>Mamljenje djece (čl. 161.)</h3>
<p>Punoljetna osoba koja osobi mlađoj od petnaest godina, u <strong>namjeri</strong> da se nad njom počini djelo iz čl. 158. i sl., putem informacijsko komunikacijskih tehnologija ili na drugi način predloži susret i <strong>poduzme mjere da do susreta dođe</strong>, kažnjava se zatvorom šest mjeseci do pet godina. Prikupljanje, davanje ili prenošenje podataka o takvoj osobi radi počinjenja tog djela: do tri godine (st. 2.).</p>

<h3>Teška kaznena djela spolnog zlostavljanja i iskorištavanja djeteta (čl. 166.)</h3>
<table>
<tr><th>Stavak</th><th>Osnova</th><th>Kazna</th></tr>
<tr><td>1.</td><td>osnovni oblici (čl. 158. st. 1., 162. st. 1. i 2., 163. st. 1. i 2., 164. st. 1. i 2.) uz tešku ozljedu, narušen razvoj, trudnoću, više počinitelja, ranjivo dijete, bliska osoba ili osoba iz zajedničkog kućanstva, okrutan ili ponižavajući način</td><td>pet do petnaest godina</td></tr>
<tr><td>2.</td><td>kvalificirani oblici (npr. čl. 158. st. 5.) pod istim okolnostima</td><td>najmanje pet godina</td></tr>
<tr><td>3.</td><td>prouzročena smrt djeteta</td><td>najmanje deset godina ili dugotrajni zatvor</td></tr>
</table>

<h3>Nasilje u obitelji (čl. 179.a)</h3>
<p><strong>Radnja:</strong> grubo, učestalo ili na drugi način teško kršenje propisa o zaštiti od nasilja u obitelji. <strong>Posljedica:</strong> kod člana obitelji ili druge bliske osobe izazvan strah za njezinu sigurnost ili sigurnost njoj bliskih osoba, odnosno dovođenje u ponižavajući položaj. <strong>Supsidijarnost:</strong> djelo postoji samo ako time nije počinjeno teže kazneno djelo. Kazna: zatvor od <strong>jedne do tri godine</strong>. Povezane kategorije (tjelesna ozljeda, prijetnja, prisila) obrađuju se u drugim cjelinama.</p>
`
    }
  },

  zdravljeSigurnostPromet: {
    id: "x14kat",
    name: "Posebni dio: zdravlje ljudi, opća sigurnost, sigurnost prometa",
    icon: "fa-truck-medical",
    color: "#65a30d",
    flashcards: [
      { id: "x14c01", question: "Što je nesavjesno liječenje (čl. 181. st. 1.) i koja je kazna?", answer: "Zdravstveni radnik očito primijeni nepodobno sredstvo ili način liječenja ili očito ne postupi po pravilima struke, pa pogorša bolest ili naruši zdravlje druge osobe. Zatvor do jedne godine.", explanation: "Posebno djelo (delictum proprium): počinitelj je zdravstveni radnik pri obavljanju djelatnosti. Postupanje mora biti OČITO pogrešno." },
      { id: "x14c02", question: "Koji su teži oblici nesavjesnog liječenja (čl. 181. st. 2.–4.)?", answer: "Teška ozljeda ili znatno pogoršanje bolesti: do tri godine. Osobito teška ozljeda ili prekid trudnoće: šest mjeseci do pet godina. Smrt jedne ili više osoba: tri do dvanaest godina.", explanation: "Kvalifikacija posljedicom nadograđuje se na osnovni oblik iz st. 1." },
      { id: "x14c03", question: "Kako čl. 181. st. 5.–8. kažnjavaju nehajne oblike?", answer: "Nehajno osnovno djelo: do šest mjeseci; nehajna teška ozljeda: do jedne godine; osobito teška ozljeda: do tri godine; smrt: od jedne do osam godina.", explanation: "Svaki oblik iz st. 1.–4. ima nehajni pandan s blažom kaznom." },
      { id: "x14c04", question: "Što je osnovni oblik neovlaštene proizvodnje droga (čl. 190. st. 1.)?", answer: "Neovlaštena proizvodnja ili prerada tvari koje su propisom proglašene drogom. Zatvor od šest mjeseci do pet godina.", explanation: "Uzgoj biljke ili gljive iz koje se može dobiti droga smatra se proizvodnjom (st. 7.)." },
      { id: "x14c05", question: "Koja je kazna za neovlašteni promet drogama (čl. 190. st. 2.)?", answer: "Proizvodnja, prerada, prijenos, izvoz, uvoz, nabava ili posjedovanje radi prodaje, ponuda, prodaja, posredovanje ili drugo stavljanje u promet: zatvor od tri do dvanaest godina.", explanation: "Posjedovanje je obuhvaćeno samo ako je namijenjeno prodaji ili drugom stavljanju u promet." },
      { id: "x14c06", question: "Koje su okolnosti teškog oblika iz čl. 190. st. 3.?", answer: "Prodaja osobi s težim duševnim smetnjama ili djetetu, u školi i njezinoj blizini ili kaznenoj ustanovi, iskorištavanje djeteta, ili službena odnosno odgovorna osoba u službi: tri do petnaest godina.", explanation: "Mjesta uključuju i druge prostore odgoja, sporta i društvene aktivnosti djece." },
      { id: "x14c07", question: "Što propisuju st. 4. i 5. čl. 190.?", answer: "Organiziranje mreže preprodavatelja ili posrednika: najmanje tri godine. Znatno oštećenje zdravlja većeg broja ljudi ili smrt osobe kojoj je tvar prodana: najmanje pet godina.", explanation: "Kazne imaju samo donju granicu." },
      { id: "x14c08", question: "Koji je oblik iz čl. 190. st. 6.?", answer: "Izrada, nabava, prijenos, uvoz, izvoz ili posjedovanje opreme, materijala ili tvari za izradu droge, uz znanje da su namijenjeni neovlaštenoj proizvodnji. Šest mjeseci do pet godina.", explanation: "Pripremni oblik: kažnjava se opskrba sredstvima, uz obilježje znanja o namjeni." },
      { id: "x14c09", question: "Što propisuju st. 8. i 9. čl. 190.?", answer: "Oduzimanje droge, biljaka te sredstava za proizvodnju, prijevoz i trošenje. Sud može osloboditi kazne počinitelja koji je dobrovoljno bitno pridonio otkrivanju djela.", explanation: "Oslobođenje je fakultativno i odnosi se na st. 1., 2., 3., 4. i 6." },
      { id: "x14c10", question: "Što je omogućavanje trošenja droga (čl. 191. st. 1.)?", answer: "Navođenje drugoga na trošenje droge, davanje droge na trošenje, stavljanje prostora na raspolaganje ili drugo omogućavanje trošenja. Zatvor od šest mjeseci do pet godina.", explanation: "Radnja je omogućavanje tuđeg trošenja; samo trošenje droge ne čini ovo djelo." },
      { id: "x14c11", question: "Koji su teži oblici omogućavanja trošenja droga (čl. 191. st. 2. i 3.)?", answer: "Prema djetetu, osobi s težim duševnim smetnjama, u školi, prema više osoba ili iskorištavanjem položaja (službena osoba, zdravstveni i socijalni radnik, nastavnik, trener): 1–10 god. Smrt: 3–15 god.", explanation: "Posebni subjekti su pobrojani, a obilježje je iskorištavanje položaja." },
      { id: "x14c12", question: "Što kažnjava čl. 191.a (tvari zabranjene u sportu)?", answer: "Proizvodnja, promet i navođenje na trošenje tvari zabranjenih u sportu. Kazne: do tri godine; 6 mj.–5 god. (kvalificirano); mreža 1–8 god.; smrt kupca 3–15 god.", explanation: "Struktura je slična čl. 190., uz blaže kazne." },
      { id: "x14c13", question: "Kako čl. 192. kažnjava teška kaznena djela protiv zdravlja ljudi?", answer: "Teška ozljeda ili znatno pogoršanje bolesti: 6 mj.–5 god.; osobito teška ozljeda: 1–8 god.; smrt: 3–12 god. Za nehajne oblike blaže kazne.", explanation: "Odnosi se na djela iz čl. 180., 183., 186.–189. (ne na čl. 181., koji ima vlastite kvalifikacije)." },
      { id: "x14c14", question: "Što je dovođenje u opasnost života i imovine općeopasnom radnjom ili sredstvom (čl. 215. st. 1.)?", answer: "Požarom, poplavom, eksplozivom, otrovom, zračenjem ili drugom općeopasnom radnjom ili sredstvom izazove opasnost za život ili tijelo ljudi ili za imovinu većeg opsega. 6 mj.–5 god.", explanation: "Konkretno ugrožavanje: opasnost mora stvarno nastati (nije dovoljna apstraktna)." },
      { id: "x14c15", question: "Koji su drugi oblici čl. 215.?", answer: "St. 2.: nepostavljanje ili neodržavanje propisanih zaštitnih naprava uz izazivanje opasnosti — ista kazna. St. 3.: nehajno počinjenje st. 1. i 2. — zatvor do tri godine.", explanation: "Oblik iz st. 2. ostvaruje se propuštanjem." },
      { id: "x14c16", question: "Kako čl. 222. kvalificira kaznena djela protiv opće sigurnosti?", answer: "Teška ozljeda ili šteta velikih razmjera: 1–10 god.; smrt: 3–15 god. Za nehajne oblike: 6 mj.–5 god. (teška ozljeda) te 1–8 god. (smrt).", explanation: "Primjenjuje se na čl. 215., 216., 217., 219., 221. i njihove nehajne oblike." },
      { id: "x14c17", question: "Što je ugrožavanje posebnih vrsta prometa (čl. 225.)?", answer: "Sudionik zračnog, brodskog ili željezničkog prometa ili prometa žičarom kršenjem propisa izazove opasnost za život ili tijelo ljudi ili za imovinu velikih razmjera. 6 mj.–5 god.; nehaj do 3 god.", explanation: "Teža posljedica: teška ozljeda 1–10 god., smrt 3–15 god.; nehajno: 1–8 odnosno 1–10 god." },
      { id: "x14c18", question: "Što je obijesna vožnja u cestovnom prometu (čl. 226.)?", answer: "Sudionik iz obijesti teško krši propise o sigurnosti prometa na propisani način i time izazove opasnost za život ili tijelo ljudi. Zatvor do tri godine.", explanation: "Obijest je subjektivno obilježje djela; posljedica je konkretna opasnost za život ili tijelo ljudi." },
      { id: "x14c19", question: "Koji su načini obijesne vožnje iz čl. 226.?", answer: "Vožnja pod alkoholom od najmanje 1,50 g/kg, drogom ili psihoaktivnim lijekovima; u zabranjenom smjeru; pretjecanje kolone na nepreglednom mjestu; brzina 50 km/h iznad dopuštene u naselju.", explanation: "Nabrajanje je taksativno; svaki način zahtijeva i izazvanu opasnost." },
      { id: "x14c20", question: "Što je izazivanje prometne nesreće u cestovnom prometu (čl. 227. st. 1.)?", answer: "Sudionik kršenjem propisa izazove opasnost, pa zbog toga prouzroči tešku tjelesnu ozljedu druge osobe ili imovinsku štetu velikih razmjera. Zatvor od šest mjeseci do pet godina.", explanation: "Posljedica djela je teška ozljeda ili šteta velikih razmjera, ne samo opasnost." },
      { id: "x14c21", question: "Koji su drugi oblici čl. 227. (nehaj i kvalifikacije)?", answer: "Nehaj (st. 2.): do tri godine. Osobito teška ozljeda: 1–8 god.; smrt: 3–15 god. Nehajno: osobito teška ozljeda 6 mj.–5 god., smrt 1–8 god.", explanation: "Kazne rastu prema težini posljedice." }
    ],
    quiz: [
      { id: "x14q01", question: "Kazneno djelo nesavjesnog liječenja (čl. 181.) može počiniti:", options: ["svaka osoba koja ozlijeđenom pruži prvu pomoć na mjestu nesreće","isključivo doktor medicine zaposlen u javnoj zdravstvenoj ustanovi","doktor medicine, dentalne medicine ili drugi zdravstveni radnik","samo ravnatelj zdravstvene ustanove koji organizira liječenje"], correct: 2 },
      { id: "x14q02", question: "Osnovni oblik nesavjesnog liječenja (čl. 181. st. 1.) kažnjava se zatvorom:", options: ["do šest mjeseci","do jedne godine","do tri godine","od šest mjeseci do pet godina"], correct: 1 },
      { id: "x14q03", question: "Neovlašteni promet drogama (čl. 190. st. 2.) kažnjava se zatvorom:", options: ["od šest mjeseci do pet godina","od jedne do osam godina","od tri do petnaest godina","od tri do dvanaest godina"], correct: 3 },
      { id: "x14q04", question: "Organiziranje mreže preprodavatelja droge (čl. 190. st. 4.) kažnjava se zatvorom:", options: ["najmanje tri godine","najmanje pet godina","od tri do petnaest godina","najmanje deset godina"], correct: 0 },
      { id: "x14q05", question: "Proizvodnjom droge u smislu KZ-a smatra se i:", options: ["posjedovanje tvari za osobnu uporabu u maloj količini uz recept","prijevoz droge preko državne granice u svrhu tranzita","neovlašteni uzgoj biljke ili gljive iz koje se dobiva droga","kupnja opreme za laboratorijsku analizu uzoraka tvari"], correct: 2 },
      { id: "x14q06", question: "Radnja omogućavanja trošenja droga (čl. 191. st. 1.) je:", options: ["samostalno trošenje droge u javnom prostoru bez posrednika","stavljanje prostora na raspolaganje radi trošenja droge","sudjelovanje u proizvodnji droge uz naknadu","prijavljivanje trošenja droge nadležnom tijelu radi mjera"], correct: 1 },
      { id: "x14q07", question: "Neovlaštena proizvodnja i promet tvari zabranjenih u sportu (čl. 191.a st. 1.) kažnjava se:", options: ["do tri godine","do jedne godine","od šest mjeseci do pet godina","do pet godina"], correct: 0 },
      { id: "x14q08", question: "Smrt prouzročena nekim od djela iz čl. 192. st. 1. kažnjava se (čl. 192. st. 3.) zatvorom:", options: ["od tri do petnaest godina","od jedne do osam godina","od tri do dvanaest godina","od pet do petnaest godina"], correct: 2 },
      { id: "x14q09", question: "Dovođenje u opasnost života i imovine općeopasnom radnjom (čl. 215. st. 1.) kažnjava se:", options: ["od šest mjeseci do osam godina zatvora","do tri godine zatvora","od jedne do deset godina zatvora","od šest mjeseci do pet godina zatvora"], correct: 3 },
      { id: "x14q10", question: "Teška ozljeda ili šteta velikih razmjera iz čl. 215. st. 1. kažnjava se prema čl. 222. st. 1.:", options: ["od jedne do deset godina","od šest mjeseci do pet godina","od tri do petnaest godina","od jedne do osam godina"], correct: 0 },
      { id: "x14q11", question: "Obijesna vožnja (čl. 226.) postoji pri vožnji pod alkoholom uz koncentraciju od najmanje:", options: ["1,00 g/kg","0,50 g/kg","2,00 g/kg","1,50 g/kg"], correct: 3 },
      { id: "x14q12", question: "Obijesna vožnja (čl. 226.) postoji i pri brzini koja prelazi dopuštenu u naselju za više od:", options: ["30 km/h","40 km/h","50 km/h","60 km/h"], correct: 2 },
      { id: "x14q13", question: "Obijesna vožnja u cestovnom prometu (čl. 226.) kažnjava se zatvorom:", options: ["do jedne godine","do tri godine","do dvije godine","od šest mjeseci do pet godina"], correct: 1 },
      { id: "x14q14", question: "Izazivanje prometne nesreće sa smrtnom posljedicom (čl. 227. st. 4.) kažnjava se:", options: ["od tri do petnaest godina","od jedne do osam godina","od jedne do deset godina","od pet do petnaest godina"], correct: 0 }
    ],
    fillBlanks: [
      { id: "x14f01", sentence: "Za nesavjesno liječenje traži se da je postupanje zdravstvenog radnika _______ nepodobno ili protivno pravilima struke.", answer: "očito", hint: "Kvalifikacija postupanja u čl. 181. st. 1." },
      { id: "x14f02", sentence: "Organiziranje mreže preprodavatelja droge kažnjava se zatvorom od najmanje _______ godine.", answer: "tri", hint: "Čl. 190. st. 4." },
      { id: "x14f03", sentence: "Neovlašteni uzgoj biljke ili gljive iz koje se može dobiti droga smatra se _______ droge.", answer: "proizvodnjom", hint: "Čl. 190. st. 7." },
      { id: "x14f04", sentence: "Počinitelja koji je dobrovoljno bitno pridonio otkrivanju djela sud može _______ kazne.", answer: "osloboditi", hint: "Fakultativna mogućnost suda u čl. 190. st. 9." },
      { id: "x14f05", sentence: "Dovođenje u opasnost općeopasnom radnjom traži opasnost za život ili tijelo ljudi ili za imovinu većeg _______.", answer: "opsega", hint: "Čl. 215. st. 1." },
      { id: "x14f06", sentence: "Obijesnu vožnju čini sudionik koji iz _______ teško krši propise o sigurnosti prometa.", answer: "obijesti", hint: "Oblik krivnje naznačen već u nazivu djela." },
      { id: "x14f07", sentence: "Ugrožavanje posebnih vrsta prometa odnosi se na zračni, brodski, željeznički promet i promet _______.", answer: "žičarom", hint: "Prijevozno sredstvo koje se kreće po užetu." },
      { id: "x14f08", sentence: "Ako je prouzročena smrt jedne ili više osoba, kazna iz čl. 222. st. 2. je od tri do _______ godina.", answer: "petnaest", hint: "Gornja granica kod najtežeg oblika." }
    ],
    learn: {
      id: "x14l01",
      title: "Posebni dio: zdravlje ljudi, opća sigurnost, sigurnost prometa",
      content: `<h3>Pregled</h3>
<p>Ova cjelina obuhvaća tri skupine kaznenih djela: <strong>protiv zdravlja ljudi</strong> (glava XIX.: čl. 181., 190., 191., 191.a, 192.), <strong>protiv opće sigurnosti</strong> (glava XXI.: čl. 215., 222.) i <strong>protiv sigurnosti prometa</strong> (glava XXII.: čl. 225.–227.). Zajedničko im je da štite zdravlje i život neodređenog kruga osoba, često su <strong>delicta periculi</strong> (kažnjivost nastupa već izazivanjem opasnosti), a gotovo svaki oblik ima <strong>nehajni pandan</strong> s blažom kaznom te <strong>kvalifikacije posljedicom</strong> (teška ozljeda, smrt).</p>

<h3>Nesavjesno liječenje (čl. 181.)</h3>
<p><strong>Počinitelj:</strong> doktor medicine, doktor dentalne medicine ili drugi zdravstveni radnik pri obavljanju zdravstvene djelatnosti. <strong>Radnja:</strong> primjena <em>očito nepodobnog</em> sredstva ili načina liječenja, očito nepostupanje po pravilima zdravstvene struke ili očito nesavjesno postupanje. <strong>Posljedica:</strong> pogoršanje bolesti ili narušenje zdravlja druge osobe.</p>
<table>
<tr><th>Stavak</th><th>Obilježje</th><th>Kazna zatvora</th></tr>
<tr><td>1.</td><td>osnovni oblik</td><td>do jedne godine</td></tr>
<tr><td>2.</td><td>teška tjelesna ozljeda ili znatno pogoršanje bolesti</td><td>do tri godine</td></tr>
<tr><td>3.</td><td>osobito teška tjelesna ozljeda ili prekid trudnoće</td><td>šest mjeseci do pet godina</td></tr>
<tr><td>4.</td><td>smrt jedne ili više osoba</td><td>tri do dvanaest godina</td></tr>
<tr><td>5.–8.</td><td>nehajni oblici st. 1.–4.</td><td>do šest mjeseci; do jedne godine; do tri godine; jedna do osam godina</td></tr>
</table>

<h3>Neovlaštena proizvodnja i promet drogama (čl. 190.)</h3>
<ul>
<li><strong>st. 1.</strong> — neovlaštena proizvodnja ili prerada tvari proglašenih drogom: šest mjeseci do pet godina. Proizvodnjom se smatra i neovlašteni uzgoj biljke ili gljive iz koje se može dobiti droga (st. 7.);</li>
<li><strong>st. 2.</strong> — proizvodnja, prerada, prijenos, izvoz, uvoz, nabava ili posjedovanje <em>namijenjeni neovlaštenoj prodaji ili drugom stavljanju u promet</em>, ponuda, prodaja i posredovanje: tri do dvanaest godina;</li>
<li><strong>st. 3.</strong> — prodaja osobi s težim duševnim smetnjama ili djetetu, u školi, na mjestu odgoja, sporta ili društvene aktivnosti djece ili u njegovoj blizini, u kaznenoj ustanovi, iskorištavanje djeteta, službena osoba u službi ili odgovorna osoba u javnoj ovlasti: tri do petnaest godina;</li>
<li><strong>st. 4.</strong> — organiziranje mreže preprodavatelja ili posrednika: najmanje tri godine;</li>
<li><strong>st. 5.</strong> — znatno oštećenje zdravlja većeg broja ljudi ili smrt osobe kojoj je tvar prodana: najmanje pet godina;</li>
<li><strong>st. 6.</strong> — izrada, nabava, prijenos ili posjedovanje opreme, materijala ili tvari za izradu droge uz znanje o namjeni: šest mjeseci do pet godina;</li>
<li><strong>st. 8. i 9.</strong> — obvezno oduzimanje tvari i sredstava; sud <strong>može osloboditi kazne</strong> počinitelja koji je dobrovoljno bitno pridonio otkrivanju djela.</li>
</ul>

<h3>Omogućavanje trošenja droga (čl. 191.)</h3>
<p><strong>St. 1.:</strong> navođenje drugoga na trošenje droge, davanje droge da je troši on ili druga osoba, stavljanje prostora na raspolaganje ili drugo omogućavanje trošenja — šest mjeseci do pet godina. <strong>St. 2.:</strong> prema djetetu ili osobi s težim duševnim smetnjama, u školi i sličnim mjestima, prema više osoba, ili službena osoba, zdravstveni radnik, socijalni radnik, nastavnik, odgojitelj ili trener iskorištavajući položaj — jedna do deset godina. <strong>St. 3.:</strong> smrt osobe kojoj je tvar dana — tri do petnaest godina. Moguće je oslobođenje od kazne uz otkrivanje (st. 5.).</p>

<h3>Tvari zabranjene u sportu (čl. 191.a)</h3>
<p>Proizvodnja, prerada, prijenos, nabava, posjedovanje radi prometa, ponuda, prodaja, posredovanje te navođenje na trošenje: <strong>do tri godine</strong> (st. 1.). Prema djetetu ili osobi s težim duševnim smetnjama, na zaštićenim mjestima, iskorištavanjem djeteta ili službene osobe: šest mjeseci do pet godina (st. 2.). Mreža preprodavatelja: jedna do osam godina (st. 3.). Smrt osobe kojoj je tvar prodana: tri do petnaest godina (st. 4.).</p>

<h3>Teška kaznena djela protiv zdravlja ljudi (čl. 192.)</h3>
<table>
<tr><th>Stavak</th><th>Posljedica</th><th>Kazna zatvora</th></tr>
<tr><td>1.</td><td>teška ozljeda ili znatno pogoršanje bolesti (djela čl. 180., 183., 186.–189.)</td><td>šest mjeseci do pet godina</td></tr>
<tr><td>2.</td><td>osobito teška ozljeda ili prekid trudnoće</td><td>jedna do osam godina</td></tr>
<tr><td>3.</td><td>smrt jedne ili više osoba</td><td>tri do dvanaest godina</td></tr>
<tr><td>4.–6.</td><td>isto za nehajne oblike</td><td>do tri godine; šest mjeseci do pet godina; jedna do osam godina</td></tr>
</table>

<h3>Opća sigurnost: čl. 215. i 222.</h3>
<p><strong>Čl. 215. st. 1.:</strong> požarom, poplavom, eksplozivom, otrovom ili otrovnim plinom, ionizirajućim zračenjem, motornom silom, električnom ili drugom energijom ili drugom općeopasnom radnjom ili sredstvom izazvati <em>opasnost za život ili tijelo ljudi ili za imovinu većeg opsega</em> — šest mjeseci do pet godina. <strong>St. 2.</strong> (ista kazna): nepostavljanje, neodržavanje ili nestavljanje u djelovanje propisanih zaštitnih naprava, odnosno nepostupanje po propisima o zaštitnim mjerama, uz izazivanje opasnosti. <strong>St. 3.:</strong> nehaj — do tri godine.</p>
<p><strong>Čl. 222.</strong> kvalificira djela čl. 215. (te čl. 216., 217., 219. i 221.): teška tjelesna ozljeda ili imovinska šteta velikih razmjera — <strong>jedna do deset godina</strong>; smrt — <strong>tri do petnaest godina</strong>. Nehajni oblici: šest mjeseci do pet godina, odnosno (smrt) jedna do osam godina.</p>

<h3>Ugrožavanje posebnih vrsta prometa (čl. 225.)</h3>
<p>Sudionik u <strong>zračnom, brodskom ili željezničkom prometu ili prometu žičarom</strong> koji kršenjem propisa o sigurnosti prometa izazove opasnost za život ili tijelo ljudi ili za imovinu velikih razmjera: šest mjeseci do pet godina; nehaj do tri godine. Posljedica: teška ozljeda ili šteta velikih razmjera — jedna do deset godina; smrt — tri do petnaest godina. Za nehajne oblike: jedna do osam godina (teška ozljeda), odnosno jedna do deset godina (smrt). Brodski promet je plovidba morem ili unutarnjim vodama svim plovilima (st. 7.).</p>

<h3>Obijesna vožnja u cestovnom prometu (čl. 226.)</h3>
<p>Sudionik u cestovnom prometu koji <strong>iz obijesti</strong> teško krši propise o sigurnosti prometa na jedan od zakonom pobrojanih načina i time izazove <strong>opasnost za život ili tijelo ljudi</strong>. Načini: vožnja u stanju nesposobnosti izazvanom <strong>alkoholom uz najmanje 1,50 g/kg</strong> u krvi ili drogom ili psihoaktivnim lijekovima; vožnja u zabranjenom smjeru; pretjecanje kolone vozila na nepreglednom mjestu; vožnja brzinom koja prelazi dopuštenu za više od <strong>50 km/h</strong> u naselju ili području s ograničenjem. Kazna: <strong>do tri godine</strong>.</p>

<h3>Izazivanje prometne nesreće (čl. 227.)</h3>
<table>
<tr><th>Stavak</th><th>Obilježje</th><th>Kazna zatvora</th></tr>
<tr><td>1.</td><td>kršenje propisa, opasnost, pa teška ozljeda ili šteta velikih razmjera</td><td>šest mjeseci do pet godina</td></tr>
<tr><td>2.</td><td>nehajno počinjenje st. 1.</td><td>do tri godine</td></tr>
<tr><td>3.</td><td>osobito teška tjelesna ozljeda (st. 1.)</td><td>jedna do osam godina</td></tr>
<tr><td>4.</td><td>smrt jedne ili više osoba (st. 1.)</td><td>tri do petnaest godina</td></tr>
<tr><td>5.</td><td>osobito teška ozljeda (nehaj)</td><td>šest mjeseci do pet godina</td></tr>
<tr><td>6.</td><td>smrt (nehaj)</td><td>jedna do osam godina</td></tr>
</table>
<p>Razlika prema čl. 226.: kod obijesne vožnje dovoljna je <em>opasnost</em>, a čl. 227. traži nastupanje <em>teške posljedice</em>.</p>
`
    }
  },

  posebniImovina: {
    id: "yi0cat",
    name: "Posebni dio: imovina",
    icon: "fa-sack-dollar",
    color: "#92400e",
    flashcards: [
      { id: "yic01x", question: "Koja su obilježja krađe (čl. 228. st. 1.)?", answer: "Oduzimanje tuđe pokretne stvari drugome s ciljem da se protupravno prisvoji; zatvor do tri godine.", explanation: "Radnja je oduzimanje (prekid tuđeg posjeda), a potrebna je namjera uz poseban cilj prisvajanja. Pokretnom se stvari smatra i energija (čl. 87. st. 16.)." },
      { id: "yic02x", question: "Kako se kažnjava krađa male, a kako krađa velike vrijednosti (čl. 228. st. 2.–3.)?", answer: "Mala vrijednost (do 132,72 eura, uz cilj takve vrijednosti): do jedne godine. Velika vrijednost (preko 7963,37 eura): šest mjeseci do pet godina.", explanation: "Pragovi vrijednosti nalaze se u čl. 87. st. 29. i 30., ne u samom članku o krađi." },
      { id: "yic03x", question: "Kada se počinitelj krađe može osloboditi kazne i je li pokušaj kažnjiv (čl. 228. st. 4.–5.)?", answer: "Povrat stvari oštećeniku prije nego što je saznao da je otkriven: moguće oslobođenje od kazne. Pokušaj osnovne krađe je kažnjiv.", explanation: "Oslobođenje je fakultativno (može se), ne obvezno. Kažnjivost pokušaja ovdje je izričito propisana." },
      { id: "yic04x", question: "Što je teška krađa (čl. 229.)?", answer: "Krađa iz čl. 228. st. 1. počinjena na jedan od devet taksativno navedenih načina; zatvor od šest mjeseci do pet godina.", explanation: "Teška krađa nije samostalno biće nego kvalificirana krađa: uvijek se prvo ostvaruju obilježja osnovne krađe." },
      { id: "yic05x", question: "Navedi neke okolnosti koje krađu čine teškom (čl. 229. st. 1.).", answer: "Provala u zatvoreni prostor, iskorištavanje požara ili potresa, bespomoćnost žrtve, krađa oružja ili kulturnog dobra, nošenje oružja, krađa u službi.", explanation: "Popis je zatvoren (točke 1.–9.). Uključuje i krađu stvari u vjerske svrhe te krađu koju počini službena ili odgovorna osoba u obavljanju službe." },
      { id: "yic06x", question: "Kazna za tešku krađu velike vrijednosti i kada se teška krađa svodi na običnu (čl. 229. st. 2.–3.)?", answer: "Velika vrijednost: jedna do osam godina. Ako je vrijednost mala (točke 1.–6.) uz takav cilj, kažnjava se kao krađa iz čl. 228. st. 1.", explanation: "Mala vrijednost ne spašava počinitelja kod točaka 7.–9. (kulturno dobro, oružje kod sebe, službena osoba)." },
      { id: "yic07x", question: "Što je razbojništvo (čl. 230. st. 1.)?", answer: "Oduzimanje tuđe pokretne stvari uporabom sile ili prijetnjom izravnim napadom na život ili tijelo, s ciljem protupravnog prisvajanja; jedna do deset godina.", explanation: "Složeno djelo: povređuju se imovina i tjelesni integritet ili sloboda. Sila ili prijetnja služi tome da se stvar oduzme." },
      { id: "yic08x", question: "Kvalificirani oblici razbojništva (čl. 230. st. 2.–3.)?", answer: "Znatna imovinska korist ili oružje/opasno oruđe: tri do dvanaest godina. Prouzročena smrt osobe: najmanje pet godina zatvora.", explanation: "Smrt je teža posljedica; prema čl. 27. st. 2. dovoljan je barem nehaj glede nje." },
      { id: "yic09x", question: "Što je razbojnička krađa (čl. 231.)?", answer: "Zatečeni kradljivac upotrijebi silu ili prijetnju izravnim napadom na život ili tijelo da ukradenu stvar zadrži; kazna kao za razbojništvo (1–10 god.).", explanation: "Ima iste kvalifikacije kao razbojništvo: 3–12 godina uz znatnu korist ili oružje, najmanje 5 godina uz smrt osobe." },
      { id: "yic10x", question: "Po čemu se razbojništvo razlikuje od razbojničke krađe?", answer: "Razbojništvo: sila služi da se stvar oduzme. Razbojnička krađa: krađa je već počela, počinitelj je zatečen, a sila služi da zadrži ukradenu stvar.", explanation: "Odlučuje redoslijed i svrha sile: prije oduzimanja radi oduzimanja, odnosno nakon zatjecanja radi zadržavanja." },
      { id: "yic11x", question: "Što je utaja (čl. 232.)?", answer: "Protupravno prisvajanje tuđe stvari ili imovinskog prava koji su počinitelju povjereni (do tri god.) ili koje je našao ili slučajno do njih došao (do dvije god.).", explanation: "Velika vrijednost: šest mjeseci do pet godina; mala vrijednost: do jedne godine (st. 3.–4.)." },
      { id: "yic12x", question: "Što je pronevjera (čl. 233.)?", answer: "Prisvajanje stvari ili imovinskog prava povjerenih na radu: 6 mjeseci do 5 godina; velika vrijednost 1–8 godina; mala vrijednost do 2 godine.", explanation: "Pronevjera je kvalificirana utaja po odnosu povjerenja iz rada; zato je strože kažnjena od utaje povjerene stvari." },
      { id: "yic13x", question: "Po čemu se krađa razlikuje od utaje i pronevjere?", answer: "Krađa: stvar se oduzima drugome (prekida se tuđi posjed). Utaja i pronevjera: stvar je počinitelju već povjerena; pronevjera: povjerena na radu.", explanation: "Kod utaje i pronevjere počinitelj već ima stvar u svojoj vlasti pa nema oduzimanja, nego prisvajanje." },
      { id: "yic14x", question: "Što je neovlaštena uporaba tuđe pokretne stvari (čl. 234.)?", answer: "Protupravno oduzimanje tuđe stvari radi privremene uporabe (do 1 god.); motorno vozilo do 3 god., pokušaj te kvalifikacije je kažnjiv.", explanation: "Nema cilja prisvajanja pa to nije krađa; počinitelj stvar namjerava vratiti." },
      { id: "yic15x", question: "Što je oštećenje tuđe stvari (čl. 235.)?", answer: "Oštećenje, uništenje, izobličenje ili činjenje tuđe stvari neuporabljivom (do 2 god.), uključujući grafite. Niske pobude ili znatna šteta: 6 mj.–5 god.", explanation: "Znatna šteta je ona iznad 7963,37 eura (čl. 87. st. 29.). Djelo se čini samo s namjerom." },
      { id: "yic16x", question: "Što je prijevara (čl. 236. st. 1.)?", answer: "Lažnim prikazivanjem ili prikrivanjem činjenica dovesti nekoga u zabludu ili ga u njoj održavati te ga navesti da na štetu imovine nešto učini ili ne učini; 6 mj.–5 god.", explanation: "Potreban je cilj protupravne imovinske koristi za sebe ili drugoga; žrtva sama raspolaže imovinom, što prijevaru dijeli od krađe." },
      { id: "yic17x", question: "Kazne za prijevaru kod znatne i kod male koristi (čl. 236. st. 2.–3.)?", answer: "Znatna imovinska korist ili šteta (preko 7963,37 eura): jedna do osam godina. Mala imovinska korist: do jedne godine.", explanation: "Kod male koristi počinitelj je išao za pribavljanjem takve koristi (subjektivna granica)." },
      { id: "yic18x", question: "Što je iznuda (čl. 243. st. 1.)?", answer: "Silom ili ozbiljnom prijetnjom prisiliti drugoga da što učini, ne učini ili trpi na štetu imovine, s ciljem protupravne koristi; 6 mjeseci do 5 godina.", explanation: "Za razliku od razbojništva, počinitelj ne oduzima stvar sam, nego prisiljava žrtvu na ponašanje s imovinskim učinkom." },
      { id: "yic19x", question: "Kvalifikacije iznude (čl. 243. st. 2.–6.)?", answer: "Znatna korist: 1–8 god.; sila ili prijetnja napadom na život/tijelo: 1–10; uz oružje ili znatnu korist: 3–12; prijetnja većem broju osoba: 3–15; smrt: najmanje 5.", explanation: "Iznuda ima najrazgranatiji sustav kvalifikacija u glavi. Smrt kao teža posljedica odnosi se na st. 1. i 3." },
      { id: "yic20x", question: "Što je prikrivanje (čl. 244.)?", answer: "Kupnja, primanje u zalog, preprodaja ili skrivanje stvari za koju počinitelj zna ili je morao znati da je pribavljena kaznenim djelom protiv imovine; do 3 god.", explanation: "Bavljenje prikrivanjem: 6 mj.–5 god. Kazna ne smije biti stroža od one za djelo kojim je stvar pribavljena (st. 3.)." }
    ],
    quiz: [
      { id: "yiq01x", question: "Po čemu se krađa razlikuje od utaje?", options: ["Kod utaje je vrijednost stvari uvijek veća nego kod obične krađe","Kod krađe počinitelj mora upotrijebiti silu protiv vlasnika stvari","Kod krađe se stvar oduzima drugome, a kod utaje je već povjerena","Kod utaje nije potreban cilj protupravnog prisvajanja tuđe stvari"], correct: 2 },
      { id: "yiq02x", question: "Razbojništvo se od krađe razlikuje po tome što počinitelj:", options: ["stvar oduzima isključivo od pravne, a ne od fizičke osobe","stvar oduzima silom ili prijetnjom napadom na život ili tijelo","stvar uvijek oduzima na osobito drzak ili opasan način","uvijek pribavlja znatnu imovinsku korist iznad zakonskog praga"], correct: 1 },
      { id: "yiq03x", question: "Počinitelj je zatečen pri krađi te upotrijebi silu da zadrži stvar. Ostvario je:", options: ["razbojništvo iz članka 230. koje se vodi kao samostalno djelo","iznudu iz članka 243. jer je prisilio osobu na trpljenje","tešku krađu iz članka 229. zbog iskorištavanja bespomoćnosti","razbojničku krađu iz članka 231. Kaznenog zakona"], correct: 3 },
      { id: "yiq04x", question: "Razbojništvo u kojem je uporabljeno oružje kažnjava se zatvorom:", options: ["od tri do dvanaest godina","od jedne do deset godina","od šest mjeseci do pet godina","najmanje pet godina zatvora"], correct: 0 },
      { id: "yiq05x", question: "Ako je razbojništvom prouzročena smrt osobe, zatvor iznosi:", options: ["od deset do dvadeset godina zatvora","najmanje pet godina zatvora","od tri do petnaest godina zatvora","od jedne do osam godina zatvora"], correct: 1 },
      { id: "yiq06x", question: "Neovlašteno oduzimanje tuđeg motornog vozila radi privremene uporabe kažnjava se zatvorom do:", options: ["jedne godine","dvije godine","pet godina","tri godine"], correct: 3 },
      { id: "yiq07x", question: "Bitno obilježje prijevare jest:", options: ["uporaba sile radi pribavljanja imovinske koristi","prisvajanje stvari koja je počinitelju povjerena","dovođenje u zabludu ili održavanje u zabludi","oduzimanje stvari radi privremene uporabe"], correct: 2 },
      { id: "yiq08x", question: "Iznuda se od razbojništva razlikuje po tome što:", options: ["žrtva pod prisilom nešto učini, ne učini ili trpi, a stvar se ne oduzima","iznuda traži prijetnju izravnim napadom na život ili tijelo, a razbojništvo bilo kakvu prijetnju","kod iznude počinitelj ne mora imati cilj protupravne koristi, a kod razbojništva mora","kod iznude žrtvu se dovodi u zabludu, a kod razbojništva se na nju djeluje silom"], correct: 0 },
      { id: "yiq09x", question: "Počinitelj krađe vrati stvar prije nego što je saznao da je otkriven. Posljedica je da se:", options: ["krađa više ne smatra kaznenim djelom","može osloboditi kazne za krađu","mora izreći uvjetna osuda","krađa pretvara u neovlaštenu uporabu"], correct: 1 },
      { id: "yiq10x", question: "Teška krađa u osnovnom obliku (čl. 229. st. 1.) kažnjava se zatvorom:", options: ["od šest mjeseci do tri godine","od jedne do osam godina zatvora","do tri godine zatvora","od šest mjeseci do pet godina"], correct: 3 },
      { id: "yiq11x", question: "Vrijednost stvari je velika ako prelazi:", options: ["7963,37 eura","79.633,69 eura","26.544,56 eura","132,72 eura"], correct: 0 },
      { id: "yiq12x", question: "Prikrivanje (čl. 244.) postoji i kad počinitelj stvar kupi, a:", options: ["je tu stvar prethodno sam ukrao od vlasnika","nije mogao znati da je stvar pribavljena kaznenim djelom","je morao znati da je stvar pribavljena kaznenim djelom","stvar uopće nije pribavljena kaznenim djelom ni prekršajem"], correct: 2 },
      { id: "yiq13x", question: "Oštećenje tuđe stvari kažnjava se strože (6 mjeseci do 5 godina) ako je počinjeno:", options: ["iz nehaja prema stvari manje vrijednosti","bez namjere u kratkom vremenskom razdoblju","od strane službene osobe u vrijeme službe","iz niskih pobuda ili uz znatnu štetu"], correct: 3 },
      { id: "yiq14x", question: "Pokušaj osnovne krađe (čl. 228. st. 1.) je:", options: ["nekažnjiv jer je krađa lakše kazneno djelo","kažnjiv jer je to izričito propisano","kažnjiv samo ako je upotrijebljena sila","kažnjiv samo kad je stvar velike vrijednosti"], correct: 1 }
    ],
    fillBlanks: [
      { id: "yif01x", sentence: "Kod krađe počinitelj tuđu pokretnu stvar _______ drugome s ciljem da je protupravno prisvoji.", answer: "oduzme", hint: "Radnja kojom se prekida tuđi posjed." },
      { id: "yif02x", sentence: "Razbojnička krađa postoji kad je počinitelj _______ pri krađi pa upotrijebi silu da stvar zadrži.", answer: "zatečen", hint: "Netko ga je dostigao u samom činu." },
      { id: "yif03x", sentence: "Ako je vrijednost ukradene stvari _______, a cilj je bio prisvojiti stvar takve vrijednosti, kazna je do jedne godine.", answer: "mala", hint: "Ne prelazi 132,72 eura." },
      { id: "yif04x", sentence: "Pronevjera se odnosi na tuđu stvar koja je počinitelju povjerena _______.", answer: "na radu", hint: "Odnos zaposlenja ili obavljanja posla." },
      { id: "yif05x", sentence: "Neovlašteno oduzimanje tuđeg motornog vozila radi privremene uporabe kažnjava se zatvorom do _______ godine.", answer: "tri", hint: "Teže od osnovnog oblika, za koji je prag jedna godina." },
      { id: "yif06x", sentence: "Kod prijevare se žrtva lažnim prikazivanjem činjenica dovodi ili održava u _______.", answer: "zabludi", hint: "Pogrešna predodžba o stvarnosti." },
      { id: "yif07x", sentence: "Prisiljavanje drugoga silom ili ozbiljnom prijetnjom da što učini, ne učini ili trpi na štetu imovine jest _______.", answer: "iznuda", hint: "Čl. 243." },
      { id: "yif08x", sentence: "Kod prikrivanja počinitelj zna ili je _______ znati da je stvar pribavljena kaznenim djelom protiv imovine.", answer: "morao", hint: "Oblik nehaja." }
    ],
    learn: {
      id: "yil01x",
      title: "Posebni dio: kaznena djela protiv imovine",
      content: `<h3>Mjera vrijednosti (čl. 87. KZ-a)</h3>
<p>Većina imovinskih djela ima <strong>privilegirani</strong> oblik (mala vrijednost) i <strong>kvalificirani</strong> oblik (velika ili znatna vrijednost). Pragovi se ne nalaze u samim člancima nego u <em>čl. 87. st. 27.–30.</em>:</p>
<table>
  <tr><th>Pojam</th><th>Prag</th></tr>
  <tr><td><strong>mala</strong> vrijednost stvari, imovinskog prava i koristi</td><td>ne prelazi 132,72 eura</td></tr>
  <tr><td><strong>velika</strong> vrijednost stvari, prava i koristi; <strong>znatna</strong> korist i šteta</td><td>prelazi 7963,37 eura</td></tr>
  <tr><td>vrijednost većeg opsega</td><td>prelazi 26.544,56 eura</td></tr>
  <tr><td>vrijednost velikih razmjera</td><td>prelazi 79.633,69 eura</td></tr>
</table>
<p>Pokretna stvar je i proizvedena ili skupljena energija za svjetlost, toplinu ili kretanje (<em>čl. 87. st. 16.</em>), a motorno vozilo je svako prometno sredstvo na motorni pogon u kopnenom, vodenom i zračnom prometu (<em>st. 17.</em>).</p>

<h3>Krađa (čl. 228.)</h3>
<p><strong>Biće:</strong> tko <strong>tuđu pokretnu stvar oduzme drugome</strong> s ciljem da je protupravno prisvoji. Objekt je tuđa pokretna stvar, radnja je oduzimanje (prekid tuđe vlasti nad stvari), a krivnja je <strong>namjera uz poseban cilj prisvajanja</strong>.</p>
<ul>
  <li>osnovni oblik: zatvor <strong>do tri godine</strong> (st. 1.),</li>
  <li>mala vrijednost (uz cilj prisvajanja stvari takve vrijednosti): <strong>do jedne godine</strong> (st. 2.),</li>
  <li>velika vrijednost: <strong>šest mjeseci do pet godina</strong> (st. 3.),</li>
  <li>povrat stvari oštećeniku prije nego što je počinitelj saznao da je otkriven: <strong>može se osloboditi kazne</strong> (st. 4.),</li>
  <li><strong>pokušaj</strong> osnovnog oblika je kažnjiv (st. 5.).</li>
</ul>

<h3>Teška krađa (čl. 229.)</h3>
<p>To je <strong>kvalificirana krađa</strong>: počini se krađa iz čl. 228. st. 1. na jedan od devet <strong>taksativno</strong> navedenih načina, a kazna je <strong>šest mjeseci do pet godina</strong>:</p>
<ol>
  <li>obijanje, provaljivanje ili svladavanje većih prepreka da se dođe do stvari iz zatvorenih prostora,</li>
  <li>osobito opasan ili osobito drzak način,</li>
  <li>iskorištavanje stanja prouzročenog požarom, poplavom, potresom ili drugom nesrećom,</li>
  <li>iskorištavanje bespomoćnosti ili drugog osobito teškog stanja druge osobe,</li>
  <li>krađa oružja, streljiva, minskoeksplozivnih sredstava ili borbenog sredstva za potrebe obrane,</li>
  <li>stvar u vjerske svrhe ili krađa iz crkve ili prostora za vjerske obrede,</li>
  <li>kulturno dobro ili stvar od znanstvenog, umjetničkog, povijesnog ili tehničkog značenja (javna ili zaštićena privatna zbirka, izložba),</li>
  <li>počinitelj je pri sebi imao oružje ili opasno oruđe radi napada ili obrane,</li>
  <li>počinitelj je službena osoba u obavljanju službe ili odgovorna osoba u obavljanju javne ovlasti.</li>
</ol>
<p>Ako je uz to vrijednost <strong>velika</strong>, kazna je <strong>jedna do osam godina</strong> (st. 2.). Ako su ostvarene točke 1.–6., a vrijednost je mala (i cilj je bio takav), počinitelj se kažnjava <strong>kao za običnu krađu</strong> iz čl. 228. st. 1. (st. 3.).</p>

<h3>Razbojništvo (čl. 230.)</h3>
<p>Tko <strong>uporabom sile</strong> protiv osobe ili <strong>prijetnjom da će izravno napasti na njezin život ili tijelo</strong> oduzme tuđu pokretnu stvar s ciljem protupravnog prisvajanja, kaznit će se zatvorom <strong>od jedne do deset godina</strong>. Djelo je složeno: povređuje se imovina, ali i tjelesni integritet odnosno sloboda odlučivanja.</p>
<ul>
  <li>znatna imovinska korist ili uporaba oružja ili opasnog oruđa: <strong>tri do dvanaest godina</strong> (st. 2.),</li>
  <li>prouzročena smrt osobe: <strong>najmanje pet godina</strong> (st. 3.); za težu posljedicu dovoljan je barem nehaj (čl. 27. st. 2.).</li>
</ul>

<h3>Razbojnička krađa (čl. 231.)</h3>
<p>Tko je <strong>zatečen pri počinjenju krađe</strong> pa s ciljem da <strong>ukradenu stvar zadrži</strong> uporabi silu ili prijetnju izravnim napadom na život ili tijelo, kaznit će se <strong>jednom do deset godina</strong>. Kvalifikacije su iste kao kod razbojništva: tri do dvanaest godina (znatna korist, oružje), najmanje pet godina (smrt).</p>
<p>⚠️ <strong>Razgraničenje:</strong> kod razbojništva sila služi da se stvar <em>oduzme</em>; kod razbojničke krađe krađa je već počela, počinitelj je zatečen i sila služi da stvar <em>zadrži</em>.</p>

<h3>Utaja (čl. 232.) i pronevjera (čl. 233.)</h3>
<p>Kod obiju djela počinitelj <strong>protupravno prisvaja</strong> tuđu pokretnu stvar ili imovinsko pravo koje <strong>već ima</strong> u svojoj vlasti. Zato nema oduzimanja kao kod krađe.</p>
<table>
  <tr><th>Djelo</th><th>Osnovni oblik</th><th>Velika vrijednost</th><th>Mala vrijednost</th></tr>
  <tr><td><strong>utaja</strong> povjerene stvari (st. 1.)</td><td>do tri godine</td><td>6 mj. – 5 god.</td><td>do jedne godine</td></tr>
  <tr><td><strong>utaja</strong> nađene ili slučajno dobivene stvari (st. 2.)</td><td>do dvije godine</td><td>6 mj. – 5 god.</td><td>do jedne godine</td></tr>
  <tr><td><strong>pronevjera</strong> (stvar povjerena <em>na radu</em>)</td><td>6 mj. – 5 god.</td><td>1 – 8 god.</td><td>do dvije godine</td></tr>
</table>
<p>Pronevjera je dakle kvalificirana utaja po odnosu povjerenja iz rada, pa je strože kažnjena.</p>

<h3>Neovlaštena uporaba tuđe pokretne stvari (čl. 234.)</h3>
<p>Tko drugome protupravno oduzme tuđu pokretnu stvar <strong>radi privremene uporabe</strong>, kaznit će se zatvorom <strong>do jedne godine</strong>. Tko neovlašteno oduzme tuđe <strong>motorno vozilo</strong> radi privremene uporabe, kaznit će se <strong>do tri godine</strong>, a <strong>pokušaj te kvalifikacije je kažnjiv</strong>. Nedostaje cilj prisvajanja pa to nije krađa.</p>

<h3>Oštećenje tuđe stvari (čl. 235.)</h3>
<p>Tko <strong>ošteti, uništi, izobliči ili učini neuporabljivom</strong> tuđu stvar, kaznit će se do <strong>dvije godine</strong>; istom kaznom kažnjava se tko crtežima ili natpisima neovlašteno mijenja izgled zidova, motornih vozila ili drugih površina. Iz <strong>niskih pobuda</strong> ili uz <strong>znatnu štetu</strong>: <strong>šest mjeseci do pet godina</strong>. Djelo se čini samo s namjerom (nehaj je kažnjiv samo kad je izričito propisan, čl. 27. st. 1.).</p>

<h3>Prijevara (čl. 236.)</h3>
<p>Tko s ciljem da sebi ili drugome pribavi protupravnu imovinsku korist <strong>lažnim prikazivanjem ili prikrivanjem činjenica dovede nekoga u zabludu ili ga održava u zabludi</strong> i time ga navede da na štetu svoje ili tuđe imovine nešto učini ili ne učini, kaznit će se <strong>šest mjeseci do pet godina</strong>.</p>
<ul>
  <li>znatna imovinska korist ili znatna šteta: <strong>jedna do osam godina</strong> (st. 2.),</li>
  <li>mala imovinska korist (uz cilj takve koristi): <strong>do jedne godine</strong> (st. 3.).</li>
</ul>
<p>Žrtva kod prijevare <em>sama</em> raspolaže imovinom (pod utjecajem zablude), što je razlikuje od krađe.</p>

<h3>Iznuda (čl. 243.)</h3>
<p>Tko s ciljem protupravne imovinske koristi <strong>silom ili ozbiljnom prijetnjom prisili drugoga da što učini, ne učini ili trpi</strong> na štetu svoje ili tuđe imovine, kaznit će se <strong>šest mjeseci do pet godina</strong>. Kvalifikacije:</p>
<ul>
  <li>znatna korist ili znatna šteta: <strong>jedna do osam godina</strong> (st. 2.),</li>
  <li>sila protiv osobe ili prijetnja izravnim napadom na život ili tijelo: <strong>jedna do deset godina</strong> (st. 3.),</li>
  <li>uz to uporaba oružja ili opasnog oruđa, znatna korist ili šteta: <strong>tri do dvanaest godina</strong> (st. 4.),</li>
  <li>prijetnja napadom na život ili tijelo većeg broja osoba ili teškim oštećenjem objekata velikog društvenog značenja: <strong>tri do petnaest godina</strong> (st. 5.),</li>
  <li>smrt osobe (st. 1. ili 3.): <strong>najmanje pet godina</strong> (st. 6.).</li>
</ul>

<h3>Prikrivanje (čl. 244.)</h3>
<p>Tko stvar za koju <strong>zna ili je morao znati</strong> da je drugi pribavio kaznenim djelom protiv imovine <strong>kupuje, prima u zalog ili na drugi način pribavlja, preprodaje ili skriva</strong> (ili pomaže preprodati ili sakriti), ako time nije počinjeno teže kazneno djelo, kaznit će se do <strong>tri godine</strong>. Tko se prikrivanjem <strong>bavi</strong>: <strong>šest mjeseci do pet godina</strong>. Kazna ne smije biti stroža od one za djelo kojim je stvar pribavljena (st. 3.).</p>

<h3>Razgraničenje: sažetak</h3>
<table>
  <tr><th>Djelo</th><th>Radnja</th><th>Sila ili prijetnja</th><th>Bitno</th></tr>
  <tr><td>krađa</td><td>oduzima stvar</td><td>ne</td><td>prisvajanje, tuđi posjed prekinut</td></tr>
  <tr><td>razbojništvo</td><td>oduzima stvar</td><td>da, da stvar oduzme</td><td>sila prije ili uz oduzimanje</td></tr>
  <tr><td>razbojnička krađa</td><td>već krade</td><td>da, da stvar zadrži</td><td>zatečen pri krađi</td></tr>
  <tr><td>utaja, pronevjera</td><td>prisvaja već povjerenu stvar</td><td>ne</td><td>stvar je već u vlasti počinitelja</td></tr>
  <tr><td>prijevara</td><td>žrtvu vara</td><td>ne</td><td>zabluda i raspolaganje žrtve</td></tr>
  <tr><td>iznuda</td><td>žrtvu prisiljava</td><td>da, da žrtva učini, ne učini ili trpi</td><td>šteta za imovinu</td></tr>
</table>`
    }
  },

  posebniSluzbena: {
    id: "yd0cat",
    name: "Posebni dio: službena dužnost i pravosuđe",
    icon: "fa-gavel",
    color: "#0f766e",
    flashcards: [
      { id: "ydc01x", question: "Što je zlouporaba položaja i ovlasti (čl. 291. st. 1.)?", answer: "Službena ili odgovorna osoba iskoristi položaj ili ovlast, prekorači ovlast ili ne obavi dužnost te sebi ili drugome pribavi korist ili drugome prouzroči štetu; 6 mj.–5 god.", explanation: "Počinitelj je kvalificiran (delicta propria): samo službena ili odgovorna osoba. Radnja ima tri oblika: iskorištavanje, prekoračenje, neobavljanje dužnosti." },
      { id: "ydc02x", question: "Kvalificirani oblik zlouporabe položaja i ovlasti (čl. 291. st. 2.)?", answer: "Pribavljena znatna imovinska korist ili prouzročena znatna šteta (preko 7963,37 eura): zatvor od jedne do dvanaest godina.", explanation: "Prag znatnosti nalazi se u čl. 87. st. 29. Osnovni oblik traži bilo kakvu korist ili štetu." },
      { id: "ydc03x", question: "Tko je službena osoba (čl. 87. st. 3.)?", answer: "Državni dužnosnik ili službenik, službenik lokalne samouprave, nositelj pravosudne dužnosti, sudac porotnik, arbitar, javni bilježnik, stručni radnik u socijalnoj skrbi, odgoju i obrazovanju.", explanation: "Službenom se osobom smatra i osoba koja obavlja dužnosti u EU, stranoj državi, međunarodnoj organizaciji ili sudu." },
      { id: "ydc04x", question: "Tko je odgovorna osoba (čl. 87. st. 6.)?", answer: "Fizička osoba koja vodi poslove pravne osobe ili joj je izričito ili stvarno povjereno obavljanje poslova iz područja djelovanja pravne osobe ili državnih tijela.", explanation: "Zakon uzima u obzir i stvarno povjeravanje, ne samo formalni položaj. Uz službenu osobu, najčešći je počinitelj djela protiv službene dužnosti." },
      { id: "ydc05x", question: "Što je mito (čl. 87. st. 24.)?", answer: "Svaka nepripadna nagrada, dar ili druga imovinska ili neimovinska korist, bez obzira na vrijednost.", explanation: "Vrijednost nije bitna; moguće je i neimovinsko mito (usluga, povlastica)." },
      { id: "ydc06x", question: "Što je primanje mita za nedopuštenu radnju (čl. 293. st. 1.)?", answer: "Službena ili odgovorna osoba zahtijeva ili primi mito ili prihvati ponudu da obavi radnju koja se ne bi smjela obaviti ili ne obavi onu koja bi se morala obaviti: 1–10 god.", explanation: "Radnja može biti unutar ili izvan granica ovlasti. Dovoljno je i zahtijevanje ili prihvaćanje obećanja." },
      { id: "ydc07x", question: "Primanje mita za dopuštenu radnju (čl. 293. st. 2.)?", answer: "Mito za radnju koja bi se morala obaviti ili za neobavljanje one koja se ne bi smjela obaviti: zatvor od jedne do osam godina.", explanation: "Manje kažnjiv oblik jer sama radnja nije protupravna, ali primanje mita jest." },
      { id: "ydc08x", question: "Kako se kažnjava mito primljeno nakon radnje (čl. 293. st. 3.)?", answer: "Službena ili odgovorna osoba koja nakon (ne)obavljanja radnje, a u vezi s njom, zahtijeva ili primi mito: zatvor do jedne godine.", explanation: "Naknadno mito; najblaži oblik primanja mita." },
      { id: "ydc09x", question: "Je li strani javni službenik obuhvaćen mitom (čl. 293. st. 4., čl. 294. st. 3.)?", answer: "Da: službenom osobom smatra se i strani javni službenik (nositelj dužnosti ili osoba u službi EU, strane države ili međunarodne javne organizacije).", explanation: "Time se pokriva i podmićivanje u međunarodnim odnosima." },
      { id: "ydc10x", question: "Što je davanje mita za nedopuštenu radnju (čl. 294. st. 1.)?", answer: "Ponuditi, dati ili obećati mito službenoj ili odgovornoj osobi da obavi radnju koju ne bi smjela ili ne obavi onu koju bi morala, ili posredovati: 1–8 godina.", explanation: "Počinitelj može biti bilo tko; kažnjivo je i posredovanje pri podmićivanju." },
      { id: "ydc11x", question: "Kazna za davanje mita za dopuštenu radnju (čl. 294. st. 2.)?", answer: "Ponuda, davanje ili obećanje mita da službena osoba obavi radnju koju bi morala obaviti ili ne obavi nedopuštenu: šest mjeseci do pet godina.", explanation: "Blaže od st. 1. jer se mito odnosi na zakonitu radnju." },
      { id: "ydc12x", question: "Može li se davatelj mita osloboditi kazne (čl. 294. st. 4.)?", answer: "Može, ako je mito dao na zahtjev službene ili odgovorne osobe i djelo prijavio prije njegova otkrivanja ili prije saznanja da je otkriveno.", explanation: "Oslobođenje je fakultativno. Namjera je potaknuti prijavljivanje onih koje je službena osoba iznudila." },
      { id: "ydc13x", question: "Što je neprijavljivanje pripremanja kaznenog djela (čl. 301.)?", answer: "Znati da se priprema djelo kažnjivo zatvorom od pet godina ili težom kaznom i ne prijaviti dok se može spriječiti, a djelo bude pokušano ili počinjeno: do 1 god.", explanation: "Ako je propisan dugotrajni zatvor, kazna je do tri godine (st. 2.)." },
      { id: "ydc14x", question: "Što je neprijavljivanje počinjenog kaznenog djela (čl. 302. st. 1.)?", answer: "Znati da je počinjeno djelo kažnjivo zatvorom od deset godina ili težom kaznom pa to ne prijaviti iako bi prijava omogućila ili znatno olakšala otkrivanje: do tri godine.", explanation: "Prema st. 2. istom kaznom kažnjava se službena ili odgovorna osoba koja ne prijavi djelo za koje je saznala u službi (osim privatne tužbe i progona po prijedlogu)." },
      { id: "ydc15x", question: "Tko se ne kažnjava za neprijavljivanje (čl. 301. st. 3., čl. 302. st. 4.–5.)?", answer: "Bračni ili izvanbračni drug, životni partner, srodnik u ravnoj lozi, brat, sestra, posvojitelj i posvojenik; kod čl. 302. i ispovjednik ili čuvar zakonske tajne.", explanation: "Iznimka: djelo na štetu djeteta, tada se i bliski srodnici kažnjavaju." },
      { id: "ydc16x", question: "Što je pomoć počinitelju nakon počinjenja kaznenog djela (čl. 303.)?", answer: "Kriti ili zbrinjavati počinitelja djela kažnjivog zatvorom od pet godina ili težom kaznom, prikrivati tragove ili mu pomagati da ne bude otkriven ili uhićen: 6 mj.–5 god.", explanation: "Isto vrijedi za skrivanje osobe osuđene na zatvor (st. 2.). Pomoć počinitelju terorizma ili genocida: 1–8 god. (st. 3.)." },
      { id: "ydc17x", question: "Što je davanje lažnog iskaza (čl. 305. st. 1.)?", answer: "Svjedok, vještak, prevoditelj ili tumač u postupku pred nadležnim tijelom dade lažni iskaz, nalaz ili mišljenje ili nešto lažno prevede: 6 mj.–5 god.", explanation: "Obuhvaća kazneni, sudski, prekršajni, upravni, javnobilježnički i stegovni postupak te arbitražu." },
      { id: "ydc18x", question: "Posebnosti davanja lažnog iskaza (čl. 305. st. 2.–4.)?", answer: "Stranka (osim okrivljenika) čiji je iskaz temelj konačne odluke: ista kazna. Osuda nedužnog: 1–10 god. Opoziv prije konačne odluke: moguće oslobođenje od kazne.", explanation: "Okrivljenik koji laže ne čini ovo djelo, jer ima pravo braniti se šutnjom i iznošenjem obrane." },
      { id: "ydc19x", question: "Što je nadripisarstvo (čl. 313.)?", answer: "Neovlašteno se baviti pružanjem pravne pomoći uz naplatu; zatvor do šest mjeseci.", explanation: "Najblaže kazneno djelo u ovoj kategoriji. Štiti pravosuđe od neovlaštenih zastupnika." }
    ],
    quiz: [
      { id: "ydq01x", question: "Zlouporabu položaja i ovlasti iz čl. 291. može počiniti:", options: ["službena ili odgovorna osoba","bilo koja punoljetna osoba","samo državni dužnosnik","samo osoba na rukovodećem položaju"], correct: 0 },
      { id: "ydq02x", question: "Zlouporaba položaja i ovlasti uz znatnu imovinsku korist kažnjava se zatvorom:", options: ["do osam godina zatvora","od šest mjeseci do pet godina","od jedne do dvanaest godina","od tri do petnaest godina"], correct: 2 },
      { id: "ydq03x", question: "Mito je prema čl. 87. st. 24. KZ-a:", options: ["samo novčani iznos veći od 132,72 eura, isplaćen u gotovini","svaka nepripadna nagrada ili korist bez obzira na vrijednost","isključivo dar koji je prethodno ugovoren u pisanom obliku","samo korist koja je imovinske naravi i iznad zakonskog praga"], correct: 1 },
      { id: "ydq04x", question: "Primanje mita za radnju koja se ne bi smjela obaviti kažnjava se zatvorom:", options: ["do jedne godine","šest mjeseci do pet godina","jedna do osam godina","jedna do deset godina"], correct: 3 },
      { id: "ydq05x", question: "Službena osoba zatraži mito nakon obavljene radnje, a u vezi s njom. Kazna je:", options: ["do jedne godine zatvora","jedna do osam godina","jedna do deset godina","šest mjeseci do pet godina"], correct: 0 },
      { id: "ydq06x", question: "Davatelj mita koji je mito dao na zahtjev službene osobe i prijavio djelo prije otkrivanja:", options: ["mora se osloboditi kazne","kažnjava se strože od primatelja","može se osloboditi kazne","ne čini kazneno djelo"], correct: 2 },
      { id: "ydq07x", question: "Neprijavljivanje počinjenog djela (čl. 302. st. 1.) odnosi se na djelo za koje je propisan zatvor:", options: ["od pet godina ili teža kazna","od deset godina ili teža kazna","od tri godine ili teža kazna","od dvadeset godina ili teža kazna"], correct: 1 },
      { id: "ydq08x", question: "Neprijavljivanje pripremanja djela za koje je propisan dugotrajni zatvor kažnjava se:", options: ["do jedne godine zatvora","do dvije godine zatvora","šest mjeseci do tri godine","do tri godine zatvora"], correct: 3 },
      { id: "ydq09x", question: "Neprijavljivanje počinjenog djela NIJE kažnjivo kad ga ostvari:", options: ["vjerski ispovjednik ili osoba dužna čuvati tajnu","poslodavac kojem je počinitelj povjerio svoj postupak","kolega počinitelja koji je djelo osobno primijetio","prijatelj počinitelja koji ga je prethodno savjetovao"], correct: 0 },
      { id: "ydq10x", question: "Počinitelj koji je dao lažni iskaz dobrovoljno ga opozove prije konačne odluke. Posljedica:", options: ["obvezno oslobođenje od kazne","moguće oslobođenje od kazne","uvijek obvezno blaža kazna","nema utjecaja na kažnjivost"], correct: 1 },
      { id: "ydq11x", question: "Lažni iskaz zbog kojeg je osuđen nedužni okrivljenik kažnjava se zatvorom:", options: ["od tri do petnaest godina","od šest mjeseci do pet godina","od jedne do deset godina","najmanje pet godina zatvora"], correct: 2 },
      { id: "ydq12x", question: "Nadripisarstvo (čl. 313.) kažnjava se zatvorom:", options: ["do tri godine zatvora","do jedne godine zatvora","do dvije godine zatvora","do šest mjeseci zatvora"], correct: 3 },
      { id: "ydq13x", question: "Pomoć počinitelju (čl. 303.) odnosi se na djelo za koje je propisan zatvor:", options: ["do tri godine","od deset godina ili teža kazna","od pet godina ili teža kazna","od jedne godine ili teža kazna"], correct: 2 }
    ],
    fillBlanks: [
      { id: "ydf01x", sentence: "Svaka nepripadna nagrada, dar ili druga korist, bez obzira na vrijednost, naziva se _______.", answer: "mito", hint: "Čl. 87. st. 24." },
      { id: "ydf02x", sentence: "Fizička osoba koja vodi poslove pravne osobe zakonski se naziva _______ osoba.", answer: "odgovorna", hint: "Uz službenu osobu, drugi krug počinitelja u čl. 291." },
      { id: "ydf03x", sentence: "Neprijavljivanje počinjenog djela kažnjivo je kad je za djelo propisan zatvor od _______ godina ili teža kazna.", answer: "deset", hint: "Strože od praga za neprijavljivanje pripremanja." },
      { id: "ydf04x", sentence: "Nadripisarstvo se kažnjava zatvorom do _______ mjeseci.", answer: "šest", hint: "Najblaža kazna u ovoj kategoriji." },
      { id: "ydf05x", sentence: "Mito zatraženo ili primljeno nakon radnje, a u vezi s njom, kažnjava se zatvorom do _______ godine.", answer: "jedne", hint: "Najblaži oblik primanja mita." },
      { id: "ydf06x", sentence: "Davatelj mita koji je prijavio djelo prije otkrivanja može se _______ kazne.", answer: "osloboditi", hint: "Fakultativna posljedica, ne obvezna." },
      { id: "ydf07x", sentence: "Neprijavljivanje pripremanja kažnjivo je samo ako je djelo naknadno pokušano ili _______.", answer: "počinjeno", hint: "Ostvareno u cijelosti." },
      { id: "ydf08x", sentence: "Kod davanja mita kažnjivo je ponuditi, dati ili _______ mito službenoj osobi.", answer: "obećati", hint: "Radnja koja prethodi samoj predaji." }
    ],
    learn: {
      id: "ydl01x",
      title: "Posebni dio: službena dužnost i pravosuđe",
      content: `<h3>Temeljni pojmovi (čl. 87. KZ-a)</h3>
<p>Djela protiv službene dužnosti (glava XXVIII.) pretežno čine osobe s posebnim svojstvom, pa je ključno razumjeti dva zakonska pojma:</p>
<ul>
  <li><strong>službena osoba</strong> (<em>čl. 87. st. 3.</em>): državni dužnosnik ili službenik, dužnosnik ili službenik u jedinici lokalne i područne (regionalne) samouprave, nositelj pravosudne dužnosti, sudac porotnik, član Državnog sudbenog vijeća ili Državnoodvjetničkog vijeća, arbitar, javni bilježnik te stručni radnik u socijalnoj skrbi, odgoju i obrazovanju. Službenom se osobom smatra i osoba koja obavlja dužnosti povjerene u Europskoj uniji, stranoj državi, međunarodnoj organizaciji ili međunarodnom sudu,</li>
  <li><strong>odgovorna osoba</strong> (<em>čl. 87. st. 6.</em>): fizička osoba koja vodi poslove pravne osobe ili joj je <em>izričito ili stvarno</em> povjereno obavljanje poslova iz područja djelovanja pravne osobe ili državnih tijela.</li>
</ul>
<p><strong>Mito</strong> je svaka nepripadna nagrada, dar ili druga <strong>imovinska ili neimovinska</strong> korist <strong>bez obzira na vrijednost</strong> (<em>čl. 87. st. 24.</em>). Prag znatnosti za imovinsku korist i štetu je <strong>7963,37 eura</strong> (<em>st. 29.</em>).</p>

<h3>Zlouporaba položaja i ovlasti (čl. 291.)</h3>
<p><strong>Biće:</strong> službena ili odgovorna osoba koja <strong>iskoristi svoj položaj ili ovlast</strong>, <strong>prekorači granice ovlasti</strong> ili <strong>ne obavi dužnost</strong>, pa time sebi ili drugoj osobi pribavi korist ili drugome prouzroči štetu. Kazna: <strong>šest mjeseci do pet godina</strong>.</p>
<p>Ako je pribavljena <strong>znatna imovinska korist</strong> ili prouzročena <strong>znatna šteta</strong>, kazna je <strong>jedna do dvanaest godina</strong> (st. 2.). Djelo je <em>delictum proprium</em>: može ga počiniti samo osoba s tim svojstvom, a radnja ima tri oblika (iskorištavanje, prekoračenje, neobavljanje).</p>

<h3>Primanje mita (čl. 293.)</h3>
<p>Počinitelj je <strong>službena ili odgovorna osoba</strong> koja <strong>zahtijeva ili primi mito</strong> ili <strong>prihvati ponudu ili obećanje mita</strong> za sebe ili drugoga. Kazna ovisi o tome za što se mito prima:</p>
<table>
  <tr><th>Oblik</th><th>Za što se prima mito</th><th>Kazna</th></tr>
  <tr><td>st. 1.</td><td>da obavi radnju koja se <strong>ne bi smjela</strong> obaviti ili da ne obavi radnju koja se <strong>morala</strong> obaviti</td><td>1 – 10 god.</td></tr>
  <tr><td>st. 2.</td><td>da obavi radnju koja se <strong>morala</strong> obaviti ili da ne obavi onu koja se <strong>ne bi smjela</strong> obaviti</td><td>1 – 8 god.</td></tr>
  <tr><td>st. 3.</td><td>mito traženo ili primljeno <strong>nakon</strong> (ne)obavljanja radnje, a u vezi s njom</td><td>do 1 god.</td></tr>
</table>
<p>Radnja može biti <em>unutar ili izvan granica ovlasti</em>. Prema st. 4. službenom se osobom smatra i <strong>strani javni službenik</strong> (osoba u službi EU, strane države ili međunarodne javne organizacije).</p>

<h3>Davanje mita (čl. 294.)</h3>
<p>Tko službenoj ili odgovornoj osobi <strong>ponudi, dade ili obeća</strong> mito, ili <strong>posreduje</strong> pri takvom podmićivanju, kaznit će se:</p>
<ul>
  <li>za radnju koju službena osoba ne bi smjela obaviti (ili neobavljanje one koju bi morala): <strong>jedna do osam godina</strong> (st. 1.),</li>
  <li>za radnju koju bi morala obaviti (ili neobavljanje nedopuštene): <strong>šest mjeseci do pet godina</strong> (st. 2.).</li>
</ul>
<p>I ovdje se strani javni službenik izjednačuje sa službenom osobom (st. 3.). Posebnost: tko je mito <strong>dao na zahtjev</strong> službene ili odgovorne osobe i djelo <strong>prijavio prije otkrivanja</strong> ili prije saznanja da je otkriveno, <strong>može se osloboditi kazne</strong> (st. 4.). Primatelj i davatelj mita odgovaraju za <em>dva samostalna</em> djela.</p>

<h3>Neprijavljivanje (čl. 301. i 302.)</h3>
<p><strong>Neprijavljivanje pripremanja kaznenog djela (čl. 301.):</strong> tko zna da se priprema djelo za koje je propisana kazna zatvora <strong>pet godina ili teža kazna</strong> i to ne prijavi dok je još moguće spriječiti, a djelo bude pokušano ili počinjeno, kaznit će se <strong>do jedne godine</strong>. Ako je propisan <strong>dugotrajni zatvor</strong>: <strong>do tri godine</strong> (st. 2.).</p>
<p><strong>Neprijavljivanje počinjenog kaznenog djela (čl. 302.):</strong> tko zna da je počinjeno djelo za koje je propisana kazna zatvora <strong>deset godina ili teža kazna</strong> pa to ne prijavi, iako zna da bi prijava omogućila ili znatno olakšala otkrivanje djela ili počinitelja, kaznit će se <strong>do tri godine</strong>. Istom se kaznom kažnjava <strong>službena ili odgovorna osoba</strong> koja ne prijavi djelo za koje je saznala obavljajući dužnost, ako pokretanje postupka nije prepušteno privatnoj tužbi ili progonu po prijedlogu (st. 2.). Kazna ne smije biti stroža od one za neprijavljeno djelo (st. 3.).</p>
<p><strong>Tko se ne kažnjava:</strong> osoba koja je u braku ili izvanbračnoj, životnoj ili neformalnoj životnoj zajednici s osobom koja priprema ili je počinila djelo, te srodnik po krvi u ravnoj lozi, brat ili sestra, posvojitelj i posvojenik. ⚠️ Iznimka su djela <strong>na štetu djeteta</strong>. Kod čl. 302. ne kažnjava se ni <strong>vjerski ispovjednik</strong> ni osoba koja je prema zakonu dužna čuvati tajnu (st. 5.).</p>

<h3>Pomoć počinitelju nakon počinjenja kaznenog djela (čl. 303.)</h3>
<p>Tko <strong>krije ili zbrinjava</strong> počinitelja djela za koje je propisana kazna zatvora od <strong>pet godina ili teža kazna</strong>, ili mu <strong>prikrivanjem sredstava, tragova ili predmeta</strong> kaznenog djela ili na drugi način pomaže da ne bude otkriven ili uhićen, kaznit će se <strong>šest mjeseci do pet godina</strong> (st. 1.). Isto vrijedi za skrivanje osobe osuđene na zatvor ili onemogućavanje izvršenja kazne (st. 2.). Pomoć u korist počinitelja genocida, zločina agresije, zločina protiv čovječnosti, ratnog zločina ili terorizma (čl. 88.–91., 97.): <strong>jedna do osam godina</strong> (st. 3.). Bliski odnos s osobom kojoj se pomaže isključuje kažnjivost (st. 5.).</p>

<h3>Davanje lažnog iskaza (čl. 305.)</h3>
<p><strong>Svjedok, vještak, prevoditelj ili tumač</strong> koji u kaznenom, sudskom, prekršajnom, upravnom, javnobilježničkom ili stegovnom postupku (te pred međunarodnim sudom ili arbitražom) dade <strong>lažni iskaz, nalaz ili mišljenje</strong> ili nešto lažno prevede, kaznit će se <strong>šest mjeseci do pet godina</strong> (st. 1.).</p>
<ul>
  <li><strong>stranka</strong> u postupku (osim okrivljenika) koja dade lažni iskaz, ako se na njemu temelji konačna odluka: ista kazna (st. 2.),</li>
  <li>prouzročena <strong>osuda nedužnog okrivljenika</strong> ili druge osobito teške posljedice: <strong>jedna do deset godina</strong> (st. 3.),</li>
  <li>počinitelj koji <strong>dobrovoljno opozove</strong> iskaz prije konačne odluke <strong>može se osloboditi kazne</strong> (st. 4.).</li>
</ul>

<h3>Nadripisarstvo (čl. 313.)</h3>
<p>Tko se <strong>neovlašteno bavi pružanjem pravne pomoći uz naplatu</strong>, kaznit će se zatvorom <strong>do šest mjeseci</strong>. To je najblaže djelo u ovoj kategoriji; zaštićeno dobro je uredno pružanje pravne pomoći.</p>

<h3>Sažetak kazni</h3>
<table>
  <tr><th>Djelo</th><th>Osnovni oblik</th><th>Ostali oblici</th></tr>
  <tr><td>zlouporaba položaja i ovlasti (291.)</td><td>6 mj. – 5 god.</td><td>1 – 12 god. (znatna korist ili šteta)</td></tr>
  <tr><td>primanje mita (293.)</td><td>1 – 10 god.</td><td>st. 2.: 1 – 8 god.; st. 3.: do 1 god.</td></tr>
  <tr><td>davanje mita (294.)</td><td>1 – 8 god.</td><td>st. 2.: 6 mj. – 5 god.</td></tr>
  <tr><td>neprijavljivanje pripremanja (301.)</td><td>do 1 god.</td><td>do 3 god. (dugotrajni zatvor)</td></tr>
  <tr><td>neprijavljivanje počinjenog djela (302.)</td><td>do 3 god.</td><td>službena osoba (st. 2.): do 3 god.</td></tr>
  <tr><td>pomoć počinitelju (303.)</td><td>6 mj. – 5 god.</td><td>1 – 8 god. (teška djela)</td></tr>
  <tr><td>lažni iskaz (305.)</td><td>6 mj. – 5 god.</td><td>1 – 10 god. (osuda nedužnog)</td></tr>
  <tr><td>nadripisarstvo (313.)</td><td>do 6 mj.</td><td>nema</td></tr>
</table>`
    }
  }
};

if (typeof window !== 'undefined') window.kpPfriM2 = kpPfriM2;
if (typeof module !== 'undefined' && module.exports) module.exports = kpPfriM2;
