// Kazneno pravo (PFRI) — Final (cijelo gradivo)
// Spaja M1 + M2 + examPractice (pitanja kroz cijelo gradivo).
// MORA se učitati POSLIJE midterm-1/2.

const kpPfriFinalExamPractice = {
  id: "xkexpr",
  name: "Ispitna pitanja kroz cijelo gradivo",
  icon: "fa-graduation-cap",
  color: "#9f1239",
  flashcards: [
    { id: "xkc01a", question: "Po čemu se krađa (čl. 228.) razlikuje od razbojništva (čl. 230.)?", answer: "Razbojništvo je krađa uz silu ili prijetnju izravnim napadom na život ili tijelo; zatvor 1 do 10 godina. Krađa je bez sile: do tri godine.", explanation: "Razbojništvo je složeno djelo (imovina + sloboda i tjelesni integritet). Prema skripti je lex specialis prema krađi, pa se počinitelju sudi samo za razbojništvo (prividni stjecaj)." },
    { id: "xkc02a", question: "Što je razbojnička krađa (čl. 231.) i kako se razlikuje od razbojništva?", answer: "Počinitelj zatečen pri krađi upotrijebi silu ili prijetnju da zadrži ukradenu stvar; kazna kao za razbojništvo (1 do 10 godina).", explanation: "Razlika je u redoslijedu: kod razbojništva je sila sredstvo oduzimanja stvari, kod razbojničke krađe krađa je već u tijeku pa se sila koristi radi zadržavanja stvari." },
    { id: "xkc03a", question: "Kako se utaja (čl. 232.) razlikuje od krađe?", answer: "Kod utaje stvar se ne oduzima: povjerena ili nađena stvar već je kod počinitelja pa je protupravno prisvoji. Povjerena: do 3 godine; nađena: do 2 godine.", explanation: "Krađa prekida tuđi posjed (oduzimanje), utaja ne. Utaja ima oblike prema načinu dolaska do stvari (povjerena, nađena ili slučajno dospjela)." },
    { id: "xkc04a", question: "Po čemu se pronevjera (čl. 233.) razlikuje od utaje (čl. 232.)?", answer: "Pronevjera: stvar ili imovinsko pravo povjereno na radu; zatvor 6 mjeseci do 5 godina. Utaja povjerene stvari: do tri godine.", explanation: "Poseban odnos povjerenja na radu čini pronevjeru težom od utaje. Velika vrijednost: pronevjera 1 do 8 godina, utaja 6 mjeseci do 5 godina." },
    { id: "xkc05a", question: "Po čemu se neovlaštena uporaba tuđe pokretne stvari (čl. 234.) razlikuje od krađe?", answer: "Stvar se oduzima samo radi privremene uporabe, bez cilja da se prisvoji. Osnovni oblik do 1 godine; motorno vozilo do 3 godine (pokušaj kažnjiv).", explanation: "Presuđuje poseban cilj: krađa traži cilj protupravnog prisvajanja, a ovdje ga nema. Tipičan primjer je „posuđivanje“ automobila bez dopuštenja." },
    { id: "xkc06a", question: "Po čemu se prijevara (čl. 236.) razlikuje od krađe?", answer: "Kod prijevare žrtva sama, zbog zablude, raspolaže imovinom na svoju ili tuđu štetu; zatvor 6 mjeseci do 5 godina. Krađa je oduzimanje.", explanation: "Prijevara traži lažno prikazivanje ili prikrivanje činjenica, zabludu i imovinsku štetu uz cilj protupravne imovinske koristi." },
    { id: "xkc07a", question: "Kako se razlikuju ubojstvo (čl. 110.) i teško ubojstvo (čl. 111.) po kazni?", answer: "Ubojstvo: zatvor najmanje pet godina. Teško ubojstvo: najmanje deset godina ili dugotrajni zatvor (21 do 40 godina).", explanation: "Teško ubojstvo je kvalificirani oblik (okrutan ili podmukao način, ranjiva ili bliska osoba, niski motivi, prikrivanje djela, službena osoba). Njegov progon ne zastarijeva (čl. 81. st. 2.)." },
    { id: "xkc08a", question: "Što je usmrćenje (čl. 112.) i po čemu je privilegirano u odnosu na ubojstvo?", answer: "Usmrćenje drugoga doveđenog bez njegove krivnje u stanje jake razdraženosti, patnje ili prepasti: zatvor 1 do 10 godina.", explanation: "Privilegirani oblik ubojstva: razlog je smanjena krivnja zbog provokacije. Isti članak: majka i dijete pod utjecajem trudnoće ili poroda (6 mj. do 5 god.), usmrćenje na zahtjev (do 3 god.)." },
    { id: "xkc09a", question: "Po čemu se ubojstvo razlikuje od prouzročenja smrti iz nehaja (čl. 113.)?", answer: "Ubojstvo se čini s namjerom (izravnom ili neizravnom), a prouzročenje smrti iz nehaja kad počinitelj smrt ne želi ni ne pristaje na nju. Kazna: 6 mjeseci do 5 godina.", explanation: "Granica prolazi kroz krivnju, ne kroz posljedicu: posljedica (smrt) je ista. Zato je razgraničenje neizravne namjere i svjesnog nehaja jedno od najčešćih ispitnih pitanja." },
    { id: "xkc10a", question: "Kako se razlikuju nužna obrana (čl. 21.) i krajnja nužda (čl. 22.)?", answer: "Nužna obrana se odbija protupravni napad (zlo se usmjerava na napadača). Krajnja nužda otklanja opasnost bilo kojeg izvora, a učinjeno zlo mora biti manje od prijetećeg.", explanation: "Nužna obrana traži samo da je obrana prijeko potrebna, bez razmjernosti zala. Krajnja nužda traži razmjernost (isključuje protupravnost ako je zlo manje, a inače može isključiti krivnju)." },
    { id: "xkc11a", question: "Što slijedi iz prekoračenja nužne obrane (čl. 21. st. 3.–4.)?", answer: "Prekoračenje: može se blaže kazniti. Ako je prekoračenje posljedica ispričive jake prepasti prouzročene napadom, počinitelj nije kriv.", explanation: "Prekoračenje ne isključuje protupravnost, nego se odnosi na krivnju i kaznu. Ispričivost prepasti je razlog koji isključuje krivnju." },
    { id: "xkc12a", question: "Kako se razlikuju neizravna namjera (čl. 28. st. 3.) i svjesni nehaj (čl. 29. st. 2.)?", answer: "Obje: počinitelj je svjestan da može ostvariti obilježja djela. Neizravna namjera: na to pristaje. Svjesni nehaj: lakomisleno drži da se neće dogoditi ili da će to spriječiti.", explanation: "Odlučuje voljni element: pristajanje (namjera) nasuprot lakomislenom pouzdavanju (nehaj). Neizravna namjera je oblik namjere pa je kažnjiva uvijek, nehaj samo kad je izričito propisan (čl. 27.)." },
    { id: "xkc13a", question: "Kada je pokušaj kažnjiv (čl. 34.) i može li se osloboditi kazne zbog dobrovoljnog odustanka (čl. 35.)?", answer: "Pokušaj je kažnjiv ako se za djelo može izreći zatvor od pet godina ili teži ili ako zakon izričito propisuje. Dobrovoljni odustanak: može se osloboditi kazne.", explanation: "Oslobođenje je fakultativno. Odustanak mora biti dobrovoljan: počinitelj je svjestan da je radnju mogao dovršiti (ili je nakon dovršetka radnje spriječio posljedicu)." },
    { id: "xkc14a", question: "Po čemu se razlikuju poticanje (čl. 37.), pomaganje (čl. 38.) i supočiniteljstvo (čl. 36. st. 2.)?", answer: "Poticatelj u drugome izaziva odluku, pomagač mu olakšava počinjenje, a supočinitelji na temelju zajedničke odluke svaki bitno pridonose. Supočinitelj se kažnjava kao počinitelj.", explanation: "Kod poticanja i pomaganja vlastiti je doprinos akcesoran (uz tuđe djelo), kod supočiniteljstva je zajednička odluka i bitan doprinos. Pomagač se može i blaže kazniti." },
    { id: "xkc15a", question: "Kako se kažnjava poticatelj ako potaknuto djelo ne bude ni pokušano (čl. 37. st. 2.)?", answer: "Kao za pokušaj tog djela, ali samo ako je za potaknuto djelo pokušaj kažnjiv.", explanation: "Akcesornost je ovdje ublažena: poticanje je kažnjivo i bez tuđeg pokušaja. Neprikladan pokušaj poticanja: poticatelj se može osloboditi kazne (st. 3.)." },
    { id: "xkc16a", question: "Po čemu se stjecaj (čl. 51.) razlikuje od produljenog kaznenog djela (čl. 52.)?", answer: "Stjecaj: više djela, svako s utvrđenom kaznom pa jedinstvena kazna. Produljeno: više radnji čini pravnu cjelinu, jedno djelo s gornjom mjerom povišenom za polovicu.", explanation: "Produljeno djelo ne može biti napad na život, tijelo, spolnu ili druge slobode osobe (čl. 52. st. 2.). Kod stjecaja jedinstvena kazna ne smije doseći zbir pojedinačnih kazni." },
    { id: "xkc17a", question: "Što je prividni stjecaj i kako se razlikuje od pravog stjecaja?", answer: "Počinitelj ostvari obilježja više djela, ali se nepravo iscrpljuje u jednom pa se osuđuje samo za njega. Pravi stjecaj: osuda za više djela uz jedinstvenu kaznu.", explanation: "Prividni stjecaj temelji se na specijalnosti (npr. teško ubojstvo prema ubojstvu, razbojništvo prema krađi), supsidijarnosti ili konsumpciji." },
    { id: "xkc18a", question: "Koji su rokovi zastare kaznenog progona (čl. 81.)?", answer: "40, 25, 20, 15, 10 godina i 6 godina; prema kazni koja se može izreći (iznad 15, 10, 5, 3, 1 godine, ostalo). Prvostupanjska presuda produljuje za dvije godine.", explanation: "Ne zastarijeva progon za genocid, zločin agresije, zločin protiv čovječnosti, ratni zločin, terorizam, teško ubojstvo i druga nabrojena djela. Rok se računa prema propisanoj, ne izrečenoj kazni." },
    { id: "xkc19a", question: "Je li pokušaj utaje (čl. 232. st. 1.) kažnjiv, a pokušaj pronevjere (čl. 233. st. 1.)?", answer: "Pokušaj osnovne utaje nije kažnjiv (do tri godine, a zakon ga ne propisuje). Pokušaj pronevjere jest, jer je gornja mjera pet godina.", explanation: "Primjenjuje se pravilo iz čl. 34. st. 1.: pokušaj je kažnjiv kad je moguća kazna zatvora od pet godina ili teža, ili kad zakon izričito propisuje. Krađa je izričita iznimka (čl. 228. st. 5.)." },
    { id: "xkc20a", question: "U kojim se okvirima kreće kazna zatvora, a u kojima dugotrajni zatvor (čl. 44. i 46.)?", answer: "Zatvor: od tri mjeseca do dvadeset godina. Dugotrajni zatvor: od 21 do 40 godina (iznimno 50 u stjecaju); ne smije se izreći osobi mlađoj od 18 godina.", explanation: "Pamti se kao dva uzastopna raspona (3 mjeseca do 20, pa 21 do 40). Kazna zatvora do šest mjeseci je iznimna (čl. 45.)." }
  ],
  quiz: [
    { id: "xkq01a", question: "A je zatečen pri krađi u trgovini te odgurne zaštitara i prijeti mu da će ga udariti kako bi odnio robu. Koje je djelo ostvareno?", options: ["Krađa iz čl. 228. st. 1.","Razbojnička krađa (čl. 231.)","Razbojništvo iz čl. 230. st. 1.","Teška krađa iz čl. 229. st. 1."], correct: 1 },
    { id: "xkq02a", question: "Blagajnica u trgovini zadržava novac koji je naplatila od kupaca i koji joj je povjeren na radu. Koje je djelo ostvareno?", options: ["Utaja (čl. 232.)","Krađa (čl. 228.)","Zlouporaba povjerenja (čl. 240.)","Pronevjera (čl. 233.)"], correct: 3 },
    { id: "xkq03a", question: "A na klupi pronađe tuđi novčanik i potroši novac. Koje djelo čini i kolika mu je gornja mjera kazne?", options: ["Utaja, zatvor do dvije godine","Krađa, zatvor do tri godine","Pronevjera, zatvor do pet godina","Utaja, zatvor do tri godine"], correct: 0 },
    { id: "xkq04a", question: "Koja je kazna propisana ako je razbojništvom prouzročena smrt osobe (čl. 230. st. 3.)?", options: ["Zatvor od tri do dvanaest godina","Zatvor od pet do petnaest godina","Dugotrajni zatvor","Zatvor najmanje pet godina"], correct: 3 },
    { id: "xkq05a", question: "A drugome, koji ga je dugo zlostavljao, odgovori ubojstvom u stanju jake razdraženosti u koje je doveden bez svoje krivnje. Koje djelo?", options: ["Ubojstvo (čl. 110.)","Teško ubojstvo (čl. 111.)","Usmrćenje (čl. 112. st. 1.)","Prouzročenje smrti iz nehaja (čl. 113.)"], correct: 2 },
    { id: "xkq06a", question: "A ubije djedu radi nasljedstva, iz koristoljublja. Koje je djelo ostvareno i koji je rok zastare progona?", options: ["Ubojstvo, zastara 25 godina","Usmrćenje, zastara 20 godina","Teško ubojstvo, bez zastare","Teško ubojstvo, zastara 40 godina"], correct: 2 },
    { id: "xkq07a", question: "Vozač prolazi kroz crveno računajući da nitko neće prelaziti cestu, ali pri tome usmrti pješaka. Koja je krivnja i koje djelo?", options: ["Svjesni nehaj, smrt iz nehaja","Neizravna namjera, ubojstvo","Nesvjesni nehaj, usmrćenje","Izravna namjera, teško ubojstvo"], correct: 0 },
    { id: "xkq08a", question: "Vozač prelazi punu crtu sa sviješću da može usmrtiti suvozača te kaže: „Neka bude što bude.“ Suvozač pogine. Koji oblik krivnje?", options: ["Svjesni nehaj","Nesvjesni nehaj","Neizravna namjera","Izravna namjera (čl. 28. st. 2.)"], correct: 2 },
    { id: "xkq09a", question: "A pri bijegu iz požara razbije tuđi prozor. Koji se institut primjenjuje za isključenje protupravnosti?", options: ["Krajnja nužda (čl. 22. st. 1.)","Nužna obrana (čl. 21.)","Beznačajno djelo (čl. 33.)","Dobrovoljni odustanak (čl. 35.)"], correct: 0 },
    { id: "xkq10a", question: "A prekorači granice nužne obrane jer ga je napad bacio u ispričivu jaku prepast. Koja je posljedica?", options: ["Kažnjava se kao za ubojstvo","Može se blaže kazniti, ali je kriv","Nije kriv","Protupravnost nije isključena, kazna se mora ublažiti"], correct: 2 },
    { id: "xkq11a", question: "A je potpalio tuđu štalu, ali je sam ugasio vatru prije nastupanja štete. Koji institut dolazi u obzir?", options: ["Prividni stjecaj kaznenih djela","Beznačajno djelo iz čl. 33.","Krajnja nužda iz čl. 22.","Dobrovoljni odustanak (čl. 35.)"], correct: 3 },
    { id: "xkq12a", question: "A dade B-u ključ od lokala znajući da će B u njega provaliti, ali sam ne sudjeluje u provali. Koji je oblik sudjelovanja?", options: ["Pomaganje (čl. 38.)","Poticanje (čl. 37.)","Supočiniteljstvo (čl. 36. st. 2.)","Posredno počiniteljstvo (čl. 36. st. 1.)"], correct: 0 },
    { id: "xkq13a", question: "A nagovori B-a da počini krađu, ali B ne poduzme ništa. Kako se A kažnjava?", options: ["Ne kažnjava se","Kao da je sam počinio krađu","Kao za pokušaj krađe","Kao pomagač, uz obvezno ublažavanje"], correct: 2 },
    { id: "xkq14a", question: "Koji je rok zastare kaznenog progona za razbojništvo iz čl. 230. st. 1. (zatvor od 1 do 10 godina)?", options: ["25 godina","15 godina","10 godina","20 godina"], correct: 3 },
    { id: "xkq15a", question: "Pokušaj kojeg od navedenih djela je kažnjiv na temelju općeg pravila čl. 34. st. 1., bez izričite odredbe?", options: ["Pronevjera iz čl. 233. st. 1.","Utaja iz čl. 232. st. 1.","Oštećenje tuđe stvari iz čl. 235. st. 1.","Neovlaštena uporaba iz čl. 234. st. 1."], correct: 0 },
    { id: "xkq16a", question: "A okrutno ubije žrtvu i time ostvari obilježja ubojstva i teškog ubojstva. Kako se rješava taj odnos?", options: ["Prividni stjecaj, osuda samo za teško ubojstvo","Pravi stjecaj, jedinstvena kazna za oba djela","Produljeno kazneno djelo, kazna povišena za polovicu","Osuda samo za ubojstvo kao osnovni oblik"], correct: 0 },
    { id: "xkq17a", question: "Koji je raspon kazne dugotrajnog zatvora prema čl. 46.?", options: ["Od 10 do 30 godina","Od 20 do 40 godina","Od 21 do 40 godina","Od 21 do 50 godina"], correct: 2 }
  ],
  fillBlanks: [
    { id: "xkf01a", sentence: "Razbojništvo se čini uporabom sile ili prijetnjom da će se izravno napasti na život ili _______.", answer: "tijelo", hint: "Drugi napadnuti objekt uz život" },
    { id: "xkf02a", sentence: "Pronevjera se odnosi na stvar ili imovinsko pravo koji su počinitelju povjereni _______.", answer: "na radu", hint: "Okolnost povjeravanja koja razlikuje pronevjeru od utaje" },
    { id: "xkf03a", sentence: "Teško ubojstvo kažnjava se zatvorom od najmanje deset godina ili kaznom _______ zatvora.", answer: "dugotrajnog", hint: "Najteža vrsta kazne u KZ-u" },
    { id: "xkf04a", sentence: "Kod neizravne namjere počinitelj je svjestan da može ostvariti obilježja djela i na to _______.", answer: "pristaje", hint: "Voljni element koji je razlikuje od svjesnog nehaja" },
    { id: "xkf05a", sentence: "Kazneni progon zastarijeva nakon _______ godina za djela za koja se može izreći zatvor dulji od pet godina.", answer: "20", hint: "Čl. 81. st. 1." },
    { id: "xkf06a", sentence: "Počinitelj koji je dobrovoljno prekinuo započeto počinjenje djela može se _______ kazne.", answer: "osloboditi", hint: "Fakultativna posljedica odustanka" },
    { id: "xkf07a", sentence: "Jedinstvena kazna kod stjecaja ne smije doseći _______ pojedinačnih kazni.", answer: "zbir", hint: "Gornja granica jedinstvene kazne (čl. 51. st. 2.)" },
    { id: "xkf08a", sentence: "Uvjetna osuda može se izreći kad je izrečen zatvor u trajanju do _______ godine.", answer: "jedne", hint: "Čl. 56. st. 2." }
  ],
  learn: {
    id: "xklrn1",
    title: "Ispitna pitanja kroz cijelo gradivo: razgraničenja, slučajevi, tablice",
    content: `<h3>Kako se kazneno pravo pita na ispitu</h3>
<p>Na ispitu se rijetko traži pamćenje jednog članka. Češće se traži <strong>razgraničenje</strong> dvaju sličnih pojmova ili <strong>kratki slučaj</strong> („A je ...; koje je djelo i koji se institut primjenjuje?“). Ova lekcija povezuje gradivo: za svaki par pojmova daje kriterij po kojem se razlikuju, a na kraju su pregledne tablice kazni i rokova. Svi su brojevi provjereni prema Kaznenom zakonu (pročišćeni tekst do NN 136/25).</p>

<h3>1. Imovinska djela: što ih razlikuje</h3>
<p>Pitanje koje se postavlja redom: <em>oduzima li se stvar? Postoji li sila? Je li stvar već kod počinitelja? Na temelju čega mu je povjerena?</em></p>
<table>
<thead><tr><th>Djelo</th><th>Bitno obilježje</th><th>Osnovna kazna</th></tr></thead>
<tbody>
<tr><td><strong>Krađa</strong> (čl. 228.)</td><td>oduzimanje tuđe pokretne stvari s ciljem protupravnog prisvajanja</td><td>do 3 godine</td></tr>
<tr><td><strong>Teška krađa</strong> (čl. 229.)</td><td>krađa počinjena na jedan od devet nabrojenih načina (provala, oružje, službena osoba i dr.)</td><td>6 mjeseci do 5 godina</td></tr>
<tr><td><strong>Razbojništvo</strong> (čl. 230.)</td><td>oduzimanje stvari silom ili prijetnjom izravnim napadom na život ili tijelo</td><td>1 do 10 godina</td></tr>
<tr><td><strong>Razbojnička krađa</strong> (čl. 231.)</td><td>zatečen pri krađi, sila ili prijetnja radi zadržavanja stvari</td><td>1 do 10 godina</td></tr>
<tr><td><strong>Utaja</strong> (čl. 232.)</td><td>prisvajanje povjerene (st. 1.) ili nađene stvari (st. 2.); nema oduzimanja</td><td>do 3 godine; nađena do 2</td></tr>
<tr><td><strong>Pronevjera</strong> (čl. 233.)</td><td>prisvajanje stvari povjerene na radu</td><td>6 mjeseci do 5 godina</td></tr>
<tr><td><strong>Neovlaštena uporaba</strong> (čl. 234.)</td><td>oduzimanje radi privremene uporabe, bez cilja prisvajanja</td><td>do 1 godine; vozilo do 3</td></tr>
<tr><td><strong>Prijevara</strong> (čl. 236.)</td><td>zabluda žrtve koja sama raspolaže imovinom na štetu</td><td>6 mjeseci do 5 godina</td></tr>
</tbody></table>
<ul>
<li><strong>Razbojništvo i razbojnička krađa</strong> imaju iste kazne (1 do 10; uz znatnu korist ili oružje 3 do 12; uz smrt najmanje 5 godina). Razlika je samo u redoslijedu: kod razbojništva je sila <em>sredstvo oduzimanja</em>, kod razbojničke krađe se sila upotrebljava <em>nakon što je krađa počela</em>, radi zadržavanja stvari.</li>
<li><strong>Krađa prema razbojništvu</strong> je u odnosu specijalnosti: razbojništvo sadrži sva obilježja krađe, pa se počinitelju sudi samo za razbojništvo.</li>
<li><strong>Vrijednosni pragovi</strong> (čl. 87. st. 29.–30.): mala vrijednost do 132,72 eura, velika vrijednost preko 7963,37 eura. Mala vrijednost uz cilj takve koristi ublažava, velika pooštrava (krađa velike vrijednosti: 6 mjeseci do 5 godina).</li>
<li><strong>Pokušaj:</strong> krađa je izričita iznimka (čl. 228. st. 5.). Pokušaj osnovne utaje nije kažnjiv jer je gornja mjera tri godine, a zakon ga ne propisuje. Pokušaj pronevjere je kažnjiv jer se može izreći zatvor od pet godina.</li>
</ul>

<h3>2. Djela protiv života: stupnjevi ubojstva</h3>
<table>
<thead><tr><th>Djelo</th><th>Obilježje</th><th>Kazna</th></tr></thead>
<tbody>
<tr><td><strong>Ubojstvo</strong> (čl. 110.)</td><td>namjerno lišenje života</td><td>najmanje 5 godina</td></tr>
<tr><td><strong>Teško ubojstvo</strong> (čl. 111.)</td><td>okrutno ili podmuklo, ranjiva ili bliska osoba, koristoljublje i drugi niski motivi, prikrivanje drugog djela, službena osoba</td><td>najmanje 10 godina ili dugotrajni zatvor</td></tr>
<tr><td><strong>Usmrćenje</strong> (čl. 112.)</td><td>provociran bez svoje krivnje (st. 1.); majka (st. 2.); na zahtjev iz suosjećanja (st. 3.)</td><td>1 do 10; 6 mj. do 5; do 3 godine</td></tr>
<tr><td><strong>Prouzročenje smrti iz nehaja</strong> (čl. 113.)</td><td>smrt iz nehaja</td><td>6 mjeseci do 5 godina</td></tr>
</tbody></table>
<ul>
<li>Teško ubojstvo i usmrćenje su u prividnom stjecaju s ubojstvom: osuđuje se samo za specijalno (kvalificirano ili privilegirano) djelo.</li>
<li>Posljedica je ista kod ubojstva i nehajnog prouzročenja smrti. Razlika je <strong>samo u krivnji</strong>: namjera (izravna ili neizravna) nasuprot nehaju.</li>
</ul>

<h3>3. Krivnja: namjera i nehaj</h3>
<table>
<thead><tr><th>Oblik</th><th>Svijest</th><th>Volja</th></tr></thead>
<tbody>
<tr><td>Izravna namjera (čl. 28. st. 2.)</td><td>svjestan obilježja</td><td>hoće ili je siguran u ostvarenje</td></tr>
<tr><td>Neizravna namjera (čl. 28. st. 3.)</td><td>svjestan da može ostvariti</td><td>pristaje</td></tr>
<tr><td>Svjesni nehaj (čl. 29. st. 2.)</td><td>svjestan da može ostvariti</td><td>lakomisleno drži da se neće dogoditi ili da će spriječiti</td></tr>
<tr><td>Nesvjesni nehaj (čl. 29. st. 3.)</td><td>nije svjestan, a bio je dužan i mogao biti</td><td>-</td></tr>
</tbody></table>
<p>Neizravna namjera i svjesni nehaj <strong>imaju istu svijest</strong>, razlikuju se samo po volji. Kažnjivost: namjera uvijek, nehaj samo ako je izričito propisan (čl. 27. st. 1.).</p>

<h3>4. Nužna obrana, krajnja nužda i prekoračenje</h3>
<ul>
<li><strong>Nužna obrana</strong> (čl. 21.): odbija se istodobni ili izravno predstojeći <em>protupravni napad</em>. Obrana mora biti prijeko potrebna, a razmjernost zala se ne traži.</li>
<li><strong>Krajnja nužda</strong> (čl. 22.): opasnost može dolaziti iz bilo kojeg izvora (požar, životinja, prirodna sila); isključuje protupravnost kad je učinjeno zlo manje od prijetećeg. Uz neskrivljenu opasnost može isključiti i krivnju.</li>
<li><strong>Prekoračenje nužne obrane:</strong> može se blaže kazniti; nije kriv tko prekorači zbog ispričive jake prepasti prouzročene napadom (čl. 21. st. 3.–4.).</li>
</ul>
<p>Savjet za slučajeve: ako je izvor opasnosti ljudski protupravni napad, počni od nužne obrane; ako je opasnost od požara, bolesti ili slično, to je krajnja nužda.</p>

<h3>5. Pokušaj, odustanak i sudjelovanje</h3>
<ul>
<li><strong>Pokušaj</strong> (čl. 34.): radnja koja prostorno i vremenski neposredno prethodi ostvarenju bića. Kažnjiv je ako se može izreći zatvor od pet godina ili teži ili ako zakon izričito propisuje; može se blaže kazniti.</li>
<li><strong>Dobrovoljni odustanak</strong> (čl. 35.): počinitelj dobrovoljno prekine započeto djelo iako ga je mogao dovršiti ili nakon dovršetka radnje spriječi posljedicu; može se osloboditi kazne. Vrijedi i za supočinitelja i sudionika.</li>
<li><strong>Supočiniteljstvo</strong> (čl. 36. st. 2.): zajednička odluka i bitan doprinos svakoga; svaki odgovara kao počinitelj.</li>
<li><strong>Poticanje</strong> (čl. 37.): s namjerom se kod drugoga izaziva odluka; kaznit će se kao da je sam počinio. Ako potaknuto djelo ne bude ni pokušano, a pokušaj je kažnjiv, poticatelj se kažnjava kao za pokušaj.</li>
<li><strong>Pomaganje</strong> (čl. 38.): s namjerom se olakšava tuđe počinjenje; kaznit će se kao počinitelj, a može se i blaže.</li>
<li>Osoba koja i potiče i pomaže odgovara samo za poticanje (teži oblik isključuje lakši), a ona koja se potom pridruži kao počinitelj, samo za počiniteljstvo.</li>
</ul>

<h3>6. Stjecaj: tri slučaja</h3>
<table>
<thead><tr><th>Pojam</th><th>Obilježje</th><th>Posljedica</th></tr></thead>
<tbody>
<tr><td>Pravi stjecaj (čl. 51.)</td><td>više djela, istodobno suđenje</td><td>kazna za svako, pa jedinstvena kazna: povišenje najviše pojedinačne, manja od zbira</td></tr>
<tr><td>Prividni stjecaj</td><td>obilježja više djela, ali nepravo iscrpljeno u jednom (specijalnost, supsidijarnost, konsumpcija)</td><td>osuda samo za jedno djelo</td></tr>
<tr><td>Produljeno djelo (čl. 52.)</td><td>više odvojenih radnji istog ili istovrsnih djela, jedinstvena cjelina</td><td>jedno djelo, gornja mjera kazne povišena za polovicu</td></tr>
</tbody></table>
<p>Produljeno ne može biti djelo protiv života, tijela, spolne ili druge slobode osobe.</p>

<h3>7. Tablica: zastara kaznenog progona (čl. 81. st. 1.)</h3>
<table>
<thead><tr><th>Zakonom propisana kazna (može se izreći)</th><th>Zastara progona</th><th>Primjer</th></tr></thead>
<tbody>
<tr><td>dugotrajni zatvor ili zatvor dulji od 15 godina</td><td>40 godina</td><td>djela s kaznom dugotrajnog zatvora (kad ne spadaju u nezastarjiva)</td></tr>
<tr><td>zatvor dulji od 10 godina</td><td>25 godina</td><td>razbojništvo uz oružje (3 do 12)</td></tr>
<tr><td>zatvor dulji od 5 godina</td><td>20 godina</td><td>razbojništvo (1 do 10); ubojstvo uz najmanje 5</td></tr>
<tr><td>zatvor dulji od 3 godine</td><td>15 godina</td><td>teška krađa, prijevara, pronevjera (do 5)</td></tr>
<tr><td>zatvor dulji od 1 godine</td><td>10 godina</td><td>krađa, utaja (do 3)</td></tr>
<tr><td>ostala djela</td><td>6 godina</td><td>neovlaštena uporaba (do 1)</td></tr>
</tbody></table>
<ul>
<li>Rok se određuje prema <strong>propisanoj</strong> gornjoj mjeri kazne za djelo.</li>
<li>Prvostupanjska presuda donesena prije isteka roka produljuje zastaru za dvije godine (st. 3.).</li>
<li><strong>Ne zastarijeva</strong> progon (ni izvršenje kazne) za genocid, zločin agresije, zločin protiv čovječnosti, ratni zločin, terorizam, trgovanje ljudima, teško ubojstvo, teško ubojstvo ženske osobe, teška djela spolnog zlostavljanja djeteta i druga nabrojena djela (čl. 81. st. 2., čl. 83. st. 2.).</li>
<li><strong>Zastara izvršenja kazne</strong> (čl. 83.) ima iste brojke, ali se računa od pravomoćnosti presude i prema <em>izrečenoj</em> kazni: 40, 25, 20, 15, 10, a 6 godina za kazne do jedne godine i novčanu kaznu.</li>
</ul>

<h3>8. Tablica: raspon kazni i uvjetna osuda</h3>
<table>
<thead><tr><th>Sankcija</th><th>Raspon</th><th>Članak</th></tr></thead>
<tbody>
<tr><td>Kazna zatvora</td><td>3 mjeseca do 20 godina</td><td>čl. 44.</td></tr>
<tr><td>Kazna dugotrajnog zatvora</td><td>21 do 40 godina (iznimno 50 u stjecaju); ne za mlađe od 18</td><td>čl. 46.</td></tr>
<tr><td>Jedinstvena kazna za stjecaj</td><td>povišenje najviše pojedinačne, manje od zbira</td><td>čl. 51.</td></tr>
<tr><td>Uvjetna osuda</td><td>zatvor do 1 godine ili novčana kazna; provjeravanje 1 do 5 godina</td><td>čl. 56.</td></tr>
<tr><td>Djelomična uvjetna osuda</td><td>zatvor veći od 1, a manji od 3 godine; neuvjetovani dio najmanje 6 mjeseci, najviše polovina</td><td>čl. 57.</td></tr>
</tbody></table>
<p>Kazna zatvora do šest mjeseci je iznimna: izriče se samo ako novčana kazna, rad za opće dobro ili uvjetna osuda ne bi postigli svrhu (čl. 45.).</p>

<h3>Kako riješiti kratki slučaj</h3>
<ul>
<li>Odredi <strong>radnju i objekt</strong> (oduzimanje, prisvajanje, sila, lišenje života) i pronađi odgovarajuće biće.</li>
<li>Utvrdi <strong>oblik krivnje</strong> (namjera ili nehaj; voljni element).</li>
<li>Provjeri <strong>isključenje protupravnosti ili krivnje</strong> (nužna obrana, krajnja nužda, zablude).</li>
<li>Utvrdi <strong>fazu</strong> (pokušaj, odustanak) i <strong>oblik sudjelovanja</strong>.</li>
<li>Na kraju riješi <strong>stjecaj</strong> te po potrebi odredi <strong>kaznu i zastaru</strong>.</li>
</ul>`
  }
};

const kpPfriFinal = Object.assign(
    {},
    (typeof window !== 'undefined' && window.kpPfriM1) ? window.kpPfriM1 : {},
    (typeof window !== 'undefined' && window.kpPfriM2) ? window.kpPfriM2 : {},
    { examPractice: kpPfriFinalExamPractice }
  );

if (typeof window !== 'undefined') { window.kpPfriFinal = kpPfriFinal; }
