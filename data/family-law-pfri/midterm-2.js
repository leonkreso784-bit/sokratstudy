// Obiteljsko pravo (PFRI) — Gradivo završnog ispita
// Granica iz izvedbenog plana 2026./27.: tematske cjeline 6–9 (roditelji i djeca, posvojenje, skrbništvo, uzdržavanje).
// Plan i izvori: docs/subjects/FAMILY_LAW_PLAN.md

const obzPfriM2 = {
  roditeljskaSkrb: {
    id: "obb01cat",
    name: "Prava djeteta i roditeljska skrb",
    icon: "fa-children",
    color: "#be123c",
    flashcards: [
      {"id":"obb01c01","question":"Što čini roditeljsku skrb (čl. 91. ObZ-a)?","answer":"Odgovornosti, dužnosti i prava roditelja radi zaštite i promicanja djetetovih osobnih i imovinskih prava te dobrobiti.","explanation":"Ostvaruje se u skladu s djetetovim razvojnim potrebama i mogućnostima; o sadržajima se roditelji dogovaraju i s djetetom."},
      {"id":"obb01c02","question":"Može li se roditelj odreći prava na roditeljsku skrb?","answer":"Ne. Roditelj se ne može odreći prava na roditeljsku skrb (čl. 91. st. 2.).","explanation":"Skrb je istodobno dužnost, pa nije raspoloživa; zato ni posvojenje nije „odricanje“, nego prestanak skrbi posvojenjem."},
      {"id":"obb01c03","question":"Što ulazi u temeljni sadržaj roditeljske skrbi (čl. 92.)?","answer":"Zaštita osobnih prava djeteta (zdravlje, odgoj i obrazovanje, osobni odnosi, mjesto stanovanja), upravljanje imovinom i zastupanje.","explanation":"Četiri osobna prava: zdravlje, razvoj, njega i zaštita; odgoj i obrazovanje; osobni odnosi; određivanje mjesta stanovanja."},
      {"id":"obb01c04","question":"Kada dijete samostalno sklapa pravne poslove (čl. 85.)?","answer":"Od 15. godine, ako zarađuje: do visine zarade i uz uvjet da ne ugrožava svoje uzdržavanje.","explanation":"Ako posao bitno utječe na osobna i imovinska prava djeteta, potrebna je suglasnost roditelja ili drugog zakonskog zastupnika."},
      {"id":"obb01c05","question":"Od koje dobi dijete samostalno pokreće postupke pred nadležnim tijelima (čl. 87.)?","answer":"Od navršenih 14 godina, u vezi s ostvarivanjem svojih prava i interesa (čl. 359. ObZ-a).","explanation":"Dijete ima pravo i na posebnog skrbnika (čl. 240.); u postupku iznosi činjenice, predlaže dokaze i podnosi pravne lijekove."},
      {"id":"obb01c06","question":"Tko i kada može samostalno dati informirani pristanak na medicinski postupak (čl. 88.)?","answer":"Dijete s navršenih 16 godina, ako je prema ocjeni doktora medicine dovoljno zrelo za odluku.","explanation":"Kod postupka s rizikom teških posljedica uz njega je potrebna i suglasnost roditelja; spor rješava sud u izvanparničnom postupku."},
      {"id":"obb01c07","question":"Što roditelji moraju zabraniti djetetu mlađem od 16 godina (čl. 93.)?","answer":"Noćne izlaske bez svoje pratnje ili pratnje druge odrasle osobe u koju imaju povjerenje; noć je od 23 do 5 sati.","explanation":"Dijete predškolske dobi ne smije ostati bez nadzora osobe starije od 16 godina."},
      {"id":"obb01c08","question":"Kako roditelji upravljaju imovinom djeteta (čl. 97.)?","answer":"S pažnjom odgovornog roditelja, tako da je očuvaju i po mogućnosti uvećaju; prihodi samo za uzdržavanje djeteta.","explanation":"Imovina se smije otuđiti samo ako roditelji nemaju dovoljno vlastitih sredstava za uzdržavanje, liječenje ili obrazovanje djeteta."},
      {"id":"obb01c09","question":"Koja su bitna osobna prava djeteta iz čl. 100. ObZ-a?","answer":"Promjena osobnog imena, promjena prebivališta ili boravišta te izbor ili promjena vjerske pripadnosti.","explanation":"Zastupanje je valjano uz pisanu suglasnost drugog roditelja koji ima pravo zastupati dijete."},
      {"id":"obb01c10","question":"Što je potrebno za zastupanje u vezi s vrjednijom imovinom djeteta (čl. 101.)?","answer":"Pisana suglasnost drugog roditelja koji ostvaruje roditeljsku skrb i odobrenje suda u izvanparničnom postupku.","explanation":"Primjeri: otuđenje nekretnina, raspolaganje dionicama i poslovnim udjelima, raspolaganje nasljedstvom, darovi s teretom."},
      {"id":"obb01c11","question":"Kako se ostvaruje zajednička roditeljska skrb (čl. 104.)?","answer":"Roditelji je ostvaruju ravnopravno, zajednički i sporazumno; ako trajno ne žive zajedno, sporazumno uređuju planom.","explanation":"Zajednička skrb može biti uređena i odlukom suda koja se temelji na sporazumu o svim pitanjima iz plana."},
      {"id":"obb01c12","question":"Što je plan o zajedničkoj roditeljskoj skrbi (čl. 106.)?","answer":"Pisani sporazum roditelja o načinu ostvarivanja zajedničke skrbi kad trajno ne žive u obiteljskoj zajednici.","explanation":"Obvezno uređuje: stanovanje djeteta, vrijeme s roditeljima, razmjenu informacija, uzdržavanje i rješavanje budućih sporova."},
      {"id":"obb01c13","question":"Kako plan o zajedničkoj roditeljskoj skrbi stječe svojstvo ovršne isprave (čl. 107.)?","answer":"Podnosi se sudu u izvanparničnom postupku radi provjere sadržaja i odobravanja.","explanation":"Plan se može mijenjati zbog dobi i zrelosti djeteta ili bitno promijenjenih okolnosti, opet uz odobrenje suda."},
      {"id":"obb01c14","question":"Kada jedan roditelj samostalno ostvaruje roditeljsku skrb (čl. 105.)?","answer":"Na temelju sudske odluke, ili bez nje ako je drugi roditelj umro ili proglašen umrlim, a skrb se prije ostvarivala zajednički.","explanation":"Roditelj koji se protivi zajedničkoj skrbi mora dokazati da ona nije za dobrobit djeteta."},
      {"id":"obb01c15","question":"Tko odlučuje o svakodnevnim odlukama o djetetu (čl. 110.)?","answer":"Roditelj kod kojeg se dijete trenutno nalazi, bez obzira na to ostvaruju li skrb zajednički ili samostalno.","explanation":"U hitnim slučajevima neposredne opasnosti svaki roditelj poduzima nužne radnje i odmah obavještava drugog."},
      {"id":"obb01c16","question":"Što ako se roditelji ne slažu o odluci bitnoj za dijete (čl. 109.)?","answer":"Sud u izvanparničnom postupku odlučuje koji će roditelj u toj stvari zastupati dijete.","explanation":"Za bitna osobna prava prije toga je obvezno savjetovanje (čl. 329.); učestalo pokretanje postupaka može dovesti do skrbi samo jednog roditelja."},
      {"id":"obb01c17","question":"Kada nastaje mirovanje roditeljske skrbi zbog pravnih zapreka (čl. 114.)?","answer":"Kad je roditelj maloljetan ili lišen poslovne sposobnosti u dijelu u kojem ne može ostvarivati skrb.","explanation":"Takav roditelj ne zastupa dijete, ali maloljetni roditelj iznimno može odrediti osobno ime djetetu."},
      {"id":"obb01c18","question":"Tko odlučuje o mirovanju skrbi zbog stvarnih zapreka i kada (čl. 115.)?","answer":"Sud u izvanparničnom postupku, ako je roditelj odsutan i nepoznatog boravišta ili dulje vrijeme spriječen.","explanation":"Prijedlog podnose dijete, roditelj ili Hrvatski zavod za socijalni rad; skrb tada ostvaruje drugi roditelj ili skrbnik."},
      {"id":"obb01c19","question":"Što se događa s roditeljskom skrbi kad roditelj umre (čl. 116.)?","answer":"Kod zajedničke skrbi drugi roditelj nastavlja sam; kod samostalne odlučuje sud; kad umru oba, dijete dobiva skrbnika.","explanation":"Roditelj može anticipiranom naredbom (oporuka ili javnobilježnička isprava) imenovati osobu koja bi se skrbila o djetetu."},
      {"id":"obb01c20","question":"Kada prestaje roditeljska skrb (čl. 117.)?","answer":"Kad dijete stekne potpunu poslovnu sposobnost, posvojenjem djeteta i smrću roditelja.","explanation":"Potpunu poslovnu sposobnost stječe se s 18 godina ili sklapanjem braka prije punoljetnosti."},
      {"id":"obb01c21","question":"Kada roditelj koji ne stanuje s djetetom nema pravo na osobne odnose (čl. 119.)?","answer":"Samo ako mu je to odlukom suda zabranjeno.","explanation":"Osobni odnosi pravo su i dužnost roditelja neovisno o tome ostvaruje li skrb; roditelj s kojim dijete stanuje mora ih omogućiti."},
      {"id":"obb01c22","question":"Kako se ostvaruju osobni odnosi pod nadzorom (čl. 124.)?","answer":"Uz stručnu osobu koju imenuje Hrvatski zavod za socijalni rad, privremeno do šest mjeseci, uz moguće produljenje.","explanation":"Mjeru određuje sud; stručna osoba jednom mjesečno dostavlja izvješće, a produljenje je moguće do šest, pa do dodatnih šest mjeseci."}
    ],
    quiz: [
      {"id":"obb01q01","question":"Dijete može samostalno pokrenuti postupke pred nadležnim tijelima u vezi sa svojim pravima kad navrši:","options":["12 godina","14 godina","15 godina","16 godina"],"correct":1},
      {"id":"obb01q02","question":"Roditeljska skrb prema čl. 91. ObZ-a može se roditelja:","options":["odreći pisanom izjavom pred javnim bilježnikom","odreći samo uz odobrenje suda","ne može se odreći","odreći uz suglasnost drugog roditelja"],"correct":2},
      {"id":"obb01q03","question":"Pisana suglasnost drugog roditelja potrebna je za zastupanje djeteta u vezi s:","options":["upisom djeteta u izvannastavnu aktivnost","izborom djetetove svakodnevne odjeće","dnevnim planom učenja i obroka","promjenom djetetova osobnog imena"],"correct":3},
      {"id":"obb01q04","question":"Uz pisanu suglasnost drugog roditelja, za zastupanje u vezi s vrjednijom imovinom djeteta potrebno je još i:","options":["odobrenje suda u izvanparničnom postupku","odobrenje Hrvatskog zavoda za socijalni rad","mišljenje javnog bilježnika","suglasnost posebnog skrbnika"],"correct":0},
      {"id":"obb01q05","question":"Noćnim izlaskom djeteta mlađeg od 16 godina smatra se vrijeme od:","options":["22 do 6 sati","23 do 5 sati","21 do 5 sati","24 do 6 sati"],"correct":1},
      {"id":"obb01q06","question":"Obvezan sadržaj plana o zajedničkoj roditeljskoj skrbi jest:","options":["raspodjela bračne stečevine roditelja","izbor djetetova budućeg zanimanja","visina uzdržavanja djeteta","imenovanje posebnog skrbnika za dijete"],"correct":2},
      {"id":"obb01q07","question":"Ako umre roditelj koji je samostalno ostvarivao roditeljsku skrb, o povjeravanju skrbi drugom roditelju odlučuje:","options":["Hrvatski zavod za socijalni rad","javni bilježnik","ministarstvo nadležno za socijalnu skrb","sud u izvanparničnom postupku"],"correct":3},
      {"id":"obb01q08","question":"Kad umru oba roditelja, dijete stavlja pod skrbništvo:","options":["Hrvatski zavod za socijalni rad","općinski sud","najbliži srodnik po izboru","ministarstvo nadležno za socijalnu skrb"],"correct":0},
      {"id":"obb01q09","question":"O mirovanju ostvarivanja roditeljske skrbi zbog stvarnih zapreka odlučuje:","options":["Hrvatski zavod za socijalni rad","sud u izvanparničnom postupku","skrbnik djeteta","drugi roditelj djeteta"],"correct":1},
      {"id":"obb01q10","question":"Ostvarivanje osobnih odnosa djeteta s roditeljem pod nadzorom određuje se privremeno, najčešće u trajanju do:","options":["30 dana","tri mjeseca","šest mjeseci","dvije godine"],"correct":2},
      {"id":"obb01q11","question":"Roditeljska skrb NE prestaje:","options":["posvojenjem djeteta","smrću roditelja","stjecanjem potpune poslovne sposobnosti djeteta","razvodom braka roditelja"],"correct":3},
      {"id":"obb01q12","question":"Stručnu osobu koja nadzire osobne odnose djeteta i roditelja rješenjem imenuje:","options":["Hrvatski zavod za socijalni rad","općinski sud","ministarstvo nadležno za socijalnu skrb","državni odvjetnik"],"correct":0},
      {"id":"obb01q13","question":"Dijete može samostalno dati informirani pristanak na medicinski postupak (uz ocjenu doktora o zrelosti) od navršenih:","options":["14 godina","15 godina","16 godina","18 godina"],"correct":2}
    ],
    fillBlanks: [
      {"id":"obb01f01","sentence":"Roditelj se ne može _______ prava na roditeljsku skrb.","answer":"odreći","hint":"Glagol: dobrovoljno se odustati od prava."},
      {"id":"obb01f02","sentence":"Dijete koje je navršilo _______ godina može samostalno pokrenuti postupke pred nadležnim tijelima.","answer":"četrnaest","hint":"Broj napisan riječju; manje od punoljetnosti."},
      {"id":"obb01f03","sentence":"Kako bi stekao svojstvo _______ isprave, plan o zajedničkoj roditeljskoj skrbi podnosi se sudu na odobrenje.","answer":"ovršne","hint":"Isprava na temelju koje se može provesti prisilno ostvarenje."},
      {"id":"obb01f04","sentence":"Roditelji ne smiju dijete predškolske dobi ostaviti bez nadzora osobe starije od _______ godina.","answer":"šesnaest","hint":"Broj napisan riječju."},
      {"id":"obb01f05","sentence":"Roditelj koji ne stanuje s djetetom nema pravo na osobne odnose jedino ako mu je to zabranjeno _______ odlukom.","answer":"sudskom","hint":"Ne odlukom tijela uprave."},
      {"id":"obb01f06","sentence":"Mirovanje roditeljske skrbi zbog _______ zapreka nastupa kad je roditelj maloljetan.","answer":"pravnih","hint":"Suprotno od stvarnih."},
      {"id":"obb01f07","sentence":"Pisanu suglasnost drugog roditelja traže promjena osobnog imena, prebivališta i _______ pripadnosti djeteta.","answer":"vjerske","hint":"Pridjev vezan uz vjeru, treće bitno osobno pravo."},
      {"id":"obb01f08","sentence":"Ako umru oba roditelja, dijete se stavlja pod _______.","answer":"skrbništvo","hint":"Oblik zaštite djeteta bez roditelja."}
    ],
    learn: {
      id: "obb01lrn",
      title: "Prava djeteta i roditeljska skrb",
      content: `<h3>Prava i dužnosti djeteta (čl. 84.–90. ObZ-a)</h3>
<p>Obiteljski zakon (dalje: ObZ) u drugom dijelu uređuje <strong>prava djeteta</strong> i <strong>pravni odnos roditelja i djeteta</strong>. Dijete ima pravo na skrb za život i zdravlje, na sigurnost i odgoj u obitelji, pravo živjeti sa svojim roditeljima, a ako roditelji žive razdvojeno, pravo na roditeljsku skrb obaju roditelja. (čl. 84.).</p>
<h4>Poslovna sposobnost i dobne granice</h4>
<table>
<thead><tr><th>Dob</th><th>Što dijete smije</th><th>Članak</th></tr></thead>
<tbody>
<tr><td>15 godina</td><td>ako zarađuje, samostalno sklapa poslove do visine zarade i raspolaže zaradom, ako ne ugrožava svoje uzdržavanje</td><td>85., 90.</td></tr>
<tr><td>14 godina</td><td>samostalno pokreće postupke pred nadležnim tijelima (čl. 359.)</td><td>87., 130.</td></tr>
<tr><td>16 godina</td><td>samostalno daje informirani pristanak na medicinski postupak ako je prema ocjeni doktora dovoljno zrelo; kod rizika teških posljedica uz pristanak treba i suglasnost roditelja</td><td>88.</td></tr>
<tr><td>18 godina</td><td>punoljetnost i potpuna poslovna sposobnost (ili brak prije punoljetnosti)</td><td>117.</td></tr>
</tbody>
</table>
<p>Ako pravne radnje djeteta od 15 godina <strong>bitno utječu na njegova osobna i imovinska prava</strong>, potrebna je suglasnost roditelja ili drugog zakonskog zastupnika (čl. 85. st. 2.). Roditelji moraju poštovati mišljenje djeteta u skladu s dobi i zrelošću (čl. 86.).</p>

<h3>Pojam i sadržaj roditeljske skrbi (čl. 91.–101.)</h3>
<p><strong>Roditeljsku skrb</strong> čine <em>odgovornosti, dužnosti i prava roditelja</em> radi zaštite i promicanja djetetovih osobnih i imovinskih prava te dobrobiti (čl. 91. st. 1.). <strong>Roditelj se ne može odreći prava na roditeljsku skrb</strong> (st. 2.). O pojedinačnim sadržajima roditelji razgovaraju i sporazumijevaju se s djetetom (st. 3.).</p>
<p>Sadržaj skrbi (čl. 92.) čine tri skupine: (1) zaštita <strong>osobnih prava djeteta</strong> na zdravlje, razvoj, njegu i zaštitu; odgoj i obrazovanje; ostvarivanje osobnih odnosa; određivanje mjesta stanovanja; (2) <strong>upravljanje imovinom</strong> djeteta; (3) <strong>zastupanje</strong> osobnih i imovinskih prava i interesa.</p>
<ul>
<li><strong>Zdravlje i zaštita (čl. 93.):</strong> roditelji skrbe o zdravlju, štite dijete od ponižavajućih postupaka i tjelesnog kažnjavanja drugih osoba; dijete predškolske dobi ne smije ostati bez nadzora osobe starije od 16 godina; djetetu mlađem od 16 godina moraju zabraniti noćne izlaske bez pratnje, a noć je od 23 do 5 sati.</li>
<li><strong>Odgoj i obrazovanje (čl. 94.):</strong> zabranjeno je tjelesno kažnjavanje i ponižavajuće postupanje; spor o obrazovanju rješava sud u izvanparničnom postupku.</li>
</ul>
<h4>Imovina djeteta</h4>
<p>Roditelji upravljaju imovinom <strong>s pažnjom odgovornog roditelja</strong>, tako da je očuvaju i po mogućnosti uvećaju. Prihodi se smiju koristiti <strong>samo za uzdržavanje djeteta</strong>. Imovina se smije otuđiti samo ako roditelji nemaju dovoljno vlastitih sredstava za uzdržavanje, liječenje ili obrazovanje djeteta, a sredstva se ne mogu osigurati drukčije (čl. 97.).</p>
<h4>Zastupanje</h4>
<p>Roditelji koji ostvaruju skrb zastupaju dijete <strong>sporazumno</strong>; smatra se da je jedan roditelj pristao da ga drugi zastupa bez izričite suglasnosti, osim kad se traži izričita pisana suglasnost (čl. 99.).</p>
<table>
<thead><tr><th>Vrsta zastupanja</th><th>Što je potrebno</th><th>Članak</th></tr></thead>
<tbody>
<tr><td>bitna osobna prava: promjena osobnog imena, prebivališta ili boravišta, izbor ili promjena vjerske pripadnosti</td><td>pisana suglasnost drugog roditelja; ako je ne može pribaviti, odlučuje sud u izvanparničnom postupku; za preseljenje je dovoljna suglasnost Hrvatskog zavoda za socijalni rad ako preseljenje bitno ne utječe na osobne odnose</td><td>100.</td></tr>
<tr><td>vrjednija imovina: nekretnine, pokretnine upisane u javne upisnike, dionice i udjeli, nasljedstvo, darovi s teretom</td><td>pisana suglasnost drugog roditelja i odobrenje suda u izvanparničnom postupku</td><td>101.</td></tr>
</tbody>
</table>

<h3>Ostvarivanje roditeljske skrbi (čl. 102.–113.)</h3>
<h4>Privremeno povjeravanje skrbi</h4>
<p>Roditelji mogu svakodnevnu skrb privremeno povjeriti osobi koja ispunjava uvjete za skrbnika; ako traje dulje od <strong>30 dana</strong>, potpis roditelja na izjavi mora biti ovjeren kod javnog bilježnika (čl. 102.). Povjeravanje udomiteljskoj obitelji traži odluku Hrvatskog zavoda za socijalni rad (čl. 103.).</p>
<h4>Zajednička i samostalna skrb</h4>
<p>Roditelji imaju pravo i dužnost <strong>ravnopravno, zajednički i sporazumno</strong> ostvarivati skrb (čl. 104.). Kad trajno ne žive zajedno, dužni su skrb urediti <strong>planom o zajedničkoj roditeljskoj skrbi</strong> (čl. 106.) ili sudskom odlukom koja se temelji na njihovu sporazumu.</p>
<p><strong>Samostalna skrb</strong> (čl. 105.) postoji kad jedan roditelj ostvaruje skrb potpuno, djelomice ili u odnosu na pojedino bitno pitanje, uz ograničenje drugog roditelja samo na temelju sudske odluke. Bez sudske odluke nastaje ako je drugi roditelj umro ili proglašen umrlim, a roditelji su skrb ostvarivali zajednički. Na temelju sudske odluke nastaje ako nisu postigli plan ili sporazum; sud tada vodi računa koji je roditelj spreman na suradnju. Roditelj koji se protivi zajedničkoj skrbi mora dokazati da ona nije za dobrobit djeteta.</p>
<h4>Plan o zajedničkoj roditeljskoj skrbi (čl. 106.–107.)</h4>
<p>Plan je <strong>pisani sporazum</strong> roditelja. Mora detaljno urediti: (1) mjesto i adresu djetetova stanovanja, (2) vrijeme koje dijete provodi sa svakim roditeljem, (3) način razmjene informacija i davanja suglasnosti, (4) visinu uzdržavanja roditelja kod kojeg dijete ne stanuje, (5) način rješavanja budućih sporova. Sastavlja se samostalno, u obveznom savjetovanju ili u obiteljskoj medijaciji. Da bi stekao <strong>svojstvo ovršne isprave</strong>, podnosi se sudu u izvanparničnom postupku radi provjere sadržaja i odobravanja; mijenja se zbog dobi i zrelosti djeteta ili bitno promijenjenih okolnosti.</p>
<h4>Odluke bitne za dijete i svakodnevne odluke (čl. 108.–111.)</h4>
<ul>
<li><strong>Bitne odluke</strong> donose se sporazumno: bitna osobna prava (čl. 100.) i vrjednija imovina (čl. 101.); to mogu biti i druge odluke koje znatno utječu na život djeteta (osobni odnosi s osobama iz čl. 120., izvanredni medicinski postupci, izbor škole), za koje se smatra da je drugi roditelj dao suglasnost (čl. 108. st. 3.).</li>
<li><strong>Neslaganje:</strong> sud u izvanparničnom postupku odlučuje koji će roditelj u toj stvari zastupati dijete; ako se odluke odnose na osobna prava, prije postupka roditelji sudjeluju u <strong>obveznom savjetovanju</strong>. Ako postupke pokreću učestalo, sud može skrb povjeriti djelomice ili potpuno jednom roditelju (čl. 109.).</li>
<li><strong>Svakodnevne odluke</strong> samostalno donosi roditelj kod kojeg je dijete, bez obzira ostvaruju li skrb zajednički ili samostalno; drugi član obitelji koji stanuje s djetetom može ih donositi uz pristanak roditelja (čl. 110. st. 4.). U hitnim slučajevima neposredne opasnosti nužne radnje poduzima svaki roditelj, a može i drugi član obitelji ili odgovorna osoba u odgojno-obrazovnoj ustanovi (st. 5.).</li>
</ul>

<h3>Mirovanje, smrt roditelja i prestanak skrbi (čl. 114.–118.)</h3>
<table>
<thead><tr><th>Slučaj</th><th>Uvjet</th><th>Tko odlučuje / učinak</th></tr></thead>
<tbody>
<tr><td>mirovanje zbog <strong>pravnih</strong> zapreka (čl. 114.)</td><td>roditelj je maloljetan ili lišen poslovne sposobnosti u dijelu u kojem ne može ostvarivati skrb</td><td>nastupa po zakonu; roditelj ne zastupa dijete, dijete zastupa drugi roditelj ili skrbnik; prestaje kad razlozi prestanu; maloljetni roditelj može odrediti osobno ime djetetu</td></tr>
<tr><td>mirovanje zbog <strong>stvarnih</strong> zapreka (čl. 115.)</td><td>roditelj je odsutan i nepoznatog boravišta ili dulje spriječen iz objektivnih razloga</td><td>sud u izvanparničnom postupku na prijedlog djeteta, roditelja ili Hrvatskog zavoda za socijalni rad; skrb ostvaruje drugi roditelj ili skrbnik</td></tr>
<tr><td>smrt roditelja kod zajedničke skrbi (čl. 116. st. 1.)</td><td>umre jedan roditelj</td><td>drugi roditelj nastavlja samostalno</td></tr>
<tr><td>smrt roditelja koji je skrb ostvarivao samostalno (st. 2.)</td><td>umre taj roditelj</td><td>sud u izvanparničnom postupku povjerava skrb drugom roditelju ako je to u skladu s dobrobiti djeteta</td></tr>
<tr><td>smrt oba roditelja (st. 4.)</td><td>umru oba roditelja</td><td>Hrvatski zavod za socijalni rad stavlja dijete pod skrbništvo</td></tr>
</tbody>
</table>
<p>Roditelj može za života <strong>anticipiranom naredbom</strong> (oporukom ili javnobilježničkom ispravom) imenovati osobu za koju smatra da bi se najbolje skrbila o djetetu; pri imenovanju skrbnika uzima se u obzir ta volja i mišljenje djeteta (čl. 116. st. 5.–6.).</p>
<p><strong>Prestanak roditeljske skrbi</strong> (čl. 117.): kad dijete stekne potpunu poslovnu sposobnost (punoljetnošću, tj. s 18 godina, ili sklapanjem braka prije punoljetnosti), posvojenjem i smrću roditelja. Nakon toga roditelji ili skrbnik predaju djetetu isprave i prepuštaju mu upravljanje imovinom (čl. 118.). Razvod braka roditelja nije razlog prestanka skrbi.</p>

<h3>Osobni odnosi s djetetom (čl. 119.–126.)</h3>
<p>Dijete ima pravo na osobne odnose s roditeljem s kojim ne stanuje, a taj roditelj ima pravo i dužnost održavati ih, <strong>neovisno o pravu na roditeljsku skrb</strong>. Roditelj koji ne stanuje s djetetom nema to pravo <strong>jedino ako mu je to odlukom suda zabranjeno</strong> (čl. 119.). Pravo na osobne odnose obostrano imaju dijete te braća, sestre, polubraća, polusestre, bake i djedovi, kao i druge osobe koje su dulje vrijeme živjele s djetetom, brinule se o njemu i razvile emocionalni odnos; nemaju ga ako je to protivno dobrobiti djeteta (čl. 120.).</p>
<ul>
<li><strong>Oblici</strong> (čl. 121.): izravno, neizravno (pisma, komunikacijska sredstva) i davanjem informacija.</li>
<li><strong>Sporazum</strong> (čl. 122.): u pisanom obliku, uz mogućnost provjere i potvrde ovršnosti kao kod plana.</li>
<li><strong>Ograničenje ili zabrana</strong> (čl. 123.): iznimno, ako je nužno radi dobrobiti djeteta; sud prethodno ispituje blaže mjere, vodi računa o razmjernosti i obrazlaže nužnost; na određeno ili neodređeno vrijeme.</li>
</ul>
<h4>Osobni odnosi pod nadzorom (čl. 124.–125.)</h4>
<p>Sud može odrediti da se osobni odnosi ostvaruju pod nadzorom stručne osobe koju imenuje <strong>Hrvatski zavod za socijalni rad</strong>. Mjera je <strong>privremena, do šest mjeseci</strong> od imenovanja nadzornika; u iznimno opravdanim okolnostima produljuje se do šest mjeseci, a ako je od osobite važnosti za dijete, do dodatnih šest mjeseci. Nadzornik jednom mjesečno šalje izvješće Zavodu, koji ga zajedno sa stručnom procjenom dostavlja sudu <strong>15 dana prije isteka roka</strong>.</p>

<h3>Roditeljska skrb nakon punoljetnosti</h3>
<p>Važeći ObZ nema zasebnu „roditeljsku skrb nakon punoljetnosti“: skrb prestaje stjecanjem potpune poslovne sposobnosti (čl. 117.). Ako je punoljetno dijete lišeno poslovne sposobnosti, ono dobiva <strong>skrbnika</strong>, a Hrvatski zavod za socijalni rad roditeljima koji pristanu i sposobni su skrbiti pri izboru skrbnika u pravilu daje prednost pred ostalima (čl. 247. st. 2.). Postupak je skrbništva, ne roditeljske skrbi.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>Roditeljska skrb nakon punoljetnosti (ponuđeni odgovori o izvješćima i otuđenju uz odobrenje Zavoda ne odgovaraju sadašnjem ObZ-u).</li>
<li>Iznosi i dobne granice: 14 (pokretanje postupaka), 15 (zarada), 16 (medicinski pristanak, noćni izlasci).</li>
<li>Članci s popisa pitanja: čl. 110. st. 5. (hitne radnje drugog člana obitelji), čl. 120. st. 4. (osobni odnosi protivni dobrobiti), čl. 153. st. 2. (osobni odnosi dok traje smještaj).</li>
</ul>`
    }
  },

  mjereZastite: {
    id: "obb02cat",
    name: "Mjere za zaštitu prava i dobrobiti djeteta",
    icon: "fa-shield-halved",
    color: "#b91c1c",
    flashcards: [
      {"id":"obb02c01","question":"Tko je prvenstveno dužan štititi prava i dobrobit djeteta (čl. 127.)?","answer":"Roditelji; dužnost nadležnih tijela je podredna. Mjere se određuju roditeljima.","explanation":"Mjere iz nadležnosti Hrvatskog zavoda za socijalni rad mogu se odrediti i osobama kojima je povjerena svakodnevna skrb o djetetu."},
      {"id":"obb02c02","question":"Što je načelo razmjernosti kod mjera zaštite (čl. 128.)?","answer":"Određuje se ona mjera kojom se najmanje ograničava pravo roditelja na skrb, ako njome može zaštititi dijete.","explanation":"Povezano s čl. 129.: izdvajanje iz obitelji ide tek kad nijedna blaža mjera nije dovoljna."},
      {"id":"obb02c03","question":"Kada se dijete smije izdvojiti iz obitelji (čl. 129.)?","answer":"Samo ako niti jednom blažom mjerom nije moguće zaštititi prava i dobrobit djeteta.","explanation":"Izdvajanje ne smije trajati dulje nego što je nužno, mora se redovito preispitivati, a roditelji imaju pravo na pomoć radi povratka djeteta."},
      {"id":"obb02c04","question":"Koje su opće pretpostavke za određivanje mjera (čl. 131.)?","answer":"Stručna procjena da je došlo do povrede djetetovih prava i dobrobiti ili da su ona ugrožena.","explanation":"Prava su ugrožena ako je skrb neodgovarajuća, ako dijete ima psihosocijalne poteškoće ili ako je vjerojatno da će do toga doći."},
      {"id":"obb02c05","question":"Tko je dužan prijaviti povredu prava djeteta (čl. 132.)?","answer":"Svatko, Hrvatskom zavodu za socijalni rad; sud, državni odvjetnik i policija o pokretanju postupka obavještavaju Zavod u roku 24 sata.","explanation":"Zavod je dužan odmah ispitati slučaj, poduzeti mjere i obavijestiti podnositelja prijave."},
      {"id":"obb02c06","question":"Koje mjere može odrediti Hrvatski zavod za socijalni rad (čl. 134.)?","answer":"Žurno izdvajanje, upozorenje, mjeru stručne pomoći i potpore te mjeru intenzivne stručne pomoći i nadzora.","explanation":"Sve su ostale mjere u nadležnosti suda; zato lišenje roditeljske skrbi može izreći samo sud."},
      {"id":"obb02c07","question":"Koje mjere može odrediti sud (čl. 149.)?","answer":"Privremeno povjeravanje, zabranu približavanja, oduzimanje prava na stanovanje, povjeravanje djeteta s problemima u ponašanju, lišenje roditeljske skrbi.","explanation":"Sud ih određuje u izvanparničnom postupku, uz posebnog skrbnika djetetu (čl. 130. st. 3.)."},
      {"id":"obb02c08","question":"Kako se određuje žurno izdvajanje djeteta (čl. 135.–137.)?","answer":"Rješenjem Hrvatskog zavoda za socijalni rad u upravnom postupku, uz pomoć policije; u roku 72 sata sudu se podnosi prijedlog.","explanation":"Uvjet je opasnost za život, zdravlje ili dobrobit djeteta koja se može otkloniti samo izdvajanjem; žalba ne odgađa izvršenje."},
      {"id":"obb02c09","question":"Koliko traje žurno izdvajanje i što ako sud ne odluči (čl. 138.)?","answer":"Najdulje 15 dana; sud odlučuje u roku od 10 dana. Zavod može produljiti za dodatnih 8 dana.","explanation":"Mjera prestaje ako Zavod ne podnese prijedlog u roku 72 sata ili sud ne odluči u roku, uz izuzetak produljenja kod trajne opasnosti."},
      {"id":"obb02c10","question":"Kada se roditeljima daje upozorenje na pogreške i propuste (čl. 139.)?","answer":"Kad su nedostaci u skrbi jednokratni ili rijetki, a posljedice za dijete blaže naravi; upozorenje je pisano.","explanation":"Zavod u pravilu prethodno provodi savjetovanje uz zapisnik i može uputiti roditelje na programe potpore roditeljstvu."},
      {"id":"obb02c11","question":"Što je mjera stručne pomoći i potpore u ostvarivanju skrbi (čl. 140.–142.)?","answer":"Mjera za roditelje koji ne mogu sami ostvarivati skrb, pri čemu je razvoj djeteta ugrožen; traje 6 mjeseci do godine dana.","explanation":"Određuje se samo ako život i zdravlje djeteta u obitelji nisu ugroženi; Zavod u roku 30 dana izrađuje individualni plan."},
      {"id":"obb02c12","question":"Kada se određuje mjera intenzivne stručne pomoći i nadzora (čl. 145.–147.)?","answer":"Kad je razvoj djeteta ozbiljno ugrožen, a roditelji su spremni i sposobni brzo promijeniti ponašanje; traje 3 do 6 mjeseci.","explanation":"Može se ponavljati ako ima napretka, ali najdulje u uzastopnom trajanju do godine dana."},
      {"id":"obb02c13","question":"Što mora sadržavati rješenje o mjeri stručne pomoći i potpore (čl. 141.)?","answer":"Svrhu mjere, vrijeme trajanja, osobno ime voditelja mjere i upozorenje o pravnim posljedicama nesuradnje.","explanation":"Žalbu izjavljuje ministarstvu nadležnom za socijalnu skrb; ona ne odgađa izvršenje rješenja."},
      {"id":"obb02c14","question":"Kako se privremeno povjerava dijete drugoj osobi ili ustanovi (čl. 150.–152.)?","answer":"Rješenjem suda u izvanparničnom postupku, najdulje 30 dana, uz moguće produljenje za daljnjih 30 dana.","explanation":"Najčešće nakon žurnog izdvajanja; Zavod 5 dana prije isteka roka podnosi obiteljsku procjenu i prijedlog druge mjere."},
      {"id":"obb02c15","question":"Što je zabrana približavanja djetetu (čl. 154.)?","answer":"Mjera suda kojom se roditelju, srodniku ili drugoj osobi zabranjuje neovlašteno približavanje djetetu na određenim mjestima ili na određenu udaljenost.","explanation":"Postupak pokreću dijete, roditelj ili Zavod; sud odlučuje najkasnije u roku 15 dana, a provjeru provodi policija."},
      {"id":"obb02c16","question":"Što je oduzimanje prava na stanovanje s djetetom (čl. 155.–158.)?","answer":"Mjera suda kojom roditelj gubi pravo na stanovanje i svakodnevnu skrb o djetetu; traje do godine dana, uz moguće produljenje za još godinu.","explanation":"Roditelji zadržavaju sva ostala prava iz roditeljske skrbi, osobne odnose i dužnost uzdržavanja (čl. 162.)."},
      {"id":"obb02c17","question":"Kada se dijete s problemima u ponašanju povjerava radi pomoći u odgoju (čl. 164.–167.)?","answer":"Kad dijete ozbiljno ugrožava svoja i tuđa prava, roditelji zanemaruju odgoj, a blaža mjera nije dovoljna; traje jednu godinu.","explanation":"Prijedlog podnose Zavod, državni odvjetnik za mladež, dijete ili roditelj; produljenje je moguće u posebno opravdanim slučajevima."},
      {"id":"obb02c18","question":"Kada sud roditelja lišava prava na roditeljsku skrb (čl. 170.–171.)?","answer":"Kad roditelj zloupotrebljava ili grubo krši roditeljsku odgovornost, dužnost i prava, ili uz neku od posebnih pretpostavki.","explanation":"Posebne: napuštanje djeteta, nasilje među odraslima, nepoštivanje mjera, opasnost pri povratku, trajno ograničene mentalne sposobnosti."},
      {"id":"obb02c19","question":"Koji su pravni učinci lišenja roditeljske skrbi (čl. 175.)?","answer":"Roditelj gubi sva prava iz roditeljske skrbi, ali je i dalje dužan plaćati uzdržavanje; osobni odnosi samo iznimno.","explanation":"Pravo na osobne odnose i dužnost uzdržavanja prestaju posvojenjem; odluka se dostavlja matičaru, ministarstvu pravosuđa i zemljišnoknjižnom odjelu."},
      {"id":"obb02c20","question":"Može li se roditelju vratiti pravo na roditeljsku skrb (čl. 176.)?","answer":"Da, rješenjem suda ako prestanu razlozi lišenja, osim ako je dijete prethodno posvojeno.","explanation":"Prijedlog podnose dijete, roditelj lišen skrbi ili Hrvatski zavod za socijalni rad."},
      {"id":"obb02c21","question":"Koje su mjere za zaštitu imovinskih prava djeteta (čl. 178.)?","answer":"Lišenje jednog ili oba roditelja prava na upravljanje imovinom i zastupanje u imovinskim stvarima te mjere osiguranja na imovini roditelja.","explanation":"Odlučuje sud u izvanparničnom postupku na prijedlog djeteta, roditelja ili Zavoda; rješenje se može mijenjati ili ukinuti."}
    ],
    quiz: [
      {"id":"obb02q01","question":"Mjera žurnog izdvajanja djeteta iz obitelji može trajati najdulje:","options":["osam dana","15 dana","30 dana","72 sata"],"correct":1},
      {"id":"obb02q02","question":"Nakon žurnog izdvajanja djeteta Hrvatski zavod za socijalni rad mora sudu podnijeti prijedlog u roku od:","options":["24 sata","48 sati","osam dana","72 sata"],"correct":3},
      {"id":"obb02q03","question":"Rješenje o žurnom izdvajanju djeteta donosi:","options":["Hrvatski zavod za socijalni rad","općinski sud na prijedlog roditelja","državni odvjetnik za mladež uz odobrenje suda","policijska uprava na temelju prijave"],"correct":0},
      {"id":"obb02q04","question":"Mjera stručne pomoći i potpore u ostvarivanju roditeljske skrbi određuje se u neprekidnom trajanju:","options":["od 15 do 30 dana","od tri do šest mjeseci","od šest mjeseci do godine dana","od jedne do tri godine, uzastopno"],"correct":2},
      {"id":"obb02q05","question":"Mjera intenzivne stručne pomoći i nadzora nad ostvarivanjem skrbi određuje se u trajanju:","options":["od tri do šest mjeseci","od šest mjeseci do godine dana","od 30 do 60 dana","od jedne do tri godine"],"correct":0},
      {"id":"obb02q06","question":"Mjera privremenog povjeravanja djeteta drugoj osobi ili ustanovi, bez produljenja, može trajati najdulje:","options":["15 dana","60 dana","90 dana","30 dana"],"correct":3},
      {"id":"obb02q07","question":"Oduzimanje prava na stanovanje s djetetom određuje se u osnovnom trajanju do:","options":["šest mjeseci","godine dana","dvije godine","punoljetnosti djeteta"],"correct":1},
      {"id":"obb02q08","question":"Zabranu približavanja djetetu izriče:","options":["Hrvatski zavod za socijalni rad","policija","sud u izvanparničnom postupku","državno odvjetništvo"],"correct":2},
      {"id":"obb02q09","question":"Koja mjera NIJE u nadležnosti Hrvatskog zavoda za socijalni rad?","options":["lišenje prava na roditeljsku skrb","upozorenje na pogreške i propuste","žurno izdvajanje djeteta","mjera stručne pomoći i potpore"],"correct":0},
      {"id":"obb02q10","question":"Posebna pretpostavka za lišenje roditeljske skrbi je:","options":["roditelj je dulje vrijeme nezaposlen i bez prihoda","roditelji žive razdvojeno i ne ostvaruju zajedničku skrb","roditelj se preselio u drugi grad radi zaposlenja","dijete je izloženo nasilju među odraslima u obitelji"],"correct":3},
      {"id":"obb02q11","question":"Roditelj lišen prava na roditeljsku skrb:","options":["više nije dužan uzdržavati dijete","i dalje je dužan plaćati uzdržavanje","dužan je uzdržavati samo ako dijete zatraži","gubi samo pravo na osobne odnose"],"correct":1},
      {"id":"obb02q12","question":"Postupak povjeravanja djeteta s problemima u ponašanju osim Zavoda, djeteta i roditelja može pokrenuti i:","options":["škola koju dijete pohađa","državni odvjetnik za mladež","ministarstvo nadležno za obrazovanje","najbliži susjed obitelji"],"correct":1},
      {"id":"obb02q13","question":"O prijedlogu Zavoda za privremeno povjeravanje djeteta nakon žurnog izdvajanja sud mora odlučiti u roku od:","options":["3 dana","10 dana","15 dana","30 dana"],"correct":1}
    ],
    fillBlanks: [
      {"id":"obb02f01","sentence":"Izdvajanje djeteta iz obitelji određuje se samo ako nijedna _______ mjera ne može zaštititi dijete.","answer":"blaža","hint":"Usporedni pridjev: manje ograničava roditelja."},
      {"id":"obb02f02","sentence":"Mjera žurnog izdvajanja djeteta može trajati najdulje _______ dana.","answer":"petnaest","hint":"Broj napisan riječju."},
      {"id":"obb02f03","sentence":"Mjera stručne pomoći i potpore traje od _______ mjeseci do godine dana.","answer":"šest","hint":"Broj napisan riječju."},
      {"id":"obb02f04","sentence":"Osobu koju Zavod imenuje da obilazi obitelj i provodi mjeru stručne pomoći zovemo _______ mjere.","answer":"voditelja","hint":"Imenica u genitivu; osoba koja posjećuje obitelj."},
      {"id":"obb02f05","sentence":"Mjera privremenog povjeravanja djeteta traje najdulje _______ dana, uz mogućnost produljenja.","answer":"trideset","hint":"Broj napisan riječju."},
      {"id":"obb02f06","sentence":"Roditelj lišen roditeljske skrbi i dalje je dužan plaćati _______ za dijete.","answer":"uzdržavanje","hint":"Novčana obveza prema djetetu."},
      {"id":"obb02f07","sentence":"Rješenje o žurnom izdvajanju djeteta Zavod donosi u _______ postupku.","answer":"upravnom","hint":"Ne sudski postupak."},
      {"id":"obb02f08","sentence":"Povjeravanje djeteta s problemima u ponašanju određuje se u trajanju od jedne _______.","answer":"godine","hint":"Vremenska jedinica dulja od mjeseca."}
    ],
    learn: {
      id: "obb02lrn",
      title: "Mjere za zaštitu prava i dobrobiti djeteta",
      content: `<h3>Opće odredbe (čl. 127.–133. ObZ-a)</h3>
<p>Treći dio ObZ-a uređuje <strong>mjere za zaštitu prava i dobrobiti djeteta</strong>. Prvenstvena je dužnost <strong>roditelja</strong> da štite dijete, a dužnost nadležnih tijela je <em>podredna</em> (čl. 127.). Mjere se određuju roditeljima, a one iz nadležnosti Hrvatskog zavoda za socijalni rad mogu se odrediti i osobama kojima je povjerena svakodnevna skrb o djetetu.</p>
<ul>
<li><strong>Razmjernost</strong> (čl. 128.): bira se ona mjera kojom se najmanje ograničava pravo roditelja na skrb, ako se njome može zaštititi dijete.</li>
<li><strong>Izdvajanje iz obitelji</strong> (čl. 129.): samo ako nijedna blaža mjera nije dovoljna. Izdvajanjem se dijete smješta kod osobe koja ispunjava uvjete za skrbnika, u udomiteljsku obitelj, ustanovu socijalne skrbi ili kod druge osobe koja obavlja djelatnost socijalne skrbi. Svrha je zaštita života, zdravlja i razvoja te stvaranje uvjeta za povratak; mjera ne smije trajati dulje nego je nužno i redovito se preispituje.</li>
<li><strong>Sudjelovanje djeteta</strong> (čl. 130.): dijete izražava mišljenje u svim postupcima; dijete s navršenih 14 godina smije iznositi činjenice, predlagati dokaze i podnositi pravne lijekove ako shvaća značenje tih radnji. U sudskom postupku djetetu se imenuje posebni skrbnik.</li>
<li><strong>Opće pretpostavke</strong> (čl. 131.): mjere se određuju na temelju <strong>stručne procjene</strong> da je došlo do povrede prava i dobrobiti djeteta ili su ona ugrožena (neodgovarajuća skrb, psihosocijalne poteškoće, vjerojatnost da će do toga doći).</li>
<li><strong>Prijava</strong> (čl. 132.): svatko je dužan prijaviti Zavodu povredu osobnih i imovinskih prava djeteta (nasilje, zlouporabe, zanemarivanje, izrabljivanje, izloženost obiteljskom nasilju). Sud (prekršajni ili kazneni postupak), državni odvjetnik i policija obavještavaju Zavod <strong>u roku od 24 sata</strong> o pokretanju postupka i o noćnim izlascima djeteta mlađeg od 16 godina.</li>
<li><strong>Suradnja roditelja</strong> (čl. 133.): omogućiti uvid u stambene prilike, davati istinite podatke i javljati promjenu adrese.</li>
</ul>

<h3>Mjere u nadležnosti Hrvatskog zavoda za socijalni rad (čl. 134.–148.)</h3>
<p>Zavod može odrediti četiri mjere: (1) žurno izdvajanje i smještaj izvan obitelji, (2) upozorenje na pogreške i propuste, (3) mjeru stručne pomoći i potpore, (4) mjeru intenzivne stručne pomoći i nadzora.</p>
<h4>Žurno izdvajanje i smještaj izvan obitelji (čl. 135.–138.)</h4>
<ul>
<li><strong>Uvjet:</strong> opasnost za život, zdravlje ili dobrobit djeteta koja se može zaštititi samo izdvajanjem iz neposrednog okruženja; Zavod odlučuje i o privremenom smještaju.</li>
<li><strong>Postupak:</strong> rješenje se donosi po službenoj dužnosti ili na prijedlog djeteta ili roditelja, u upravnom postupku, uz mogućnost pomoći policije. Usmeno rješenje mora se otpraviti pisano u roku od <strong>72 sata</strong>. Žalbu rješava ministarstvo nadležno za socijalnu skrb i ona ne odgađa izvršenje.</li>
<li><strong>Sud:</strong> Zavod je dužan u roku od <strong>72 sata</strong> od oduzimanja djeteta sudu predložiti privremeno povjeravanje djeteta (čl. 150. st. 1. toč. 1.) ili drugu mjeru. Sud mora odlučiti u roku od <strong>10 dana</strong> od pokretanja postupka.</li>
<li><strong>Trajanje:</strong> najdulje <strong>15 dana</strong> od dana oduzimanja djeteta. Mjera prestaje ako Zavod ne podnese prijedlog u roku 72 sata ili ako sud ne odluči u roku. Iznimno, ako sud ne odluči, a opasnost traje, Zavod može mjeru produljiti za najviše <strong>dodatnih 8 dana</strong> i obavijestiti predsjednika suda o propustu suca.</li>
</ul>
<h4>Upozorenje (čl. 139.)</h4>
<p>Pisano upozorenje roditeljima na nedostatke u skrbi koji su se dogodili jednom ili se događaju rijetko, uz blaže posljedice za dijete. Zavod u pravilu prethodno provodi savjetovanje uz zapisnik i može uputiti na zdravstvene i edukativne programe.</p>
<h4>Mjera stručne pomoći i potpore (čl. 140.–144.)</h4>
<p>Određuje se kad roditelji zbog okolnosti na svojoj strani ili na strani djeteta ne mogu sami potpuno ili djelomice ostvarivati skrb, a razvoj djeteta je ugrožen, ali <strong>život i zdravlje djeteta u obitelji nisu ugroženi</strong>. Rješenje sadrži svrhu mjere, vrijeme trajanja, osobno ime voditelja mjere i upozorenje o posljedicama nesuradnje; individualni plan izrađuje se u roku <strong>30 dana</strong>. Voditelj jednom mjesečno dostavlja izvješće Zavodu, a završno izvješće izrađuje 15 dana prije isteka mjere. Ako nema suradnje ili napretka, Zavod u roku 15 dana sudu predlaže drugu mjeru. Zavod prije isteka godine dana od prestanka mjere procjenjuje obiteljske prilike (čl. 144.).</p>
<h4>Mjera intenzivne stručne pomoći i nadzora (čl. 145.–148.)</h4>
<p>Određuje se kad je razvoj djeteta <strong>ozbiljno</strong> ugrožen, a roditelji su spremni i sposobni u kraćem vremenu promijeniti ponašanje i poštovati jasne upute i nadzor; opet samo ako život i zdravlje djeteta nisu ugroženi. Rješenjem se određuju češći posjeti i pojačana pomoć te posljedice nepoštivanja uputa. Trajanje: <strong>tri do šest mjeseci</strong>, višekratno ako ima napretka, ali najdulje u uzastopnom trajanju do <strong>godine dana</strong> (čl. 147.).</p>

<h3>Mjere u nadležnosti suda (čl. 149.–177.)</h3>
<p>Sud u <strong>izvanparničnom postupku</strong> može odrediti pet mjera: privremeno povjeravanje djeteta, zabranu približavanja, oduzimanje prava na stanovanje s djetetom, povjeravanje djeteta s problemima u ponašanju i lišenje prava na roditeljsku skrb.</p>
<h4>Privremeno povjeravanje (čl. 150.–153.)</h4>
<p>Sud odlučuje na prijedlog Zavoda nakon žurnog izdvajanja ili ako je opasnost za život i zdravlje djeteta, a u tijeku je obiteljska procjena. Mjera traje najdulje <strong>30 dana</strong>, a u posebno opravdanim okolnostima može se produljiti za daljnjih <strong>30 dana</strong>. Zavod najkasnije 5 dana prije isteka roka izrađuje obiteljsku procjenu i predlaže drugu mjeru. Roditelji zadržavaju sva prava osim stanovanja i svakodnevne skrbi te ostvaruju osobne odnose kako odredi sud.</p>
<h4>Zabrana približavanja (čl. 154.)</h4>
<p>Sud zabranjuje roditelju, baki ili djedu, bratu ili sestri, drugom članu obitelji koji ne stanuje s djetetom i drugim osobama iz čl. 120. neovlašteno približavanje i uznemiravanje (veza s djetetom, uhođenje). Postupak pokreću <strong>dijete, roditelj ili Zavod</strong>; sud odlučuje bez odgode, najkasnije u roku <strong>15 dana</strong>; provjeru provodi policija. Trajanje zakon ne ograničava.</p>
<h4>Oduzimanje prava na stanovanje s djetetom (čl. 155.–163.)</h4>
<p>Uvjeti: obiteljska procjena Zavoda da djetetu ostankom ili povratkom u obitelj prijeti opasnost za život, zdravlje i razvoj, ili da se nisu dogodile planirane promjene iz ranijih mjera. Roditelj se lišava prava na stanovanje i na svakodnevnu skrb; sva ostala prava ostaju (čl. 162.), uključujući osobne odnose i dužnost uzdržavanja. Trajanje: <strong>do godine dana</strong>, produljenje za najviše još godinu, a iznimno do pravomoćnog okončanja postupka nadomještanja pristanka za posvojenje odnosno lišenja roditeljske skrbi i imenovanja skrbnika (čl. 158.). Zavod 30 dana prije isteka podnosi izvješće i predlaže povratak djeteta, produljenje ili lišenje roditeljske skrbi (čl. 163.); svaka tri mjeseca procjenjuje primjerenost skrbi (čl. 161.). Sud iznimno već nakon šest mjeseci može mjeru ukinuti i roditelja lišiti skrbi ako postoji opasnost pri povratku.</p>
<h4>Povjeravanje djeteta s problemima u ponašanju (čl. 164.–169.)</h4>
<p>Kad dijete svojim ponašanjem ozbiljno ugrožava svoja prava i interese te prava članova obitelji ili drugih, roditelji zanemaruju odgoj ili ga ne mogu valjano provoditi, a nijedna blaža mjera ne bi pomogla, sud dijete povjerava ustanovi socijalne skrbi ili udomiteljskoj obitelji. Prijedlog podnose <strong>Zavod, državni odvjetnik za mladež, dijete ili roditelj</strong>. Trajanje: <strong>jedna godina</strong>, uz produljenje u posebno opravdanim slučajevima; Zavod 30 dana prije isteka podnosi završno izvješće.</p>
<h4>Lišenje prava na roditeljsku skrb (čl. 170.–177.)</h4>
<p><strong>Opća pretpostavka:</strong> roditelj zloupotrebljava ili grubo krši roditeljsku odgovornost, dužnost i prava. <strong>Posebne pretpostavke</strong> (čl. 171.): (1) napustio je dijete, (2) dijete je izloženo nasilju među odraslim članovima obitelji, (3) ne poštuje mjere, odluke i upute Zavoda ili suda, (4) povratak djeteta nakon mjere bio bi ozbiljna opasnost, (5) mentalne sposobnosti roditelja trajno su ograničene tako da ne može ostvarivati niti jedan sadržaj skrbi. Prijedlog podnose dijete, roditelj, Zavod ili državni odvjetnik za mladež; sud u postupku može po službenoj dužnosti odrediti mirovanje skrbi kao privremenu mjeru (čl. 173.).</p>
<p><strong>Učinci:</strong> roditelj gubi sva prava iz skrbi, ali je dužan plaćati uzdržavanje; sud iznimno može dopustiti osobne odnose. Osobni odnosi i uzdržavanje prestaju posvojenjem. Odluka se dostavlja matičaru, ministarstvu pravosuđa (očevidnik) i zemljišnoknjižnom odjelu; nakon punoljetnosti podaci se ne iskazuju u ispravama iz matice rođenih. Pravo se može <strong>vratiti</strong> rješenjem suda kad prestanu razlozi, osim ako je dijete prethodno posvojeno (čl. 176.).</p>

<h3>Mjere za zaštitu imovinskih prava djeteta (čl. 178.–179.)</h3>
<p>Sud u izvanparničnom postupku na prijedlog djeteta, roditelja ili Zavoda može jednog ili oba roditelja lišiti prava na upravljanje imovinom i zastupanje u imovinskim stvarima te taj dio skrbi povjeriti drugom roditelju ili drugoj osobi (na određeno ili neodređeno vrijeme, odnosno za određenu stvar ili posao), kao i odrediti <strong>mjere osiguranja na imovini roditelja</strong>. Rješenje se može izmijeniti ili ukinuti ako se promijene okolnosti.</p>

<h3>Tablica mjera: tko izriče i trajanje</h3>
<table>
<thead><tr><th>Mjera</th><th>Tko izriče</th><th>Trajanje</th></tr></thead>
<tbody>
<tr><td>žurno izdvajanje i smještaj izvan obitelji</td><td>Hrvatski zavod za socijalni rad (upravni postupak)</td><td>najdulje 15 dana; moguće dodatnih 8 dana</td></tr>
<tr><td>upozorenje na pogreške i propuste</td><td>Hrvatski zavod za socijalni rad</td><td>jednokratno, bez trajanja</td></tr>
<tr><td>stručna pomoć i potpora u ostvarivanju skrbi</td><td>Hrvatski zavod za socijalni rad</td><td>6 mjeseci do godine dana; može se produljivati</td></tr>
<tr><td>intenzivna stručna pomoć i nadzor</td><td>Hrvatski zavod za socijalni rad</td><td>3 do 6 mjeseci; ukupno najdulje godinu dana</td></tr>
<tr><td>privremeno povjeravanje i smještaj</td><td>sud (izvanparnični postupak)</td><td>30 dana; produljenje za daljnjih 30 dana</td></tr>
<tr><td>zabrana približavanja djetetu</td><td>sud (rok odlučivanja 15 dana)</td><td>zakon ne određuje rok</td></tr>
<tr><td>oduzimanje prava na stanovanje s djetetom</td><td>sud</td><td>do godine dana; produljenje za još godinu</td></tr>
<tr><td>povjeravanje djeteta s problemima u ponašanju</td><td>sud</td><td>jedna godina; produljenje u opravdanim slučajevima</td></tr>
<tr><td>lišenje prava na roditeljsku skrb</td><td>sud</td><td>trajno do vraćanja prava rješenjem suda</td></tr>
<tr><td>mjere za zaštitu imovinskih prava</td><td>sud</td><td>na određeno ili neodređeno vrijeme</td></tr>
</tbody>
</table>

<h3>Na ispitu se pita…</h3>
<ul>
<li>Restriktivne mjere nad roditeljskom skrbi: u ponuđenim odgovorima nadzor i upućivanje djeteta u ustanovu; razlikuj mjere Zavoda od mjera suda.</li>
<li>Koliko traje mjera oduzimanja prava na stanovanje s djetetom: godinu dana (čl. 158.). Mjere osiguranja na imovini roditelja izriče sud u izvanparničnom postupku (čl. 178.).</li>
<li>Tko može pokrenuti postupak zabrane približavanja: dijete, roditelj i Zavod, ne „svatko“ (čl. 154. st. 2.).</li>
<li>Rokovi iz popisa članaka: čl. 137. st. 4. (72 sata), čl. 146. (intenzivna mjera po uzoru na čl. 141. i 143.), čl. 153. st. 2. (osobni odnosi roditelja dok traje smještaj).</li>
</ul>`
    }
  },

  posvojenjePretpostavke: {
    id: "obb03cat",
    name: "Posvojenje: pojam, cilj i pretpostavke",
    icon: "fa-hand-holding-heart",
    color: "#7c3aed",
    flashcards: [
      {"id":"obb03c01","question":"Što je posvojenje prema čl. 180. ObZ-a?","answer":"Poseban oblik obiteljskopravnog zbrinjavanja i zaštite djeteta bez odgovarajuće roditeljske skrbi, kojim se stvara trajni odnos roditelja i djeteta.","explanation":"Čl. 180. st. 1. ObZ-a; posvojitelji posvojenjem stječu pravo na roditeljsku skrb (st. 2.)."},
      {"id":"obb03c02","question":"Pod kojim se uvjetom posvojenje smije zasnovati (čl. 180. st. 3.)?","answer":"Samo ako je u skladu s dobrobiti djeteta.","explanation":"U postupku se zato procjenjuju osobine posvojitelja u odnosu na dobrobit djeteta (st. 4.)."},
      {"id":"obb03c03","question":"Što zakon kaže o posvojenju braće i sestara?","answer":"Vodi se računa da braću i sestre posvajaju isti posvojitelji, ako je to moguće i u skladu s dobrobiti djeteta.","explanation":"Čl. 180. st. 5. ObZ-a."},
      {"id":"obb03c04","question":"Do koje se dobi djeteta posvojenje može zasnovati?","answer":"Do osamnaeste godine života djeteta.","explanation":"Čl. 181. st. 1. ObZ-a."},
      {"id":"obb03c05","question":"Kad se može posvojiti dijete nepoznatog podrijetla?","answer":"Nakon isteka tri mjeseca od djetetova rođenja ili napuštanja djeteta.","explanation":"Čl. 181. st. 2. ObZ-a."},
      {"id":"obb03c06","question":"Koga se ne može posvojiti zbog srodstva (čl. 182. st. 1.)?","answer":"Krvnog srodnika u ravnoj lozi te brata, odnosno sestru.","explanation":"Srodnici u pobočnoj lozi (npr. ujak, tetka) mogu posvojiti."},
      {"id":"obb03c07","question":"Može li skrbnik posvojiti svoga štićenika?","answer":"Ne, sve dok ga dužnosti skrbnika ne razriješi Hrvatski zavod za socijalni rad.","explanation":"Čl. 182. st. 2. ObZ-a."},
      {"id":"obb03c08","question":"Što vrijedi za posvojenje djeteta maloljetnih roditelja?","answer":"Ne može se posvojiti; iznimno nakon godinu dana od rođenja ako nema izgleda da će se podizati u obitelji roditelja ili bližih srodnika.","explanation":"Za iznimku je potreban pristanak maloljetnih roditelja (čl. 183.)."},
      {"id":"obb03c09","question":"Koja je minimalna dob posvojitelja i razlika u godinama s posvojenikom?","answer":"Najmanje 21 godina života, a od posvojenika mora biti stariji najmanje 18 godina.","explanation":"Iznimno, zbog osobito opravdanih razloga, i mlađi od 21, ali uz razliku od 18 godina (čl. 184.)."},
      {"id":"obb03c10","question":"Tko sve može posvojiti dijete (čl. 185.)?","answer":"Bračni i izvanbračni drugovi zajednički, drug roditelja djeteta, jedan drug uz pristanak drugoga te osoba koja nije u braku ni izvanbračnoj zajednici.","explanation":"Jedan drug sam može posvojiti samo uz pristanak drugoga (čl. 193.)."},
      {"id":"obb03c11","question":"Tko može posvojiti prema državljanstvu (čl. 186.)?","answer":"Hrvatski državljanin; iznimno i strani državljanin ako je to u najboljem interesu djeteta.","explanation":"Ako je posvojitelj ili dijete stranac, potrebno je prethodno odobrenje ministarstva nadležnog za socijalnu skrb."},
      {"id":"obb03c12","question":"Koje osobe ne mogu biti posvojitelji (čl. 187.)?","answer":"Lišene prava na roditeljsku skrb, lišene poslovne sposobnosti te osobe čije ponašanje i osobine upućuju da im nije poželjno povjeriti skrb.","explanation":"Tri zabrane na strani posvojitelja."},
      {"id":"obb03c13","question":"Čiji je pristanak za posvojenje u pravilu potreban (čl. 188.)?","answer":"Pristanak djetetovih roditelja, osim ako zakon određuje drukčije.","explanation":"Maloljetni roditelj i roditelj lišen poslovne sposobnosti moraju razumjeti značenje pristanka."},
      {"id":"obb03c14","question":"Kad pristanak roditelja nije obvezan (čl. 188. st. 5.)?","answer":"Ako je roditelj umro, nestao ili nepoznat, ili je lišen prava na roditeljsku skrb.","explanation":"Tada pristanak, ako je dijete pod skrbništvom, daje skrbnik (čl. 192.)."},
      {"id":"obb03c15","question":"U kojem roku roditelj može opozvati pristanak za posvojenje?","answer":"U roku od trideset dana od potpisivanja zapisnika o pristanku.","explanation":"Čl. 188. st. 6. ObZ-a."},
      {"id":"obb03c16","question":"Može li roditelj dati pristanak za posvojenje poznatom posvojitelju?","answer":"Samo ako dijete posvaja bračni ili izvanbračni drug roditelja djeteta.","explanation":"Inače pristanak vrijedi za nepoznatog posvojitelja (čl. 188. st. 4.)."},
      {"id":"obb03c17","question":"Tko i kada nadomješta pristanak roditelja (čl. 190.)?","answer":"Sud u izvanparničnom postupku na prijedlog Hrvatskog zavoda za socijalni rad, u zakonom određenim slučajevima.","explanation":"Npr. dugotrajna zlouporaba roditeljske skrbi ili trajna nesposobnost roditelja."},
      {"id":"obb03c18","question":"Što Zavod mora učiniti prije prijedloga za nadomještanje pristanka (čl. 189.)?","answer":"Upozoriti roditelja i upoznati ga s mjerom intenzivne stručne pomoći te pričekati tri mjeseca.","explanation":"Rok ne može isteći prije nego što protekne pet mjeseci od rođenja djeteta."},
      {"id":"obb03c19","question":"Što vrijedi za pristanak djeteta od 12 godina (čl. 191.)?","answer":"Ako je dijete navršilo dvanaest godina, za posvojenje je potreban njegov pristanak, koji može opozvati do pravomoćnosti rješenja.","explanation":"Izjavu o povlačenju daje osobno na zapisnik."},
      {"id":"obb03c20","question":"Što ima dijete mlađe od dvanaest godina (čl. 191. st. 3.)?","answer":"Pravo izraziti svoje mišljenje o posvojenju, koje se uzima u obzir prema dobi i zrelosti.","explanation":"Pristanak ili mišljenje daje se bez nazočnosti roditelja i osoba koje ga žele posvojiti."},
      {"id":"obb03c21","question":"Koja je posljedica pristanka roditelja na posvojenje (čl. 195.)?","answer":"Roditelj gubi pravo na ostvarivanje roditeljske skrbi, a Zavod dijete stavlja pod skrbništvo ako skrbnik nije već imenovan.","explanation":"Čl. 195. ObZ-a."},
      {"id":"obb03c22","question":"Može li se opozvati pristanak skrbnika i pristanak bračnog druga?","answer":"Ne, pristanak skrbnika (čl. 192. st. 5.) i pristanak bračnog odnosno izvanbračnog druga (čl. 193. st. 2.) ne mogu se opozvati.","explanation":"Za razliku od roditelja (30 dana) i djeteta (do pravomoćnosti)."}
    ],
    quiz: [
      {"id":"obb03q01","question":"Posvojenje se može zasnovati samo ako je u skladu s:","options":["dobrobiti djeteta","željom posvojitelja","pristankom bliskih srodnika","odlukom ministarstva"],"correct":0},
      {"id":"obb03q02","question":"Dijete nepoznatog podrijetla može se posvojiti nakon isteka:","options":["šest tjedana od rođenja ili napuštanja","šest mjeseci od rođenja ili napuštanja","tri mjeseca od rođenja ili napuštanja","godinu dana od rođenja ili napuštanja"],"correct":2},
      {"id":"obb03q03","question":"Posvojenje djeteta maloljetnih roditelja iznimno je moguće nakon:","options":["navršene prve godine djetetova života","navršene treće godine djetetova života","pristanka nadležnog suda","punoljetnosti roditelja"],"correct":0},
      {"id":"obb03q04","question":"Posvojiti ne može:","options":["ujak posvojenika","osoba koja nije u braku","brat posvojenika","strani državljanin"],"correct":2},
      {"id":"obb03q05","question":"Posvojitelj mora biti stariji od posvojenika najmanje:","options":["petnaest godina","osamnaest godina","dvadeset i jednu godinu","dvadeset godina"],"correct":1},
      {"id":"obb03q06","question":"Stranac može posvojiti dijete:","options":["samo ako je rođen na području Hrvatske","nikada, jer to zakon zabranjuje","samo uz pristanak oba roditelja djeteta","iznimno, ako je to u interesu djeteta"],"correct":3},
      {"id":"obb03q07","question":"Za posvojenje nije potreban pristanak roditelja koji je:","options":["maloljetan","lišen prava na roditeljsku skrb","lišen poslovne sposobnosti, ali razumije značenje pristanka","poznatog boravišta i živ, ali protivan posvojenju"],"correct":1},
      {"id":"obb03q08","question":"Roditelj može opozvati pristanak za posvojenje u roku od:","options":["30 dana od potpisivanja zapisnika","tri mjeseca od potpisivanja zapisnika","osam dana od potpisivanja zapisnika","šest tjedana od potpisivanja zapisnika"],"correct":0},
      {"id":"obb03q09","question":"Dijete koje je navršilo dvanaest godina svoj pristanak za posvojenje može opozvati:","options":["u roku od trideset dana","najkasnije do pozitivnog mišljenja Zavoda","do pravomoćnosti rješenja o posvojenju","nikada nakon što ga je dalo"],"correct":2},
      {"id":"obb03q10","question":"Prije zahtjeva za nadomještanje pristanka roditelja Zavod ga mora upozoriti, a rok od tri mjeseca:","options":["ne može isteći prije pet mjeseci od rođenja djeteta","ne može isteći prije šest tjedana od rođenja djeteta","ne može isteći prije godinu dana od rođenja djeteta","može isteći i prije toga ako roditelj odbije pomoć"],"correct":0},
      {"id":"obb03q11","question":"Pristanak za posvojenje koji se ne može opozvati jest pristanak:","options":["majke djeteta","djeteta od 14 godina","bračnog druga posvojitelja","roditelja lišenog poslovne sposobnosti"],"correct":2},
      {"id":"obb03q12","question":"Roditelj može pristati da dijete posvoji njemu poznata osoba samo ako dijete posvaja:","options":["djetetova baka ili djed","bračni ili izvanbračni drug roditelja djeteta","bilo koja osoba upisana u registar posvojitelja","udomitelj kod kojeg dijete živi"],"correct":1}
    ],
    fillBlanks: [
      {"id":"obb03f01","sentence":"Posvojenje se može zasnovati do _______ godine života djeteta.","answer":"osamnaeste","hint":"Redni broj napisan riječju."},
      {"id":"obb03f02","sentence":"Posvojitelj mora biti u dobi od najmanje _______ godine, osim iz osobito opravdanih razloga.","answer":"dvadeset i jedne","hint":"Dob koja je iznad punoljetnosti."},
      {"id":"obb03f03","sentence":"Skrbnik ne može posvojiti svojega _______ dok ga se ne razriješi dužnosti.","answer":"štićenika","hint":"Osoba pod skrbništvom."},
      {"id":"obb03f04","sentence":"Roditelj može opozvati pristanak za posvojenje u roku od _______ dana.","answer":"trideset","hint":"Broj dana, riječima."},
      {"id":"obb03f05","sentence":"Ako je dijete navršilo _______ godina, za posvojenje je potreban njegov pristanak.","answer":"dvanaest","hint":"Broj napisan riječju."},
      {"id":"obb03f06","sentence":"Pristanak roditelja za posvojenje može nadomjestiti _______ u izvanparničnom postupku.","answer":"sud","hint":"Tijelo pravosuđa, ne upravno tijelo."},
      {"id":"obb03f07","sentence":"Kad roditelj da pristanak za posvojenje, gubi pravo na ostvarivanje roditeljske _______.","answer":"skrbi","hint":"Pojam koji je zamijenio „roditeljsku odgovornost“."}
    ],
    learn: {
      id: "obb03lrn",
      title: "Posvojenje: pojam, cilj i pretpostavke",
      content: `<h3>Pojam i cilj posvojenja (čl. 180. ObZ-a)</h3>
<p><strong>Posvojenje</strong> je poseban oblik obiteljskopravnog zbrinjavanja i zaštite djeteta bez odgovarajuće roditeljske skrbi, kojim se stvara <strong>trajni odnos roditelja i djeteta</strong>. Posvojitelji posvojenjem <strong>stječu pravo na roditeljsku skrb</strong>.</p>
<p>Posvojenje se može zasnovati <strong>samo ako je u skladu s dobrobiti djeteta</strong>. Zato se u postupku procjenjuju osobine posvojitelja u odnosu na dobrobit djeteta. Zakon traži i da se, ako je moguće i ako je to u skladu s dobrobiti djeteta, <strong>braću i sestre posvajaju isti posvojitelji</strong>.</p>
<p>Pretpostavke za zasnivanje posvojenja dijele se na tri skupine: pretpostavke na strani djeteta (pasivna adoptivna sposobnost), pretpostavke na strani posvojitelja (aktivna adoptivna sposobnost) i pristanci. Pristanci se daju pred Hrvatskim zavodom za socijalni rad.</p>

<h3>Pretpostavke na strani djeteta</h3>
<h4>Dob djeteta (čl. 181.)</h4>
<ul>
<li>Posvojenje se može zasnovati <strong>do osamnaeste godine života</strong> djeteta.</li>
<li>Dijete <strong>nepoznatog podrijetla</strong> može se posvojiti nakon isteka <strong>tri mjeseca</strong> od djetetova rođenja ili napuštanja djeteta.</li>
</ul>
<h4>Zabrana posvojenja srodnika ili štićenika (čl. 182.)</h4>
<ul>
<li>Ne može se posvojiti <strong>krvni srodnik u ravnoj lozi</strong>, <strong>brat odnosno sestra</strong>. Zabrana ne obuhvaća srodnike u pobočnoj lozi, npr. ujaka ili tetku.</li>
<li><strong>Skrbnik ne može posvojiti svojega štićenika</strong> dok ga dužnosti skrbnika ne razriješi Hrvatski zavod za socijalni rad.</li>
</ul>
<h4>Zabrana posvojenja djeteta maloljetnog roditelja (čl. 183.)</h4>
<ul>
<li>Ne može se posvojiti dijete maloljetnih roditelja.</li>
<li>Iznimno se može posvojiti <strong>nakon godinu dana od rođenja djeteta</strong>, ako nema izgleda da će se dijete podizati u obitelji roditelja, baka i djedova ili drugih bližih srodnika.</li>
<li>Za iznimno posvojenje potreban je <strong>pristanak maloljetnih roditelja</strong>.</li>
</ul>

<h3>Pretpostavke na strani posvojitelja</h3>
<table>
<thead><tr><th>Pretpostavka</th><th>Sadržaj</th><th>Članak</th></tr></thead>
<tbody>
<tr><td>Dob</td><td>Najmanje 21 godina i najmanje 18 godina starija od posvojenika. Iznimno, zbog osobito opravdanih razloga, i mlađa od 21, ali uz razliku od 18 godina.</td><td>184.</td></tr>
<tr><td>Status</td><td>Bračni i izvanbračni drugovi zajednički; jedan drug ako je drugi roditelj ili posvojitelj djeteta; jedan drug uz pristanak drugoga; osoba koja nije u braku ni izvanbračnoj zajednici.</td><td>185.</td></tr>
<tr><td>Državljanstvo</td><td>Hrvatski državljanin; iznimno strani državljanin ako je to u najboljem interesu djeteta. Ako je posvojitelj ili dijete stranac, potrebno je prethodno odobrenje ministarstva nadležnog za socijalnu skrb.</td><td>186.</td></tr>
<tr><td>Zabrane</td><td>Ne može posvojiti osoba lišena prava na roditeljsku skrb, lišena poslovne sposobnosti ili čije ponašanje i osobine upućuju da joj nije poželjno povjeriti roditeljsku skrb.</td><td>187.</td></tr>
</tbody>
</table>
<p>Pretpostavke iz čl. 184. do 187. utvrđuje Hrvatski zavod za socijalni rad u postupku procjene podobnosti i prikladnosti posvojitelja.</p>

<h3>Pristanci za posvojenje</h3>
<h4>Pristanak roditelja (čl. 188.)</h4>
<ul>
<li>Za posvojenje je <strong>potreban pristanak djetetovih roditelja</strong>, osim ako zakon određuje drukčije.</li>
<li>Maloljetni roditelj i roditelj lišen poslovne sposobnosti moraju biti u stanju <strong>razumjeti značenje pristanka</strong>; Zavod ih mora informirati o pravnim i faktičnim posljedicama posvojenja. Ako roditelj lišen poslovne sposobnosti to nije u stanju, njegov pristanak može nadomjestiti odluka suda.</li>
<li>Roditelj može dati pristanak da dijete posvoji njemu <strong>poznati</strong> posvojitelj samo ako dijete posvaja <strong>bračni ili izvanbračni drug roditelja</strong> djeteta. U ostalim slučajevima posvojitelj je roditelju nepoznat.</li>
<li>Pristanak roditelja <strong>nije obvezan</strong> ako je roditelj umro, nestao ili nepoznat, ili ako je lišen prava na roditeljsku skrb.</li>
<li>Roditelj može <strong>opozvati</strong> pristanak u roku od <strong>trideset dana</strong> od potpisivanja zapisnika o pristanku.</li>
</ul>
<h4>Nadomještanje pristanka roditelja (čl. 189. i 190.)</h4>
<p>Sud u izvanparničnom postupku, na prijedlog Hrvatskog zavoda za socijalni rad, donosi rješenje koje nadomješta pristanak roditelja:</p>
<ol>
<li>ako roditelj dulje vrijeme zloupotrebljava ili grubo krši roditeljsku odgovornost, dužnost i prava, a posvojenje bi bilo za dobrobit djeteta;</li>
<li>ako to čini u kraćem razdoblju u tolikoj mjeri da postoji vjerojatnost da mu se više neće moći trajno povjeriti skrb o djetetu;</li>
<li>ako je roditelj nesposoban u tolikoj mjeri da nije trajno u stanju ostvarivati nijedan sadržaj roditeljske skrbi i nema izgleda da će se dijete podizati u obitelji bližih srodnika, a posvojenje bi bilo za dobrobit djeteta.</li>
</ol>
<p>Prije prijedloga iz točke 1. Zavod mora roditelja koji odbija pristanak <strong>upozoriti</strong> da njegov pristanak može biti nadomješten odlukom suda nakon isteka roka od <strong>tri mjeseca</strong> i upoznati ga s mogućnošću mjere intenzivne stručne pomoći i nadzora (čl. 145.) u trajanju od tri mjeseca. Rok ne može isteći prije nego što protekne <strong>pet mjeseci od rođenja djeteta</strong>. Ako upozorenje nije dano ili rok nije protekao, sud prijedlog odbacuje. Upozorenje nije obvezno ako roditelj nije javio promjenu adrese i adresu nije moguće utvrditi; tada rok teče od prve radnje Zavoda radi utvrđivanja adrese.</p>
<h4>Pristanak i mišljenje djeteta (čl. 191.)</h4>
<ul>
<li>Dijete koje je navršilo <strong>dvanaest godina</strong> mora pristati na posvojenje. Pristanak može opozvati <strong>sve do pravomoćnosti rješenja o posvojenju</strong>, osobno na zapisnik.</li>
<li>Dijete <strong>mlađe od dvanaest godina</strong> ima pravo izraziti mišljenje; mišljenje i želje uzimaju se u obzir u skladu s dobi i zrelošću.</li>
<li>Pristanak odnosno mišljenje daje se <strong>bez nazočnosti roditelja i osoba koje ga žele posvojiti</strong>.</li>
</ul>
<h4>Pristanak skrbnika i bračnog druga (čl. 192. i 193.)</h4>
<ul>
<li>Pristanak <strong>skrbnika djeteta</strong> potreban je u slučajevima kad pristanak roditelja nije obvezan (čl. 188. st. 5.). U ostalim slučajevima skrbnik ima pravo izraziti mišljenje. Skrbnik <strong>ne može opozvati</strong> pristanak. Ako skrbnik bez opravdanog razloga odbije pristanak, sud ga može nadomjestiti; ako je skrbnik zaposlenik Zavoda, pristanak nadomješta sud.</li>
<li>Kad dijete posvaja jedan bračni ili izvanbračni drug, potreban je <strong>pristanak drugoga</strong>, koji se <strong>ne može opozvati</strong>.</li>
</ul>
<h4>Postupak davanja pristanaka (čl. 194.) i posljedice (čl. 195.)</h4>
<ul>
<li>Pristanci se daju <strong>osobno na zapisnik pred Hrvatskim zavodom za socijalni rad</strong> nadležnim prema prebivalištu ili boravištu, nakon čega se uručuje prijepis ovjerenog zapisnika.</li>
<li>Roditelj može pristati i prije pokretanja postupka zasnivanja posvojenja, ali <strong>tek kad dijete navrši šest tjedana života</strong>.</li>
<li>Prije pristanka Zavod upoznaje osobe sa svim pravnim i psihosocijalnim posljedicama.</li>
<li>Kad roditelj da pristanak, <strong>gubi pravo na ostvarivanje roditeljske skrbi</strong>, a Zavod stavlja dijete pod skrbništvo osim ako je skrbnik već imenovan.</li>
</ul>

<h3>Usporedba: tko može opozvati pristanak</h3>
<table>
<thead><tr><th>Davatelj pristanka</th><th>Opoziv</th></tr></thead>
<tbody>
<tr><td>Roditelj</td><td>Da, u roku od 30 dana od potpisivanja zapisnika</td></tr>
<tr><td>Dijete od 12 godina</td><td>Da, do pravomoćnosti rješenja o posvojenju</td></tr>
<tr><td>Skrbnik</td><td>Ne</td></tr>
<tr><td>Bračni odnosno izvanbračni drug posvojitelja</td><td>Ne</td></tr>
</tbody>
</table>

<h3>Na ispitu se pita…</h3>
<ul>
<li>Dijete mlađe od 12 godina u posvojenju: ima pravo izraziti mišljenje, ne daje pristanak (čl. 191. st. 3.).</li>
<li>Pristanak za posvojenje nije potreban od roditelja lišenog prava na roditeljsku skrb, kao ni od roditelja koji je umro, nestao ili je nepoznat.</li>
<li>Rok za odustajanje roditelja od pristanka: 30 dana.</li>
<li>Dijete nepoznatog podrijetla: nakon tri mjeseca od rođenja ili napuštanja.</li>
<li>Strani državljanin kao posvojitelj ili posvojenik: prethodno odobrenje ministarstva nadležnog za socijalnu skrb.</li>
</ul>`
    }
  },

  posvojenjePostupak: {
    id: "obb04cat",
    name: "Posvojenje: postupak i učinci",
    icon: "fa-file-signature",
    color: "#4338ca",
    flashcards: [
      {"id":"obb04c01","question":"Što je zabranjeno nakon zasnivanja posvojenja (čl. 196.)?","answer":"Osporavanje i utvrđivanje majčinstva ili očinstva.","explanation":"Podrijetlo posvojenika više se ne može osporavati ni utvrđivati."},
      {"id":"obb04c02","question":"Kakav odnos srodstva nastaje posvojenjem (čl. 197. st. 1.)?","answer":"Neraskidiv odnos srodstva između posvojitelja i njegovih srodnika s jedne te posvojenika i njegovih potomaka s druge strane.","explanation":"Uz sva prava i dužnosti koje iz srodstva proizlaze."},
      {"id":"obb04c02b","question":"Što se događa s odnosima posvojenika i njegovih krvnih srodnika?","answer":"Prestaju međusobna prava i dužnosti posvojenika i njegovih krvnih srodnika.","explanation":"Iznimka: kad dijete posvoji drug roditelja, odnos s tim roditeljem i njegovim srodnicima ostaje (čl. 197. st. 3.)."},
      {"id":"obb04c03","question":"Tko određuje osobno ime i prezime posvojeniku (čl. 198.)?","answer":"Posvojitelji određuju osobno ime; posvojenik dobiva zajedničko prezime posvojitelja.","explanation":"Bez zajedničkog prezimena određuje se prezime prema posebnom zakonu."},
      {"id":"obb04c04","question":"Može li posvojenik zadržati prijašnje ime ili prezime?","answer":"Može zadržati prijašnje ime i prezime ili dodati prezime posvojitelja, ako Zavod utvrdi da je to u interesu djeteta.","explanation":"Čl. 198. st. 3. ObZ-a."},
      {"id":"obb04c05","question":"Kad je za promjenu imena i nacionalnosti potreban pristanak posvojenika?","answer":"Kad je posvojenik navršio dvanaest godina života.","explanation":"Nacionalnost posvojeniku mogu odrediti posvojitelji (čl. 198. st. 4. i 5.)."},
      {"id":"obb04c06","question":"Kakvo je nasljedno pravo posvojenika (čl. 199.)?","answer":"Posvojenik i potomci nasljeđuju posvojitelja i njegove srodnike, a njima prestaje nasljeđivanje prema krvnim roditeljima i srodnicima.","explanation":"Iznimka: roditelj u braku ili izvanbračnoj zajednici s posvojiteljem."},
      {"id":"obb04c07","question":"Tko provodi procjenu podobnosti i postupak zasnivanja posvojenja (čl. 200.)?","answer":"Hrvatski zavod za socijalni rad (stvarna nadležnost).","explanation":"Posvojenje zasniva rješenjem Zavod, ne sud."},
      {"id":"obb04c08","question":"Koji je Zavod mjesno nadležan za procjenu podobnosti (čl. 201. st. 1.)?","answer":"Zavod mjesta prebivališta, odnosno boravišta osoba koje imaju namjeru posvojiti.","explanation":"Procjenu provodi prema potencijalnim posvojiteljima."},
      {"id":"obb04c09","question":"Koji je Zavod mjesno nadležan za postupak zasnivanja posvojenja?","answer":"Zavod nadležan prema prebivalištu, odnosno boravištu djeteta, po službenoj dužnosti.","explanation":"Čl. 201. st. 2. i čl. 208. ObZ-a."},
      {"id":"obb04c11","question":"Kako počinje postupak procjene podobnosti (čl. 203.)?","answer":"Pisanom prijavom namjere posvojenja i zahtjevom za izdavanje mišljenja o podobnosti i prikladnosti za posvojenje.","explanation":"Podnosi se Zavodu prema prebivalištu, prije pokretanja postupka zasnivanja posvojenja."},
      {"id":"obb04c12","question":"U kojem roku Zavod daje mišljenje o podobnosti i prikladnosti?","answer":"U roku od šest mjeseci od zaprimanja pisane prijave i zahtjeva.","explanation":"Nakon stručne pripreme i stručne procjene (čl. 204. st. 3.)."},
      {"id":"obb04c14","question":"Što je registar potencijalnih posvojitelja (čl. 207.)?","answer":"Popis u koji Zavod upisuje osobe s pozitivnim mišljenjem o podobnosti i prikladnosti za posvojenje.","explanation":"Najprikladniji posvojitelj bira se iz tog registra (čl. 211.)."},
      {"id":"obb04c15","question":"Tko su stranke u postupku zasnivanja posvojenja (čl. 209.)?","answer":"Dijete i najprikladniji potencijalni posvojitelj.","explanation":"Roditelji koji su pristali nepoznatom posvojitelju (nakon 30 dana), te oni čiji je pristanak nadomješten ili nije potreban, nisu stranke."},
      {"id":"obb04c16","question":"Koji roditelj nije stranka u postupku?","answer":"Roditelj koji je pristao na posvojenje nepoznatom posvojitelju (nakon 30 dana), čiji je pristanak nadomješten ili nije potreban.","explanation":"Kad dijete posvaja drug roditelja, stranka je taj drug, a ne drugi roditelj."},
      {"id":"obb04c17","question":"Prema čemu Zavod bira najprikladnijeg posvojitelja (čl. 211.)?","answer":"Prema osobinama i potrebama djeteta iz izvješća o djetetu i stručnom mišljenju o podobnosti potencijalnih posvojitelja.","explanation":"Ako je od mišljenja prošlo više od godinu dana, preispituju se okolnosti."},
      {"id":"obb04c18","question":"Što se događa prije rješenja o posvojenju (čl. 212.)?","answer":"Zavod priprema dijete i omogućuje osobne odnose s najprikladnijim posvojiteljem radi procjene hoće li posvojenje biti u skladu s dobrobiti djeteta.","explanation":"U pravilu nakon pristanka roditelja odnosno skrbnika."},
      {"id":"obb04c19","question":"Što izreka rješenja o posvojenju sadrži (čl. 213.)?","answer":"Podatke o posvojeniku, roditeljima i posvojiteljima, određenje upisuju li se posvojitelji kao roditelji te po potrebi novi OIB.","explanation":"Za upis posvojitelja kao roditelja potreban je pristanak posvojenika od dvanaest godina."},
      {"id":"obb04c20","question":"Tko odlučuje o žalbi protiv rješenja o posvojenju i kada je posvojenje zasnovano (čl. 214.)?","answer":"Žalbu rješava ministarstvo nadležno za socijalnu skrb, a posvojenje je zasnovano pravomoćnošću rješenja.","explanation":"Pravomoćno rješenje odmah se dostavlja matičaru."},
      {"id":"obb04c21","question":"Što matičar upisuje nakon posvojenja (čl. 215.)?","answer":"Bilješku o posvojenju i novi temeljni upis rođenja prema rješenju; na temelju starog upisa isprave se više ne izdaju.","explanation":"Posvojitelji se upisuju kao roditelji ako je tako određeno rješenjem."},
      {"id":"obb04c22","question":"Što je pravo djeteta na informaciju o posvojenju (čl. 206.)?","answer":"Posvojitelji se savjetuju da djetetu kažu da je posvojeno najkasnije do sedme godine; starijem odmah po zasnivanju posvojenja.","explanation":"Zavod o tome upoznaje potencijalne posvojitelje."},
      {"id":"obb04c23","question":"Tko ima uvid u spise o posvojenju (čl. 217.)?","answer":"Punoljetni posvojenik, posvojitelj i roditelj koji je pristao na poznatog posvojitelja; maloljetni posvojenik ako je to u njegovu interesu.","explanation":"Bliži krvni srodnici samo uz pristanak punoljetnog posvojenika."}
    ],
    quiz: [
      {"id":"obb04q01","question":"Posvojenjem nastaje neraskidiv odnos srodstva između posvojenika i:","options":["posvojitelja i njegovih srodnika","samo posvojitelja","krvnih srodnika posvojenika","posvojitelja bez njegovih srodnika"],"correct":0},
      {"id":"obb04q02","question":"Nakon zasnivanja posvojenja nije dopušteno:","options":["određivanje prezimena posvojeniku","uvid posvojenika u spise predmeta","osporavanje i utvrđivanje majčinstva i očinstva","žalba ministarstvu nadležnom za poslove socijalne skrbi"],"correct":2},
      {"id":"obb04q03","question":"Posvojenje zasniva rješenjem:","options":["općinski sud u izvanparničnom postupku","Hrvatski zavod za socijalni rad","matičar nadležan prema prebivalištu","Centar za posebno skrbništvo"],"correct":1},
      {"id":"obb04q04","question":"Za procjenu podobnosti i prikladnosti mjesno je nadležan Zavod prema prebivalištu:","options":["djeteta koje se posvaja","krvnih roditelja djeteta","osoba koje namjeravaju posvojiti","ustanove u kojoj je dijete smješteno"],"correct":2},
      {"id":"obb04q05","question":"Mišljenje o podobnosti i prikladnosti za posvojenje Zavod daje u roku od:","options":["tri mjeseca od zaprimanja prijave","šest tjedana od zaprimanja prijave","godinu dana od zaprimanja prijave","šest mjeseci od zaprimanja prijave"],"correct":3},
      {"id":"obb04q06","question":"Stranke u postupku zasnivanja posvojenja su:","options":["dijete i najprikladniji potencijalni posvojitelj","dijete i oba njegova krvna roditelja kao stranke","posvojitelj i Hrvatski zavod za socijalni rad","roditelji djeteta i njegov skrbnik"],"correct":0},
      {"id":"obb04q07","question":"Posvojitelji se u maticu rođenih upisuju kao roditelji, osim ako Zavod utvrdi da:","options":["to nije u interesu djeteta","posvojitelji nemaju zajedničko prezime","posvojenik nije državljanin Hrvatske","roditelji nisu dali pristanak u roku"],"correct":0},
      {"id":"obb04q08","question":"Protiv rješenja o zasnivanju posvojenja žalba se podnosi:","options":["županijskom sudu nadležnom prema djetetu","Ustavnom sudu Republike Hrvatske","ministarstvu nadležnom za socijalnu skrb","Hrvatskom zavodu za socijalni rad"],"correct":2},
      {"id":"obb04q09","question":"Posvojitelje se savjetuje da djetetu kažu da je posvojeno najkasnije do:","options":["pete godine života","sedme godine života","dvanaeste godine života","punoljetnosti djeteta"],"correct":1},
      {"id":"obb04q10","question":"U postupku posvojenja javnost je:","options":["isključena","dopuštena uz pristanak djeteta","dopuštena za bliske srodnike","isključena samo na prijedlog stranke"],"correct":0},
      {"id":"obb04q11","question":"Posvojenje je zasnovano kada:","options":["posvojitelji dobiju mišljenje o podobnosti","dijete započne život s posvojiteljima","rješenje o posvojenju postane pravomoćno","matičar upiše bilješku o posvojenju"],"correct":2},
      {"id":"obb04q12","question":"Kad dijete posvoji bračni drug njegova roditelja, tada:","options":["prestaju sva prava i dužnosti prema tom roditelju i njegovim srodnicima","ne prestaju prava i dužnosti prema tom roditelju i njegovim srodnicima","posvojenik gubi pravo nasljeđivanja svojega roditelja","taj roditelj postaje stranka samo uz sudsku odluku"],"correct":1},
      {"id":"obb04q13","question":"Podaci o posvojenju su:","options":["javni nakon pravomoćnosti rješenja","javni za sve srodnike posvojenika","dostupni svakome uz plaćanje pristojbe","službena tajna"],"correct":3}
    ],
    fillBlanks: [
      {"id":"obb04f01","sentence":"Posvojenjem nastaje _______ odnos srodstva između posvojenika i posvojitelja.","answer":"neraskidiv","hint":"Pridjev od deset slova; takvo je srodstvo nakon posvojenja."},
      {"id":"obb04f02","sentence":"Posvojenik dobiva zajedničko _______ posvojitelja.","answer":"prezime","hint":"Dio osobnog imena koji se nasljeđuje u obitelji."},
      {"id":"obb04f03","sentence":"Posvojenje je zasnovano kad rješenje o posvojenju postane _______.","answer":"pravomoćno","hint":"Pridjev vezan uz žalbu: više se ne može pobijati redovnim putem."},
      {"id":"obb04f04","sentence":"Osobe s pozitivnim mišljenjem o podobnosti upisuju se u _______ potencijalnih posvojitelja.","answer":"registar","hint":"Službeni popis."},
      {"id":"obb04f05","sentence":"Postupak zasnivanja posvojenja pokreće se po _______ dužnosti.","answer":"službenoj","hint":"Pokreće ga tijelo, a ne stranka."},
      {"id":"obb04f06","sentence":"Hrvatski zavod za socijalni rad daje mišljenje o podobnosti u roku od šest _______.","answer":"mjeseci","hint":"Jedinica vremena veća od tjedna."},
      {"id":"obb04f07","sentence":"Posvojitelje se savjetuje da djetetu kažu da je posvojeno najkasnije do _______ godine života.","answer":"sedme","hint":"Redni broj, školska dob."}
    ],
    learn: {
      id: "obb04lrn",
      title: "Posvojenje: postupak i učinci",
      content: `<h3>Pravni učinci posvojenja (čl. 196. do 199. ObZ-a)</h3>
<h4>Zabrana osporavanja podrijetla (čl. 196.)</h4>
<p>Nakon zasnivanja posvojenja <strong>nije dopušteno osporavanje ni utvrđivanje majčinstva ili očinstva</strong>.</p>
<h4>Srodstvo (čl. 197.)</h4>
<ul>
<li>Posvojenjem nastaje između posvojitelja i njegovih srodnika s jedne strane te posvojenika i njegovih potomaka s druge strane <strong>neraskidiv odnos srodstva</strong> sa svim pravima i dužnostima.</li>
<li>Posvojenjem <strong>prestaju</strong> međusobna prava i dužnosti posvojenika i njegovih krvnih srodnika.</li>
<li>Iznimka: ako dijete posvoji bračni ili izvanbračni drug roditelja djeteta, <strong>ne prestaju</strong> prava i dužnosti između posvojenika i onog roditelja koji je u braku ili izvanbračnoj zajednici s posvojiteljem te krvnih srodnika toga roditelja.</li>
</ul>
<h4>Osobno ime i nacionalnost (čl. 198.)</h4>
<ul>
<li>Posvojitelji <strong>određuju osobno ime</strong> posvojeniku.</li>
<li>Posvojenik dobiva <strong>zajedničko prezime posvojitelja</strong>; ako ga nemaju, prezime se određuje prema posebnom zakonu.</li>
<li>Posvojenik može zadržati ime i prezime koje je imao ili svojem prezimenu dodati prezime posvojitelja ako Zavod utvrdi da je to u interesu djeteta.</li>
<li>Posvojitelji mogu odrediti <strong>nacionalnost</strong> posvojeniku.</li>
<li>Za promjenu imena i nacionalnosti potreban je <strong>pristanak posvojenika od dvanaest godina</strong>.</li>
</ul>
<h4>Nasljeđivanje (čl. 199.)</h4>
<ul>
<li>Posvojenik i njegovi potomci stječu pravo nasljeđivanja posvojitelja, njegovih krvnih srodnika i srodnika po posvojenju. Isto vrijedi obrnuto: posvojitelj i njegovi srodnici nasljeđuju posvojenika i njegove potomke.</li>
<li>Prestaje pravo nasljeđivanja posvojenika prema roditeljima i drugim krvnim srodnicima, osim prema roditelju koji je u braku ili izvanbračnoj zajednici s posvojiteljem te prema njegovim srodnicima.</li>
</ul>

<h3>Nadležnost i opća načela postupka (čl. 200. do 202.)</h3>
<table>
<thead><tr><th>Pitanje</th><th>Odgovor</th><th>Članak</th></tr></thead>
<tbody>
<tr><td>Stvarna nadležnost</td><td>Hrvatski zavod za socijalni rad provodi procjenu podobnosti i prikladnosti i postupak zasnivanja posvojenja</td><td>200.</td></tr>
<tr><td>Mjesna nadležnost za procjenu</td><td>Zavod prema prebivalištu, odnosno boravištu osoba koje namjeravaju posvojiti</td><td>201. st. 1.</td></tr>
<tr><td>Mjesna nadležnost za zasnivanje</td><td>Zavod prema prebivalištu, odnosno boravištu djeteta (po službenoj dužnosti)</td><td>201. st. 2.</td></tr>
<tr><td>Javnost</td><td>Isključena; zaštita osobnih podataka</td><td>202.</td></tr>
</tbody>
</table>
<p>Posvojenje se dakle <strong>zasniva upravnim rješenjem Zavoda</strong>, a ne sudskom odlukom. Sud se pojavljuje samo kad nadomješta pristanak roditelja ili skrbnika.</p>

<h3>Procjena podobnosti i prikladnosti (čl. 203. do 207.)</h3>
<ol>
<li><strong>Prijava namjere</strong> (čl. 203.): osoba ili bračni odnosno izvanbračni drugovi podnose Zavodu prema svom prebivalištu pisanu prijavu namjere posvojenja i zahtjev za izdavanje mišljenja o podobnosti i prikladnosti.</li>
<li><strong>Provjera pretpostavki</strong> (čl. 204. st. 1.): Zavod utvrđuje ispunjavaju li pretpostavke iz čl. 184. do 187. (dob, status, državljanstvo, zabrane) te procjenjuje podobnost i prikladnost.</li>
<li><strong>Stručna priprema</strong> (čl. 204. st. 2. i čl. 205.): osobe koje ispunjavaju pretpostavke obvezne su sudjelovati u programu stručne pripreme. Provode ga stručni radnici Zavoda ili druge ustanove socijalne skrbi te ovlaštene organizacije civilnog društva.</li>
<li><strong>Mišljenje</strong> (čl. 204. st. 3.): nakon pripreme i stručne procjene Zavod daje mišljenje u roku od <strong>šest mjeseci</strong> od zaprimanja prijave i zahtjeva.</li>
<li><strong>Upis u registar</strong> (čl. 207.): na temelju pozitivnog mišljenja potencijalni se posvojitelji upisuju u <strong>registar potencijalnih posvojitelja</strong>.</li>
</ol>
<p>Ministar nadležan za socijalnu skrb pravilnikom propisuje elemente podobnosti, sadržaj mišljenja, metode, sadržaj izvješća o djetetu te vođenje registra potencijalnih posvojitelja i registra posvojenja.</p>
<h4>Pravo djeteta na informaciju o posvojenju (čl. 206.)</h4>
<p>Zavod upoznaje potencijalne posvojitelje s <strong>pravom djeteta da od posvojitelja dozna da je posvojeno</strong>. Savjetuje im se da djetetu to kažu <strong>najkasnije do sedme godine</strong>, a ako je starije, <strong>odmah nakon zasnivanja posvojenja</strong>.</p>

<h3>Postupak zasnivanja posvojenja (čl. 208. do 216.)</h3>
<h4>Pokretanje i stranke</h4>
<ul>
<li>Postupak pokreće i vodi <strong>po službenoj dužnosti</strong> Zavod nadležan prema prebivalištu ili boravištu djeteta (čl. 208.).</li>
<li>Stranke su <strong>dijete i najprikladniji potencijalni posvojitelj</strong> (čl. 209. st. 1.).</li>
<li>Nisu stranke: roditelj koji je pristao da dijete posvoje njemu nepoznati posvojitelji nakon isteka 30 dana od potpisivanja zapisnika; roditelj čiji je pristanak nadomješten rješenjem suda; roditelj čiji pristanak nije potreban.</li>
<li>Kad dijete posvaja bračni ili izvanbračni drug roditelja, njegov drug je stranka, a drugi roditelj, nakon isteka 30 dana od pristanka, nije.</li>
</ul>
<h4>Mišljenje srodnika i roditelja (čl. 210.)</h4>
<p>Zavod po potrebi saslušava bliske srodnike djeteta. Roditelju lišenom prava na roditeljsku skrb daje mogućnost izraziti mišljenje; to mišljenje <strong>nije obvezujuće</strong>, ali se uzima u obzir u stručnoj procjeni. Zavod pritom vodi računa o tajnosti postupka.</p>
<h4>Izbor najprikladnijeg posvojitelja (čl. 211.)</h4>
<p>Zavod među posvojiteljima upisanim u registar bira onoga koji je najprikladniji za određeno dijete, uzimajući u obzir <strong>osobine i potrebe djeteta iz izvješća o djetetu</strong> te <strong>stručno mišljenje o podobnosti</strong>. Ako je od mišljenja do pokretanja postupka proteklo više od godinu dana, Zavod prebivališta posvojitelja bez odgode preispituje jesu li se okolnosti promijenile.</p>
<h4>Priprema djeteta i osobni odnosi (čl. 212.)</h4>
<ul>
<li>Prije rješenja Zavod priprema dijete i omogućuje najprikladnijem posvojitelju <strong>osobne odnose</strong> radi procjene hoće li posvojenje biti u skladu s dobrobiti djeteta.</li>
<li>Osobni odnosi mogu se omogućiti samo s najprikladnijim posvojiteljem i <strong>nakon pristanka roditelja odnosno skrbnika</strong>. Iznimno i bez pristanka ako je pokrenut sudski postupak nadomještanja pristanka (čl. 190. st. 1. t. 1. i 3.).</li>
<li>Posvojitelj kod kojeg dijete boravi ima pravo, dužnost i odgovornost svakodnevno se skrbiti o djetetu.</li>
</ul>
<h4>Izreka rješenja o posvojenju (čl. 213.)</h4>
<p>Izreka sadrži:</p>
<ul>
<li>podatke o <strong>posvojeniku</strong> (ime, spol, datum i sat rođenja, mjesto, nacionalnost, državljanstvo, upis u maticu);</li>
<li>podatke o <strong>roditeljima</strong> i <strong>posvojiteljima</strong> (OIB, ime, datum i mjesto rođenja, nacionalnost, državljanstvo, zanimanje, prebivalište);</li>
<li>određenje da se posvojitelji <strong>upisuju, odnosno ne upisuju kao roditelji</strong>;</li>
<li>određenje da se djetetu određuje novi OIB, ako je potrebno radi zaštite njegovih prava i interesa.</li>
</ul>
<p>Posvojitelji se upisuju kao roditelji, osim ako Zavod utvrdi da to nije u interesu djeteta. Za takvo određenje potreban je pristanak posvojenika koji je navršio dvanaest godina.</p>
<h4>Žalba, pravomoćnost i upis (čl. 214. i 215.)</h4>
<ul>
<li>Žalba protiv rješenja podnosi se <strong>ministarstvu nadležnom za socijalnu skrb</strong>.</li>
<li>Posvojenje je zasnovano kad rješenje postane <strong>pravomoćno</strong>.</li>
<li>Zavod pravomoćno rješenje odmah dostavlja matičaru te Zavodu prebivališta posvojitelja.</li>
<li>Matičar upisuje bilješku o posvojenju (na temelju staroga upisa isprave se više ne izdaju), zatim vrši <strong>novi temeljni upis rođenja</strong> prema rješenju i, ako je određeno, upisuje novi OIB.</li>
</ul>
<h4>Pomoć i potpora nakon posvojenja (čl. 216.)</h4>
<p>Zavod je dužan djetetu i posvojitelju osigurati savjetodavnu pomoć i potporu i nakon zasnivanja posvojenja. Zavod prebivališta posvojitelja prati prilagodbu djeteta te nakon isteka <strong>šest mjeseci</strong> od zasnivanja sastavlja izvješće.</p>

<h3>Tajnost i uvid u podatke (čl. 217.)</h3>
<ul>
<li>Zavod vodi spise i očevidnik o predmetima posvojenja. Podaci o posvojenju su <strong>službena tajna</strong>.</li>
<li>Uvid u spise i maticu rođenih dopušta se <strong>punoljetnom posvojeniku, posvojitelju i roditelju koji je pristao</strong> na poznatog posvojitelja (odnosno na drug roditelja).</li>
<li><strong>Maloljetnom posvojeniku</strong> uvid se dopušta ako Zavod utvrdi da je u njegovu interesu.</li>
<li><strong>Bližim krvnim srodnicima</strong> posvojenika uvid se dopušta ako Zavod pribavi pristanak punoljetnog posvojenika.</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li>Stvarna i mjesna nadležnost kod posvojenja (čl. 200. i 201.).</li>
<li>Tko su stranke u postupku zasnivanja posvojenja (čl. 209.).</li>
<li>Kada bliži srodnici mogu tražiti uvid u spis: uz pristanak punoljetnog posvojenika.</li>
<li>Rok za mišljenje o podobnosti: šest mjeseci; rok za opoziv pristanka roditelja: 30 dana.</li>
<li>Žalba protiv rješenja o posvojenju: ministarstvu nadležnom za socijalnu skrb.</li>
</ul>`
    }
  },

  skrbnistvoOpce: {
    id: "obb05cat",
    name: "Skrbništvo: pojam, načela, nadležnost i skrbnik",
    icon: "fa-user-shield",
    color: "#0f766e",
    flashcards: [
      {"id":"obb05c01","question":"Što je skrbništvo (čl. 218. ObZ-a)?","answer":"Oblik zaštite djeteta bez roditeljske skrbi, osobe lišene poslovne sposobnosti i osobe koja iz drugih razloga ne može štititi svoja prava i interese.","explanation":"Tri skupine štićenika; skrbništvo je supsidijarno prema roditeljskoj skrbi."},
      {"id":"obb05c02","question":"Koja je svrha skrbništva za dijete, a koja za punoljetnu osobu (čl. 219.)?","answer":"Djetetu se skrbništvom nadomješta roditeljska skrb; punoljetnom se štiti ono što mu je odlukom suda o lišenju poslovne sposobnosti ograničeno.","explanation":"Kod punoljetnih skrbništvo je ograničeno opsegom sudske odluke."},
      {"id":"obb05c03","question":"Tko je štićenik i što mu zakon izričito jamči (čl. 220.)?","answer":"Štićenik je osoba pod skrbništvom; dostojanstvo mu je nepovredivo i štićen je od zlostavljanja i ponižavajućeg postupanja.","explanation":"Zaštita dostojanstva je temeljno načelo svih oblika skrbništva."},
      {"id":"obb05c05","question":"Tko obavlja poslove skrbništva (čl. 222.)?","answer":"Hrvatski zavod za socijalni rad, skrbnik i posebni skrbnik.","explanation":"Prema važećem tekstu to je Zavod, a ne više centar za socijalnu skrb."},
      {"id":"obb05c07","question":"Koga se imenuje skrbnikom (čl. 247. st. 1.)?","answer":"Osobu s osobinama i sposobnostima za skrbništvo koja pristane biti skrbnikom, ako je to za dobrobit štićenika.","explanation":"Imenuje ga rješenjem Hrvatski zavod za socijalni rad."},
      {"id":"obb05c08","question":"Tko ima prednost pri izboru skrbnika osobi lišenoj poslovne sposobnosti?","answer":"Roditelj ili roditelji koji pristanu i sposobni su skrbiti se o punoljetnom djetetu — u pravilu imaju prednost pred ostalima.","explanation":"Čl. 247. st. 2.; prednost je pravilo, a ne apsolutno pravo."},
      {"id":"obb05c09","question":"Što je zamjenik skrbnika (čl. 247. st. 4.)?","answer":"Osoba koju Zavod može imenovati rješenjem uz skrbnika; ispunjava uvjete za skrbnika i do imenovanja skrbnikom smije donositi samo hitne odluke.","explanation":"Preuzima dužnost kad skrbnik umre, samovoljno prestane ili bude razriješen."},
      {"id":"obb05c10","question":"Što je anticipirana naredba u skrbništvu?","answer":"Javnobilježnička isprava u kojoj osoba unaprijed određuje koga želi za skrbnika (ili što želi u pogledu zdravlja) za slučaj lišenja poslovne sposobnosti.","explanation":"Zavod je dužan imenovati tu osobu ako ispunjava ostale pretpostavke (čl. 247. st. 5.)."},
      {"id":"obb05c11","question":"Tko ne može biti skrbnik (čl. 248.)?","answer":"Lišen roditeljske skrbi ili poslovne sposobnosti, suprotstavljenih interesa, nepodoban te osoba s kojom je štićenik sklopio ugovor o doživotnom/dosmrtnom uzdržavanju.","explanation":"Isto vrijedi i ako je takav ugovor sklopljen s bračnim ili izvanbračnim drugom skrbnika."},
      {"id":"obb05c12","question":"Može li stručni radnik Zavoda biti skrbnik?","answer":"Može, ako to zahtijevaju okolnosti i dobrobit štićenika; pristanak mu nije potreban. Ne može ravnatelj ni službenik za pravne poslove skrbništva.","explanation":"Čl. 247. st. 6. i 7."},
      {"id":"obb05c13","question":"Koje su osnovne dužnosti skrbnika (čl. 252.)?","answer":"Osposobljavati štićenika za samostalan život, savjesno skrbiti o osobnim i imovinskim pravima te dobrobiti i uvažavati njegove želje, osim ako su protivne dobrobiti.","explanation":"O razlozima odbijanja želja skrbnik sastavlja bilješku uz izvješće o radu."},
      {"id":"obb05c14","question":"Kojim redom se namiruju izdaci za životne potrebe štićenika (čl. 256.)?","answer":"Iz prihoda štićenika, sredstava obveznika uzdržavanja, socijalne skrbi, štićenikove imovine i drugih izvora.","explanation":"Iznimno, radi dobrobiti, prije socijalne skrbi može se posegnuti za imovinom koja ne služi osnovnim potrebama."},
      {"id":"obb05c15","question":"Za što skrbnik treba prethodno odobrenje Zavoda (čl. 259. i 261.)?","answer":"Za važnije mjere o osobi, zdravlju i imovini štićenika, npr. otuđenje ili opterećenje nekretnina, smještaj u dom, promjena prebivališta.","explanation":"Redovite poslove i redovito upravljanje imovinom skrbnik obavlja samostalno."},
      {"id":"obb05c16","question":"Koliko imovine skrbnik u pravilu smije otuđiti ili opteretiti (čl. 261. st. 4.)?","answer":"Najviše dvije trećine ukupne vrijednosti štićenikove imovine.","explanation":"Uz prethodno odobrenje Zavoda, koji određuje namjenu sredstava i nadzire njihovu upotrebu."},
      {"id":"obb05c17","question":"Što samo sud može odlučiti o zdravlju štićenika (čl. 260.)?","answer":"Sterilizaciju, doniranje tkiva i organa te mjere za održavanje na životu — na prijedlog štićenika ili skrbnika.","explanation":"Sud odlučuje u izvanparničnom postupku u roku od 15 dana od pokretanja (čl. 504.)."},
      {"id":"obb05c18","question":"Koliko često skrbnik podnosi izvješće o radu (čl. 262.)?","answer":"Svakih šest mjeseci i kad to zatraži Zavod; skrbnik obveznik uzdržavanja štićenika podnosi ga svake godine.","explanation":"Primjerak izvješća dostavlja se štićeniku koji je navršio 14 godina."},
      {"id":"obb05c19","question":"Kada skrbnik nema pravo na naknadu (čl. 263. st. 3. i 6.)?","answer":"Kad je dužan uzdržavati štićenika; zaposlenik Zavoda ima pravo samo za poslove izvan radnog vremena uz posebno odobrenje ravnatelja.","explanation":"Inače skrbnik ima pravo na mjesečnu naknadu i naknadu opravdanih troškova."},
      {"id":"obb05c20","question":"Kada Zavod razrješuje skrbnika (čl. 267.)?","answer":"Kad je nemaran, ugrožava štićenikove interese, zloupotrebljava ovlasti ili bi drugi skrbnik bio korisniji; te na skrbnikov zahtjev, najkasnije u roku od dva mjeseca.","explanation":"Prije razrješenja traži se štićenikovo mišljenje, uz zapisnik; novi skrbnik imenuje se bez odgode."},
      {"id":"obb05c21","question":"Prema čemu se određuje mjesna nadležnost Zavoda u skrbništvu (čl. 270. i 271.)?","answer":"Prema prebivalištu ili boravištu osobe koju treba staviti pod skrbništvo; za dijete smješteno izvan obitelji prema njegovu posljednjem prebivalištu.","explanation":"Promjenom prebivališta štićenika mijenja se nadležnost (čl. 272.), osim za dijete smješteno izvan obitelji."},
      {"id":"obb05c22","question":"Kako se pokreće postupak stavljanja pod skrbništvo (čl. 273.)?","answer":"Po službenoj dužnosti, a Zavod postupa i na temelju neposrednog saznanja ili obavijesti matičara, tijela, srodnika, ustanova i izabranog liječnika.","explanation":"Odmah poduzima mjere zaštite osobnih i imovinskih prava osobe (čl. 274.)."},
      {"id":"obb05c23","question":"Tko može podnijeti žalbu protiv rješenja o skrbništvu i kome (čl. 278.)?","answer":"Dijete od 14 godina i štićenik lišen poslovne sposobnosti te osoba iz anticipirane naredbe i imenovani skrbnik — ministarstvu nadležnom za socijalnu skrb.","explanation":"Žalba ne odgađa izvršenje rješenja."}
    ],
    quiz: [
      {"id":"obb05q01","question":"Tko prema važećem Obiteljskom zakonu donosi rješenje o imenovanju skrbnika?","options":["Općinski sud u izvanparničnom postupku","Hrvatski zavod za socijalni rad","Ministarstvo nadležno za socijalnu skrb","Centar za posebno skrbništvo"],"correct":1},
      {"id":"obb05q02","question":"Kada skrbnik nema pravo na mjesečnu naknadu za svoj rad?","options":["Kad je štićenik dijete, a ne punoljetna osoba","Kad je imenovan na prijedlog štićenika","Kad je dužan uzdržavati štićenika","Kad štićenik nema vlastitih prihoda"],"correct":2},
      {"id":"obb05q03","question":"Koja od navedenih osoba MOŽE biti imenovana skrbnikom (ako ispunjava ostale uvjete)?","options":["Osoba lišena prava na roditeljsku skrb","Osoba s čijim je bračnim drugom štićenik sklopio ugovor o dosmrtnom uzdržavanju","Osoba lišena poslovne sposobnosti","Stručni radnik Zavoda, ako to zahtijevaju okolnosti i dobrobit štićenika"],"correct":3},
      {"id":"obb05q04","question":"Na što skrbnik ima pravo prema Obiteljskom zakonu?","options":["Pravo na naknadu opravdanih troškova i mjesečnu naknadu","Pravo na jednu trećinu štićenikove imovine kao nagradu","Pravo samostalno otuđiti štićenikove nekretnine","Pravo uskratiti izvješće o radu ako štićenik nema imovinu"],"correct":0},
      {"id":"obb05q05","question":"U kojem roku skrbnik koji nije obveznik uzdržavanja štićenika podnosi redovito izvješće o radu i stanju štićenikove imovine?","options":["Svake godine, neovisno o zahtjevu Zavoda","Svaka tri mjeseca, uz zahtjev štićenika","Svake tri godine, uz preispitivanje skrbništva","Svakih šest mjeseci"],"correct":3},
      {"id":"obb05q06","question":"Koliko često stručni radnik Zavoda mora obići štićenika?","options":["Najmanje četiri puta godišnje","Najmanje jednom mjesečno tijekom godine","Najmanje dvaput godišnje i na zahtjev","Najmanje jednom godišnje i na zahtjev"],"correct":0},
      {"id":"obb05q07","question":"Što skrbnik smije poduzeti samo uz prethodno odobrenje Hrvatskog zavoda za socijalni rad?","options":["Plaćati štićenikove tekuće račune za režije i komunalije svaki mjesec","Zaključiti ugovor kojim otuđuje štićenikove nekretnine","Kupovati namirnice i odjeću za potrebe štićenika","Redovito upravljati štićenikovim novčanim primanjima"],"correct":1},
      {"id":"obb05q08","question":"Tko je ovlašten odlučiti o sterilizaciji štićenika lišenog poslovne sposobnosti u tom dijelu?","options":["Skrbnik uz odobrenje Zavoda","Zavod na prijedlog skrbnika","Sud u izvanparničnom postupku","Izabrani liječnik obiteljske medicine"],"correct":2},
      {"id":"obb05q09","question":"U kojem najduljem roku Zavod mora razriješiti skrbnika koji sam zatraži razrješenje?","options":["Odmah, istoga dana kad je zahtjev podnesen","U roku od osam dana od podnošenja zahtjeva","U roku od 30 dana od podnošenja zahtjeva","U roku od dva mjeseca"],"correct":3},
      {"id":"obb05q10","question":"Koliki najviši dio ukupne vrijednosti štićenikove imovine skrbnik u pravilu smije otuđiti ili opteretiti?","options":["Najviše dvije trećine","Najviše polovica","Najviše jedna četvrtina","Najviše tri četvrtine"],"correct":0},
      {"id":"obb05q11","question":"Prema kojem kriteriju se određuje mjesna nadležnost Zavoda za stavljanje osobe pod skrbništvo?","options":["Prema mjestu rođenja štićenika","Prema prebivalištu ili boravištu osobe koju treba staviti pod skrbništvo","Prema prebivalištu osobe koja je podnijela obavijest o potrebi skrbništva","Prema mjestu gdje se nalazi većina štićenikove imovine"],"correct":1},
      {"id":"obb05q12","question":"Kojim redom se namiruju izdaci za životne potrebe štićenika lišenog poslovne sposobnosti glede imovine?","options":["Imovina štićenika, socijalna skrb, prihodi štićenika, obveznici uzdržavanja","Socijalna skrb, prihodi štićenika, obveznici uzdržavanja, imovina","Prihodi štićenika, obveznici uzdržavanja, socijalna skrb, imovina štićenika","Obveznici uzdržavanja, prihodi štićenika, imovina, socijalna skrb"],"correct":2},
      {"id":"obb05q13","question":"Što je anticipirana naredba u kontekstu skrbništva?","options":["Odluka suda o preispitivanju potrebe skrbništva nakon tri godine skrbničke zaštite","Rješenje Zavoda o privremenom imenovanju skrbnika do odluke nadležnog suda","Pisano očitovanje skrbnika o planu rada i troškovima za iduće razdoblje","Javnobilježnička isprava kojom osoba unaprijed određuje koga želi za skrbnika"],"correct":3}
    ],
    fillBlanks: [
      {"id":"obb05f01","sentence":"Skrbnik je dužan svakih _______ mjeseci podnijeti izvješće o svojem radu i stanju štićenikove imovine.","answer":"šest","hint":"Redoviti razmak izvješćivanja iz čl. 262. st. 1."},
      {"id":"obb05f02","sentence":"Stručni radnik Zavoda dužan je štićenika obići najmanje _______ puta godišnje.","answer":"četiri","hint":"Čl. 277. st. 1."},
      {"id":"obb05f03","sentence":"Skrbnik u pravilu ne može opteretiti ili otuđiti više od _______ ukupne vrijednosti štićenikove imovine.","answer":"dvije trećine","hint":"Razlomak vrijednosti imovine (čl. 261. st. 4.)"},
      {"id":"obb05f04","sentence":"Skrbnik koji je dužan uzdržavati štićenika nema pravo na _______ za svoj rad.","answer":"naknadu","hint":"Čl. 263. st. 3."},
      {"id":"obb05f05","sentence":"Samo _______ može u izvanparničnom postupku odlučiti o sterilizaciji štićenika i mjerama za održavanje na životu.","answer":"sud","hint":"Čl. 260."},
      {"id":"obb05f06","sentence":"Skrbnik ne može biti osoba s kojom je štićenik sklopio ugovor o doživotnom ili dosmrtnom _______.","answer":"uzdržavanju","hint":"Čl. 248. t. 5."},
      {"id":"obb05f07","sentence":"Zavod će razriješiti skrbnika kad on to zatraži, a najkasnije u roku od _______ mjeseca od podnošenja zahtjeva.","answer":"dva","hint":"Čl. 267. st. 3."},
      {"id":"obb05f08","sentence":"Žalba protiv rješenja o imenovanju ili razrješenju skrbnika podnosi se ministarstvu nadležnom za poslove _______ skrbi.","answer":"socijalne","hint":"Resor ministarstva (čl. 278.)"}
    ],
    learn: {
      id: "obb05lrn",
      title: "Skrbništvo: pojam, načela, nadležnost i skrbnik",
      content: `<h3>1. Pojam i svrha skrbništva (čl. 218.–223. ObZ-a)</h3>
<p><strong>Skrbništvo</strong> je oblik zaštite <strong>djeteta bez roditeljske skrbi</strong>, <strong>osobe lišene poslovne sposobnosti</strong> i osobe koja <strong>iz drugih razloga nije u mogućnosti štititi svoja prava i interese</strong> (čl. 218.). Djetetu štićeniku skrbništvom se <strong>nadomješta roditeljska skrb</strong>; punoljetnom štićeniku lišenom poslovne sposobnosti osigurava se zaštita samo onih prava i interesa koji su mu odlukom suda ograničeni (čl. 219.).</p>
<p><strong>Štićenik</strong> je osoba pod skrbništvom. Njegovo je <strong>dostojanstvo nepovredivo</strong> i zaštićen je od zlostavljanja i ponižavajućeg postupanja (čl. 220.). Skrbnička zaštita mora biti <strong>primjerena, individualizirana i u skladu s dobrobiti štićenika</strong> (čl. 221.). Poslove skrbništva obavljaju <strong>Hrvatski zavod za socijalni rad, skrbnik i posebni skrbnik</strong> (čl. 222.). Pazi: skripta govori o „centru za socijalnu skrb” (CZSS), a važeći zakon o Hrvatskom zavodu za socijalni rad.</p>
<p><strong>Prestanak skrbništva:</strong> smrću štićenika ili prestankom okolnosti zbog kojih je osoba pod skrbništvom (čl. 223.). Posebna pravila: dijete — stjecanjem poslovne sposobnosti, posvojenjem, prestankom razloga iz čl. 224. ili smrću (čl. 231.); punoljetni — pravomoćnošću rješenja o vraćanju poslovne sposobnosti ili smrću (čl. 239.).</p>

<h3>2. Načela i suvremene tendencije</h3>
<p>Suvremeno skrbništvo napušta model „zamjene volje” u korist <strong>podrške</strong>. To se vidi u načelima (osobito čl. 233. za punoljetne):</p>
<ul>
<li><strong>Najmanje ograničavajuća mjera:</strong> zaštitu valja, ako je moguće, osigurati drugim sredstvima prije lišenja poslovne sposobnosti, uz što manja ograničenja prava štićenika.</li>
<li><strong>Djelomično lišenje:</strong> sud osobu lišava poslovne sposobnosti samo u dijelu u kojem se ne može brinuti o svojim pravima (potpuno lišenje samo iznimno, vidi sljedeću kategoriju).</li>
<li><strong>Poštovanje volje:</strong> uzimaju se u obzir sadašnji i ranije izraženi stavovi (anticipirana naredba); skrbnik prihvaća želje štićenika osim ako su protivne njegovoj dobrobiti.</li>
<li><strong>Poticanje samostalnosti:</strong> osposobljavanje za samostalan život i podrška u odlučivanju.</li>
</ul>

<h3>3. Imenovanje skrbnika (čl. 247.)</h3>
<p>Skrbnika imenuje <strong>rješenjem Hrvatski zavod za socijalni rad</strong>: osobu koja <strong>ima osobine i sposobnosti</strong> za skrbništvo, <strong>pristane</strong> i ako je to <strong>za dobrobit štićenika</strong>.</p>
<ul>
<li><strong>Roditelj ima prednost</strong> (u pravilu) ako pristaje i sposoban je skrbiti o punoljetnom djetetu lišenom poslovne sposobnosti.</li>
<li>Zavod može imenovati <strong>više skrbnika</strong> i odrediti odlučuju li zajednički ili samostalno.</li>
<li><strong>Zamjenik skrbnika</strong> mora ispunjavati uvjete za skrbnika; do imenovanja skrbnikom smije donositi samo hitne odluke.</li>
<li><strong>Anticipirana naredba</strong> (javnobilježnička isprava): osobe koje je štićenik unaprijed odredio imenuju se ako su ispunjene ostale pretpostavke.</li>
<li><strong>Stručni radnik Zavoda</strong> može biti skrbnik ako to zahtijevaju okolnosti i dobrobit štićenika; <em>pristanak nije potreban</em>; ne može ravnatelj ni službenik za pravne poslove skrbništva.</li>
<li>Zavod štićenika upoznaje s osobom koju namjerava imenovati i traži njegovo mišljenje.</li>
</ul>

<h3>4. Zapreke za imenovanje (čl. 248.)</h3>
<p>Skrbnik ne može biti osoba: (1) lišena prava na roditeljsku skrb; (2) lišena poslovne sposobnosti; (3) čiji su interesi u suprotnosti s interesima štićenika; (4) od koje se zbog ponašanja i odnosa sa štićenikom ne može očekivati pravilno obavljanje dužnosti; (5) s kojom je štićenik sklopio <strong>ugovor o doživotnom ili dosmrtnom uzdržavanju</strong>; (6) s čijim je bračnim ili izvanbračnim drugom štićenik sklopio takav ugovor.</p>
<p>Zavod mora osobu koju namjerava imenovati upoznati sa značenjem skrbništva te pravima i dužnostima (čl. 249.); rješenje određuje dužnosti i prava skrbnika (čl. 250.). U roku od <strong>osam dana od izvršnosti</strong> rješenje se dostavlja <strong>matičaru</strong> i <strong>zemljišnoknjižnom odjelu</strong> (čl. 251.).</p>

<h3>5. Dužnosti skrbnika (čl. 252., 255.)</h3>
<ul>
<li>Osposobljavati štićenika za <strong>samostalan život i rad</strong>; savjesno skrbiti o osobnim i imovinskim pravima i dobrobiti, u skladu s odlukom o lišenju poslovne sposobnosti.</li>
<li>Prije mjera razmotriti <strong>mišljenje, želje i osjećaje štićenika</strong>; razloge odbijanja unijeti u bilješku uz izvješće.</li>
<li>Punoljetnog štićenika uključivati u svakodnevni život i slobodne aktivnosti.</li>
<li>Uz pomoć Zavoda osigurati sredstva za životne potrebe.</li>
</ul>

<h3>6. Imovina i izdaci za životne potrebe (čl. 253.–256.)</h3>
<p>Zavod <strong>bez odgode popisuje i opisuje imovinu</strong> štićenika i povjerava je skrbniku. Popisu prisustvuje povjerenstvo: predstavnik Zavoda, predstavnik upravnog tijela županije (Grada Zagreba), skrbnik, osoba kod koje se imovina nalazi i štićenik ako je sposoban shvatiti o čemu se radi. Mjere osiguranja moguće su i prije rješenja o skrbniku (npr. zabilježba u zemljišnim knjigama).</p>
<p><strong>Izdaci za životne potrebe</strong> namiruju se redom iz: (1) štićenikovih prihoda; (2) sredstava osoba dužnih uzdržavati štićenika; (3) sredstava socijalne skrbi; (4) štićenikove imovine; (5) drugih izvora. Iznimno, radi dobrobiti, prije socijalne skrbi može se posegnuti za imovinom koja ne služi osnovnim potrebama.</p>

<h3>7. Zastupanje i odobrenja (čl. 257.–261.)</h3>
<p>Skrbnik zastupa štićenika <strong>samo u poslovima u kojima je štićenik lišen poslovne sposobnosti</strong>.</p>
<table>
<thead><tr><th>Vrsta odluke</th><th>Tko odlučuje</th></tr></thead>
<tbody>
<tr><td>Redoviti poslovi i redovito upravljanje imovinom</td><td>Skrbnik samostalno</td></tr>
<tr><td>Važnije mjere o osobi, zdravlju i imovini (smještaj u dom, promjena prebivališta ili imena, invazivni medicinski postupci, otuđenje ili opterećenje nekretnina, veće pokretnine, ugovor o doživotnom uzdržavanju)</td><td>Skrbnik uz <strong>prethodno odobrenje Zavoda</strong></td></tr>
<tr><td>Priznanje majčinstva i očinstva, pristanak za priznanje, pristanak za posvojenje, prekid trudnoće, biomedicinska istraživanja</td><td><strong>Isključivo štićenik</strong> (čl. 258.)</td></tr>
<tr><td>Sterilizacija, doniranje tkiva i organa, mjere za održavanje na životu</td><td><strong>Samo sud</strong> (čl. 260.); nije potreban ako je štićenik to javnobilježnički odredio dok je bio sposoban</td></tr>
</tbody>
</table>
<p>U pravilu se ne smije opteretiti ili otuđiti <strong>više od dvije trećine ukupne vrijednosti</strong> imovine; Zavod određuje namjenu sredstava i nadzire ih. Radnik Zavoda i njegov bračni ili izvanbračni drug ne mogu sa štićenikom sklopiti ugovor o otuđenju ili opterećenju imovine (čl. 261.). <strong>Skripta</strong> navodi stariji, duži popis odluka koje donosi isključivo štićenik (npr. brak, razvod); vrijedi čl. 258.</p>

<h3>8. Izvješća i nadzor (čl. 262., 277.)</h3>
<table>
<thead><tr><th>Obveza</th><th>Rok</th></tr></thead>
<tbody>
<tr><td>Izvješće skrbnika o radu i stanju imovine</td><td>svakih <strong>šest mjeseci</strong> i na zahtjev Zavoda</td></tr>
<tr><td>Izvješće skrbnika koji je dužan uzdržavati štićenika</td><td>svake <strong>godine</strong> i na zahtjev</td></tr>
<tr><td>Primjerak izvješća štićeniku</td><td>koji je navršio <strong>14 godina</strong></td></tr>
<tr><td>Obilazak štićenika (stručni radnik Zavoda)</td><td>najmanje <strong>četiri puta godišnje</strong></td></tr>
<tr><td>Izvješće o obilasku</td><td><strong>osam dana</strong></td></tr>
</tbody>
</table>

<h3>9. Prava skrbnika: naknada i troškovi (čl. 263.–264.)</h3>
<ul>
<li>Pravo na <strong>mjesečnu naknadu</strong> ovisno o radu i zalaganju (o čemu ga Zavod obavještava).</li>
<li><strong>Posebni skrbnik koji nije zaposlenik Centra za posebno skrbništvo</strong> ima pravo na naknadu za rad i na naknadu opravdanih troškova.</li>
<li><strong>Nema pravo na naknadu</strong> skrbnik ili posebni skrbnik koji je <strong>dužan uzdržavati štićenika</strong> (st. 3).</li>
<li>Zaposlenik Zavoda ima pravo na naknadu samo za poslove skrbništva koje <strong>uz posebno odobrenje ravnatelja obavlja izvan radnog vremena</strong> (st. 6) — ne za poslove tijekom uredovnog vremena.</li>
<li>Naknada se plaća iz štićenikovih prihoda, sredstava obveznika uzdržavanja, imovine i drugih izvora, ako se time ne ugrožavaju osnovne životne potrebe; inače na teret socijalne skrbi. Visinu propisuje pravilnik.</li>
</ul>

<h3>10. Odgovornost, razrješenje i primopredaja (čl. 265.–269.)</h3>
<p>Skrbnik odgovara za <strong>skrivljenu štetu</strong> (obavljanje dužnosti ili zloupotreba ovlasti). Zavod procjenjuje štetu, poziva skrbnika da je naknadi i traži od suda osiguranje štićenikove tražbine na skrbnikovoj imovini; ako se šteta ne naknadi, tužbu podnose štićenik, Zavod ili posebni skrbnik.</p>
<ul>
<li>Ako skrbnik umre, samovoljno prestane obavljati dužnost ili nastanu zapreke, Zavod <strong>bez odgode</strong> imenuje novog.</li>
<li><strong>Razrješenje:</strong> nemaran, ugrožava interese štićenika, zloupotrebljava ovlasti ili bi drugi skrbnik bio korisniji; traži se štićenikovo mišljenje. Na skrbnikov zahtjev — najkasnije za <strong>dva mjeseca</strong>.</li>
<li><strong>Primopredaja:</strong> izvješće dosadašnjeg skrbnika i zapisnik uz službenika Zavoda, oba skrbnika i štićenika; pri prestanku skrbništva imovina se predaje štićeniku, roditelju ili posvojitelju.</li>
</ul>

<h3>11. Nadležnost i postupak (čl. 270.–280.)</h3>
<table>
<thead><tr><th>Pitanje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Mjesna nadležnost Zavoda</td><td>prebivalište odnosno boravište osobe koju treba staviti pod skrbništvo</td></tr>
<tr><td>Dijete smješteno izvan obitelji</td><td>Zavod <strong>posljednjeg prebivališta</strong> djeteta</td></tr>
<tr><td>Promjena prebivališta štićenika</td><td>mijenja se i nadležnost (osim kod djeteta smještenog izvan obitelji)</td></tr>
<tr><td>Pokretanje postupka</td><td>po službenoj dužnosti, neposrednim saznanjem ili obavijesti</td></tr>
</tbody>
</table>
<p>Obavijest dužni su dati: matičar i državna tijela, dijete, bračni drug, srodnici i članovi kućanstva, ustanove socijalne skrbi, zdravstvene ustanove i izabrani liječnik. Zavod odmah poduzima mjere zaštite prava osobe, surađuje s tijelima i prati prilike štićenika i rad skrbnika.</p>
<p><strong>Pravni lijekovi:</strong> <strong>žalba</strong> ministarstvu nadležnom za socijalnu skrb (dijete od 14 godina, štićenik lišen poslovne sposobnosti, osoba iz anticipirane naredbe, imenovani skrbnik) — <strong>ne odgađa izvršenje</strong>; <strong>pritužba na rad skrbnika</strong> Zavodu (štićenik, bračni drug, srodnici, tijela, ustanove, udruge, pravobranitelji); pritužba na rad Zavoda ministarstvu.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Kada skrbnik nema pravo na naknadu?</strong> Kad je dužan uzdržavati štićenika; zaposlenik Zavoda za poslove tijekom radnog vremena.</li>
<li><strong>Skrbnik ima pravo na…</strong> mjesečnu naknadu i naknadu opravdanih troškova.</li>
<li>Iz čega se namiruju izdaci za životne potrebe i tko prisustvuje popisu imovine.</li>
<li>Pretpostavke razrješenja i zaštita imovine (odobrenje Zavoda, dvije trećine).</li>
</ul>`
    }
  },

  skrbnistvoVrste: {
    id: "obb06cat",
    name: "Skrbništvo za djecu i punoljetne osobe; posebno skrbništvo",
    icon: "fa-users",
    color: "#b45309",
    flashcards: [
      {"id":"obb06c01","question":"Kada se dijete stavlja pod skrbništvo (čl. 224. ObZ-a)?","answer":"Kad su roditelji umrli, nestali, nepoznati ili najmanje mjesec dana nepoznatog boravišta, lišeni skrbi, maloljetni, spriječeni ili su dali pristanak za posvojenje.","explanation":"Šest zakonskih pretpostavki; među njima i roditelji lišeni poslovne sposobnosti u dijelu koji ih onemogućava u ostvarivanju skrbi."},
      {"id":"obb06c02","question":"Tko stavlja dijete pod skrbništvo i imenuje mu skrbnika (čl. 225.)?","answer":"Hrvatski zavod za socijalni rad, rješenjem.","explanation":"Dijete se povjerava na svakodnevnu skrb skrbniku, drugoj osobi, udomiteljskoj obitelji, domu ili pravnoj osobi socijalne skrbi."},
      {"id":"obb06c03","question":"Što Zavod mora učiniti pri izboru skrbnika djetetu (čl. 225. st. 2. i 3.)?","answer":"Pribaviti mišljenje djeteta sposobnog shvatiti skrbništvo i poštovati roditeljevu anticipiranu naredbu, ako to nije protivno dobrobiti djeteta.","explanation":"Anticipirana naredba je javnobilježnička isprava roditelja o osobi skrbnika."},
      {"id":"obb06c04","question":"Za što skrbnik djeteta treba prethodno odobrenje Zavoda (čl. 228.)?","answer":"Za izbor i promjenu škole i zanimanja, prekid školovanja, zapošljavanje, važnije mjere o osobi (zdravlje) i imovini djeteta.","explanation":"Važnije imovinske mjere upućuju na čl. 261. st. 2. i 3."},
      {"id":"obb06c05","question":"Kada prestaje skrbništvo nad djetetom (čl. 231.)?","answer":"Stjecanjem poslovne sposobnosti, posvojenjem, prestankom razloga iz čl. 224. ili smrću djeteta.","explanation":"Rješenje o prestanku dostavlja se matičaru i zemljišnoknjižnom odjelu suda."},
      {"id":"obb06c06","question":"Što je skrbništvo za punoljetne osobe (čl. 232.)?","answer":"Skrbništvo nad punoljetnom osobom lišenom poslovne sposobnosti ili djetetom koje je poslovnu sposobnost steklo brakom, a sud ga je lišio poslovne sposobnosti.","explanation":"Preduvjet je pravomoćna sudska odluka o lišenju poslovne sposobnosti."},
      {"id":"obb06c07","question":"Koja su temeljna načela skrbništva za punoljetne (čl. 233.)?","answer":"Prvo drugi oblici zaštite, što manja ograničenja prava, poštovanje stavova štićenika te poticanje samostalnog odlučivanja uz podršku.","explanation":"Izražavaju suvremeni smjer: najmanje ograničavajuća mjera umjesto zamjene volje."},
      {"id":"obb06c08","question":"U kojem opsegu sud lišava osobu poslovne sposobnosti (čl. 234. st. 1.)?","answer":"Samo u dijelu u kojem se osoba nije sposobna brinuti o svojim pravima, potrebama ili interesima, ili ugrožava prava drugih.","explanation":"Odlučuje sud u izvanparničnom postupku, uz mišljenje vještaka medicinske struke."},
      {"id":"obb06c09","question":"Je li moguće potpuno lišenje poslovne sposobnosti (čl. 234. st. 2.)?","answer":"Samo iznimno: kad je od osobite važnosti za zaštitu osobe koja ne može ostvariti smisleni kontakt i izraziti volju.","explanation":"Novina 2023.; starija skripta tvrdi da potpuno lišenje nije moguće."},
      {"id":"obb06c10","question":"Što sud određuje rješenjem o lišenju poslovne sposobnosti (čl. 234.)?","answer":"Radnje i poslove koje osoba ne može samostalno poduzeti u pogledu osobnog stanja i imovine, uz točan iznos plaće ili imovine.","explanation":"Za sve što nije navedeno osoba zadržava poslovnu sposobnost."},
      {"id":"obb06c11","question":"Što se događa s roditeljskom skrbi roditelja lišenog poslovne sposobnosti?","answer":"U dijelu u kojem ne može ostvarivati roditeljsku skrb nastupa mirovanje ostvarivanja roditeljske skrbi (čl. 114.).","explanation":"Čl. 234. st. 8."},
      {"id":"obb06c12","question":"Tko može pokrenuti postupak lišenja poslovne sposobnosti (čl. 496.)?","answer":"Sud po službenoj dužnosti, Hrvatski zavod za socijalni rad, bračni drug, krvni srodnici u ravnoj lozi i u pobočnoj do drugog stupnja.","explanation":"Nadležan je sud opće mjesne nadležnosti za osobu (čl. 497.)."},
      {"id":"obb06c13","question":"U kojem roku Zavod mora osobu staviti pod skrbništvo nakon lišenja (čl. 237.)?","answer":"U roku od 30 dana od pravomoćnosti rješenja suda o lišenju poslovne sposobnosti.","explanation":"Do izvršnosti rješenja o skrbniku posebni skrbnik ima položaj skrbnika."},
      {"id":"obb06c14","question":"Kako se preispituje skrbnička zaštita punoljetnog štićenika (čl. 238.)?","answer":"Skrbnik jednom godišnje pribavlja mišljenje izabranog liječnika obiteljske medicine; Zavod svake tri godine preispituje potrebu zaštite.","explanation":"Ako skrbnik ne dostavi mišljenje ni nakon poziva, pokreće se razrješenje."},
      {"id":"obb06c15","question":"Kada prestaje skrbništvo punoljetnom štićeniku (čl. 239.)?","answer":"Kad rješenje o vraćanju poslovne sposobnosti postane pravomoćno ili štićenik umre.","explanation":"Sud može i smanjiti opseg lišenja (djelomično vraćanje), čl. 502."},
      {"id":"obb06c16","question":"Što je posebno skrbništvo i kada se imenuje posebni skrbnik djetetu (čl. 240.)?","answer":"Zaštita pojedinih prava u određenom postupku ili poslu: npr. u bračnim sporovima, osporavanju očinstva, sukobu interesa s roditeljima, djetetu stranca bez pratnje.","explanation":"Imenuje ga Zavod ili sud; nije cjelovita skrb kao kod skrbništva."},
      {"id":"obb06c17","question":"Tko je posebni skrbnik djeteta (čl. 240. st. 3.)?","answer":"Osoba s položenim pravosudnim ispitom zaposlena u Centru za posebno skrbništvo.","explanation":"Izvan Centra Zavod može imenovati posebnog skrbnika za dijete stranca bez pratnje (obvezno) i u drugim slučajevima (po potrebi)."},
      {"id":"obb06c18","question":"Kada Zavod imenuje posebnog skrbnika punoljetnoj osobi (čl. 241.)?","answer":"Pri prijedlogu za lišenje poslovne sposobnosti, kad joj je boravište tri mjeseca nepoznato, u sukobu interesa sa skrbnikom te privremene spriječenosti.","explanation":"Uz štićenike u sporu kad imaju istog skrbnika."},
      {"id":"obb06c19","question":"Tko ne može biti posebni skrbnik u postupku lišenja poslovne sposobnosti (čl. 236.)?","answer":"Stručni radnik Zavoda ako Zavod predlaže lišenje; kad predlaže druga osoba, ni ona sama.","explanation":"Osoba iz anticipirane naredbe imenuje se ako ispunjava pretpostavke."},
      {"id":"obb06c20","question":"Što je privremeni zastupnik (čl. 244.) i tko ga imenuje?","answer":"Zastupnik osobe kojoj je boravište najmanje tri mjeseca nepoznato, a nema punomoćnika; imenuje ga tijelo pred kojim teče postupak.","explanation":"Razlikuje se od posebnog skrbnika koji ima širu zaštitnu ulogu; o imenovanju se obavještava Zavod."},
      {"id":"obb06c21","question":"Tko odlučuje o žalbi protiv rješenja Zavoda o imenovanju posebnog skrbnika (čl. 242.)?","answer":"Ministarstvo nadležno za poslove socijalne skrbi; protiv rješenja suda odlučuje sudac pojedinac drugostupanjskog suda.","explanation":"Žalba u pravilu ne odgađa izvršenje."},
      {"id":"obb06c22","question":"Što je s Centrom za posebno skrbništvo u ObZ-u?","answer":"Čl. 544.–550. ObZ-a prestali su važiti; Centar uređuje poseban Zakon o Centru za posebno skrbništvo (NN 47/20).","explanation":"U ObZ-u se Centar spominje kao poslodavac posebnih skrbnika."}
    ],
    quiz: [
      {"id":"obb06q01","question":"Koji je od navedenih slučajeva pretpostavka za stavljanje djeteta pod skrbništvo?","options":["Roditelji su razvedeni, a dijete živi s majkom","Roditelji su najmanje tri mjeseca nepoznatog boravišta","Roditelji su najmanje mjesec dana nepoznatog boravišta","Roditelji su sklopili izvanbračnu zajednicu"],"correct":2},
      {"id":"obb06q02","question":"U kojem roku Zavod donosi rješenje o stavljanju osobe pod skrbništvo nakon pravomoćnosti rješenja suda o lišenju poslovne sposobnosti?","options":["U roku od 60 dana","U roku od 30 dana","U roku od 15 dana","U roku od 8 dana"],"correct":1},
      {"id":"obb06q03","question":"Tko imenuje posebnog skrbnika osobi za koju je pokrenut postupak lišenja poslovne sposobnosti?","options":["Sud pred kojim se vodi postupak lišenja","Državni odvjetnik koji je podnio prijedlog","Ministarstvo nadležno za socijalnu skrb","Hrvatski zavod za socijalni rad"],"correct":3},
      {"id":"obb06q04","question":"Što vrijedi za opseg lišenja poslovne sposobnosti prema načelima Obiteljskog zakona?","options":["Osoba se lišava poslovne sposobnosti uvijek u cijelosti i trajno, bez ikakvog preispitivanja odluke","Osoba se lišava samo u dijelu u kojem se ne može brinuti o svojim pravima","Osoba se lišava isključivo u pogledu raspolaganja imovinom, neovisno o stanju","Osoba se lišava samo uz pristanak najbližih srodnika i dozvolu liječnika"],"correct":1},
      {"id":"obb06q05","question":"Tko ne može biti imenovan posebnim skrbnikom kad prijedlog za lišenje poslovne sposobnosti podnosi Zavod?","options":["Stručni radnik toga Zavoda","Osoba s položenim pravosudnim ispitom","Osoba zaposlena u Centru za posebno skrbništvo","Osoba koju je štićenik odredio anticipiranom naredbom"],"correct":0},
      {"id":"obb06q06","question":"Koliko često Zavod preispituje potrebu skrbničke zaštite punoljetnog štićenika?","options":["Svake godine","Svake dvije godine","Svake tri godine","Svakih pet godina"],"correct":2},
      {"id":"obb06q07","question":"Koliko često skrbnik pribavlja mišljenje izabranog doktora obiteljske medicine o zdravlju štićenika?","options":["Jednom godišnje","Svakih šest mjeseci","Svake tri godine","Samo na zahtjev suda"],"correct":0},
      {"id":"obb06q08","question":"U kojem se od navedenih slučajeva djetetu imenuje posebni skrbnik?","options":["Kad se dijete preseli u drugu županiju zbog posla roditelja","Kad roditelji sklope sporazum o zajedničkoj roditeljskoj skrbi","Kad dijete navrši četrnaest godina i zatraži samostalnost","Sukob interesa djeteta i roditelja u imovinskom postupku"],"correct":3},
      {"id":"obb06q09","question":"Tko je posebni skrbnik djeteta prema Obiteljskom zakonu, u pravilu?","options":["Stručni radnik Zavoda koji vodi predmet djeteta u dokumentaciji","Odvjetnik upisan na posebni imenik odvjetnika za zastupanje djece","Pravnik s pravosudnim ispitom iz Centra za posebno skrbništvo","Socijalni radnik škole koju dijete pohađa u tom razdoblju života"],"correct":2},
      {"id":"obb06q10","question":"Tko odlučuje o žalbi protiv rješenja Zavoda o imenovanju posebnog skrbnika?","options":["Sudac pojedinac drugostupanjskog suda","Općinski sud u izvanparničnom postupku","Ravnatelj Hrvatskog zavoda za socijalni rad","Ministarstvo nadležno za socijalnu skrb"],"correct":3},
      {"id":"obb06q11","question":"Koliko najmanje boravište osobe mora biti nepoznato da bi joj Zavod imenovao posebnog skrbnika (punoljetnoj osobi)?","options":["Najmanje mjesec dana","Najmanje tri mjeseca","Najmanje šest mjeseci","Najmanje godinu dana"],"correct":1},
      {"id":"obb06q12","question":"Kada prestaje skrbništvo punoljetnom štićeniku?","options":["Kad štićenik navrši šezdeset i pet godina života i zatraži prestanak","Kad skrbnik podnese završno izvješće Zavodu u pisanom obliku","Protekom tri godine od dana stavljanja pod skrbništvo uz izvješće","Pravomoćnošću rješenja o vraćanju poslovne sposobnosti ili smrću"],"correct":3},
      {"id":"obb06q13","question":"Prema važećem čl. 234. ObZ-a, kada je moguće potpuno lišiti osobu poslovne sposobnosti?","options":["Iznimno, za osobu koja ne može ostvariti smisleni kontakt","Nikada, jer zakon dopušta samo djelomično lišenje poslovne sposobnosti","Uvijek kad osoba ima dijagnosticirane duševne smetnje i teškoće","Kad to zatraži Zavod, a vještak potvrdi postavljenu dijagnozu bolesti"],"correct":0}
    ],
    fillBlanks: [
      {"id":"obb06f01","sentence":"Pod skrbništvo stavlja se dijete čiji su roditelji najmanje _______ nepoznatog boravišta.","answer":"mjesec dana","hint":"Rok iz čl. 224. t. 1."},
      {"id":"obb06f02","sentence":"Zavod je dužan u roku od _______ dana od pravomoćnosti rješenja o lišenju poslovne sposobnosti donijeti rješenje o skrbništvu.","answer":"trideset","hint":"Čl. 237. st. 1."},
      {"id":"obb06f03","sentence":"Zavod je dužan svake _______ godine preispitati potrebu skrbničke zaštite štićenika.","answer":"tri","hint":"Čl. 238. st. 3."},
      {"id":"obb06f04","sentence":"Sud osobu u pravilu lišava poslovne sposobnosti samo _______, a potpuno lišenje dopušteno je samo iznimno.","answer":"djelomično","hint":"Opseg lišenja (čl. 234. st. 1.)"},
      {"id":"obb06f05","sentence":"Posebni skrbnik djeteta je osoba s položenim _______ ispitom zaposlena u Centru za posebno skrbništvo.","answer":"pravosudnim","hint":"Čl. 240. st. 3."},
      {"id":"obb06f06","sentence":"Zavod imenuje posebnog skrbnika punoljetnoj osobi kojoj je boravište najmanje _______ mjeseca nepoznato.","answer":"tri","hint":"Čl. 241. st. 1. t. 2."},
      {"id":"obb06f07","sentence":"Skrbništvo za punoljetne štićenike prestaje kad rješenje o vraćanju _______ sposobnosti postane pravomoćno ili štićenik umre.","answer":"poslovne","hint":"Čl. 239. st. 2."},
      {"id":"obb06f08","sentence":"Rješenje o imenovanju posebnog skrbnika u pravilu donosi Zavod, a u slučajevima koje zakon propisuje _______.","answer":"sud","hint":"Čl. 242. st. 1."}
    ],
    learn: {
      id: "obb06lrn",
      title: "Skrbništvo za djecu i punoljetne osobe; posebno skrbništvo",
      content: `<h3>1. Skrbništvo za djecu (čl. 224.–231. ObZ-a)</h3>
<p><strong>Pretpostavke (čl. 224.):</strong> pod skrbništvo se stavlja dijete čiji su roditelji:</p>
<ol>
<li>umrli, nestali, nepoznati ili su <strong>najmanje mjesec dana nepoznatog boravišta</strong>;</li>
<li>lišeni prava na roditeljsku skrb;</li>
<li>lišeni poslovne sposobnosti u dijelu koji ih onemogućava u ostvarivanju roditeljske skrbi;</li>
<li>maloljetni, a nisu stekli poslovnu sposobnost sklapanjem braka;</li>
<li>odsutni ili spriječeni, a nisu povjerili ostvarivanje skrbi osobi koja ispunjava uvjete za skrbnika;</li>
<li>dali pristanak za posvojenje djeteta.</li>
</ol>
<p><strong>Rješenje i imenovanje (čl. 225.):</strong> Hrvatski zavod za socijalni rad (Zavod) donosi rješenje o stavljanju djeteta pod skrbništvo i imenuje skrbnika. Dužan je pribaviti <strong>mišljenje djeteta</strong> koje je sposobno shvatiti značenje skrbništva o osobi skrbnika te uzeti u obzir njegove želje osim ako su protivne dobrobiti. Mora poštovati i <strong>prije izraženu želju roditelja</strong> o osobi skrbnika danu javnobilježničkom ispravom (<strong>anticipirana naredba</strong>) ako su ispunjene pretpostavke i to nije protivno dobrobiti djeteta. Dijete se rješenjem povjerava na svakodnevnu skrb skrbniku, drugoj osobi, udomiteljskoj obitelji, domu ili pravnoj osobi koja obavlja djelatnost socijalne skrbi.</p>
<p><strong>Dostava rješenja (čl. 226.):</strong> djetetu koje je navršilo 14 godina; mlađem djetetu ako je sposobno shvatiti značenje odluke i to je u skladu s dobrobiti; roditeljima; osobi koja se imenuje skrbnikom; osobi iz anticipirane naredbe (ako je različita); matičaru i zemljišnoknjižnom odjelu suda na čijem je području imovina djeteta.</p>
<p><strong>Dužnosti skrbnika djeteta (čl. 227.–230.):</strong> savjesno se brine o osobnim i imovinskim pravima i obvezama, osobito o zdravlju, odgoju i obrazovanju. Samo uz <strong>prethodno odobrenje Zavoda</strong> može: odlučiti o izboru i promjeni škole i zanimanja, prekidu školovanja ili zapošljavanju djeteta; poduzeti važnije mjere o osobi djeteta (npr. zdravlje); poduzimati važnije mjere o imovini (čl. 261. st. 2. i 3.).</p>
<p><strong>Prestanak (čl. 231.):</strong> stjecanjem poslovne sposobnosti, posvojenjem, prestankom razloga iz čl. 224. ili smrću djeteta.</p>

<h3>2. Skrbništvo za punoljetne osobe (čl. 232.–239.)</h3>
<p>To je skrbništvo nad <strong>punoljetnom osobom lišenom poslovne sposobnosti</strong> ili djetetom koje je poslovnu sposobnost steklo sklapanjem braka, a rješenjem suda je lišeno poslovne sposobnosti (čl. 232.).</p>
<h3>Temeljna načela (čl. 233.)</h3>
<ul>
<li>Zaštitu osobe s invaliditetom, ako je moguće, treba osigurati <strong>drugim sredstvima i mjerama</strong> prije odluke o lišenju poslovne sposobnosti.</li>
<li>U skrbničkoj zaštiti teži se <strong>što manjim ograničenjima</strong> prava štićenika.</li>
<li>Uzimaju se u obzir osobnost te sadašnji ili ranije izraženi stavovi osobe, njezino dostojanstvo i dobrobit.</li>
<li>Potiče se <strong>samostalno donošenje odluka</strong> uz podršku te sudjelovanje u životu zajednice.</li>
<li>Skrbnik prihvaća želje i stavove štićenika osim ako su protivni dobrobiti.</li>
</ul>
<h3>Lišenje poslovne sposobnosti (čl. 234.)</h3>
<p>Sud u <strong>izvanparničnom postupku</strong> punoljetnu osobu koja se zbog duševnih smetnji ili drugih razloga nije sposobna brinuti o nekom od svojih prava, potreba ili interesa, ili koja ugrožava prava i interese drugih, <strong>u tom dijelu</strong> lišava poslovne sposobnosti. Dakle, pravilo je <strong>djelomično lišenje</strong>.</p>
<ul>
<li><strong>Potpuno lišenje (st. 2)</strong> moguće je <strong>samo iznimno</strong>: ako je to od osobite važnosti za zaštitu prava i interesa, osobu koja nije sposobna ostvariti smisleni kontakt i izraziti volju. Novina izmjena 2023.; skripta navodi da potpuno lišenje nije moguće — vrijedi zakon.</li>
<li>Prije rješenja sud pribavlja <strong>mišljenje vještaka</strong> odgovarajuće grane medicine o zdravlju osobe i utjecaju na njezine sposobnosti.</li>
<li>Rješenjem sud određuje <strong>radnje i poslove koje osoba ne može samostalno poduzeti</strong>: <em>osobno stanje</em> (promjena osobnog imena, sklapanje i prestanak braka, roditeljstvo, odluke o zdravlju, prebivalištu, zapošljavanju) i <em>imovina</em> (raspolaganje i upravljanje imovinom, plaćom ili stalnim primanjima — uz točan iznos i označenu imovinu).</li>
<li>Za poslove koji nisu navedeni u odluci osoba <strong>zadržava poslovnu sposobnost</strong> i može ih samostalno poduzimati (st. 9).</li>
<li>Ako je lišena roditelj djeteta, u dijelu u kojem ne može ostvarivati skrb nastupa <strong>mirovanje roditeljske skrbi</strong> (čl. 114.).</li>
</ul>
<p><strong>Tko pokreće postupak (čl. 496.):</strong> sud po službenoj dužnosti, Zavod, bračni drug, krvni srodnici u ravnoj lozi i u pobočnoj do drugog stupnja. Nadležan je sud opće mjesne nadležnosti za osobu (čl. 497.). Sud može zastati s postupkom ako se osoba podvrgne liječenju: odgoda <strong>ne kraća od šest mjeseci ni dulja od godinu dana</strong> (čl. 500.).</p>

<h3>Stavljanje pod skrbništvo i nadzor (čl. 237.–238.)</h3>
<table>
<thead><tr><th>Pitanje</th><th>Pravilo</th></tr></thead>
<tbody>
<tr><td>Rješenje o stavljanju pod skrbništvo i imenovanju skrbnika</td><td>Zavod u roku od <strong>30 dana od pravomoćnosti</strong> sudskog rješenja o lišenju</td></tr>
<tr><td>Obavijest Zavodu o pravomoćnosti</td><td>sud <strong>bez odgode</strong></td></tr>
<tr><td>Položaj do izvršnosti rješenja o skrbniku</td><td>posebni skrbnik ima <strong>položaj skrbnika</strong></td></tr>
<tr><td>Mišljenje izabranog doktora obiteljske medicine o zdravlju</td><td>skrbnik ga pribavlja <strong>jednom godišnje</strong> i dostavlja Zavodu uz izvješće; ako ne dostavi ni nakon poziva — pokreće se razrješenje</td></tr>
<tr><td>Preispitivanje potrebe skrbničke zaštite</td><td>Zavod <strong>svake tri godine</strong>, uz izvješće</td></tr>
</tbody>
</table>

<h3>Prestanak i vraćanje poslovne sposobnosti (čl. 239., 502.–503.)</h3>
<p>Sud u izvanparničnom postupku može <strong>smanjiti opseg lišenja</strong> (djelomično vraćanje) ili <strong>vratiti poslovnu sposobnost</strong> u cijelosti. Skrbništvo prestaje kad rješenje o vraćanju poslovne sposobnosti postane pravomoćno ili štićenik umre. Ako sud prijedlog odbije, može odrediti da se prije isteka roka, <strong>ne duljeg od godinu dana</strong>, ne može ponovno tražiti vraćanje (kad se ne očekuje poboljšanje).</p>

<h3>3. Posebno skrbništvo (čl. 240.–246.)</h3>
<p>Posebni skrbnik imenuje se radi zaštite <strong>pojedinih</strong> osobnih i imovinskih prava (privremeno, za određeni postupak ili posao), a ne za cjelovitu skrb. Rješenje u pravilu donosi Zavod, a u zakonom određenim slučajevima sud.</p>
<h3>Posebni skrbnik djetetu (čl. 240.)</h3>
<p>Zavod ili sud imenuje ga djetetu:</p>
<ol>
<li>u bračnim sporovima i postupcima osporavanja majčinstva ili očinstva;</li>
<li>u drugim postupcima o roditeljskoj skrbi i osobnim odnosima kad postoji spor među strankama;</li>
<li>u postupku izricanja mjera zaštite iz nadležnosti suda (kad je propisano);</li>
<li>u postupku donošenja rješenja koje zamjenjuje pristanak na posvojenje;</li>
<li>kad postoji <strong>sukob interesa</strong> između djeteta i zakonskih zastupnika u imovinskim postupcima ili pri sklapanju pravnih poslova;</li>
<li>djeci u sporu ili pravnom poslu među njima kad ista osoba ostvaruje roditeljsku skrb nad njima;</li>
<li>stranom državljaninu ili djetetu bez državljanstva koje se <strong>bez pratnje</strong> zatekne u Hrvatskoj;</li>
<li>u drugim slučajevima propisanim zakonom ili potrebnim radi zaštite prava djeteta.</li>
</ol>
<p><strong>Dužnosti:</strong> zastupati dijete u postupku, obavijestiti ga o predmetu spora, tijeku i ishodu primjereno dobi te po potrebi kontaktirati s roditeljem ili bliskim osobama. <strong>Tko je posebni skrbnik:</strong> osoba s <strong>položenim pravosudnim ispitom zaposlena u Centru za posebno skrbništvo</strong>. Iznimke: dijete od 14 godina kojem je priznata sposobnost za radnje u postupku može ovlastiti punomoćnika (osim kod djeteta bez pratnje); za dijete bez pratnje Zavod mora, a u točki 8 može imenovati posebnog skrbnika izvan Centra — tada mora ispunjavati uvjete za skrbnika.</p>

<h3>Posebni skrbnik punoljetnoj osobi (čl. 241.)</h3>
<p>Zavod imenuje posebnog skrbnika:</p>
<ol>
<li>osobi protiv koje je podnesen prijedlog za lišenje poslovne sposobnosti, osim ako je ovlastila punomoćnika (čl. 236. st. 2.);</li>
<li>osobi kojoj je boravište <strong>najmanje tri mjeseca</strong> nepoznato ili nije dostupna, a nema punomoćnika;</li>
<li>štićeniku kad postoji <strong>sukob interesa</strong> sa skrbnikom ili njegovim bliskim srodnikom odnosno bračnim drugom u imovinskim stvarima;</li>
<li>štićenicima u sporu ili pravnom poslu među njima kad imaju istog skrbnika;</li>
<li>iznimno, osobi privremeno spriječenoj za jednokratne neodgodive radnje.</li>
</ol>
<p>Kad Zavod predlaže lišenje, posebni skrbnik <strong>ne može biti stručni radnik tog Zavoda</strong>; kad predlaže druga ovlaštena osoba, ona ne može biti posebni skrbnik. Ako je osoba <strong>anticipiranom naredbom</strong> odredila svog zastupnika, imenuje se on. Opseg ovlasti u pravilu je ograničen na zastupanje u postupku i žurne mjere zaštite. Dužnost prestaje kad rješenje o stavljanju pod skrbništvo postane izvršno odnosno kad se pravomoćno utvrdi da razloga za lišenje nema (čl. 243.).</p>

<h3>Imenovanje, žalba i prestanak (čl. 242.–246.)</h3>
<ul>
<li>Rješenje o imenovanju donosi Zavod; ono određuje <strong>dužnosti i ovlasti</strong> posebnog skrbnika.</li>
<li><strong>Žalba</strong> protiv rješenja Zavoda: odlučuje <strong>ministarstvo nadležno za socijalnu skrb</strong>; ne odgađa izvršenje (osim kod osobe nepoznata boravišta). Kod djeteta uz dijete od 14 godina žalbu imaju i roditelji te imenovani posebni skrbnik (čl. 242. st. 6.).</li>
<li>Protiv rješenja <strong>suda</strong> odlučuje sudac pojedinac drugostupanjskog suda; žalba ne odgađa pravne učinke. Pravo žalbe imaju štićenik, imenovani posebni skrbnik i osoba koja je pokrenula postupak (čl. 245. st. 4. i 5.).</li>
<li><strong>Privremeni zastupnik (čl. 244.):</strong> osobi nepoznata boravišta najmanje tri mjeseca imenuje ga <strong>tijelo pred kojim se vodi postupak</strong> (sud, javnopravno tijelo), osim ako je već imenovan posebni skrbnik; o tome obavještava Zavod. Razlika: privremeni zastupnik zastupa u konkretnom postupku, posebni skrbnik ima širu zaštitnu ulogu.</li>
<li><strong>Posebni skrbnik od suda (čl. 245.):</strong> u sporu između štićenika kojem je skrbnik stručni radnik Zavoda i samog Zavoda sud u izvanparničnom postupku imenuje posebnog skrbnika.</li>
<li><strong>Prestanak:</strong> rješenje Zavoda ili suda koji je imenovao; prava i dužnosti prestaju izvršnošću rješenja.</li>
<li><strong>Izvješća:</strong> zaposlenik Centra podnosi izvješće na zahtjev ravnatelja Centra te završno izvješće u roku od <strong>osam dana</strong> od okončanja postupka;</li>
</ul>

<h3>4. Centar za posebno skrbništvo (deveti dio ObZ-a)</h3>
<p>Čl. 544.–550. ObZ-a (ustrojstvo i djelatnost Centra) <strong>prestali su važiti</strong> (NN 47/20) jer je materija preuzeta u <strong>poseban Zakon o Centru za posebno skrbništvo</strong>. U Obiteljskom zakonu Centar ostaje spominjan kao ustanova čiji zaposlenici s položenim pravosudnim ispitom obavljaju poslove posebnog skrbnika (čl. 240. st. 3., čl. 241. st. 2.).</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>Pretpostavke za imenovanje skrbnika djetetu (mjesec dana nepoznatog boravišta roditelja i dr.).</li>
<li>Organ i rok za imenovanje skrbnika osobi lišenoj poslovne sposobnosti: Zavod, 30 dana od pravomoćnosti.</li>
<li>Preispitivanje potrebe skrbništva (svake 3 godine) i prestanak skrbništva punoljetnom štićeniku.</li>
<li>Kada se imenuje posebni skrbnik; razlika između privremenog zastupnika i posebnog skrbnika; posebni skrbnik za stranca bez pratnje.</li>
</ul>`
    }
  },

  uzdrzavanjeDjece: {
    id: "obb07cat",
    name: "Uzdržavanje: načela i uzdržavanje djece; privremeno uzdržavanje",
    icon: "fa-hand-holding-dollar",
    color: "#15803d",
    flashcards: [
      {"id":"obb07c01","question":"Tko su osobe između kojih postoji dužnost i pravo na uzdržavanje (čl. 281. ObZ)?","answer":"Roditelji i djeca, bračni i izvanbračni drugovi, srodnici u ravnoj lozi te pastorak i maćeha ili očuh, kad je to predviđeno Zakonom.","explanation":"Uzdržavanje je istodobno dužnost i pravo; tazbinsko srodstvo obuhvaća samo maćehu/očuha i pastorka."},
      {"id":"obb07c02","question":"Što kaže načelo razmjernosti u uzdržavanju (čl. 282.)?","answer":"Obveznici pridonose prema svojim mogućnostima i prema potrebama uzdržavane osobe.","explanation":"Dvije mjere: mogućnosti davatelja i potrebe primatelja; iz toga proizlazi sudsko utvrđivanje iznosa."},
      {"id":"obb07c03","question":"Koji je redoslijed osoba s pravom na uzdržavanje (čl. 283.)?","answer":"Djeca imaju prednost pred bračnim i izvanbračnim drugom i roditeljima; drugovi se prvo uzdržavaju međusobno, pa tek od srodnika.","explanation":"Djeca od bake i djeda ostvaruju uzdržavanje prije nego od maćehe ili očuha."},
      {"id":"obb07c04","question":"Tko je prvi dužan uzdržavati maloljetno dijete i tko podredno (čl. 288.)?","answer":"Prvi su roditelji (radno sposoban roditelj se ne može osloboditi); ako roditelj ne uzdržava, dužni su baka i djed po tom roditelju.","explanation":"Maćeha ili očuh podredno uzdržavaju maloljetnog pastorka ako ne može ostvariti uzdržavanje od drugog roditelja."},
      {"id":"obb07c05","question":"Kada maćeha ili očuh uzdržava maloljetnog pastorka nakon smrti roditelja?","answer":"Ako su u trenutku smrti djetetova roditelja živjeli s pastorkom.","explanation":"Čl. 288. st. 3.; u ostalim slučajevima obveza je podredna – samo ako dijete ne može dobiti uzdržavanje od drugog roditelja."},
      {"id":"obb07c06","question":"Što je naknada za uskraćeno uzdržavanje maloljetnog djeteta (čl. 289.)?","answer":"Roditelj koji ne stanuje s djetetom, a nije plaćao uzdržavanje, plaća ga za vrijeme od nastanka prava do podnošenja tužbe.","explanation":"Obveza za mjesec smatra se nastalom krajem tog mjeseca, u visini prema čl. 314. (minimum)."},
      {"id":"obb07c07","question":"Za koje vrijeme zastarijeva tražbina djeteta za uskraćeno uzdržavanje?","answer":"Za pet godina od dana nastanka obveze.","explanation":"Čl. 289. st. 3.; kod izvanbračnog roditelja (čl. 305.) zastara je samo jedna godina."},
      {"id":"obb07c08","question":"Do kada roditelji uzdržavaju punoljetno dijete koje se školuje (čl. 290. st. 1.)?","answer":"Dok redovito i uredno ispunjava obveze školovanja, a najdulje do navršene 26. godine života.","explanation":"Obuhvaća srednju školu, sveučilišni ili stručni studij te programe obrazovanja odraslih."},
      {"id":"obb07c09","question":"Uzdržava li se punoljetno dijete nakon završetka školovanja ako se ne može zaposliti?","answer":"Da, godinu dana nakon prestanka obrazovanja, ali ne nakon navršene 26. godine.","explanation":"Čl. 290. st. 2. i 3.; obveza prestaje i prije isteka godine ako dijete navrši 26 godina."},
      {"id":"obb07c10","question":"Dokle roditelji uzdržavaju punoljetno dijete nesposobno za rad zbog teške i trajne bolesti ili invaliditeta?","answer":"Dok ta nesposobnost traje – bez dobne granice od 26 godina.","explanation":"Čl. 290. st. 4."},
      {"id":"obb07c11","question":"Što se smatra „redovitim i urednim“ ispunjavanjem obveza učenika ili studenta (čl. 290. st. 6.)?","answer":"I kad zbog opravdanih razloga (trudnoća, bolest i slično) nije ispunio obveze tekuće školske ili akademske godine.","explanation":"Uz to dijete mora do 1. studenoga obavijestiti roditelje o redovitom ispunjavanju obveza (čl. 291. st. 2.)."},
      {"id":"obb07c12","question":"Kada punoljetno dijete mora uzdržavati roditelja (čl. 292.)?","answer":"Ako roditelj nije sposoban za rad, a nema dovoljno sredstava za život ili ih ne može ostvariti iz svoje imovine.","explanation":"Dijete se može osloboditi dužnosti ako ga roditelj iz neopravdanih razloga nije uzdržavao kad je to bila njegova obveza."},
      {"id":"obb07c13","question":"Pod kojim uvjetima punoljetni pastorak uzdržava maćehu ili očuha (čl. 293.)?","answer":"Maćeha/očuh nije sposoban za rad, nema dovoljno sredstava, a uzdržavao je pastorka ili se o njemu brinuo dulje vrijeme.","explanation":"Analogno se uređuje uzdržavanje bake i djeda od punoljetnog unuka (čl. 294.)."},
      {"id":"obb07c14","question":"Može li se osoba odreći prava na uzdržavanje (čl. 286.)?","answer":"Ne – odricanje od prava nema pravnog učinka; već stečena (dospjela) prava mogu se odreći, ali ne kod maloljetne djece.","explanation":"Razlikuje se pravo (neodrecivo) od već dospjelih tražbina (raspoloživo, ali ne za maloljetnu djecu)."},
      {"id":"obb07c15","question":"Što se može tražiti zbog promijenjenih okolnosti (čl. 285.)?","answer":"Primatelj i davatelj mogu tražiti da sud povisi ili snizi iznos, odluči o prestanku ili promijeni način uzdržavanja iz ovršne isprave.","explanation":"Tužbe: povećanje (čl. 432.), smanjenje (čl. 430.), prestanak (čl. 429.) – od dana podnošenja tužbe."},
      {"id":"obb07c16","question":"Što sve sud uzima u obzir pri utvrđivanju iznosa uzdržavanja (čl. 307.)?","answer":"Potrebe uzdržavane osobe (prihodi, imovina, sposobnost za rad, zdravlje) i mogućnosti obveznika (imovina, primanja, vlastite potrebe i druge obveze).","explanation":"Sud utvrđuje ukupan iznos sredstava potrebnih za uzdržavanje."},
      {"id":"obb07c17","question":"Kako je određen zakonski minimum uzdržavanja maloljetnog djeteta (čl. 314.)?","answer":"Postotak prosječne mjesečne neto plaće: do 6 godina 17 %, od 7 do 12 godina 20 %, od 13 do 18 godina 22 %.","explanation":"Odluku jednom godišnje donosi ministar nadležan za socijalnu skrb, najkasnije do 1. travnja."},
      {"id":"obb07c18","question":"Kada se potrebe djeteta mogu utvrditi niže od zakonskog minimuma?","answer":"Ako obveznik uzdržava dvoje ili više djece ili dijete vlastitim prihodima pridonosi; ali ne manje od polovice minimuma.","explanation":"Čl. 314. st. 3."},
      {"id":"obb07c19","question":"U kojem se obliku određuje uzdržavanje djeteta i kako se izjednačuje svakodnevna skrb (čl. 309.–310.)?","answer":"Uvijek u novcu; svakodnevna skrb roditelja s kojim dijete stanuje jednakovrijedna je novčanom uzdržavanju drugog roditelja.","explanation":"Iznimka: kod podjednake skrbi po planu o zajedničkoj roditeljskoj skrbi novac se može urediti sporazumno."},
      {"id":"obb07c20","question":"Što je privremeno uzdržavanje prema Zakonu o privremenom uzdržavanju?","answer":"Novčano primanje djeteta radi potpore uzdržavanju kad obveznik ne plaća uzdržavanje određeno ovršnom ispravom; isplaćuje ga Agencija za osiguranje radničkih tražbina.","explanation":"Osobno, neprenosivo pravo djeteta – hrvatskog državljanina s prebivalištem u RH; upravni postupak."},
      {"id":"obb07c21","question":"Koji je uvjet za pravo na privremeno uzdržavanje u pogledu neplaćanja?","answer":"Obveznik ne ispunjava (u cijelosti ili djelomično) obvezu iz ovršne isprave dulje od mjesec dana od dana kad je isprava postala ovršna.","explanation":"Obveznik je roditelj koji ne stanuje s djetetom, a podredno baka i djed po tom roditelju (čl. 7.)."},
      {"id":"obb07c22","question":"Koliko traje i koliko iznosi privremeno uzdržavanje?","answer":"Od dana podnošenja urednog zahtjeva, dok obveznik ne plati najmanje šest uzastopnih obroka; iznos je zakonski minimum (razlika do njega), ne više od ovršne isprave.","explanation":"Čl. 8. i 9.; kod punoljetnog djeteta minimum za najvišu dobnu skupinu. Povrat: država stupa na mjesto djeteta (subrogacija)."}
    ],
    quiz: [
      {"id":"obb07q01","question":"Najdulje do koje dobi roditelji uzdržavaju punoljetno dijete koje se redovito školuje?","options":["Do navršenih 24 godine života","Do navršenih 25 godina života","Do navršenih 27 godina života","Do navršenih 26 godina života"],"correct":3},
      {"id":"obb07q02","question":"Punoljetno dijete završilo je školovanje i ne može se zaposliti. Koliko ga dugo roditelji još uzdržavaju (ako nije navršilo 26 godina)?","options":["Šest mjeseci","Dvije godine","Godinu dana","Do zaposlenja, bez ograničenja"],"correct":2},
      {"id":"obb07q03","question":"Tražbina djeteta za uskraćeno uzdržavanje prema roditelju koji ga nije uzdržavao zastarijeva za:","options":["jednu godinu","pet godina","tri godine","deset godina"],"correct":1},
      {"id":"obb07q04","question":"Koliko iznosi zakonski minimum uzdržavanja za dijete od 7 do 12 godina?","options":["17 % prosječne neto plaće","22 % prosječne neto plaće","25 % prosječne neto plaće","20 % prosječne neto plaće"],"correct":3},
      {"id":"obb07q05","question":"Tko odlukom određuje minimalne novčane iznose za uzdržavanje maloljetnog djeteta i do kada?","options":["Ministar socijalne skrbi, jednom godišnje do 1. travnja","Vlada Republike Hrvatske, svake dvije godine do 1. siječnja","Ministar pravosuđa, jednom godišnje do 1. lipnja","Hrvatski zavod za socijalni rad, svakih šest mjeseci"],"correct":0},
      {"id":"obb07q06","question":"Obveznik uzdržava dvoje djece. Koliko najmanje može iznositi uzdržavanje za svako dijete u odnosu na zakonski minimum?","options":["Najmanje jednu trećinu minimuma","Najmanje jednu polovicu minimuma","Najmanje dvije trećine minimuma","Ne može se sniziti ispod minimuma"],"correct":1},
      {"id":"obb07q07","question":"Što vrijedi za odricanje od prava na uzdržavanje?","options":["Valjano je ako je sklopljeno u pisanom obliku","Valjano je ako ga odobri sud","Nema pravnog učinka","Valjano je samo za punoljetnog uzdržavanog"],"correct":2},
      {"id":"obb07q08","question":"Koji od navedenih ima prednost u uzdržavanju prema ObZ-u?","options":["Roditelj obveznika","Djeca obveznika","Bračni drug obveznika","Baka obveznika"],"correct":1},
      {"id":"obb07q09","question":"Tko u prvom stupnju rješava o pravu djeteta na privremeno uzdržavanje?","options":["Hrvatski zavod za socijalni rad","Hrvatski zavod za mirovinsko osiguranje","Agencija za osiguranje radničkih tražbina","Općinski sud u izvanparničnom postupku u mjestu boravišta"],"correct":2},
      {"id":"obb07q10","question":"Od kada dijete ima pravo na privremeno uzdržavanje u smislu neplaćanja obveznika?","options":["Neplaćanje dulje od mjesec dana od ovršnosti","Odmah, čim obveznik zakasni s jednim obrokom","Neplaćanje dulje od tri mjeseca od dana presude","Tek nakon ovrhe koja nije uspjela u šest mjeseci"],"correct":0},
      {"id":"obb07q11","question":"Koje dijete NEMA pravo na privremeno uzdržavanje?","options":["Dijete koje živi s bakom i djedom","Dijete čiji roditelj plaća samo dio uzdržavanja","Dijete smješteno u udomiteljsku obitelj","Dijete koje stanuje s majkom"],"correct":2},
      {"id":"obb07q12","question":"Koliko obroka mora obveznik uzastopno platiti da bi pravo na privremeno uzdržavanje prestalo?","options":["Najmanje tri uzastopna obroka","Najmanje dvanaest uzastopnih obroka","Najmanje šest uzastopnih obroka","Jedan obrok u punom iznosu"],"correct":2},
      {"id":"obb07q13","question":"Na koga isplatom privremenog uzdržavanja prelaze tražbine uzdržavanja prema obvezniku (subrogacija)?","options":["Na Agenciju kao pravnu osobu","Na Hrvatski zavod za socijalni rad","Na roditelja s kojim dijete stanuje","Na Republiku Hrvatsku"],"correct":3},
      {"id":"obb07q14","question":"Do kada punoljetno dijete mora obavijestiti roditelje da redovito ispunjava školske ili studijske obveze?","options":["Do 1. listopada","Do 1. studenoga","Do 31. prosinca","Do 1. travnja"],"correct":1}
    ],
    fillBlanks: [
      {"id":"obb07f01","sentence":"Uzdržavanje djece ima _______ pred uzdržavanjem bračnog ili izvanbračnog druga i roditelja.","answer":"prednost","hint":"Pitanje redoslijeda osoba s pravom na uzdržavanje (čl. 283.)."},
      {"id":"obb07f02","sentence":"Roditelji uzdržavaju punoljetno dijete na školovanju najdulje do navršenih _______ godina života.","answer":"26","hint":"Gornja dobna granica iz čl. 290."},
      {"id":"obb07f03","sentence":"Tražbina djeteta za uskraćeno uzdržavanje zastarijeva za _______ godina od dana nastanka obveze.","answer":"pet","hint":"Dulje je nego kod roditelja izvanbračnog djeteta."},
      {"id":"obb07f04","sentence":"Uzdržavanje za dijete uvijek se određuje u _______ iznosu.","answer":"novčanom","hint":"Čl. 309. ObZ-a."},
      {"id":"obb07f05","sentence":"Minimalne iznose za uzdržavanje djeteta ministar određuje jednom godišnje, najkasnije do 1. _______.","answer":"travnja","hint":"Mjesec u proljeće, čl. 314. st. 1."},
      {"id":"obb07f06","sentence":"O pravu na privremeno uzdržavanje u prvom stupnju rješava Agencija za osiguranje _______ tražbina.","answer":"radničkih","hint":"Zakon o privremenom uzdržavanju, čl. 3."},
      {"id":"obb07f07","sentence":"Privremeno uzdržavanje određuje se u iznosu zakonskog _______ uzdržavanja.","answer":"minimuma","hint":"Čl. 9. Zakona o privremenom uzdržavanju."},
      {"id":"obb07f08","sentence":"Prelazak tražbine djeteta na Republiku Hrvatsku isplatom privremenog uzdržavanja naziva se _______.","answer":"subrogacija","hint":"Zamjena vjerovnika po zakonu (čl. 23. Zakona o privremenom uzdržavanju)."}
    ],
    learn: {
      id: "obb07lrn",
      title: "Uzdržavanje: načela, uzdržavanje djece i privremeno uzdržavanje",
      content: `<h3>1. Pojam i načela uzdržavanja (čl. 281.–287. ObZ)</h3>
<p><strong>Uzdržavanje</strong> je dužnost i pravo roditelja i djece, bračnih i izvanbračnih drugova, srodnika u ravnoj lozi te pastorka i maćehe ili očuha, kad je to predviđeno Zakonom (čl. 281.). </p>
<ul>
<li><strong>Načelo razmjernosti (čl. 282.):</strong> obveznici pridonose prema svojim mogućnostima i potrebama uzdržavane osobe.</li>
<li><strong>Zabrana odricanja (čl. 286.):</strong> odricanje od prava na uzdržavanje nema pravnog učinka. Već stečena prava (dospjele tražbine) mogu se odreći ili njima raspolagati, ali <em>ne</em> kad se radi o uzdržavanju maloljetne djece.</li>
<li><strong>Promijenjene okolnosti (čl. 285.):</strong> i primatelj i davatelj mogu tražiti da sud povisi ili snizi iznos, odluči o prestanku ili promijeni način uzdržavanja određen ovršnom ispravom.</li>
<li><strong>Naknada za isplaćeno uzdržavanje (čl. 287.):</strong> tko nije bio dužan uzdržavati, a snosio je opravdane troškove, može ih tužbom tražiti od osobe koja je po Zakonu bila dužna uzdržavati.</li>
</ul>

<h3>2. Redoslijed i više obveznika (čl. 283.–284.)</h3>
<ul>
<li>Uzdržavanje djece ima <strong>prednost</strong> pred uzdržavanjem bračnog ili izvanbračnog druga i roditelja.</li>
<li>Bračni i izvanbračni drugovi najprije ostvaruju uzdržavanje <strong>međusobno</strong>, a potom od srodnika.</li>
<li>Djeca ostvaruju uzdržavanje od bake i djeda <strong>prije</strong> nego od maćehe ili očuha.</li>
<li>Ako maćeha ili očuh imaju djecu, dužnost njihova uzdržavanja zajednička je djeci i pastorcima.</li>
<li>Baka i djed ostvaruju pravo na uzdržavanje od punoljetne djece prije uzdržavanja od unučadi.</li>
<li>Više istodobnih obveznika: obveza se dijeli prema mogućnostima. Ako onaj tko je dužan prije ostalih ne može u cijelosti ispuniti obvezu, razliku se može ostvariti od podredno obveznih (čl. 284.).</li>
</ul>

<h3>3. Uzdržavanje maloljetnog djeteta (čl. 288.–289.)</h3>
<ul>
<li><strong>Roditelji</strong> su prvi dužni uzdržavati maloljetno dijete; radno sposoban roditelj se ne može osloboditi te dužnosti.</li>
<li>Ako roditelj ne uzdržava dijete, dužni su <strong>baka i djed</strong> po tom roditelju.</li>
<li><strong>Maćeha ili očuh</strong> uzdržavaju maloljetnog pastorka ako dijete ne može ostvariti uzdržavanje od drugog roditelja; nakon smrti djetetova roditelja uzdržavaju ga ako su u trenutku smrti živjeli s pastorkom.</li>
<li><strong>Uskraćeno uzdržavanje (čl. 289.):</strong> roditelj koji ne stanuje s djetetom, a nije plaćao uzdržavanje, dužan je isplatiti naknadu od nastanka prava do podnošenja tužbe. Obveza za pojedini mjesec nastaje krajem tog mjeseca, u visini koja se može odrediti prema čl. 314. (zakonski minimum). Tražbina <strong>zastarijeva za pet godina</strong> od dana nastanka obveze.</li>
</ul>

<h3>4. Uzdržavanje punoljetnog djeteta (čl. 290.–291.)</h3>
<table>
<thead><tr><th>Situacija</th><th>Uvjet</th><th>Trajanje</th></tr></thead>
<tbody>
<tr><td>Školovanje (srednja škola, sveučilišni ili stručni studij, obrazovanje odraslih)</td><td>Redovito i uredno ispunjava obveze</td><td>Najdulje do navršene 26. godine</td></tr>
<tr><td>Završeno obrazovanje, ne može se zaposliti</td><td>Nije navršilo 26 godina</td><td>Godinu dana nakon prestanka obrazovanja, a najkasnije do 26. godine</td></tr>
<tr><td>Teška i trajna bolest ili invaliditet</td><td>Nije sposobno za rad</td><td>Dok nesposobnost traje</td></tr>
</tbody>
</table>
<p>Smatra se da učenik ili student redovito i uredno ispunjava obveze i kad zbog <strong>opravdanih razloga</strong> (trudnoća, bolest i slično) nije uspio ispuniti obveze tekuće školske ili akademske godine.</p>
<p><strong>Dužnosti djeteta (čl. 291.):</strong> dijete koje ima prihode dužno je pridonositi za svoje uzdržavanje; punoljetno dijete koje prima uzdržavanje radi obrazovanja mora obavijestiti roditelje o redovitom ispunjavanju obveza najkasnije do <strong>1. studenoga</strong> za svaku školsku, odnosno akademsku godinu.</p>

<h3>5. Uzdržavanje roditelja i drugih srodnika (čl. 292.–294.)</h3>
<table>
<thead><tr><th>Uzdržavatelj</th><th>Uzdržavani</th><th>Uvjeti</th></tr></thead>
<tbody>
<tr><td>Punoljetno dijete</td><td>Roditelj</td><td>Roditelj nije sposoban za rad, nema dovoljno sredstava za život (ili ih ne može ostvariti iz imovine). Oslobođenje je moguće ako ga roditelj neopravdano nije uzdržavao kad je morao.</td></tr>
<tr><td>Punoljetni pastorak</td><td>Maćeha ili očuh</td><td>Nisu sposobni za rad, nemaju dovoljno sredstava, a oni su pastorka uzdržavali ili se o njemu brinuli dulje vrijeme.</td></tr>
<tr><td>Punoljetno unuče</td><td>Baka ili djed</td><td>Isti uvjeti kao kod maćehe i očuha.</td></tr>
</tbody>
</table>

<h3>6. Određivanje uzdržavanja (čl. 306.–317.)</h3>
<p><strong>Općenito.</strong> Uzdržavanje se može odrediti samo za vrijeme <em>nakon</em> podnošenja zahtjeva, osim ako Zakon drukčije određuje (čl. 306.). Sud utvrđuje ukupan iznos sredstava potrebnih za uzdržavanje; pri procjeni <strong>potreba</strong> uzima prihode, imovinu, sposobnost za rad, mogućnost zaposlenja i zdravstveno stanje uzdržavane osobe, a pri procjeni <strong>mogućnosti</strong> obveznika imovinu, sva primanja, stvarne mogućnosti povećane zarade, vlastite potrebe i druge zakonske obveze uzdržavanja (čl. 307.).</p>
<p><strong>Dijete.</strong></p>
<ul>
<li>Postupak: <strong>izvanparnični pojednostavnjeni</strong> (čl. 474.–477.); u slučaju spora o potrebama djeteta ili mogućnostima obveznika, odnosno protiv bake i djeda ili maćehe/očuha – <strong>parnični</strong> (čl. 423.–432.). O uzdržavanju se odlučuje i u bračnom, maternitetskom/paternitetskom sporu te u sporu o roditeljskoj skrbi (čl. 308.).</li>
<li><strong>Uvijek u novcu</strong> (čl. 309.). Svakodnevna skrb roditelja s kojim dijete stanuje jednakovrijedna je novčanom uzdržavanju roditelja koji ne stanuje s djetetom (čl. 310.); kod podjednake skrbi prema planu o zajedničkoj roditeljskoj skrbi novac se može urediti sporazumno.</li>
<li><strong>Ukupne materijalne potrebe</strong> (čl. 311.): stanovanje, prehrana, odijevanje, higijena, odgoj, obrazovanje, zdravlje – prema životnom standardu roditelja obveznika. <strong>Povećane potrebe</strong> (čl. 312.): stalna pojačana skrb zbog zdravlja.</li>
<li><strong>Mogućnosti roditelja</strong> (čl. 313.): neto prihodi (sva stalna i privremena primanja), imovina i mogućnosti zarade prema dobi, obrazovanju i radnoj sposobnosti; druge novčane obveze samo iznimno.</li>
</ul>
<table>
<thead><tr><th>Dob djeteta</th><th>Zakonski minimum (čl. 314.)</th></tr></thead>
<tbody>
<tr><td>Do 6 godina</td><td>17 % prosječne mjesečne isplaćene neto plaće po zaposlenom u pravnim osobama RH za proteklu godinu</td></tr>
<tr><td>Od 7 do 12 godina</td><td>20 % iste plaće</td></tr>
<tr><td>Od 13 do 18 godina</td><td>22 % iste plaće</td></tr>
</tbody>
</table>
<p>Minimum određuje odlukom jednom godišnje ministar nadležan za poslove socijalne skrbi, <strong>najkasnije do 1. travnja</strong>; istom odlukom donose se i tablice o prosječnim potrebama djeteta. Potrebe se iznimno mogu utvrditi ispod minimuma, ali <strong>ne manje od polovice</strong>: ako obveznik uzdržava dvoje ili više djece ili ako dijete vlastitim prihodima pridonosi svojem uzdržavanju. Kad prihodi roditelja premašuju najviši platni razred, sud može odrediti i viši iznos zbog posebnih okolnosti, ali uzdržavanje ne smije povećati životni standard drugog roditelja (čl. 315.).</p>
<p>Ako dijete ne stanuje ni s jednim roditeljem i nijedan se svakodnevno ne skrbi o njemu, oba roditelja plaćaju svaki prema svojim mogućnostima; kod punoljetnog djeteta roditelju s kojim dijete stanuje uračunavaju se troškovi stanovanja (čl. 316.). Sud pravomoćnu odluku i nagodbu dostavlja Hrvatskom zavodu za socijalni rad (čl. 317.), koji vodi očevidnik (čl. 318.) i upozorava obveznika da će podnijeti kaznenu prijavu u roku od petnaest dana od saznanja da ne plaća redovito i u cijelosti (čl. 319.).</p>

<h3>7. Postupak radi uzdržavanja djeteta (kratko)</h3>
<ul>
<li>Dijete zastupa roditelj s kojim stanuje, a uz njegov pristanak Hrvatski zavod za socijalni rad; Zavod je dužan pokrenuti postupak ako roditelj pravo djeteta ne ostvaruje iz neopravdanih razloga dulje od tri mjeseca (čl. 424.).</li>
<li>Sud nije vezan zahtjevima stranaka (čl. 426.). U pojednostavnjenom postupku protivna stranka ima osam dana za prigovor; bez prigovora sud bez ročišta prihvaća prijedlog (čl. 476.).</li>
<li>Prestanak, smanjenje i povećanje iznosa: tužbe prema čl. 429.–432.</li>
</ul>

<h3>8. Privremeno uzdržavanje (Zakon o privremenom uzdržavanju, NN 145/24)</h3>
<p>Država djetetu nadomješta neplaćeno uzdržavanje, a potom ga traži od obveznika. Zakon je stupio na snagu <strong>1. siječnja 2025.</strong> (čl. 43.) i zamijenio raniji Zakon o privremenom uzdržavanju iz NN 92/14 (čl. 42.).</p>
<table>
<thead><tr><th>Pitanje</th><th>Odgovor</th></tr></thead>
<tbody>
<tr><td>Što je</td><td>Novčano primanje djeteta radi potpore uzdržavanju; osobno pravo koje se ne može prenositi i ne može biti predmet ovrhe ili osiguranja (čl. 2., 4., 5.)</td></tr>
<tr><td>Tko ima pravo</td><td>Dijete – hrvatski državljanin s prebivalištem u RH (čl. 3.); maloljetno i punoljetno kojeg je roditelj dužan uzdržavati prema ovršnoj ispravi</td></tr>
<tr><td>Tko odlučuje</td><td>U prvom stupnju Agencija za osiguranje radničkih tražbina, u upravnom postupku; žalba Ministarstvu nadležnom za socijalnu skrb (ne odgađa izvršenje), zatim upravni spor (čl. 3., 6., 18.)</td></tr>
<tr><td>Uvjet</td><td>Roditelj koji ne stanuje s djetetom (ili baka i djed obveznici po ovršnoj ispravi) ne ispunjava obvezu u cijelosti ili djelomično dulje od mjesec dana od dana kad je isprava postala ovršna (čl. 7.)</td></tr>
<tr><td>Nema prava</td><td>Dijete smješteno u udomiteljsku obitelj, dom ili ustanovu socijalne skrbi (ili učenički dom plaćen iz socijalne skrbi); ako tražbina uzdržavanja više ne postoji</td></tr>
<tr><td>Početak i trajanje</td><td>Od dana podnošenja urednog zahtjeva; traje dok obveznik ne počne izvršavati obvezu najmanje šest uzastopnih obroka u iznosu privremenog uzdržavanja; do 18. godine, a poslije pod uvjetima uzdržavanja punoljetnog djeteta (čl. 8.)</td></tr>
<tr><td>Visina</td><td>Zakonski minimum uzdržavanja; kod punoljetnog djeteta minimum za najvišu dobnu skupinu; nikad više od iznosa iz ovršne isprave; ako obveznik plaća manje, razlika do minimuma (čl. 9.)</td></tr>
<tr><td>Rok</td><td>Rješenje u roku od 30 dana od urednog zahtjeva; isplata do 15. u mjesecu za prethodni mjesec (čl. 11., 19.)</td></tr>
</tbody>
</table>
<p><strong>Prestanak i dužnost prijave.</strong> Stranke moraju prijaviti svaku promjenu u roku od osam dana; pravo prestaje posljednjeg dana u mjesecu u kojem je nastala promjena (čl. 21.–22.). Neprijava je prekršaj, a nepripadno isplaćeno treba vratiti (čl. 34., 37.).</p>
<p><strong>Povrat.</strong> Isplatom privremenog uzdržavanja Republika Hrvatska stupa u položaj djeteta (<strong>subrogacija</strong>, čl. 23.). Agencija po službenoj dužnosti donosi rješenje i nalaže obvezniku da u roku od osam dana plati isplaćeni iznos za svako šestomjesečno razdoblje, sa zateznom kamatom (čl. 25.). Ovrha se provodi prije ovrhe radi drugih tražbina, osim tražbine uzdržavanja djeteta, i smatra se neuspješnom ako u šest mjeseci nije naplaćeno više od pola tražbine; tada obveznik može dug vratiti <strong>javnim radom</strong> (čl. 27.–28.). Smrću obveznika dug postaje dug ostavitelja, ali ako je nasljednik ujedno korisnik privremenog uzdržavanja, dug se otpušta (čl. 29.).</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>Načela uzdržavanja i redoslijed obveznika; tko uzdržava tazbinske srodnike (maćeha, očuh, pastorak).</li>
<li>Minimalni iznos po dobnim skupinama (17 / 20 / 22 %), koje ministarstvo i u kojem roku (do 1. travnja).</li>
<li>Do koje dobi roditelji uzdržavaju punoljetno dijete (26. godina).</li>
<li>Zastara uskraćenog uzdržavanja djeteta (pet godina; kod izvanbračnog roditelja jedna).</li>
<li>Odricanje od prava na uzdržavanje; ovršna isprava za uzdržavanje djeteta.</li>
<li>Privremeno uzdržavanje: uvjeti, tko isplaćuje, trajanje i povrat.</li>
</ul>`
    }
  },

  uzdrzavanjeOstali: {
    id: "obb08cat",
    name: "Uzdržavanje bračnog i izvanbračnog druga, roditelja i srodnika",
    icon: "fa-coins",
    color: "#0369a1",
    flashcards: [
      {"id":"obb08c01","question":"Koje su pretpostavke prava na uzdržavanje bračnog druga (čl. 295. st. 1.)?","answer":"Nema dovoljno sredstava za život ili ih ne može ostvariti iz imovine, a nije sposoban za rad ili se ne može zaposliti; drugi drug ima dovoljno sredstava i mogućnosti.","explanation":"Pretpostavke su kumulativne: potreba uzdržavanog i mogućnost obveznika."},
      {"id":"obb08c02","question":"Što sud posebno uzima u obzir pri određivanju uzdržavanja bračnog druga (čl. 295. st. 2.)?","answer":"Ostvarivanje skrbi o djeci i podjelu obiteljskih obveza za trajanja braka.","explanation":"Štiti se drug koji je zbog skrbi o obitelji slabije razvijao vlastitu zaradu."},
      {"id":"obb08c03","question":"U kojem se obliku određuje uzdržavanje bračnih drugova (čl. 296.)?","answer":"U redovitim mjesečnim obrocima i unaprijed; sud na zahtjev jednog ili obaju drugova može odrediti jednokratnu isplatu.","explanation":"Jednokratna isplata ovisi o okolnostima slučaja."},
      {"id":"obb08c04","question":"Do kada se u razvodnoj ili poništajnoj parnici može podnijeti zahtjev za uzdržavanje bračnog druga (čl. 297. st. 1.)?","answer":"Do zaključenja glavne rasprave u parnici za razvod ili poništaj braka; sud je dužan upozoriti na to pravo.","explanation":"Zahtjev je dio razvodne parnice, uz odluke o djetetu i imovinskim odnosima."},
      {"id":"obb08c05","question":"Može li bivši bračni drug tražiti uzdržavanje naknadno, nakon prestanka braka (čl. 297. st. 2.)?","answer":"Da, tužbom u roku od šest mjeseci od prestanka braka, ako pretpostavke iz čl. 295. postojale u zaključenju glavne rasprave i trajale bez prestanka.","explanation":"Iznimka vrijedi samo kad zahtjev nije postavljen u parnici za razvod ili poništaj braka."},
      {"id":"obb08c06","question":"Koliko može trajati obveza uzdržavanja bračnog druga (čl. 298. st. 1.)?","answer":"Do godine dana, ovisno o trajanju braka i mogućnosti da tužitelj u dogledno vrijeme na drugi način osigura sredstva za život.","explanation":"Čl. 298. st. 1.; granica se odnosi na uzdržavanje bivšeg bračnog druga."},
      {"id":"obb08c07","question":"Može li sud produljiti uzdržavanje bračnog druga i do kada se traži produljenje?","answer":"Može, u opravdanim slučajevima; tužba za produljenje podnosi se samo do isteka vremena za koje je uzdržavanje određeno.","explanation":"Čl. 298. st. 2. – nakon isteka vremena tužba za produljenje više nije dopuštena."},
      {"id":"obb08c08","question":"Što je „očita nepravda“ u uzdržavanju bračnog druga (čl. 299.)?","answer":"Razlog zbog kojeg sud može odbiti zahtjev ili odlučiti o prestanku obveze ako bi uzdržavanje bilo očita nepravda za druga koji ga plaća.","explanation":"Korektiv koji se na odgovarajući način primjenjuje i na izvanbračne drugove (čl. 304.)."},
      {"id":"obb08c09","question":"Koji događaji prekidaju pravo bivšeg bračnog druga na uzdržavanje (čl. 300. st. 1.–2.)?","answer":"Novi brak (na dan sklapanja); zasnivanje izvanbračne ili istospolne zajednice; nedostojnost; prestanak pretpostavki.","explanation":"Izvanbračnu ili istospolnu zajednicu zakon izjednačuje s novim brakom kao razlogom prestanka."},
      {"id":"obb08c10","question":"Prestaje li pravo na uzdržavanje bivšeg bračnog druga njegovom smrću?","answer":"Da – prestaje smrću bivšeg bračnog druga koji daje ili onoga koji prima uzdržavanje.","explanation":"Čl. 300. st. 3.; smrt bilo koje strane okončava pravo."},
      {"id":"obb08c11","question":"Što je pravo na povrat isplaćenog uzdržavanja (čl. 301.)?","answer":"Drug koji je plaćao bivšem drugu i nakon prestanka (smanjenja) obveze može tražiti povrat danog i za vrijeme prije podnošenja tužbe.","explanation":"Čl. 301.; povrat obuhvaća i razdoblje prije podnošenja tužbe za prestanak ili smanjenje."},
      {"id":"obb08c12","question":"Što mogu bračni drugovi urediti sporazumom o uzdržavanju (čl. 302.)?","answer":"Visinu, način ispunjavanja te trajanje i prestanak obveze; u pisanom obliku, uz odobrenje suda u izvanparničnom postupku postaje ovršna isprava.","explanation":"Sporazum se sklapa za slučaj razvoda braka."},
      {"id":"obb08c13","question":"Kako se uređuje uzdržavanje izvanbračnih drugova za trajanja zajednice (čl. 303. st. 1.)?","answer":"Na odgovarajući način primjenjuju se odredbe o uzdržavanju bračnih drugova.","explanation":"Izvanbračna zajednica traje najmanje tri godine, kraće ako je rođeno zajedničko dijete ili je nastavljena brakom (čl. 11.)."},
      {"id":"obb08c14","question":"Može li se tražiti uzdržavanje nakon prestanka izvanbračne zajednice i u kojem roku?","answer":"Da, ako zajednica ispunjava čl. 11. st. 1., a pretpostavke iz čl. 295.; tužba najkasnije šest mjeseci od dana prestanka zajednice.","explanation":"Čl. 303. st. 2. i 3."},
      {"id":"obb08c15","question":"Koja se pravila o uzdržavanju bračnih drugova primjenjuju i na izvanbračne (čl. 304.)?","answer":"Pravila o načinu, trajanju i prestanku uzdržavanja te o odbijanju zahtjeva zbog očite nepravde.","explanation":"Dakle i do godine dana, uz mogućnost produljenja; prestaje novim brakom ili drugom zajednicom."},
      {"id":"obb08c16","question":"Koliko dugo roditelj izvanbračnog djeteta uzdržava drugog roditelja (čl. 305. st. 1.)?","answer":"Godinu dana od rođenja zajedničkog djeteta, ako se taj roditelj skrbi o djetetu, a nema dovoljno sredstava za život.","explanation":"Pravo nije vezano uz postojanje izvanbračne zajednice, nego uz rođenje djeteta."},
      {"id":"obb08c17","question":"Za koje vrijeme zastarijeva tražbina roditelja izvanbračnog djeteta za uskraćeno uzdržavanje?","answer":"Za jednu godinu od dana nastanka obveze.","explanation":"Čl. 305. st. 3.; usporedi pet godina za tražbinu djeteta (čl. 289.)."},
      {"id":"obb08c18","question":"Što otac izvanbračnog djeteta duguje majci za vrijeme trudnoće (čl. 305. st. 4.)?","answer":"Uzdržavanje za vrijeme trajanja trudnoće, ako majka nema dovoljno sredstava za život.","explanation":"Na tražbinu se primjenjuju st. 2. i 3. – naknada za uskraćeno uzdržavanje i zastara od godinu dana."},
      {"id":"obb08c19","question":"Koji je redoslijed uzdržavanja između drugova i srodnika (čl. 283. st. 2.)?","answer":"Bračni i izvanbračni drugovi najprije ostvaruju uzdržavanje međusobno, a potom od srodnika.","explanation":"Uzdržavanje djece ima prednost pred uzdržavanjem druga i roditelja."},
      {"id":"obb08c20","question":"Kako se uzdržavaju životni partneri (Zakon o životnom partnerstvu osoba istog spola, čl. 39.)?","answer":"Na odgovarajući način primjenjuju se odredbe ObZ-a o uzdržavanju bračnih drugova.","explanation":"Isto za partnera-skrbnika i dijete (kao roditelj i dijete) te životnog partnera roditelja i dijete (kao maćeha/očuh i pastorak)."}
    ],
    quiz: [
      {"id":"obb08q01","question":"Zahtjev za uzdržavanje nije postavljen u razvodnoj parnici. U kojem roku od prestanka braka bivši bračni drug može tužbom tražiti uzdržavanje?","options":["Tri mjeseca od prestanka braka","Šest mjeseci od prestanka braka","Godinu dana od prestanka braka","Dvije godine od prestanka braka"],"correct":1},
      {"id":"obb08q02","question":"Do kojeg trenutka bračni drug može u parnici za razvod ili poništaj braka postaviti zahtjev za uzdržavanje?","options":["Do dostave tužbe protivnoj stranci","Do prvog ročišta za glavnu raspravu","Do pravomoćnosti presude o razvodu","Do zaključenja glavne rasprave"],"correct":3},
      {"id":"obb08q03","question":"Koliko najdulje može trajati obveza uzdržavanja bračnog druga prema ObZ-u (prije eventualnog produljenja)?","options":["Do godine dana","Do tri godine","Do pet godina","Dok primatelj ne navrši 65 godina"],"correct":0},
      {"id":"obb08q04","question":"Do kada se može podnijeti tužba za produljenje obveze uzdržavanja bračnog druga?","options":["Do isteka godine dana od pravomoćnosti razvoda","Samo do isteka određenog vremena uzdržavanja","U svako doba, dok god traju pretpostavke","Do isteka šest mjeseci od prestanka obveze"],"correct":1},
      {"id":"obb08q05","question":"Pravo na uzdržavanje bivšeg bračnog druga prestaje:","options":["kad primatelj navrši 60 godina","kad davatelj sklopi novi brak","kad djeca postanu punoljetna","kad primatelj sklopi novi brak"],"correct":3},
      {"id":"obb08q06","question":"U kojem roku od prestanka izvanbračne zajednice se najkasnije može podnijeti tužba za uzdržavanje?","options":["Tri mjeseca","Dvanaest mjeseci","Šest mjeseci","Dvije godine"],"correct":2},
      {"id":"obb08q07","question":"Koja izvanbračna zajednica zasniva pravo na uzdržavanje drugog druga?","options":["Ona koja traje tri godine, a kraće ako je rođeno dijete","Ona koja traje najmanje pet godina, bez ikakve iznimke u slučaju djeteta","Ona koja je upisana u maticu izvanbračnih drugova","Ona o kojoj postoji pisani ugovor između drugova"],"correct":0},
      {"id":"obb08q08","question":"Koliko dugo roditelj izvanbračnog djeteta uzdržava drugog roditelja ako se on skrbi o djetetu, a nema sredstava?","options":["Do djetetove prve godine upisa u školu","Šest mjeseci od rođenja djeteta","Do djetetove punoljetnosti","Godinu dana od rođenja djeteta"],"correct":3},
      {"id":"obb08q09","question":"Za koje vrijeme zastarijeva tražbina roditelja izvanbračnog djeteta za uskraćeno uzdržavanje?","options":["Za jednu godinu","Za pet godina","Za tri godine","Za deset godina"],"correct":0},
      {"id":"obb08q10","question":"Što otac izvanbračnog djeteta duguje majci za vrijeme trudnoće ako ona nema dovoljno sredstava za život?","options":["Ništa, dok dijete nije priznato","Uzdržavanje do kraja trudnoće","Uzdržavanje do djetetove prve godine života","Samo troškove poroda"],"correct":1},
      {"id":"obb08q11","question":"Što je potrebno da sporazum bračnih drugova o uzdržavanju postane ovršna isprava?","options":["Potvrda javnog bilježnika o pristanku","Potvrda Hrvatskog zavoda za socijalni rad","Odobrenje suda u izvanparničnom postupku","Ovjera potpisa u matičnom uredu"],"correct":2},
      {"id":"obb08q12","question":"Kada sud može odbiti zahtjev za uzdržavanje bračnog druga ili odlučiti o prestanku obveze?","options":["Ako bi uzdržavanje bilo očita nepravda za obveznika","Ako uzdržavani drug ima punoljetno dijete iz braka","Ako brak nije trajao dulje od jedne godine","Ako je brak razveden zbog krivnje uzdržavanog druga"],"correct":0}
    ],
    fillBlanks: [
      {"id":"obb08f01","sentence":"Bračni drug može podnijeti zahtjev za uzdržavanje do zaključenja _______ rasprave u parnici za razvod ili poništaj braka.","answer":"glavne","hint":"Dio parničnog postupka u kojem se raspravlja o meritumu."},
      {"id":"obb08f02","sentence":"Bivši bračni drug koji u razvodnoj parnici nije postavio zahtjev može tužbom tražiti uzdržavanje u roku od _______ mjeseci od prestanka braka.","answer":"šest","hint":"Čl. 297. st. 2. ObZ-a."},
      {"id":"obb08f03","sentence":"Obveza uzdržavanja bračnog druga može trajati do _______ dana, ovisno o trajanju braka.","answer":"godine","hint":"Čl. 298. st. 1."},
      {"id":"obb08f04","sentence":"Pravo bivšeg bračnog druga na uzdržavanje prestaje na dan kad sklopi novi _______.","answer":"brak","hint":"Čl. 300. st. 1."},
      {"id":"obb08f05","sentence":"Sud može odbiti zahtjev za uzdržavanje bračnog druga ako bi on predstavljao očitu _______ za druga koji bi ga plaćao.","answer":"nepravdu","hint":"Čl. 299. ObZ-a."},
      {"id":"obb08f06","sentence":"Tužba za uzdržavanje izvanbračnog druga ne može se podnijeti nakon isteka roka od šest mjeseci od dana prestanka izvanbračne _______.","answer":"zajednice","hint":"Čl. 303. st. 3."},
      {"id":"obb08f07","sentence":"Roditelj izvanbračnog djeteta dužan je uzdržavati drugog roditelja _______ od rođenja zajedničkog djeteta.","answer":"godinu dana","hint":"Čl. 305. st. 1. ObZ-a."},
      {"id":"obb08f08","sentence":"Tražbina roditelja izvanbračnog djeteta za uskraćeno uzdržavanje zastarijeva za _______ godinu od dana nastanka obveze.","answer":"jednu","hint":"Kraće nego zastara tražbine djeteta."}
    ],
    learn: {
      id: "obb08lrn",
      title: "Uzdržavanje bračnog i izvanbračnog druga te roditelja izvanbračnog djeteta",
      content: `<h3>1. Uzdržavanje bračnog druga (čl. 295.–302. ObZ)</h3>
<p><strong>Pretpostavke (čl. 295. st. 1.):</strong> bračni drug (i) nema dovoljno sredstava za život ili ih ne može ostvariti iz svoje imovine, (ii) nije sposoban za rad ili se ne može zaposliti, a (iii) drugi bračni drug za to ima dovoljno sredstava i mogućnosti. Pri određivanju sud posebno uzima u obzir <strong>ostvarivanje skrbi o djeci</strong> i <strong>podjelu obiteljskih obveza</strong> za trajanja braka (st. 2.).</p>
<p><strong>Način ispunjenja (čl. 296.):</strong> redoviti mjesečni obroci unaprijed; na zahtjev jednog ili obaju drugova sud može odrediti jednokratnu isplatu, uzimajući u obzir okolnosti slučaja.</p>
<h3>2. Kada i u kojem roku se traži (čl. 297.)</h3>
<ul>
<li><strong>Pravilo:</strong> zahtjev se podnosi do <strong>zaključenja glavne rasprave</strong> u parnici za razvod ili poništaj braka; sud je dužan upozoriti na tu mogućnost.</li>
<li><strong>Iznimka:</strong> ako zahtjev u toj parnici nije postavljen, bivši bračni drug može tužbom tražiti uzdržavanje u roku od <strong>šest mjeseci od prestanka braka</strong>, ali samo ako su pretpostavke iz čl. 295. st. 1. postojale u trenutku zaključenja glavne rasprave u parnici za razvod ili poništaj i trajale bez prestanka do zaključenja glavne rasprave u parnici za uzdržavanje.</li>
</ul>
<p>Brak prestaje kad odluka o razvodu ili poništaju postane pravomoćna – od tada teče rok od šest mjeseci. Uzdržavanje se određuje samo za vrijeme nakon podnošenja zahtjeva (čl. 306.).</p>
<h3>3. Trajanje i produljenje (čl. 298.–299.)</h3>
<ul>
<li>Obveza može trajati <strong>do godine dana</strong>, ovisno o trajanju braka i o mogućnosti da tužitelj u dogledno vrijeme na drugi način osigura sredstva za život.</li>
<li>U opravdanim slučajevima sud može obvezu <strong>produljiti</strong>; tužba za produljenje može se podnijeti samo do isteka vremena za koje je uzdržavanje određeno.</li>
<li><strong>Očita nepravda (čl. 299.):</strong> sud može odbiti zahtjev ili odlučiti o prestanku obveze ako bi uzdržavanje predstavljalo, odnosno predstavlja očitu nepravdu za drugog bračnog druga koji bi ga trebao plaćati.</li>
</ul>
<h3>4. Prestanak uzdržavanja bivšeg bračnog druga (čl. 300.–301.)</h3>
<table>
<thead><tr><th>Razlog prestanka</th><th>Trenutak ili uvjet</th></tr></thead>
<tbody>
<tr><td>Novi brak primatelja</td><td>Na dan sklapanja novog braka (st. 1.)</td></tr>
<tr><td>Izvanbračna ili istospolna zajednica primatelja</td><td>Kad ju zasnuje (st. 2.)</td></tr>
<tr><td>Nedostojnost primatelja</td><td>Kad postane nedostojan toga prava (st. 2.)</td></tr>
<tr><td>Prestanak pretpostavki</td><td>Kad prestanu postojati pretpostavke na temelju kojih je uzdržavanje određeno (st. 2.)</td></tr>
<tr><td>Smrt</td><td>Smrću onoga koji daje ili onoga koji prima uzdržavanje (st. 3.)</td></tr>
</tbody>
</table>
<p>Drug koji je snosio troškove uzdržavanja i nakon prestanka (ili smanjenja) obveze ima <strong>pravo na povrat</strong> vrijednosti danog, i za vrijeme prije podnošenja tužbe kojom je tražio utvrđenje prestanka ili smanjenje obveze (čl. 301.).</p>
<h3>5. Sporazum o uzdržavanju (čl. 302.)</h3>
<p>Za slučaj razvoda bračni drugovi mogu sklopiti sporazum o <strong>visini</strong> uzdržavanja, <strong>načinu</strong> ispunjavanja te <strong>trajanju i prestanku</strong> obveze. Sklapa se u pisanom obliku, a može se predložiti da ga sud u <strong>izvanparničnom postupku</strong> odobri kako bi stekao svojstvo ovršne isprave.</p>
<h3>6. Izvanbračni drug (čl. 303.–304.)</h3>
<ul>
<li><strong>Za trajanja zajednice:</strong> na odgovarajući se način primjenjuju odredbe o uzdržavanju bračnih drugova (st. 1.).</li>
<li><strong>Nakon prestanka zajednice:</strong> ako je zajednica ispunjavala pretpostavke iz čl. 11. st. 1. (najmanje tri godine, kraće ako je rođeno zajedničko dijete ili je nastavljena sklapanjem braka), izvanbračni drug koji ispunjava pretpostavke iz čl. 295. ima pravo na uzdržavanje od drugog izvanbračnog druga (st. 2.).</li>
<li><strong>Rok:</strong> tužba se ne može podnijeti nakon isteka <strong>šest mjeseci od dana prestanka izvanbračne zajednice</strong> (st. 3.).</li>
<li>Način, trajanje, prestanak i odbijanje zahtjeva zbog očite nepravde – kao kod bračnih drugova (čl. 304.).</li>
</ul>
<h3>7. Roditelj izvanbračnog djeteta (čl. 305.)</h3>
<ul>
<li>Roditelj izvanbračnog djeteta dužan je uzdržavati drugog roditelja <strong>godinu dana od rođenja</strong> zajedničkog djeteta, ako se taj roditelj skrbi o djetetu, a nema dovoljno sredstava za život.</li>
<li>Dužan je isplatiti i <strong>naknadu za uskraćeno uzdržavanje</strong> za vrijeme do podnošenja tužbe; tražbina <strong>zastarijeva za jednu godinu</strong> od dana nastanka obveze.</li>
<li><strong>Otac izvanbračnog djeteta</strong> dužan je uzdržavati majku <strong>za vrijeme trajanja trudnoće</strong>, ako nema dovoljno sredstava za život; primjenjuju se pravila o naknadi i zastari.</li>
</ul>
<h3>8. Pregled: tko koga uzdržava, uvjeti, rok tužbe, trajanje</h3>
<table>
<thead><tr><th>Uzdržavani</th><th>Uvjeti</th><th>Rok tužbe</th><th>Trajanje</th></tr></thead>
<tbody>
<tr><td>Bračni drug (u razvodnoj ili poništajnoj parnici)</td><td>Čl. 295. st. 1.: nedostatak sredstava + nesposobnost za rad ili nemogućnost zaposlenja; obveznik ima sredstva</td><td>Zahtjev do zaključenja glavne rasprave</td><td>Do godine dana; produljenje u opravdanim slučajevima</td></tr>
<tr><td>Bivši bračni drug</td><td>Isti uvjeti; postojali na kraju glavne rasprave i trajali do glavne rasprave u parnici za uzdržavanje</td><td>Šest mjeseci od prestanka braka (ako zahtjev nije postavljen u parnici)</td><td>Do godine dana; produljenje tužbom do isteka određenog vremena</td></tr>
<tr><td>Izvanbračni drug (u zajednici)</td><td>Odgovarajuća primjena pravila za bračne drugove</td><td>Nema posebnog roka</td><td>Dok traju pretpostavke</td></tr>
<tr><td>Bivši izvanbračni drug</td><td>Zajednica po čl. 11. st. 1.; pretpostavke iz čl. 295.</td><td>Šest mjeseci od prestanka zajednice</td><td>Kao kod bračnih drugova (čl. 304.)</td></tr>
<tr><td>Roditelj izvanbračnog djeteta</td><td>Skrbi o djetetu, nema dovoljno sredstava</td><td>Zastara naknade: jedna godina</td><td>Godinu dana od rođenja djeteta</td></tr>
<tr><td>Majka za trudnoće</td><td>Nema dovoljno sredstava za život</td><td>Zastara naknade: jedna godina</td><td>Za vrijeme trajanja trudnoće</td></tr>
</tbody>
</table>
<h3>9. Životno partnerstvo</h3>
<p>Prema Zakonu o životnom partnerstvu osoba istog spola (čl. 39.) uzdržavanje je dužnost i pravo životnih partnera; na njih se na odgovarajući način primjenjuju odredbe ObZ-a o uzdržavanju bračnih drugova.</p>
<h3>Na ispitu se pita…</h3>
<ul>
<li>Pretpostavke uzdržavanja bračnog druga i bivšeg izvanbračnog druga; rok od šest mjeseci.</li>
<li>Kada prestaje obveza uzdržavanja bivšeg bračnog druga (novi brak, zajednica, nedostojnost, smrt).</li>
<li>Uzdržavanje izvanbračnog djeteta i majke za trudnoće; zastara od godinu dana.</li>
<li>Sporazum o uzdržavanju bračnih drugova i odobrenje suda (čl. 302.).</li>
</ul>`
    }
  }
};

if (typeof window !== 'undefined') window.obzPfriM2 = obzPfriM2;
if (typeof module !== 'undefined' && module.exports) module.exports = obzPfriM2;
