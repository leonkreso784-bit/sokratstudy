// Opći dio građanskog prava i obvezno pravo (PFRI) — Međuispit
// Granica iz izvedbenog plana: Klarić/Vedriš 3–182, 377–491, 557–566 + Slakoper 218–240 (zastara).
// Plan i izvori: docs/subjects/CIVIL_OBLIGATIONS_PLAN.md
// ⚠️ Obvezno pravo se piše PROTIV ZOO-a (pročišćeni tekst, NN 69/26) — gdje postoji broj članka, navodi se.

const ogpPfriM1 = {
  pojamIzvori: {
    id: "a1cat0",
    name: "Pojam, izvori i načela građanskog prava",
    icon: "fa-landmark",
    color: "#0369a1",
    flashcards: [
      { id: "a1c001", question: "Što je objektivno pravo?", answer: "Skup pravnih normi (pravila) koji postoji neovisno o tome pripada li nekoj osobi određeno konkretno pravo.", explanation: "Dijeli se na materijalno i postupovno (formalno) pravo. Ovdje se misli na unutarnje pravo jedne države, ne na međunarodno javno pravo." },
      { id: "a1c002", question: "Što je subjektivno pravo?", answer: "Određena pravna ovlast koja pripada konkretnoj osobi, npr. kupčevo pravo da od prodavatelja zahtijeva predaju stvari.", explanation: "Izraz \"pravo\" ima dva značenja: skup normi (objektivno) i ovlast osobe (subjektivno)." },
      { id: "a1c003", question: "Kako objektivno pravo djeluje s obzirom na područje i osobe?", answer: "Teritorijalno: vrijedi na području države koja norme priznaje pravnima. Iznimke su međunarodno javno pravo, imuniteti i državljani u inozemstvu.", explanation: "Za razliku od pravila matematike ili fizike, pravne norme nisu univerzalne." },
      { id: "a1c004", question: "Kada zakon redovito počinje vrijediti?", answer: "Osmi dan nakon objave u Narodnim novinama (vacatio legis); iznimno duže, ako je tako određeno samim propisom.", explanation: "Ustav traži da zakon stupa na snagu najranije osmi dan od objave, osim zbog osobito opravdanih razloga." },
      { id: "a1c005", question: "Može li zakon djelovati unatrag (retroaktivno)?", answer: "U pravilu ne; iznimno samo pojedine odredbe zakona i uz posebno opravdane razloge. Za sudove je zabrana apsolutna.", explanation: "Retroaktivno mogu djelovati samo zakoni (ne podzakonski akti), i to samo pojedine njihove odredbe, koje zakon izrijekom navodi." },
      { id: "a1c006", question: "Što su izvori prava u formalnom smislu i kako se dijele?", answer: "Pojavni oblici u kojima se javljaju pravna pravila; dijele se na državne (heteronomne) i društvene (autonomne) izvore.", explanation: "Izvor prava nije temelj (titulus) subjektivnog prava, nego izvor objektivnog prava. Društveni izvori ovise o državnima i ne smiju biti protivni prisilnim normama." },
      { id: "a1c007", question: "Kakav je redoslijed propisa po hijerarhiji?", answer: "Ustav, potvrđeni međunarodni ugovori (po snazi iznad zakona), zakoni i podzakonski akti. Niži propis mora biti u skladu s višim.", explanation: "Sudovi ne primjenjuju podzakonski akt koji smatraju suprotnim zakonu, nego izravno zakon." },
      { id: "a1c008", question: "Koji je temeljni propis hrvatskog obveznog prava?", answer: "Zakon o obveznim odnosima (ZOO); njegove odredbe o ravnopravnosti, stranačkoj autonomiji i imovinskoj sankciji vrijede za cijelo privatno pravo.", explanation: "ZOO se primjenjuje i na pravne poslove i obvezne odnose u drugim područjima privatnog prava (čl. 14. st. 3.)." },
      { id: "a1c009", question: "Što je pravni običaj i koja dva elementa mora imati?", answer: "Običaj s učestalom praksom (materijalni element) i uvjerenjem da je to opće obvezatno pravilo (opinio iuris, psihološki element).", explanation: "Običaj je izvor prava za pojedinačne odluke samo ako propis upućuje na njegovu primjenu." },
      { id: "a1c010", question: "Što se primjenjuje među trgovcima prije dispozitivnih odredaba ZOO-a (čl. 12.)?", answer: "Najprije praksa koju su trgovci međusobno razvili, zatim trgovački običaji; oboje i ako su suprotni dispozitivnom propisu.", explanation: "Praksa između određenih stranaka nije isto što i trgovački običaj, koji je opći u gospodarskoj grani." },
      { id: "a1c011", question: "Kada se primjenjuju običaji među netrgovcima (čl. 12. st. 4.)?", answer: "Samo ako je njihova primjena ugovorena ili zakonom propisana; tada imaju prednost pred odredbama ZOO-a.", explanation: "Ako običaj ne postoji, primjenjuje se odredba ZOO-a." },
      { id: "a1c012", question: "Je li pravičnost izvor prava?", answer: "Ne; subjektivno je mjerilo pa nije oblik pravnih pravila, ali je iznimno pravni temelj pojedinačne odluke kad to zakon predviđa.", explanation: "Primjer: pravična naknada neimovinske štete (čl. 346. st. 1.). Arbitraža prema pravičnosti odlučuje samo uz izričitu ovlast stranaka." },
      { id: "a1c013", question: "Zašto se sudska praksa i pravna znanost ubrajaju među izvore?", answer: "Nisu neposredan izvor jer sudovi sude na temelju Ustava i zakona, ali pomažu pravnom kvalificiranju činjeničnog stanja.", explanation: "Kvalificiranje je supsumiranje utvrđenog stanja pod opću normu." },
      { id: "a1c014", question: "Što su opći uvjeti ugovora (čl. 295. st. 1.)?", answer: "Ugovorne odredbe sastavljene za veći broj ugovora koje jedna strana (sastavljač) predlaže drugoj, u tipskom ugovoru ili pozivanjem na njih.", explanation: "Dopunjuju posebne pogodbe; u slučaju neslaganja vrijede posebne pogodbe (st. 2. i 3.). Moraju se objaviti na uobičajen način, ali neobjava ne isključuje primjenu." },
      { id: "a1c015", question: "Kada opći uvjeti obvezuju drugu stranu (čl. 295. st. 5.)?", answer: "Ako su joj bili poznati ili su joj morali biti poznati u vrijeme sklapanja ugovora; nije nužna suglasnost baš o njima.", explanation: "Neznanje koje proizlazi iz propuštanja dužne pozornosti ne štiti drugu stranu." },
      { id: "a1c016", question: "Kada su odredbe općih uvjeta ništetne (čl. 296.)?", answer: "Kad protivno savjesnosti i poštenju prouzroče očiglednu neravnopravnost na štetu suugovaratelja ili ugrožavaju svrhu ugovora.", explanation: "Iznimke: odredbe preuzete iz propisa, one o kojima se pojedinačno pregovaralo te jasne odredbe o predmetu i cijeni." },
      { id: "a1c017", question: "Koja su četiri načela privatnog prava?", answer: "Ravnopravnost strana, stranačka autonomija, imovinska sankcija i prometnost (prenosivost) prava.", explanation: "Prva dva proizlaze iz ZOO-a i vrijede za cijelo privatno pravo." },
      { id: "a1c018", question: "Što znači načelo ravnopravnosti strana (čl. 3.)?", answer: "Odnos je koordinacije, a ne nadređenosti i podređenosti kao u javnom pravu; pravo ipak štiti faktički slabiju stranu.", explanation: "Instituti: zelenaški ugovor (čl. 329.), očiti nerazmjer činidaba (čl. 375.), nejasne odredbe tumače se protiv sastavljača (čl. 320.)." },
      { id: "a1c019", question: "Što je načelo stranačke autonomije i koje su mu granice (čl. 2.)?", answer: "Sloboda uređivanja obveznih odnosa, ali ne suprotno Ustavu, prisilnim propisima i moralu društva (javni poredak).", explanation: "Ostvaruje se kroz dispozitivnost odredaba (čl. 11.). Iznimke: obveza sklapanja ugovora, propisani sadržaj i propisana forma." },
      { id: "a1c020", question: "Što znači načelo imovinske sankcije (čl. 65. st. 2.)?", answer: "Sankcije u privatnom pravu pogađaju imovinu, a ne osobna prava; dužnik odgovara cjelokupnom svojom imovinom.", explanation: "Iznimka: zatvor pri ovrsi, ukupno najviše 6 mjeseci. Načelo prometnosti ne vrijedi za osobna prava." }
    ],
    quiz: [
      { id: "a1q001", question: "Objektivno pravo je:", options: ["pravna ovlast određene osobe da od druge osobe zahtijeva neku određenu činidbu","skup pravnih normi koji postoji neovisno o tome pripada li nekome određeno pravo","skup svih sudskih presuda koje su donesene u istoj pravnoj stvari i vrsti spora","pravo koje se primjenjuje isključivo u odnosima među trgovcima i pravnim osobama"], correct: 1 },
      { id: "a1q002", question: "Zakon redovito počinje vrijediti:", options: ["osmoga dana od objave u Narodnim novinama","na dan objave u Narodnim novinama bez ikakvog roka","petnaestoga dana od donošenja u parlamentu države","prvoga dana sljedeće kalendarske godine nakon objave"], correct: 0 },
      { id: "a1q003", question: "Povratno djelovanje zakona dopušteno je:", options: ["uvijek kad je novi propis povoljniji za jednu ugovornu stranu u sporu","za sve odredbe zakona ako je tako određeno uredbom vlade države","iznimno, za pojedine odredbe zakona iz posebno opravdanih razloga","kad to u konkretnom sporu prema pravičnosti odluči nadležni sud"], correct: 2 },
      { id: "a1q004", question: "Valjano potvrđeni i objavljeni međunarodni ugovori po pravnoj snazi stoje:", options: ["ispod zakona, a iznad uredbi i pravilnika ministarstava","u rangu zakona, pa vrijedi pravilo kasnijeg propisa","ispod Ustava, ali samo ako ih potvrdi nadležni sud","iznad zakona, a ispod Ustava"], correct: 3 },
      { id: "a1q005", question: "U obveznim odnosima među netrgovcima običaji se primjenjuju:", options: ["samo ako je primjena ugovorena ili zakonom propisana","uvijek, čak i bez ugovaranja, kao dispozitivni propis ZOO-a","samo ako ih je prethodno potvrdila ustaljena sudska praksa","samo ako su zapisani u pravilniku nadležne strukovne komore"], correct: 0 },
      { id: "a1q006", question: "Redoslijed primjene među trgovcima (čl. 12.) je:", options: ["dispozitivne odredbe ZOO-a, praksa među strankama, trgovački običaji","praksa među strankama, trgovački običaji, dispozitivne odredbe ZOO-a","trgovački običaji, dispozitivne odredbe ZOO-a, praksa među strankama","dispozitivne odredbe ZOO-a, trgovački običaji, praksa među strankama"], correct: 1 },
      { id: "a1q007", question: "Pravni običaj traži:", options: ["samo pisani zapis običaja u registru nadležne strukovne komore","odluku vrhovnog suda kojom se taj običaj izričito potvrđuje","ugovor svih sudionika o njegovoj primjeni na konkretan pravni posao","učestalu praksu i uvjerenje da je riječ o obvezatnom pravilu"], correct: 3 },
      { id: "a1q008", question: "Sudska praksa u odnosu na izvore prava je:", options: ["neposredan izvor prava na kojem se temelji svaka sudska presuda","izvor prava koji vrijedi samo u trgovačkim sporovima među trgovcima","pomoć pri kvalificiranju stanja, ali ne neposredan izvor prava","izvor prava čim ga potvrdi Ustavni sud u svojoj odluci o tome"], correct: 2 },
      { id: "a1q009", question: "Opći uvjeti ugovora obvezuju drugu stranu ako su joj:", options: ["prethodno odobreni od suda u posebnom izvanparničnom postupku","bili poznati ili su joj morali biti poznati pri sklapanju","objavljeni u Narodnim novinama prije sklapanja samog ugovora","izričito potpisani na zasebnom listu papira uz ugovorni tekst"], correct: 1 },
      { id: "a1q010", question: "Načelo imovinske sankcije znači da:", options: ["dužnik odgovara imovinom, a ne osobnim pravima","dužnik odgovara samo onim dijelom imovine koji odredi ugovor","dužnik odgovara osobno, uključujući slobodu, za svaki dug","vjerovnik smije samovlasno zaplijeniti dužnikovu imovinu"], correct: 0 },
      { id: "a1q011", question: "Načelo prometnosti prava ne odnosi se na:", options: ["tražbine koje se mogu ustupiti drugoj osobi","imovinska prava koja se u pravilu nasljeđuju","osobna prava (prava osobnosti)","vlasništvo pokretnina i nekretnina u prometu"], correct: 2 },
      { id: "a1q012", question: "Ravnopravnost sudionika privatnopravnog odnosa znači:", options: ["odnos koordinacije, a ne nadređenosti i podređenosti","da obje strane uvijek imaju jednako jaku pregovaračku moć","da sud ne smije štititi faktički slabiju stranu u ugovoru","da obje strane moraju snositi jednak dio svake nastale štete"], correct: 0 }
    ],
    fillBlanks: [
      { id: "a1f001", sentence: "Objektivno pravo dijelimo na materijalno i _______ (formalno) pravo.", answer: "postupovno", hint: "Uređuje način ostvarivanja prava pred tijelima." },
      { id: "a1f002", sentence: "Zakon redovito počinje vrijediti _______ dan od dana objave u Narodnim novinama.", answer: "osmi", hint: "Razdoblje između objave i stupanja na snagu (vacatio legis)." },
      { id: "a1f003", sentence: "Običaj je pravni običaj ako postoji uvjerenje o obvezatnosti, tzv. opinio _______.", answer: "iuris", hint: "Latinski izraz za psihološki element običaja." },
      { id: "a1f004", sentence: "Trgovački običaji i praksa primjenjuju se i ako su suprotni _______ propisu (čl. 12. st. 3.).", answer: "dispozitivnom", hint: "Suprotno od prisilnog." },
      { id: "a1f005", sentence: "Odredbe općih uvjeta koje prouzroče očiglednu neravnopravnost su _______ (čl. 296.).", answer: "ništetne", hint: "Najteža građanskopravna sankcija." },
      { id: "a1f006", sentence: "Za ispunjenje obveze dužnik odgovara cjelokupnom svojom _______ (čl. 65. st. 2.).", answer: "imovinom", hint: "Ne osobnim pravima." },
      { id: "a1f007", sentence: "Ravnopravnost strana je odnos _______, za razliku od odnosa u javnom pravu.", answer: "koordinacije", hint: "Strane nisu u odnosu nadređenosti." }
    ],
    learn: {
      id: "a1l001",
      title: "Pojam, izvori i načela građanskog prava",
      content: `<h3>Objektivno i subjektivno pravo</h3>
<p>Riječ <em>pravo</em> ima barem dva značenja. U <strong>objektivnom smislu</strong> to je skup pravnih normi (pravila) koji postoji neovisno o tome pripada li nekoj osobi neko određeno pravo; primjerice, hrvatsko pravo trgovačkih društava. U <strong>subjektivnom smislu</strong> to je konkretna pravna ovlast koja pripada određenoj osobi; primjerice, kupac ima pravo od prodavatelja zahtijevati predaju ugovorenog predmeta. Ovdje se pod objektivnim pravom misli na <strong>unutarnje pravo</strong> jedne države, ne na međunarodno javno pravo, koje uređuje odnose među državama.</p>
<p>Objektivno se pravo dijeli na <strong>materijalno</strong> (sadržajna prava i dužnosti) i <strong>postupovno</strong> (formalno; način ostvarivanja prava pred tijelima).</p>

<h3>Djelovanje prava u prostoru i vremenu</h3>
<p>Pravna pravila nisu univerzalna kao pravila matematike: imaju značaj pravnih normi samo na području države koja im je dala to svojstvo, dakle djeluju <strong>teritorijalno</strong>. Iznimke su: (1) norme međunarodnog javnog prava, (2) osobe koje uživaju <strong>imunitet</strong> i (3) <strong>državljani</strong> koji se nalaze u drugoj državi, na koje se mogu primjenjivati norme države čiji su državljani.</p>
<p>U vremenu pravila imaju <strong>početak, trajanje i prestanak</strong>. Propisi se objavljuju u Narodnim novinama i redovito počinju vrijediti <strong>osmi dan od objave</strong> (<em>vacatio legis</em>); Ustav traži da zakon stupa na snagu najranije osmi dan od objave, osim ako je zbog osobito opravdanih razloga drukčije određeno. Kod prestanka razlikujemo <strong>privremena</strong> pravila (samo određuju do kada vrijede) i <strong>trajna</strong> pravila, koja vrijede dok ne budu stavljena izvan snage. To se događa <strong>formalno</strong> (novi propis barem jednakog ranga izričito ukida stari) ili <strong>stvarno</strong> (novi propis istog ranga drukčije uređuje istu građu, pa se oba ne mogu primijeniti usporedno). Kad prestane vrijediti zakon, prestaju i provedbeni podzakonski akti donijeti na temelju njega.</p>
<p><strong>Retroaktivnost</strong> je zabranjena: zakoni i drugi propisi ne mogu imati povratno djelovanje, a samo iznimno i uz posebno opravdane razloge <em>pojedine odredbe zakona</em> mogu djelovati unatrag. Zakonodavac bi trebao izrijekom odrediti koje odredbe to čine. Za <strong>sudove</strong> je zabrana povratne primjene apsolutna, dok je za zakonodavca relativna. Ako Ustavni sud ukine zakonske odredbe bez određenog roka, one prestaju vrijediti tek nakon objave odluke u Narodnim novinama.</p>

<h3>Izvori prava</h3>
<p>Pod <strong>izvorima prava</strong> ovdje razumijemo <em>formalne (vanjske) izvore</em>: pojavne oblike u kojima se javljaju pravna pravila. To su izvori <em>objektivnog</em> prava, a ne temelji (<em>titulus iuris</em>) pojedinog subjektivnog prava. Prema donositelju dijele se na <strong>državne</strong> (stvaratelj norme nije njezin primatelj, pa je pravilo <em>heteronomno</em>) i <strong>društvene</strong> (stvaratelj je ujedno i primatelj, pa je pravilo <em>autonomno</em>). Društveni izvori redovito ovise o državnima: moraju biti u skladu s prisilnim državnim normama. Sudovi sude na temelju Ustava i zakona, a drugi izvori mogu biti temelj odluke samo ako to Ustav i zakoni dopuštaju.</p>

<h3>Propisi i njihova hijerarhija</h3>
<p>Propisi su opći pravni akti koji svoju obvezujuću snagu crpe iz državne vlasti. Redoslijed po snazi: <strong>Ustav</strong>, <strong>potvrđeni međunarodni ugovori</strong>, <strong>zakoni</strong>, <strong>podzakonski akti</strong>. Hijerarhijski niži propis mora biti u skladu s višim.</p>
<ul>
  <li><strong>Ustav</strong> je najviši i najopćenitiji propis. Njegove su odredbe dio granica slobode uređenja obveznih odnosa (prekoračenje vodi <em>ništetnosti</em>, čl. 2. i 322. st. 1. ZOO), a iz odredaba o osobnim slobodama proizlaze prava osobnosti.</li>
  <li><strong>Međunarodni ugovori</strong> (valjano sklopljeni, potvrđeni i objavljeni) dio su unutarnjeg pravnog poretka i po pravnoj su snazi <strong>iznad zakona</strong>; njihovo je polje primjene u pravilu uže, pa se odnose kao posebno prema općem.</li>
  <li><strong>Zakoni</strong> su najvažniji izvor prava. Temeljni su: Zakon o obveznim odnosima, Zakon o vlasništvu i drugim stvarnim pravima te Zakon o nasljeđivanju. Zakoni nikad ne pokrivaju sve, pa postoje <em>pravne praznine</em>.</li>
  <li><strong>Podzakonski akti</strong> (uredbe, pravilnici, odluke, naredbe) provedbeni su propisi koje na temelju zakonske ovlasti donose izvršna tijela. Sud ne primjenjuje podzakonski akt koji smatra suprotnim zakonu, nego izravno zakon.</li>
</ul>

<h3>Običaji i praksa</h3>
<p>Običaj je izvor prava samo ako propis upućuje na njegovu primjenu, i to mora biti <strong>pravni običaj</strong> koji ima dva elementa: <strong>učestalost</strong> prakse (materijalni element) i <strong>uvjerenje o obvezatnosti</strong>, <em>opinio iuris</em> (psihološki element).</p>
<p>ZOO (<em>čl. 12.</em>) razlikuje dvije skupine odnosa:</p>
<ul>
  <li><strong>Među trgovcima</strong> primjenjuju se: (1) praksa koju su trgovci međusobno razvili, (2) trgovački običaji (pisani i nepisani), i to ugovoreni ili oni koje trgovci redovito primjenjuju ako ih nisu izrijekom ili prešutno isključili, te (3) tek zatim dispozitivne odredbe ZOO-a. Praksa i običaji primjenjuju se i ako su <strong>suprotni dispozitivnom propisu</strong>.</li>
  <li><strong>Među ostalim sudionicima</strong> (netrgovcima) običaji se primjenjuju samo ako je primjena <strong>ugovorena ili zakonom propisana</strong>. Tada imaju prednost pred ZOO-om, a ako običaj ne postoji, primjenjuje se odredba ZOO-a.</li>
</ul>
<p>Praksa razvijena između određenih stranaka nije trgovački običaj jer nije opća ni općeprihvaćena u gospodarskoj grani. I arbitražni sudovi pri odlučivanju uzimaju u obzir mjerodavne običaje.</p>

<h3>Pravičnost, sudska praksa i pravna znanost</h3>
<p><strong>Pravičnost</strong> je subjektivno mjerilo, nije oblik pravnih pravila pa nije izvor općih pravila. Ipak, u zakonom predviđenim slučajevima ona je <em>pravni temelj pojedinačne odluke</em>; primjerice pravična naknada neimovinske štete (<em>čl. 346. st. 1.</em>) ili pravična izmjena ugovora kao prigovor zahtjevu za raskid (<em>čl. 369. st. 4.</em>). Mjerila pravičnosti u ZOO-u često su objektivizirana (npr. pravična naknada nalogoprimatelju prema uloženom trudu). Arbitraža odlučuje prema pravičnosti samo ako su joj stranke dale izričitu ovlast.</p>
<p><strong>Sudska praksa i pravna znanost</strong> nisu neposredan izvor pravila jer sudovi sude na temelju Ustava i zakona, ali pomažu pri <em>pravnom kvalificiranju</em> činjeničnog stanja (supsumiranju pod opću normu). Svoje mjesto među izvorima nalaze zbog stvarnog utjecaja na odluke i razvoj prava.</p>

<h3>Opći uvjeti ugovora (poslovanja)</h3>
<p><em>Čl. 295.</em> ZOO-a: opći uvjeti ugovora su ugovorne odredbe sastavljene za veći broj ugovora koje jedna strana (sastavljač) predlaže drugoj, bilo da su sadržani u tipskom ugovoru ili se ugovor na njih poziva. Oni nisu izvor cijelog obveznog prava, nego samo <em>ugovornog</em>. Pravila:</p>
<ul>
  <li>dopunjuju posebne pogodbe i u pravilu obvezuju kao i one; u slučaju neslaganja <strong>vrijede posebne pogodbe</strong> (st. 2. i 3.);</li>
  <li>moraju se objaviti na uobičajeni način, ali ZOO ne propisuje sankciju za neobjavu (st. 4.);</li>
  <li>obvezuju drugu stranu ako su joj <strong>bili poznati ili su joj morali biti poznati</strong> u času sklapanja ugovora (st. 5.). Zato ne treba posebna suglasnost volje o njima.</li>
</ul>
<p><em>Čl. 296.</em>: <strong>ništetne</strong> su odredbe koje, suprotno savjesnosti i poštenju, prouzroče očiglednu neravnopravnost na štetu suugovaratelja sastavljača ili ugrožavaju svrhu ugovora, čak i ako je opće uvjete odobrilo nadležno tijelo. Ne primjenjuje se na odredbe preuzete iz važećih propisa, na one o kojima se pojedinačno pregovaralo i na jasne odredbe o predmetu i cijeni.</p>

<h3>Načela privatnog prava</h3>
<p>Četiri su načela: <strong>ravnopravnost strana</strong>, <strong>stranačka autonomija</strong>, <strong>imovinska sankcija</strong> i <strong>prometnost (prenosivost) prava</strong>.</p>
<ul>
  <li><strong>Ravnopravnost</strong> (<em>čl. 3.</em>): strane su u odnosu koordinacije, ne nadređenosti. Pravo ipak vodi računa o faktičnoj nejednakosti: zelenaški ugovor (ništetan, čl. 329.), očiti nerazmjer činidaba (pobojan, čl. 375.), ništetnost nepoštenih odredbi općih uvjeta, tumačenje nejasnih odredbi protiv strane koja je ugovor pripremila (<em>čl. 320.</em>) te zaštita potrošača.</li>
  <li><strong>Stranačka autonomija</strong> (<em>čl. 2.</em>, <em>čl. 11.</em>): sudionici slobodno uređuju obvezne odnose, ali ne suprotno Ustavu, prisilnim propisima i moralu društva, što zajedno čini javni poredak. Zajedničkom i valjano očitovanom voljom strane odlučuju o nastanku, sadržaju, obliku, izmjeni i prestanku posla. Odredbe ZOO-a su načelno dispozitivne; prisilnost je iznimka. Iznimke od autonomije: pravna obveza sklapanja ugovora (npr. obvezno osiguranje), sadržaj ugovora određen propisom i propisani oblik.</li>
  <li><strong>Imovinska sankcija</strong> (<em>čl. 65. st. 2.</em>): sankcije mogu pogoditi samo imovinu, ne osobna prava; dužnik odgovara cjelokupnom imovinom. Iznimka je zatvor pri ovrsi, najviše 6 mjeseci ukupno.</li>
  <li><strong>Prometnost</strong>: subjektivna imovinska prava u pravilu se mogu prenijeti pravnim poslom među živima i za slučaj smrti i naslijediti (ustup tražbine, univerzalni sljednici). Ne vrijedi za osobna i neprenosiva prava ni za objektivno pravo.</li>
</ul>`
    }
  },

  odnosSubjekti: {
    id: "a2cat0",
    name: "Građanskopravni odnos i subjekti",
    icon: "fa-people-arrows",
    color: "#b45309",
    flashcards: [
      { id: "a2c001", question: "Što je apstraktni pravni odnos?", answer: "Hipotetičko pravno stanje opisano pravnom normom: dok se ne ostvare sve činjenice iz hipoteze, subjekti ne stječu konkretna prava.", explanation: "Norma opisuje što bi moglo postojati u stvarnosti; to je odnos samo \"na papiru\"." },
      { id: "a2c002", question: "Kada nastaje konkretni pravni odnos?", answer: "Kad se ostvari posljednja pravna činjenica nužna prema hipotezi norme; tada nastupa učinak iz dispozicije norme.", explanation: "Tek tada postoji individualiziran odnos u kojem strane imaju određena subjektivna prava i obveze." },
      { id: "a2c003", question: "Koji su elementi strukture pravnog odnosa?", answer: "Najmanje dvije osobe (strane), najmanje jedan objekt, sadržaj odnosa i uzajamnost (recipročnost).", explanation: "Uzajamnost: A se odnosi prema B, ali i B prema A. Najmanje jedna osoba čini jednu stranu odnosa." },
      { id: "a2c004", question: "Što pravni odnos razlikuje od izvanpravnog odnosa?", answer: "Uređuju ga pravne norme (objektivno pravo), pa mu je dio sadržaja pravna zaštita subjektivnih prava.", explanation: "Svaki pravni odnos istodobno je i stvaran društveni odnos među subjektima, s nekim objektom koji ih povezuje." },
      { id: "a2c005", question: "Što je potrebno da bi nastao pravni odnos?", answer: "Objektivno pravo, pravni subjekti, pravni objekt i pravne činjenice (uključujući pravna stanja i pravne odnose).", explanation: "Pravne činjenice su one uz koje objektivno pravo veže nastanak odnosa." },
      { id: "a2c006", question: "Što je sadržaj pravnog odnosa?", answer: "Subjektivno pravo jedne strane i pravna dužnost druge strane.", explanation: "Sadržaj odgovara na pitanje kako su strane povezane s obzirom na objekt odnosa." },
      { id: "a2c007", question: "Što je pravna dužnost i kako se odnosi prema obvezi?", answer: "Pravna dužnost je šira: obuhvaća sve oblike dužnosti osobe u odnosu. Obveza je dužnost dužnika ili sam obveznopravni odnos.", explanation: "Dužnost je naličje i suprotnost subjektivnog prava; sadržaj dužnosti odgovara sadržaju prava. Starija literatura \"obavezu\" rabi kao sinonim za dužnost." },
      { id: "a2c008", question: "Tko može biti strana pravnog odnosa?", answer: "Samo pravni subjekti: fizičke i pravne osobe (čl. 16. ZOO-a).", explanation: "Subjekti su nositelji (imatelji) subjektivnih prava i pravnih dužnosti." },
      { id: "a2c009", question: "Odakle proizlazi pravni subjektivitet?", answer: "Iz pravnih pravila, a ne iz neke druge činjenice: pravni subjekt je samo ono tijelo kojemu pravna pravila daju pravnu sposobnost.", explanation: "Primjer: robovi su imali sva prirodna svojstva čovjeka, ali nisu bili subjekti nego objekti prava." },
      { id: "a2c010", question: "Po čemu se razlikuju pravni subjekt i pravni objekt?", answer: "Subjekt je nositelj prava i dužnosti; objekt je ono na čemu ili na što subjekti imaju subjektivno pravo.", explanation: "Što nema pravnu sposobnost, nije subjekt i načelno je podobno biti objekt prava." },
      { id: "a2c011", question: "Što je fizička (naravna) osoba?", answer: "Svaki čovjek, bez obzira na značajke po kojima se ljudi razlikuju (spol, vjera, državljanstvo, podrijetlo).", explanation: "Pravna sposobnost ne ovisi o zdravlju, dobi, naobrazbi ni vjeri." },
      { id: "a2c012", question: "Što je pravna osoba (općenito)?", answer: "Pravno uređena organizacija osoba i stvari kojoj pravni poredak daje pravnu sposobnost i čini je samostalnom nositeljicom prava i obveza.", explanation: "Ima vlastitu pravnu sudbinu i volju koju izražavaju tijela utvrđena temeljnim aktom. Vrste i nastanak obrađuju se posebno." },
      { id: "a2c013", question: "Kome pripada imovina trgovačkog društva?", answer: "Samom trgovačkom društvu kao pravnoj osobi, a ne njegovim osnivačima ili članovima.", explanation: "Pravna osoba može biti vlasnik, vjerovnik, dužnik i stranka u postupku jednako kao fizička." },
      { id: "a2c014", question: "Što su prava osobnosti (čl. 19. ZOO-a)?", answer: "Prava na život, tjelesno i duševno zdravlje, ugled, čast, dostojanstvo, ime, privatnost osobnog i obiteljskog života, slobodu i dr.", explanation: "Svaka fizička i pravna osoba ima pravo na njihovu zaštitu pod pretpostavkama utvrđenim zakonom." },
      { id: "a2c015", question: "Koja prava osobnosti ima pravna osoba (čl. 19. st. 3.)?", answer: "Sva osim onih vezanih uz biološku bit fizičke osobe; osobito ugled i dobar glas, čast, tvrtku, poslovnu tajnu, slobodu privređivanja.", explanation: "Pravni subjekti dijele isti krug prava, uz iznimku onih koja su vezana uz čovjekovo biološko biće." },
      { id: "a2c016", question: "Zašto je građanskopravni odnos društveni odnos?", answer: "Postoji i može postojati samo između osoba, odnosno pravnih subjekata.", explanation: "Istodobno je stvaran (realan) jer ima materijalan ili drugi objekt koji povezuje strane." }
    ],
    quiz: [
      { id: "a2q001", question: "Konkretni pravni odnos nastaje:", options: ["samim donošenjem i objavom pravne norme u službenom glasilu","ostvarenjem posljednje pravne činjenice koju norma traži","čim se osobe upoznaju i počnu pregovarati o budućem poslu","odlukom suda kojom se utvrđuje postojanje tog odnosa"], correct: 1 },
      { id: "a2q002", question: "Elementi strukture pravnog odnosa su:", options: ["jedna osoba, objekt, sadržaj i pravna zaštita odnosa","dvije osobe, objekt, cijena i pisani oblik ugovora","stranke, svjedoci, objekt i potvrda nadležnog suda","najmanje dvije osobe, objekt, sadržaj i uzajamnost"], correct: 3 },
      { id: "a2q003", question: "Pravni subjektivitet proizlazi iz:", options: ["pravnih pravila, a ne iz neke druge činjenice","prirodnih svojstava čovjeka neovisno o pravnom poretku","odluke suda donesene u svakom pojedinom slučaju","poslovne sposobnosti i punoljetnosti dotične osobe"], correct: 0 },
      { id: "a2q004", question: "Temeljna sposobnost koja razgraničuje subjekte od objekata prava je:", options: ["pravna sposobnost","poslovna sposobnost","deliktna sposobnost","procesna sposobnost"], correct: 0 },
      { id: "a2q005", question: "Pravna dužnost u odnosu na obvezu je:", options: ["uža jer obuhvaća samo dužnosti iz ugovornih odnosa među strankama","istoznačna jer se oba pojma u pravu rabe posve jednako","šira jer obuhvaća sve pojavne oblike dužnosti osobe","postoji samo u izvanugovornim obveznim odnosima, ne i u ugovornima"], correct: 2 },
      { id: "a2q006", question: "Fizička osoba je:", options: ["samo punoljetan čovjek koji je u potpunosti poslovno sposoban za sve poslove","svaki čovjek, bez obzira na spol, vjeru, državljanstvo ili podrijetlo","samo državljanin one države u kojoj se taj odnos zasniva i nastaje","čovjek upisan u evidenciju stanovništva"], correct: 1 },
      { id: "a2q007", question: "Pravna osoba u pogledu prava osobnosti:", options: ["ima sva osim onih vezanih uz biološku bit fizičke osobe","nema nijedno pravo osobnosti jer nije čovjek kao biološko biće","ima samo pravo na tvrtku i poslovnu tajnu te slobodu privređivanja","ima sva prava osobnosti, uključujući pravo na život i zdravlje"], correct: 0 },
      { id: "a2q008", question: "Imovina trgovačkog društva pripada:", options: ["članovima razmjerno njihovim udjelima u društvu","osnivačima društva sve do prestanka društva","samom društvu, a ne osnivačima ili članovima","upravi društva kao njegovu zakonskom zastupniku"], correct: 2 },
      { id: "a2q009", question: "Sudionici obveznih odnosa su (čl. 16. ZOO-a):", options: ["samo fizičke osobe koje imaju poslovnu sposobnost","fizičke osobe i imovinske mase bez pravne osobnosti","samo trgovci i pravne osobe javnog prava","fizičke i pravne osobe"], correct: 3 },
      { id: "a2q010", question: "Građanskopravni odnos je društveni odnos jer:", options: ["postoji samo između pravnih subjekata","ga uvijek uređuje javnopravni propis o društvu","uvijek traži sudjelovanje više od dvije osobe","nastaje isključivo odlukom nadležnog državnog tijela"], correct: 0 },
      { id: "a2q011", question: "Pravna dužnost u odnosu na subjektivno pravo je:", options: ["neovisna pojava koja ne ovisi o subjektivnom pravu","njegovo naličje, s istim sadržajem","njegova zamjena kad pravo zastari ili prestane","pojava koja postoji samo u javnopravnim odnosima"], correct: 1 }
    ],
    fillBlanks: [
      { id: "a2f001", sentence: "Odnos postaje konkretan kad nastupi posljednja _______ činjenica koju hipoteza norme traži.", answer: "pravna", hint: "Činjenica koju norma veže uz nastanak odnosa." },
      { id: "a2f002", sentence: "Ono što nema svojstvo subjekta načelno je podobno biti _______ prava.", answer: "objekt", hint: "Predmet, a ne nositelj." },
      { id: "a2f003", sentence: "Pravna dužnost je naličje i suprotnost subjektivnog _______.", answer: "prava", hint: "Ovlast koja pripada nositelju." },
      { id: "a2f004", sentence: "Pravna osoba ima sva prava osobnosti osim onih vezanih uz _______ bit fizičke osobe.", answer: "biološku", hint: "Tjelesno i naravno svojstvo čovjeka." },
      { id: "a2f005", sentence: "Fizička osoba je svaki _______, bez obzira na spol, vjeru, državljanstvo ili podrijetlo.", answer: "čovjek", hint: "Biće, a ne organizacija." },
      { id: "a2f006", sentence: "Skup pravnih normi naziva se pravo u _______ smislu, za razliku od subjektivnog.", answer: "objektivnom", hint: "Postoji neovisno o konkretnom nositelju." },
      { id: "a2f007", sentence: "U pravnom odnosu postoji _______ (recipročnost): A se odnosi prema B, ali i obrnuto.", answer: "uzajamnost", hint: "Veza u oba smjera." }
    ],
    learn: {
      id: "a2l001",
      title: "Građanskopravni odnos i subjekti",
      content: `<h3>Pravni odnos: apstraktni i konkretni</h3>
<p>Pravne norme opisuju <em>hipotetičko pravno stanje</em> koje bi moglo postojati u stvarnosti. Dok ne postoji sve ono što hipoteza norme traži za nastanak određenog prava neke osobe, subjekti ne stječu nikakva određena i konkretna prava. Hipotetičko stanje opisano normom zato se može nazvati <strong>apstraktnim pravnim odnosom</strong>.</p>
<p>Tek kad se ostvari i <strong>posljednja pravna činjenica</strong> koja je prema hipotezi norme nužna, nastupa pravni učinak predviđen dispozicijom norme: nastaje točno određen, individualiziran <strong>konkretni pravni odnos</strong> u kojem strane imaju određena subjektivna prava i određene obveze. U nastavku se uvijek misli na konkretni odnos.</p>

<h3>Struktura pravnog odnosa</h3>
<p>I apstraktni i konkretni odnos imaju iste elemente strukture:</p>
<ul>
  <li><strong>najmanje dvije osobe</strong> (pravna subjekta) koje čine dvije strane odnosa; pritom najmanje jedna osoba čini jednu stranu (jednu stranu može činiti i više osoba),</li>
  <li><strong>najmanje jedan objekt</strong> (predmet) koji povezuje strane,</li>
  <li><strong>sadržaj odnosa</strong>: kako su strane povezane s obzirom na objekt, tj. subjektivno pravo jedne i pravna dužnost druge strane,</li>
  <li><strong>uzajamnost (recipročnost)</strong>: A se odnosi prema B, ali i B prema A.</li>
</ul>
<p>Svaki pravni odnos je ujedno <strong>stvaran (realan) društveni odnos</strong>: <em>društveni</em> jer postoji samo između osoba, a <em>stvaran</em> jer ima neki, često materijalan, sadržaj ili objekt koji povezuje strane.</p>
<p>Ono što pravni odnos individualizira kao zasebnu vrstu odnosa jest da ga uređuju <strong>pravne norme</strong>, tj. objektivno pravo. Jedna od glavnih posljedica toga jest <strong>pravna zaštita subjektivnih prava</strong>, koja čini dio sadržaja pravnog odnosa.</p>

<h3>Što je potrebno za nastanak odnosa</h3>
<p>Za nastanak pravnog odnosa potrebni su: <strong>objektivno pravo</strong>, <strong>pravni subjekti</strong> (strane, imatelji prava i dužnosti), <strong>pravni objekt</strong> (predmet odnosa, na kojem ili na koji subjekti imaju subjektivno pravo) te <strong>pravne činjenice</strong> uz koje objektivno pravo veže nastanak odnosa. Pravnim činjenicama pridružuju se i pravna stanja i pravni odnosi (iako nisu činjenice u užem smislu). Pojedine vrste pravnih činjenica obrađuju se u zasebnoj cjelini.</p>

<h3>Subjektivno pravo i pravna dužnost</h3>
<p><strong>Subjektivno pravo</strong> je konkretna pravna ovlast koja pripada određenoj osobi (npr. pravo kupca da zahtijeva predaju stvari). Njegovo naličje je <strong>pravna dužnost</strong> druge strane, čiji sadržaj odgovara sadržaju prava. Pojam <strong>pravne dužnosti</strong> (starija literatura kaže i <em>obaveza</em>) znatno je širi od pojma <strong>obveze</strong>: odnosi se na pravni položaj strane u građanskopravnom odnosu i obuhvaća sve pojavne oblike pravnih dužnosti osobe. Pod obvezom razumijevamo ili obveznopravni odnos ili dužnost dužnika u obveznopravnom odnosu, pa te pojmove ne smijemo brkati.</p>

<h3>Pravni subjekti</h3>
<p>Strane pravnog odnosa, odnosno imatelji (nositelji) subjektivnih prava i pravnih dužnosti, mogu biti samo <strong>pravni subjekti</strong>: tijela kojima pravni poredak daje mogućnost da budu nositelji prava i dužnosti. Sinonim je <em>osoba</em>, ali ovdje je zgodniji izraz "pravni subjekt" jer "osoba" podsjeća samo na fizičke osobe, a i pravne su osobe osobe.</p>
<p>Ključno je da <strong>pravni subjektivitet proizlazi iz pravnih pravila</strong>, a ne iz neke druge činjenice. To pokazuje povijest: u doba robovlasništva robovi su imali sva prirodna svojstva čovjeka, ali pravna pravila nisu im davala sposobnost imanja prava i dužnosti. Zato nisu bili subjekti, nego <strong>objekti</strong> prava. Pravna sposobnost je dakle temeljna sposobnost koja razgraničuje subjekte od objekata prava.</p>
<p>Prema <em>čl. 16.</em> ZOO-a sudionici obveznih odnosa su <strong>fizičke i pravne osobe</strong>.</p>
<ul>
  <li><strong>Fizička (naravna) osoba</strong> je svaki čovjek, bez obzira na spol, vjeru, državljanstvo ili podrijetlo.</li>
  <li><strong>Pravna osoba</strong> je pravno uređena organizacija osoba i stvari kojoj pravni poredak daje pravnu sposobnost i čini je samostalnom nositeljicom prava i obveza. Ima vlastitu pravnu sudbinu, vlastita prava i obveze, subjekt je u materijalnom i postupovnom pravu. Njezinu volju izražavaju tijela određena temeljnim aktom ili zakonom. Imovina trgovačkog društva pripada <strong>društvu</strong>, a ne osnivačima ili članovima. (Vrste pravnih osoba, nastanak i teorije obrađuju se u zasebnoj cjelini.)</li>
</ul>
<p>Pravna osoba može biti nositelj svih subjektivnih prava kao i fizička, osim onih prava osobnosti koja su vezana uz biološku bit fizičke osobe. Može, primjerice, biti vlasnik pokretnine i nekretnine, vjerovnik ili dužnik tražbine i stranka u postupku.</p>

<h3>Prava osobnosti (čl. 19. ZOO-a)</h3>
<p>Svaka fizička i pravna osoba ima pravo na zaštitu svojih <strong>prava osobnosti</strong> pod pretpostavkama utvrđenim zakonom. To su prava na <em>život, tjelesno i duševno zdravlje, ugled, čast, dostojanstvo, ime, privatnost osobnog i obiteljskog života, slobodu</em> i dr. Pravna osoba ima sva ta prava osim onih vezanih uz biološku bit fizičke osobe; osobito pravo na <em>ugled i dobar glas, čast, ime odnosno tvrtku, poslovnu tajnu, slobodu privređivanja</em>. Prava osobnosti su subjektivna prava koja pripadaju svakoj osobi, a njihova je povreda važan temelj odgovornosti za štetu.</p>

<h3>Što je izvan ove cjeline</h3>
<p>Sposobnosti subjekata (pravna, poslovna, deliktna) obrađene su u zasebnoj cjelini. Isto vrijedi za vrste pravnih osoba, trgovca i poduzeće te za objekte prava (stvari, imovina, činidba).</p>`
    }
  },

  sposobnosti: {
    id: "a3cat0",
    name: "Sposobnosti: pravna, poslovna, deliktna",
    icon: "fa-user-check",
    color: "#7c3aed",
    flashcards: [
      { id: "a3c001", question: "Što je pravna sposobnost (čl. 17. st. 1.)?", answer: "Sposobnost da se bude nositeljem prava i obveza; imaju je svaka fizička i pravna osoba.", explanation: "Ona daje pravni subjektivitet i razgraničuje subjekte od objekata prava." },
      { id: "a3c002", question: "Kada fizička osoba stječe pravnu sposobnost?", answer: "Rođenjem, tj. dovršenim porodom: potpunim izlaskom djeteta iz majčina tijela; dijete mora biti živo.", explanation: "Smrt smije nastupiti poslije; ne traži se sposobnost preživljavanja." },
      { id: "a3c003", question: "Što vrijedi glede rođenja djeteta živim (čl. 17. st. 3.)?", answer: "Smatra se da je dijete rođeno živo, ne utvrdi li se suprotno; teret dokaza je na onome tko tvrdi suprotno.", explanation: "Zakonska pretpostavka govori u korist rođenog djeteta." },
      { id: "a3c004", question: "Što je nasciturus pravilo (čl. 17. st. 2.)?", answer: "Začeto dijete smatra se rođenim kad se radi o njegovim probicima, pod uvjetom da se rodi živo.", explanation: "Dvije pretpostavke: radi se o koristi djeteta i dijete se rodi živo. Ako se ne rodi živo, pretpostavka otpada." },
      { id: "a3c005", question: "Može li se pravna sposobnost oduzeti čovjeku?", answer: "Ne; ne oduzima je duševna bolest ni doživotna kazna. Prestaje samo smrću.", explanation: "Da se može oduzeti, čovjek bi prestao biti subjekt i postao bi stvar." },
      { id: "a3c006", question: "Što vrijedi kad se ne zna koja je osoba prije umrla (čl. 17. st. 4.)?", answer: "Smatra se da su umrle istodobno, ne utvrdi li se da je jedna umrla prije druge.", explanation: "Vrijedi za sve osobe, ne samo za djecu. Proglašenje nestale osobe umrlom uređuju posebni propisi." },
      { id: "a3c007", question: "Kada pravna osoba stječe pravnu sposobnost (čl. 17. st. 5.)?", answer: "Danom svojega nastanka, koji se utvrđuje posebnim propisima.", explanation: "Poslovnu sposobnost pravna osoba također stječe danom nastanka (čl. 18. st. 2.)." },
      { id: "a3c008", question: "Što je poslovna sposobnost (čl. 18. st. 1.)?", answer: "Sposobnost da se vlastitim (dopuštenim) očitovanjima volje, tj. pravnim poslom, stvaraju pravni učinci.", explanation: "Poslovnu sposobnost može imati samo onaj tko ima pravnu sposobnost." },
      { id: "a3c009", question: "Po čemu se razlikuju pravna i poslovna sposobnost?", answer: "Pravna: biti nositelj prava i dužnosti, bez stupnjeva. Poslovna: vlastitom voljom stvarati učinke, može se stupnjevati.", explanation: "Maloljetnik može biti vlasnik nekretnine (pravna), ali je sam ne može prenijeti (poslovna)." },
      { id: "a3c010", question: "Koji su stupnjevi poslovne sposobnosti?", answer: "Potpuna poslovna sposobnost, ograničena (djelomična) poslovna sposobnost i poslovna nesposobnost.", explanation: "Zakon obično govori o poslovno sposobnoj, ograničeno poslovno sposobnoj i poslovno nesposobnoj osobi." },
      { id: "a3c011", question: "Kada fizička osoba stječe potpunu poslovnu sposobnost (čl. 18. st. 2.)?", answer: "Punoljetnošću (18 godina), a pravna osoba danom nastanka, ako zakonom nije drukčije određeno.", explanation: "Prije punoljetnosti: sklapanjem braka ili roditeljstvom nakon navršenih 16 godina; zrelost utvrđuje sud." },
      { id: "a3c012", question: "Što može maloljetnik (čl. 18. st. 3.)?", answer: "Osoba koja nije punoljetna može stvarati samo pravne učinke određene zakonom.", explanation: "Ograničenu poslovnu sposobnost mogu imati i punoljetne osobe kojima je sposobnost djelomično oduzeta odlukom nadležnog tijela." },
      { id: "a3c013", question: "Što je \"šepav posao\" (negotium claudicans)?", answer: "Posao ograničeno poslovno sposobne osobe koji dok ga zakonski zastupnik ne odobri \"šepa\"; ako ga ne odobri, pobojan je.", explanation: "Posao je valjan kad donosi samo pravne prednosti ili je odobren." },
      { id: "a3c014", question: "Tko očituje volju za poslovno nesposobnu osobu (čl. 18. st. 4.)?", answer: "Njezin zakonski zastupnik ili skrbnik; njezine vlastite izjave volje u pravilu su ništetne.", explanation: "Za pravnu osobu volju očituju njezina tijela (čl. 18. st. 5.)." },
      { id: "a3c015", question: "Što je s izjavama osobe u prolaznoj neubrojivosti?", answer: "Prolazne smetnje (npr. pijanstvo, droge, napad bolesti) imaju isti učinak kao poslovna nesposobnost: izjava je ništetna.", explanation: "Odnosi se na inače zdravu i punoljetnu osobu u trenutku izjave." },
      { id: "a3c016", question: "Što je deliktna sposobnost?", answer: "Sposobnost pravnog subjekta da odgovara za svoje protupravne radnje, odnosno propuštanja.", explanation: "Potreban je niži stupanj razvijenosti nego za poslovnu sposobnost; pretpostavka je ubrojivost." },
      { id: "a3c017", question: "Što propisuje čl. 1051. ZOO-a o odgovornosti maloljetnika?", answer: "Do 7 godina ne odgovara; od 7 do 14 samo ako je bio sposoban za rasuđivanje; s navršenih 14 odgovara po općim pravilima.", explanation: "Deliktna sposobnost stječe se dakle s 14, a iznimno sa 7 godina uz sposobnost za rasuđivanje." },
      { id: "a3c018", question: "Što s osobom nesposobnom za rasuđivanje (čl. 1050. i 1055.)?", answer: "Ne odgovara za štetu; odgovara onaj tko je dužan nadzirati je prema zakonu, odluci tijela ili ugovoru.", explanation: "Nadzornik se oslobađa ako dokaže da je nadzor obavljao ili da bi šteta nastala i pri brižljivom nadzoru. Kod prolazne nesposobnosti odgovara sam štetnik, osim ako nije svojom krivnjom dospio u to stanje (čl. 1050. st. 2.)." },
      { id: "a3c019", question: "Jesu li poslovna i deliktna sposobnost međusobno ovisne?", answer: "Nisu; neovisne su: poslovno sposobna osoba u neubrojivosti nema deliktnu sposobnost, a poslovno nesposobna trijezna ima.", explanation: "Primjer iz udžbenika: osoba lišena poslovne sposobnosti zbog alkoholizma koja je štetu počinila trijezna." }
    ],
    quiz: [
      { id: "a3q001", question: "Pravna sposobnost fizičke osobe stječe se:", options: ["rođenjem, odnosno dovršenim porodom","punoljetnošću, navršenom osamnaestom godinom života","upisom u maticu rođenih nakon prijave poroda","krštenjem ili drugim statusnim aktom u zajednici"], correct: 0 },
      { id: "a3q002", question: "Začeto dijete smatra se rođenim:", options: ["uvijek, u svim pravnim odnosima i bez ikakvog uvjeta","kad se radi o njegovim obvezama i rodi se živo","kad se radi o njegovim probicima i rodi se živo","samo u nasljednom pravu, ali ne i u obveznom pravu"], correct: 2 },
      { id: "a3q003", question: "Prema ZOO-u vrijedi pretpostavka da je dijete:", options: ["rođeno mrtvo, osim ako se dokaže suprotno","rođeno živo, osim ako se dokaže suprotno","živo samo ako je nakon poroda preživjelo trideset dana","živo ili mrtvo prema nalazu liječnika bez protudokaza"], correct: 1 },
      { id: "a3q004", question: "U dvojbi koja je od više osoba prije umrla:", options: ["smatra se da je prije umrla starija od tih osoba","smatra se da je prije umrla osoba s manje imovine","sud je dužan u svakom slučaju odrediti vještačenje","smatra se da su umrle istodobno"], correct: 3 },
      { id: "a3q005", question: "Pravna osoba stječe pravnu sposobnost:", options: ["danom nastanka utvrđenim posebnim propisima","danom donošenja odluke o osnivanju te osobe","danom sklapanja prvog ugovora s trećom osobom","danom upisa prvoga člana u evidenciju članova"], correct: 0 },
      { id: "a3q006", question: "Poslovnu sposobnost fizička osoba u pravilu stječe:", options: ["rođenjem, jednako kao i pravnu sposobnost","punoljetnošću, ako zakonom nije drukčije određeno","navršenom četrnaestom godinom života odlukom suda","završetkom obveznog osnovnoškolskog obrazovanja"], correct: 1 },
      { id: "a3q007", question: "Prije punoljetnosti poslovna se sposobnost može steći:", options: ["završetkom srednje škole i zaposlenjem s punim radnim vremenom","navršenom šesnaestom godinom života i pristankom škole","stjecanjem imovine nasljeđivanjem od roditelja ili rodbine","sklapanjem braka ili roditeljstvom nakon 16. godine"], correct: 3 },
      { id: "a3q008", question: "Posao ograničeno poslovno sposobne osobe bez odobrenja zastupnika je:", options: ["uvijek ništetan od samog trenutka njegova sklapanja i ne može se sanirati","valjan, jer za takve poslove odobrenje zastupnika nikada nije potrebno","šepav i pobojan ako ga zakonski zastupnik ne odobri","valjan samo ako druga strana nije znala za dob osobe"], correct: 2 },
      { id: "a3q009", question: "Deliktna sposobnost je sposobnost:", options: ["odgovaranja za svoje protupravne radnje i propuštanja","stvaranja prava i obveza vlastitom dopuštenom izjavom volje","biti nositeljem prava i dužnosti u pravnim odnosima općenito","sudjelovanja u postupku pred sudom u svoje ime i za svoj račun"], correct: 0 },
      { id: "a3q010", question: "Maloljetnik od navršene 7. do navršene 14. godine za štetu:", options: ["odgovara uvijek kao i punoljetna osoba bez ikakvih iznimaka","odgovara samo ako se dokaže da je bio sposoban za rasuđivanje","ne odgovara nikada, ni uz dokaz o njegovoj sposobnosti rasuđivanja","odgovara samo ako je štetu prouzročio namjerno ili iz grube nepažnje"], correct: 1 },
      { id: "a3q011", question: "Poslovna i deliktna sposobnost su:", options: ["istodobne, jer jedna bez druge nikada ne postoji","takve da deliktna uvijek traži potpunu poslovnu sposobnost","međusobno neovisne sposobnosti različita sadržaja","takve da poslovna uvijek uključuje i deliktnu sposobnost"], correct: 2 },
      { id: "a3q012", question: "Za štetu koju prouzroči osoba nesposobna za rasuđivanje odgovara:", options: ["nitko, jer šteta po pravilu ostaje na oštećeniku","uvijek država iz sredstava državnog proračuna","isključivo sam štetnik cjelokupnom svojom imovinom","onaj tko je dužan nadzirati tu osobu (čl. 1055.)"], correct: 3 }
    ],
    fillBlanks: [
      { id: "a3f001", sentence: "Jedini događaj kojim prestaje pravna sposobnost čovjeka jest njegova _______.", answer: "smrt", hint: "Ne oduzima je ni duševna bolest ni kazna zatvora." },
      { id: "a3f002", sentence: "Začeto dijete smatra se rođenim kad se radi o njegovim _______, ako se rodi živo.", answer: "probicima", hint: "Njegove koristi." },
      { id: "a3f003", sentence: "Fizička osoba poslovnu sposobnost u pravilu stječe _______.", answer: "punoljetnošću", hint: "Navršenih 18 godina." },
      { id: "a3f004", sentence: "Posao ograničeno poslovno sposobne osobe naziva se negotium _______.", answer: "claudicans", hint: "Šepav posao." },
      { id: "a3f005", sentence: "Deliktnu sposobnost fizička osoba u pravilu stječe s navršenih _______ godina.", answer: "četrnaest", hint: "Dvostruko od sedam." },
      { id: "a3f006", sentence: "Maloljetnik do navršene _______ godine života ne odgovara za štetu (čl. 1051.).", answer: "sedme", hint: "Donja granica iznimne deliktne sposobnosti." },
      { id: "a3f007", sentence: "Umjesto osobe bez poslovne sposobnosti volju očituje zakonski zastupnik ili _______.", answer: "skrbnik", hint: "Osoba koja zastupa štićenika." }
    ],
    learn: {
      id: "a3l001",
      title: "Sposobnosti: pravna, poslovna, deliktna",
      content: `<h3>Tri sposobnosti pravnog subjekta</h3>
<p>Pravni subjekt (fizička ili pravna osoba) obilježavaju tri različite sposobnosti: <strong>pravna</strong> (biti nositeljem prava i obveza), <strong>poslovna</strong> (vlastitom voljom stvarati pravne učinke) i <strong>deliktna</strong> (odgovarati za vlastite protupravne radnje). Svaka ima svoj sadržaj i svoje pretpostavke, a poslovna i deliktna međusobno su neovisne.</p>

<h3>Pravna sposobnost (čl. 17. ZOO-a)</h3>
<p><em>Čl. 17. st. 1.</em>: svaka fizička i pravna osoba sposobna je biti nositeljem prava i obveza. Pravna sposobnost daje <strong>pravni subjektivitet</strong> i temeljna je sposobnost koja razgraničuje subjekte od objekata. Kod nje <strong>nema stupnjevanja</strong>: svi ljudi imaju pravni subjektivitet koji im se ne može ni oduzeti ni ograničiti, neovisno o zdravlju, dobi, naobrazbi, etničkoj ili vjerskoj pripadnosti. Zato i malodobnik može naslijediti i postati vlasnik zemljišta.</p>
<p><strong>Stjecanje.</strong> Fizička osoba stječe pravnu sposobnost <em>rođenjem</em>. Da ne bi bilo dvojbe o trenutku rođenja, uzima se <strong>dovršen porod</strong>: potpuni izlazak djeteta iz majčina tijela, uz uvjet da je dijete živo (srce tuče, pupkovina pulsira ili započne disanje). Smrt može nastupiti i poslije; ne traži se sposobnost preživljavanja. <em>Čl. 17. st. 3.</em> sadrži <strong>zakonsku pretpostavku</strong> da je dijete rođeno živo, ne utvrdi li se suprotno; tko tvrdi suprotno, mora to dokazati.</p>
<p><strong>Nasciturus</strong> (<em>čl. 17. st. 2.</em>): začeto dijete smatra se rođenim kad god se radi o njegovim <strong>probicima</strong>, pod uvjetom da se rodi živo (<em>nasciturus pro iam nato habetur, quotiens de commodis eius agitur</em>). To je fikcija koja najčešće štiti nasljednopravne interese, ali vrijedi i u obveznom pravu. Dvije pretpostavke: (1) radi se o probicima djeteta, (2) dijete se rodi živo.</p>
<p><strong>Prestanak.</strong> Pravna sposobnost fizičke osobe prestaje <strong>samo smrću</strong>; ne gubi se ni duševnom bolešću ni doživotnom kaznom. Trenutak smrti u načelu utvrđuje liječnik. Kad se ne zna je li osoba živa (duga izočnost, ratna zbivanja), vodi se postupak proglašenja nestale osobe umrlom; kad se zna da je umrla, ali ne kada, postupak dokazivanja smrti. Ti su postupci uređeni posebnim propisima. Kad se ne može utvrditi koja je od više osoba prije umrla, <em>čl. 17. st. 4.</em> određuje da se smatra da su umrle <strong>istodobno</strong> (vrijedi za sve osobe, ne samo za djecu).</p>
<p><strong>Pravna osoba</strong> stječe pravnu sposobnost danom svojega nastanka, koji se utvrđuje posebnim propisima (<em>čl. 17. st. 5.</em>).</p>

<h3>Poslovna sposobnost (čl. 18. ZOO-a)</h3>
<p><strong>Poslovna sposobnost</strong> je svojstvo pravnog subjekta da vlastitim (dopuštenim, neprotupravnim) očitovanjem volje, tj. pravnim poslom, stvori pravo i obvezu (<em>čl. 18. st. 1.</em>). Ne smije se brkati s pravnom sposobnošću: osoba može biti nositelj prava, a ne imati sposobnost vlastitom voljom ih stvarati ili prenositi. Primjerice, maloljetnik može biti vlasnik nekretnine i imatelj autorskog prava ili tražbine, ali ih u pravilu sam ne može prenijeti drugome. Poslovnu sposobnost može imati samo onaj tko ima pravnu sposobnost. Za razliku od pravne, ona se <strong>stupnjuje</strong>, jer se izjave volje petogodišnjeg djeteta ili teško duševno bolesne osobe ne mogu uvažavati kao izjave punoljetnog i zdravog čovjeka.</p>
<p>Tri su stupnja:</p>
<ul>
  <li><strong>Potpuna poslovna sposobnost</strong>: svojstvo da se bez ograničenja stvaraju prava i obveze. Fizička osoba je stječe <strong>punoljetnošću</strong> (18 godina), pravna danom nastanka, ako zakonom nije drukčije određeno (<em>čl. 18. st. 2.</em>). Prije punoljetnosti stječe se <em>sklapanjem braka</em> ili <em>roditeljstvom nakon navršenih 16 godina</em>; potrebnu zrelost utvrđuje sud (u postupku odobrenja za brak odnosno izvanparničnom postupku). Prestaje smrću; može se oduzeti, npr. kad punoljetna osoba trajno nije sposobna za rasuđivanje pa je stavljena pod skrbništvo, a odlukom suda može se i vratiti.</li>
  <li><strong>Ograničena (djelomična) poslovna sposobnost</strong>: osoba posluje uz odobrenje zakonskog zastupnika ili samo ako joj posao donosi pravne prednosti. Osoba koja nije punoljetna može stvarati samo pravne učinke određene zakonom (<em>čl. 18. st. 3.</em>). Ograničenu sposobnost mogu imati i punoljetni kojima je sposobnost djelomično oduzeta. Poslovi takvih osoba nazivaju se <strong>šepavi poslovi</strong> (<em>negotium claudicans</em>): dok ih zastupnik ne odobri, "šepaju", a ako ih ne odobri, pobojni su.</li>
  <li><strong>Poslovna nesposobnost</strong>: osoba sama ne može sklapati pravne poslove; umjesto nje volju očituje <strong>zakonski zastupnik ili skrbnik</strong> (<em>čl. 18. st. 4.</em>), a njezine su vlastite izjave volje u pravilu <strong>ništetne</strong>. Isti učinak ima <strong>prolazna smetnja</strong> kod inače zdrave punoljetne osobe (pijanstvo, droge, iznimni napad bolesti): izjave su ništetne.</li>
</ul>
<p>Za <strong>pravnu osobu</strong> volju očituju njezina tijela u pravnim poslovima i postupcima koje poduzimaju u tom svojstvu (<em>čl. 18. st. 5.</em>); u sumnji se smatra da je osoba postupala kao tijelo pravne osobe ako treći nije znao niti je imao dovoljno razloga posumnjati suprotno (<em>st. 6.</em>). Postojanje duševnog poremećaja ne znači automatski da poslovna sposobnost nedostaje: ovisi o stupnju utjecaja na sposobnost rasuđivanja.</p>

<h3>Deliktna sposobnost</h3>
<p><strong>Deliktna sposobnost</strong> je svojstvo pravnog subjekta da odgovara za svoje protupravne radnje, odnosno propuštanja. Za razumijevanje štetnosti radnje potreban je <strong>manji stupanj razvijenosti</strong> nego za razumijevanje posljedica pravnih poslova, pa se deliktna sposobnost stječe ranije od poslovne. Pretpostavka je <strong>ubrojivost</strong> (sposobnost za rasuđivanje). Prema <em>čl. 1051.</em> ZOO-a:</p>
<ul>
  <li>maloljetnik do navršene <strong>7.</strong> godine ne odgovara za štetu,</li>
  <li>od navršene 7. do navršene <strong>14.</strong> godine ne odgovara, osim ako se dokaže da je pri prouzročenju štete bio sposoban za rasuđivanje,</li>
  <li>s navršenih 14 godina odgovara prema općim pravilima o odgovornosti za štetu.</li>
</ul>
<p>Sposobnost za rasuđivanje pretpostavka je deliktne sposobnosti i starijih od 14 godina: tko zbog mentalnog ili intelektualnog oštećenja ili drugih razloga nije sposoban za rasuđivanje, ne odgovara za štetu (<em>čl. 1050. st. 1.</em>); za nju odgovara onaj tko je dužan nad njim voditi nadzor na temelju zakona, odluke nadležnog tijela ili ugovora (<em>čl. 1055.</em>), osim ako dokaže da je nadzor obavljao ili da bi šteta nastala i pri brižljivom nadzoru. Pozor: tko štetu prouzroči u stanju <em>prolazne</em> nesposobnosti za rasuđivanje, odgovoran je, osim ako dokaže da u to stanje nije dospio svojom krivnjom (<em>čl. 1050. st. 2.</em>).</p>

<h3>Odnos poslovne i deliktne sposobnosti</h3>
<p>Dvije su sposobnosti <strong>neovisne</strong>. Primjeri iz udžbenika: potpuno poslovno sposobna osoba u trenutku prolazne neubrojivosti prouzroči štetu; budući da je ubrojivost pretpostavka deliktne sposobnosti, u tom trenutku nema deliktnu sposobnost, iako ima potpunu poslovnu. Obratno, osoba kojoj je poslovna sposobnost u cijelosti ili djelomično oduzeta (npr. teški alkoholičar) prouzroči štetu kad je trijezna; ubrojiva je pa ima deliktnu sposobnost iako je poslovno nesposobna ili ograničeno sposobna. Zato pri ispitivanju odgovornosti treba uvijek pitati posebno za svaku sposobnost.</p>`
    }
  },

  pravneOsobeTrgovac: {
    id: "b4cat1",
    name: "Pravne osobe, trgovac, poduzeće",
    icon: "fa-building",
    color: "#be123c",
    flashcards: [
      { id: "b4k01a", question: "Što je pravna osoba?", answer: "Trajnije ustrojeno zajedništvo osoba za ostvarenje zajedničkog cilja, utvrđenog temeljnim aktom, s jedinstvenom unutarnjom organizacijom koja ne ovisi o promjeni članova.", explanation: "Društvena tvorevina kojoj je pravni poredak priznao svojstvo pravnog subjekta, a time pravnu, poslovnu i deliktnu sposobnost. Sudionici obveznih odnosa su fizičke i pravne osobe (čl. 16.)." },
      { id: "b4k02a", question: "Koje su teorijske pretpostavke nastanka pravne osobe?", answer: "Razmjerno čvrsta i stalna unutarnja organizacija, imovina odvojena od imovine članova i pravna sposobnost.", explanation: "Jedino je pravna sposobnost uvijek nužna: javno trgovačko i komanditno društvo po zakonu nemaju unutarnju organizaciju kakvu teorija traži, a ni vlastitu imovinu ne moraju imati u trenutku nastanka." },
      { id: "b4k03a", question: "Kako se pravne osobe dijele prema cilju i zadaći?", answer: "Na pravne osobe javnog prava (ostvaruju javne, opće ciljeve i interese) i pravne osobe privatnog prava (sve ostale).", explanation: "Kriteriji su uz cilj i financiranje iz proračuna, osnivač (država ili ne) te postojanje javnih ovlasti. Granica nije posve neprijeporna." },
      { id: "b4k04a", question: "Kako se pravne osobe dijele prema supstratu pravne osobnosti?", answer: "Na korporacije (supstrat su udružene osobe) i zaklade (supstrat je imovinska masa namijenjena određenoj svrsi).", explanation: "Članovi korporacije se mijenjaju, a pravni identitet ostaje. U praksi podjelu otežava to što kapitalna društva traže i osnivače i uloženu imovinu." },
      { id: "b4k05a", question: "Po čemu se zaklada razlikuje od fundacije?", answer: "Kriterij je trajanje: zaklada trajno služi općekorisnoj ili dobrotvornoj svrsi, a fundacija samo u određenom razdoblju, najviše pet godina.", explanation: "Samostalna zaklada nastaje pravnim poslom uz odobrenje upravnog tijela. Nesamostalna zaklada (nalog oporučitelja postojećoj pravnoj osobi) NIJE pravna osoba." },
      { id: "b4k06a", question: "Koje tipove pravnih osoba poznaje hrvatsko pravo?", answer: "Trgovačka društva, političke stranke, udruge, ustanove, vjerske zajednice, zadruge te zaklade i fundacije.", explanation: "Trgovačka društva: dioničko društvo, društvo s ograničenom odgovornošću, javno trgovačko društvo, komanditno društvo i gospodarsko interesno udruženje." },
      { id: "b4k07a", question: "Po čemu se udruga i ustanova razlikuju od trgovačkog društva?", answer: "Ne obavljaju djelatnost radi stjecanja dobiti: udruga je slobodno udruživanje osoba, a ustanova trajno obavlja društvene djelatnosti (odgoj, kultura, zdravstvo…).", explanation: "Trgovačko društvo samostalno i trajno obavlja gospodarsku djelatnost radi dobitka. Udruga bez pravne osobnosti podliježe propisima o ortaštvu." },
      { id: "b4k08a", question: "Koja tri sustava stjecanja pravne sposobnosti pravne osobe postoje?", answer: "Sustav koncesije, sustav slobodnog udruživanja i sustav normativnog akta.", explanation: "Koncesija: posebni akt upravnog tijela po diskrecijskoj ocjeni. Slobodno udruživanje: nastaje osnivanjem, prijava nije konstitutivna. Normativni akt: propis ili upis u registar nakon provjere pretpostavki." },
      { id: "b4k09a", question: "Kada pravna osoba stječe pravnu sposobnost (čl. 17. st. 5.)?", answer: "Danom svojega nastanka, koji se utvrđuje posebnim propisima; najčešće je to trenutak upisa osnivanja u odgovarajući registar.", explanation: "U hrvatskom pravu prevladava sustav normativnog akta, a upis u registar je konstitutivan: bez upisa pravne osobe nema. Gubi je brisanjem iz registra." },
      { id: "b4k10a", question: "Je li pravna sposobnost pravne osobe opća ili posebna?", answer: "Posebna (specijalna): ograničena svrhom osnivanja, za razliku od opće pravne sposobnosti fizičke osobe. Pravni poslovi izvan djelatnosti ipak su valjani.", explanation: "Čl. 274. st. 2.: pravni poslovi pravne osobe s trećima izvan djelatnosti koje čine predmet njezina poslovanja, valjani su; ograničenje ne vodi ništetnosti." },
      { id: "b4k11a", question: "Kako pravna osoba očituje volju (čl. 18.)?", answer: "Preko svojih tijela, koja postupaju u svojstvu tijela pravne osobe; poslovnu sposobnost stječe danom nastanka.", explanation: "Radnje tijela su radnje same pravne osobe, a ne zastupnika. Čl. 18. st. 6.: u sumnji se smatra da je osoba postupala kao tijelo, ako treći nije znao niti je imao razloga posumnjati." },
      { id: "b4k12a", question: "Kada pravna osoba odgovara za štetu koju prouzroči njezino tijelo (čl. 1062.)?", answer: "Kada tijelo štetu prouzroči trećoj osobi u obavljanju ili u vezi s obavljanjem svojih funkcija.", explanation: "Pravna osoba ima pravo na naknadu od osobe koja je štetu skrivila namjerno ili krajnjom nepažnjom; to pravo zastarijeva za šest mjeseci od dana kad je šteta popravljena." },
      { id: "b4k13a", question: "Tko odgovara za štetu koju zaposlenik prouzroči u radu ili u svezi s radom (čl. 1061.)?", answer: "Poslodavac, osim ako dokaže razloge koji isključuju odgovornost zaposlenika. Za namjernu štetu oštećenik može tužiti i samog zaposlenika.", explanation: "Poslodavac koji je popravio štetu ima regres od zaposlenika samo za namjernu štetu ili štetu iz krajnje nepažnje; zastara regresa je šest mjeseci." },
      { id: "b4k14a", question: "Kojim se redom pravna osoba gasi?", answer: "Nastane razlog prestanka, provede se likvidacija ili stečaj, a pravna osoba prestaje brisanjem iz registra.", explanation: "Razlozi: istek vremena, postizanje svrhe, odluka članova, stečaj. Stečajni postupak provodi sud kad su ispunjene pretpostavke, inače pravna osoba sama provodi likvidaciju." },
      { id: "b4k15a", question: "Što tvrdi teorija fikcije, a što teorija realne egzistencije?", answer: "Fikcija: pravna osoba je zamišljena, nema vlastite volje. Realna egzistencija: ima stvaran supstrat (osobe ili imovina) pa je prava osoba s vlastitim identitetom.", explanation: "Teorija fikcije prepušta zakonodavcu da određuje pretpostavke. Teorija realne egzistencije traži organizaciju, zasebnu imovinu i pravnu sposobnost." },
      { id: "b4k16a", question: "Tko je trgovac prema zakonskoj definiciji?", answer: "Osoba koja samostalno i trajno obavlja gospodarsku djelatnost radi ostvarivanja dobitka; nedostatak i jednog obilježja oduzima svojstvo trgovca.", explanation: "Samostalno znači u svoje ime i za svoj račun, trajno znači kao zanimanje a ne prigodno. Pravni oblik nije bitan, no obrtnici, trgovci pojedinci i trgovačka društva uvijek su trgovci." },
      { id: "b4k17a", question: "Koje pravne osobe i zajednice nemaju svojstvo trgovca?", answer: "Ustanove, političke stranke, vjerske zajednice i udruge nisu trgovci; zadruge jesu. Ortaštvo i tajno društvo su trgovačka društva u širem smislu, ali nisu pravne osobe.", explanation: "Trgovačka društva u užem smislu su pravne osobe; ortaštvo i tajno društvo su samo ugovorne zajednice." },
      { id: "b4k18a", question: "Što je poduzeće u pravnom smislu?", answer: "Organizirana gospodarska cjelina (stvari, prava i sve potrebno za djelatnost) koja pripada nekom pravnom subjektu; poduzeće je pravni OBJEKT, ne subjekt.", explanation: "Nekadašnji tip pravne osobe prestao je postojati s ukidanjem Zakona o poduzećima iz 1988. Poduzeće se može prodati ili dati u zakup kao cjelina." },
      { id: "b4k19a", question: "Koji entiteti nisu pravni subjekti?", answer: "Obrt, poduzeće, podružnica i preddruštvo. Prava i obveze pripadaju obrtniku, nositelju poduzeća, trgovačkom društvu odnosno osobama koje su ih stekle.", explanation: "Obrt je djelatnost koju obavlja obrtnik. Podružnica (predstavništvo, poslovna jedinica, filijala) je sastavni dio društva. Preddruštvo je zajednica do upisa društva u registar." },
      { id: "b4k20a", question: "Tko odgovara za obveze preuzete u preddruštvu?", answer: "Fizičke osobe koje su prava stekle, odnosno obveze preuzele, jer preddruštvo nije pravna osoba.", explanation: "Preddruštvo je ugovorna zajednica od sklapanja društvenog ugovora (usvajanja statuta) do upisa društva u sudski registar, kada nastaje pravna osoba." }
    ],
    quiz: [
      { id: "b4q01a", question: "Koja je pretpostavka UVIJEK nužna za postojanje pravne osobe?", options: ["pravna sposobnost","čvrsta stalna unutarnja organizacija s tijelima","imovina odvojena od imovine svih članova","upis u registar trgovačkih društava"], correct: 0 },
      { id: "b4q02a", question: "Supstrat korporacije čine:", options: ["imovinska masa namijenjena općekorisnoj svrsi","udružene osobe koje upravljaju pravnom osobom","samo fizičke osobe kao osnivači i članovi","država i jedinice lokalne samouprave"], correct: 1 },
      { id: "b4q03a", question: "Nesamostalna zaklada:", options: ["nastaje na temelju akta državne vlasti","ima najviše pet godina trajanja i upravni nadzor","nije pravna osoba","uvijek je pravna osoba javnog prava"], correct: 2 },
      { id: "b4q04a", question: "Prema hrvatskom pravu, pravna osoba najčešće nastaje:", options: ["odobrenjem upravnog tijela po slobodnoj ocjeni","samim sklapanjem društvenog ugovora među osnivačima","posebnim zakonom kojim se izravno osniva svaka pojedina pravna osoba","upisom osnivanja u odgovarajući registar, uz konstitutivan učinak"], correct: 3 },
      { id: "b4q05a", question: "Pravni posao koji pravna osoba sklopi izvan svoje djelatnosti:", options: ["valjan je, jer ograničenje svrhom ne vodi ništetnosti","ništetan je jer prelazi granice posebne pravne sposobnosti pravne osobe","pobojan je na zahtjev članova društva u zakonskom roku","valjan je samo ako ga naknadno odobri nadležni sud"], correct: 0 },
      { id: "b4q06a", question: "Za štetu koju zaposlenik prouzroči u radu ili u svezi s radom prema čl. 1061. odgovara:", options: ["isključivo sam zaposlenik, svojom osobnom imovinom i bez regresa","poslodavac, a za namjernu štetu i zaposlenik","osnivač pravne osobe kao osobni jamac za sve njezine obveze","država, putem nadležnog upravnog tijela koje nadzire poslovanje"], correct: 1 },
      { id: "b4q07a", question: "Regresno pravo pravne osobe prema osobi koja je štetu skrivila zastarijeva u roku od:", options: ["tri godine od dana nastanka štete za pravnu osobu","jedne godine od dana kada je saznala za štetnika","šest mjeseci od dana kad je šteta popravljena","pet godina od prestanka radnog odnosa štetnika"], correct: 2 },
      { id: "b4q08a", question: "Pravna osoba prestaje postojati:", options: ["u trenutku nastanka razloga za prestanak","danom otvaranja likvidacije ili stečaja","kad se podmire svi vjerovnici iz likvidacijske mase","brisanjem iz odgovarajućeg registra"], correct: 3 },
      { id: "b4q09a", question: "Trgovac nije:", options: ["ustanova koja trajno obavlja zdravstvenu djelatnost","obrtnik koji samostalno i trajno obavlja obrt radi dobiti","društvo s ograničenom odgovornošću kao pravna osoba","zadruga čiji članovi zajednički posluju radi zajedničke dobiti"], correct: 0 },
      { id: "b4q10a", question: "Ortaštvo i tajno društvo su:", options: ["pravne osobe privatnog prava s posebnom pravnom sposobnošću","trgovačka društva u širem smislu koja nisu pravne osobe","posebni oblici zaklade koji nemaju vlastitu imovinu i tijela","podružnice trgovačkih društava osnovane u inozemstvu"], correct: 1 },
      { id: "b4q11a", question: "Poduzeće se u današnjem pravu smatra:", options: ["tipom pravne osobe prema ZOO-u","oblikom trgovačkog društva s ograničenom odgovornošću","pravnim objektom, organiziranom gospodarskom cjelinom","ugovornom zajednicom osnivača društva"], correct: 2 },
      { id: "b4q12a", question: "Podružnica trgovačkog društva:", options: ["samostalno stječe prava, a obveze preuzima isključivo društvo","je zasebna pravna osoba s ograničenom sposobnošću u prometu","odgovara samo do iznosa imovine koju joj je društvo povjerilo","sastavni je dio društva, pa prava i obveze pripadaju društvu"], correct: 3 },
      { id: "b4q13a", question: "Obrt je prema stajalištu udžbenika:", options: ["djelatnost koju obavlja obrtnik, koji je pravni subjekt","pravna osoba čiji je osnivač obrtnik","poseban oblik poduzeća s vlastitom imovinom","zajednica osoba koja postoji do upisa u obrtni registar"], correct: 0 }
    ],
    fillBlanks: [
      { id: "b4f01a", sentence: "Pravne osobe čiji je supstrat imovina nazivaju se _______, a one čiji su supstrat osobe korporacije.", answer: "zaklade", hint: "Imovinska masa namijenjena općekorisnoj ili dobrotvornoj svrsi." },
      { id: "b4f02a", sentence: "Pravna sposobnost pravne osobe je posebna, odnosno ograničena _______ zbog koje je osnovana.", answer: "svrhom", hint: "Za razliku od fizičke osobe, nije univerzalna." },
      { id: "b4f03a", sentence: "Upis osnivanja u sudski registar ima _______ učinak jer bez njega pravna osoba ne nastaje.", answer: "konstitutivan", hint: "Suprotno od deklaratornog; stvara pravnu osobu." },
      { id: "b4f04a", sentence: "Pravna osoba izražava svoju volju putem svojih _______, koja mogu činiti jedna ili više fizičkih osoba.", answer: "tijela", hint: "Primjerice uprava ili skupština (organi)." },
      { id: "b4f05a", sentence: "Ako razlozi za prestanak postoje, a pretpostavke za otvaranje stečaja nisu ispunjene, provodi se _______.", answer: "likvidacija", hint: "Postupak koji pravna osoba provodi sama; ostatak se dijeli članovima." },
      { id: "b4f06a", sentence: "Trgovac samostalno i trajno obavlja gospodarsku djelatnost radi ostvarivanja _______.", answer: "dobitka", hint: "Višak prihoda nad rashodima." },
      { id: "b4f07a", sentence: "Zajednica članova budućeg društva do upisa društva u registar naziva se _______.", answer: "preddruštvo", hint: "Nije pravna osoba; ugovorna zajednica." },
      { id: "b4f08a", sentence: "Poduzeće je organizirana gospodarska cjelina i zato je pravni _______, a ne subjekt.", answer: "objekt", hint: "Može biti predmet prodaje ili zakupa." }
    ],
    learn: {
      id: "b4l01a",
      title: "Pravne osobe, trgovac, poduzeće",
      content: `<h3>Pojam pravne osobe</h3>
<p><strong>Pravna osoba</strong> je trajnije ustrojeno zajedništvo osoba (fizičkih i pravnih) radi ostvarenja zajedničkog cilja, utvrđenog <strong>temeljnim pravnim aktom</strong> (društveni ugovor, statut, pravila), s jedinstvenom unutarnjom organizacijom koja je u načelu neovisna o promjeni članova. To je društvena tvorevina kojoj je pravni poredak priznao svojstvo <em>pravnog subjekta</em>: ima vlastitu pravnu osobnost različitu od osobnosti članova, vlastita prava i obveze te pravnu, poslovnu i deliktnu sposobnost. <em>Čl. 16.</em> ZOO određuje da su sudionici obveznih odnosa fizičke i pravne osobe.</p>
<p>Teorije o pravnoj osobnosti pokušavaju objasniti zašto takva tvorevina uopće ima status osobe: <strong>teorija fikcije</strong> (osoba se samo zamišlja, a zakonodavac sam određuje pretpostavke), <strong>potvrdne teorije</strong> (organska, pravne realnosti, ustanove), <strong>odrične teorije</strong> (namjenske imovine, destinatara, kolektivnog vlasništva) i <strong>teorija realne egzistencije</strong>, koja traži stvaran supstrat, a to su osobe ili imovinska masa. Najbliža je pozitivnom pravu jer ujedinjuje ostale.</p>

<h3>Vrste pravnih osoba</h3>
<p>Dva su glavna kriterija podjele:</p>
<ul>
<li><strong>cilj i zadaća</strong>: pravne osobe <em>javnog prava</em> ostvaruju javne, opće ciljeve i interese (država, jedinice lokalne i područne samouprave, ustanove u pretežito javnom financiranju i nadzoru); sve ostale su pravne osobe <em>privatnog prava</em>. Dodatni kriteriji su izvor financiranja, osnivač i javne ovlasti.</li>
<li><strong>supstrat</strong>: <em>korporacije</em> nastaju na podlozi udruživanja osoba (članovi se mijenjaju, identitet ostaje), a <em>zaklade</em> na podlozi imovine namijenjene određenoj svrsi.</li>
</ul>
<p>Zaklade su imovine koje trajno služe općekorisnoj ili dobrotvornoj svrsi; <em>fundacije</em> to čine u određenom razdoblju, najviše pet godina. Samostalna zaklada nastaje pravnim poslom uz odobrenje upravnog tijela. <strong>Nesamostalne zaklade</strong> (nalog oporučitelja postojećoj pravnoj osobi) <strong>nisu pravne osobe</strong>.</p>
<p>Pozitivno hrvatsko pravo poznaje ove tipove: <strong>trgovačka društva</strong> (dioničko društvo, društvo s ograničenom odgovornošću, javno trgovačko društvo, komanditno društvo, gospodarsko interesno udruženje), <strong>političke stranke</strong>, <strong>udruge</strong> (slobodno i dobrovoljno udruživanje bez namjere stjecanja dobiti), <strong>ustanove</strong> (trajno obavljanje odgoja, obrazovanja, znanosti, kulture, zdravstva, socijalne skrbi i dr. ako se ne obavlja radi dobiti), <strong>vjerske zajednice</strong>, <strong>zadruge</strong> te <strong>zaklade i fundacije</strong>. Udruga koja nije pravna osoba podliježe propisima o ortaštvu.</p>

<h3>Nastanak</h3>
<p>Teorijski su potrebne tri pretpostavke: <strong>čvrsta i stalna unutarnja organizacija</strong>, <strong>zasebna imovina</strong> i <strong>pravna sposobnost</strong>. Prve dvije ne moraju uvijek postojati de lege lata (javno trgovačko i komanditno društvo nemaju organizaciju kakva se opisuje, a vlastitu imovinu ne moraju imati u trenutku nastanka). <strong>Jedino je pravna sposobnost uvijek nužna</strong>, jer je ona ta koja daje pravni subjektivitet.</p>
<p>Tri su sustava stjecanja pravne sposobnosti: <strong>koncesije</strong> (posebni akt upravnog tijela po diskrecijskoj ocjeni), <strong>slobodnog udruživanja</strong> (osnivanjem, prijava nema konstitutivan značaj) i <strong>normativnog akta</strong> (izravno propisom ili upisom u registar nakon provjere pretpostavki). U hrvatskom pravu prevladava posljednji, a <strong>upis u registar je konstitutivan</strong>. Prema <em>čl. 17. st. 5.</em> pravna osoba stječe pravnu sposobnost danom svojega nastanka, koji se utvrđuje posebnim propisima.</p>

<h3>Sposobnosti pravne osobe</h3>
<ul>
<li><strong>Pravna sposobnost</strong> je <em>posebna</em> (specijalna), ograničena svrhom osnivanja, za razliku od opće pravne sposobnosti fizičke osobe (<em>čl. 17. st. 1.</em>). Ipak, pravni poslovi koje pravna osoba sklopi s trećima izvan djelatnosti koje čine predmet njezina poslovanja su <strong>valjani</strong> (<em>čl. 274. st. 2.</em>).</li>
<li><strong>Poslovna sposobnost</strong> stječe se danom nastanka (<em>čl. 18. st. 2.</em>); volju očituju njezina <strong>tijela</strong> u poslovima i postupcima koje poduzimaju u tom svojstvu (<em>čl. 18. st. 5.</em>). Radnje tijela su radnje same pravne osobe. U sumnji se smatra da je osoba postupala kao tijelo ako treći nije znao niti je imao dovoljno razloga posumnjati (<em>čl. 18. st. 6.</em>). Pravne osobe postupaju u skladu sa statutom, ali ugovor sklopljen suprotno statutu ostaje na snazi osim ako je druga strana za to znala (<em>čl. 13.</em>).</li>
<li><strong>Deliktna sposobnost</strong> postoji od nastanka. Pravna osoba odgovara za štetu koju njezino <em>tijelo</em> prouzroči trećoj osobi u obavljanju ili u vezi s obavljanjem funkcija (<em>čl. 1062.</em>), a <em>poslodavac</em> za štetu zaposlenika u radu ili u svezi s radom (<em>čl. 1061.</em>). Za namjernu štetu oštećenik može tražiti naknadu i od zaposlenika. Regres prema štetniku postoji samo kod namjere ili krajnje nepažnje i zastarijeva za šest mjeseci od dana kad je šteta popravljena.</li>
</ul>

<h3>Prestanak</h3>
<p>Valja razlikovati <strong>razlog prestanka</strong> (istek vremena, postizanje svrhe, odluka članova, stečaj), <strong>postupak</strong> (likvidacija ili stečaj) i <strong>sam prestanak</strong>. Pravna osoba ne nestaje u trenutku nastanka razloga, jer prvo treba razriješiti postojeće odnose: dovršiti započete poslove, unovčiti imovinu, naplatiti tražbine i podmiriti vjerovnike iz likvidacijske ili stečajne mase. Ako su ispunjene pretpostavke za stečaj, postupak provodi sud, inače likvidaciju provodi sama pravna osoba. Pravna osoba prestaje <strong>brisanjem iz registra</strong>.</p>

<h3>Trgovac</h3>
<p>Trgovac je osoba koja <strong>samostalno</strong> (u svoje ime i za svoj račun) i <strong>trajno</strong> (kao zanimanje, ne prigodno) obavlja <strong>gospodarsku djelatnost radi ostvarivanja dobitka</strong>. Izostanak i jednog obilježja oduzima svojstvo trgovca. Pravni oblik nije bitan, ali <em>obrtnici</em>, <em>trgovci pojedinci</em> i <em>trgovačka društva</em> uvijek su trgovci; trgovci su i zadruge. Trgovačka društva u užem smislu su pravne osobe (dioničko društvo, društvo s ograničenom odgovornošću, komanditno, javno i gospodarsko interesno udruženje), a u širem smislu uključuju i <strong>ortaštvo</strong> i <strong>tajno društvo</strong>, koji su samo ugovorne zajednice. <strong>Ustanove, političke stranke, vjerske zajednice i udruge nemaju svojstvo trgovca.</strong> Razlika je važna jer o njoj ovisi je li ugovor trgovački u smislu <em>čl. 14.</em>.</p>

<h3>Entiteti koji nisu pravni subjekti</h3>
<table>
<thead><tr><th>Entitet</th><th>Bit</th><th>Tko je nositelj prava i obveza</th></tr></thead>
<tbody>
<tr><td><strong>Obrt</strong></td><td>djelatnost koju obavlja obrtnik</td><td>obrtnik</td></tr>
<tr><td><strong>Poduzeće</strong></td><td>organizirana gospodarska cjelina (stvari, prava, sve potrebno za djelatnost); pravni objekt</td><td>njezin nositelj, odnosno imatelj</td></tr>
<tr><td><strong>Podružnica</strong></td><td>sastavni dio trgovačkog društva (naziva se i predstavništvo, poslovna jedinica, filijala)</td><td>trgovačko društvo</td></tr>
<tr><td><strong>Preddruštvo</strong></td><td>ugovorna zajednica od društvenog ugovora do upisa u registar</td><td>fizičke osobe koje su stekle prava, odnosno preuzele obveze</td></tr>
</tbody>
</table>
<p>Poduzeće je nekada bilo tip pravne osobe, dok se primjenjivao Zakon o poduzećima iz 1988. Danas je to pravni <strong>objekt</strong>: može biti predmet ugovora, kao što se prodavati ili davati u zakup mogu i pojedine stvari.</p>`
    }
  },

  objektiPrava: {
    id: "b5cat1",
    name: "Objekti: stvari, nematerijalna dobra, imovina",
    icon: "fa-cubes",
    color: "#0f766e",
    flashcards: [
      { id: "b5k01a", question: "Što je objekt (predmet) prava i koji su mu oblici?", answer: "Sve što je dovoljno određeno, pod ljudskom kontrolom i nije isključeno prirodom ili propisom; to su stvari, činidba, novac, nematerijalna dobra, prava, imovina i osobna dobra.", explanation: "Subjekt uvijek ima pravo na nečemu ili na nešto; to je objekt. Odgovara na pitanje na čemu postoje ovlasti imatelja prava i dužnosti druge strane." },
      { id: "b5k02a", question: "Kako teorija definira stvar u građanskopravnom smislu?", answer: "Materijalni dio prirode koji se osjetilima zamjećuje, prostorno je ograničen, podvrgnut ljudskoj vlasti i postoji u sadašnjosti ili će doista nastati.", explanation: "Pojam se razlikuje od stvari u drugim znanostima. Čovjek kao biće ne može biti objekt stvarnih prava; životinje se zakonom ne izjednačuju posve sa stvarima." },
      { id: "b5k04a", question: "Koji su entiteti zakonom izjednačeni sa stvarima?", answer: "Prirodne snage podložne ljudskoj vlasti, idealni dijelovi stvari, neka prava (plodouživanje, zalog), pravo građenja i nematerijalizirani vrijednosni papiri.", explanation: "Teorijski spor: postoje li netjelesne stvari ili samo netjelesni entiteti koji se tretiraju kao stvari. U praksi nema većih poteškoća." },
      { id: "b5k05a", question: "Kako se stvari dijele prema prometnoj sposobnosti?", answer: "Na stvari u prometu (pravilo), stvari ograničene u prometu (oružje, lijekovi, opasne tvari) i stvari izvan prometa (opća dobra).", explanation: "Prometna sposobnost je pravilo, a njezino ograničenje iznimka. Stavljanje stvari izvan prometa zakonom za vlasnike ima učinke jednake izvlaštenju." },
      { id: "b5k06a", question: "Što su opća dobra i što je s dijelom izdvojenim iz njih?", answer: "Dijelovi prirode koje ne može posjedovati nitko pojedinačno, a svi ih smiju rabiti: zrak, voda u rijekama, jezerima i moru, morska obala. Izdvojeni dio je pokretna stvar.", explanation: "Boca napunjena morskom vodom je posebna pokretna stvar koja može biti objekt imovinskih prava; vlasništvo se stječe prisvojenjem. O općim dobrima brine država." },
      { id: "b5k07a", question: "Po čemu se razlikuju pokretnine i nekretnine?", answer: "Pokretnine se mogu premjestiti bez povrede biti (supstancije); nekretnine su zemljišne čestice sa svime trajno spojenim. Nekretnine i prava na njima upisuju se u zemljišne knjige.", explanation: "Pokretna stvar se pravno smatra nepokretnom ako je pripadak nekretnine. U sumnji je li stvar pokretna ili nepokretna, smatra se pokretnom. Kupoprodaja nekretnine traži pisani oblik (čl. 377.)." },
      { id: "b5k08a", question: "Kako se razlikuju generične i individualno određene stvari?", answer: "Generične se određuju po rodu, broju i mjeri (brašno, nafta), a individualno određene jesu jedinstven primjerak ili su kao takve određene poslom.", explanation: "Genus non perit: obveza na generične stvari ne prestaje propašću stvari koje dužnik ima (čl. 209.), osim ako se uzimaju iz određene mase pa propadne cijela masa." },
      { id: "b5k10a", question: "Što su potrošne, a što djeljive stvari?", answer: "Potrošne se jednokratnom uporabom uništavaju ili im se vidljivo smanjuje supstancija. Djeljive se mogu rastaviti na istovrsne dijelove bez gubitka biti ili nerazmjernog pada vrijednosti.", explanation: "Dioba može biti fizička (pokretnine), geometrijska (nekretnine), civilna (prodaja i podjela iznosa) ili idealna (razlomci). Nedjeljive stvari u obveznom pravu daju nerazdjeljive obveze." },
      { id: "b5k11a", question: "Što su sastavljene stvari i po čemu se dijelovi dijele na bitne i nebitne?", answer: "Sastavljene nastaju spajanjem jednostavnih stvari u novu cjelinu. Dio je nebitan ako se može odvojiti bez oštećenja dijela ili ostatka, a inače je bitan.", explanation: "Na nebitnom dijelu može postojati pravo treće osobe različito od prava na cijeloj stvari, ako je utemeljeno na posebnom pravnom temelju." },
      { id: "b5k12a", question: "Što je pripadak (pertinencija)?", answer: "Samostalna pokretna stvar koju je vlasnik pretvorio u sporednu: trajno služi gospodarskoj svrsi glavne stvari, ne postaje njezinim dijelom i slijedi njezinu pravnu sudbinu.", explanation: "Vlasnik mora biti vlasnik i glavne stvari i pripatka; osim njegove volje traži se objektivni element, tj. da se stvar u prometu shvaća kao pripadak (primjerice daljinski upravljač i televizor)." },
      { id: "b5k13a", question: "Što su plodovi i kako se dijele?", answer: "Proizvodi i prinosi koji nastaju od stvari ili prava. Neposredni (prirodni) nastaju od same stvari, posredni (civilni) posredovanjem pravnog odnosa, npr. najamnina, zakupnina, kamate.", explanation: "Plod ne smije umanjiti supstanciju plodonosne stvari; inače je riječ o dijelu stvari koji se odvojio. Širi je pojam koristi: plodovi i druge prednosti uporabe." },
      { id: "b5k14a", question: "Što je ukupnost stvari (universitas rerum)?", answer: "Zbroj fizički samostalnih, međusobno usklađenih stvari ujedinjenih zajedničkom gospodarskom svrhom i zajedničkim nazivom u prometu, npr. stado ili biblioteka.", explanation: "Objekt prava nisu skupna stvar kao takva nego pojedinačne stvari koje je čine. Komplementarne stvari (šah, par cipela) tvore cjelinu koja bez jedne stvari nije normalno uporabljiva." },
      { id: "b5k15a", question: "Mogu li buduće stvari biti objekt prava?", answer: "Ne stvarnih prava, jer stvar mora postojati da bi se individualizirala; mogu biti objekt činidbe davanja u obveznom pravu.", explanation: "Za buduće stvari postoji samo pravna osnova stjecanja stvarnih prava. Propašću stvari propadaju stvarna prava na njoj, ali ne nužno i sva obvezna prava." },
      { id: "b5k16a", question: "Što je činidba i u kojim se oblicima javlja?", answer: "Pozitivna ili negativna ljudska radnja koju je dužnik dužan ispuniti: davanje, činjenje, propuštanje ili trpljenje (čl. 269. st. 1.).", explanation: "Davanje uvijek podrazumijeva stvari. Trpljenje je propuštanje sprečavanja TUĐE radnje, a propuštanje je nečinjenje vlastite radnje." },
      { id: "b5k17a", question: "Kakva mora biti činidba i što je kad takva nije (čl. 269., 270.)?", answer: "Moguća, dopuštena te određena ili odrediva; inače je ugovor ništetan, osim ugovora s odgodnim uvjetom ili rokom ako činidba postane valjana prije ispunjenja uvjeta ili roka.", explanation: "Objektivna nemogućnost vodi ništetnosti, a subjektivna ne utječe na valjanost. Dopuštena je svaka činidba unutar granica slobode: Ustav, prisilni propisi, moral." },
      { id: "b5k18a", question: "Što je novac u pravnom smislu?", answer: "Zamjenjiva tjelesna pokretna stvar s nominalnom vrijednosti u novčanoj jedinici, koju izdaje ovlaštena osoba i koju propisi određuju kao sredstvo ispunjenja novčanih obveza.", explanation: "Žiralni (knjiški) novac je tražbina prema banci, a virtualni novac nije zakonsko sredstvo plaćanja nego ugovoreni način plaćanja. Numizmatički novac nije novac." },
      { id: "b5k19a", question: "Što su osobna dobra i može li se njima raspolagati?", answer: "Neimovinska dobra (život, zdravlje, ugled, čast, ime, privatnost) zaštićena pravima osobnosti (čl. 19.); neodvojiva su od osobe, neprenosiva i nenasljediva.", explanation: "Imaju ih i pravne osobe, osim onih vezanih uz biološku bit: pravo na tvrtku, poslovnu tajnu, ugled i slobodu privređivanja. Ne mogu biti valjan objekt činidbe." },
      { id: "b5k20a", question: "Koja su nematerijalna dobra i čime se štite?", answer: "Autorsko djelo, izum, znak, dizajn i tvrtka: rezultati poglavito intelektualne stvaralačke snage, zaštićeni subjektivnim apsolutnim pravima (autorsko, industrijsko vlasništvo, pravo na tvrtku).", explanation: "Patent štiti izum (nov, inventivan, industrijski primjenjiv), žig znak, a tvrtka je ime pod kojim društvo posluje i koje se upisuje u sudski registar." },
      { id: "b5k21a", question: "Kakva prava mogu biti pravni objekti?", answer: "Samo subjektivna i prenosiva prava, npr. dionice, poslovni udjeli, imovinska autorska prava; objektivno pravo i neodvojiva osobna prava ne mogu.", explanation: "Prenosivost je potrebna jer prijenos pravnim poslom i zalaganje pretpostavljaju prenosivost objekta." },
      { id: "b5k22a", question: "Što je imovina kao pravna kategorija?", answer: "Skup subjektivnih imovinskih prava jednog nositelja; ne čine je stvari ni činidbe, nego prava čija se vrijednost može izraziti u novcu. Obveze su teret imovine, ne njezin dio.", explanation: "Stvari na kojima subjekt ima prava čine imovinsku masu. Stvar može biti ničija (res nullius), ali imovina ne može biti bez nositelja. Pravna teorija ne poznaje negativnu imovinu." }
    ],
    quiz: [
      { id: "b5q01a", question: "U obveznom pravu stvari su:", options: ["objekt činidbe davanja","objekt svake obveze","objekt vjerovnikova prava","objekt ugovora o djelu"], correct: 0 },
      { id: "b5q02a", question: "Atmosferski zrak i morska obala spadaju u:", options: ["stvari koje su ograničene u prometu zbog javnog interesa","opća dobra, odnosno stvari izvan prometa","državne nekretnine upisane u zemljišne knjige kao vlasništvo države","pripatke zemljišta koje se nalazi uz more"], correct: 1 },
      { id: "b5q03a", question: "U sumnji je li stvar pokretna ili nepokretna, smatra se da je:", options: ["nepokretna, zbog sigurnosti prometa","nepokretna, ako je upisana u registar","pokretna","ni pokretna ni nepokretna dok se ne utvrdi"], correct: 2 },
      { id: "b5q04a", question: "Obveza predaje 100 kilograma pšeničnog brašna propadne požarom u dužnikovu skladištu. Obveza:", options: ["prestaje jer je predmet obveze propao bez krivnje","prestaje, a dužnik odgovara za štetu zbog propasti","prelazi na osiguravatelja koji je pokrio požarni rizik","ne prestaje jer generične stvari ne propadaju"], correct: 3 },
      { id: "b5q05a", question: "Pripadak (pertinencija) je:", options: ["samostalna pokretna stvar koja trajno služi svrsi glavne stvari","nebitni dio glavne stvari koji se može odvojiti bez oštećenja","prinos koji stvar daje posredovanjem nekog pravnog odnosa stranaka","zbroj stvari ujedinjenih zajedničkim nazivom i gospodarskom svrhom"], correct: 0 },
      { id: "b5q06a", question: "Najamnina i kamate su:", options: ["neposredni (prirodni) plodovi stvari","posredni (civilni) plodovi","pripadnosti glavne stvari na kojoj se nalaze","bitni dijelovi stvari od koje potječu"], correct: 1 },
      { id: "b5q07a", question: "Buduća stvar može biti objekt:", options: ["prava vlasništva prije nego nastane","zaloga prije nego što nastane","činidbe davanja u obveznom pravu","prava služnosti na zemljištu"], correct: 2 },
      { id: "b5q08a", question: "Trpljenje se kao oblik činidbe razlikuje od propuštanja po tome što je:", options: ["nesprečavanje tuđe radnje, a ne propuštanje vlastite","propuštanje vlastite radnje koje ne traži nikakvu tuđu radnju","uvijek vezano uz davanje stvari koje dužnik predaje vjerovniku","dopušteno samo kod ugovora o isključivoj licenciji i sličnih ugovora"], correct: 0 },
      { id: "b5q09a", question: "Činidba koju nitko ne može ispuniti je objektivno nemoguća, a ugovor je:", options: ["pobojan, uz mogućnost konvalidacije","ništetan","valjan, uz odgovornost dužnika za štetu","valjan do otvaranja stečaja"], correct: 1 },
      { id: "b5q10a", question: "Žiralni (knjiški) novac je pravno:", options: ["zakonsko sredstvo plaćanja svakog vjerovnika","tjelesna pokretna stvar s nominalnom vrijednošću","novčana tražbina imatelja računa prema banci","ugovoreni način plaćanja bez novčane vrijednosti"], correct: 2 },
      { id: "b5q11a", question: "Osobna dobra, prema pravnoj prirodi pripadajućih prava:", options: ["mogu se naslijediti, ali se ne mogu prenositi pravnim poslom","mogu se prenijeti pravnim poslom uz primjerenu naknadu","ima ih samo fizička osoba, a pravna osoba ih nema","neodvojiva su od osobe, neprenosiva i nenasljediva"], correct: 3 },
      { id: "b5q12a", question: "Nematerijalno dobro koje štiti tvrtka jest:", options: ["ime pod kojim trgovačko društvo posluje u prometu","vanjski izgled proizvoda u cijelosti ili dijela","originalna intelektualna tvorevina s individualnim karakterom","nov i industrijski primjenjiv rezultat stvaralačkog rada"], correct: 0 },
      { id: "b5q13a", question: "Imovinu kao pravnu kategoriju čine:", options: ["sve stvari i činidbe koje subjekt ima u svojoj vlasti","subjektivna imovinska prava jednog nositelja","aktiva umanjena za sve njegove dospjele obveze","sve stvari na kojima subjekt ima posjed ili vlasništvo"], correct: 1 },
      { id: "b5q14a", question: "Jamstvena funkcija imovine znači da:", options: ["država jamči za dugove svakog građanina","imovina se ne može prenijeti bez suglasnosti vjerovnika","imovina dužnika služi vjerovniku za namirenje tražbine","imovina je uvijek izuzeta iz ovrhe u cijelosti"], correct: 2 }
    ],
    fillBlanks: [
      { id: "b5f01a", sentence: "Stvar koja se u prometu određuje po rodu, broju i mjeri naziva se _______ stvar.", answer: "generična", hint: "Suprotno od individualno određene (species)." },
      { id: "b5f02a", sentence: "Nekretnine i stvarna prava na njima upisuju se u _______ knjige.", answer: "zemljišne", hint: "Javna knjiga koju vodi sud za nekretnine." },
      { id: "b5f03a", sentence: "Ako je činidba nemoguća, nedopuštena ili neodrediva, ugovor je _______ (čl. 270.).", answer: "ništetan", hint: "Najteža sankcija nevaljanosti; sud pazi na nju po službenoj dužnosti." },
      { id: "b5f04a", sentence: "Obveze nisu dio imovine, nego njezin _______.", answer: "teret", hint: "Suvremena teorija ne poznaje negativnu imovinu." },
      { id: "b5f05a", sentence: "Autorsko djelo štiti se autorskim pravom, izum patentom, a znak _______.", answer: "žigom", hint: "Isključivo pravo nositelja na razlikovni znak proizvoda ili usluga." },
      { id: "b5f06a", sentence: "Stvar koja trajno služi gospodarskoj svrsi glavne stvari, ali joj ne postaje dijelom, zove se _______.", answer: "pripadak", hint: "Latinski pertinencija." },
      { id: "b5f07a", sentence: "Neposredni plodovi su prirodni, a posredni se nazivaju _______ plodovi.", answer: "civilni", hint: "Primjerice kamate ili zakupnina." },
      { id: "b5f08a", sentence: "Samo subjektivno i _______ pravo može biti pravni objekt, npr. dionica ili poslovni udjel.", answer: "prenosivo", hint: "Mora se moći otuđiti ili založiti." }
    ],
    learn: {
      id: "b5l01a",
      title: "Objekti prava: stvari, činidba, novac, nematerijalna dobra, prava i imovina",
      content: `<h3>Objekt prava</h3>
<p>Pravni subjekt uvijek ima subjektivno pravo na nečemu ili na nešto; to je <strong>objekt (predmet) prava</strong>. Objekt može biti sve što je dovoljno definirano, odredivo i individualizirano, pod ljudskom kontrolom i što prirodom ili propisom nije isključeno kao mogući objekt prava. Objekti prava su: <strong>stvari, činidba, novac, nematerijalna dobra, prava, imovina i osobna dobra</strong>.</p>

<h3>Stvari</h3>
<p>Stvari su objekt prava u stvarnom i nasljednom pravu, a u obveznom pravu <strong>objekt činidbe davanja</strong>. U građanskom pravu stvar je materijalni dio prirode koji se osjetilima zamjećuje, prostorno je ograničen, podvrgnut ljudskoj vlasti i postoji u sadašnjosti ili će doista nastati. Čovjek kao biće ne može biti objekt stvarnih prava, a dijelovi tijela i truplo su u posebnom pravnom režimu. Zakonom su sa stvarima izjednačeni <em>prirodne snage podložne ljudskoj vlasti, idealni dijelovi stvari, neka prava, pravo građenja</em> te nematerijalizirani vrijednosni papiri. Teorija se spori postoje li netjelesne stvari ili samo netjelesni entiteti koji se tretiraju kao stvari; u praksi to ne stvara poteškoće.</p>

<h4>Vrste stvari prema prometnoj sposobnosti</h4>
<ul>
<li><strong>stvari u prometu</strong> (<em>res in commercio</em>): mogu biti objekt svih subjektivnih imovinskih prava i činidaba; to je pravilo;</li>
<li><strong>stvari ograničene u prometu</strong>: promet je ograničen iz političkih, gospodarskih, zdravstvenih, socijalnih i drugih razloga (oružje, lijekovi, droge, plemeniti metali);</li>
<li><strong>stvari izvan prometa</strong> (<em>res extra commercium</em>): opća dobra (zrak, voda u rijekama, jezerima i moru, morska obala) koja ne mogu biti u vlasti pojedinca, ali ih svi smiju rabiti, te stvari kojima zakon oduzme sposobnost pripadanja pojedincu. Izdvojeni dio (boca morske vode) je pokretna stvar. Oduzimanje sposobnosti biti objektom vlasništva ima za dotadašnje vlasnike učinak izvlaštenja.</li>
</ul>

<h4>Vrste stvari prema prirodnim svojstvima</h4>
<table>
<thead><tr><th>Podjela</th><th>Bit</th><th>Pravni značaj</th></tr></thead>
<tbody>
<tr><td><strong>Pokretne / nepokretne</strong></td><td>mogu li promijeniti položaj u prostoru bez povrede biti; nekretnine su zemljišne čestice sa svime trajno spojenim</td><td>nekretnine i prava na njima u zemljišnim knjigama; ugovor o kupoprodaji nekretnine u pisanom obliku (čl. 377.); u sumnji pokretna stvar; pokretni pripadak nekretnine pravno je nepokretan</td></tr>
<tr><td><strong>Generične / individualno određene</strong></td><td>rod, broj, mjera naspram jedinstvenog primjerka</td><td>genus non perit (čl. 209.); kod zakašnjenja vjerovnik može nabaviti stvar istog roda (čl. 76.)</td></tr>
<tr><td><strong>Zamjenjive / nezamjenjive</strong></td><td>objektivna prirodna kakvoća, ali i volja stranaka</td><td>subjektivna zamjenjivost nema veze s generičnošću</td></tr>
<tr><td><strong>Potrošne / nepotrošne</strong></td><td>uništavaju li se prvom normalnom uporabom</td><td>volja stranaka može potrošnu stvar držati nepotrošnom</td></tr>
<tr><td><strong>Djeljive / nedjeljive</strong></td><td>mogu li se razdvojiti na istovrsne dijelove bez gubitka biti i nerazmjernog pada vrijednosti</td><td>fizička, geometrijska, civilna i idealna dioba</td></tr>
<tr><td><strong>Jednostavne / sastavljene</strong></td><td>samostalna organska cjelina naspram spoja jednostavnih u novu cjelinu</td><td>dijelovi su bitni ili nebitni, ovisno o odvojivosti bez oštećenja</td></tr>
</tbody>
</table>
<p><strong>Pripadnosti.</strong> Pripadnost stvari je svaki njezin dio, prirast, plodovi dok se ne odvoje, pripadak i prava u korist nekretnine. <strong>Pripadak (pertinencija)</strong> je samostalna pokretna stvar koju je vlasnik (koji je vlasnik obiju stvari) pretvorio u sporednu stvar koja trajno služi gospodarskoj svrsi glavne, ali joj ne postaje dijelom; slijedi njezinu pravnu sudbinu. Osim volje vlasnika traži se i objektivni element, odnosno da se stvar u prometu shvaća kao pripadak. <strong>Plodovi</strong> su proizvodi i prinosi stvari ili prava: <em>neposredni</em> (prirodni) i <em>posredni</em> (civilni: najamnine, zakupnine, kamate). <strong>Koristi</strong> su širi pojam i obuhvaćaju plodove i druge prednosti uporabe.</p>
<p><strong>Ukupnost stvari</strong> (<em>universitas rerum</em>): zbroj fizički samostalnih stvari ujedinjenih zajedničkom gospodarskom svrhom i nazivom (stado, biblioteka). Objekt prava su pojedinačne stvari, a ne skupna stvar. <em>Komplementarne</em> stvari čine cjelinu koja bez jedne ne može normalno služiti (šah, par cipela).</p>
<p><strong>Postojanje:</strong> stvari mogu biti propale, postojeće i buduće. Buduće stvari ne mogu biti objekt stvarnih prava, ali mogu biti objekt činidbe davanja u obveznom pravu.</p>

<h3>Činidba</h3>
<p>Činidba je objekt obveze: svaka pozitivna ili negativna ljudska radnja koju je dužnik dužan ispuniti vjerovniku. Oblici su <strong>davanje, činjenje, propuštanje i trpljenje</strong> (<em>čl. 269. st. 1.</em>). Davanje podrazumijeva stvari, ali nije isto što i predaja: davanje je samo kad se predajom prenosi stvarno pravo. Trpljenje je propuštanje sprečavanja tuđe radnje.</p>
<p>Činidba mora biti <strong>moguća, dopuštena i određena, odnosno odrediva</strong> (<em>čl. 269. st. 2.</em>). Ako nije, ugovor je <strong>ništetan</strong> (<em>čl. 270. st. 1.</em>); iznimno je valjan ugovor s odgodnim uvjetom ili rokom ako činidba postane valjana prije ispunjenja uvjeta ili isteka roka (<em>st. 2.</em>). Objektivna (apsolutna) nemogućnost vodi ništetnosti, a subjektivna (relativna) ne utječe na valjanost. Dopuštene su sve činidbe koje nisu protivne Ustavu, prisilnim propisima i moralu društva.</p>

<h3>Novac</h3>
<p>Novac je u pravnom smislu <strong>zamjenjiva tjelesna pokretna stvar</strong> s nominalnom vrijednošću izraženom u novčanoj jedinici, koju izdaje ovlaštena osoba i koju prisilni propisi određuju kao sredstvo ispunjenja novčanih obveza. Bit mu nije u materijalnosti, nego u vrijednosti; zato je važan prije svega kao objekt činidbe u obveznom pravu. Novac je sredstvo razmjene i opće mjerilo vrijednosti. <strong>Zakonsko sredstvo plaćanja</strong> je ono što je vjerovnik dužan primiti i bez pristanka. <strong>Žiralni (knjiški) novac</strong> je pravno novčana tražbina imatelja računa prema banci, a <strong>virtualni novac</strong> nije zakonsko sredstvo plaćanja nego ugovoreni način plaćanja. Numizmatički novac nije novac.</p>
<p>Vrijednost dobara u novcu je <strong>cijena</strong>. Dobra su <em>procjenjiva</em> ili <em>neprocjenjiva</em>, a cijena može biti <em>redovita</em> (tržišna), <em>izvanredna</em> (povećana subjektivna vrijednost koja se može objektivno procijeniti) ili <em>afekcijska</em> (vrijednost za imatelja prema njegovu osobnom odnosu). Važne su pri naknadi štete.</p>

<h3>Nematerijalna dobra</h3>
<p><strong>Osobna dobra</strong> (život, tijelo, zdravlje, ugled, čast, dostojanstvo, ime, privatnost, sloboda) štite se <strong>pravima osobnosti</strong> (<em>čl. 19.</em>). Pravna osoba ima ih sve osim onih vezanih uz biološku bit (ugled, čast, ime odnosno tvrtka, poslovna tajna, sloboda privređivanja). Neodvojiva su od osobe, pa su <strong>neprenosiva i nenasljediva</strong> i ne mogu biti valjan objekt činidbe.</p>
<p><strong>Druga nematerijalna dobra</strong> su duhovna dobra: <em>autorsko djelo</em> (originalna intelektualna tvorevina individualnog karaktera, štiti se autorskim pravom koje obuhvaća moralna i imovinska prava), <em>izum</em> (nov, inventivan i industrijski primjenjiv rezultat; isključivo pravo iskorištavanja je patent), <em>znak</em> (razlikovni znak proizvoda ili usluga; štiti se kao žig), <em>dizajn</em> (vanjski izgled proizvoda) i <em>tvrtka</em> (ime pod kojim trgovačko društvo posluje; štiti se u pravu trgovačkih društava). Sva se štite subjektivnim apsolutnim pravima.</p>

<h3>Prava kao objekti</h3>
<p>Prava mogu biti objekt činidbe (dionice se mogu darovati) i objekt prava u stvarnom pravu (poslovni udjel se može založiti). Nužno je da su <strong>subjektivna i prenosiva</strong>. Objektivno pravo i subjektivna prava neodvojiva od imatelja (prava osobnosti, strogo osobna imovinska prava) ne mogu biti pravni objekt. Autorsko pravo je u cjelini neprenosivo, ali se izvršavanje pojedinih imovinskih prava može prenijeti.</p>

<h3>Imovina</h3>
<p>Imovina kao pravna kategorija je <strong>skup subjektivnih imovinskih prava jednog nositelja</strong>. Ne čine je stvari ni činidbe, nego prava čija je vrijednost izraziva u novcu; stvari i činidbe ulaze u nju samo kao objekti tih prava. <em>Imovinska masa</em> je skup stvari na kojima subjekt ima prava. Imovina ne postoji bez nositelja (stvar može biti ničija, imovina ne može), a prestankom nositelja prelazi sukcesijom na sljednike. Obveze nisu dio imovine nego njezin teret, pa pravna teorija ne poznaje negativnu imovinu. U propisima se pojam često rabi neprecizno, kao gospodarska ili knjigovodstvena kategorija.</p>
<ul>
<li><strong>funkcije:</strong> jamstvena (imovina dužnika osigurava namirenje vjerovnika) i olakšavanje prometa;</li>
<li><strong>karakteristike:</strong> <em>jedinstvenost</em> (svaki subjekt ima jednu imovinu; posebni fondovi samo ako ih zakon predviđa) i <em>identitet</em> (ostaje ista unatoč ulasku i izlasku dijelova);</li>
<li>za namirenje je mjerodavna <em>sadašnja</em> dužnikova imovina; prijašnji dijelovi uzimaju se samo <strong>pobijanjem</strong> dužnikovih pravnih radnji; pojedine stvari i prava izuzeti su iz ovrhe.</li>
</ul>`
    }
  },

  pravneCinjenice: {
    id: "b6cat1",
    name: "Pravne činjenice",
    icon: "fa-clipboard-check",
    color: "#a16207",
    flashcards: [
      { id: "b6k01a", question: "Što su pravne činjenice?", answer: "Činjenice uz čije postojanje pravo veže pravne posljedice; navode se u hipotezama pravnih normi.", explanation: "Postoje činjenice uz koje pravo ne veže nikakve posljedice, a pravne činjenice izazivaju pravne posljedice. Pravna norma opisuje hipotetičko stanje, a konkretan odnos nastaje kad se ostvari i posljednja činjenica koju hipoteza traži." },
      { id: "b6k02a", question: "Prema kojim se kriterijima dijele pravne činjenice?", answer: "Prema vrsti (vanjske činjenice i ljudske radnje) i prema potrebi stvarnog postojanja (pretpostavke te presumpcije i fikcije).", explanation: "To su dva najmanje kriterija. Prvi pita što je činjenica po naravi, drugi mora li se doista zbiti u stvarnosti." },
      { id: "b6k03a", question: "Što su vanjske činjenice (prirodni događaji)?", answer: "Činjenice koje nastaju bez sudjelovanja volje sudionika (smrt, protjecanje vremena, elementarna nepogoda), bez pravno relevantne uzročne veze s ljudskom radnjom.", explanation: "Neki se događaji pripisuju subjektu zbog propuštanja pravne dužnosti. Smrt može biti i prirodni događaj i posljedica ljudske radnje, ovisno o okolnostima." },
      { id: "b6k04a", question: "Što su ljudske radnje kao pravne činjenice?", answer: "Manifestacije ljudske volje za koje su vezani pravni učinci; volju treba shvatiti široko, kao pokazanu volju da se poduzme radnja ili propuštanje.", explanation: "Ne mora postojati volja usmjerena na pravni učinak. Vozač motornog vozila koji vozi s najvećom pažnjom ipak je volju pokazao samom vožnjom." },
      { id: "b6k05a", question: "Kako se ljudske radnje dijele?", answer: "Na dopuštene (u dijelu literature pravne radnje) i nedopuštene, tj. protupravne radnje, koje se zovu delikti.", explanation: "U građanskom pravu se uz delikt dodaje atribut građanski radi razlike od kaznenog prava. U dijelu literature pravne radnje obuhvaćaju i dopuštene i nedopuštene radnje." },
      { id: "b6k06a", question: "Po čemu se pravna radnja razlikuje od pravnog posla?", answer: "Pravna radnja je šira: postiže bilo koji pravni učinak, a pravni posao postiže nastanak, promjenu ili prestanak pravnog odnosa. Pravni posao je vrsta pravne radnje.", explanation: "Pravne radnje su i priopćenja i činjenične radnje (npr. utemeljenje prebivališta), a pravni posao im je po važnosti posebno istaknut član." },
      { id: "b6k07a", question: "Što su pretpostavke?", answer: "Pravne činjenice koje doista postoje u stvarnosti, a potrebne su za nastanak pravnog odnosa.", explanation: "Izraz se u pravu razlikuje od svakidašnjeg (nesigurnost glede postojanja činjenice). U praksi se često rabi šire, za ukupnost svega potrebnog za pravnu posljedicu." },
      { id: "b6k08a", question: "Što je predmnjeva (presumpcija)?", answer: "Pravna činjenica koju propisi smatraju postojećom, bez potrebe dokazivanja njezina stvarnog postojanja; u propisima se često izražava riječima „smatra se“.", explanation: "Izraz „dokazana“ može zavarati jer je dokazivanje postupovna radnja, pa je preciznije reći da je predmnjeva činjenica koju propisi smatraju postojećom." },
      { id: "b6k09a", question: "Koje vrste predmnjeva postoje?", answer: "Oborive (praesumptio iuris tantum), kod kojih je dopušten dokaz suprotnoga, i neoborive (praesumptio iuris et de iure), kod kojih dokaz suprotnoga nije dopušten.", explanation: "Kod neoborive predmnjeve smatra se konačno dokazanim stanje utvrđeno predmnjevom." },
      { id: "b6k10a", question: "Koji je primjer oborive predmnjeve u ZOO-u?", answer: "Izlaganje robe s naznakom cijene smatra se ponudom ako drukčije ne proizlazi iz okolnosti slučaja ili običaja (čl. 255.).", explanation: "Dopušteno je dokazivati da drukčije proizlazi iz okolnosti ili običaja. Slično: dijete se smatra rođenim živo ako se ne utvrdi suprotno (čl. 17. st. 3.)." },
      { id: "b6k11a", question: "Što je posebnost neoborive predmnjeve prema oborivoj?", answer: "Neoboriva se naziva i pravnom predmnjevom o pravu: konačno se drži dokazano ne samo činjenicu nego i pravo iz nje, dok oboriva drži dokazanom samo činjenicu.", explanation: "Primjeri neoborivih: poznavanje objavljenih propisa, priopćenje svakome onoga što je objavljeno u službenom listu, poznavanje stanja upisanog u zemljišnim knjigama." },
      { id: "b6k12a", question: "Što je fikcija?", answer: "Pravna činjenica za koju se zna da se nije dogodila ili da se nikad neće dogoditi, ali se uzima kao da se dogodila da bi mogao nastati, promijeniti se ili prestati pravni odnos.", explanation: "Fikcije postoje jer zakonodavac smatra poželjnim nastanak, promjenu, produžetak ili prestanak odnosa zbog nekog interesa pa unosi fikciju u normu." },
      { id: "b6k13a", question: "Koji je primjer fikcije u ZOO-u?", answer: "Punomoć ne prestaje smrću davatelja ako se započeti posao ne može prekinuti bez štete za pravne sljednike (čl. 318. st. 3.): fingira se da je opunomoćitelj živ.", explanation: "Zastupati se može samo živu osobu, pa se fingira da opunomoćitelj još živi kako njegovim nasljednicima ne bi nastala šteta." },
      { id: "b6k14a", question: "Po čemu se presumpcija razlikuje od fikcije?", answer: "Predmnjevana činjenica se MOŽE zbiti i propisi je drže postojećom; kod fikcije se zna da se nije zbila ili se ne može zbiti, a ipak se uzima kao da jest.", explanation: "I jedno i drugo su činjenice za koje pravna pravila nalažu da se uzmu kao postojeće, bez obzira jesu li doista nastale." },
      { id: "b6k15a", question: "Koji je primjer presumpcije radnje u ZOO-u (čl. 604. st. 2.)?", answer: "Ako naručitelj na poziv izvođača bez opravdanog razloga ne pregleda i ne primi izvršeni rad, smatra se da je rad primljen.", explanation: "Predmnijeva se da je ljudska radnja poduzeta. Slično čl. 297. st. 4.: uzima se da je uvjet ispunjen ako ga je protivno savjesnosti i poštenju spriječila strana na čiji je teret određen." },
      { id: "b6k16a", question: "Što je pravno stanje i kako se razlikuje od pravnog odnosa?", answer: "Stanje o kojem se u pravu vodi računa, ali koje samo za sebe ne uzrokuje pravni odnos; odnos nastaje tek kad pridođu i druge činjenice.", explanation: "Primjeri: punoljetnost daje mogućnost samostalnog poduzimanja posla, a oporuka stvara stanje na koje će se pozvati pravila o nasljeđivanju tek smrću oporučitelja." },
      { id: "b6k17a", question: "Može li postojanje jednog pravnog odnosa biti pretpostavka drugoga?", answer: "Da. Za nastanak jamstva nužan je odnos iz kojeg proizlazi obveza glavnog dužnika; za nasljeđivanje je nužno da je ostavitelj bio vlasnik imovine.", explanation: "Uz pravne činjenice i pravna stanja, u ukupnost svega potrebnog za nastanak odnosa treba uvrstiti i druge pravne odnose." },
      { id: "b6k18a", question: "Kakvu ulogu ima protjecanje vremena kao pravna činjenica?", answer: "Može samostalno dovesti do nastanka, promjene ili prestanka odnosa, ili biti dopunska činjenica uz koju su potrebne i druge, kao kod zastare i dospjelosti.", explanation: "Kod zastare i dospjelosti zakon propisuje da je protek određenog vremena dopunska činjenica bez koje ne nastaje ni prestaje pravo, odnosno obveza." }
    ],
    quiz: [
      { id: "b6q01a", question: "Pravne činjenice su činjenice koje se navode:", options: ["u hipotezi pravne norme","u dispoziciji pravne norme","samo u sudskim presudama","u sankciji pravne norme"], correct: 0 },
      { id: "b6q02a", question: "Prema vrsti, pravne činjenice dijele se na:", options: ["pretpostavke, predmnjeve i fikcije","vanjske činjenice i ljudske radnje","dopuštene radnje i delikte","oborive i neoborive činjenice"], correct: 1 },
      { id: "b6q03a", question: "Smrt kao pravna činjenica je:", options: ["uvijek ljudska radnja koja ima pravne posljedice","uvijek prirodni događaj bez ljudske uzročnosti","ovisno o uzroku, i prirodni događaj i ljudska radnja","ni prirodni događaj ni ljudska radnja, nego pravno stanje"], correct: 2 },
      { id: "b6q04a", question: "Nedopuštene (protupravne) ljudske radnje u građanskom pravu nazivaju se:", options: ["pravni poslovi s nedopuštenim sadržajem","pretpostavke za nastanak odnosa","fikcije koje zakon izričito propisuje","građanski delikti"], correct: 3 },
      { id: "b6q05a", question: "Odnos pravne radnje i pravnog posla je takav da je:", options: ["pravni posao vrsta pravne radnje","pravna radnja vrsta pravnog posla","svaka pravna radnja ujedno pravni posao","pravni posao uvijek nedopuštena radnja"], correct: 0 },
      { id: "b6q06a", question: "Pretpostavke su pravne činjenice koje:", options: ["propisi smatraju postojećima bez dokaza","doista postoje u stvarnosti","se zna da se nisu dogodile","su uvijek vezane uz smrt osobe"], correct: 1 },
      { id: "b6q07a", question: "Oborivom predmnjevom drži se da je dokazana:", options: ["i činjenica i pravo koje iz nje proizlazi","samo činjenica koja se ne može pobijati","činjenica, ali je protudokaz dopušten","činjenica koju sud mora utvrditi po službenoj dužnosti"], correct: 2 },
      { id: "b6q08a", question: "Ako izvođač pozove naručitelja da primi rad, a ovaj to bez opravdanog razloga ne učini, smatra se da je rad primljen. Riječ je o:", options: ["fikciji, jer se rad nije primio","pretpostavci koja se mora dokazati","pravnom stanju, a ne o činjenici","presumpciji"], correct: 3 },
      { id: "b6q09a", question: "Što je zajedničko predmnjevama i fikcijama?", options: ["pravna pravila nalažu da se činjenica uzme kao postojeća","obje se moraju stvarno dogoditi da bi uopće imale učinak","obje dopuštaju dokaz suprotnoga bez ikakvog ograničenja ili roka","obje postoje isključivo u postupovnom pravu i nigdje drugdje"], correct: 0 },
      { id: "b6q10a", question: "Punomoć ne prestaje smrću davatelja ako se započeti posao ne može prekinuti bez štete za pravne sljednike. To je primjer:", options: ["neoborive presumpcije","fikcije","pravnog stanja","pretpostavke"], correct: 1 },
      { id: "b6q11a", question: "Pravno stanje je:", options: ["činjenica koja uvijek izravno stvara pravni odnos među strankama","pravna posljedica koja nastaje nakon sklopljenog pravnog posla","stanje koje samo za sebe ne uzrokuje pravni odnos","činjenica koja se u postupku ne može dokazati nikakvim sredstvom"], correct: 2 },
      { id: "b6q12a", question: "Poslovna sposobnost fizičke osobe koja je navršila 18 godina je:", options: ["pravni posao kojim osoba sama stječe prava i obveze","delikt koji se u postupku mora posebno dokazati","predmnjeva da samostalno može poduzimati pravne poslove","pravno stanje koje samo omogućuje poduzimanje posla"], correct: 3 },
      { id: "b6q13a", question: "Protjecanje vremena kod zastare je:", options: ["dopunska pravna činjenica uz koju su potrebne i druge","samostalna činjenica koja sama gasi dug i vjerovnikovo pravo","pravni posao dužnika kojim se oslobađa obveze","delikt vjerovnika koji dugo nije tražio ispunjenje"], correct: 0 },
      { id: "b6q14a", question: "Izlaganje robe s naznakom cijene smatra se ponudom (čl. 255.). To je:", options: ["neoboriva predmnjeva","oboriva predmnjeva","fikcija","pravni posao"], correct: 1 }
    ],
    fillBlanks: [
      { id: "b6f01a", sentence: "Pravne činjenice koje doista postoje u stvarnosti nazivaju se _______.", answer: "pretpostavke", hint: "U svakidašnjem govoru znače nesigurnost, u pravu upravo suprotno." },
      { id: "b6f02a", sentence: "Predmnjevu koja ne dopušta dokaz suprotnoga nazivamo _______ predmnjevom.", answer: "neoborivom", hint: "Latinski praesumptio iuris et de iure." },
      { id: "b6f03a", sentence: "Pravna činjenica za koju se zna da se nije dogodila, a ipak se uzima kao da jest, zove se _______.", answer: "fikcija", hint: "Fingira se da je opunomoćitelj živ." },
      { id: "b6f04a", sentence: "Nedopuštene ljudske radnje, kojima je pravni učinak odgovornost, zovu se građanski _______.", answer: "delikti", hint: "Razlikuju se od kaznenih djela." },
      { id: "b6f05a", sentence: "Pravne činjenice, pravna stanja i pravni odnosi zajedno čine ukupnost onoga što je potrebno za _______ pravnog odnosa.", answer: "nastanak", hint: "Konkretan odnos nastaje kad se ostvari posljednja činjenica iz hipoteze." },
      { id: "b6f06a", sentence: "Smrt, protjecanje vremena i elementarna nepogoda spadaju u _______ činjenice.", answer: "vanjske", hint: "Nastaju bez sudjelovanja volje sudionika." },
      { id: "b6f07a", sentence: "Manifestacije ljudske volje s kojima pravo veže učinke nazivaju se ljudske _______.", answer: "radnje", hint: "Mogu biti dopuštene i nedopuštene." },
      { id: "b6f08a", sentence: "Praesumptio iuris tantum označuje _______ predmnjevu.", answer: "oborivu", hint: "Dopušten je dokaz suprotnoga." }
    ],
    learn: {
      id: "b6l01a",
      title: "Pravne činjenice, pravna stanja i pravni odnosi",
      content: `<h3>Pojam pravne činjenice</h3>
<p>Postoje činjenice uz čije postojanje pravo ne veže nikakve posljedice i one čije postojanje izaziva pravne posljedice. Ove druge su <strong>pravne činjenice</strong> i navode se u <strong>hipotezama pravnih normi</strong>. Pravna norma opisuje hipotetičko stanje koje bi moglo postojati u stvarnosti, a dok ne postoji sve što je hipotezom predviđeno kao nužno, subjekti ne stječu konkretna prava. Tek kad se ostvari i <strong>posljednja</strong> činjenica koja je nužna za nastanak odnosa, nastupa učinak koji propisuje dispozicija norme: individualiziran, konkretan pravni odnos. Zato za nastanak pravnog odnosa redovito nije dovoljna jedna činjenica nego ih je potrebno više.</p>
<p>Pravne činjenice dijele se prema najmanje dva kriterija:</p>
<ul>
<li><strong>prema vrsti:</strong> vanjske činjenice (prirodni događaji) i ljudske radnje;</li>
<li><strong>prema potrebi stvarnog postojanja:</strong> činjenice koje doista moraju postojati (pretpostavke) i one za koje pravna pravila određuju da postoje, iako možda ne postoje ili ne mogu postojati (predmnjeve ili presumpcije i fikcije).</li>
</ul>

<h3>Vanjske činjenice (prirodni događaji)</h3>
<p>To su činjenice koje nastaju <strong>bez sudjelovanja volje sudionika</strong>: smrt, protjecanje vremena, elementarna nepogoda. U njima između ljudske radnje i događaja ne postoji pravno relevantna uzročna veza. Postoje i prirodni događaji koji se u pogledu odgovornosti za posljedice pripisuju subjektu, poglavito zbog propuštanja ispunjenja pravne dužnosti. Neke činjenice mogu biti i prirodni događaji i ljudske radnje, ovisno o okolnostima; tipičan primjer je <strong>smrt</strong>, kojoj uzrok može biti prirodan, ali i ljudska radnja.</p>

<h3>Ljudske radnje</h3>
<p>Ljudske radnje su <strong>manifestacije ljudske volje</strong> za koje su vezani pravni učinci. Pojam manifestacije shvaća se široko: ne mora postojati očitovanje volje ni nakana postizanja pravnog učinka, dovoljna je pokazana volja da se poduzme radnja (primjerice upravljanje vozilom, nakon čega i imatelj koji nije želio štetu odgovara prema objektivnom kriteriju) ili propuštanje.</p>
<p>Ljudske radnje su <strong>dopuštene</strong> ili <strong>nedopuštene</strong>. Dopuštene u dijelu literature nazivaju <em>pravnim radnjama</em>, a u drugom dijelu taj pojam obuhvaća i nedopuštene. <strong>Pravna radnja</strong> je radnja koja ima neki pravni učinak i stvara pravnu posljedicu ili pravno stanje; šira je od pojma pravnog posla. <strong>Pravni posao</strong> je njezina posebno važna vrsta, jer postiže nastanak, promjenu ili prestanak pravnog odnosa. Pravne radnje su i priopćenja te činjenične radnje (utemeljenje prebivališta). <strong>Nedopuštene</strong> ili protupravne radnje su <strong>delikti</strong>; u građanskom pravu se naglašava da su građanski, radi razlike od kaznenog prava.</p>

<h3>Pretpostavke</h3>
<p>Pravne činjenice koje <strong>doista postoje u stvarnosti</strong> nazivaju se pretpostavkama. Pravno značenje izraza razlikuje se od svakidašnjeg, u kojem on znači nesigurnost glede postojanja činjenice. U praksi se izraz često rabi šire, za sve što je potrebno za nastupanje određene pravne posljedice.</p>

<h3>Predmnjeve (presumpcije)</h3>
<p>Katkad se događaj ili radnja ne mora zbiti, ali se ipak <strong>smatra da se zbio</strong>, jer to nalažu pravna pravila. Ako se to može zbiti, riječ je o <strong>predmnjevi</strong>; ako se ne može, o <strong>fikciji</strong>. Predmnjevu je preciznije definirati kao pravnu činjenicu koju propisi smatraju <em>postojećom</em> (a ne „dokazanom“, jer je dokazivanje postupovna radnja). Često se izražava riječima „smatra se“. Dvije su vrste:</p>
<table>
<thead><tr><th></th><th>Oboriva (<em>iuris tantum</em>)</th><th>Neoboriva (<em>iuris et de iure</em>)</th></tr></thead>
<tbody>
<tr><td><strong>Dokaz suprotnoga</strong></td><td>dopušten</td><td>nije dopušten</td></tr>
<tr><td><strong>Što se drži dokazanim</strong></td><td>samo činjenica</td><td>činjenica i pravo koje iz nje proizlazi</td></tr>
<tr><td><strong>Primjeri</strong></td><td>izlaganje robe s cijenom smatra se ponudom (<em>čl. 255.</em>); dijete se smatra rođenim živo ako se ne utvrdi suprotno (<em>čl. 17. st. 3.</em>); u dvojbi koja je od više osoba prije umrla smatra se da su umrle istodobno (<em>čl. 17. st. 4.</em>); smatra se da je rad primljen ako ga naručitelj bez opravdanog razloga ne primi (<em>čl. 604. st. 2.</em>)</td><td>poznavanje objavljenih propisa; priopćenje onoga što je objavljeno u službenom listu; poznavanje stanja upisanog u zemljišne knjige</td></tr>
</tbody>
</table>
<p>Uz predmnjeve valja navesti pravilo da se <strong>uzima da je uvjet ispunjen</strong> ako ga je, protivno savjesnosti i poštenju, spriječila strana na čiji je teret određen (<em>čl. 297. st. 4.</em>).</p>

<h3>Fikcije</h3>
<p><strong>Fikcija</strong> je pravna činjenica za koju se zna da se nije dogodila ili da se nikad neće dogoditi, ali se uzima kao da se dogodila da bi mogao nastati, promijeniti se ili prestati pravni odnos. Zakonodavac je unosi kad smatra poželjnim određeni učinak. Primjer je <em>čl. 318. st. 3.</em>: punomoć prestaje smrću davatelja, osim ako se započeti posao ne može prekinuti bez štete za pravne sljednike. Zastupati se može samo živu osobu, pa se fingira da opunomoćitelj još živi.</p>
<p><strong>Razlika:</strong> presumpcija se odnosi na činjenicu koja se može zbiti, a pravna pravila je drže postojećom (često uz mogućnost dokaza suprotnoga); fikcija se odnosi na činjenicu za koju se zna da se nije ili ne može zbiti.</p>

<h3>Pravna stanja</h3>
<p><strong>Pravno stanje</strong> je stanje o kojemu se u pravu vodi računa, ali koje <strong>samo za sebe ne uzrokuje pravni odnos</strong>; odnos nastaje tek kad pridođu i druge činjenice. Primjer: osoba koja je navršila 18 godina stekla je u pravilu potpunu poslovnu sposobnost, ali je time nastala samo mogućnost samostalnog poduzimanja posla, a ne i sam posao. Ili: sastavljanjem oporuke još nije nastao nasljedni odnos jer je oporučitelj živ, ali je nastalo stanje s kojim će pravila o nasljeđivanju vezati posljedice smrću oporučitelja. Pravna stanja mogu izazvati i prirodni događaji i ljudske radnje.</p>

<h3>Pravni odnosi kao pretpostavka</h3>
<p>Za nastanak jednog konkretnog odnosa ponekad je nužan drugi pravni odnos. Za nasljeđivanje stvari nužno je da ostavitelj bude vlasnik, a za zakonsko nasljeđivanje da postoji osobni odnos predviđen zakonom. Za nastanak jamstva nužno je postojanje odnosa iz kojeg proizlazi obveza glavnog dužnika.</p>

<h3>Protjecanje vremena</h3>
<p>Protjecanje vremena je pravna činjenica koja može <strong>samostalno</strong> dovesti do nastanka, promjene i prestanka pravnih odnosa ili biti <strong>dopunska</strong> činjenica uz koju su potrebne i druge. Kod <em>zastare</em> i <em>dospjelosti</em> zakonom je propisano da je protek vremena dopunska činjenica bez koje, iako su se ostvarile sve ostale, ne nastaje odnosno ne prestaje pravo ili obveza. (Zastara se obrađuje u kategoriji o prestanku obveza.)</p>`
    }
  },

  pravniPosao: {
    id: "c07cat",
    name: "Pravni posao i očitovanje volje",
    icon: "fa-file-signature",
    color: "#4338ca",
    flashcards: [
      { id: "c07k01", question: "Što je pravni posao?", answer: "Dopušteno očitovanje volje (ili više njih) kojim pravni subjekt stvara, mijenja ili gasi pravni odnos, odnosno stvara pravo i obvezu.", explanation: "Definiciju daje teorija, ZOO pojam ne definira. Poslovna sposobnost je svojstvo subjekta da vlastitim očitovanjem volje stvori pravo i obvezu." },
      { id: "c07k02", question: "Po čemu se razlikuju jednostrani pravni posao i ugovor?", answer: "Jednostrani posao nastaje čim jedna strana očituje volju; ugovor traži suglasna očitovanja dviju strana.", explanation: "Jednostrani posao je jezgra iz koje izrasta ugovor: ugovor se sastoji od dva pravna posla istog sadržaja koja su uzajamno poduzele dvije strane." },
      { id: "c07k03", question: "Kada je ugovor sklopljen (čl. 247.)?", answer: "Kad su se ugovorne strane suglasile o bitnim sastojcima ugovora.", explanation: "Objektivno bitni sastojci razlikuju se po tipu ugovora; bez suglasnosti o njima ugovor ne nastaje." },
      { id: "c07k04", question: "Što su pravni poslovi među živima, a što za slučaj smrti?", answer: "Među živima (inter vivos) stvaraju učinke za života strana; za slučaj smrti (mortis causa) tek u slučaju smrti strane.", explanation: "Podjela vrijedi za privatno pravo općenito, ne samo za obvezno pravo." },
      { id: "c07k05", question: "Što su komutativni, a što aleatorni pravni poslovi?", answer: "Komutativni: činidbe su pri nastanku posla određene ili odredive. Aleatorni: bar jedna činidba je u tom trenutku još nepoznata.", explanation: "Kriterij je određenost kvalitete i kvantitete činidaba u trenutku nastanka posla." },
      { id: "c07k06", question: "Što je razlika između kauzalnih i apstraktnih pravnih poslova?", answer: "Kod kauzalnih je kauza (gospodarska svrha) vidljiva iz samog posla; kod apstraktnih nije vidljiva, npr. mjenica ili ček.", explanation: "Imenovani naplatni obveznopravni ugovori tipični su kauzalni poslovi." },
      { id: "c07k07", question: "Što su imenovani, a što neimenovani ugovori?", answer: "Imenovani su oni čiji je sadržaj zakonodavac opisao pod određenim imenom; neimenovani nemaju takvo uređenje.", explanation: "Imenovani su se povijesno standardizirali i učestalo pojavljuju (kupoprodaja, zakup, zajam)." },
      { id: "c07k08", question: "Koja je razlika između jednostranoobveznih i dvostranoobveznih ugovora?", answer: "Kod jednostranoobveznih samo jedna strana preuzima obvezu; kod dvostranoobveznih svaka strana preuzima barem jednu obvezu.", explanation: "Dvostranoobvezni se dijele na potpune (naplatne), gdje je obveza jedne naknada za obvezu druge, i nepotpune (besplatne)." },
      { id: "c07k09", question: "Što su konsenzualni, a što realni ugovori?", answer: "Konsenzualni nastaju samom suglasnošću strana; za realne je uz suglasnost potrebna i predaja neke stvari.", explanation: "Ostava je primjer konsenzualnog, dvostranoobveznog ugovora." },
      { id: "c07k10", question: "Što je mješoviti, a što jednostavni ugovor?", answer: "Mješoviti sadrži obveze karakteristične za više tipova ugovora; jednostavni samo za jedan tip.", explanation: "Dalje: glavni ugovori postoje neovisno, sporedni (akcesorni) dijele pravnu sudbinu glavnog." },
      { id: "c07k11", question: "Koje pretpostavke mora ispuniti valjano očitovanje volje?", answer: "Ozbiljna volja, valjano, slobodno i ozbiljno očitovanje te prispjeće očitovanja drugoj strani; za ugovor još sukladnost i uzajamnost očitovanja.", explanation: "Pretpostavke su kumulativne. Uz to je nužan sklad volje i očitovanja te minimalan sadržaj (bitni sastojci i nakana poduzimanja posla)." },
      { id: "c07k12", question: "Kako se volja može očitovati?", answer: "Riječima (izgovorenima ili napisanima), znacima i konkludentnim radnjama; prva dva su izravna, konkludentne radnje neizravno očitovanje.", explanation: "Klimanje glavom može biti prihvat ponude, ali ne i ponuda jer iz geste nije jasan sadržaj volje." },
      { id: "c07k13", question: "Znači li šutnja ponuđenika prihvat ponude (čl. 265.)?", answer: "Ne. Šutnja ne znači prihvat, a odredba ponude da će se šutnja smatrati prihvatom nema učinka.", explanation: "Iznimka: stalna poslovna veza glede određene robe; ponuda se smatra prihvaćenom ako je ponuđenik nije odmah ili u roku odbio." },
      { id: "c07k14", question: "Što je mentalna rezervacija i kakav je njezin učinak?", answer: "Strana svjesno očituje volju koju nema, a druga za to ne zna niti mora znati; posao je valjan.", explanation: "Razlikuje se od šale i prividnog posla, gdje druga strana zna da volje nema. Pojam je iz teorije, ZOO ga izrijekom ne uređuje." },
      { id: "c07k15", question: "Što je prividan (simuliran) ugovor (čl. 285.)?", answer: "Ugovor koji strane svjesno sklope bez prave volje, stvarajući privid. Nema učinka među stranama, ali se ne može isticati prema savjesnom trećem.", explanation: "Apsolutna simulacija: nema nikakvog ugovora. Relativna: prividni ugovor prikriva drugi, koji vrijedi ako ispunjava pretpostavke svoje valjanosti." },
      { id: "c07k16", question: "Utječu li pobude na valjanost ugovora (čl. 273.)?", answer: "U pravilu ne. Nedopuštena pobuda koja je bitno utjecala na odluku i koju je druga strana znala ili morala znati čini ugovor bez učinka.", explanation: "Besplatni ugovor nema učinak i kad druga strana za nedopuštenu pobudu nije znala ni morala znati." },
      { id: "c07k17", question: "Kakve posljedice imaju prijetnja i sila (čl. 279.)?", answer: "Nedopuštena prijetnja koja izaziva opravdan strah čini ugovor pobojnim; ugovor sklopljen uporabom sile (vis absoluta) ništetan je.", explanation: "Kod sile osoba uopće ne očituje volju. Strah je opravdan kad je ozbiljnom opasnošću ugrožen život, tijelo ili drugo značajno dobro." },
      { id: "c07k18", question: "Kada je zabluda bitna i što slijedi (čl. 280.)?", answer: "Bitna je zabluda o objektu, njegovim bitnim svojstvima, osobi (ako se ugovara s obzirom na nju) ili odlučnim okolnostima; ugovor je pobojan.", explanation: "Savjesna druga strana ima pravo na naknadu štete čak i ako zabludnik nije kriv. Zabluda se ne može isticati ako je druga strana spremna ispuniti ugovor kao da zablude nije bilo." },
      { id: "c07k19", question: "Što je prijevara, a što nesporazum (čl. 284. i 282.)?", answer: "Prijevara: izazivanje ili održavanje zablude radi sklapanja ugovora (pobojan). Nesporazum o naravi ugovora ili bitnom sastojku: ugovor ne nastaje.", explanation: "Kod prijevare poništaj je moguć i kad zabluda nije bitna. Kod nesporazuma strane vjeruju da su suglasne, a nisu." }
    ],
    quiz: [
      { id: "c07q01", question: "Ugovor je sklopljen kad (čl. 247.):", options: ["su se strane suglasile o bitnim sastojcima ugovora","je jedna strana potpisala unaprijed pripremljenu ispravu","je druga strana primila predmet činidbe u posjed","je ugovor upisan u odgovarajući javni upisnik"], correct: 0 },
      { id: "c07q02", question: "Jednostrani pravni posao nastaje:", options: ["tek kad ga odobri nadležni sud","tek kad ga prihvati osoba kojoj je upućen","čim jedna strana očituje svoju volju","kad ga potpiše svjedok uz stranku"], correct: 2 },
      { id: "c07q03", question: "Apstraktnim se pravnim poslom naziva posao u kojem:", options: ["nije određena činidba nijedne strane","kauza nije vidljiva iz samog posla","sudjeluje više od dvije ugovorne strane","strane nisu poslovno sposobne"], correct: 1 },
      { id: "c07q04", question: "Aleatorni su oni pravni poslovi kod kojih je:", options: ["činidba obiju strana potpuno određena i odrediva","predmet činidbe nekretnina upisana u zemljišnu knjigu","obveza ograničena samo na nenaplatnu činidbu","barem jedna činidba pri nastanku posla nepoznata"], correct: 3 },
      { id: "c07q05", question: "Što je točno o šutnji ponuđenika (čl. 265.)?", options: ["u pravilu ne znači prihvat ponude","uvijek znači prihvat ponude","znači prihvat ako je tako navedeno u ponudi","znači odbijanje samo u trgovačkim ugovorima"], correct: 0 },
      { id: "c07q06", question: "Mentalna rezervacija, ako druga strana za nju ne zna niti mora znati:", options: ["čini posao ništetnim","čini posao pobojnim","ne dira valjanost pravnog posla","dopušta jednostrani raskid ugovora"], correct: 2 },
      { id: "c07q07", question: "Prividan ugovor (čl. 285.) nema učinka:", options: ["prema savjesnoj trećoj osobi","samo prema trgovačkim društvima","u odnosu na prikriveni ugovor","među ugovornim stranama"], correct: 3 },
      { id: "c07q08", question: "Ugovor sklopljen uporabom sile (vis absoluta) je:", options: ["ništetan","pobojan u roku od godinu dana","valjan, uz pravo na naknadu štete","valjan, ali neutuživ pred sudom"], correct: 0 },
      { id: "c07q09", question: "Zbog nedopuštene prijetnje koja izaziva opravdani strah ugovor je:", options: ["ništetan po samom zakonu, bez potrebe odluke suda","pobojan, pa strana može zahtijevati poništaj","valjan i bez ikakvih daljnjih posljedica za stranke","nepostojeći jer među stranama nema nikakve suglasnosti"], correct: 1 },
      { id: "c07q10", question: "Kad strane vjeruju da su suglasne, a postoji nesporazum o bitnom sastojku (čl. 282.):", options: ["ugovor je pobojan","ugovor se tumači u korist slabije strane","ugovor ne nastaje","ugovor vrijedi s onim sadržajem koji je odredio sud"], correct: 2 },
      { id: "c07q11", question: "Pobude iz kojih je ugovor sklopljen (čl. 273.) u pravilu:", options: ["uvijek čine ugovor ništetnim po samom zakonu","ne utječu na valjanost ugovora","čine ugovor pobojnim u roku od jedne godine","moraju biti izričito upisane u tekst ugovora"], correct: 1 },
      { id: "c07q12", question: "Zabluda je bitna, među ostalim, kad se odnosi na:", options: ["sporednu točku ugovora koju strane nisu uredile","pobudu kod naplatnog ugovora","tržišnu cijenu stvari u trenutku sklapanja","bitna svojstva objekta ugovora"], correct: 3 }
    ],
    fillBlanks: [
      { id: "c07f01", sentence: "Ugovor je sklopljen kad su se strane suglasile o _______ sastojcima.", answer: "bitnim", hint: "Čl. 247.; bez njih ugovor ne nastaje." },
      { id: "c07f02", sentence: "Šutnja ponuđenika u pravilu _______ prihvat ponude (čl. 265.).", answer: "ne znači", hint: "Uz iznimku stalne poslovne veze." },
      { id: "c07f03", sentence: "Prividan ugovor se ne može isticati prema _______ trećoj osobi.", answer: "savjesnoj", hint: "Čl. 285. st. 3.; treća strana koja nije znala za privid." },
      { id: "c07f04", sentence: "Nedopuštena prijetnja izaziva opravdani strah, pa se ugovor može _______.", answer: "poništiti", hint: "Pobojnost vodi do ove pravne posljedice." },
      { id: "c07f05", sentence: "Ugovor sklopljen uporabom sile je _______.", answer: "ništetan", hint: "Osoba pod fizičkom silom uopće ne očituje volju." },
      { id: "c07f06", sentence: "Kod nesporazuma o naravi ugovora ili bitnom sastojku ugovor _______ (čl. 282.).", answer: "ne nastaje", hint: "Strane vjeruju da su suglasne, a nisu." },
      { id: "c07f07", sentence: "Pravni posao koji djeluje tek u slučaju smrti strane naziva se pravni posao _______ causa.", answer: "mortis", hint: "Latinski izraz za smrt; suprotno od inter vivos." }
    ],
    learn: {
      id: "c07lrn",
      title: "Pravni posao i očitovanje volje",
      content: `<h3>Pojam pravnog posla</h3>
<p><strong>Pravni posao</strong> je dopušteno <strong>očitovanje volje</strong> (ili više njih) kojim pravni subjekt stvara, mijenja ili gasi pravni odnos, tj. <em>stvara pravo i obvezu</em>. Definiciju daje teorija; ZOO pojam pravnog posla ne definira, ali ga redovito koristi (ugovor je samo najvažniji dvostrani pravni posao). Poslovna sposobnost je upravo svojstvo subjekta da <strong>vlastitim očitovanjem volje</strong> stvori pravo i obvezu.</p>
<p>Za razliku od njega, <strong>pravne činjenice</strong> kao što su događaji ili protupravne radnje učinke izazivaju neovisno o tome je li ih netko htio.</p>

<h3>Jednostrani pravni poslovi i ugovori</h3>
<ul>
<li><strong>Jednostrani pravni posao</strong> nastaje čim jedna strana očituje volju; suglasnost druge osobe nije potrebna.</li>
<li><strong>Dvostrani pravni posao (ugovor)</strong> traži suglasna očitovanja dviju strana. Ugovor je sklopljen kad su se strane suglasile o <strong>bitnim sastojcima</strong> (<em>čl. 247.</em>).</li>
</ul>
<p>Jednostrani posao je jezgra iz koje izrasta ugovor: svaki se ugovor sastoji od dva pravna posla istog sadržaja koja su uzajamno poduzele dvije strane, pri čemu je jedna preuzela svojstvo vjerovnika, a druga svojstvo dužnika.</p>

<h3>Podjele pravnih poslova</h3>
<table>
<tr><th>Kriterij</th><th>Vrste</th></tr>
<tr><td>vrijeme učinka</td><td><strong>među živima</strong> (inter vivos) i <strong>za slučaj smrti</strong> (mortis causa)</td></tr>
<tr><td>određenost činidaba</td><td><strong>komutativni</strong> (određene ili odredive) i <strong>aleatorni</strong> (bar jedna još nepoznata)</td></tr>
<tr><td>forma</td><td><strong>neformalni</strong> i <strong>formalni</strong> (točno određen oblik je pretpostavka valjanosti)</td></tr>
<tr><td>vidljivost kauze</td><td><strong>kauzalni</strong> (kauza vidljiva) i <strong>apstraktni</strong> (npr. mjenica, ček)</td></tr>
<tr><td>uređenost u zakonu</td><td><strong>imenovani</strong> i <strong>neimenovani</strong></td></tr>
<tr><td>broj strana</td><td><strong>jednostrani</strong> i <strong>dvostrani</strong> (ugovori)</td></tr>
</table>

<h3>Podjele ugovora</h3>
<ul>
<li><strong>Jednostranoobvezni</strong> (samo jedna strana je dužnik) i <strong>dvostranoobvezni</strong> (svaka strana preuzima barem jednu obvezu). Dvostranoobvezni se dijele na <strong>potpune (naplatne, recipročne)</strong>, gdje obveza jedne strane ima karakter naknade za obvezu druge, i <strong>nepotpune (besplatne)</strong>.</li>
<li><strong>Konsenzualni</strong> (dostatna je suglasnost) i <strong>realni</strong> (uz suglasnost je potrebna i predaja stvari).</li>
<li><strong>Jednostavni</strong> (obveze jednog tipa) i <strong>mješoviti</strong> (obveze više tipova ugovora).</li>
<li><strong>Glavni</strong> (postoje neovisno) i <strong>sporedni</strong> (akcesorni, dijele sudbinu glavnog).</li>
<li>Prema činidbama: <strong>jednokratni, sukcesivni i trajni</strong> ugovori.</li>
<li>Prema subjektima i svrsi: <strong>građanskopravni, potrošački i trgovački</strong> ugovori.</li>
</ul>

<h3>Valjano očitovanje volje</h3>
<p>Za nastanak valjanog jednostranog posla i ugovora kumulativno su potrebni: <strong>ozbiljna volja</strong>, <strong>očitovanje volje koje je valjano, slobodno i ozbiljno</strong> i <strong>prispjeće očitovanja drugoj strani</strong>. Za ugovor su uz to potrebni <strong>sukladnost</strong> i <strong>uzajamnost</strong> očitovanja. Valjanost traži i sklad stvarne volje i očitovanja te minimalan sadržaj: bitne sastojke i nakanu poduzimanja pravnog posla.</p>
<p>Volja se očituje <strong>riječima</strong> (izgovorenima ili napisanima), <strong>znacima</strong> i <strong>konkludentnim radnjama</strong>. Riječi i znaci su izravno, a konkludentne radnje neizravno očitovanje. Pisano očitovanje ne mora nužno imati potpis, ali redovito ga ima; potpis može biti vlastoručan ili stavljen mehaničkim sredstvom. Gesta (npr. klimanje glavom) može biti prihvat ponude, ali ne i ponuda, jer iz nje nije jasan sadržaj volje.</p>
<p><strong>Protestatio</strong> je očitovanje kojim osoba želi isključiti da njezina radnja bude shvaćena kao konkludentna; <strong>pridržaj (reservatio)</strong> isključuje da radnja dovede do gubitka prava.</p>

<h3>Šutnja</h3>
<p>Prema <em>čl. 265.</em> šutnja ponuđenika <strong>ne znači prihvat</strong> ponude, a odredba ponude da će se šutnja smatrati prihvatom nema učinka. Iznimka: kad je ponuđenik u <strong>stalnoj poslovnoj vezi</strong> s ponuditeljem glede određene robe, smatra se da je prihvatio ponudu koju nije odmah ili u ostavljenom roku odbio.</p>

<h3>Nepostojanje stvarne volje</h3>
<ul>
<li><strong>Mentalna rezervacija</strong>: strana svjesno očituje volju koje nema, a druga za to ne zna niti mora znati. Posao je <strong>valjan</strong>.</li>
<li><strong>Šala i školski primjer</strong>: druga strana zna da očitovanje nije ozbiljno, pa ne nastaju pravni učinci.</li>
<li><strong>Simulacija (prividan ugovor, čl. 285.)</strong>: strane obje znaju da nemaju pravu volju. Ugovor nema učinka među njima, ali se prividnost ne može isticati prema <strong>savjesnoj trećoj osobi</strong>. Kod <em>apsolutne</em> simulacije nema nikakvog ugovora, a kod <em>relativne</em> prividan ugovor prikriva drugi, koji vrijedi ako ispunjava pretpostavke svoje valjanosti.</li>
</ul>

<h3>Pobuda</h3>
<p>Pobude su unutarnji psihološki čimbenici koji stranu potiču na posao. Prema <em>čl. 273.</em> one u pravilu <strong>ne utječu na valjanost</strong>. Ako je <strong>nedopuštena pobuda</strong> bitno utjecala na odluku jedne strane i druga ju je strana <strong>znala ili morala znati</strong>, ugovor je bez učinka. <strong>Besplatni ugovor</strong> nema pravni učinak i kad druga strana nije znala ni morala znati. Odredba o nedopuštenosti činidbe primjenjuje se i na pobude.</p>

<h3>Mane volje (čl. 279. do 285.)</h3>
<table>
<tr><th>Mana</th><th>Pretpostavke</th><th>Posljedica</th></tr>
<tr><td>Prijetnja (čl. 279.)</td><td>nedopuštena prijetnja izazvala opravdani strah (ugroženi život, tijelo ili drugo značajno dobro)</td><td>pobojnost (poništaj)</td></tr>
<tr><td>Sila (čl. 279. st. 3.)</td><td>fizička prisila, osoba ne očituje volju</td><td>ništetnost</td></tr>
<tr><td>Bitna zabluda (čl. 280.)</td><td>odnosi se na objekt, njegova bitna svojstva, osobu ili odlučne okolnosti</td><td>pobojnost; savjesna druga strana ima pravo na naknadu štete</td></tr>
<tr><td>Prijevara (čl. 284.)</td><td>izazivanje ili održavanje zablude radi sklapanja ugovora</td><td>pobojnost i kad zabluda nije bitna; naknada štete</td></tr>
<tr><td>Nesporazum (čl. 282.)</td><td>strane vjeruju da su suglasne o naravi ugovora ili bitnom sastojku</td><td>ugovor ne nastaje</td></tr>
<tr><td>Prividnost (čl. 285.)</td><td>obje strane znaju da volje nema</td><td>nema učinka među stranama</td></tr>
</table>
<p>Zabluda se ne može isticati ako je druga strana spremna ispuniti ugovor kao da zablude nije bilo (<em>čl. 280. st. 4.</em>). Kod <strong>besplatnog ugovora</strong> bitnom zabludom smatra se i zabluda o pobudi (<em>čl. 281.</em>). Prijevaru treće osobe uzima se u obzir ako je druga strana za nju znala ili morala znati; besplatni se ugovor može poništiti u svakom slučaju (<em>čl. 284. st. 3. i 4.</em>). Zabluda osobe preko koje je strana izjavila volju smatra se zabludom u vlastitom očitovanju (<em>čl. 283.</em>).</p>
<p>⚠️ Čest ispitni propust: nesporazum nije isto što i zabluda. Kod <strong>nesporazuma</strong> ugovor ne nastaje, a kod <strong>zablude</strong> nastaje, ali je pobojan.</p>`
    }
  },

  formaNistetnost: {
    id: "c08cat",
    name: "Forma, tumačenje, ništetnost i pobojnost",
    icon: "fa-file-circle-xmark",
    color: "#c2410c",
    flashcards: [
      { id: "c08k01", question: "Koje je načelo o obliku ugovora (čl. 286.)?", answer: "Načelo neformalnosti: ugovor se može sklopiti u bilo kojem obliku, osim ako je zakonom drukčije određeno.", explanation: "Zahtjev zakona o obliku važi i za sve kasnije izmjene i dopune ugovora (st. 2.)." },
      { id: "c08k02", question: "Koje kasnije usmene pogodbe vrijede kad je oblik propisan (čl. 286. st. 3. i 4.)?", answer: "Dopune o sporednim točkama koje nisu protivne cilju propisanog oblika te pogodbe koje smanjuju obveze, ako je oblik propisan samo u interesu strana.", explanation: "Istu logiku za istodobne usmene pogodbe sadrži čl. 291. st. 2. i 3." },
      { id: "c08k03", question: "Može li se tražiti pisana potvrda usmeno sklopljenog ugovora (čl. 287.)?", answer: "Da, svaka strana sve dok druga ne ispuni obvezu. Usmeno sklopljen ugovor valjan je i bez te potvrde.", explanation: "Tko traži potvrdu, šalje dva primjerka. Ako pozvana strana u roku od osam dana ne vrati potvrdu, druga može tražiti utvrđenje ugovora i naknadu štete." },
      { id: "c08k04", question: "Kako se raskida ugovor kojem je oblik propisan (čl. 288.)?", answer: "Sporazumom u bilo kojem obliku, osim ako zakon predviđa drukčije ili cilj propisanog oblika traži raskid u istom obliku.", explanation: "Slično za ugovoreni oblik (čl. 289. st. 2.): raskid, dopuna i izmjena mogu se sporazumom u bilo kojem obliku." },
      { id: "c08k05", question: "Što je ugovoreni oblik i što ako je ugovoren samo radi dokaza (čl. 289.)?", answer: "Strane mogu oblik učiniti pretpostavkom valjanosti. Ako je predviđen samo radi dokaza, ugovor je sklopljen suglasnošću, a strane su dužne dati mu oblik.", explanation: "Valja utvrditi što su strane htjele: oblik kao pretpostavka valjanosti ili kao dokazno sredstvo." },
      { id: "c08k06", question: "Koja je posljedica nepoštivanja propisanog oblika (čl. 290.)?", answer: "Ugovor nema pravni učinak (ništetan je), osim ako iz cilja propisa o obliku ne proizlazi drukčije. Isto za ugovoreni oblik ako je valjanost njime uvjetovana.", explanation: "Nedostatak oblika razlog je ništetnosti, a ne pobojnosti." },
      { id: "c08k07", question: "Kada je ugovor sklopljen kad je potrebno sastaviti ispravu (čl. 292.)?", answer: "Kad ispravu potpišu ugovorne strane; dovoljno je da potpišu istu ispravu ili svaka primjerak namijenjen drugoj.", explanation: "Tko ne zna ili ne može pisati stavlja rukoznak ovjeren od javnog bilježnika. Pisani oblik ispunjen je i razmjenom pisama ili drugim sredstvom koje omogućuje utvrđivanje sadržaja i identiteta davatelja." },
      { id: "c08k21", question: "Kad je ugovor sklopljen elektroničkim putem (čl. 293.)?", answer: "Kad su se strane suglasile o bitnim sastojcima. Ponuda elektroničkim putem smatra se ponudom nazočnoj osobi ako se na nju odmah može dati protuizjava.", explanation: "Uporaba elektroničkog potpisa uređuje se posebnim propisima." },
      { id: "c08k08", question: "Kako se osnažuje ugovor kojem nedostaje propisani oblik (čl. 294.)?", answer: "Smatra se valjanim ako su strane u cijelosti ili u pretežitom dijelu ispunile obveze, osim ako iz posebnog zakona ili cilja oblika očito ne proizlazi drukčije.", explanation: "To je iznimka od pravila da se ništetnost ne može sanirati naknadno." },
      { id: "c08k09", question: "Što je temeljno pravilo tumačenja ugovora (čl. 319.)?", answer: "Odredbe se primjenjuju onako kako glase; pri sporu se ne drži doslovnog značenja, već se istražuje zajednička namjera ugovaratelja.", explanation: "Odredba se tumači u skladu s načelima obveznog prava utvrđenima u ZOO-u." },
      { id: "c08k10", question: "Kako se tumače nejasne odredbe u posebnim slučajevima (čl. 320.)?", answer: "U korist druge strane ako je sadržaj unaprijed otisnut ili ga je pripremila jedna strana; u besplatnom ugovoru blaže za dužnika; u naplatnom pravično.", explanation: "Pravilo contra proferentem štiti stranu koja nije sastavljala ugovor." },
      { id: "c08k11", question: "Što je izvansudsko tumačenje ugovora (čl. 321.)?", answer: "Strane mogu predvidjeti da će ugovor u slučaju nesuglasnosti tumačiti treća osoba; do tada ne mogu pokrenuti spor, osim ako treća osoba odbije tumačiti.", explanation: "Pravilo vrijedi ako ugovorom nije drukčije predviđeno." },
      { id: "c08k12", question: "Kada je ugovor ništetan (čl. 322.)?", answer: "Kad je protivan Ustavu, prisilnim propisima ili moralu društva, osim ako cilj povrijeđenog pravila upućuje na drugu posljedicu ili zakon propisuje drukčije.", explanation: "Ako je sklapanje zabranjeno samo jednoj strani, ugovor je valjan, a ta strana snosi odgovarajuće (najčešće javnopravne) posljedice." },
      { id: "c08k13", question: "Koje su posljedice ništetnosti (čl. 323.)?", answer: "Svaka strana vraća što je primila; ako to nije moguće, daje se novčana naknada po cijenama u vrijeme sudske odluke. Kriva strana odgovara za štetu savjesnoj.", explanation: "Jedina posljedica koja uvijek nastaje jest da posao ne proizvodi namjeravane učinke; ostalo ovisi o okolnostima." },
      { id: "c08k14", question: "Što je djelomična ništetnost (čl. 324.)?", answer: "Ništetna odredba ne povlači ništetnost ugovora ako ugovor može opstati bez nje i ona nije bila uvjet ugovora ni odlučujuća pobuda.", explanation: "Ugovor ostaje valjan i kad je odredba bila uvjet ili pobuda, ako je ništetnost propisana upravo da bi ugovor vrijedio bez nje." },
      { id: "c08k15", question: "Što je konverzija ništetnog ugovora (čl. 325.)?", answer: "Ništetan ugovor koji ispunjava pretpostavke drugog ugovora vrijedi kao taj drugi, ako to odgovara cilju strana i one bi ga sklopile da su znale za ništetnost.", explanation: "Primjer: kao kupoprodaja ništetan ugovor može ispunjavati pretpostavke darovanja." },
      { id: "c08k16", question: "Može li ništetan ugovor naknadno postati valjan (čl. 326.)?", answer: "Ne, ako uzrok ništetnosti naknadno nestane. Iznimka: zabrana manjeg značenja i ugovor u cijelosti ispunjen, tada se ništetnost ne može isticati.", explanation: "Rimsko pravilo: što je od početka nevaljano, protekom vremena ne može postati valjano." },
      { id: "c08k17", question: "Tko može isticati ništetnost i do kada (čl. 327. i 328.)?", answer: "Sud pazi po službenoj dužnosti, a poziva se svaka zainteresirana osoba i državni odvjetnik. Pravo na isticanje ništetnosti ne gasi se.", explanation: "Ne zastarijeva i ne podliježe prekluzivnim rokovima." },
      { id: "c08k18", question: "Što je zelenaški ugovor (čl. 329.)?", answer: "Ništetan ugovor kojim se, iskorištavanjem nužde, teškog stanja, neiskustva, lakomislenosti ili zavisnosti, ugovara korist u očitom nerazmjeru; zahtjev za smanjenje obveze u 5 godina.", explanation: "Oštećena strana može zahtijevati smanjenje obveze na pravičan iznos; ugovor tada ostaje na snazi s izmjenom." },
      { id: "c08k19", question: "Kada je ugovor pobojan (čl. 330.)?", answer: "Kad ga je sklopila ograničeno poslovno sposobna strana, kad je pri sklapanju bilo mana volje te kad to ZOO ili poseban propis određuje.", explanation: "Poništaj može zahtijevati strana u čijem je interesu pobojnost ustanovljena (čl. 331.)." },
      { id: "c08k20", question: "Do kada se može zahtijevati poništaj (čl. 335.)?", answer: "U roku od godinu dana od saznanja za razlog pobojnosti, odnosno od prestanka prisile; u svakom slučaju do tri godine od sklapanja ugovora.", explanation: "Suugovaratelj može pozvati stranu da se očituje ostaje li pri ugovoru, u roku ne kraćem od 30 dana; šutnja znači poništaj (čl. 331.)." }
    ],
    quiz: [
      { id: "c08q01", question: "Prema ZOO-u ugovor se u pravilu može sklopiti:", options: ["samo u pisanom obliku uz potpise obiju ugovornih strana","u bilo kojem obliku, osim ako je zakonom drukčije određeno","samo pred javnim bilježnikom uz prisutnost dvaju svjedoka","usmeno, ali samo do zakonom određene vrijednosti posla ili robe"], correct: 1 },
      { id: "c08q02", question: "Ugovor koji nije sklopljen u propisanom obliku (čl. 290.):", options: ["pobojan je i može se poništiti u roku od godinu dana","valjan je, ali strane solidarno odgovaraju za nastalu štetu","nema pravni učinak, osim ako cilj propisa upućuje drukčije","valjan je ako ga naknadno potvrdi nadležni javni bilježnik"], correct: 2 },
      { id: "c08q03", question: "Ugovor kojem nedostaje propisani oblik osnažuje se (čl. 294.) ako su strane:", options: ["potpisale zapisnik o namjeri sklapanja ugovora pred sudom","protekom roka od tri godine od sklapanja ugovora","svjedocima potvrdile da su ga sklopile usmeno i valjano","u cijelosti ili u pretežitom dijelu ispunile obveze"], correct: 3 },
      { id: "c08q04", question: "Nejasne odredbe formularnog ugovora tumače se:", options: ["u korist strane koja nije sastavila ugovor","u korist sastavljača formulara","prema običajima mjesta sklapanja","na štetu strane koja je ugovor potpisala posljednja"], correct: 0 },
      { id: "c08q05", question: "Pri tumačenju spornih odredbi (čl. 319.) istražuje se:", options: ["doslovno značenje svakog izraza","namjera strane koja je ugovor sastavila","zajednička namjera ugovaratelja","volja suca o pravičnom ishodu"], correct: 2 },
      { id: "c08q06", question: "Na ništetnost ugovora sud pazi:", options: ["samo na prijedlog oštećene strane","po službenoj dužnosti","samo u roku od jedne godine","samo na zahtjev državnog odvjetnika"], correct: 1 },
      { id: "c08q07", question: "Pravo na isticanje ništetnosti (čl. 328.):", options: ["zastarijeva za pet godina","prestaje protekom godine od saznanja","prestaje protekom tri godine od sklapanja","ne gasi se protekom nikakvog roka"], correct: 3 },
      { id: "c08q08", question: "Konverzija ništetnog ugovora znači da:", options: ["ništetan ugovor vrijedi kao drugi ugovor čije uvjete ispunjava","ništetna odredba se briše, a ostatak ugovora ostaje na snazi","ugovor postaje valjan protekom određenog vremena od sklapanja ugovora","ugovor se prenosi na treću osobu uz pristanak vjerovnika i dužnika"], correct: 0 },
      { id: "c08q09", question: "Rok za zahtjev za smanjenje obveze kod zelenaškog ugovora iznosi:", options: ["30 dana od saznanja","godinu dana od sklapanja ugovora","pet godina od sklapanja ugovora","tri godine od saznanja za nerazmjer"], correct: 2 },
      { id: "c08q10", question: "Poništaj pobojnog ugovora (čl. 335.) može se zahtijevati u roku:", options: ["jedne godine od saznanja za razlog, najkasnije tri godine od sklapanja","tri godine od saznanja za razlog, najkasnije pet godina od sklapanja","30 dana od saznanja za razlog pobojnosti toga ugovora, a najkasnije do isteka godine","bez vremenskog ograničenja, kao i kod ništetnosti ugovora u cjelini"], correct: 0 },
      { id: "c08q11", question: "Ništetnost jedne ugovorne odredbe (čl. 324.) povlači ništetnost cijelog ugovora kad:", options: ["je odredba protivna Ustavu u bilo kojem opsegu i značenju","ugovor bez nje ne može opstati ili je ona bila uvjet","je ugovor sklopljen između dvaju trgovaca","je druga strana zahtijevala poništaj cijelog ugovora"], correct: 1 },
      { id: "c08q12", question: "Zahtjev za pisanu potvrdu usmeno sklopljenog ugovora (čl. 287.):", options: ["uvjet je valjanosti takvog ugovora","može se podnijeti i nakon potpunog ispunjenja ugovora","zamjenjuje pismenu ponudu druge strane","ne dira valjanost usmeno sklopljenog ugovora"], correct: 3 }
    ],
    fillBlanks: [
      { id: "c08f01", sentence: "Prema načelu _______ ugovor se može sklopiti u bilo kojem obliku (čl. 286.).", answer: "neformalnosti", hint: "Suprotno od formalizma; zakon samo iznimno traži oblik." },
      { id: "c08f02", sentence: "Ugovor kojem nedostaje propisani oblik osnažuje se ako su obveze ispunjene u cijelosti ili u _______ dijelu.", answer: "pretežitom", hint: "Čl. 294.; nije dovoljno ispuniti samo mali dio." },
      { id: "c08f03", sentence: "Nejasne odredbe formularnog ugovora tumače se u korist _______ strane.", answer: "druge", hint: "Tumačenje na štetu sastavljača (čl. 320.)." },
      { id: "c08f04", sentence: "Pravo na isticanje ništetnosti se ne _______ (čl. 328.).", answer: "gasi", hint: "Ne zastarijeva niti prekludira." },
      { id: "c08f05", sentence: "Ništetan ugovor koji ispunjava pretpostavke drugog ugovora vrijedi kao taj drugi; to se naziva _______.", answer: "konverzija", hint: "Latinsko podrijetlo; pretvaranje jednog posla u drugi." },
      { id: "c08f06", sentence: "Zahtjev za poništaj pobojnog ugovora mora se podnijeti najkasnije tri godine od _______ ugovora.", answer: "sklapanja", hint: "Objektivni rok iz čl. 335. st. 2." },
      { id: "c08f07", sentence: "Ugovor kojim se iskorištava stanje nužde radi očito nerazmjerne koristi naziva se _______ ugovor.", answer: "zelenaški", hint: "Čl. 329.; u narodu lihvarski." },
      { id: "c08f08", sentence: "Ništetnost ugovora prati obveza da svaka strana vrati drugoj sve što je _______ na temelju ugovora (čl. 323.).", answer: "primila", hint: "Restitucija; povrat onoga što je ispunjeno." }
    ],
    learn: {
      id: "c08lrn",
      title: "Forma, tumačenje, ništetnost i pobojnost",
      content: `<h3>Oblik ugovora (čl. 286. do 294.)</h3>
<p>Temeljno je načelo <strong>neformalnosti</strong>: ugovor se može sklopiti u <strong>bilo kojem obliku</strong>, osim ako je zakonom drukčije određeno (<em>čl. 286. st. 1.</em>). Usmeno, znacima ili konkludentnim radnjama pravni posao je valjano poduzet; nedostatak usmenog oblika je teže dokazivanje sadržaja, a prednost brzina. Oblik se najčešće zahtijeva radi dokazivanja, utuživosti i valjanosti.</p>
<p>Zahtjev zakona o obliku vrijedi i za <strong>kasnije izmjene i dopune</strong>. Ipak su pravovaljane kasnije usmene dopune o sporednim točkama o kojima ugovor nije ništa rekao (ako to nije protivno cilju propisanog oblika) i usmene pogodbe kojima se obveze smanjuju ili olakšavaju, ako je oblik propisan samo u interesu strana (<em>čl. 286. st. 3. i 4.</em>).</p>
<ul>
<li><strong>Pisana potvrda (čl. 287.):</strong> svaka strana može zahtijevati pisanu potvrdu usmeno sklopljenog ugovora dok druga ne ispuni obvezu. Šalju se dva potpisana primjerka; ako pozvana strana u roku od osam dana ne vrati potvrdu, druga može zahtijevati da sud utvrdi postojanje ugovora i naknadu štete. Usmeni ugovor ostaje valjan i bez potvrde.</li>
<li><strong>Raskid (čl. 288.):</strong> ugovor propisanog oblika raskida se sporazumom u bilo kojem obliku, osim ako zakon ili cilj oblika traže isti oblik.</li>
<li><strong>Ugovoreni oblik (čl. 289.):</strong> strane mogu oblik učiniti pretpostavkom valjanosti. Ako je predviđen samo radi dokaza ili iz drugog razloga, ugovor je sklopljen kad je postignuta suglasnost, a strane su dužne dati mu oblik.</li>
<li><strong>Posljedica nepoštivanja (čl. 290.):</strong> ugovor nije sklopljen u propisanom obliku <strong>nema pravni učinak</strong>, osim ako iz cilja propisa ne proizlazi drukčije. Isto vrijedi za ugovoreni oblik ako su strane njime uvjetovale valjanost.</li>
<li><strong>Potpunost isprave (čl. 291.):</strong> ako je ugovor sklopljen u posebnom obliku, vrijedi samo ono što je u tom obliku izraženo; iznimke su istodobne usmene pogodbe o sporednim točkama te one koje olakšavaju obveze.</li>
<li><strong>Sastavljanje isprave (čl. 292.):</strong> ugovor je sklopljen kad ispravu potpišu strane (istu ili svaka primjerak namijenjen drugoj). Tko ne zna ili ne može pisati stavlja rukoznak ovjeren od javnog bilježnika. Zahtjev pisanog oblika ispunjen je i razmjenom pisama ili drugim sredstvom koje omogućuje da se sa sigurnošću utvrdi sadržaj i identitet davatelja izjave.</li>
<li><strong>Elektronički putem (čl. 293.):</strong> ugovor je sklopljen kad su se strane suglasile o bitnim sastojcima; ponuda učinjena elektroničkim putem smatra se ponudom nazočnoj osobi ako se na nju može odmah dati protuizjava.</li>
<li><strong>Osnaženje (čl. 294.):</strong> ugovor kojem nedostaje propisani ili ugovoreni oblik smatra se valjanim ako su strane <strong>u cijelosti ili u pretežitom dijelu</strong> ispunile obveze, osim ako iz posebnog zakona ili cilja oblika očito ne proizlazi drukčije.</li>
</ul>
<p>Razlikuj <strong>pisani oblik</strong> (uvjet valjanosti kad je propisan) od <strong>ovjere potpisa</strong>, koja je potrebna za upis u zemljišnu knjigu, a ne za valjanost ugovora.</p>

<h3>Tumačenje ugovora (čl. 319. do 321.)</h3>
<p>Jasne odredbe se <strong>primjenjuju onako kako glase</strong> (<em>čl. 319. st. 1.</em>). Kod sporne odredbe ne drži se doslovnog značenja izričaja, nego se istražuje <strong>zajednička namjera ugovaratelja</strong> i odredba se razumije u skladu s načelima obveznog prava (<em>čl. 319. st. 2.</em>).</p>
<p>Dopunska pravila za nejasne odredbe (<em>čl. 320.</em>):</p>
<ul>
<li>kad je ugovor sklopljen prema unaprijed otisnutom sadržaju ili ga je pripremila i predložila jedna strana, nejasne se odredbe tumače <strong>u korist druge strane</strong>;</li>
<li>u <strong>besplatnom</strong> ugovoru tumače se u smislu koji je <strong>manje tegotan za dužnika</strong>;</li>
<li>u <strong>naplatnom</strong> ugovoru u smislu kojim se ostvaruje <strong>pravičan odnos uzajamnih činidaba</strong>.</li>
</ul>
<p>Prema <em>čl. 321.</em> strane mogu predvidjeti da će nesuglasnosti oko smisla ugovora <strong>tumačiti treća osoba</strong>. Ako nije drukčije predviđeno, ne mogu pokrenuti spor prije nego pribave to tumačenje, osim ako ga treća osoba odbije dati.</p>

<h3>Ništetnost (čl. 322. do 329.)</h3>
<p>Ugovor <strong>protivan Ustavu, prisilnim propisima ili moralu društva</strong> je ništetan (<em>čl. 322. st. 1.</em>), osim ako cilj povrijeđenog pravila upućuje na drugu pravnu posljedicu ili zakon u određenom slučaju propisuje drukčije. Ništetnošću se štite temeljna načela društvenog uređenja, tj. javni poredak. Ako je sklapanje zabranjeno samo jednoj strani, ugovor je valjan, a ta strana snosi odgovarajuće posljedice (<em>čl. 322. st. 2.</em>).</p>
<p>Ostali razlozi ništetnosti u ZOO-u i teoriji: ugovor sklopljen silom (<em>čl. 279. st. 3.</em>), nepostojanje oblika (<em>čl. 290.</em>), nedopuštena ili nemoguća činidba, nedopušten odgodni uvjet (<em>čl. 298.</em>), nedopuštena pobuda (<em>čl. 273.</em>), zelenaški ugovor (<em>čl. 329.</em>) te odredbe općih uvjeta koje prouzroče očiglednu neravnopravnost (<em>čl. 296.</em>).</p>
<ul>
<li><strong>Posljedice (čl. 323.):</strong> svaka strana vraća što je primila; ako vraćanje nije moguće ili se narav ispunjenog protivi, daje se <strong>novčana naknada prema cijenama u vrijeme sudske odluke</strong>. Strana kriva za sklapanje ništetnog ugovora odgovara za štetu suugovaratelju koji nije znao niti morao znati za uzrok ništetnosti.</li>
<li><strong>Djelomična ništetnost (čl. 324.):</strong> ništetna odredba ne povlači ništetnost ugovora ako ugovor može opstati bez nje i ona nije bila uvjet ni odlučujuća pobuda. Iznimka: ugovor ostaje valjan i tada, ako je ništetnost ustanovljena upravo da bi ugovor vrijedio bez odredbe.</li>
<li><strong>Konverzija (čl. 325.):</strong> ništetan ugovor vrijedi kao drugi ugovor čije pretpostavke ispunjava, ako je to u skladu s ciljem strana i ako bi ga sklopile da su znale za ništetnost.</li>
<li><strong>Nestanak uzroka (čl. 326.):</strong> ništetan ugovor <strong>ne postaje valjan</strong> kad uzrok ništetnosti naknadno nestane. Iznimka: zabrana manjeg značenja i ugovor u cijelosti ispunjen, tada se ništetnost ne može isticati.</li>
<li><strong>Isticanje (čl. 327. i 328.):</strong> sud pazi po službenoj dužnosti, poziva se svaka zainteresirana osoba, a utvrđenje ništetnosti može tražiti i državni odvjetnik. Pravo na isticanje ništetnosti <strong>ne gasi se</strong>.</li>
<li><strong>Zelenaški ugovor (čl. 329.):</strong> ništetan je ugovor kojim netko, koristeći se stanjem nužde, teškim materijalnim stanjem, nedovoljnim iskustvom, lakomislenošću ili zavisnošću druge strane, ugovori korist u <strong>očitom nerazmjeru</strong>. Oštećena strana može zahtijevati smanjenje obveze na pravičan iznos u roku od <strong>pet godina</strong>; tada ugovor s izmjenom ostaje na snazi.</li>
</ul>

<h3>Pobojnost (čl. 330. do 335.)</h3>
<p>Ugovor je <strong>pobojan</strong> kad ga je sklopila <strong>ograničeno poslovno sposobna</strong> strana, kad je pri sklapanju bilo <strong>mana volje</strong> te kad to ZOO ili poseban propis određuje (<em>čl. 330.</em>). Za razliku od ništetnog, pobojan ugovor vrijedi dok se ne poništi.</p>
<ul>
<li><strong>Poništaj (čl. 331.):</strong> zahtijeva ga strana u čijem je interesu pobojnost ustanovljena. Suugovaratelj može od nje zatražiti da se u roku ne kraćem od <strong>30 dana</strong> očituje ostaje li pri ugovoru; ako se ne očituje ili izjavi da ne ostaje, uzima se da je ugovor poništen.</li>
<li><strong>Posljedice (čl. 332.):</strong> povrat ispunjenog (ili novčana naknada); strana na čijoj je strani uzrok pobojnosti odgovara za štetu ako suugovaratelj nije znao niti morao znati za uzrok.</li>
<li><strong>Ograničeno poslovno sposoban (čl. 333. i 334.):</strong> njezin suugovaratelj može zahtijevati vraćanje samo onoga što se nalazi u njezinoj imovini, što je upotrijebljeno u njezinu korist ili što je namjerno uništeno ili otuđeno. Ona odgovara za štetu ako je suugovaratelja lukavstvom uvjerila da je poslovno sposobna.</li>
<li><strong>Prestanak prava na poništaj (čl. 335.):</strong> godinu dana od saznanja za razlog pobojnosti (kod prisile: od prestanka prisile), a u svakom slučaju <strong>tri godine od sklapanja</strong> ugovora.</li>
</ul>
<p>Pobojan ugovor se može <strong>osnažiti</strong> (npr. naknadnim odobrenjem zakonskog zastupnika, <em>čl. 276. st. 3.</em>) ili protekom roka za poništaj.</p>

<h3>Ništetnost nasuprot pobojnosti</h3>
<table>
<tr><th>Obilježje</th><th>Ništetnost</th><th>Pobojnost</th></tr>
<tr><td>nastupa</td><td>po samom zakonu (ex tunc)</td><td>tek poništajem</td></tr>
<tr><td>tko ističe</td><td>sud po službenoj dužnosti, svaka zainteresirana osoba, državni odvjetnik</td><td>samo strana u čijem je interesu pobojnost</td></tr>
<tr><td>rok</td><td>pravo se ne gasi</td><td>1 godina od saznanja, najkasnije 3 godine od sklapanja</td></tr>
<tr><td>naknadno osnaženje</td><td>u pravilu nije moguće</td><td>moguće</td></tr>
</table>
<p>⚠️ Nesporazum se ponekad pogrešno naziva ništetnošću, no prema <em>čl. 282.</em> ugovor kod nesporazuma <strong>ne nastaje</strong>. Ugovor koji zastupnik pravne osobe sklopi bez potrebne upisane suglasnosti nije ništetan, nego se smatra <strong>nesklopljenim</strong> ako suglasnost nije dana (<em>čl. 275.</em>).</p>`
    }
  },

  zastupanje: {
    id: "c09cat",
    name: "Zastupanje",
    icon: "fa-user-tie",
    color: "#15803d",
    flashcards: [
      { id: "c09k01", question: "Što je zastupanje i dopušta li ga ZOO (čl. 308. st. 1.)?", answer: "Ugovor i drugi pravni posao može se sklopiti, odnosno poduzeti i preko zastupnika, koji očituje volju za drugoga.", explanation: "Zastupanje je očitovanje volje za drugoga; zastupnik poduzima posao, a pravni učinci nastaju za zastupanog." },
      { id: "c09k02", question: "Na čemu se temelji ovlaštenje za zastupanje (čl. 308. st. 2.)?", answer: "Na zakonu, statutu, društvenom ugovoru ili pravilima pravne osobe, aktu nadležnog državnog tijela ili na očitovanju volje zastupanog (punomoć).", explanation: "Primjer zakonskog zastupanja: roditelji zastupaju maloljetno dijete; uprava zastupa dioničko društvo." },
      { id: "c09k03", question: "Što je neposredno, a što posredno zastupanje?", answer: "Neposredno: zastupnik nastupa u ime i za račun zastupanog. Posredno: za račun zastupanog, ali u svoje ime.", explanation: "ZOO u ovom odsjeku uređuje neposredno zastupanje; posredno se pojavljuje kod ugovora poput komisije." },
      { id: "c09k04", question: "Koji je učinak ugovora koji zastupnik sklopi u ime zastupanog (čl. 309.)?", answer: "Obvezuje neposredno zastupanog i drugu ugovornu stranu, ako je zastupnik djelovao u granicama svojih ovlaštenja.", explanation: "Pravni odnos nastaje između zastupanog i trećeg, ne između trećeg i zastupnika." },
      { id: "c09k05", question: "Mora li zastupnik objaviti da istupa kao zastupnik (čl. 309. st. 3.)?", answer: "Dužan je obavijestiti drugu stranu. Ako to ne učini, ugovor ipak veže zastupanog ako je druga strana znala ili iz okolnosti mogla zaključiti da je zastupnik.", explanation: "Treba da treći zna ili može znati da zastupnik ne nastupa u svoje ime." },
      { id: "c09k06", question: "Može li zastupnik prenijeti ovlaštenje na drugoga (čl. 310.)?", answer: "Ne, osim ako mu je to dopušteno zakonom ili ugovorom; iznimno ako ga okolnosti sprječavaju osobno obaviti posao, a interes zastupanog traži neodgodivo postupanje.", explanation: "Prenošenjem nastaje zamjenik, koji djeluje u ime zastupanog." },
      { id: "c09k07", question: "Što se događa kad zastupnik prekorači granice ovlaštenja (čl. 311.)?", answer: "Zastupani je obvezan samo ako odobri prekoračenje. Ako ne odobri u roku redovito potrebnom za ocjenu, smatra se da je odobrenje odbijeno.", explanation: "Odobrenje ima povratni učinak ako strane ne odrede drukčije (st. 3.)." },
      { id: "c09k08", question: "Koja prava ima savjesna druga strana kad zastupnik prekorači ovlaštenja (čl. 311. st. 4. i 5.)?", answer: "Može odmah izjaviti da se ne smatra vezanom ugovorom; ako zastupani odbije odobrenje, zastupnik i zastupani solidarno odgovaraju za štetu.", explanation: "Zaštita vrijedi samo za stranu koja nije znala niti morala znati za prekoračenje." },
      { id: "c09k09", question: "Što je sklapanje ugovora od neovlaštene osobe (čl. 312.)?", answer: "Ugovor koji netko sklopi kao opunomoćenik bez ovlaštenja obvezuje neovlašteno zastupanog samo ako ga on naknadno odobri.", explanation: "Druga strana može zahtijevati da se zastupani u primjerenom roku očituje; ako ne odobri, smatra se da ugovor nije ni sklopljen." },
      { id: "c09k10", question: "Tko odgovara za štetu kad lažni zastupnik sklopi ugovor, a zastupani ne odobri (čl. 312. st. 4.)?", answer: "Osoba koja je kao opunomoćenik bez ovlaštenja sklopila ugovor, ako druga strana nije znala niti morala znati da nema ovlaštenje.", explanation: "Savjesna strana tako dobiva zaštitu bez obzira na to što ugovor zastupanog ne obvezuje." },
      { id: "c09k11", question: "Što je punomoć (čl. 313.)?", answer: "Ovlaštenje za zastupanje koje opunomoćitelj pravnim poslom daje opunomoćeniku; postojanje i opseg nezavisni su od osnovnog pravnog odnosa.", explanation: "Opunomoćenik može biti i pravna osoba. Punomoć je samostalan jednostrani pravni posao opunomoćitelja." },
      { id: "c09k12", question: "Koji oblik punomoći ZOO traži (čl. 314.)?", answer: "Oblik propisan za neki ugovor ili pravni posao vrijedi i za punomoć za njegovo sklapanje; punomoć može biti izdana i elektronički.", explanation: "Punomoć se dakle ne sklapa uvijek neformalno: ovisi o obliku posla na koji se odnosi." },
      { id: "c09k13", question: "Po čemu se razlikuju opća i posebna punomoć (čl. 315.)?", answer: "Opća obuhvaća samo poslove redovitog poslovanja; za poslove izvan njega potrebno je posebno ovlaštenje.", explanation: "Posebna punomoć ovlašćuje za jedan, više ili vrstu poslova izvan redovitog poslovanja opunomoćitelja." },
      { id: "c09k14", question: "Za koje poslove opunomoćenik treba posebno ovlaštenje za svaki slučaj (čl. 315. st. 4.)?", answer: "Za preuzimanje mjenične obveze, sklapanje ugovora o jamstvu i o nagodbi te odricanje od prava bez naknade.", explanation: "To ne ulazi ni u okvir opće punomoći; potrebno je posebno ovlaštenje za svaki pojedini slučaj." },
      { id: "c09k15", question: "Može li opunomoćitelj opozvati ili suziti punomoć (čl. 316.)?", answer: "Da, po svojoj volji u bilo kojem obliku, čak i ako se ugovorom odrekao tog prava; zbog povrede ugovora opunomoćenik ima pravo na naknadu štete.", explanation: "Opoziv i suženje mogu povrijediti ugovor o nalogu, djelu ili drugi ugovor koji je temelj punomoći." },
      { id: "c09k16", question: "Kakav je učinak opoziva punomoći prema trećoj osobi (čl. 317.)?", answer: "Nema učinak prema trećoj osobi koja nije znala niti morala znati da je punomoć opozvana ili sužena.", explanation: "Opunomoćitelj tada može tražiti naknadu štete od opunomoćenika, osim ako ni on nije znao za opoziv. Isto vrijedi za ostale slučajeve prestanka." },
      { id: "c09k17", question: "Kako punomoć prestaje (čl. 318.)?", answer: "Prestankom pravne osobe kao opunomoćenika, smrću opunomoćenika te prestankom pravne osobe odnosno smrću davatelja, osim ako se posao ne može prekinuti bez štete.", explanation: "Punomoć ne prestaje smrću davatelja ako se započeti posao ne može prekinuti bez štete za pravne sljednike ili ako vrijedi i za slučaj smrti." },
      { id: "c09k18", question: "Koji se razlozi prestanka punomoći ne navode izrijekom u čl. 318., a priznaju se u teoriji?", answer: "Obavljen posao, objektivna nemogućnost, gubitak poslovne sposobnosti opunomoćenika i istek roka; u čl. 318. izrijekom nisu navedeni.", explanation: "To su zaključci iz naravi punomoći; u ZOO-u uz opoziv i suženje (čl. 316.) stoje samo slučajevi iz čl. 318." }
    ],
    quiz: [
      { id: "c09q01", question: "Ovlaštenje za zastupanje temelji se (čl. 308. st. 2.) na:", options: ["isključivo na ugovoru o nalogu sklopljenom između zastupanog i zastupnika","zakonu, statutu, aktu tijela ili volji zastupanog","odluci javnog bilježnika o ovlasti zastupnika","samo na zakonu i statutu same pravne osobe"], correct: 1 },
      { id: "c09q02", question: "Ugovor koji zastupnik sklopi u granicama ovlaštenja obvezuje:", options: ["zastupnika i drugu ugovornu stranu","samo zastupnika osobno","zastupanog i drugu ugovornu stranu","zastupnika i zastupanog solidarno"], correct: 2 },
      { id: "c09q03", question: "Zastupnik koji ne prekoračuje ovlaštenja, ali ne kaže da zastupa, obvezuje zastupanog ako je druga strana:", options: ["platila naknadu zastupniku za njegovo posredovanje","sama predložila zastupniku sklapanje takvog ugovora","sklopila ugovor u pisanom obliku uz javnobilježničku ovjeru","znala ili iz okolnosti mogla zaključiti da zastupa"], correct: 3 },
      { id: "c09q04", question: "Prenošenje ovlaštenja zastupnika na drugoga (čl. 310.) je:", options: ["u pravilu isključeno, osim ako ga dopusti zakon ili ugovor","dopušteno uvijek i bez ikakvih posebnih uvjeta","dopušteno samo uz prethodni pisani pristanak nadležnog suda","dopušteno samo kod zastupanja pravnih osoba i društava"], correct: 0 },
      { id: "c09q05", question: "Kad zastupnik prekorači ovlaštenja, zastupani je obvezan:", options: ["u svakom slučaju, ako je ugovor povoljan","samo ako je treća strana bila nesavjesna","samo ako odobri prekoračenje","ako zastupnik pristane nadoknaditi štetu"], correct: 2 },
      { id: "c09q06", question: "Ako neovlašteno zastupani ne odobri ugovor ni u ostavljenom roku (čl. 312.):", options: ["ugovor je pobojan","smatra se da ugovor nije ni sklopljen","ugovor veže zastupnika i treću stranu","ugovor je ništetan, ali ga sud može osnažiti"], correct: 1 },
      { id: "c09q07", question: "Opća punomoć ovlašćuje opunomoćenika na poslove:", options: ["sklapanja ugovora o jamstvu i nagodbi","prodaje nekretnina i stanova opunomoćitelja","odricanja od prava bez ikakve naknade","redovitog poslovanja opunomoćitelja"], correct: 3 },
      { id: "c09q08", question: "Opunomoćitelj punomoć može opozvati:", options: ["po svojoj volji, u bilo kojem obliku","samo uz suglasnost opunomoćenika","samo ako je ugovorom zadržao to pravo","samo u obliku u kojem je dao punomoć"], correct: 0 },
      { id: "c09q09", question: "Opoziv punomoći nema učinak prema trećoj osobi koja:", options: ["je sklopila ugovor uz naknadu","nije znala niti morala znati za opoziv","ima poslovni odnos s opunomoćenikom","je znala za opoziv, ali ne i za razlog"], correct: 1 },
      { id: "c09q10", question: "Oblik punomoći (čl. 314.) ovisi o:", options: ["odluci opunomoćenika o načinu prihvata ovlasti","volji treće osobe s kojom se sklapa ugovor","obliku propisanom za ugovor na koji se odnosi","visini vrijednosti posla na koji se punomoć odnosi"], correct: 2 },
      { id: "c09q11", question: "Opunomoćenik bez posebnog ovlaštenja za svaki slučaj NE može:", options: ["kupiti robu za redovito poslovanje","sklopiti ugovor o jamstvu","primiti ispunjenje tražbine","predati dokumentaciju o poslu"], correct: 1 }
    ],
    fillBlanks: [
      { id: "c09f01", sentence: "Ugovor koji zastupnik sklopi u granicama ovlaštenja obvezuje neposredno _______ i drugu ugovornu stranu.", answer: "zastupanog", hint: "Osoba čije se ime i račun koristi, a ne zastupnik." },
      { id: "c09f02", sentence: "Ovlaštenje za zastupanje koje se temelji na očitovanju volje zastupanog naziva se _______.", answer: "punomoć", hint: "Čl. 313.; samostalan pravni posao opunomoćitelja." },
      { id: "c09f03", sentence: "Odobrenje prekoračenja ovlaštenja ima, ako strane ne odrede drukčije, _______ učinak.", answer: "povratni", hint: "Ugovor se smatra sklopljenim od početka." },
      { id: "c09f04", sentence: "Opunomoćitelj može punomoć opozvati ili suziti u bilo kojem _______ (čl. 316. st. 2.).", answer: "obliku", hint: "Ne traži se poseban način izjave." },
      { id: "c09f05", sentence: "Punomoć prestaje smrću _______ (čl. 318. st. 2.).", answer: "opunomoćenika", hint: "Osoba koja je primila ovlaštenje." },
      { id: "c09f06", sentence: "Opća punomoć ovlašćuje samo na poslove koji ulaze u _______ poslovanje opunomoćitelja.", answer: "redovito", hint: "Čl. 315. st. 2.; ostalo traži posebnu punomoć." },
      { id: "c09f07", sentence: "Ugovor kojem neovlašteno zastupani ne da odobrenje smatra se da nije ni _______ (čl. 312. st. 3.).", answer: "sklopljen", hint: "Ugovor ne nastaje; nije samo nevaljan." }
    ],
    learn: {
      id: "c09lrn",
      title: "Zastupanje",
      content: `<h3>Pojam zastupanja</h3>
<p><strong>Zastupanje</strong> je očitovanje volje za drugoga. Prema <em>čl. 308. st. 1.</em> ugovor i drugi pravni posao može se sklopiti, odnosno poduzeti i <strong>preko zastupnika</strong>. Zastupnik poduzima posao, ali pravni učinci nastaju za <strong>zastupanog</strong>: kad zastupnik poduzme pravni posao prema trećem, pravni odnos nastaje između zastupanog i trećeg, a ne između trećeg i zastupnika.</p>
<p>U teoriji se razlikuje <strong>neposredno zastupanje</strong> (zastupnik nastupa u ime i za račun zastupanog) i <strong>posredno zastupanje</strong> (za račun zastupanog, ali u svoje ime). ZOO u ovom odsjeku uređuje neposredno zastupanje; posredno se pojavljuje kod ugovora poput komisije.</p>

<h3>Temelj ovlaštenja (čl. 308. st. 2.)</h3>
<p>Ovlaštenje za zastupanje temelji se na:</p>
<ul>
<li><strong>zakonu</strong> (npr. roditelji zastupaju maloljetno dijete),</li>
<li><strong>statutu, društvenom ugovoru ili pravilima pravne osobe</strong> (npr. uprava zastupa dioničko društvo),</li>
<li><strong>aktu nadležnog državnog tijela</strong>,</li>
<li><strong>očitovanju volje zastupanog</strong> (<strong>punomoć</strong>).</li>
</ul>

<h3>Učinci zastupanja (čl. 309.)</h3>
<p>Ugovor što ga zastupnik sklopi <strong>u ime zastupane osobe i u granicama ovlaštenja</strong> obvezuje neposredno zastupanog i drugu ugovornu stranu; isto vrijedi za ostale pravne poslove zastupnika. Zastupnik je dužan obavijestiti drugu stranu da istupa u ime zastupanog, ali i kad to ne učini, ugovor proizvodi učinak za zastupanog ako je druga strana <strong>znala ili iz okolnosti mogla zaključiti</strong> da on istupa kao zastupnik.</p>
<p>Zastupnik <strong>ne može prenijeti ovlaštenja</strong> na drugoga, osim ako mu je to dopušteno zakonom ili ugovorom; iznimno može ako ga okolnosti sprječavaju osobno obaviti posao, a interes zastupanog traži neodgodivo poduzimanje posla (<em>čl. 310.</em>).</p>

<h3>Prekoračenje ovlaštenja (čl. 311.)</h3>
<ul>
<li>Zastupani je u obvezi samo ako <strong>odobri prekoračenje</strong>.</li>
<li>Ako ne odobri u roku koji je redovito potreban da se takav ugovor razmotri, smatra se da je odobrenje <strong>odbijeno</strong>.</li>
<li>Odobrenje ima <strong>povratni učinak</strong>, ako strane ne odrede drukčije.</li>
<li>Druga strana koja nije znala niti morala znati za prekoračenje može odmah izjaviti da se ne smatra vezana ugovorom.</li>
<li>Ako zastupani odbije odobrenje, <strong>zastupnik i zastupani solidarno odgovaraju</strong> za štetu savjesne druge strane.</li>
</ul>
<p>Napomena: ugovor ne obvezuje drugu stranu koja je znala za prekoračenje samo zato što je znala. Prema <em>čl. 311.</em> zaštita (pravo na izjavu i naknadu štete) pripada samo <strong>savjesnoj</strong> drugoj strani; nesavjesna strana snosi rizik da zastupani ne odobri ugovor.</p>

<h3>Neovlašteno zastupanje (čl. 312.)</h3>
<p>Ugovor koji netko sklopi kao opunomoćenik u tuđe ime <strong>bez ovlaštenja</strong> obvezuje neovlašteno zastupanog samo ako ga <strong>naknadno odobri</strong>. Druga strana može zahtijevati da se zastupani u primjerenom roku očituje. Ako ne odobri ni u ostavljenom roku, smatra se da ugovor <strong>nije ni sklopljen</strong>. Tada savjesna druga strana može od lažnog zastupnika tražiti <strong>naknadu štete</strong>.</p>

<h3>Punomoć (čl. 313. do 318.)</h3>
<p><strong>Punomoć</strong> je ovlaštenje za zastupanje koje <strong>opunomoćitelj</strong> pravnim poslom daje <strong>opunomoćeniku</strong> (<em>čl. 313.</em>). Postojanje i opseg punomoći <strong>nezavisni su od pravnog odnosa</strong> na kojem se temelji (npr. ugovora o nalogu). Opunomoćenik može biti i pravna osoba. Opunomoćivanje je samostalan jednostrani pravni posao: iz njega nastaje opunomoćenikova <strong>ovlast</strong> za poduzimanje poslova, ali ne i njegova obveza da ih poduzme; obveza proizlazi iz osnovnog odnosa.</p>
<h3>Oblik punomoći (čl. 314.)</h3>
<p>Oblik propisan zakonom za neki ugovor ili drugi pravni posao odnosi se <strong>i na punomoć</strong> za njegovo sklapanje. Punomoć može biti izdana i u elektroničkom obliku. Dakle punomoć nije uvijek neformalna: vrijedi oblik posla na koji se odnosi.</p>
<h3>Opseg ovlaštenja (čl. 315.)</h3>
<table>
<tr><th>Vrsta</th><th>Obuhvaća</th></tr>
<tr><td><strong>Opća punomoć</strong></td><td>samo poslove koji ulaze u <strong>redovito poslovanje</strong> opunomoćitelja</td></tr>
<tr><td><strong>Posebna punomoć</strong></td><td>jedan ili više poslova, odnosno vrstu poslova izvan redovitog poslovanja</td></tr>
</table>
<p>Opunomoćenik ne može <strong>bez posebnog ovlaštenja za svaki pojedini slučaj</strong> preuzeti mjeničnu obvezu, sklopiti ugovor o jamstvu ili o nagodbi niti se odreći nekog prava bez naknade (<em>čl. 315. st. 4.</em>).</p>
<h3>Opoziv i sužavanje (čl. 316. i 317.)</h3>
<p>Opunomoćitelj može punomoć <strong>suziti ili opozvati po svojoj volji</strong>, čak i ako se ugovorom odrekao tog prava, i to u bilo kojem obliku. Ako time povrijedi ugovor (o nalogu, djelu ili drugi), opunomoćenik ima pravo na naknadu štete. Opoziv i suženje <strong>nemaju učinak prema trećoj osobi</strong> koja je sklopila posao s opunomoćenikom, a nije znala niti morala znati za opoziv; opunomoćitelj tada može tražiti naknadu štete od opunomoćenika, osim ako ni on nije znao za opoziv. Isto vrijedi i za ostale slučajeve prestanka punomoći.</p>
<h3>Prestanak punomoći (čl. 318.)</h3>
<ul>
<li><strong>Prestankom pravne osobe</strong> kao opunomoćenika (osim ako zakon drukčije određuje).</li>
<li><strong>Smrću opunomoćenika.</strong></li>
<li><strong>Prestankom pravne osobe, odnosno smrću osobe koja je dala punomoć</strong>, osim ako se započeti posao ne može prekinuti bez štete za pravne sljednike ili ako punomoć vrijedi i za slučaj smrti davatelja (po njegovoj volji ili s obzirom na narav posla).</li>
</ul>
<p>Uz opoziv i suženje (<em>čl. 316.</em>), teorija navodi i druge razloge: opunomoćenik je obavio posao, nastupila je objektivna nemogućnost, opunomoćenik je izgubio poslovnu sposobnost ili je istekao rok punomoći. Oni nisu izrijekom navedeni u <em>čl. 318.</em>; to su zaključci iz naravi i svrhe punomoći.</p>
<p>Izuzetak od pravila da punomoć prestaje smrću davatelja primjer je <strong>fikcije</strong>: pretpostavlja se da je opunomoćitelj živ kako nasljednicima ne bi nastala šteta.</p>`
    }
  },

  nacelaObveznog: {
    id: "n1ac3l",
    name: "Osnovna načela obveznog prava",
    icon: "fa-scale-balanced",
    color: "#4d7c0f",
    flashcards: [
      { id: "ob1cil", question: "Što ZOO uređuje (čl. 1.)?", answer: "Osnove obveznih odnosa (opći dio) te ugovorne i izvanugovorne obvezne odnose (posebni dio).", explanation: "Podjela na opći i posebni dio prati strukturu samoga Zakona." },
      { id: "ob2slo", question: "Što znači sloboda uređivanja obveznih odnosa (čl. 2.)?", answer: "Sudionici slobodno uređuju obvezne odnose, ali ne suprotno Ustavu, prisilnim propisima i moralu društva.", explanation: "To su tri granice autonomije volje; prekoračenje vodi ništetnosti." },
      { id: "ob3rav", question: "Koji je položaj sudionika u obveznom odnosu (čl. 3.)?", answer: "Sudionici su ravnopravni — nijedan nema vlast nad drugim, za razliku od javnopravnih odnosa.", explanation: "Ravnopravnost je obilježje cijelog građanskog prava." },
      { id: "ob4sav", question: "Što traži načelo savjesnosti i poštenja (čl. 4.)?", answer: "Da se sudionici tog načela drže i pri zasnivanju obveznih odnosa i pri ostvarivanju prava i obveza iz njih.", explanation: "Standard se prosuđuje objektivno; najčešće citirano načelo u praksi." },
      { id: "ob5sur", question: "Što nalaže dužnost suradnje (čl. 5.)?", answer: "Sudionici su dužni surađivati radi potpunog i urednog ispunjenja obveza i ostvarivanja prava.", explanation: "Dužnost je uzajamna i postoji i bez ugovorne odredbe." },
      { id: "ob6zlo", question: "Što zabranjuje zabrana zlouporabe prava (čl. 6.)?", answer: "Ostvarivanje prava iz obveznog odnosa suprotno svrsi zbog koje je ono propisom ustanovljeno ili priznato.", explanation: "Mjerilo je SVRHA prava, ne šteta drugome." },
      { id: "ob7jed", question: "Što kaže načelo jednake vrijednosti činidaba (čl. 7.)?", answer: "Pri sklapanju NAPLATNIH pravnih poslova polazi se od jednake vrijednosti uzajamnih činidaba; zakon određuje kad narušavanje povlači posljedice.", explanation: "Vrijedi samo za naplatne poslove — darovanje mu po naravi izmiče." },
      { id: "ob8ste", question: "Što propisuje zabrana prouzročenja štete (čl. 8.)?", answer: "Svatko je dužan suzdržati se od postupka kojim se može drugome prouzročiti šteta.", explanation: "Opća zapovijed neškodenja (neminem laedere); temelj izvanugovorne odgovornosti." },
      { id: "ob9isp", question: "Što propisuje dužnost ispunjenja obveze (čl. 9.)?", answer: "Sudionik je dužan ispuniti svoju obvezu i odgovoran je za njezino ispunjenje.", explanation: "Pacta sunt servanda u ZOO-u." },
      { id: "o10paz", question: "Koja se tri stupnja pažnje razlikuju (čl. 10.)?", answer: "Pažnja dobrog gospodarstvenika (trgovac), pažnja dobrog domaćina (ostali) i POVEĆANA pažnja dobrog stručnjaka u profesionalnoj djelatnosti.", explanation: "Stupanj pažnje određuje i strogost odgovornosti." },
      { id: "o11dis", question: "Što znači dispozitivnost odredaba ZOO-a (čl. 11.)?", answer: "Sudionici smiju odnos urediti drukčije nego ZOO, osim ako iz odredbe ili njezina smisla ne proizlazi što drugo.", explanation: "Suprotnost su prisilne (kogentne) odredbe." },
      { id: "o12obi", question: "Kada se primjenjuju trgovački običaji (čl. 12.)?", answer: "Među trgovcima: ugovoreni običaji i razvijena praksa, te običaji koji se redovito primjenjuju ako nisu isključeni. Među ostalima samo ako su ugovoreni ili propisani.", explanation: "Trgovački običaji mogu nadjačati i dispozitivni propis." },
      { id: "o14trg", question: "Što je trgovački ugovor prema ZOO-u (čl. 14.)?", answer: "Ugovor koji trgovci sklapaju među sobom u obavljanju djelatnosti koja čini predmet poslovanja barem jednoga od njih ili je s njom povezana.", explanation: "Dovoljno je da je djelatnost predmet poslovanja JEDNOG trgovca." },
      { id: "o15zas", question: "Kako se štiti povrijeđeno pravo (čl. 15.)?", answer: "Putem suda, osim ako je odlučivanje povjereno drugom nadležnom tijelu; tko se samovlasno štiti preko granica nužne obrane ili dopuštene samopomoći, za to odgovara.", explanation: "Zabrana samovlašća uz dvije imenovane iznimke." }
    ],
    quiz: [
      { id: "q1nace", question: "Granice slobode uređivanja obveznih odnosa (čl. 2.) jesu:", options: ["Ustav, prisilni propisi i moral društva", "prisilni propisi i trgovački običaji struke", "volja jače ugovorne strane u pregovorima", "statut pravne osobe i njezina interna pravila"], correct: 0 },
      { id: "q2zlou", question: "Zlouporaba prava prosuđuje se prema:", options: ["visini štete koja je drugoj strani nastala", "svrsi zbog koje je pravo ustanovljeno", "trajanju obveznog odnosa među strankama", "imovinskom stanju obiju ugovornih strana"], correct: 1 },
      { id: "q3jedn", question: "Načelo jednake vrijednosti činidaba primjenjuje se na:", options: ["sve pravne poslove bez iznimke", "samo na darovanje", "naplatne pravne poslove", "samo na trgovačke ugovore"], correct: 2 },
      { id: "q4pazn", question: "Pažnja dobrog stručnjaka traži se od sudionika koji obvezu ispunjava:", options: ["u profesionalnoj djelatnosti", "prema bliskom srodniku i bez naknade", "izvan redovnog radnog vremena", "na temelju usmenog dogovora stranaka"], correct: 0 },
      { id: "q5disp", question: "Odredbe ZOO-a su u pravilu:", options: ["kogentne", "dispozitivne", "neobvezujuće", "retroaktivne"], correct: 1 },
      { id: "q6obic", question: "Trgovački običaji mogu se primijeniti i ako su suprotni:", options: ["prisilnim propisima i Ustavu", "moralu društva i javnom poretku", "dispozitivnom propisu", "izričitoj volji obiju ugovornih strana"], correct: 2 },
      { id: "q7domo", question: "Pažnja dobrog domaćina mjerilo je za:", options: ["trgovca u njegovoj djelatnosti", "sudionika koji nije trgovac", "javnobilježnički posao", "liječnički zahvat"], correct: 1 },
      { id: "q8samo", question: "Samovlasna zaštita prava preko granica dopuštene samopomoći:", options: ["povlači odgovornost", "uvijek je dopuštena", "zamjenjuje sudsku zaštitu", "gasi obvezu"], correct: 0 },
      { id: "q9ravn", question: "Sudionici obveznog odnosa su:", options: ["u odnosu nadređenosti", "ravnopravni", "podređeni trgovcu", "ovisni o sudu"], correct: 1 }
    ],
    fillBlanks: [
      { id: "f1nace", sentence: "Sudionici slobodno uređuju obvezne odnose, ali ne suprotno Ustavu, prisilnim propisima i _______ društva.", answer: "moralu", hint: "Treća granica autonomije volje." },
      { id: "f2pazn", sentence: "U profesionalnoj djelatnosti traži se povećana pažnja, tzv. pažnja dobrog _______.", answer: "stručnjaka", hint: "Viši standard od gospodarstvenika." },
      { id: "f3zlou", sentence: "Zabranjeno je ostvarivanje prava suprotno _______ zbog koje je ono propisom ustanovljeno.", answer: "svrsi", hint: "Ne mjeri se šteta, nego cilj prava." },
      { id: "f4sted", sentence: "Svatko je dužan suzdržati se od postupka kojim se može drugome prouzročiti _______.", answer: "šteta", hint: "Neminem laedere." },
      { id: "f5disp", sentence: "Sudionici mogu svoj obvezni odnos urediti drukčije nego ZOO ako iz odredbe ne proizlazi što drugo — odredbe su dakle _______.", answer: "dispozitivne", hint: "Suprotno od kogentnih." }
    ],
    learn: {
      id: "l1nace",
      title: "Osnovna načela obveznog prava",
      content: `<h3>Što ZOO uređuje</h3>
<p>Zakon o obveznim odnosima uređuje <strong>osnove obveznih odnosa</strong> (opći dio) te <strong>ugovorne i izvanugovorne obvezne odnose</strong> (posebni dio) — <em>čl. 1.</em> Ta podjela je ujedno i struktura samoga Zakona, pa je korisna kao mapa gradiva.</p>

<h3>Autonomija volje i njezine granice</h3>
<p><strong>Sloboda uređivanja obveznih odnosa</strong> (<em>čl. 2.</em>) temeljno je načelo: sudionici svoje odnose uređuju sami. Sloboda nije neograničena — tri su granice: <strong>Ustav</strong>, <strong>prisilni propisi</strong> i <strong>moral društva</strong>. Prekoračenje tih granica po pravilu vodi ništetnosti posla.</p>
<p>Uz to, <strong>sudionici su ravnopravni</strong> (<em>čl. 3.</em>). Time se obvezni odnos razlikuje od javnopravnog: nijedna strana nema vlast nad drugom.</p>

<h3>Savjesnost, suradnja i zabrana zlouporabe</h3>
<p><strong>Načelo savjesnosti i poštenja</strong> (<em>čl. 4.</em>) obvezuje i pri <em>zasnivanju</em> odnosa i pri <em>ostvarivanju</em> prava i obveza. Standard se prosuđuje objektivno — ne pita se što je stranka mislila, nego kako bi postupio savjestan sudionik.</p>
<p><strong>Dužnost suradnje</strong> (<em>čl. 5.</em>) traži da sudionici surađuju radi potpunog i urednog ispunjenja; postoji i kad je ugovor ne spominje.</p>
<p><strong>Zabrana zlouporabe prava</strong> (<em>čl. 6.</em>) zabranjuje ostvarivanje prava <strong>suprotno svrsi</strong> zbog koje je ono ustanovljeno. ⚠️ Mjerilo je svrha prava, a ne to je li drugome nastala šteta.</p>

<h3>Jednaka vrijednost činidaba i zabrana štete</h3>
<p><strong>Načelo jednake vrijednosti činidaba</strong> (<em>čl. 7.</em>) vrijedi pri sklapanju <strong>naplatnih</strong> pravnih poslova; zakon posebno određuje kada narušavanje ravnoteže povlači pravne posljedice. Kod besplatnih poslova (darovanje) načelo po naravi ne dolazi do izražaja.</p>
<p><strong>Zabrana prouzročenja štete</strong> (<em>čl. 8.</em>): svatko se mora suzdržati od postupka kojim se drugome može prouzročiti šteta. To je opća zapovijed <em>neminem laedere</em> i polazište izvanugovorne odgovornosti.</p>

<h3>Ispunjenje i stupnjevi pažnje</h3>
<p><strong>Dužnost ispunjenja</strong> (<em>čl. 9.</em>): sudionik je dužan ispuniti obvezu i za ispunjenje odgovara.</p>
<p><em>Čl. 10.</em> razlikuje <strong>tri stupnja pažnje</strong>:</p>
<ul>
  <li><strong>pažnja dobrog gospodarstvenika</strong> — u trgovačkim odnosima,</li>
  <li><strong>pažnja dobrog domaćina</strong> — kod ostalih sudionika,</li>
  <li><strong>pažnja dobrog stručnjaka</strong> — <em>povećana</em>, za obveze iz profesionalne djelatnosti, prema pravilima struke i običajima.</li>
</ul>
<p>Uz to, sudionik se u ostvarivanju svog prava mora suzdržati od postupka kojim bi otežao ispunjenje obveze drugoga.</p>

<h3>Dispozitivnost, običaji i trgovački ugovori</h3>
<p><strong>Dispozitivnost</strong> (<em>čl. 11.</em>): sudionici smiju odnos urediti drukčije nego ZOO, osim ako iz pojedine odredbe ili njezina smisla ne proizlazi što drugo. Pravilo je dakle dispozitivnost, a kogentnost iznimka.</p>
<p><strong>Običaji i praksa</strong> (<em>čl. 12.</em>): među trgovcima primjenjuju se ugovoreni trgovački običaji i razvijena praksa, te običaji koje trgovci redovito primjenjuju ako ih nisu isključili. ⚠️ Takvi se običaji primjenjuju <strong>i ako su suprotni dispozitivnom propisu</strong>. Među ostalim sudionicima običaji vrijede samo ako su ugovoreni ili zakonom propisani.</p>
<p><strong>Trgovački ugovor</strong> (<em>čl. 14.</em>) je ugovor koji trgovci sklapaju među sobom u obavljanju djelatnosti koja čini predmet poslovanja <strong>barem jednoga</strong> od njih ili je s tim povezana. Odredbe o ugovorima na odgovarajući se način primjenjuju i na druge pravne poslove.</p>
<p><em>Čl. 13.</em> dodaje: pravna osoba postupa u skladu sa statutom, društvenim ugovorom odnosno pravilima, ali ugovor sklopljen suprotno njima <strong>ostaje na snazi</strong> — osim ako je druga strana za to znala ili zakon određuje drukčije.</p>

<h3>Zaštita prava</h3>
<p><strong>Zaštita prava</strong> (<em>čl. 15.</em>) ostvaruje se putem <strong>suda</strong>, osim kad je odlučivanje povjereno drugom nadležnom tijelu. Samovlasna zaštita dopuštena je samo u granicama <strong>nužne obrane</strong> i <strong>zakonom dopuštene samopomoći</strong>; tko te granice prekorači, za to odgovara.</p>`
    }
  },

  sudioniciObveznih: {
    id: "d1sud1",
    name: "Sudionici obveznih odnosa",
    icon: "fa-users",
    color: "#6d28d9",
    flashcards: [
      { id: "d1poj1", question: "Tko su sudionici obveznih odnosa (čl. 16.)?", answer: "Fizičke i pravne osobe.", explanation: "Samo osobe mogu biti nositelji prava i obveza; stvari i životinje su objekti, ne sudionici." },
      { id: "d1pra2", question: "Što je pravna sposobnost prema ZOO-u (čl. 17. st. 1.)?", answer: "Sposobnost biti nositeljem prava i obveza; imaju je svaka fizička i svaka pravna osoba.", explanation: "Pravnu sposobnost ima svatko, bez obzira na dob ili zdravlje; razlikuje se od poslovne sposobnosti." },
      { id: "d1zac3", question: "Kad se začeto dijete smatra rođenim (čl. 17. st. 2.)?", answer: "Kadgod se radi o njegovim probicima (koristima), uz uvjet da se rodi živo.", explanation: "Primjer: začeto dijete može biti nasljednik ili korisnik ugovora u korist trećega." },
      { id: "d1zivo", question: "Što vrijedi glede rođenja živog djeteta (čl. 17. st. 3.)?", answer: "Smatra se da je dijete rođeno živo, ne utvrdi li se suprotno.", explanation: "Oborivu predmnjevu obara onaj tko tvrdi da je dijete rođeno mrtvo." },
      { id: "d1kom4", question: "Što vrijedi kad je dvojbeno koja je od više osoba prije umrla (čl. 17. st. 4.)?", answer: "Smatra se da su umrle istodobno, ne utvrdi li se da je jedna umrla prije druge.", explanation: "To je predmnjeva o komorijentima; važna je primjerice u nasljeđivanju." },
      { id: "d1pro5", question: "Kad pravna osoba stječe pravnu sposobnost (čl. 17. st. 5.)?", answer: "Danom svojega nastanka, koji se utvrđuje posebnim propisima.", explanation: "Za trgovačko društvo to je primjerice upis u sudski registar." },
      { id: "d1pos6", question: "Što je poslovna sposobnost (čl. 18. st. 1.)?", answer: "Sposobnost da se vlastitim očitovanjima volje stvaraju pravni učinci.", explanation: "Poslovno sposobna osoba sama sklapa pravne poslove i preuzima obveze." },
      { id: "d1stj7", question: "Kad fizička i pravna osoba stječu poslovnu sposobnost (čl. 18. st. 2.)?", answer: "Fizička punoljetnošću, a pravna danom nastanka, ako zakonom nije drukčije određeno.", explanation: "Za pravnu osobu pravna i poslovna sposobnost nastaju istodobno." },
      { id: "d1mal8", question: "Što mogu osobe koje nisu punoljetne (čl. 18. st. 3.)?", answer: "Mogu stvarati samo one pravne učinke koje određuje zakon.", explanation: "Zakon propisuje iznimke, npr. sitni svakodnevni poslovi ili raspolaganje vlastitom zaradom." },
      { id: "d1zas9", question: "Tko volju očituje umjesto osobe bez poslovne sposobnosti (čl. 18. st. 4.)?", answer: "Njezin zakonski zastupnik ili skrbnik.", explanation: "Zastupanje kao institut obrađuje zasebna kategorija (zastupanje)." },
      { id: "d1tij0", question: "Kako volju očituje pravna osoba (čl. 18. st. 5.)?", answer: "Njezina tijela, u pravnim poslovima i postupcima koje poduzimaju u tom svojstvu.", explanation: "Pravna osoba nema vlastitu volju; djeluje preko tijela (uprava, direktor, skupština)." },
      { id: "d1pre1", question: "Što vrijedi kad se sumnja je li netko djelovao kao tijelo pravne osobe (čl. 18. st. 6.)?", answer: "Smatra se da jest, ako treći nije znao niti je imao dovoljno razloga posumnjati da ne postupa u tom svojstvu.", explanation: "Štiti se povjerenje savjesnog trećeg u pravnom prometu." },
      { id: "d1osb2", question: "Što su prava osobnosti i tko ih ima (čl. 19. st. 1.)?", answer: "Prava na zaštitu osobnih dobara; ima ih svaka fizička i pravna osoba pod pretpostavkama iz zakona.", explanation: "Povreda prava osobnosti može biti osnova za naknadu štete (zadovoljštinu) i druge zahtjeve." },
      { id: "d1pop3", question: "Koja prava osobnosti ZOO nabraja (čl. 19. st. 2.)?", answer: "Pravo na život, tjelesno i duševno zdravlje, ugled, čast, dostojanstvo, ime, privatnost, slobodu i dr.", explanation: "Popis je primjeran (\"i dr.\"), ne taksativan." },
      { id: "d1pro4", question: "Koja prava osobnosti ima pravna osoba (čl. 19. st. 3.)?", answer: "Sva osim onih vezanih uz biološku bit fizičke osobe: ugled, čast, ime odnosno tvrtku, poslovnu tajnu, slobodu privređivanja.", explanation: "Pravna osoba nema pravo na život ni na tjelesno zdravlje." },
      { id: "d1raz5", question: "Po čemu se razlikuju pravna i poslovna sposobnost?", answer: "Pravna je sposobnost biti nositelj prava i obveza, a poslovna je sposobnost to svojim očitovanjima volje stvarati.", explanation: "Dijete ima pravnu, ali nema poslovnu sposobnost; prva je predmnjeva za svakoga." }
    ],
    quiz: [
      { id: "d1q001", question: "Sudionici obveznih odnosa prema čl. 16. ZOO-a jesu:", options: ["isključivo punoljetne fizičke osobe i trgovačka društva","fizičke i pravne osobe","fizičke osobe i stvari koje su predmet obveze","samo osobe upisane u sudski registar"], correct: 1 },
      { id: "d1q002", question: "Začeto dijete smatra se rođenim:", options: ["uvijek, neovisno o tome hoće li se roditi živo ili mrtvo","kad se radi o njegovim probicima, ako se rodi živo","samo u nasljednopravnim odnosima i nikad u ugovornima","tek nakon što navrši punu godinu dana života"], correct: 1 },
      { id: "d1q003", question: "Ako je dvojbeno koja je od više osoba prije umrla, smatra se da su:", options: ["umrle istodobno","umrle onim redom kojim su navedene u spisu","prije umrle starije osobe","umrle u razmaku koji utvrđuje sud"], correct: 0 },
      { id: "d1q004", question: "Fizička osoba stječe poslovnu sposobnost, u pravilu:", options: ["rođenjem, kao i pravnu sposobnost","upisom u maticu rođenih","punoljetnošću","završetkom osnovnog školovanja"], correct: 2 },
      { id: "d1q005", question: "Pravna osoba stječe pravnu sposobnost:", options: ["danom kad osnivači donesu odluku o osnivanju","danom početka stvarnog obavljanja djelatnosti","danom kad uplati cjelokupni temeljni kapital","danom nastanka utvrđenim posebnim propisima"], correct: 3 },
      { id: "d1q006", question: "Umjesto osobe bez poslovne sposobnosti volju očituje:", options: ["svaki punoljetni član obitelji","javni bilježnik","sud po službenoj dužnosti","zakonski zastupnik ili skrbnik"], correct: 3 },
      { id: "d1q007", question: "Za pravnu osobu volju u pravnim poslovima očituju:", options: ["njezini osnivači, a nikad njezina tijela","njezina tijela u tom svojstvu","svi zaposlenici bez posebne ovlasti","isključivo sud ili javni bilježnik"], correct: 1 },
      { id: "d1q008", question: "Pravna osoba NEMA pravo osobnosti na:", options: ["ugled i dobar glas","poslovnu tajnu","tjelesno zdravlje","tvrtku (ime)"], correct: 2 },
      { id: "d1q009", question: "Popis prava osobnosti u čl. 19. st. 2. ZOO-a je:", options: ["taksativan, drugih prava osobnosti nema","ograničen na prava fizičkih osoba","ograničen na imovinska prava osoba","primjeran, jer završava s \"i dr.\""], correct: 3 },
      { id: "d1q010", question: "Maloljetna osoba može stvarati pravne učinke:", options: ["bilo kakve, ako ima suglasnost prijatelja","samo one koje određuje zakon","sve osim darovanja i zajma","neograničeno nakon petnaeste godine"], correct: 1 },
      { id: "d1q011", question: "Smatra li se da je dijete rođeno živo, ako se ne utvrdi suprotno?", options: ["Da, to je oboriva predmnjeva","Ne, mora se dokazati svako rođenje","Samo ako je to potvrdio liječnik","Ne, osim u nasljednim sporovima"], correct: 0 }
    ],
    fillBlanks: [
      { id: "d1f001", sentence: "Sudionici obveznih odnosa su fizičke i _______ osobe.", answer: "pravne", hint: "Druga skupina sudionika uz ljude." },
      { id: "d1f002", sentence: "Fizička osoba stječe poslovnu sposobnost _______.", answer: "punoljetnošću", hint: "Vezano uz dob, u pravilu 18 godina." },
      { id: "d1f003", sentence: "Smatra se da su osobe umrle istodobno ako se ne utvrdi da je jedna umrla prije druge; takve se osobe nazivaju _______.", answer: "komorijenti", hint: "Pojam iz nasljednog prava, osobe koje su umrle u istoj nesreći." },
      { id: "d1f004", sentence: "Pravna osoba volju očituje preko svojih _______.", answer: "tijela", hint: "Uprava, direktor, skupština." },
      { id: "d1f005", sentence: "Pravo na ugled, čast i dostojanstvo ubraja se u prava _______.", answer: "osobnosti", hint: "Zaštićena su čl. 19. ZOO-a." },
      { id: "d1f006", sentence: "Umjesto osobe bez poslovne sposobnosti volju očituje zakonski zastupnik ili _______.", answer: "skrbnik", hint: "Postavlja ga centar za socijalnu skrb." }
    ],
    learn: {
      id: "d1lea1",
      title: "Sudionici obveznih odnosa",
      content: `<h3>Tko su sudionici (čl. 16.)</h3>
<p>Prema <em>čl. 16.</em> ZOO-a sudionici obveznih odnosa su <strong>fizičke i pravne osobe</strong>. Samo osoba može biti vjerovnik ili dužnik; stvari, životinje i dobra su <em>objekti</em> odnosa. Kako se pojedinačne sposobnosti i vrste osoba razrađuju u općem dijelu građanskog prava, ovdje se zadržavamo na onome što propisuje sam Zakon.</p>

<h3>Pravna sposobnost (čl. 17.)</h3>
<p><strong>Pravna sposobnost</strong> je sposobnost biti nositeljem prava i obveza. Imaju je <strong>svaka fizička i svaka pravna osoba</strong> (<em>st. 1.</em>). Zakon sadrži nekoliko pravila i predmnjeva:</p>
<ul>
  <li><strong>Začeto dijete</strong> smatra se rođenim <em>kadgod se radi o njegovim probicima</em>, uz uvjet da se rodi živo (<em>st. 2.</em>).</li>
  <li>Smatra se da je dijete <strong>rođeno živo</strong>, ne utvrdi li se suprotno (<em>st. 3.</em>) — oboriva predmnjeva.</li>
  <li>U dvojbi koja je od više osoba prije umrla, smatra se da su umrle <strong>istodobno</strong> (<em>st. 4.</em>) — predmnjeva o komorijentima.</li>
  <li><strong>Pravna osoba</strong> stječe pravnu sposobnost <strong>danom svojega nastanka</strong>, koji se utvrđuje posebnim propisima (<em>st. 5.</em>), npr. upisom u registar.</li>
</ul>

<h3>Poslovna sposobnost (čl. 18.)</h3>
<p><strong>Poslovna sposobnost</strong> je sposobnost da se <strong>vlastitim očitovanjima volje stvaraju pravni učinci</strong> (<em>st. 1.</em>). Razlika prema pravnoj sposobnosti: dijete ima pravnu sposobnost (može biti vlasnik), ali samo ne može sklapati većinu ugovora.</p>
<ul>
  <li>Fizička osoba je stječe <strong>punoljetnošću</strong>, pravna <strong>danom nastanka</strong>, ako zakonom nije drukčije određeno (<em>st. 2.</em>).</li>
  <li>Osoba koja nije punoljetna može stvarati <strong>samo pravne učinke određene zakonom</strong> (<em>st. 3.</em>).</li>
  <li>Umjesto osobe bez poslovne sposobnosti volju očituje <strong>zakonski zastupnik ili skrbnik</strong> (<em>st. 4.</em>).</li>
  <li>Za pravnu osobu volju očituju <strong>njezina tijela</strong> u pravnim poslovima i postupcima koje poduzimaju u tom svojstvu (<em>st. 5.</em>).</li>
  <li>U sumnji je li netko postupao kao tijelo pravne osobe, smatra se da jest, ako <strong>treći nije znao niti imao dovoljno razloga posumnjati</strong> da ne postupa u tom svojstvu (<em>st. 6.</em>). Time se štiti savjestan treći u prometu.</li>
</ul>

<h3>Prava osobnosti (čl. 19.)</h3>
<p>Svaka fizička i pravna osoba ima pravo na <strong>zaštitu svojih prava osobnosti</strong> pod pretpostavkama utvrđenima zakonom (<em>st. 1.</em>). To su prava na <strong>život, tjelesno i duševno zdravlje, ugled, čast, dostojanstvo, ime, privatnost osobnog i obiteljskog života, slobodu</strong> i dr. (<em>st. 2.</em>) — popis je primjeran.</p>
<p><strong>Pravna osoba</strong> ima sva ta prava osim onih vezanih uz biološku bit fizičke osobe; osobito pravo na <strong>ugled i dobar glas, čast, ime odnosno tvrtku, poslovnu tajnu i slobodu privređivanja</strong> (<em>st. 3.</em>).</p>

<h3>Primjeri za razumijevanje</h3>
<p>Trogodišnje dijete može biti vlasnik stana koji mu je darovan (ima pravnu sposobnost), ali ugovor o prodaji tog stana ne može samo sklopiti jer nema poslovnu sposobnost — za njega će očitovati volju zakonski zastupnik, a za neke poslove treba i odobrenje nadležnog tijela. Isto tako, trgovačko društvo ne postoji kao fizičko biće pa njegovu volju može izraziti samo osoba koja je ovlaštena kao tijelo društva; ako se kasnije pokaže da je potpisnik bio neovlašten, savjestan treći se štiti predmnjevom iz čl. 18. st. 6.</p>
<p>Predmnjeva o istodobnoj smrti ima praktično značenje kad dvije osobe koje bi jedna drugu nasljeđivale pogibaju u istoj nesreći: nijedna ne nasljeđuje drugu, nego njihovu ostavinu nasljeđuju njihovi vlastiti nasljednici — osim ako se dokaže da je jedna nadživjela drugu.</p>
<h3>Česte pogreške</h3>
<ul>
  <li>Miješanje pravne i poslovne sposobnosti — prva se ne može oduzeti niti ograničiti, druga se stječe i može ograničiti.</li>
  <li>Tvrdnja da pravna osoba ima ista prava osobnosti kao čovjek — nema ona koja se vežu uz biološku bit (život, tjelesno zdravlje).</li>
  <li>Zaključak da je popis prava osobnosti iz čl. 19. zatvoren — nije, jer ga zaključuje "i dr."</li>
</ul>
<h3>Za ispit</h3>
<ul>
  <li>Pravna sposobnost = <em>imati</em> prava i obveze (svi); poslovna = <em>stvarati</em> ih vlastitom voljom (punoljetni).</li>
  <li>Predmnjeve: dijete rođeno živo; komorijenti umiru istodobno; osoba koja postupa kao tijelo pravne osobe uživa zaštitu trećeg.</li>
  <li>Deliktna sposobnost, vrste pravnih osoba i zastupanje obrađuju se u drugim kategorijama.</li>
</ul>`
    }
  },

  nastanakObveza: {
    id: "d2nas1",
    name: "Nastanak obveza — sklapanje ugovora",
    icon: "fa-handshake",
    color: "#0e7490",
    flashcards: [
      { id: "d2izv1", question: "Na kojim osnovama nastaju obveze (čl. 20. st. 1.)?", answer: "Pravni poslovi, prouzročenje štete, stjecanje bez osnove, poslovodstvo bez naloga, javno obećanje nagrade, izdavanje vrijednosnih papira.", explanation: "Glava III. ZOO-a ima samo taj jedan članak; osnove se razrađuju u posebnom dijelu Zakona." },
      { id: "d2sud2", question: "Mogu li obveze nastati i mimo tih osnova (čl. 20. st. 2.)?", answer: "Da, na osnovi odluke suda ili druge javne vlasti.", explanation: "Primjer: obveza uzdržavanja ili naknade određena sudskom odlukom." },
      { id: "d2skl3", question: "Kad je ugovor sklopljen (čl. 247.)?", answer: "Kad su se ugovorne strane suglasile o bitnim sastojcima ugovora.", explanation: "Bitni sastojci su oni bez kojih ugovor ne može nastati (npr. stvar i cijena kod kupoprodaje)." },
      { id: "d2pre4", question: "Obvezuju li pregovori prije sklapanja ugovora (čl. 251.)?", answer: "Ne obvezuju, ali strana koja pregovara ili prekine pregovore suprotno savjesnosti i poštenju odgovara za štetu.", explanation: "Riječ je o predugovornoj odgovornosti (culpa in contrahendo), npr. ulazak u pregovore bez prave namjere sklapanja." },
      { id: "d2pov5", question: "Što je zaštićeno povjerljivim obavijestima iz pregovora (čl. 251. st. 4.)?", answer: "Druga strana ih ne smije učiniti dostupnima trećima niti koristiti za svoje interese, bez obzira je li ugovor sklopljen.", explanation: "Odgovornost obuhvaća naknadu štete i predaju koristi koju je štetnik ostvario." },
      { id: "d2ven6", question: "Kad je ugovor sklopljen i gdje se smatra sklopljenim (čl. 252.)?", answer: "Kad ponuditelj primi izjavu o prihvatu; u mjestu sjedišta odnosno prebivališta ponuditelja u trenutku ponude.", explanation: "Teorija primitka: odlučan je trenutak kad izjava stigne ponuditelju, ne kad je odaslana." },
      { id: "d2pon7", question: "Što je ponuda (čl. 253. st. 1.)?", answer: "Prijedlog za sklapanje ugovora učinjen određenoj osobi koji sadrži sve bitne sastojke ugovora.", explanation: "Ponuda je jednostrana izjava volje koja, kad se prihvati, vodi sklopljenom ugovoru." },
      { id: "d2spo8", question: "Što ako su sporedne točke ostavljene za kasnije (čl. 253. st. 2.)?", answer: "Ugovor je sklopljen; ako se strane ne dogovore o sporednim točkama, utvrdit će ih sud.", explanation: "Sud vodi računa o pregovorima, praksi među strankama i običajima." },
      { id: "d2opc9", question: "Što je opća ponuda, a što izlaganje robe (čl. 254. i 255.)?", answer: "Prijedlog neodređenom broju osoba s bitnim sastojcima te izlaganje robe s naznakom cijene — vrijede kao ponuda.", explanation: "Osim ako iz okolnosti ili običaja proizlazi drukčije." },
      { id: "d2kat0", question: "Je li katalog, cjenik ili oglas ponuda (čl. 256.)?", answer: "Nije, nego samo poziv da se učini ponuda pod objavljenim uvjetima.", explanation: "Pošiljatelj odgovara za štetu ponuditelju ako bez osnovanog razloga nije prihvatio njegovu ponudu." },
      { id: "d2vez1", question: "Je li ponuditelj vezan ponudom i do kad (čl. 257. i 258.)?", answer: "Vezan je, osim ako je vezanost isključio; do isteka roka za prihvat, a bez roka za razumno vrijeme potrebno za odgovor.", explanation: "Povlačenje je moguće samo ako ponuđenik primi izjavu o povlačenju prije ponude ili istodobno s njom." },
      { id: "d2pri2", question: "Kad je ponuda prihvaćena (čl. 262.)?", answer: "Kad ponuditelj primi izjavu o prihvatu; i kad ponuđenik pošalje stvar, plati cijenu ili učini radnju koja se smatra prihvatom.", explanation: "Prihvat se može povući samo ako ponuditelj primi izjavu o povlačenju prije prihvata ili istodobno s njim." },
      { id: "d2nep3", question: "Što je s ponudom nazočnoj osobi (čl. 263.)?", answer: "Smatra se odbijenom ako nije prihvaćena bez odgađanja; takvom se smatra i ponuda telefonom, ali ne i telefaksom.", explanation: "Iznimka je kad iz okolnosti proizlazi da ponuđenik ima rok za razmišljanje." },
      { id: "d2izm4", question: "Što znači prihvat uz prijedlog izmjene (čl. 264.)?", answer: "Smatra se odbijanjem ponude i novom ponudom koju ponuđenik daje prijašnjem ponuditelju.", explanation: "Ugovor nastaje tek kad prvi ponuditelj prihvati izmijenjenu ponudu." },
      { id: "d2sut5", question: "Je li šutnja prihvat ponude (čl. 265.)?", answer: "Ne, osim kad ponuđenik stoji u stalnoj poslovnoj vezi s ponuditeljem glede te robe i ponudu nije odmah odbio.", explanation: "Odredba u ponudi da će se šutnja smatrati prihvatom nema učinka." },
      { id: "d2zak6", question: "Što je zakašnjeli prihvat (čl. 266.)?", answer: "Smatra se novom ponudom; ali ako je pravodobno odaslan, a ponuditelj je to znao ili mogao znati, ugovor je sklopljen.", explanation: "Ponuditelj se može osloniti na kašnjenje ako odmah (najkasnije idući radni dan) obavijesti ponuđenika." },
      { id: "d2pdu7", question: "Što je predugovor i kad obvezuje (čl. 268.)?", answer: "Ugovor kojim se preuzima obveza sklapanja glavnog ugovora; obvezuje ako sadrži bitne sastojke glavnog ugovora.", explanation: "Sklapanje glavnog ugovora može se zahtijevati u roku od šest mjeseci; sud može narediti sklapanje." },
      { id: "d2kap8", question: "Što je kapara (čl. 303.)?", answer: "Novac ili zamjenljive stvari dani pri sklapanju ugovora kao znak da je ugovor sklopljen; pri ispunjenju se vraća ili uračunava.", explanation: "Samom kaparom se ne može odustati od ugovora, ako nije drukčije ugovoreno." },
      { id: "d2neg9", question: "Posljedice neispunjenja kod kapare (čl. 304.)?", answer: "Kriva strana koja je dala kaparu — druga može zadržati kaparu; kriva primatelj — druga strana traži dvostruku kaparu.", explanation: "Nekriva strana može umjesto toga tražiti ispunjenje ili naknadu štete; sud može smanjiti pretjeranu kaparu." },
      { id: "d2odu0", question: "Što je odustatnina (čl. 306.)?", answer: "Iznos kojim ovlaštena strana ugovorom može odustati od ugovora; daje se istodobno s izjavom o odustajanju.", explanation: "Pravo prestaje kad druga strana počne ispunjavati ili primati ispunjenje. Kapara uz pravo odustanka postaje odustatnina (čl. 307.)." },
      { id: "d2kaz1", question: "Što je ugovorna kazna (čl. 350.) i za koje obveze ne može biti ugovorena?", answer: "Ugovoreni novčani iznos ili druga korist koju dužnik plaća ako ne ispuni, zakasni ili neuredno ispuni; ne može za novčane obveze.", explanation: "Sud je smanjuje ako je nerazmjerno visoka (čl. 354.); obliku je podložna ugovoru na koji se odnosi (čl. 351.)." }
    ],
    quiz: [
      { id: "d2q001", question: "Ugovor je sklopljen kad su se strane suglasile o:", options: ["svim točkama ugovora, i bitnim i sporednim","bitnim sastojcima ugovora","visini naknade i mjestu ispunjenja","obliku ugovora i vremenu početka"], correct: 1 },
      { id: "d2q002", question: "Prekid pregovora suprotno savjesnosti i poštenju:", options: ["je pravno bez ikakvih posljedica","povlači odgovornost za štetu","obvezuje na sklapanje ugovora","poništava sve ranije dane obavijesti"], correct: 1 },
      { id: "d2q003", question: "Ugovor je sklopljen u trenutku kad:", options: ["ponuditelj primi izjavu o prihvatu","ponuđenik pošalje izjavu o prihvatu","ponuditelj odašalje ponudu ponuđeniku","obje strane potpišu isprave kod bilježnika"], correct: 0 },
      { id: "d2q004", question: "Katalog ili oglas u pravilu je:", options: ["obvezujuća ponuda neodređenom broju osoba","ponuda koja se ne može povući","poziv da se učini ponuda","predugovor s ugovornom kaznom"], correct: 2 },
      { id: "d2q005", question: "Ponuda nazočnoj osobi koja nije prihvaćena bez odgađanja:", options: ["vrijedi neograničeno vrijeme","pretvara se u predugovor","obvezuje ponuditelja osam dana","smatra se odbijenom"], correct: 3 },
      { id: "d2q006", question: "Prihvat ponude uz prijedlog izmjene smatra se:", options: ["valjanim prihvatom bez posljedica","odbijanjem i novom ponudom","predugovorom o sklapanju ugovora","šutnjom ponuđenika prema ponudi"], correct: 1 },
      { id: "d2q007", question: "Šutnja ponuđenika u pravilu:", options: ["znači prihvat ponude","znači odbijanje i novu ponudu","ne znači prihvat ponude","znači prihvat nakon osam dana"], correct: 2 },
      { id: "d2q008", question: "Zakašnjeli prihvat u pravilu se smatra:", options: ["novom ponudom","ništavim očitovanjem volje","sklopljenim ugovorom","predugovorom bez obveze"], correct: 0 },
      { id: "d2q009", question: "Predugovor obvezuje ako sadrži:", options: ["samo namjeru strana da kasnije ugovaraju","bitne sastojke glavnog ugovora","ugovornu kaznu za slučaj odustanka","sve sporedne odredbe budućeg ugovora"], correct: 1 },
      { id: "d2q010", question: "Strana koja je dala kaparu, a kriva je za neispunjenje:", options: ["može tražiti kaparu natrag u dvostrukom iznosu","gubi pravo na naknadu štete drugoj strani","plaća ugovornu kaznu u dvostrukom iznosu","druga je strana može zadržati kaparu"], correct: 3 },
      { id: "d2q011", question: "Ugovorna kazna ne može se ugovoriti za:", options: ["obveze izrade stvari","obveze činjenja ili nečinjenja","novčane obveze","obveze predaje stvari"], correct: 2 },
      { id: "d2q012", question: "Obveze, osim iz pravnih poslova, nastaju (čl. 20.) i iz:", options: ["običajnog prava, bez ikakvih uvjeta za to","prouzročenja štete i stjecanja bez osnove","samo iz sudske odluke donesene u parnici","isključivo iz propisa o trgovini robom"], correct: 1 }
    ],
    fillBlanks: [
      { id: "d2f001", sentence: "Ugovor je sklopljen kad su se strane suglasile o _______ sastojcima.", answer: "bitnim", hint: "Bez njih ugovor ne može nastati." },
      { id: "d2f002", sentence: "Prijedlog za sklapanje ugovora upućen određenoj osobi s bitnim sastojcima naziva se _______.", answer: "ponuda", hint: "Prva izjava volje u sklapanju." },
      { id: "d2f003", sentence: "Ugovor kojim se preuzima obveza da se kasnije sklopi glavni ugovor je _______.", answer: "predugovor", hint: "Prethodi glavnom poslu." },
      { id: "d2f004", sentence: "Iznos koji se pri sklapanju ugovora daje kao znak da je ugovor sklopljen zove se _______.", answer: "kapara", hint: "Pri ispunjenju se vraća ili uračunava." },
      { id: "d2f005", sentence: "Iznos kojim ovlaštena strana odustaje od ugovora naziva se _______.", answer: "odustatnina", hint: "Plaća se uz izjavu o izlasku iz ugovora." },
      { id: "d2f006", sentence: "Šutnja ponuđenika u pravilu ne znači _______ ponude.", answer: "prihvat", hint: "Suprotno od odbijanja, sklapa ugovor." },
      { id: "d2f007", sentence: "Pregovori koji prethode sklapanju ugovora _______.", answer: "ne obvezuju", hint: "Obveza nastaje tek ugovorom." },
      { id: "d2f008", sentence: "Ugovorna kazna ne može biti ugovorena za _______ obveze.", answer: "novčane", hint: "Obveze plaćanja iznosa." }
    ],
    learn: {
      id: "d2lea1",
      title: "Nastanak obveza — sklapanje ugovora",
      content: `<h3>Osnove nastanka obveza (čl. 20.)</h3>
<p>Glava III. ZOO-a, <strong>Nastanak obveza</strong>, sastoji se od jednog članka. Obveze nastaju na osnovi <strong>pravnih poslova</strong>, <strong>prouzročenja štete</strong>, <strong>stjecanja bez osnove</strong>, <strong>poslovodstva bez naloga</strong>, <strong>javnog obećanja nagrade</strong> i <strong>izdavanja vrijednosnih papira</strong> (<em>st. 1.</em>). Mogu nastati i na osnovi <strong>odluke suda ili druge javne vlasti</strong> (<em>st. 2.</em>). Najvažniji je pravni posao, a najvažniji pravni posao je <strong>ugovor</strong>. Pravila o njegovu sklapanju ZOO ne drži u Glavi III., nego u Glavi VIII. (čl. 247. i dalje), pa su ovdje obrađena zajedno.</p>

<h3>Suglasnost volja i pregovori</h3>
<p><strong>Ugovor je sklopljen kad su se strane suglasile o bitnim sastojcima</strong> (<em>čl. 247.</em>). Volja se može izjaviti riječima, uobičajenim znakovima ili drugim ponašanjem; mora biti učinjena slobodno i ozbiljno (<em>čl. 249.</em>).</p>
<p><strong>Pregovori</strong> ne obvezuju (<em>čl. 251.</em>), ali tko pregovara ili prekine pregovore <em>suprotno savjesnosti i poštenju</em> odgovara za štetu (<em>culpa in contrahendo</em>). Takvo je ponašanje i ulazak u pregovore bez prave namjere da se sklopi ugovor. Povjerljive obavijesti iz pregovora ne smiju se otkriti trećima niti iskorištavati, bez obzira je li ugovor sklopljen. Ako se drukčije ne dogovore, svaka strana snosi svoje troškove priprema, a zajedničke po jednako.</p>

<h3>Ponuda</h3>
<ul>
  <li><strong>Ponuda</strong> je prijedlog određenoj osobi koji sadrži sve bitne sastojke ugovora (<em>čl. 253. st. 1.</em>). Sporedne točke ostavljene za kasnije ne sprječavaju sklapanje; ako se o njima ne usuglase, odlučuje sud (<em>st. 2.</em>).</li>
  <li><strong>Opća ponuda</strong> (neodređenom broju osoba) i <strong>izlaganje robe s cijenom</strong> vrijede kao ponuda, osim ako drukčije proizlazi iz okolnosti ili običaja (<em>čl. 254., 255.</em>).</li>
  <li><strong>Katalozi, cjenici, oglasi</strong> nisu ponuda, nego <em>poziv na ponudu</em> (<em>čl. 256.</em>); pošiljatelj odgovara za štetu ako bez osnovanog razloga ne prihvati dobivenu ponudu.</li>
  <li><strong>Vezanost</strong>: ponuditelj je vezan, osim ako je to isključio (<em>čl. 257.</em>); povući je može samo uz izjavu koja stigne prije ponude ili istodobno. Ponuda s rokom veže do isteka roka; odsutnoj osobi bez roka — za vrijeme potrebno da ponuda stigne, da se razmotri i odgovor stigne natrag (<em>čl. 258.</em>).</li>
  <li><strong>Ponuda nazočnoj osobi</strong> (i telefonom) smatra se odbijenom ako nije prihvaćena bez odgađanja; telefaks nije ponuda nazočnoj osobi (<em>čl. 263.</em>).</li>
  <li>Ponuda ne gubi učinak smrću ili nesposobnošću jedne strane, osim ako drukčije proizlazi iz namjere, običaja ili naravi posla (<em>čl. 267.</em>).</li>
</ul>

<h3>Prihvat</h3>
<p>Ponuda je prihvaćena kad <strong>ponuditelj primi izjavu</strong> o prihvatu; prihvatom se smatra i slanje stvari, plaćanje cijene ili druga radnja koja se po ponudi, praksi ili običajima smatra prihvatom (<em>čl. 262.</em>). Ugovor je sklopljen u trenutku primitka, u mjestu ponuditeljeva sjedišta ili prebivališta (<em>čl. 252.</em>).</p>
<ul>
  <li><strong>Prihvat uz izmjene</strong> = odbijanje + nova ponuda (<em>čl. 264.</em>).</li>
  <li><strong>Šutnja</strong> nije prihvat; iznimka su stalne poslovne veze (<em>čl. 265.</em>).</li>
  <li><strong>Zakašnjeli prihvat</strong> je nova ponuda; ako je pravodobno odaslan i ponuditelj je to znao ili mogao znati, ugovor je ipak sklopljen, osim ako ponuditelj odmah obavijesti da se ne smatra vezanim (<em>čl. 266.</em>).</li>
</ul>

<h3>Predugovor</h3>
<p><strong>Predugovor</strong> je ugovor kojim se preuzima obveza da se kasnije sklopi glavni ugovor (<em>čl. 268.</em>). Obvezuje ako sadrži <strong>bitne sastojke glavnog ugovora</strong>; ako je oblik glavnog ugovora pretpostavka valjanosti, isti oblik vrijedi i za predugovor. Sud može narediti strani koja odbija sklopiti glavni ugovor da ga sklopi. Zahtjev se može postaviti u roku od <strong>šest mjeseci</strong>. Predugovor ne obvezuje ako su se okolnosti toliko izmijenile da ne bi bio sklopljen da su takve postojale.</p>

<h3>Kapara i odustatnina</h3>
<p><strong>Kapara</strong> (<em>čl. 303.–305.</em>) je novac ili zamjenljive stvari dani pri sklapanju ugovora kao znak da je ugovor sklopljen. Pri ispunjenju se vraća ili uračunava. Njome se, ako nije drukčije ugovoreno, <em>ne može</em> odustati od ugovora. Kod neispunjenja: ako je kriva strana koja je dala kaparu, druga može tražiti ispunjenje ili naknadu štete, a kaparu uračunati, vratiti ili se zadovoljiti njome; ako je kriva primatelj, druga strana traži ispunjenje, ili naknadu štete i povrat kapare, ili <strong>dvostruku kaparu</strong>. Sud može smanjiti pretjerano veliku kaparu.</p>
<p><strong>Odustatnina</strong> (<em>čl. 306., 307.</em>) je iznos kojim ovlaštena strana, ugovorom, odustaje od ugovora; daje se istodobno s izjavom o odustajanju, a pravo prestaje kad druga strana počne ispunjavati ili primati ispunjenje. Ako je uz kaparu ugovoreno pravo odustanka, kapara je odustatnina: tko je dao — gubi je, tko je primio — vraća dvostruko.</p>

<h3>Ugovorna kazna</h3>
<p><strong>Ugovorna kazna</strong> (<em>čl. 350.–355.</em>) je ugovoreni iznos ili druga korist koju dužnik plaća ako ne ispuni obvezu, zakasni ili neuredno ispuni. Ne može se ugovoriti za <strong>novčane obveze</strong>. Ako nije drukčije ugovoreno, smatra se ugovorenom za zakašnjenje. Ugovara se u obliku propisanom za glavni ugovor; sud je smanjuje ako je nerazmjerno visoka (<em>čl. 354.</em>). Za slučaj neispunjenja vjerovnik traži ili ispunjenje ili kaznu; za zakašnjenje ili neuredno ispunjenje — i ispunjenje i kaznu.</p>

<h3>Granica kategorije</h3>
<p>Oblik ugovora, tumačenje, ništetnost i pobojnost te zastupanje obrađeni su u drugim kategorijama.</p>`
    }
  },

  vrsteObveza: {
    id: "d3vrs1",
    name: "Vrste obveza",
    icon: "fa-layer-group",
    color: "#9f1239",
    flashcards: [
      { id: "d3nom1", question: "Što je načelo monetarnog nominalizma (čl. 21.)?", answer: "Dužnik isplaćuje onaj broj novčanih jedinica na koji obveza glasi, osim kad zakon određuje što drugo.", explanation: "Promjena kupovne moći novca ne mijenja iznos duga; zato postoje valutna i indeksna klauzula." },
      { id: "d3val2", question: "Što je valutna klauzula i koji je tečaj mjerodavan (čl. 22.)?", answer: "Vezanje vrijednosti obveze u domaćoj valuti uz zlato ili stranu valutu; plaća se po prodajnom tečaju HNB-a na dan dospjelosti.", explanation: "Na zahtjev vjerovnika može se uzeti tečaj na dan plaćanja. Zabranjena obveza u zlatu ili stranoj valuti ispunjava se u domaćoj valuti." },
      { id: "d3ind3", question: "Što je indeksna klauzula (čl. 23.)?", answer: "Odredba kojom se iznos novčane obveze u domaćem novcu veže uz promjene cijena izražene indeksom ovlaštene osobe.", explanation: "Dopuštena je, za razliku od vezanja uz neizravne pokazatelje koje zakon ne priznaje." },
      { id: "d3kli4", question: "Što je klizna skala (čl. 24.)?", answer: "Ugovorena ovisnost cijene o cijeni materijala, rada i drugih čimbenika troška proizvodnje u određeno vrijeme na određenom tržištu.", explanation: "Primjenjuje se kod ugovora o izradi i isporuci određenih predmeta." },
      { id: "d3pla5", question: "Smije li dužnik platiti novčanu obvezu prije roka (čl. 25.)?", answer: "Smije; odredba kojom se tog prava odriče je ništetna. Odbitak kamata do dospijeća samo ako je ugovoren.", explanation: "Pravo plaćanja prije roka štiti dužnika od nametnutog trajanja duga." },
      { id: "d3ugk6", question: "Kolika je najviša stopa ugovornih kamata (čl. 26.)?", answer: "Zatezna stopa uvećana za polovinu (ako barem jedna strana nije trgovac) odnosno za tri četvrtine (među trgovcima).", explanation: "Ako su ugovorene više kamate od dopuštenih, primjenjuje se najviša dopuštena stopa. Stopa se odnosi na godinu dana." },
      { id: "d3kam7", question: "Mogu li teći kamate na kamate (čl. 27. i 31.)?", answer: "Ne: ugovorna odredba je ništetna, a zatezne kamate na neisplaćene kamate teku tek od podnošenja zahtjeva sudu.", explanation: "Iznimka: ugovorna odredba ne vrijedi za pologe u bankama. Može se unaprijed ugovoriti povećana stopa za zakašnjenje." },
      { id: "d3zat8", question: "Kad se duguju zatezne kamate (čl. 29. st. 1.)?", answer: "Kad dužnik zakasni s ispunjenjem novčane obveze — uz glavnicu duguje i zatezne kamate.", explanation: "Stopa: referentna stopa uvećana za 8 postotnih poena (trgovački ugovori) odnosno 3 (ostali odnosi)." },
      { id: "d3nak9", question: "Je li vjerovnik koji traži zatezne kamate dužan dokazivati štetu (čl. 30.)?", answer: "Nije; ima pravo na zatezne kamate bez obzira na štetu, a za veću štetu može tražiti razliku do potpune naknade.", explanation: "Zatezne kamate su paušalna naknada za zakašnjenje." },
      { id: "d3alt0", question: "Što je alternativna obveza i kome pripada izbor (čl. 32.)?", answer: "Obveza s dvije ili više činidaba od kojih dužnik ispunjava samo jednu; izbor pripada dužniku, ako nije drukčije ugovoreno.", explanation: "Izbor je neopoziv kad se priopći drugoj strani; obveza se tada smatra jednostavnom od početka (čl. 33.)." },
      { id: "d3fak1", question: "Što je fakultativna obveza (čl. 38. i 39.)?", answer: "Obveza s jednom činidbom, ali dužnik se smije osloboditi ispunjenjem neke druge određene činidbe (ovlaštenje dužnika).", explanation: "Vjerovnik može zahtijevati samo dugovanu činidbu. Ako ona postane nemoguća dužnikovom krivnjom, vjerovnik traži samo naknadu štete." },
      { id: "d3ftr2", question: "Što je fakultativna tražbina (čl. 40.)?", answer: "Ugovorom ili zakonom predviđeno ovlaštenje vjerovnika da umjesto dugovane činidbe zahtijeva neku drugu određenu činidbu.", explanation: "Za razliku od fakultativne obveze, ovlaštenje ima vjerovnik, ne dužnik." },
      { id: "d3dje3", question: "Kad je obveza djeljiva i kako se dijeli dug (čl. 41.)?", answer: "Kad se može podijeliti na dijelove istih svojstava bez gubitka vrijednosti; dug i tražbina dijele se na jednake dijelove.", explanation: "Svaki dužnik odgovara samo za svoj dio, a svaki vjerovnik može tražiti samo svoj dio." },
      { id: "d3pre4", question: "Što je predmnjeva solidarnosti (čl. 42.)?", answer: "Više dužnika u djeljivoj obvezi iz trgovačkog ugovora odgovara solidarno, osim ako je solidarnost izrijekom isključena.", explanation: "U građanskopravnim odnosima solidarnost vrijedi samo ako je ugovorena ili propisana." },
      { id: "d3sol5", question: "Što znači solidarnost dužnika (čl. 43.)?", answer: "Svaki dužnik odgovara za cijeli dug, vjerovnik zahtijeva od koga hoće; kad jedan ispuni, obveza prestaje za sve.", explanation: "Dužnici mogu dugovati s različitim rokom i uvjetima." },
      { id: "d3reg6", question: "Što ima solidarni dužnik koji je platio dug (čl. 52. i 53.)?", answer: "Pravo regresa: može od svakog sudužnika tražiti dio duga koji pada na njega; po pravilu jednake dijelove.", explanation: "Ako je obveza u isključivom interesu jednog dužnika, on snosi cijeli dug. Dio nesolventnog dužnika dijeli se razmjerno na sve." },
      { id: "d3svj7", question: "Predmnijeva li se solidarnost vjerovnika (čl. 54. i 55.)?", answer: "Ne; solidarni su samo ako je to ugovoreno ili zakonom određeno. Tada svaki može tražiti cijelo ispunjenje.", explanation: "Dužnik smije ispuniti vjerovniku kojega sam izabere dok neki ne zatraži ispunjenje." },
      { id: "d3ned8", question: "Što vrijedi za nedjeljive obveze (čl. 64.)?", answer: "Kod više dužnika primjenjuju se pravila o solidarnim obvezama; vjerovnici zajednički, ili uz ovlaštenje ostalih.", explanation: "Dužnik može i položiti dugovano sudu ili javnom bilježniku." }
    ],
    quiz: [
      { id: "d3q001", question: "Načelo monetarnog nominalizma znači da dužnik isplaćuje:", options: ["iznos prilagođen promjeni kupovne moći novca","broj novčanih jedinica na koji obveza glasi","iznos prema tečaju zlata na dan ugovora","iznos prema odluci suda po slobodnoj ocjeni"], correct: 1 },
      { id: "d3q002", question: "Odredba kojom se dužnik odriče prava na plaćanje prije roka je:", options: ["valjana ako je pisana","valjana među trgovcima","ništetna","pobojna"], correct: 2 },
      { id: "d3q003", question: "Zatezne kamate kod trgovačkih ugovora određuju se uvećanjem referentne stope za:", options: ["tri postotna poena","osam postotnih poena","pet postotnih poena","dvanaest postotnih poena"], correct: 1 },
      { id: "d3q004", question: "Kod alternativne obveze pravo izbora, ako nije drukčije ugovoreno, pripada:", options: ["dužniku","vjerovniku","sudu","trećoj osobi koju odredi vjerovnik"], correct: 0 },
      { id: "d3q005", question: "Fakultativna obveza ima:", options: ["dvije činidbe koje se ispunjavaju zajedno","tri činidbe, a izbor je vjerovnikov","jednu činidbu i ovlaštenje dužnika","više činidaba bez ikakva ovlaštenja"], correct: 2 },
      { id: "d3q006", question: "Ugovorna odredba o kamatama na dospjele kamate je:", options: ["dopuštena uz najvišu zateznu stopu","dopuštena samo u trgovačkim ugovorima","dopuštena uz suglasnost suda","ništetna, osim kod pologa u bankama"], correct: 3 },
      { id: "d3q007", question: "Solidarnost više dužnika u djeljivoj obvezi iz trgovačkog ugovora:", options: ["se ne predmnijeva ni u jednom slučaju","vrijedi, osim ako je isključena","postoji samo uz pisanog jamca","vrijedi samo kod nedjeljivih činidaba"], correct: 1 },
      { id: "d3q008", question: "Solidarni dužnik koji je ispunio cijeli dug ima:", options: ["pravo na naknadu od svakog sudužnika","pravo zatražiti ispunjenje od vjerovnika","pravo isplaćivati samo tuđe dijelove","pravo na kamate od vjerovnika"], correct: 0 },
      { id: "d3q009", question: "Fakultativna tražbina daje ovlaštenje:", options: ["dužniku da ispuni neku drugu činidbu","sudu da odredi novu činidbu","vjerovniku da traži drugu činidbu","trećoj osobi da bira činidbu"], correct: 2 },
      { id: "d3q010", question: "Tražbina u djeljivoj obvezi s više vjerovnika dijeli se, ako nije drukčije određeno, na:", options: ["razmjerne dijelove prema vrijednosti uloga","dijelove koje odredi sud","dijelove prema redoslijedu dospijeća","jednake dijelove"], correct: 3 },
      { id: "d3q011", question: "Zatezne kamate vjerovnik može tražiti:", options: ["bez obzira je li pretrpio štetu","samo ako dokaže nastalu štetu","samo uz sudsku odluku o šteti","samo od trgovaca prema trgovcima"], correct: 0 },
      { id: "d3q012", question: "Solidarnost vjerovnika postoji:", options: ["uvijek kad ih je više","u trgovačkim ugovorima po predmnjevi","samo ako je ugovorena ili propisana","kad to zatraži jedan od njih"], correct: 2 }
    ],
    fillBlanks: [
      { id: "d3f001", sentence: "Dužnik isplaćuje onaj broj novčanih jedinica na koji obveza glasi; to je načelo monetarnog _______.", answer: "nominalizma", hint: "Vrijedi nominalna, ne stvarna vrijednost novca." },
      { id: "d3f002", sentence: "Odredba kojom se iznos obveze veže uz indeks cijena zove se _______ klauzula.", answer: "indeksna", hint: "Vezuje se uz promjene cijena." },
      { id: "d3f003", sentence: "Kod alternativne obveze dužnik je dužan ispuniti samo _______ činidbu.", answer: "jednu", hint: "Od nekoliko dugovanih." },
      { id: "d3f004", sentence: "Kod fakultativne obveze ovlaštenje na drugu činidbu ima _______.", answer: "dužnik", hint: "Strana koja duguje." },
      { id: "d3f005", sentence: "Kod solidarne obveze dug mora ispuniti svaki od više dužnika, a vjerovnik može zahtijevati _______ dug od koga hoće.", answer: "cijeli", hint: "Suprotno od dijela." },
      { id: "d3f006", sentence: "Solidarni dužnik koji je ispunio dug ima pravo na _______ od sudužnika.", answer: "regres", hint: "Povrat dijela koji pada na njih." },
      { id: "d3f007", sentence: "Obveza je _______ ako se može podijeliti na dijelove istih svojstava bez gubitka vrijednosti.", answer: "djeljiva", hint: "Suprotno od nedjeljive." }
    ],
    learn: {
      id: "d3lea1",
      title: "Vrste obveza",
      content: `<h3>Podjela po Glavi IV.</h3>
<p>Glava IV. ZOO-a, <strong>Vrste obveza</strong>, dijeli se na tri odjeljka: <strong>novčane obveze</strong> (čl. 21.–31.), <strong>obveze s više činidaba</strong> (čl. 32.–40.) i <strong>obveze s više dužnika i vjerovnika</strong> (čl. 41.–64.).</p>

<h3>Novčane obveze</h3>
<ul>
  <li><strong>Monetarni nominalizam</strong> (<em>čl. 21.</em>): dužnik isplaćuje broj novčanih jedinica na koji obveza glasi, osim ako zakon određuje drukčije.</li>
  <li><strong>Valutna klauzula</strong> (<em>čl. 22.</em>): dopuštena je odredba kojom se vrijednost obveze u domaćoj valuti računa prema cijeni zlata ili tečaju strane valute. Ako nije ugovoren drugi tečaj, plaća se po prodajnom tečaju HNB-a na dan dospjelosti, odnosno, na zahtjev vjerovnika, na dan plaćanja. Obveza protivno zakonu izražena u zlatu ili stranoj valuti ispunjava se u domaćoj valuti.</li>
  <li><strong>Indeksna klauzula</strong> (<em>čl. 23.</em>) veže iznos uz indeks cijena ovlaštene osobe; <strong>klizna skala</strong> (<em>čl. 24.</em>) veže cijenu uz troškove proizvodnje kod izrade i isporuke predmeta.</li>
  <li><strong>Plaćanje prije roka</strong> (<em>čl. 25.</em>): dužnik smije; odricanje je ništetno; odbitak kamata samo ako je ugovoren.</li>
</ul>
<p><strong>Ugovorne kamate</strong> (<em>čl. 26.–28.</em>): gornja granica je stopa zateznih kamata uvećana za <strong>polovinu</strong> (ako barem jedna strana nije trgovac) odnosno za <strong>tri četvrtine</strong> (među trgovcima i prema osobi javnog prava). Ako stopa nije određena, vrijedi četvrtina odnosno polovina zatezne stope. Više ugovorene kamate svode se na najviše dopuštene. <strong>Kamate na kamate</strong> ugovorom su ništetne (osim pologa u bankama), no može se unaprijed ugovoriti povećana kamatna stopa za zakašnjenje u plaćanju kamata.</p>
<p><strong>Zatezne kamate</strong> (<em>čl. 29.–31.</em>): duguje ih dužnik koji zakasni s novčanom obvezom. Stopa = referentna stopa + <strong>8 postotnih poena</strong> (trgovački ugovori) odnosno <strong>3</strong> (ostali odnosi). Vjerovnik ima pravo na njih <strong>bez obzira na štetu</strong>, a za veću štetu može tražiti razliku (<em>čl. 30.</em>). Na zatezne kamate teku kamate tek od dana podnošenja zahtjeva sudu (<em>čl. 31.</em>).</p>

<h3>Obveze s više činidaba</h3>
<p><strong>Alternativne obveze</strong> (<em>čl. 32.–37.</em>): dvije ili više činidaba, ispunjava se jedna. Izbor, ako nije drukčije ugovoreno, pripada <strong>dužniku</strong>. Izbor je učinjen priopćenjem drugoj strani i više se ne mijenja; obveza se smatra jednostavnom od početka. Ako izbor ne učini vjerovnik u roku, dužnik ga može pozvati i pravo prelazi na dužnika. Ako treća osoba ne izabere, odlučuje sud. Kod nemogućnosti jedne činidbe obveza se ograničava na preostalu, uz posebna pravila ovisno o tome tko odgovara i kome pripada izbor.</p>
<p><strong>Fakultativna obveza</strong> (<em>čl. 38., 39.</em>): jedna činidba, a dužnik se smije osloboditi drugom određenom činidbom. Vjerovnik može tražiti samo dugovanu činidbu. <strong>Fakultativna tražbina</strong> (<em>čl. 40.</em>): ovlaštenje je na strani vjerovnika.</p>

<h3>Obveze s više dužnika i vjerovnika</h3>
<p><strong>Djeljive obveze</strong> (<em>čl. 41.</em>): dug i tražbina dijele se na jednake dijelove; svaki odgovara za svoj dio. Kod trgovačkih ugovora više dužnika odgovara <strong>solidarno</strong>, osim ako je izrijekom isključeno (<em>čl. 42.</em>).</p>
<p><strong>Solidarnost dužnika</strong> (<em>čl. 43.–53.</em>): svaki duguje cijelo, a kad jedan ispuni, prestaje obveza svima. Prijeboj sudužnika koristi svima; otpust duga i obnova s jednim oslobađaju sve, osim ako su ograničeni na njega; nagodba jednog nema učinak prema drugima, ali je mogu prihvatiti. Zakašnjenje jednog dužnika ne djeluje na ostale. Dužnik koji je platio ima <strong>regres</strong> prema ostalima za njihove dijelove (po pravilu jednake), a ako je obveza u isključivom interesu jednog, on snosi cijeli dug.</p>
<p><strong>Solidarnost vjerovnika</strong> (<em>čl. 54.–63.</em>) <em>ne predmnijeva se</em>; mora biti ugovorena ili zakonom određena. Svaki može tražiti cijelo ispunjenje, a kad je jedan namiren, obveza prestaje prema ostalima; ispunjenje prima vjerovnik kojega dužnik izabere dok netko ne zatraži. Vjerovnik koji je primio dužan je ostalima predati njihov dio.</p>
<p><strong>Nedjeljive obveze</strong> (<em>čl. 64.</em>): kod više dužnika primjenjuju se pravila o solidarnim obvezama; kod više vjerovnika bez solidarnosti dužnik ispunjava svima zajedno ili ovlaštenom, odnosno polaže sudu ili javnom bilježniku.</p>

<h3>Za ispit</h3>
<ul>
  <li>Razlikuj alternativnu (izbor, najčešće dužnik) od fakultativne obveze (jedna činidba + ovlaštenje dužnika) i fakultativne tražbine (ovlaštenje vjerovnika).</li>
  <li>Solidarnost dužnika se predmnijeva samo u trgovačkim ugovorima; solidarnost vjerovnika nikad.</li>
  <li>Zatezne kamate: bez dokazivanja štete; poeni 8 odnosno 3.</li>
</ul>`
    }
  },

  ucinciObveza: {
    id: "e14ct0",
    name: "Učinci obveza i odgovornost za povredu ugovora",
    icon: "fa-handshake-angle",
    color: "#1d4ed8",
    flashcards: [
      { id: "e14c01", question: "Što je opće pravilo o učincima obveze (čl. 65.)?", answer: "Vjerovnik može zahtijevati ispunjenje, a dužnik je dužan u cijelosti ispuniti; za ispunjenje odgovara cjelokupnom svojom imovinom.", explanation: "Dužnik ne odgovara samo pojedinim stvarima, nego cijelom imovinom, pa je imovina dužnika opće jamstvo vjerovnika." },
      { id: "e14c02", question: "Tko i što može pobijati (čl. 66. st. 1.)?", answer: "Svaki vjerovnik čija je tražbina dospjela može pobijati dužnikovu pravnu radnju poduzetu na štetu vjerovnika, bez obzira kad je tražbina nastala.", explanation: "Pobijanje (Pauliana) štiti vjerovnika od dužnika koji imovinu razmiče kako bi izbjegao naplatu." },
      { id: "e14c03", question: "Kad je radnja na štetu vjerovnika i što je pravna radnja (čl. 66. st. 2. i 3.)?", answer: "Na štetu je ako dužnik zbog nje nema dovoljno sredstava za tražbinu. Pravna radnja je i propuštanje zbog kojeg je dužnik izgubio pravo ili stekao obvezu.", explanation: "Dovoljno je da dužnik ostane nesolventan; nije nužna namjera da se vjerovnika ošteti." },
      { id: "e14c04", question: "Kad se može pobijati naplatno raspolaganje (čl. 67. st. 1.)?", answer: "Ako je dužnik znao ili mogao znati da šteti vjerovnicima, a to je znala ili mogla znati i treća osoba s kojom ili u čiju korist je radnja poduzeta.", explanation: "Kod naplatnih raspolaganja traže se uvjeti na objema stranama: dužnikova i trećeg savjesnost se ispituje." },
      { id: "e14c05", question: "Koje predmnjeve donosi čl. 67. st. 2.–4.?", answer: "Bliske osobe predmnijevaju se znale za štetu (dopušten dokaz protivnog). Besplatno raspolaganje: predmnijeva se dužnikovo znanje, trećeg se ne traži; odricanje od nasljedstva je besplatno.", explanation: "Bliske osobe: bračni drug, krvni srodnici u ravnoj liniji i pobočnoj do četvrtog stupnja, tazbinski srodnici do istog stupnja." },
      { id: "e14c06", question: "Što se ne može pobijati (čl. 68.)?", answer: "Uobičajeni prigodni darovi, nagradni darovi i darovi iz zahvalnosti, razmjerni materijalnim mogućnostima dužnika.", explanation: "Mjerilo je razmjer prema imovini dužnika; preveliki dar iz zahvalnosti mogao bi se pobijati." },
      { id: "e14c07", question: "Kako se i protiv koga pobija (čl. 69.)?", answer: "Tužbom ili prigovorom, protiv dužnika i treće osobe (odnosno njezinih univerzalnih sljednika). Tuženik može izbjeći pobijanje ako ispuni dužnikovu obvezu.", explanation: "Daljnji pribavitelj odgovara samo ako je znao da se pribavljanje njegovih prednika moglo pobijati; kod besplatnog pribavljanja i ako nije znao." },
      { id: "e14c08", question: "Koji je učinak pobijanja i rok za tužbu (čl. 70. i 71.)?", answer: "Radnja gubi učinak samo prema tužitelju i samo koliko je potrebno za namirenje. Rok: 1 godina za naplatno raspolaganje iz čl. 67. st. 1., za ostalo 3 godine.", explanation: "Rok se računa od dana kad je radnja poduzeta, odnosno kad je trebalo poduzeti propuštenu radnju (čl. 71. st. 2.)." },
      { id: "e14c09", question: "Što je pravo zadržanja (čl. 72.)?", answer: "Vjerovnik dospjele tražbine koji drži dužnikovu stvar smije je zadržati dok mu tražbina ne bude ispunjena; ako je dužnik nesposoban za plaćanje, i bez dospjelosti.", explanation: "Zadržanje je sredstvo pritiska i sigurnosti: vjerovnik ne predaje stvar dok ne dobije ono što mu se duguje." },
      { id: "e14c10", question: "Kad nema prava zadržanja i kad se stvar mora vratiti (čl. 73. i 74.)?", answer: "Nema ga kad dužnik traži stvar izašlu iz posjeda protiv njegove volje te za punomoć, isprave i stvari koje se ne mogu prodati. Stvar se vraća ako dužnik pruži odgovarajuće osiguranje.", explanation: "Zadržanje je isključeno kod stvari koje nisu prikladne za naplatu iz njihove vrijednosti." },
      { id: "e14c11", question: "Što vjerovnik smije s zadržanom stvari (čl. 75.)?", answer: "Naplatiti se iz njezine vrijednosti kao založni vjerovnik, ali prije toga mora pravodobno obavijestiti dužnika o namjeri.", explanation: "Pravo zadržanja tako dobiva učinak sličan zalogu, no uz obvezu prethodne obavijesti." },
      { id: "e14c12", question: "Što vjerovnik može kad dužnik zakasni s rodnim stvarima ili činjenjem (čl. 76. i 77.)?", answer: "Uz prethodnu obavijest: pribaviti stvar istog roda (ili tražiti vrijednost) i naknadu, odnosno kod činjenja radnju sam obaviti o trošku dužnika i tražiti naknadu štete.", explanation: "Oba su pravila izraz zamjenskog ispunjenja: vjerovnik sam ostvaruje cilj obveze na dužnikov trošak." },
      { id: "e14c13", question: "Što vjerovnik može kad se činidba sastoji u propuštanju (čl. 78.)?", answer: "Naknadu štete samim činom povrede obveze; ako je nešto sagrađeno protivno obvezi, može tražiti uklanjanje o trošku dužnika. Sud može odlučiti za naknadu u novcu.", explanation: "Sud to može kad je očito korisnije, vodeći računa o javnom interesu i opravdanom interesu vjerovnika (st. 3.)." },
      { id: "e14c14", question: "Što znači pravo na naknadu umjesto dosuđenog (čl. 79.)?", answer: "Ako dužnik ne ispuni u roku iz pravomoćne odluke, vjerovnik ga može pozvati na ispunjenje u naknadnom roku i najaviti da će nakon toga tražiti samo naknadu štete zbog neispunjenja.", explanation: "Nakon isteka naknadnog roka vjerovnik može zahtijevati samo naknadu štete (st. 2.), više ne i ispunjenje." },
      { id: "e14c15", question: "Koje su posljedice neispunjenja ili zakašnjenja (čl. 342.)?", answer: "Ispunjenje i popravljanje štete. Dužnik u zakašnjenju odgovara i za nemogućnost koju nije skrivio, osim ako dokaže da bi stvar slučajno propala i da je na vrijeme ispunio.", explanation: "Odgovara i dužnik kojem je vjerovnik dao primjeren naknadni rok (st. 3.). Dužnik mora ispuniti savjesno i u svemu kako obveza glasi." },
      { id: "e14c16", question: "Kad se dužnik oslobađa odgovornosti za štetu (čl. 343.)?", answer: "Ako dokaže da nije mogao ispuniti ili da je zakasnio zbog vanjskih, izvanrednih i nepredvidivih okolnosti nastalih nakon sklapanja ugovora koje nije mogao spriječiti, otkloniti ili izbjeći.", explanation: "Teret dokaza je na dužniku; sve četiri oznake okolnosti (vanjska, izvanredna, nepredvidiva, nesavladiva) moraju biti ispunjene." },
      { id: "e14c17", question: "Što se ne smije unaprijed isključiti ili ograničiti (čl. 345.)?", answer: "Odgovornost za namjeru i krajnju nepažnju. Sud može poništiti odredbu o isključenju za običnu nepažnju ako proizlazi iz monopolskog položaja ili neravnopravnosti strana.", explanation: "Ugovorni najviši iznos naknade valjan je ako nije u očitom nerazmjeru sa štetom (st. 3.)." },
      { id: "e14c18", question: "Koji je obujam naknade štete (čl. 346. st. 1. i 2.)?", answer: "Obična šteta, izmakla korist i pravična naknada neimovinske štete koje je dužnik pri sklapanju ugovora morao predvidjeti; kod prijevare, namjere i krajnje nepažnje cjelokupna šteta.", explanation: "Predvidivost se prosuđuje u času sklapanja ugovora, prema činjenicama koje su dužniku bile ili morale biti poznate." },
      { id: "e14c19", question: "Kad vjerovnik može raskinuti ugovor zbog neispunjenja (čl. 361. i 362.)?", answer: "Kad je rok bitan sastojak, ugovor se raskida po zakonu. Kad nije, vjerovnik mora ostaviti primjeren naknadni rok pa tek onda raskida izjavom.", explanation: "Kod bitnog roka vjerovnik može održati ugovor ako bez odgađanja obavijesti dužnika da traži ispunjenje (čl. 361. st. 2.)." },
      { id: "e14c20", question: "Koji su učinci raskida ugovora (čl. 368.)?", answer: "Obje se strane oslobađaju obveza, osim naknade štete; tko je ispunio ima pravo na povrat danog, uz naknadu koristi, a novac se vraća sa zateznim kamatama od primitka.", explanation: "Raskid se ne može tražiti zbog neispunjenja neznatnog dijela obveze (čl. 367.), a vjerovnik ga mora bez odgađanja priopćiti dužniku (čl. 366.)." }
    ],
    quiz: [
      { id: "e14q01", question: "Za ispunjenje obveze dužnik prema čl. 65. odgovara:", options: ["cjelokupnom svojom imovinom","samo imovinom stečenom nakon nastanka obveze","samo onim stvarima koje su predmet obveze","samo do visine primljene protučinidbe"], correct: 0 },
      { id: "e14q02", question: "Dužnikovu pravnu radnju prema čl. 66. može pobijati:", options: ["samo vjerovnik čija je tražbina nastala prije radnje","svaki vjerovnik s dospjelom tražbinom","samo vjerovnik koji ima pravomoćnu sudsku presudu","samo stečajni upravitelj u otvorenom stečajnom postupku"], correct: 1 },
      { id: "e14q03", question: "Rok za tužbu za pobijanje naplatnog raspolaganja iz čl. 67. st. 1. iznosi:", options: ["tri mjeseca od saznanja za radnju","tri godine od dana poduzimanja radnje","pet godina od dospjelosti vjerovnikove tražbine","jednu godinu od dana poduzimanja radnje"], correct: 3 },
      { id: "e14q04", question: "Kod besplatnih raspolaganja za pobijanje:", options: ["treba dokazati da je trećoj osobi šteta bila poznata","nije potrebno da je trećoj osobi šteta bila poznata","treba prethodno otvoriti stečaj nad imovinom dužnika","treba pristanak svih ostalih vjerovnika dužnika"], correct: 1 },
      { id: "e14q05", question: "Pobijena pravna radnja gubi učinak:", options: ["prema svim osobama, kao da nikad nije ni poduzeta","samo prema dužniku i trećoj osobi koja je koristila","samo prema tužitelju i koliko treba za namirenje","samo u dijelu koji prelazi vrijednost obiteljskih darova"], correct: 2 },
      { id: "e14q06", question: "Pravo zadržanja vjerovnik NEMA kad:", options: ["dužnik traži stvar izašlu iz posjeda mimo volje","je dužnikova stvar u rukama vjerovnika dospjele tražbine","je dužnik postao nesposoban za plaćanje svojih obveza","je tražbina dospjela, a dužnik ne ispunjava obvezu"], correct: 0 },
      { id: "e14q07", question: "Vjerovnik koji zadržava stvar prije naplate iz njezine vrijednosti mora:", options: ["pribaviti prethodnu suglasnost svih dužnikovih jamaca","stvar predati javnom bilježniku na čuvanje do presude","pravodobno obavijestiti dužnika o svojoj namjeri","ishoditi sudsko odobrenje svake pojedine prodaje"], correct: 2 },
      { id: "e14q08", question: "Kad je činidba propuštanje, vjerovnik ima pravo na naknadu štete:", options: ["samim time što je dužnik postupio protivno obvezi","tek nakon pravomoćne presude o povredi obveze","samo ako dokaže namjeru dužnika da obvezu povrijedi","samo ako je prethodno pozvao dužnika na prestanak"], correct: 0 },
      { id: "e14q09", question: "Dužnik se oslobađa odgovornosti za štetu (čl. 343.) ako dokaže zakašnjenje zbog:", options: ["vlastite pogreške u prosudbi stanja na tržištu","vanjskih, izvanrednih i nepredvidivih okolnosti","financijskih poteškoća koje su nastale nakon ugovora","postupanja trećih osoba koje je sam angažirao"], correct: 1 },
      { id: "e14q10", question: "Odgovornost za namjeru i krajnju nepažnju:", options: ["može se isključiti ako je ugovor trgovački ugovor","može se ograničiti samo uz odobrenje nadležnog suda","može se isključiti pisanom izjavom vjerovnika unaprijed","ne može se unaprijed isključiti ni ograničiti ugovorom"], correct: 3 },
      { id: "e14q11", question: "Za raskid ugovora kad rok ispunjenja NIJE bitan sastojak vjerovnik mora:", options: ["ostaviti dužniku primjeren naknadni rok","sam obaviti radnju o trošku dužnika odmah","pokrenuti sudski postupak radi raskida ugovora","pričekati istek zastarnog roka dužnikove obveze"], correct: 0 },
      { id: "e14q12", question: "Ugovor se NE može raskinuti zbog:", options: ["neispunjenja neznatnog dijela obveze","neispunjenja unutar određenog naknadnog roka","očitog neispunjenja prije isteka roka za ispunjenje","neispunjenja jedne obveze u ugovoru s uzastopnim obvezama"], correct: 0 },
      { id: "e14q13", question: "Obujam naknade u pravilu obuhvaća štetu koju je dužnik pri sklapanju ugovora:", options: ["morao predvidjeti kao moguću posljedicu povrede","morao predvidjeti samo kao stvarnu imovinsku štetu","mogao izbjeći uz razumnu pažnju i trošak","već pretrpio prije sklapanja samog ugovora"], correct: 0 },
      { id: "e14q14", question: "Vjerovnik koji raskida ugovor zbog neispunjenja mora o raskidu:", options: ["obavijestiti nadležni sud u roku od osam dana","dužniku priopćiti bez odgađanja","izvijestiti sve ostale vjerovnike dužnika","čekati istek roka za žalbu na izjavu"], correct: 1 }
    ],
    fillBlanks: [
      { id: "e14f01", sentence: "Za ispunjenje obveze dužnik odgovara cjelokupnom svojom _______.", answer: "imovinom", hint: "Opće jamstvo vjerovnika (čl. 65.)." },
      { id: "e14f02", sentence: "Rok za tužbu za pobijanje naplatnog raspolaganja iz čl. 67. st. 1. iznosi jedna _______, a za ostale slučajeve tri.", answer: "godina", hint: "Kraći rok za naplatna raspolaganja." },
      { id: "e14f03", sentence: "Odricanje od nasljedstva smatra se _______ raspolaganjem.", answer: "besplatnim", hint: "Znanje trećeg se tada ne traži (čl. 67. st. 4.)." },
      { id: "e14f04", sentence: "Vjerovnik koji drži dužnikovu stvar na temelju prava zadržanja naplaćuje se iz njezine vrijednosti kao _______ vjerovnik.", answer: "založni", hint: "Posebno osigurani vjerovnik (čl. 75.)." },
      { id: "e14f05", sentence: "Nakon isteka naknadnog roka iz čl. 79. vjerovnik može zahtijevati samo naknadu štete zbog _______.", answer: "neispunjenja", hint: "Ispunjenje više ne može tražiti." },
      { id: "e14f06", sentence: "Dužnik se oslobađa odgovornosti za štetu ako dokaže da je zakasnio zbog vanjskih, izvanrednih i _______ okolnosti.", answer: "nepredvidivih", hint: "Nije ih mogao predvidjeti (čl. 343.)." },
      { id: "e14f07", sentence: "Odgovornost za namjeru i krajnju nepažnju ne može se unaprijed _______ ni ograničiti.", answer: "isključiti", hint: "Čl. 345. st. 1." },
      { id: "e14f08", sentence: "Kad je ispunjenje u određenom roku bitan sastojak ugovora, ugovor se raskida po samom _______.", answer: "zakonu", hint: "Bez potrebe za izjavom vjerovnika (čl. 361.)." }
    ],
    learn: {
      id: "e14l01",
      title: "Učinci obveza i odgovornost za povredu ugovora",
      content: `<h3>Opće pravilo o učincima obveze</h3>
<p>Na temelju obveze <strong>vjerovnik je ovlašten zahtijevati ispunjenje</strong>, a <strong>dužnik je dužan u cijelosti ispuniti</strong> (<em>čl. 65. st. 1.</em>). Za ispunjenje dužnik odgovara <strong>cjelokupnom svojom imovinom</strong> (<em>st. 2.</em>). Zato je dužnikova imovina opće jamstvo svih vjerovnika, a zakon vjerovniku daje nekoliko sredstava da to jamstvo zaštiti: pobijanje dužnikovih pravnih radnji, pravo zadržanja i posebna prava u slučaju zakašnjenja.</p>

<h3>Pobijanje dužnikovih pravnih radnji (čl. 66.–71.)</h3>
<p><strong>Opće pravilo (čl. 66.).</strong> Svaki vjerovnik <em>čija je tražbina dospjela</em> može pobijati dužnikovu pravnu radnju poduzetu <strong>na štetu vjerovnika</strong>, i bez obzira kad je njegova tražbina nastala. Smatra se da je radnja na štetu vjerovnika ako zbog nje dužnik nema dovoljno sredstava za ispunjenje tražbine. Pod pravnom radnjom razumije se i <strong>propuštanje</strong> zbog kojega je dužnik izgubio materijalno pravo ili je za njega nastala materijalna obveza.</p>
<p><strong>Pretpostavke (čl. 67.).</strong></p>
<ul>
  <li><strong>Naplatno raspolaganje</strong> pobija se ako je dužnik <em>znao ili mogao znati</em> da šteti vjerovnicima <strong>i</strong> ako je to bilo poznato ili moglo biti poznato trećoj osobi s kojom je (ili u čiju je korist) radnja poduzeta.</li>
  <li>Ako je treća osoba dužnikov <strong>bračni drug</strong>, <strong>krvni srodnik u ravnoj liniji</strong>, u pobočnoj do četvrtog stupnja ili po tazbini do istog stupnja, <strong>predmnijeva se</strong> da joj je bilo poznato da dužnik šteti vjerovniku — osim ako dokaže suprotno.</li>
  <li>Kod <strong>besplatnih raspolaganja</strong> i s njima izjednačenih radnji smatra se da je dužnik znao za štetu, a ne traži se da je to bilo poznato trećoj osobi.</li>
  <li><strong>Odricanje od nasljedstva</strong> smatra se besplatnim raspolaganjem.</li>
</ul>
<p><strong>Isključenje pobijanja (čl. 68.).</strong> Ne mogu se pobijati uobičajeni prigodni darovi, nagradni darovi i darovi iz zahvalnosti, razmjerni materijalnim mogućnostima dužnika.</p>
<p><strong>Sredstva (čl. 69.).</strong> Radnja se pobija <strong>tužbom ili prigovorom</strong>. Tužba se podnosi protiv dužnika i treće osobe s kojom je ili u čiju je korist radnja poduzeta (odnosno protiv njihovih univerzalnih pravnih sljednika). Ako je treći korist otuđio <em>naplatnim</em> poslom, tužba se može podnijeti protiv pribavitelja samo ako je znao da se pribavljanje njegovih prednika moglo pobijati; ako ju je otuđio <em>besplatnim</em> poslom, i ako nije znao. Tuženik može izbjeći pobijanje ako <strong>ispuni dužnikovu obvezu</strong>.</p>
<p><strong>Učinak (čl. 70.).</strong> Ako sud usvoji zahtjev, radnja gubi učinak <strong>samo prema tužitelju</strong> i <strong>samo koliko je potrebno</strong> za namirenje njegovih tražbina. Radnja dakle ne postaje ništetna prema svima.</p>
<p><strong>Rok (čl. 71.).</strong> Tužba se podnosi u roku od <strong>jedne godine</strong> za raspolaganje iz čl. 67. st. 1., a za ostale slučajeve u roku od <strong>tri godine</strong>. Rok se računa od dana kad je radnja poduzeta, odnosno od dana kad je trebalo poduzeti propuštenu radnju.</p>

<h3>Pravo zadržanja (čl. 72.–75.)</h3>
<ul>
  <li><strong>Pojam (čl. 72.):</strong> vjerovnik dospjele tražbine u čijim se rukama nalazi dužnikova stvar ima pravo zadržati je dok mu tražbina ne bude ispunjena. Ako je dužnik postao nesposoban za plaćanje, pravo zadržanja postoji i ako tražbina nije dospjela.</li>
  <li><strong>Iznimke (čl. 73.):</strong> nema ga kad dužnik zahtijeva stvar koja je izašla iz njegova posjeda <em>protiv njegove volje</em>; ne mogu se zadržati ni punomoć, isprave, iskaznice, dopisi i slične stvari, kao ni stvari koje se ne mogu izložiti prodaji.</li>
  <li><strong>Povrat (čl. 74.):</strong> vjerovnik je dužan vratiti stvar ako mu dužnik da odgovarajuće osiguranje tražbine.</li>
  <li><strong>Učinak (čl. 75.):</strong> vjerovnik se može naplatiti iz vrijednosti stvari <em>kao založni vjerovnik</em>, ali je dužan prije toga pravodobno obavijestiti dužnika o namjeri.</li>
</ul>

<h3>Vjerovnikova prava u posebnim slučajevima (čl. 76.–79.)</h3>
<ul>
  <li><strong>Stvari određene po rodu (čl. 76.):</strong> ako dužnik zakasni, vjerovnik – pošto ga je prethodno obavijestio – po izboru može pribaviti stvar istog roda i tražiti naknadu cijene i štete, ili zahtijevati vrijednost dugovanih stvari i naknadu štete.</li>
  <li><strong>Činjenje (čl. 77.):</strong> vjerovnik – uz prethodnu obavijest – može sam o trošku dužnika učiniti što je dužnik bio dužan, te tražiti naknadu štete zbog zakašnjenja i drugu štetu zbog tog načina ispunjenja.</li>
  <li><strong>Propuštanje (čl. 78.):</strong> naknada štete pripada samim time što je dužnik postupio protivno obvezi; ako je nešto sagrađeno protivno obvezi, može se zahtijevati uklanjanje o trošku dužnika. Sud može, kad je to očito korisnije, uzimajući u obzir javni interes i opravdani interes vjerovnika, odlučiti da se ne ruši, nego da se naknadi šteta u novcu.</li>
  <li><strong>Naknada umjesto dosuđenog (čl. 79.):</strong> kad dužnik ne ispuni obvezu u roku određenom pravomoćnom odlukom, vjerovnik ga može pozvati da ispuni u naknadnom primjerenom roku i izjaviti da nakon toga neće primiti ispunjenje, nego će zahtijevati naknadu štete zbog neispunjenja. Nakon isteka roka može tražiti samo naknadu.</li>
</ul>

<h3>Odgovornost za povredu ugovora: posljedice neispunjenja</h3>
<p><strong>Čl. 342.</strong> Vjerovnik je ovlašten zahtijevati ispunjenje, a dužnik ga je dužan ispuniti <em>savjesno i u svemu kako obveza glasi</em>. Kad dužnik ne ispuni ili zakasni, vjerovnik ima pravo i na <strong>popravljanje štete</strong>. Za štetu zbog zakašnjenja odgovara i dužnik kojem je dan primjeren naknadni rok. Dužnik odgovara i za <strong>nemogućnost ispunjenja koju nije skrivio</strong>, ako je nastupila nakon njegova dolaska u zakašnjenje, osim ako dokaže da bi stvar slučajno propala i da je on na vrijeme ispunio obvezu.</p>
<p><strong>Oslobođenje (čl. 343.).</strong> Dužnik se oslobađa ako dokaže da nije mogao ispuniti ili je zakasnio zbog <strong>vanjskih, izvanrednih i nepredvidivih okolnosti</strong> nastalih nakon sklapanja ugovora, koje nije mogao spriječiti, otkloniti ili izbjeći. Teret dokaza je na dužniku.</p>
<p><strong>Ugovorno proširenje i ograničenje odgovornosti (čl. 344.–345.).</strong> Ugovorom se odgovornost može proširiti i na slučajeve za koje dužnik inače ne odgovara, ali se takva odredba ne može ostvarivati protivno savjesnosti i poštenju. <strong>Odgovornost za namjeru ili krajnju nepažnju ne može se unaprijed isključiti ni ograničiti.</strong> Sud može poništiti i odredbu o isključenju ili ograničenju za običnu nepažnju ako proizlazi iz monopolskog položaja dužnika ili neravnopravnog odnosa. Valjana je odredba o najvišem iznosu naknade ako nije u očitom nerazmjeru sa štetom.</p>
<p><strong>Obujam naknade (čl. 346.).</strong> Vjerovnik ima pravo na naknadu <strong>obične štete</strong>, <strong>izmakle koristi</strong> i pravičnu naknadu <strong>neimovinske štete</strong> koje je dužnik u času sklapanja ugovora morao predvidjeti kao moguće posljedice povrede. Kod <strong>prijevare, namjernog neispunjenja i krajnje nepažnje</strong> pripada naknada cjelokupne štete, bez obzira na to je li dužnik znao za posebne okolnosti. Dobitak koji je vjerovnik pri povredi ostvario uzima se u obzir u razumnoj mjeri.</p>
<p><strong>Doprinos vjerovnika (čl. 347.).</strong> Ako je vjerovnik pridonio nastanku ili visini štete, naknada se razmjerno smanjuje. <strong>Čl. 348.:</strong> ugovorna strana dužna obavijestiti drugu odgovara za štetu zbog propuštene obavijesti. <strong>Čl. 349.:</strong> ako nije drukčije propisano, na naknadu se primjenjuju odredbe o naknadi izvanugovorne štete.</p>

<h3>Raskid zbog neispunjenja u dvostranoobveznim ugovorima</h3>
<ul>
  <li><strong>Istodobno ispunjenje (čl. 358.):</strong> nijedna strana nije dužna ispuniti dok druga ne ispuni ili nije spremna istodobno ispuniti (prigovor neispunjenja ugovora).</li>
  <li><strong>Neizvjesno ispunjenje (čl. 359.):</strong> strana koja treba prva ispuniti može odgoditi ispunjenje ako se imovinske prilike druge strane toliko pogoršaju da je neizvjesno hoće li ispuniti.</li>
  <li><strong>Prava (čl. 360.):</strong> druga strana može zahtijevati ispunjenje ili raskinuti ugovor jednostavnom izjavom, a u svakom slučaju ima pravo na naknadu štete.</li>
  <li><strong>Bitan rok (čl. 361.):</strong> ugovor se raskida po samom zakonu; vjerovnik ga može održati ako bez odgađanja obavijesti dužnika da zahtijeva ispunjenje.</li>
  <li><strong>Rok nije bitan (čl. 362.):</strong> vjerovnik mora ostaviti primjeren naknadni rok; ako ni tad ne ispuni, nastupaju iste posljedice kao kod bitnog roka.</li>
  <li><strong>Bez naknadnog roka (čl. 363.)</strong> ako iz držanja dužnika proizlazi da ni tada neće ispuniti; <strong>prije isteka roka (čl. 364.)</strong> ako je očito da neće ispuniti; <strong>uzastopne obveze (čl. 365.)</strong> raskid i za buduće obveze u razumnom roku.</li>
  <li><strong>Obavijest (čl. 366.)</strong> o raskidu bez odgađanja. <strong>Neznatan dio (čl. 367.):</strong> zbog njega se ugovor ne može raskinuti.</li>
  <li><strong>Učinak raskida (čl. 368.):</strong> obje strane oslobođene obveza osim naknade štete; povrat danog; naknada koristi; novac se vraća sa zateznim kamatama od dana primitka.</li>
</ul>

<h3>Što zapamtiti</h3>
<ul>
  <li>Pobijanje: <em>dospjela tražbina</em> + radnja <em>na štetu</em> + znanje (osim kod besplatnih); učinak samo prema tužitelju; rokovi 1 i 3 godine.</li>
  <li>Zadržanje daje sigurnost, a uz obavijest i naplatu kao založni vjerovnik.</li>
  <li>Oslobođenje od odgovornosti traži <em>vanjske, izvanredne, nepredvidive</em> i nesavladive okolnosti, a teret dokaza je na dužniku.</li>
  <li>Namjera i krajnja nepažnja: nema unaprijed isključenja odgovornosti.</li>
</ul>`
    }
  },

  promjeneObveznog: {
    id: "e15ct0",
    name: "Promjene u obveznom odnosu",
    icon: "fa-right-left",
    color: "#65a30d",
    flashcards: [
      { id: "e15c01", question: "Koje se tražbine mogu ustupiti (cesija, čl. 80.)?", answer: "Svaka, osim one čiji je prijenos zabranjen zakonom, koja je strogo osobne naravi ili se po naravi protivi prenošenju. Ugovorna zabrana prijenosa nema učinak prema dužniku.", explanation: "Ugovor o ustupanju sklapaju vjerovnik (ustupitelj) i treći (primatelj); dužnik nije stranka ugovora." },
      { id: "e15c02", question: "Što prelazi na primatelja zajedno s tražbinom (čl. 81.)?", answer: "Sporedna prava: prvenstvena naplata, hipoteka, zalog, prava iz ugovora s jamcem, kamate i ugovorna kazna. Dospjele neisplaćene kamate smatraju se ustupljenima.", explanation: "Založenu stvar ustupitelj smije predati primatelju samo uz pristanak zalogodavca, inače je čuva za račun primatelja." },
      { id: "e15c03", question: "Treba li za ustup pristanak dužnika (čl. 82.)?", answer: "Ne, ali ustupitelj mora obavijestiti dužnika. Ispunjenje ustupitelju prije obavijesti oslobađa dužnika samo ako nije znao za ustupanje.", explanation: "Dužnik koji je znao za ustupanje ispunjava ponovno primatelju, a obveza prema ustupitelju ne gasi se." },
      { id: "e15c04", question: "Kome pripada tražbina kod višestrukog ustupanja (čl. 83.)?", answer: "Primatelju o kojemu je ustupitelj prvo obavijestio dužnika, odnosno koji se prvi javio dužniku.", explanation: "Presuđuje obavijest dužniku, a ne redoslijed sklapanja ugovora o ustupanju." },
      { id: "e15c05", question: "Koje prigovore dužnik ističe primatelju (čl. 84.)?", answer: "Svoje osobne prigovore prema primatelju i sve prigovore koje je mogao istaknuti ustupitelju do časa kad je saznao za ustupanje.", explanation: "Primatelj prema dužniku ima ista prava koja je imao ustupitelj do ustupanja: ne stječe više od ustupitelja." },
      { id: "e15c06", question: "Za što odgovara ustupitelj (čl. 86. i 87.)?", answer: "Kod naplatnog ugovora za postojanje tražbine u času ustupanja; za naplativost samo ako je ugovoreno, i to do visine primljenog od primatelja.", explanation: "Veća odgovornost savjesnog ustupitelja ne može se ugovoriti (čl. 87. st. 2.)." },
      { id: "e15c07", question: "Koja je razlika između ustupa umjesto ispunjenja i radi ispunjenja (čl. 88.)?", answer: "Umjesto ispunjenja obveza se gasi sklapanjem ugovora do iznosa tražbine; radi ispunjenja tek kad vjerovnik tražbinu naplati.", explanation: "U oba slučaja primatelj predaje ustupitelju višak preko svoje tražbine. Ustup radi osiguranja uređuje čl. 89." },
      { id: "e15c08", question: "Što je subrogacija i koje su joj vrste (čl. 90. i 91.)?", answer: "Prijelaz vjerovnikove tražbine na ispunitelja tuđe obveze: ugovorna (ugovor s vjerovnikom ili dužnikom) i zakonska kad obvezu ispuni osoba s pravnim interesom.", explanation: "Ugovorna subrogacija nastaje ispunjenjem; zakonska samim ispunjenjem, sa svim sporednim pravima." },
      { id: "e15c09", question: "Koliko ispunitelj smije tražiti od dužnika nakon subrogacije (čl. 94.)?", answer: "Najviše onoliko koliko je isplatio vjerovniku. Vjerovnik ne odgovara za postojanje i naplativost tražbine (čl. 95.).", explanation: "Primjena pravila o stjecanju bez osnove time se ne isključuje (čl. 95. st. 2.)." },
      { id: "e15c10", question: "Što je preuzimanje duga i što mu treba (čl. 96.)?", answer: "Ugovor dužnika i preuzimatelja kojem je pristao vjerovnik. Pristanak se smatra danim ako je vjerovnik bez ograde primio ispunjenje od preuzimatelja u njegovo ime.", explanation: "Do pristanka ugovor vrijedi kao preuzimanje ispunjenja; ako se vjerovnik u ostavljenom roku ne očituje, pristanak se ne pretpostavlja." },
      { id: "e15c11", question: "Koji je učinak preuzimanja duga (čl. 98. i 99.)?", answer: "Preuzimatelj stupa na mjesto dužnika, a ovaj se oslobađa. Zalozi i jamstva trećih prestaju ako oni ne pristanu na odgovornost za novog dužnika.", explanation: "Ako je preuzimatelj bio prezadužen, a vjerovnik to nije znao, stari dužnik se ne oslobađa i ugovor djeluje kao pristupanje dugu." },
      { id: "e15c12", question: "Što je pristupanje dugu (čl. 101. i 102.)?", answer: "Treći stupa u obvezu pored dužnika. Tko preuzme imovinsku cjelinu (poduzeće), odgovara solidarno s dotadašnjim imateljem do vrijednosti aktive.", explanation: "Odredba ugovora koja isključuje ili ograničava tu odgovornost nema učinka prema vjerovnicima." },
      { id: "e15c13", question: "Što je preuzimanje ispunjenja (čl. 103.)?", answer: "Ugovor dužnika i trećega koji se obvezuje ispuniti dužnikovu obvezu; vjerovnik nema pravo prema njemu, a dug se ne preuzima niti se pristupa dugu.", explanation: "Treći odgovara samo dužniku, ako pravodobno ne ispuni pa vjerovnik zatraži ispunjenje od dužnika." },
      { id: "e15c14", question: "Što je ugovor o jamstvu i kako se sklapa (čl. 104.–106.)?", answer: "Jamac se obvezuje vjerovniku ispuniti valjanu i dospjelu obvezu dužnika ako to on ne učini; obvezuje samo pisana izjava, a jamčiti može osoba s potpunom poslovnom sposobnošću.", explanation: "Jamac za poslovno nesposobnog dužnika odgovara kao jamac sposobne osobe (čl. 107.)." },
      { id: "e15c15", question: "Kad vjerovnik može tražiti ispunjenje od jamca, a tko je jamac platac (čl. 111.)?", answer: "Kad dužnik ne ispuni u roku iz pisanog poziva. Jamac platac odgovara kao glavni dužnik; jamac iz trgovačkog ugovora jamac je platac ako nije drukčije ugovoreno.", explanation: "Vjerovnik može tražiti ispunjenje od jamca i bez poziva dužniku kad je očito da dužnik ne može ispuniti ili je u stečaju." },
      { id: "e15c16", question: "Koliko odgovara jamac i koje prigovore ima (čl. 109. i 116.)?", answer: "Njegova obveza ne može biti veća od dužnikove. Ističe sve prigovore glavnog dužnika (i prijeboj), osim osobnih, te svoje osobne prigovore.", explanation: "Dužnikovo odricanje od prigovora i priznanje tražbine nemaju učinka prema jamcu (čl. 116. st. 2.)." },
      { id: "e15c17", question: "Koja prava ima jamac koji je platio (čl. 110., 120. i 125.)?", answer: "Na njega prelazi tražbina sa sporednim pravima; može tražiti od dužnika sve isplaćeno s kamatama, a od drugih jamaca njihov dio (regres).", explanation: "Jamac ima i pravo na prethodno osiguranje u slučajevima iz čl. 122. kad se obvezao sa znanjem dužnika." },
      { id: "e15c18", question: "Što je prijenos ugovora (čl. 127.–129.)?", answer: "Ugovorna strana uz pristanak druge strane prenosi ugovor na treću osobu koja postaje nositelj svih prava i obveza. Prenositelj odgovara za valjanost ugovora.", explanation: "Prenositelj ne jamči da će druga strana ispuniti obveze, osim ako se posebno obvezao (čl. 128.)." },
      { id: "e15c19", question: "Što je uputa (asignacija, čl. 130.–132.)?", answer: "Uputitelj ovlašćuje upućenika da za njegov račun ispuni nešto primatelju upute, a primatelja da to primi u svoje ime. Pravo na ispunjenje primatelj stječe prihvatom, koji je neopoziv.", explanation: "Prihvatom nastaje samostalan obvezni odnos primatelja i upućenika, neovisan o ostalim odnosima iz upute." },
      { id: "e15c20", question: "Što je obnova (novacija) i nagodba (čl. 145.–147., 150.)?", answer: "Obnova: zamjena obveze novom s različitom glavnom činidbom ili pravnom osnovom, uz prestanak zaloga i jamstva. Nagodba: spor ili neizvjesnost se prekida uzajamnim popuštanjima.", explanation: "Obnova se ne predmnijeva (čl. 146.). Zbog prekomjernog oštećenja ne može se zahtijevati poništaj nagodbe (čl. 155.)." }
    ],
    quiz: [
      { id: "e15q01", question: "Za valjan ustup tražbine (cesiju) pristanak dužnika:", options: ["nije potreban, ali dužnika treba obavijestiti","potreban je uvijek, inače je ustup ništetan","potreban je samo kod novčanih tražbina","potreban je samo za tražbine osigurane hipotekom"], correct: 0 },
      { id: "e15q02", question: "Ako je ista tražbina ustupljena raznim osobama, ona pripada primatelju:", options: ["s kojim je ugovor prvi sklopljen u pisanom obliku","koji je za nju platio najvišu naknadu ustupitelju","o kojemu je ustupitelj prvo obavijestio dužnika","kojeg odredi sud prema stanju imovine ustupitelja"], correct: 2 },
      { id: "e15q03", question: "Za naplativost ustupljene tražbine ustupitelj odgovara:", options: ["uvijek i u punom iznosu tražbine","samo ako je to ugovoreno, do visine primljenog","samo ako je znao da je dužnik platežno nesposoban","nikada, jer odgovara samo za postojanje tražbine"], correct: 1 },
      { id: "e15q04", question: "Kad dužnik ustupi tražbinu vjerovniku samo radi ispunjenja, njegova se obveza gasi:", options: ["sklapanjem ugovora o ustupanju","obaviješću dužnika ustupljene tražbine","tek kad vjerovnik naplati ustupljenu tražbinu","istekom roka za ispunjenje ustupljene tražbine"], correct: 2 },
      { id: "e15q05", question: "Zakonska subrogacija nastaje kad obvezu ispuni osoba koja:", options: ["je u srodstvu s dužnikom ili vjerovnikom","ima pravni interes za ispunjenje","je prethodno sklopila ugovor s vjerovnikom","je poslovno sposobna i nije dužnikov jamac"], correct: 1 },
      { id: "e15q06", question: "Pristanak vjerovnika na preuzimanje duga smatra se danim ako je vjerovnik:", options: ["šutio duže od mjesec dana nakon obavijesti","bez ograde primio ispunjenje od preuzimatelja","primio obavijest o ugovoru od prijašnjeg dužnika","pristao na odgodu roka dospijeća prije preuzimanja"], correct: 1 },
      { id: "e15q07", question: "Kod otuđenja nekretnine s hipotekom smatra se da je hipotekarni vjerovnik pristao na preuzimanje duga ako ga nije odbio u roku od:", options: ["petnaest dana od primitka poziva","tri mjeseca od primitka poziva","šest mjeseci od dana otuđenja","jedne godine od sklapanja ugovora"], correct: 1 },
      { id: "e15q08", question: "Osoba koja preuzme imovinsku cjelinu (poduzeće) odgovara za dugove cjeline:", options: ["samo ako je za njih znala u času preuzimanja","solidarno, do vrijednosti aktive","neograničeno cijelom svojom imovinom i ubuduće","podredno, tek nakon ovrhe nad dotadašnjim imateljem"], correct: 1 },
      { id: "e15q09", question: "Izjava o jamčenju obvezuje jamca samo ako je učinjena:", options: ["u pisanom obliku","pred javnim bilježnikom i svjedocima","uz pristanak glavnog dužnika","usmeno, ali u nazočnosti vjerovnika"], correct: 0 },
      { id: "e15q10", question: "Jamac platac odgovara vjerovniku:", options: ["tek nakon što vjerovnik bezuspješno provede ovrhu","samo za polovicu duga, a ostatak dužnik","kao glavni dužnik za cijelu obvezu","samo u slučaju stečaja glavnog dužnika"], correct: 2 },
      { id: "e15q11", question: "Primatelj upute stječe pravo zahtijevati ispunjenje od upućenika:", options: ["sklapanjem ugovora s uputiteljem","tek kad upućenik izjavi da prihvaća uputu","čim primi pisanu uputu od uputitelja","nakon što uputitelj izgubi poslovnu sposobnost"], correct: 1 },
      { id: "e15q12", question: "Obnova (novacija) se:", options: ["predmnijeva kad se mijenja rok ispunjenja","predmnijeva kad se izdaje nova isprava o dugu","ne predmnijeva, traži izraženu namjeru","predmnijeva kad se dodaje odredba o kamatama"], correct: 2 },
      { id: "e15q13", question: "Zbog prekomjernog oštećenja nagodba:", options: ["može se poništiti u roku od godinu dana","ne može se poništiti","automatski postaje ništetna","može se poništiti samo uz pristanak jamca"], correct: 1 },
      { id: "e15q14", question: "Prijenos ugovora na treću osobu zahtijeva:", options: ["pristanak druge ugovorne strane","samo obavijest drugoj ugovornoj strani","odobrenje suda u izvanparničnom postupku","pisanu suglasnost svih jamaca iz ugovora"], correct: 0 }
    ],
    fillBlanks: [
      { id: "e15f01", sentence: "Ustupitelj je dužan _______ dužnika o ustupanju tražbine, ali njegov pristanak nije potreban.", answer: "obavijestiti", hint: "Radnja nakon ustupa (čl. 82.)." },
      { id: "e15f02", sentence: "Ugovor o jamstvu obvezuje jamca samo ako je izjavu o jamčenju učinio u _______ obliku.", answer: "pisanom", hint: "Zahtjev forme iz čl. 105." },
      { id: "e15f03", sentence: "Kod pristupanja dugu treći stupa u obvezu _______ dužnika.", answer: "pored", hint: "Dužnik time ne izlazi iz obveze (čl. 101.)." },
      { id: "e15f04", sentence: "Osoba koja preuzme imovinsku cjelinu odgovara solidarno do vrijednosti njezine _______.", answer: "aktive", hint: "Suprotno od pasive (čl. 102.)." },
      { id: "e15f05", sentence: "Prihvat upute od strane upućenika ne može se _______.", answer: "opozvati", hint: "Čl. 131. st. 2." },
      { id: "e15f06", sentence: "Ustupitelj odgovara za naplativost ustupljene tražbine samo ako je to ugovoreno, i to do visine onoga što je primio od _______.", answer: "primatelja", hint: "Druga ugovorna strana cesije (čl. 87.)." },
      { id: "e15f07", sentence: "Nagodbom se spor prekida ili otklanja neizvjesnost uzajamnim _______.", answer: "popuštanjima", hint: "Svaka strana nešto žrtvuje (čl. 150.)." },
      { id: "e15f08", sentence: "Jamčeva obveza ne može biti _______ od obveze glavnog dužnika.", answer: "veća", hint: "Akcesornost jamstva: gornja granica je dužnikova obveza (čl. 109.)." }
    ],
    learn: {
      id: "e15l01",
      title: "Promjene u obveznom odnosu",
      content: `<h3>Pregled Glave VI.</h3>
<p>ZOO razlikuje <strong>promjene na strani subjekata</strong> (ustup tražbine, subrogacija, preuzimanje duga, pristupanje dugu, preuzimanje ispunjenja, jamstvo, prijenos ugovora, uputa) i <strong>promjene sadržaja</strong> (obnova i nagodba). Zajednička je misao: obvezni odnos može se promijeniti, a da se ne ugasi i ne nastane iznova, ali se pritom štite i vjerovnik i dužnik.</p>

<h3>Ustup tražbine (cesija) — čl. 80.–89.</h3>
<p><strong>Što se može ustupiti (čl. 80.).</strong> Vjerovnik (<em>ustupitelj</em>) može ugovorom s trećim (<em>primatelj</em>) prenijeti svoju tražbinu, osim one čiji je prijenos zabranjen zakonom, koja je strogo osobne naravi ili se po naravi protivi prenošenju. Ako su dužnik i vjerovnik ugovorili da vjerovnik neće moći prenijeti tražbinu (ili ne bez dužnikova pristanka), takav ugovor o ustupanju <strong>nema učinka prema dužniku</strong>.</p>
<p><strong>Sporedna prava (čl. 81.).</strong> S tražbinom prelaze pravo prvenstvene naplate, hipoteka, založno pravo, prava iz ugovora s jamcem, kamate i ugovorna kazna. Dospjele a neisplaćene kamate smatraju se ustupljenima s glavnom tražbinom. Založenu stvar ustupitelj smije predati primatelju samo uz pristanak zalogodavca, inače je čuva za račun primatelja.</p>
<p><strong>Obavješćivanje (čl. 82.).</strong> Pristanak dužnika <em>nije potreban</em>, ali je ustupitelj dužan dužnika obavijestiti. Ispunjenje ustupitelju prije obavijesti oslobađa dužnika samo ako nije znao za ustupanje.</p>
<p><strong>Višestruko ustupanje (čl. 83.).</strong> Tražbina pripada primatelju o kojemu je ustupitelj <strong>prvo obavijestio dužnika</strong>, odnosno koji se prvi javio dužniku.</p>
<p><strong>Odnos primatelja i dužnika (čl. 84.).</strong> Primatelj ima ista prava koja je ustupitelj imao prema dužniku. Dužnik može isticati primatelju svoje osobne prigovore i one koje je mogao istaknuti ustupitelju do časa kad je saznao za ustupanje.</p>
<p><strong>Odnos ustupitelja i primatelja (čl. 85.–87.).</strong> Ustupitelj predaje obveznicu i druge dokaze o tražbini (kod djelomičnog ustupa ovjerovljeni prijepis) te na zahtjev izdaje ovjerovljenu potvrdu. Kod <em>naplatnog</em> ugovora odgovara za <strong>postojanje</strong> tražbine u času ustupanja. Za <strong>naplativost</strong> odgovara samo ako je to ugovoreno, i to do visine onoga što je primio, te za naplativost kamata, troškova ustupanja i troškova postupka protiv dužnika. Veća odgovornost savjesnog ustupitelja ne može se ugovoriti.</p>
<p><strong>Posebni slučajevi (čl. 88.–89.).</strong></p>
<ul>
  <li><strong>Umjesto ispunjenja:</strong> dužnikova se obveza gasi već sklapanjem ugovora, do iznosa ustupljene tražbine.</li>
  <li><strong>Radi ispunjenja:</strong> obveza se gasi, odnosno smanjuje, tek kad vjerovnik naplati ustupljenu tražbinu; dužnik ustupljene tražbine u tom slučaju može ispuniti i ustupitelju.</li>
  <li>U oba slučaja primatelj predaje ustupitelju sve primljeno preko iznosa svoje tražbine.</li>
  <li><strong>Radi osiguranja:</strong> primatelj se brine s pažnjom dobrog gospodarstvenika odnosno domaćina o naplati te višak predaje ustupitelju.</li>
</ul>

<h3>Subrogacija — čl. 90.–95.</h3>
<p>Kod ispunjenja tuđe obveze <strong>ugovorna subrogacija</strong> nastaje ugovorom ispunitelja s vjerovnikom (prije ili pri ispunjenju) ili s dužnikom (prije ispunjenja), a ostvaruje se <em>ispunjenjem</em> (čl. 90.). <strong>Zakonska subrogacija</strong> (čl. 91.): kad obvezu ispuni osoba koja ima pravni interes, tražbina prelazi na nju sa svim sporednim pravima.</p>
<p>Kod <strong>djelomičnog ispunjenja</strong> sporedna prava prelaze samo ako nisu potrebna za ostatak tražbine (čl. 92.). Vjerovnik predaje ispunitelju sredstva dokazivanja i osiguranja (čl. 93.). Ispunitelj ne može zahtijevati od dužnika <strong>više nego što je isplatio</strong> (čl. 94.). Vjerovnik koji je primio ispunjenje od trećeg ne odgovara za postojanje i naplativost tražbine (čl. 95.).</p>

<h3>Preuzimanje duga — čl. 96.–100.</h3>
<ul>
  <li><strong>Ugovor (čl. 96.):</strong> sklapaju ga dužnik i preuzimatelj, a mora na njega pristati vjerovnik. Pristanak se smatra danim ako je vjerovnik bez ograde primio ispunjenje od preuzimatelja u njegovo ime. Ugovaratelji mogu pozvati vjerovnika da se očituje; ako ne odgovori, smatra se da pristanak nije dao. Do pristanka ugovor ima učinak ugovora o preuzimanju ispunjenja.</li>
  <li><strong>Hipoteka (čl. 97.):</strong> pri otuđenju opterećene nekretnine uz preuzimanje duga smatra se da je hipotekarni vjerovnik pristao ako nije odbio u roku od tri mjeseca od pisanog poziva; poziv mora upozoriti na tu posljedicu.</li>
  <li><strong>Učinak (čl. 98.):</strong> preuzimatelj stupa na mjesto dužnika, a on se oslobađa. Izuzetak: ako je preuzimatelj bio prezadužen, a vjerovnik to nije znao niti morao znati, prijašnji dužnik se ne oslobađa, a ugovor djeluje kao pristupanje dugu.</li>
  <li><strong>Sporedna prava (čl. 99.):</strong> ostaju, ali jamstva i zalozi trećih prestaju ako ne pristanu odgovarati za novog dužnika.</li>
  <li><strong>Prigovori (čl. 100.):</strong> preuzimatelj ističe prigovore iz odnosa prijašnjeg dužnika i vjerovnika te svoje prema vjerovniku; ne ističe one iz svog odnosa s prijašnjim dužnikom koji je bio temelj preuzimanja.</li>
</ul>

<h3>Pristupanje dugu i preuzimanje ispunjenja — čl. 101.–103.</h3>
<p>Kod <strong>pristupanja dugu</strong> (čl. 101.) treći se ugovorom s vjerovnikom obvezuje ispuniti tražbinu, pa stupa u obvezu <em>pored</em> dužnika. Tko preuzme <strong>imovinsku cjelinu</strong> (poduzeće i sl.), odgovara za dugove cjeline <em>pored dotadašnjeg imatelja i solidarno</em> s njim, ali samo do vrijednosti aktive; suprotna odredba ugovora nema učinka prema vjerovnicima (čl. 102.).</p>
<p>Kod <strong>preuzimanja ispunjenja</strong> (čl. 103.) treći se obvezuje dužniku ispuniti njegovu obvezu prema vjerovniku. On <em>ne</em> preuzima dug niti mu pristupa, a vjerovnik prema njemu nema prava.</p>

<h3>Jamstvo — čl. 104.–126.</h3>
<p><strong>Opće odredbe.</strong> Jamac se obvezuje vjerovniku da će ispuniti <em>valjanu i dospjelu</em> obvezu dužnika ako to on ne učini (čl. 104.). Obvezuje samo <strong>pisana izjava</strong> (čl. 105.), a obvezati se može samo tko ima <strong>potpunu poslovnu sposobnost</strong> (čl. 106.). Jamčiti se može za svaku pravovaljanu obvezu, i uvjetnu i određenu buduću, te za obvezu drugog jamca (čl. 108.). Jamstvo za buduću obvezu može se opozvati prije nego što obveza nastane, ako nije predviđen rok nastanka.</p>
<p><strong>Opseg (čl. 109.).</strong> Jamčeva obveza <em>ne može biti veća</em> od dužnikove (inače se svodi na mjeru dužnikove). Jamac odgovara za cijelu obvezu, naknađuje potrebne troškove naplate, odgovara i za povećanje zbog dužnikova zakašnjenja ili krivnje, a za ugovorene kamate samo one dospjele nakon sklapanja ugovora o jamstvu. Na jamca koji je namirio vjerovnika prelazi tražbina sa sporednim pravima (čl. 110.).</p>
<p><strong>Odnos vjerovnika i jamca.</strong></p>
<ul>
  <li><strong>Oblici (čl. 111.):</strong> ispunjenje se traži od jamca ako dužnik ne ispuni u roku iz pisanog poziva; bez poziva dužniku ako je očito da dužnik ne može ispuniti ili je u stečaju. <em>Jamac platac</em> odgovara kao glavni dužnik; jamac za obvezu iz trgovačkog ugovora je jamac platac ako nije drukčije ugovoreno.</li>
  <li><strong>Solidarnost jamaca (čl. 112.):</strong> više jamaca odgovara solidarno.</li>
  <li><strong>Stečaj dužnika (čl. 114.):</strong> vjerovnik prijavljuje tražbinu i obavještava jamca; smanjenje obveze u stečaju ne smanjuje jamčevu.</li>
  <li><strong>Prigovori (čl. 116.):</strong> jamac ističe prigovore glavnog dužnika (uključujući prijeboj), osim osobnih, te svoje osobne; dužnikovo odricanje od prigovora i priznanje tražbine ne djeluju prema jamcu.</li>
  <li><strong>Obavješćivanje (čl. 117.):</strong> vjerovnik obavještava jamca o dužnikovu propuštanju, inače odgovara za štetu.</li>
  <li><strong>Oslobođenje jamca:</strong> zbog vjerovnikova odugovlačenja — ako na poziv jamca nakon dospjelosti ne zahtijeva ispunjenje od dužnika u roku od mjesec dana (čl. 118.); zbog gubitka osiguranja — kad vjerovnik napusti ili krivnjom izgubi zalog (čl. 119.).</li>
</ul>
<p><strong>Odnos jamca i dužnika (čl. 120.–124.).</strong> Jamac koji je platio ima pravo na naknadu plaćenog s kamatama od dana isplate, troškove spora i štetu; ima pravo na prethodno osiguranje u slučajevima iz čl. 122. Ako je platio bez dužnikova znanja, dužnik mu može isticati sva sredstva koja je imao protiv vjerovnika. <strong>Regres</strong> prema ostalim jamcima: dio koji pada na svakoga (čl. 125.).</p>
<p><strong>Zastara (čl. 126.).</strong> Zastarom obveze glavnog dužnika zastarijeva i obveza jamca. Ako je rok zastare glavne obveze dulji od dvije godine, jamčeva obveza zastarijeva nakon <strong>dvije godine</strong> od dospjelosti obveze glavnog dužnika, osim kad jamac odgovara solidarno s dužnikom. Zastoj zastare prema glavnom dužniku nema učinka prema jamcu.</p>

<h3>Prijenos ugovora — čl. 127.–129.</h3>
<p>Svaka ugovorna strana može, <strong>ako na to pristane druga strana</strong>, prenijeti ugovor na treću osobu, koja postaje nositelj svih prava i obveza. Prenositelj odgovara za valjanost ugovora, ali ne jamči da će druga strana ispuniti obveze (ni da će primatelj ispuniti), osim ako se na to posebno obvezao. Druga strana ističe primatelju prigovore iz prenesenog ugovora i iz drugih odnosa s njim, ali ne i prigovore prema prenositelju.</p>

<h3>Uputa (asignacija) — čl. 130.–144.</h3>
<p><strong>Pojam (čl. 130.).</strong> <em>Uputitelj</em> ovlašćuje <em>upućenika</em> da za njegov račun nešto ispuni određenoj trećoj osobi, <em>primatelju upute</em>, a primatelja da to primi u svoje ime.</p>
<ul>
  <li><strong>Prihvat (čl. 131.–132.):</strong> primatelj stječe pravo zahtijevati ispunjenje tek kad upućenik izjavi da prihvaća uputu; prihvat se ne može opozvati. Time nastaje samostalan obvezni odnos primatelja i upućenika, a upućenik ističe samo prigovore o valjanosti prihvata, sadržaju prihvata ili upute te osobne prigovore.</li>
  <li><strong>Prijenos (čl. 133.):</strong> primatelj može uputu prenijeti dalje, osim ako to ne proizlazi iz same upute.</li>
  <li><strong>Zastara (čl. 134.):</strong> pravo primatelja da traži ispunjenje od upućenika zastarijeva za <strong>godinu dana</strong>.</li>
  <li><strong>Primatelj je vjerovnik uputitelja (čl. 135.–137.):</strong> nije dužan pristati na uputu, ali o odbijanju mora odmah obavijestiti dužnika; uputa nije ispunjenje — obveza prestaje tek ispunjenjem od upućenika.</li>
  <li><strong>Opoziv (čl. 139., 141.):</strong> uputitelj može opozvati ovlaštenje primatelju, osim ako je uputu izdao radi ispunjenja svog duga prema njemu ili u njegovu interesu; upućeniku sve dok ne prihvati ili ne ispuni.</li>
  <li><strong>Smrt (čl. 142.):</strong> smrt ili lišenje poslovne sposobnosti nekoga od sudionika nema utjecaja na uputu. Uputa može biti i u obliku papira <strong>na donositelja</strong> (čl. 143.) te <strong>na ime i po naredbi</strong> (čl. 144.).</li>
</ul>

<h3>Obnova (novacija) — čl. 145.–149.</h3>
<p>Obnova nastaje kad se vjerovnik i dužnik suglase da postojeću obvezu zamijene novom, a nova ima <strong>različitu glavnu činidbu ili različitu pravnu osnovu</strong> (čl. 145.). Promjena roka, mjesta ili načina ispunjenja, naknadni sporazum o kamatama, ugovornoj kazni, osiguranju ili izdavanje nove isprave o dugu <em>nisu</em> obnova. Obnova se <strong>ne predmnijeva</strong> (čl. 146.). Učinak: prijašnja obveza prestaje, a nova nastaje; s njom prestaju zalog i jamstvo, osim ako je drukčije ugovoreno (čl. 147.). Obnova je bez učinka ako je prijašnja obveza bila ništetna ili ugašena; ako je bila samo pobojna, obnova vrijedi ako je to dužniku bilo poznato (čl. 148.).</p>

<h3>Nagodba — čl. 150.–159.</h3>
<p><strong>Pojam (čl. 150.).</strong> Osobe između kojih postoji <em>spor ili neizvjesnost</em> o pravnom odnosu, uzajamnim popuštanjima prekidaju spor odnosno otklanjaju neizvjesnost. Popuštanje može biti, među ostalim, priznanje zahtjeva, odricanje, nova obveza, smanjenje kamata ili produljenje roka; ako popusti samo jedna strana, nije nagodba (čl. 151.).</p>
<ul>
  <li><strong>Sposobnost (čl. 152.)</strong> za raspolaganje pravom koje je sadržaj nagodbe; <strong>sadržaj (čl. 153.):</strong> svako pravo kojim se može raspolagati; valjana je nagodba o imovinskim posljedicama kaznenog djela, a ne mogu se nagoditi statusni sporovi.</li>
  <li><strong>Čl. 154.:</strong> vrijede opće odredbe o dvostranoobveznim ugovorima; ako se pod nazivom nagodbe sklopi drugi posao, primjenjuju se pravila o stvarnom poslu.</li>
  <li><strong>Prekomjerno oštećenje (čl. 155.):</strong> ne može se zahtijevati poništaj nagodbe.</li>
  <li><strong>Jamci i zalogodavci (čl. 156.):</strong> ako je nagodbom učinjena obnova, jamac se oslobađa; inače ostaju u obvezi, a njihova se odgovornost može smanjiti, ne i povećati.</li>
  <li><strong>Nevaljanost (čl. 157.–159.):</strong> valjana je nagodba o poslu čiji je poništaj mogla tražiti jedna strana koja je to znala; ništetna je kad se temelji na pogrešnom vjerovanju obiju strana da postoji nepostojeći odnos; ništetna odredba povlači ništetnost cijele nagodbe, osim kad se nagodba sastoji od neovisnih dijelova.</li>
</ul>

<h3>Što zapamtiti</h3>
<ul>
  <li>Cesija: bez dužnikova pristanka, ali s obaviješću; prvi obaviješteni primatelj pobjeđuje; ustupitelj jamči postojanje, a naplativost samo ako je ugovoreno.</li>
  <li>Preuzimanje duga traži <em>pristanak vjerovnika</em>, a pristupanje dugu stvara <em>dodatnog dužnika</em>.</li>
  <li>Jamstvo: pisano, akcesorno (ne veće od dužnikove obveze), jamac platac kod trgovačkih ugovora.</li>
  <li>Obnova se ne predmnijeva i gasi zalog i jamstvo; nagodba traži uzajamno popuštanje.</li>
</ul>`
    }
  },

  prestanakZastara: {
    id: "e16ct0",
    name: "Prestanak obveza i zastara",
    icon: "fa-hourglass-end",
    color: "#92400e",
    flashcards: [
      { id: "e16c01", question: "Kako prestaje obveza (čl. 160.)?", answer: "Suglasnošću volja sudionika, ispunjenjem i u drugim zakonom određenim slučajevima. Prestankom glavne obveze gase se jamstvo, zalog i druga sporedna prava.", explanation: "Sporedna prava slijede sudbinu glavne obveze (akcesornost). Ostali načini: prijeboj, otpust duga, sjedinjenje, nemogućnost, protek vremena, otkaz, smrt, zastara." },
      { id: "e16c02", question: "Tko može ispuniti obvezu i kome se ispunjava (čl. 161.–165.)?", answer: "Dužnik ili treća osoba; vjerovnik mora primiti od osobe s pravnim interesom i protiv dužnikove volje. Ispunjava se vjerovniku ili ovlaštenoj osobi; poslovno nesposobnom samo ako mu je korisno.", explanation: "Ispunjenje trećem pravovaljano je i ako ga je vjerovnik naknadno odobrio ili se njime koristio (čl. 164. st. 2.)." },
      { id: "e16c03", question: "Što je zamjena ispunjenja (čl. 167.)?", answer: "Obveza prestaje ako vjerovnik u sporazumu s dužnikom primi nešto drugo umjesto dugovanog. Dužnik odgovara kao prodavatelj za materijalne i pravne nedostatke te stvari.", explanation: "Bez sporazuma dužnik ne može ispuniti drugim, niti vjerovnik zahtijevati drugo (čl. 166. st. 1.). Kod predaje radi prodaje obveza prestaje tek naplatom (čl. 168.)." },
      { id: "e16c04", question: "Je li vjerovnik dužan primiti djelomično ispunjenje i kakve stvari duguje dužnik (čl. 169. i 170.)?", answer: "U pravilu nije, ali novčanu obvezu mora primiti djelomično osim uz poseban interes. Rodne stvari moraju biti barem srednje kakvoće, a uz poznatu namjenu odgovarajuće.", explanation: "Narav obveze može nalagati drukčije; vjerovnik ne može biti prisiljen na dijelove dugovane stvari." },
      { id: "e16c05", question: "Kad dužnik dolazi u zakašnjenje (čl. 183.)?", answer: "Kad ne ispuni u roku određenom za ispunjenje. Ako rok nije određen, kad ga vjerovnik pozove, usmeno ili pisano, opomenom ili započinjanjem postupka za ispunjenje.", explanation: "Zakašnjenje je pretpostavka za zatezne kamate i za strožu odgovornost dužnika za slučajnu propast (čl. 342.)." },
      { id: "e16c06", question: "Kad vjerovnik dolazi u zakašnjenje i s kojim učinkom (čl. 184. i 185.)?", answer: "Kad bez osnovanog razloga odbije primiti ispunjenje ili ga spriječi. Prestaje dužnikovo zakašnjenje i kamate, a na vjerovnika prelazi rizik slučajne propasti stvari.", explanation: "Vjerovnik u zakašnjenju naknađuje štetu i troškove čuvanja stvari; ne kasni ako dužnik nije mogao ispuniti." },
      { id: "e16c07", question: "Što je polaganje i kakav učinak ima (čl. 186. i 190.)?", answer: "Dužnik može položiti dugovanu stvar kod suda kad je vjerovnik u zakašnjenju ili nepoznat. Polaganjem se oslobađa obveze, prestaje zakašnjenje i kamate, a rizik prelazi na vjerovnika.", explanation: "Ako dužnik uzme položenu stvar natrag, smatra se da polaganja nije bilo, a sudužnici i jamci ostaju u obvezi (čl. 190. st. 5.)." },
      { id: "e16c08", question: "Koje su pretpostavke prijeboja i kako nastaje (čl. 195. i 196.)?", answer: "Obje tražbine glase na novac ili zamjenljive stvari istog roda i kakvoće i obje su dospjele. Prijeboj nastaje izjavom o prijeboju, a učinak se računa od ispunjenja pretpostavki.", explanation: "Prijeboj ne nastaje po samom zakonu čim se ispune pretpostavke, nego tek izjavom (čl. 196. st. 1.)." },
      { id: "e16c09", question: "Što se ne može prebiti (čl. 200.)?", answer: "Tražbina koja se ne može zaplijeniti, stvari dane na čuvanje ili bespravno zadržane, naknada štete namjerno prouzročene, štete zbog oštećenja zdravlja ili smrti, te zakonsko uzdržavanje.", explanation: "Prijeboj je isključen i kad je dužnikova tražbina dospjela tek nakon zabrane na vjerovnikovu tražbinu (čl. 201.)." },
      { id: "e16c10", question: "Što je otpust duga i kako djeluje na jamca (čl. 203. i 205.)?", answer: "Obveza prestaje kad vjerovnik izjavi da neće tražiti ispunjenje, a dužnik se suglasi. Otpust glavnom dužniku oslobađa jamca; otpust jamcu ne oslobađa glavnog dužnika.", explanation: "Za otpust nije potrebna forma posla iz kojeg je obveza nastala (čl. 203. st. 2.). Opći otpust ne obuhvaća tražbine za koje vjerovnik nije znao (čl. 206.)." },
      { id: "e16c11", question: "Što je nemogućnost ispunjenja kao razlog prestanka (čl. 208.–210.)?", answer: "Obveza prestaje kad ispunjenje postane nemoguće zbog okolnosti za koje dužnik ne odgovara; teret dokaza je na dužniku. Rodna obveza ne prestaje propašću dužnikovih zaliha.", explanation: "Dužnik je dužan ustupiti vjerovniku pravo prema trećoj osobi odgovornoj za nemogućnost (čl. 210.)." },
      { id: "e16c12", question: "Kako prestaju trajni odnosi (sjedinjenje, protek vremena, otkaz, smrt; čl. 207., 211.–213.)?", answer: "Sjedinjenjem kad vjerovnik i dužnik postanu ista osoba; istekom roka; otkazom kad trajanje nije određeno; smrću samo ako je odnos vezan uz osobna svojstva.", explanation: "Otkaz se može dati u svako doba, samo ne u nevrijeme, i mora biti dostavljen drugoj strani (čl. 212.)." },
      { id: "e16c13", question: "Što je zastara i kada počinje teći (čl. 214.–216.)?", answer: "Zastarom prestaje pravo zahtijevati ispunjenje; sud ne pazi na nju po službenoj dužnosti. Teče od prvog dana nakon što je vjerovnik mogao zahtijevati ispunjenje, a nastupa istekom zadnjeg dana roka.", explanation: "Kod obveze propuštanja zastara teče od prvog dana nakon postupanja protivno obvezi (čl. 215. st. 2.). Računa se i vrijeme dužnikovih prednika (čl. 217.)." },
      { id: "e16c14", question: "Što se ne smije ugovarati o zastari (čl. 218. i 219.)?", answer: "Pravnim poslom se ne smije odrediti dulje ni kraće vrijeme zastare od zakonskog, niti da zastara neće teći neko vrijeme. Dužnik se ne može odreći zastare prije proteka vremena.", explanation: "Odricanje je moguće tek nakon proteka roka zastare; prije toga je bez učinka." },
      { id: "e16c15", question: "Koji je učinak zastarjele obveze (čl. 220.–223.)?", answer: "Dužnik koji ispuni zastarjelu obvezu ne može tražiti povrat. Pisano priznanje i davanje osiguranja smatraju se odricanjem od zastare. Zastarom glavne tražbine zastarijevaju i sporedne.", explanation: "Osigurani vjerovnik može se i nakon zastare namiriti iz opterećene stvari ako je drži ili je upisan u javnoj knjizi; kamate ne (čl. 222.)." },
      { id: "e16c16", question: "Koji su opći rokovi zastare (čl. 225.–229.)?", answer: "Opći rok je pet godina. Tri godine: povremene tražbine (od dospjelosti svakog davanja), tražbine iz trgovačkih ugovora o prometu robe i usluga te zakupnina i najamnina.", explanation: "Pravo iz kojeg proistječu povremene tražbine zastarijeva za pet godina; pravo na zakonsko uzdržavanje ne zastarijeva (čl. 227.)." },
      { id: "e16c17", question: "Koji su rokovi zastare za naknadu štete i posebne tražbine (čl. 230.–233.)?", answer: "Šteta: tri godine od saznanja za štetu i štetnika, najdulje pet od nastanka. Jedna godina: komunalne usluge za kućanstva. Pravomoćno utvrđene tražbine: deset godina.", explanation: "Šteta iz povrede ugovorne obveze zastarijeva u roku zastare te obveze; kod kaznenog djela vrijedi dulji rok zastare kaznenog progona." },
      { id: "e16c18", question: "Što je zastoj zastare (čl. 235.–239.)?", answer: "Zastara ne teče između bračnih drugova, roditelja i djece za trajanja roditeljskog prava, štićenika i skrbnika te za nesavladivih prepreka. Nakon prestanka uzroka nastavlja teći.", explanation: "Vrijeme prije zastoja računa se u rok. Prema poslovno nesposobnoj osobi zastara teče, ali tražbina bez zastupnika ne zastarijeva dok ne prođu dvije godine." },
      { id: "e16c19", question: "Što prekida zastaru i što je nakon prekida (čl. 240.–245.)?", answer: "Priznanje duga (i posredno: otplata, kamate, osiguranje) i tužba ili druga vjerovnikova radnja pred sudom. Poziv dužniku ne prekida. Nakon prekida zastara teče iznova.", explanation: "Vrijeme prije prekida ne računa se. Kod tužbe zastara teče iznova od okončanja spora; kod priznanja od priznanja. Ponovna tužba u roku od tri mjeseca čuva prekid (čl. 243.)." },
      { id: "e16c20", question: "Kakva je zastara obveze jamca i primatelja upute (čl. 126. i 134.)?", answer: "Zastarom obveze glavnog dužnika zastarijeva i jamčeva; ako je rok dulji od dvije godine, jamčeva zastara je dvije godine od dospjelosti (osim solidarnog jamca). Primatelj upute: godinu dana.", explanation: "Prekid zastare prema glavnom dužniku djeluje prema jamcu samo ako je nastao postupkom pred sudom protiv glavnog dužnika." }
    ],
    quiz: [
      { id: "e16q01", question: "Prestankom glavne obveze:", options: ["jamstvo i zalog opstaju do isteka zastare","gase se samo kamate i troškovi ispunjenja","gase se jamstvo, zalog i sporedna prava","sporedna prava prelaze na novog vjerovnika"], correct: 2 },
      { id: "e16q02", question: "Vjerovnik je novčanu obvezu dužan primiti i djelomično, osim ako:", options: ["je dužnik trgovac, a vjerovnik potrošač","ima poseban interes za odbijanje","dug nije dospio prije više od mjesec dana","mu dužnik ne pruži dodatno jamstvo za ostatak"], correct: 1 },
      { id: "e16q03", question: "Dužnik stvari određenih samo po rodu dužan je dati stvari:", options: ["barem srednje kakvoće","najbolje kakvoće koja se nalazi na tržištu","najniže kakvoće koja je još uporabljiva","iste kakvoće kao u prethodnim isporukama"], correct: 0 },
      { id: "e16q04", question: "Ako rok ispunjenja nije određen, dužnik dolazi u zakašnjenje:", options: ["prvog dana nakon nastanka obveze","istekom primjerenog roka koji odredi sud","nakon proteka tri mjeseca od dospijeća","kad ga vjerovnik pozove na ispunjenje"], correct: 3 },
      { id: "e16q05", question: "Dolaskom vjerovnika u zakašnjenje na njega prelazi:", options: ["rizik slučajne propasti stvari","trošak ispunjenja i dužnikove obveze","obveza plaćanja zateznih kamata dužniku","pravo na raskid ugovora bez naknadnog roka"], correct: 0 },
      { id: "e16q06", question: "Polaganjem dugovane stvari kod suda dužnik se oslobađa obveze:", options: ["tek kad vjerovnik izjavi da prima stvar","po isteku roka od godinu dana od polaganja","u trenutku polaganja","tek kad sud odobri obavijest vjerovniku"], correct: 2 },
      { id: "e16q07", question: "Prijeboj nastaje:", options: ["samim ispunjenjem pretpostavki, po zakonu","presudom suda o prijeboju","ugovorom svih sudionika obveznog odnosa","izjavom o prijeboju"], correct: 3 },
      { id: "e16q08", question: "Prijebojem ne može prestati tražbina:", options: ["iz trgovačkog ugovora o prodaji robe","štete zbog oštećenja zdravlja","zakupnine koja je dospjela prije godinu dana","naknade za isporučenu električnu energiju"], correct: 1 },
      { id: "e16q09", question: "Otpust duga glavnom dužniku u odnosu na jamca:", options: ["oslobađa i jamca","ne utječe na jamčevu obvezu","smanjuje jamčevu obvezu za polovicu","ostavlja jamca u obvezi do zastare"], correct: 0 },
      { id: "e16q10", question: "Ako se dužnik ne pozove na zastaru, sud:", options: ["na zastaru pazi po službenoj dužnosti","odbija tužbeni zahtjev vjerovnika","poziva dužnika da se o zastari očituje","se neće obazirati na zastaru"], correct: 3 },
      { id: "e16q11", question: "Ako zakonom nije određen drukčiji rok, tražbine zastarijevaju za:", options: ["tri godine od dospjelosti","deset godina od nastanka tražbine","pet godina","jednu godinu od dospjelosti"], correct: 2 },
      { id: "e16q12", question: "Tražbina naknade (izvanugovorne) štete zastarijeva za tri godine od saznanja za štetu i štetnika, a u svakom slučaju za:", options: ["deset godina od nastanka štete","pet godina od nastanka štete","dvadeset godina od saznanja za štetu","tri godine od podnošenja tužbe"], correct: 1 },
      { id: "e16q13", question: "Zastara se prekida:", options: ["priznanjem duga od strane dužnika","pisanim pozivom vjerovnika dužniku da ispuni obvezu","smrću dužnika ili vjerovnika","otvaranjem stečajnog postupka nad jamcem"], correct: 0 },
      { id: "e16q14", question: "Tražbine utvrđene pravomoćnom sudskom odlukom zastarijevaju za:", options: ["pet godina","tri godine","deset godina","dvadeset godina"], correct: 2 }
    ],
    fillBlanks: [
      { id: "e16f01", sentence: "Obveza prestaje kad njezino ispunjenje postane nemoguće zbog okolnosti za koje dužnik ne _______.", answer: "odgovara", hint: "Teret dokaza tih okolnosti je na dužniku (čl. 208.)." },
      { id: "e16f02", sentence: "Prijeboj ne nastaje po samom zakonu, nego tek _______ o prijeboju.", answer: "izjavom", hint: "Jednostrana očitovana volja (čl. 196.)." },
      { id: "e16f03", sentence: "Dolaskom vjerovnika u zakašnjenje prestaju teći _______.", answer: "kamate", hint: "Dodatak glavnici (čl. 185. st. 2.)." },
      { id: "e16f04", sentence: "Zastarom prestaje pravo zahtijevati _______ obveze.", answer: "ispunjenje", hint: "Čl. 214. st. 1." },
      { id: "e16f05", sentence: "Pisano priznanje zastarjele obveze smatra se _______ od zastare.", answer: "odricanjem", hint: "Dužnik se tako lišava prigovora (čl. 220.)." },
      { id: "e16f06", sentence: "Nakon prekida zastara počinje teći _______.", answer: "iznova", hint: "Prethodno proteklo vrijeme se ne računa (čl. 245.)." },
      { id: "e16f07", sentence: "Zastara ne teče između bračnih drugova, a ni između roditelja i djece dok traje roditeljsko _______.", answer: "pravo", hint: "Čl. 235. t. 2." },
      { id: "e16f08", sentence: "Dužnik koji je ispunio zastarjelu obvezu nema pravo zahtijevati _______ danog, čak i ako nije znao za zastaru.", answer: "povrat", hint: "Vraćanje onoga što je platio (čl. 221.)." }
    ],
    learn: {
      id: "e16l01",
      title: "Prestanak obveza i zastara",
      content: `<h3>Opće pravilo (čl. 160.)</h3>
<p>Obveza prestaje <strong>suglasnošću volja sudionika</strong>, <strong>ispunjenjem</strong> i u drugim zakonom određenim slučajevima. Prestankom glavne obveze gase se <strong>jamstvo, zalog i druga sporedna prava</strong>. Ostali načini prestanka uređeni su dalje: prijeboj, otpust duga, sjedinjenje, nemogućnost ispunjenja, protek vremena i otkaz, smrt, te zastara.</p>

<h3>Ispunjenje — opća pravila (čl. 161.–182.)</h3>
<p><strong>Tko ispunjava (čl. 161.–163.).</strong> Obvezu može ispuniti i <em>treća osoba</em>. Vjerovnik mora primiti ispunjenje od svake osobe s <strong>pravnim interesom</strong> da obveza bude ispunjena, čak i kad se dužnik protivi; od trećeg uz dužnikovu suglasnost, osim kad dužnik treba ispuniti osobno. I poslovno nesposoban dužnik može pravovaljano ispuniti nesumnjivu i dospjelu obvezu, no ispunjenje se može osporavati ako je platio zastarjeli dug ili dug iz igre ili oklade. Troškove ispunjenja snosi dužnik, ako ih nije prouzročio vjerovnik.</p>
<p><strong>Kome se ispunjava (čl. 164.–165.).</strong> Vjerovniku ili osobi određenoj zakonom, sudskom odlukom, ugovorom ili onoj koju odredi vjerovnik. Ispunjenje trećoj osobi pravovaljano je ako ga je vjerovnik naknadno odobrio ili se njime koristio. Ispunjenje poslovno nesposobnom vjerovniku oslobađa dužnika samo ako je bilo korisno za vjerovnika ili se predmet još nalazi kod njega.</p>
<p><strong>Predmet ispunjenja (čl. 166.–170.).</strong></p>
<ul>
  <li><strong>Sadržaj obveze (čl. 166.):</strong> dužnik ne može ispuniti nečim drugim, niti vjerovnik zahtijevati nešto drugo; ako predana stvar nije dugovana, vjerovnik je može vratiti.</li>
  <li><strong>Zamjena ispunjenja (čl. 167.):</strong> obveza prestaje ako vjerovnik u sporazumu s dužnikom primi nešto drugo; dužnik odgovara kao prodavatelj za materijalne i pravne nedostatke.</li>
  <li><strong>Predaja radi prodaje (čl. 168.):</strong> obveza prestaje tek kad se vjerovnik naplati iz postignutog iznosa.</li>
  <li><strong>Djelomično ispunjenje (čl. 169.):</strong> vjerovnik ga u pravilu nije dužan primiti; <em>novčanu</em> obvezu mora primiti djelomično osim ako ima poseban interes odbiti.</li>
  <li><strong>Rodne stvari (čl. 170.):</strong> barem srednje kakvoće, a uz poznatu namjenu odgovarajuće kakvoće.</li>
</ul>
<p><strong>Uračunavanje (čl. 171.–172.).</strong> Kad postoji više istorodnih obveza, a ispunjenje ne pokriva sve, redoslijed određuje sporazum, inače dužnik najkasnije pri ispunjenju; bez izjave namiruju se po redu dospijeća, a kad su sve istodobno dospjele, prvo one najmanje osigurane. Uz glavnicu, kamate i troškove: <strong>prvo troškovi, zatim kamate, napokon glavnica</strong>.</p>
<p><strong>Vrijeme i mjesto (čl. 173.–179.).</strong> Rok određuje ugovor, inače zakon; ako nije određen, vjerovnik može zahtijevati odmah ispunjenje, a dužnik od vjerovnika odmah primiti. Kad je rok ugovoren <em>isključivo u dužnikovu interesu</em>, dužnik smije ispuniti i prije roka (uz obavijest), a inače vjerovnik može odbiti ranije ispunjenje ili ga primiti i zadržati pravo na naknadu štete (čl. 175.). Mjesto ispunjenja određuje pravni posao ili zakon; inače sjedište odnosno prebivalište dužnika u času nastanka obveze (čl. 178.). <strong>Novčane obveze</strong> ispunjavaju se u mjestu vjerovnikova sjedišta odnosno prebivališta (čl. 179.).</p>
<p><strong>Priznanica (čl. 180.–182.).</strong> Tko ispuni, ima pravo na priznanicu o trošku vjerovnika. Priznanica o isplaćenoj glavnici stvara predmnjevu da su plaćene i kamate i troškovi. Kad potpuno ispuni, dužnik može zahtijevati vraćanje obveznice ili ispravu o prestanku obveze s ovjerovljenim potpisom.</p>

<h3>Zakašnjenje (čl. 183.–185.)</h3>
<p><strong>Dužnik</strong> dolazi u zakašnjenje kad ne ispuni u roku određenom za ispunjenje; ako rok nije određen, kad ga vjerovnik pozove usmeno ili pisano, izvansudskom opomenom ili započinjanjem postupka radi ispunjenja (čl. 183.).</p>
<p><strong>Vjerovnik</strong> dolazi u zakašnjenje ako bez osnovanog razloga odbije primiti ispunjenje ili ga spriječi, ili ako je spreman primiti ispunjenje istodobne obveze, a ne nudi svoje (čl. 184.). Ne kasni ako dokaže da dužnik u to vrijeme nije mogao ispuniti. <strong>Učinci (čl. 185.):</strong> prestaje zakašnjenje dužnika, na vjerovnika prelazi <em>rizik slučajne propasti ili oštećenja stvari</em>, prestaju teći kamate, a vjerovnik naknađuje dužniku štetu i troškove daljnjeg čuvanja.</p>

<h3>Polaganje i prodaja dugovane stvari (čl. 186.–194.)</h3>
<p>Dužnik može položiti dugovanu stvar kod suda ili zakonom ovlaštene osobe kad je vjerovnik u zakašnjenju ili nepoznat, ili je neizvjesno tko je ili gdje je vjerovnik, ili je poslovno nesposoban bez zastupnika. Isto pravo imaju treće osobe s pravnim interesom. Dužnik obavještava vjerovnika (čl. 186.). Stvar koja se ne može čuvati u sudskom pologu predaje se osobi koju odredi sud; kod trgovačkog ugovora predaja javnom skladištu ima učinak polaganja (čl. 188.).</p>
<p><strong>Učinak (čl. 190.):</strong> dužnik se <em>oslobađa u trenutku polaganja</em>; prestaju zakašnjenje i kamate; rizik slučajne propasti prelazi na vjerovnika. Ako dužnik uzme stvar natrag (čl. 189.), smatra se da polaganja nije bilo, a sudužnici i jamci ostaju u obvezi. Troškove pravovaljanog i neopozvanog polaganja snosi vjerovnik ako prelaze troškove ispunjenja koje bi snosio dužnik (čl. 191.). Stvar nepodobna za čuvanje ili s nerazmjernim troškovima čuvanja dužnik može prodati i položiti iznos (čl. 192.).</p>

<h3>Prijeboj (kompenzacija) — čl. 195.–202.</h3>
<ul>
  <li><strong>Pretpostavke (čl. 195.):</strong> obje tražbine glase na novac ili druge zamjenljive stvari istog roda i kakvoće i <strong>obje su dospjele</strong>.</li>
  <li><strong>Izjava (čl. 196.):</strong> prijeboj nastaje tek izjavom o prijeboju, a učinak se računa od trenutka kad su se ispunile pretpostavke.</li>
  <li><strong>Uzajamnost (čl. 197.):</strong> dužnik ne može prebiti ono što duguje vjerovniku s onim što vjerovnik duguje njegovu jamcu; jamac može prebiti dužnikove obveze s dužnikovom tražbinom.</li>
  <li><strong>Zastarjela tražbina (čl. 198.):</strong> dug se može prebiti sa zastarjelom tražbinom samo ako nije bila zastarjela kad su se stekle pretpostavke prijeboja.</li>
  <li><strong>Ustupljena tražbina (čl. 199.):</strong> dužnik može primatelju prebiti tražbine koje je mogao prebiti ustupitelju do obavijesti o ustupu.</li>
  <li><strong>Isključen (čl. 200.)</strong> za: tražbinu koja se ne može zaplijeniti; stvari dane na čuvanje ili posudbu ili bespravno zadržane; tražbinu nastalu namjernim prouzročenjem štete; naknadu štete zbog oštećenja zdravlja ili smrti; zakonsko uzdržavanje.</li>
  <li><strong>Zabrana (čl. 201.):</strong> nema prijeboja ako je dužnikova tražbina dospjela tek nakon što je netko treći stavio zabranu na vjerovnikovu tražbinu.</li>
</ul>

<h3>Otpust duga, sjedinjenje, nemogućnost, protek vremena, otkaz, smrt</h3>
<ul>
  <li><strong>Otpust duga (čl. 203.–206.):</strong> obveza prestaje kad vjerovnik izjavi da neće zahtijevati ispunjenje, a dužnik se suglasi; forma posla iz kojeg je obveza nastala nije potrebna. Vraćanje zaloga ne znači otpust. Otpust glavnom dužniku oslobađa jamca; otpust jamcu ne oslobađa glavnog dužnika, a oslobođenjem jednog jamca ostali ostaju u obvezi umanjeno za njegov dio. Opći otpust ne obuhvaća tražbine za koje vjerovnik nije znao.</li>
  <li><strong>Sjedinjenje (čl. 207.):</strong> obveza prestaje kad ista osoba postane vjerovnik i dužnik. Ako jamac postane vjerovnik, obveza glavnog dužnika ne prestaje; obveza upisana u javnoj knjizi prestaje tek brisanjem.</li>
  <li><strong>Nemogućnost ispunjenja (čl. 208.–210.):</strong> obveza prestaje ako je ispunjenje postalo nemoguće zbog okolnosti za koje dužnik ne odgovara; dužnik dokazuje te okolnosti. Obveza davanja stvari po rodu ne prestaje propašću svega što dužnik ima, osim kad se stvari imaju uzeti iz određene mase pa propadne cijela masa. Dužnik oslobođen obveze ustupa vjerovniku pravo prema trećoj osobi odgovornoj za nemogućnost.</li>
  <li><strong>Protek vremena i otkaz (čl. 211.–212.):</strong> trajni odnos s određenim rokom prestaje istekom roka (osim ako se produljuje). Ako trajanje nije određeno, svaka ga strana može okončati <strong>otkazom</strong>: dostavlja se drugoj strani, daje se u svako doba samo ne u nevrijeme, a prestaje istekom otkaznog roka (ugovornog, zakonskog, običajnog ili primjerenog).</li>
  <li><strong>Smrt (čl. 213.):</strong> smrću dužnika ili vjerovnika obveza prestaje samo ako je nastala s obzirom na osobna svojstva ili osobne sposobnosti.</li>
</ul>

<h3>Zastara — opće odredbe (čl. 214.–224.)</h3>
<p><strong>Pojam (čl. 214.).</strong> Zastarom prestaje <em>pravo zahtijevati ispunjenje</em> obveze (ne i sama obveza kao prirodna obveza). Nastupa kad protekne zakonom određeno vrijeme u kojem je vjerovnik mogao zahtijevati ispunjenje. <strong>Sud se neće obazirati na zastaru ako se dužnik nije na nju pozvao</strong> — zastara je prigovor koji se ističe, ne razlog za koji sud pazi po službenoj dužnosti.</p>
<p><strong>Početak i nastup (čl. 215.–217.).</strong> Zastara počinje teći <em>prvog dana nakon dana</em> kad je vjerovnik imao pravo zahtijevati ispunjenje; kod obveze na propuštanje ili trpljenje prvog dana nakon što je dužnik postupio protivno obvezi. Nastupa istekom <em>posljednjeg dana</em> zakonskog vremena. U vrijeme zastare računa se i vrijeme proteklo u korist dužnikovih prednika.</p>
<p><strong>Zabrane i odricanje (čl. 218.–219.).</strong> Pravnim poslom se ne smije odrediti ni dulje ni kraće vrijeme zastare od zakonskog, niti da zastara neće teći neko vrijeme. Dužnik se <strong>ne može odreći zastare prije proteka</strong> roka.</p>
<p><strong>Posljedice zastare (čl. 220.–224.).</strong></p>
<ul>
  <li><strong>Pisano priznanje</strong> zastarjele obveze i <strong>davanje zaloga ili drugog osiguranja</strong> smatraju se odricanjem od zastare (čl. 220.).</li>
  <li>Dužnik koji ispuni zastarjelu obvezu <strong>nema pravo na povrat</strong>, čak i ako nije znao da je zastarjela (čl. 221.).</li>
  <li>Vjerovnik osiguran zalogom ili hipotekom može se i po zastari namiriti iz opterećene stvari, ako je drži ili je njegovo pravo upisano; ne i za zastarjele kamate i druga povremena davanja (čl. 222.).</li>
  <li>Zastarom glavne tražbine zastarijevaju i <strong>sporedne</strong> (kamate, plodovi, troškovi, ugovorna kazna) — čl. 223.</li>
  <li>Pravila o zastari ne primjenjuju se na zakonske rokove za podnošenje tužbe ili izvršenje radnje pod prijetnjom gubitka prava, tzv. prekluzivne rokove (čl. 224.).</li>
</ul>

<h3>Rokovi zastare (čl. 225.–234.)</h3>
<table>
  <thead><tr><th>Rok</th><th>Tražbine</th><th>Članak</th></tr></thead>
  <tbody>
    <tr><td><strong>5 godina</strong></td><td>opći rok, ako zakon ne određuje drugi</td><td>225.</td></tr>
    <tr><td><strong>3 godine</strong></td><td>povremena davanja (od dospjelosti svakog davanja), anuiteti; ne i obroci i djelomična ispunjenja</td><td>226.</td></tr>
    <tr><td><strong>5 godina</strong></td><td>pravo iz kojeg proistječu povremene tražbine (od dospjelosti najstarije neispunjene); zakonsko pravo na uzdržavanje ne zastarijeva</td><td>227.</td></tr>
    <tr><td><strong>3 godine</strong></td><td>međusobne tražbine iz trgovačkih ugovora o prometu robe i usluga (zasebno za svaku isporuku); zakupnina i najamnina</td><td>228., 229.</td></tr>
    <tr><td><strong>3 / 5 godina</strong></td><td>naknada štete: 3 godine od saznanja za štetu i štetnika, a u svakom slučaju 5 godina od nastanka štete; šteta iz povrede ugovorne obveze zastarijeva kao ta obveza</td><td>230.</td></tr>
    <tr><td>rok kaznenog progona</td><td>šteta prouzročena kaznenim djelom, ako je za progon predviđen dulji rok</td><td>231.</td></tr>
    <tr><td><strong>1 godina</strong></td><td>energija, plin, voda, čistoća za kućanstva; radiopostaja i radiotelevizija; poštanske i telefonske usluge naplaćive u kratkim rokovima; pretplata na povremene tiskovine</td><td>232.</td></tr>
    <tr><td><strong>10 godina</strong></td><td>tražbine utvrđene pravomoćnom odlukom, odlukom drugog nadležnog tijela, nagodbom pred sudom ili javnobilježničkim aktom (budući povremeni dijelovi ostaju pod kratkim rokom)</td><td>233.</td></tr>
    <tr><td>5 / 3 godine</td><td>osiguranje: tražbine ugovaratelja iz osiguranja života 5, ostale 3 godine; tražbine osiguratelja 3 godine</td><td>234.</td></tr>
  </tbody>
</table>

<h3>Zastoj zastare (čl. 235.–239.)</h3>
<p>Kod <strong>zastoja</strong> zastara ne teče dok traje uzrok, a nakon prestanka uzroka nastavlja teći; vrijeme prije zastoja računa se u rok (čl. 238.).</p>
<ul>
  <li>Ne teče <strong>između bračnih drugova</strong>, roditelja i djece dok traje roditeljsko pravo, štićenika i skrbnika, te između osoba u izvanbračnoj zajednici dok ona traje (čl. 235.).</li>
  <li>Ne teče za tražbine osoba na vojnoj dužnosti za vrijeme mobilizacije ili rata te za tražbine osoba zaposlenih u tuđem kućanstvu prema poslodavcu dok traje odnos (čl. 236.).</li>
  <li>Ne teče dok je vjerovniku <strong>nesavladivim preprekama</strong> onemogućeno sudskim putem zahtijevati ispunjenje (čl. 237.).</li>
  <li><strong>Poslovno nesposobne osobe (čl. 239.):</strong> zastara teče i prema maloljetniku i drugoj poslovno nesposobnoj osobi, no tražbina one koja nema zastupnika ne može zastarjeti dok ne prođu <em>dvije godine</em> od poslovne sposobnosti ili dobivanja zastupnika.</li>
</ul>

<h3>Prekid zastare (čl. 240.–246.)</h3>
<p>Kod <strong>prekida</strong> proteklo vrijeme se briše i zastara počinje teći iznova (čl. 245.). Razlozi:</p>
<ul>
  <li><strong>Priznanje duga</strong> (čl. 240.) — izjavom, ali i posredno: otplatom, plaćanjem kamata, davanjem osiguranja.</li>
  <li><strong>Podnošenje tužbe</strong> i svaka vjerovnikova radnja pred sudom ili drugim tijelom radi utvrđivanja, osiguranja ili ostvarenja tražbine (čl. 241.).</li>
  <li>Prekid se smatra nenastalim ako vjerovnik odustane od tužbe ili je tužba odbačena odnosno odbijena (čl. 242.). Ako je tužba odbačena zbog nenadležnosti, a vjerovnik ponovno tuži u roku od <strong>tri mjeseca</strong> od pravomoćnosti odluke, prekid vrijedi od prve tužbe (čl. 243.).</li>
  <li><strong>Nije prekid:</strong> pisani ili usmeni poziv dužniku da ispuni obvezu (čl. 244.).</li>
</ul>
<p><strong>Od kada teče iznova (čl. 245.):</strong> kod priznanja od priznanja; kod tužbe, pozivanja u zaštitu, isticanja prijeboja u sporu i prijave u drugom postupku od okončanja spora; kod prijave u stečaju od okončanja stečaja; isto kod zahtjeva za ovrhu ili osiguranje. Nova zastara traje onoliko koliko je zakonom određeno za prekinutu. Ako je prekid nastao priznanjem, a stranke su sporazumno izvršile <strong>obnovu</strong>, nova tražbina zastarijeva u roku određenom za njezinu zastaru (čl. 246.).</p>

<h3>Zastara i jamac, uputa</h3>
<p>Zastarom obveze glavnog dužnika zastarijeva i obveza jamca; ako je rok zastare glavne obveze dulji od dvije godine, jamčeva obveza zastarijeva dvije godine nakon dospjelosti, osim kad jamac odgovara solidarno (čl. 126.). Pravo primatelja upute da traži ispunjenje od upućenika zastarijeva za godinu dana (čl. 134.).</p>

<h3>Što zapamtiti</h3>
<ul>
  <li>Prijeboj traži <em>izjavu</em>, dospjele tražbine istovrsnog predmeta, a isključen je kod štete zbog oštećenja zdravlja i namjerne štete.</li>
  <li>Polaganje oslobađa dužnika u trenutku polaganja; zakašnjenje vjerovnika prebacuje rizik na njega.</li>
  <li>Zastara: sud je ne primjenjuje po službenoj dužnosti, ne smije se ugovarati, odricanje prije roka je bez učinka, plaćanje zastarjelog nije povratljivo.</li>
  <li>Rokovi: 5 opći; 3 povremene, trgovački ugovori, najam i šteta (subjektivni); 5 objektivni za štetu; 1 komunalne usluge; 10 pravomoćne tražbine.</li>
  <li>Prekid = priznanje ili tužba, zastara teče iznova; zastoj = zastara miruje pa nastavlja.</li>
</ul>`
    }
  }
};

if (typeof window !== 'undefined') window.ogpPfriM1 = ogpPfriM1;
if (typeof module !== 'undefined' && module.exports) module.exports = ogpPfriM1;
