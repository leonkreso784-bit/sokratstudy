// Međunarodno pravo (PFRI) — Gradivo završnog ispita
// Granica iz izvedbenog plana 2026./27.: tematske cjeline 6–10 (organizacije, pojedinac, objekti, sporovi, oružani sukobi).
// Plan i izvori: docs/subjects/INTERNATIONAL_LAW_PLAN.md

const mpPfriM2 = {
  medjunarodneOrganizacije: {
    id: "mpb01cat",
    name: "Međunarodne organizacije: pojam, podjela, subjektivitet, preteče",
    icon: "fa-sitemap",
    color: "#4338ca",
    flashcards: [
      {"id":"mpb01c01","question":"Što su međunarodne organizacije?","answer":"Institucionalizirani i trajni oblik suradnje država članica radi ostvarenja zajedničkih ciljeva.","explanation":"Djeluju preko vlastitih tijela, a temelje se na međunarodnom ugovoru."},
      {"id":"mpb01c02","question":"Na čemu se temelji međunarodna organizacija?","answer":"Na međunarodnom ugovoru, svojevrsnom ustavu organizacije.","explanation":"To je ugovor „kao i svaki drugi“ (prava i obveze stranaka), ali uređuje ciljeve, nadležnost, financiranje i odlučivanje."},
      {"id":"mpb01c03","question":"Koje vrste tijela imaju međunarodne organizacije?","answer":"Administrativna (tajništvo), politička (npr. Vijeće sigurnosti) i plenarna (npr. Opća skupština).","explanation":"Organizacija je zastupljena preko svojih tijela."},
      {"id":"mpb01c04","question":"Kako se organizacije dijele prema članstvu?","answer":"Na vladine (međudržavne), kojima su članice samo države, i nevladine, kojima su članovi pojedinci, udruge ili nacionalna društva.","explanation":"Samo međuvladine organizacije mogu biti subjekti međunarodnog prava."},
      {"id":"mpb01c05","question":"Mogu li nevladine organizacije biti subjekti međunarodnog prava?","answer":"U pravilu ne; subjekti mogu biti samo međuvladine organizacije.","explanation":"Nevladine osnivaju pojedinci ili udruge, a ne države."},
      {"id":"mpb01c06","question":"Što su opće, a što specijalizirane organizacije?","answer":"Opće nisu usko specijalizirane (politika, gospodarstvo, rješavanje sporova); specijalizirane imaju užu nadležnost.","explanation":"Primjeri općih: Liga naroda, UN, Vijeće Europe. Specijaliziranih: MMF, ILO, UNESCO."},
      {"id":"mpb01c07","question":"Što su univerzalne organizacije?","answer":"One koje žele okupiti sve države svijeta, npr. UN i sve njegove specijalizirane ustanove.","explanation":"Cilj je obuhvat svih država, neovisno o regiji."},
      {"id":"mpb01c08","question":"Što su regionalne organizacije?","answer":"Otvorene su za pristup državama određene regije, npr. Vijeće Europe, Organizacija američkih država.","explanation":"Skripta uz to navodi i NATO te OESS."},
      {"id":"mpb01c09","question":"Što su organizacije posebno zainteresiranih država?","answer":"Zatvorene su po karakteru, ali okupljaju države iz cijelog svijeta, npr. OPEC i Međunarodna organizacija za kavu.","explanation":"Članstvo ovisi o zajedničkom interesu, ne o regiji."},
      {"id":"mpb01c10","question":"Po čemu se razlikuju deliberativne i supranacionalne organizacije?","answer":"Deliberativne koordiniraju suradnju i donose neobvezujuće preporuke; supranacionalne donose neposredno primjenjive obvezujuće odluke.","explanation":"Kriterij je domašaj odluka i stupanj ovlasti organizacije."},
      {"id":"mpb01c11","question":"Što je utvrdilo savjetodavno mišljenje Međunarodnog suda iz 1949.?","answer":"Da UN, kao međunarodna organizacija, ima međunarodnu osobnost.","explanation":"Mišljenje je dano o naknadi štete za dužnosnike UN-a postradale u Palestini."},
      {"id":"mpb01c12","question":"Što znači načelo specijalnosti organizacija?","answer":"Organizacije nemaju opću nadležnost; njihove su ovlasti ograničene ciljevima zbog kojih su osnovane.","explanation":"Razlikuju se od država, čiji je subjektivitet opći."},
      {"id":"mpb01c13","question":"Što propisuje čl. 104. Povelje UN-a?","answer":"UN na području svake članice uživa pravnu sposobnost potrebnu za vršenje funkcija i postizanje ciljeva.","explanation":"Povelja time potvrđuje pravnu sposobnost organizacije u državama članicama."},
      {"id":"mpb01c14","question":"Što je 1977. dodatno potvrdilo objektivnu osobnost organizacija?","answer":"Bečka konvencija o predstavljanju država u odnosima s univerzalnim međunarodnim organizacijama.","explanation":"Priznaje aktivno i pasivno pravo poslanstva organizacija."},
      {"id":"mpb01c15","question":"Koji su izvori privilegija i imuniteta organizacija?","answer":"Ugovori-ustavi organizacija, sporazumi sa zemljom domaćinom i konvencije između organizacije i država članica.","explanation":"Temelj su isključivo ugovorni propisi."},
      {"id":"mpb01c16","question":"Što su Konvencije o privilegijama i imunitetima iz 1946. i 1947.?","answer":"Konvencije o privilegijama i imunitetima UN-a (1946.) i njegovih specijaliziranih ustanova (1947.).","explanation":"Uređuju npr. nepovredivost prostorija i arhiva, slobodu općenja i putne isprave."},
      {"id":"mpb01c17","question":"Kakvi su imuniteti službenika međunarodnih organizacija?","answer":"Uži su od diplomatskih i služe neovisnosti i nepristranosti; puni diplomatski imunitet imaju samo glavni tajnik i njegovi pomoćnici.","explanation":"Službenici UN-a ne traže niti primaju upute nijedne vlade; imunitet ukida glavni tajnik."},
      {"id":"mpb01c18","question":"Što je bila Sveta alijansa?","answer":"Savez stvoren 1815. na Bečkom kongresu radi očuvanja statusa quo, i oružanom silom.","explanation":"Nije imala poseban organizacijski oblik; intervenirala je u Napulju 1821. i Francuskoj 1822."},
      {"id":"mpb01c19","question":"Tko su bile članice Svete alijanse?","answer":"Austrija, Britanija, Prusija i Rusija, a od 1818. i Francuska.","explanation":"Bila je preteča suvremenih organizacija, ali bez stalnih tijela."},
      {"id":"mpb01c20","question":"Što je bila Liga naroda?","answer":"Prva univerzalna međunarodna organizacija za očuvanje mira, stvorena Versailleskim mirovnim ugovorom 1919.","explanation":"Sjedište joj je bilo u Ženevi; djelovala je od 1920. do 1939., a formalno prestala 1946."},
      {"id":"mpb01c21","question":"Koja su tijela imala Liga naroda?","answer":"Skupštinu delegata (sve članice), Vijeće (stalne i nestalne članice) i Tajništvo.","explanation":"U Vijeću su bile Francuska, Britanija, Italija i Japan, kasnije Njemačka i SSSR."},
      {"id":"mpb01c22","question":"Kako je Liga naroda štitila mir?","answer":"Rat je načelno bio zabranjen, ali zabrana nije bila potpuna; uz to je postojalo obvezno mirenje.","explanation":"Nepotpunost zabrane rata jedna je od slabosti sustava Lige."}
    ],
    quiz: [
      {"id":"mpb01q01","question":"Samo koje organizacije mogu biti subjekti međunarodnog prava?","options":["nevladine organizacije","međuvladine organizacije","organizacije nacionalnih društava","udruge pojedinaca"],"correct":1},
      {"id":"mpb01q02","question":"Prema opsegu nadležnosti Međunarodna organizacija rada (ILO) pripada:","options":["općim organizacijama","supranacionalnim organizacijama","regionalnim organizacijama","specijaliziranim organizacijama"],"correct":3},
      {"id":"mpb01q03","question":"OPEC je primjer:","options":["organizacije zainteresiranih država","univerzalne međuvladine organizacije","regionalne organizacije Europe","nevladine organizacije pojedinaca"],"correct":0},
      {"id":"mpb01q04","question":"Organizacija koja donosi neposredno primjenjive obvezujuće odluke na području članica je:","options":["deliberativna","nevladina","supranacionalna","specijalizirana"],"correct":2},
      {"id":"mpb01q05","question":"Savjetodavno mišljenje Međunarodnog suda iz 1949. odnosilo se na:","options":["naknadu štete za postradale dužnosnike UN-a u Palestini","pravo veta stalnih članica Vijeća sigurnosti u glasovanju","isključenje države iz članstva UN-a zbog kršenja Povelje","imunitet sjedišta UN-a u New Yorku"],"correct":0},
      {"id":"mpb01q06","question":"Načelo specijalnosti znači da su ovlasti organizacije:","options":["jednake ovlastima država članica","određene odlukama njezinih članica","ograničene ciljevima organizacije","neograničene u okviru njezine regije"],"correct":2},
      {"id":"mpb01q07","question":"Pravnu sposobnost UN-a na području svake članice jamči:","options":["čl. 18. Povelje UN-a","čl. 27. Povelje UN-a","čl. 108. Povelje UN-a","čl. 104. Povelje UN-a"],"correct":3},
      {"id":"mpb01q08","question":"Puni diplomatski imunitet među službenicima UN-a uživaju:","options":["svi članovi Tajništva UN-a","svi predstavnici u Općoj skupštini","glavni tajnik i njegovi pomoćnici","svi suci Međunarodnog suda"],"correct":2},
      {"id":"mpb01q09","question":"Sporazum iz Lake Successa iz 1947. sklopljen je između:","options":["UN-a i Švicarske Konfederacije","UN-a i SAD-a","UN-a i specijaliziranih ustanova","Lige naroda i Francuske Republike"],"correct":1},
      {"id":"mpb01q10","question":"Sveta alijansa nastala je na:","options":["Versailleskoj mirovnoj konferenciji","konferenciji u San Franciscu","Moskovskoj konferenciji","Bečkom kongresu"],"correct":3},
      {"id":"mpb01q11","question":"Liga naroda osnovana je:","options":["Versailleskim ugovorom 1919.","Poveljom Ujedinjenih naroda 1945.","Bečkim kongresom iz godine 1815.","Jaltskom formulom iz godine 1945."],"correct":0},
      {"id":"mpb01q12","question":"Sjedište Lige naroda bilo je u:","options":["Haagu","New Yorku","Ženevi","Parizu"],"correct":2},
      {"id":"mpb01q13","question":"Univerzalne su organizacije one koje:","options":["su otvorene državama jedne regije","žele okupiti sve države svijeta","su zatvorene i specijalizirane za jednu granu gospodarstva","donose samo preporuke članicama"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpb01f01","sentence":"Temeljni akt međunarodne organizacije je međunarodni ugovor koji se zove i _______ organizacije.","answer":"ustav","hint":"Najviši akt države, u prenesenom smislu."},
      {"id":"mpb01f02","sentence":"Organizacije čiji su članovi isključivo države nazivamo _______ organizacijama.","answer":"međuvladinim","hint":"Pridjev; vlade među sobom."},
      {"id":"mpb01f03","sentence":"Organizacije koje donose neobvezujuće preporuke i koordiniraju suradnju članica su _______.","answer":"deliberativne","hint":"Pridjev od glagola „raspravljati“."},
      {"id":"mpb01f04","sentence":"Prema načelu _______ ovlasti organizacije ograničene su njezinim ciljevima.","answer":"specijalnosti","hint":"Suprotno općoj nadležnosti."},
      {"id":"mpb01f05","sentence":"Sveta alijansa stvorena je radi očuvanja statusa _______.","answer":"quo","hint":"Latinska zamjenica u izrazu za postojeće stanje."},
      {"id":"mpb01f06","sentence":"Liga naroda imala je sjedište u _______.","answer":"Ženevi","hint":"Švicarski grad."},
      {"id":"mpb01f07","sentence":"Liga naroda je formalno prestala postojati godine _______.","answer":"1946","hint":"Poslije Drugog svjetskog rata; znamenke."}
    ],
    learn: {
      id: "mpb01lrn",
      title: "Međunarodne organizacije: pojam, podjela, subjektivitet, preteče",
      content: `<h3>Pojam međunarodne organizacije</h3>
<p><strong>Međunarodne organizacije</strong> su <strong>institucionalizirani i trajni oblik suradnje država članica</strong> radi ostvarenja zajedničkih ciljeva. Za razliku od jednokratnih konferencija, imaju stalna tijela koja osiguravaju trajnost suradnje.</p>
<p>Organizacija djeluje preko svojih <strong>tijela</strong>. Skripta razlikuje tri vrste:</p>
<ul>
<li><strong>administrativna</strong> (tajništvo),</li>
<li><strong>politička</strong> (npr. Vijeće sigurnosti UN-a),</li>
<li><strong>plenarna</strong> (npr. Opća skupština UN-a, u kojoj sudjeluju sve članice).</li>
</ul>
<p>Organizacija se temelji na <strong>međunarodnom ugovoru</strong>, svojevrsnom <strong>ustavu</strong> organizacije. To je ugovor „kao i svaki drugi“, dakle izvor prava i obveza stranaka, ali je i <strong>temeljni akt</strong> organizacije. On određuje:</p>
<ul>
<li>ciljeve organizacije i njezinu nadležnost,</li>
<li>financiranje,</li>
<li>prava i obveze članica,</li>
<li>odnos glavnih tijela,</li>
<li>način donošenja odluka.</li>
</ul>

<h3>Podjela međunarodnih organizacija</h3>
<p>Skripta organizacije dijeli prema četiri kriterija.</p>
<table>
<thead><tr><th>Kriterij</th><th>Vrste</th><th>Obilježja i primjeri</th></tr></thead>
<tbody>
<tr><td>Članstvo</td><td>vladine (međuvladine, međudržavne)</td><td>osnovane od država i one su im jedini članovi; samo one mogu biti subjekti međunarodnog prava</td></tr>
<tr><td>Članstvo</td><td>nevladine</td><td>članovi su pojedinci, udruge ili nacionalna društva; nisu subjekt međunarodnog prava</td></tr>
<tr><td>Opseg nadležnosti</td><td>opće</td><td>nadležnost nije usko specijalizirana (politička, gospodarska i socijalna pitanja, rješavanje sporova); Liga naroda, UN, Vijeće Europe, Organizacija američkih država, Organizacija afričkog jedinstva</td></tr>
<tr><td>Opseg nadležnosti</td><td>specijalizirane</td><td>uža nadležnost; sve specijalizirane ustanove UN-a, npr. Međunarodni monetarni fond, Međunarodna organizacija rada, UNESCO, Međunarodna unija za telekomunikacije</td></tr>
<tr><td>Teritorij i članstvo</td><td>univerzalne</td><td>cilj im je okupiti sve države svijeta; UN i sve specijalizirane ustanove</td></tr>
<tr><td>Teritorij i članstvo</td><td>regionalne</td><td>otvorene za pristup državama određene regije; Vijeće Europe, Organizacija afričkog jedinstva, Organizacija američkih država (skripta navodi i NATO, OESS)</td></tr>
<tr><td>Teritorij i članstvo</td><td>organizacije posebno zainteresiranih država</td><td>zatvorenog karaktera, ali s državama iz cijelog svijeta; Organizacija država izvoznica petroleja (OPEC), Međunarodna organizacija za kavu (ICO)</td></tr>
<tr><td>Domašaj odluka i stupanj ovlasti</td><td>deliberativne</td><td>koordiniraju suradnju članica, donose neobvezujuće rezolucije i preporuke</td></tr>
<tr><td>Domašaj odluka i stupanj ovlasti</td><td>supranacionalne</td><td>tijela donose obvezujuće odluke, neposredno primjenjive na području članica</td></tr>
</tbody>
</table>
<p>Valja zapamtiti da je <strong>članstvo država</strong> uvjet subjektiviteta: samo međuvladine organizacije mogu biti subjekti međunarodnog prava.</p>

<h3>Subjektivitet međunarodnih organizacija</h3>
<p>Dugo vremena nije bilo jasnog stava o subjektivitetu organizacija. Danas su <strong>međuvladine međunarodne organizacije subjekti međunarodnog prava</strong>.</p>
<p>Presudno je bilo <strong>savjetodavno mišljenje Međunarodnog suda iz 1949.</strong> o naknadi štete za dužnosnike UN-a postradale u Palestini. Sud je utvrdio da <strong>UN ima međunarodnu osobnost</strong>.</p>
<p>Međunarodne organizacije ipak ne raspolažu općom nadležnošću, nego se ravnaju prema <strong>načelu specijalnosti</strong>: njihove su ovlasti ograničene ciljevima organizacije. To ih razlikuje od država.</p>
<p>Povelja UN-a u <strong>čl. 104.</strong> određuje da UN na području svake svoje članice uživa pravnu sposobnost potrebnu za vršenje funkcija i postizanje ciljeva.</p>
<p>Objektivna međunarodna osobnost dodatno je afirmirana <strong>Bečkom konvencijom o predstavljanju država u odnosima s univerzalnim međunarodnim organizacijama (1977.)</strong>, koja priznaje aktivno i pasivno pravo poslanstva.</p>

<h3>Privilegiji i imuniteti organizacija i njihovih djelatnika</h3>
<p>Temelj privilegija i imuniteta su <strong>ugovorni propisi</strong>. Skripta navodi tri skupine ugovora.</p>
<ol>
<li><strong>Ugovori-ustavi organizacija</strong>, npr. Povelja UN-a: UN na području svake članice uživa privilegije i imunitete potrebne za postizanje svojih ciljeva, a službenicima se priznaju imuniteti nužni za neovisno obavljanje funkcija povezanih s UN-om.</li>
<li><strong>Ugovori između organizacije i države domaćina</strong>, npr. <strong>Sporazum iz Lake Successa (1947.)</strong> između UN-a i SAD-a o sjedištu i pravnim odnosima UN-a: pravo UN-a na nekretnine sjedišta, sloboda komunikacija, slobodan dolazak predstavnika, nepovredivost.</li>
<li><strong>Konvencije sklopljene između organizacije i država članica</strong>: Konvencija o privilegijama i imunitetima UN-a (1946.) i Konvencija o privilegijama i imunitetima specijaliziranih ustanova UN-a (1947.).</li>
</ol>
<p>Sadržaj tih konvencija obuhvaća:</p>
<ul>
<li>nepovredivost prostorija i arhiva (izuzeće od pretresa, konfiskacije),</li>
<li>slobodu općenja (kurir, valiza, zabrana cenzure),</li>
<li>pravo izdavanja putnih isprava djelatnicima koje organizacija šalje u inozemstvo; članice takve isprave priznaju.</li>
</ul>
<h4>Imuniteti i privilegiji službenika</h4>
<p>Imuniteti službenika služe <strong>osiguranju neovisnosti i nepristranosti</strong> i <strong>uži su od diplomatskih</strong>. Glavni tajnik i osoblje UN-a neće tražiti ni primati upute bilo koje vlade ili druge vlasti izvan UN-a. <strong>Puni diplomatski imunitet</strong> uživaju samo glavni tajnik i njegovi pomoćnici. Imunitet ukida glavni tajnik (a kad je riječ o njemu samom, Vijeće sigurnosti).</p>

<h3>Preteče Ujedinjenih naroda</h3>
<h4>Sveta alijansa</h4>
<ul>
<li>Stvorena <strong>1815. na Bečkom kongresu</strong> radi očuvanja statusa quo, nerijetko i oružanom silom.</li>
<li>Intervencije u Napulju (1821.) i Francuskoj (1822.).</li>
<li>Članice: Austrija, Britanija, Prusija, Rusija, a kasnije (1818.) i Francuska.</li>
<li>Nije imala poseban organizacijski oblik.</li>
</ul>
<h4>Liga naroda</h4>
<ul>
<li>Stvorena <strong>Versailleskim mirovnim ugovorom 1919.</strong>, sjedište u <strong>Ženevi</strong>.</li>
<li><strong>Prva univerzalna međunarodna organizacija za očuvanje mira</strong>, s posebnim organizacijskim oblikom i tijelima.</li>
<li>Tijela: <strong>Skupština delegata</strong> (sve članice), <strong>Vijeće</strong> (Francuska, Britanija, Italija, Japan, kasnije Njemačka i SSSR uz nestalne članice) i <strong>Tajništvo</strong>.</li>
<li>Sustav očuvanja mira: rat je načelno bio zabranjen, ali <strong>zabrana nije bila potpuna</strong>; postojalo je obvezno mirenje.</li>
<li>Djelovala je od <strong>1920. do 1939.</strong>, a formalno je prestala <strong>1946.</strong></li>
</ul>
<p>Iskustvo Lige naroda, kao i Svete alijanse, prethodi stvaranju UN-a, o čemu govori sljedeća cjelina.</p>

<h3>Na ispitu se pita</h3>
<p>Ispitna se pitanja iz ovog područja uglavnom vežu uz sljedeće: pojam i podjelu organizacija, subjektivitet organizacija (mišljenje iz 1949.), privilegije i imunitete te preteče UN-a (Sveta alijansa, Liga naroda).</p>`
    }
  },

  unClanstvo: {
    id: "mpb02cat",
    name: "Ujedinjeni narodi: osnivanje, načela i članstvo",
    icon: "fa-earth-europe",
    color: "#0369a1",
    flashcards: [
      {"id":"mpb02c01","question":"Koji su koraci prethodili osnivanju UN-a?","answer":"Moskovska deklaracija (1943.), konferencija u Dumbarton Oaksu (1944.), Jaltska formula (1945.) i konferencija u San Franciscu (1945.).","explanation":"Redom: nužnost nove organizacije, skica tijela, način glasanja u Vijeću sigurnosti, usvajanje Povelje."},
      {"id":"mpb02c02","question":"Što je utvrdila Moskovska deklaracija 1943.?","answer":"Nužnost ustanovljenja nove međunarodne organizacije; potpisale su je Britanija, Kina, SAD i SSSR.","explanation":"Prvi korak prema osnivanju UN-a tijekom Drugog svjetskog rata."},
      {"id":"mpb02c03","question":"Što je Jaltska formula?","answer":"Usvojeni način glasanja u Vijeću sigurnosti (1945.).","explanation":"Odnosi se na odlučivanje uz suglasnost stalnih članica."},
      {"id":"mpb02c04","question":"Gdje i kad je donesena Povelja UN-a?","answer":"Na osnivačkoj konferenciji u San Franciscu 1945., na koju je pozvano 50 država plus Poljska.","explanation":"Prve su Povelju potpisale stalne članice Vijeća sigurnosti."},
      {"id":"mpb02c05","question":"Kada je Povelja stupila na snagu?","answer":"24. listopada 1945., što se slavi kao Dan UN-a.","explanation":"Danas UN ima 193 članice; posljednja primljena je Južni Sudan (2011.)."},
      {"id":"mpb02c06","question":"Koji je glavni cilj UN-a prema čl. 1. Povelje?","answer":"Održavati međunarodni mir i sigurnost, uključujući kolektivne mjere i mirno rješavanje sporova.","explanation":"Uz to: prijateljski odnosi među narodima, međunarodna suradnja i usklađivanje djelovanja naroda."},
      {"id":"mpb02c07","question":"Koje druge ciljeve UN ima uz očuvanje mira (čl. 1.)?","answer":"Prijateljski odnosi na temelju ravnopravnosti i samoodređenja naroda, međunarodna suradnja, razvoj prava čovjeka i usklađivanje djelovanja naroda.","explanation":"UN je zamišljen kao središte usklađivanja djelovanja naroda."},
      {"id":"mpb02c08","question":"Na kojem se načelu temelji UN prema čl. 2.?","answer":"Na načelu suverene jednakosti svih članica.","explanation":"Uz to: savjesno ispunjavanje obveza, mirno rješavanje sporova i zabrana prijetnje silom i uporabe sile."},
      {"id":"mpb02c09","question":"Što zabranjuje čl. 2. st. 4. Povelje?","answer":"Prijetnju silom ili uporabu sile protiv teritorijalne cjelovitosti ili političke neovisnosti bilo koje države.","explanation":"Zabrana je ograničena i na svaki drugi način protivan ciljevima UN-a."},
      {"id":"mpb02c10","question":"Koji propisi čine pravo UN-a kao organizacije?","answer":"Povelja i Statut Međunarodnog suda, poslovnici i odluke tijela, te običajno pravo nastalo u praksi tijela UN-a.","explanation":"Poslovnici i praksa nadopunjuju i mijenjaju pravo UN-a."},
      {"id":"mpb02c11","question":"Što znači čl. 103. Povelje?","answer":"Obveze iz Povelje imaju prednost pred svim drugim međunarodnim obvezama članica.","explanation":"Povelja prevladava u slučaju sukoba s drugim ugovorom."},
      {"id":"mpb02c12","question":"Tko može biti članica UN-a?","answer":"Samo države, i to miroljubive, sposobne i voljne izvršavati obveze iz Povelje.","explanation":"Razlikuju se izvorne (iskonske) i naknadno primljene članice."},
      {"id":"mpb02c13","question":"Tko su izvorne članice UN-a (čl. 3.)?","answer":"Države koje su sudjelovale na konferenciji u San Franciscu ili potpisale Deklaraciju UN iz 1942. te ratificirale Povelju.","explanation":"Ostale države primaju se naknadno prema čl. 4."},
      {"id":"mpb02c14","question":"Kako se prima nova članica (čl. 4.)?","answer":"Odlukom Opće skupštine na preporuku Vijeća sigurnosti.","explanation":"U stvarnosti odlučuje Vijeće sigurnosti, uz suglasnost svih stalnih članica, a Skupština potvrđuje."},
      {"id":"mpb02c15","question":"Što je velika suspenzija (čl. 5.)?","answer":"Gubitak članskih prava i povlastica države protiv koje je Vijeće sigurnosti poduzelo preventivnu ili prisilnu akciju.","explanation":"Odlučuje Opća skupština na preporuku Vijeća sigurnosti; Vijeće sigurnosti može prava vratiti."},
      {"id":"mpb02c16","question":"Što je mala suspenzija?","answer":"Gubitak prava glasa u Općoj skupštini zbog neplaćanja financijskih prinosa; država može i dalje raspravljati.","explanation":"Odredba čl. 19. Povelje."},
      {"id":"mpb02c17","question":"Tko i zašto može isključiti državu iz UN-a (čl. 6.)?","answer":"Opća skupština na preporuku Vijeća sigurnosti, zbog upornog kršenja načela Povelje.","explanation":"Do danas nije poduzeto; potrebna je 2/3 većina prisutnih i glasujućih (čl. 18.)."},
      {"id":"mpb02c18","question":"Može li se stalna članica Vijeća sigurnosti isključiti protiv svoje volje?","answer":"Ne, jer isključenje traži preporuku Vijeća sigurnosti, a stalna članica je može spriječiti vetom.","explanation":"To vrijedi za Kinu, Francusku, Rusiju, Ujedinjeno Kraljevstvo i SAD."},
      {"id":"mpb02c19","question":"Kako je uređeno istupanje iz UN-a?","answer":"Povelja o istupanju nema propisa; primjer je Indonezija koja je istupila 1965. i vratila se 1966.","explanation":"Istupanje stoga nije izričito uređeno Poveljom."},
      {"id":"mpb02c20","question":"Kako se mijenja Povelja (čl. 108.)?","answer":"Izmjene usvaja 2/3 članica Opće skupštine, a ratificira 2/3 članica UN-a, uključujući sve stalne članice Vijeća sigurnosti.","explanation":"Tako usvojena izmjena vrijedi za sve članice."},
      {"id":"mpb02c21","question":"Što propisuje čl. 109. Povelje?","answer":"Opća konferencija za reviziju Povelje: odlučuju 2/3 Opće skupštine i bilo kojih devet članica Vijeća sigurnosti.","explanation":"Izmjene koje konferencija preporuči stupaju na snagu istom ratifikacijom kao po čl. 108."},
      {"id":"mpb02c22","question":"Koje su dosadašnje formalne izmjene Povelje?","answer":"Prva 1963. (čl. 23., 27. i 61.), druga 1965. (čl. 109.) i treća 1971. (čl. 61.).","explanation":"Prva izmjena povećala je broj članica Vijeća sigurnosti i Ekonomskog i socijalnog vijeća. Skripta za drugu i treću navodi čl. 109., a službeni tekst Povelje čl. 61. za izmjenu iz 1971."}
    ],
    quiz: [
      {"id":"mpb02q01","question":"Odluku o primanju nove članice u UN donosi:","options":["Vijeće sigurnosti samostalno, bez ostalih tijela","Opća skupština na preporuku Vijeća sigurnosti","Međunarodni sud na zahtjev dotične države","glavni tajnik uz suglasnost većine članica"],"correct":1},
      {"id":"mpb02q02","question":"Isključenje članice iz UN-a može pokrenuti:","options":["Opća skupština bez drugih tijela UN-a","glavni tajnik na zahtjev većine članica","Ekonomsko i socijalno vijeće UN-a","preporuka Vijeća sigurnosti"],"correct":3},
      {"id":"mpb02q03","question":"Razlog za isključenje iz UN-a (čl. 6.) je:","options":["neplaćanje financijskih prinosa UN-u","uporno kršenje načela Povelje","istupanje iz specijalizirane ustanove","izostanak iz rada Opće skupštine"],"correct":1},
      {"id":"mpb02q04","question":"Mala suspenzija znači gubitak:","options":["članstva u Vijeću sigurnosti na dvije godine","prava veta u Vijeću sigurnosti na jednu godinu","prava glasa u Općoj skupštini zbog neplaćanja","prava predlaganja kandidata za suce Suda"],"correct":2},
      {"id":"mpb02q05","question":"Stalna članica Vijeća sigurnosti ne može biti isključena protiv svoje volje jer:","options":["isključenje traži preporuku koju ona može spriječiti vetom","stalne članice nisu članice Opće skupštine pa ih se ne može isključiti","Povelja to izrijekom zabranjuje u odredbi o sastavu Vijeća sigurnosti","o isključenju odlučuje Međunarodni sud na zahtjev glavnog tajnika"],"correct":0},
      {"id":"mpb02q06","question":"Jaltska formula odnosi se na:","options":["pravo veta u Općoj skupštini UN-a","način glasanja u Vijeću sigurnosti","sastav i rad Starateljskog vijeća","sjedište Ujedinjenih naroda u New Yorku"],"correct":1},
      {"id":"mpb02q07","question":"Za stupanje izmjene Povelje na snagu traži se ratifikacija:","options":["svih članica Ujedinjenih naroda bez ikakve iznimke","većine članica Opće skupštine i Vijeća sigurnosti","dvije trećine članica i sve stalne članice Vijeća","dvije trećine članica bez obzira na stalne članice"],"correct":2},
      {"id":"mpb02q08","question":"Prva izmjena Povelje (1963.) odnosila se na:","options":["pravo istupanja članice iz organizacije UN-a","sjedište Međunarodnog suda u Haagu","način izbora glavnog tajnika UN-a","povećanje broja članova dvaju vijeća UN-a"],"correct":3},
      {"id":"mpb02q09","question":"Čl. 2. Povelje kao temelj Organizacije navodi načelo:","options":["suverene jednakosti svih članica","vodeće uloge velikih sila u svijetu","zajedničke obrane država članica","prvenstva regionalnih organizacija"],"correct":0},
      {"id":"mpb02q10","question":"Povelja UN-a stupila je na snagu:","options":["26. lipnja 1945. godine u San Franciscu","1. siječnja 1942. godine","24. listopada 1945. godine","11. svibnja 1949. godine"],"correct":2},
      {"id":"mpb02q11","question":"Izvorne članice UN-a su države koje su:","options":["osnovane tek nakon završetka Drugog svjetskog rata","bile na konferenciji u San Franciscu ili potpisale Deklaraciju UN","naknadno primljene odlukom Opće skupštine kao nove članice UN-a","prethodno bile članice Lige naroda sa sjedištem u Ženevi, u Švicarskoj"],"correct":1},
      {"id":"mpb02q12","question":"Primjer države koja je istupila iz UN-a i potom se vratila je:","options":["Argentina","Bangladeš","Indonezija","Jugoslavija"],"correct":2},
      {"id":"mpb02q13","question":"Čl. 103. Povelje određuje da u sukobu obveza prednost imaju:","options":["obveze iz svakog drugog sklopljenog ugovora","obveze prema regionalnim organizacijama","obveze koje proizlaze iz običajnog prava","obveze iz Povelje UN-a"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpb02f01","sentence":"Osnivačka konferencija UN-a održana je 1945. u _______.","answer":"San Franciscu","hint":"Američki grad na zapadnoj obali."},
      {"id":"mpb02f02","sentence":"O primanju nove članice u UN odlučuje _______ skupština na preporuku Vijeća sigurnosti.","answer":"Opća","hint":"Jedino plenarno tijelo UN-a."},
      {"id":"mpb02f03","sentence":"Prema čl. 4. Povelje, nova članica mora biti _______, dakle sklona miru.","answer":"miroljubiva","hint":"Pridjev ženskog roda; suprotno agresivnoj."},
      {"id":"mpb02f04","sentence":"Iz članstva se isključuje država koja je _______ kršila načela Povelje.","answer":"uporno","hint":"Prilog; ne samo jednom."},
      {"id":"mpb02f05","sentence":"Zbog neplaćanja financijskih prinosa država gubi pravo _______ u Općoj skupštini.","answer":"glasa","hint":"Imenica u genitivu; njime se odlučuje."},
      {"id":"mpb02f06","sentence":"Povelja ne sadrži propise o _______ iz UN-a; primjer je Indonezija 1965.","answer":"istupanju","hint":"Imenica u lokativu; suprotno pristupanju."},
      {"id":"mpb02f07","sentence":"Izmijenjeni tekst Povelje traži ratifikaciju dvije trećine članica, uključujući sve _______ članice Vijeća sigurnosti.","answer":"stalne","hint":"Pridjev; imaju pravo veta."},
      {"id":"mpb02f08","sentence":"Posljednja primljena članica UN-a, 2011., je _______ Sudan.","answer":"Južni","hint":"Pridjev uz državu u Africi."}
    ],
    learn: {
      id: "mpb02lrn",
      title: "Ujedinjeni narodi: osnivanje, načela i članstvo",
      content: `<h3>Osnivanje UN-a</h3>
<p>Ujedinjeni narodi nastali su u završnici Drugog svjetskog rata kao nasljednik Lige naroda. Put do osnivanja vodio je kroz nekoliko stupnjeva:</p>
<ul>
<li><strong>Moskovska deklaracija (1943.)</strong>: nužnost ustanovljenja nove međunarodne organizacije (Britanija, Kina, SAD, SSSR).</li>
<li><strong>Konferencija u Dumbarton Oaksu (1944.)</strong>: skica UN-a, utvrđeno osnivanje tijela (još bez Starateljskog vijeća).</li>
<li><strong>Jaltska formula (1945.)</strong>: usvojen način glasanja u Vijeću sigurnosti.</li>
<li><strong>Osnivačka konferencija u San Franciscu (1945.)</strong>: pozvano je 50 antifašističkih država plus Poljska. Povelju su prve potpisale stalne članice Vijeća sigurnosti.</li>
</ul>
<p>Povelja je stupila na snagu <strong>24. listopada 1945.</strong>, što se slavi kao <strong>Dan UN-a</strong>. Danas UN ima <strong>193 članice</strong>; posljednja primljena je Južni Sudan (2011.).</p>

<h3>Ciljevi UN-a (čl. 1. Povelje)</h3>
<ul>
<li><strong>Održavati međunarodni mir i sigurnost</strong>: poduzimati učinkovite kolektivne mjere za sprečavanje prijetnji miru i suzbijanje agresije te mirnim sredstvima rješavati sporove ili situacije koje bi mogle dovesti do narušenja mira.</li>
<li><strong>Razvijati prijateljske odnose među narodima</strong>, utemeljene na poštovanju načela ravnopravnosti i samoodređenja naroda.</li>
<li><strong>Ostvarivati međunarodnu suradnju</strong> u rješavanju problema gospodarske, socijalne, kulturne i humanitarne naravi te razvijati poštovanje prava čovjeka i temeljnih sloboda.</li>
<li><strong>Biti središte za usklađivanje djelovanja naroda</strong> na postizanju tih zajedničkih ciljeva.</li>
</ul>

<h3>Načela UN-a (čl. 2. Povelje)</h3>
<ol>
<li>Organizacija se temelji na načelu <strong>suverene jednakosti</strong> svih svojih članica.</li>
<li>Članice <strong>u dobroj vjeri ispunjavaju obveze</strong> iz Povelje.</li>
<li>Međunarodne sporove rješavaju <strong>mirnim sredstvima</strong>, tako da se ne ugrozi mir, sigurnost i pravda.</li>
<li>Članice se u međunarodnim odnosima <strong>suzdržavaju od prijetnje silom ili uporabe sile</strong> protiv teritorijalne cjelovitosti ili političke neovisnosti bilo koje države, ili na drugi način protivan ciljevima UN-a.</li>
<li>Članice pružaju UN-u svaku pomoć u akciji i ne pomažu državi protiv koje UN poduzima preventivnu ili prisilnu akciju.</li>
<li>UN osigurava da se i države nečlanice ponašaju u skladu s načelima, ako je to nužno za mir i sigurnost.</li>
<li>UN se ne smije miješati u stvari koje spadaju u <strong>unutarnju nadležnost</strong> država, ali to ne dira u prisilne mjere prema Glavi VII.</li>
</ol>

<h3>Pravo UN-a kao međunarodne organizacije</h3>
<p>Pravo organizacije obuhvaća propise o ustrojstvu i djelovanju UN-a i njegovih tijela, o pravnim odnosima prema drugim subjektima i o položaju samog UN-a. Ne treba ga poistovjećivati s cjelokupnim međunarodnim pravom koje se razvija unutar UN-a. Organizacija djeluje u okviru tri skupine pravila:</p>
<ol>
<li><strong>ugovor-ustav</strong>: Povelja i Statut Međunarodnog suda (Statut je njezin sastavni dio),</li>
<li><strong>poslovnici, odluke i zaključci</strong>, koji nadopunjuju i mijenjaju pravo UN-a (npr. postupak za hitno sazivanje Opće skupštine),</li>
<li><strong>običajno pravo</strong> nastalo u praksi tijela organizacije (npr. suzdržavanje stalne članice ne znači da odluka nije donesena).</li>
</ol>
<p>Prema čl. 103. Povelje, u slučaju sukoba obveza iz Povelje i obveza iz bilo kojeg drugog međunarodnog sporazuma, <strong>prevladavaju obveze iz Povelje</strong>.</p>
<p>Napomena o izvorima: skripta navodi da Povelja ima 19 glava i 119 članaka, dok je u službenom tekstu Povelje posljednji čl. 111. Za ispit se držite brojeva članaka iz Povelje.</p>

<h3>Članstvo u UN-u</h3>
<p>Članice mogu biti <strong>samo države</strong>, i to miroljubive te sposobne i voljne izvršavati obveze iz Povelje; te obveze imaju prednost pred svim drugima. Razlikuju se:</p>
<ul>
<li><strong>izvorne (iskonske) članice</strong> (čl. 3.): države koje su sudjelovale na konferenciji u San Franciscu ili su prije potpisale Deklaraciju UN iz 1942. te ratificirale Povelju,</li>
<li><strong>naknadno primljene članice</strong> (čl. 4.).</li>
</ul>
<h4>Prijem (čl. 4.)</h4>
<p>Odluku o članstvu donosi <strong>Opća skupština na preporuku Vijeća sigurnosti</strong>. U stvarnosti odlučuje Vijeće sigurnosti, uz suglasnost svih stalnih članica, a Opća skupština potvrđuje. Odluka je jedna od onih koje Skupština donosi dvotrećinskom većinom.</p>
<h4>Suspenzija (čl. 5. i čl. 19.)</h4>
<table>
<thead><tr><th>Vrsta</th><th>Razlog</th><th>Posljedica</th></tr></thead>
<tbody>
<tr><td>velika suspenzija (čl. 5.)</td><td>protiv države poduzeta preventivna ili prisilna akcija Vijeća sigurnosti</td><td>gubitak članskih prava i povlastica u tijelima UN-a; odlučuje Opća skupština na preporuku Vijeća sigurnosti, a prava može vratiti Vijeće sigurnosti</td></tr>
<tr><td>mala suspenzija (čl. 19.)</td><td>neplaćanje financijskih prinosa</td><td>gubitak prava glasa u Općoj skupštini; država i dalje može sudjelovati u raspravama</td></tr>
</tbody>
</table>
<h4>Isključenje (čl. 6.)</h4>
<p>Članicu koja <strong>uporno krši načela Povelje</strong> može isključiti <strong>Opća skupština na preporuku Vijeća sigurnosti</strong>. Do danas isključenje nije poduzeto. Za <strong>stalne članice</strong> (Kina, Francuska, Rusija, Ujedinjeno Kraljevstvo, SAD) isključenje protiv njihove volje nije moguće jer je potrebna preporuka Vijeća sigurnosti, a ona je mogu spriječiti vetom.</p>
<h4>Istupanje</h4>
<p>Povelja o istupanju iz članstva nema propisa. Primjer: Indonezija je istupila 1965. i vratila se 1966.</p>

<h3>Izmjene Povelje (čl. 108. i 109.)</h3>
<ul>
<li><strong>Čl. 108.</strong>: izmjene stupaju na snagu za sve članice kad ih usvoji dvije trećine članica Opće skupštine, a ratificira dvije trećine članica UN-a, <strong>uključujući sve stalne članice Vijeća sigurnosti</strong>. Nezadovoljna država može istupiti.</li>
<li><strong>Čl. 109.</strong>: opća konferencija za reviziju Povelje može se održati odlukom dvije trećine članica Opće skupštine i glasom bilo kojih devet članica Vijeća sigurnosti; promjene koje konferencija preporuči traže istu ratifikaciju.</li>
</ul>
<p><strong>Formalne izmjene:</strong> prva 1963. (čl. 23., 27. i 61.) povećala je broj članova Vijeća sigurnosti i Ekonomskog i socijalnog vijeća. Druga (1965.) odnosi se na čl. 109. (opća konferencija za reviziju: devet umjesto sedam članica Vijeća sigurnosti), a treća (1971.) na čl. 61. (Ekonomsko i socijalno vijeće s 27 na 54 članice). Napomena: skripta navodi čl. 109. za obje izmjene, no službeni tekst Povelje razlikuje ih kako je ovdje prikazano.</p>
<p><strong>„Neformalne“ izmjene:</strong> zaključak Opće skupštine iz 1963. o podjeli mjesta na regionalne skupine uzima u obzir samo zemljopisnu raspodjelu; neke se odredbe ne primjenjuju (vojne snage UN-a, današnje Starateljsko vijeće), neke se primjenjuju drukčije (suzdržavanje stalne članice), a neke se smatraju diskriminirajućima (odredbe o „neprijateljskim državama“).</p>

<h3>Na ispitu se pita</h3>
<p>Pitanje <strong>isključenja iz članstva UN-a</strong> traži odgovor: odlučuje Opća skupština na preporuku Vijeća sigurnosti, zbog upornog kršenja načela Povelje, do sada nije poduzeto, a stalne članice ne mogu biti isključene protiv svoje volje.</p>`
    }
  },

  unOrgani: {
    id: "mpb03cat",
    name: "Organi Ujedinjenih naroda",
    icon: "fa-people-group",
    color: "#7c3aed",
    flashcards: [
      {"id":"mpb03c01","question":"Koji su glavni organi UN-a?","answer":"Opća skupština, Vijeće sigurnosti, Ekonomsko i socijalno vijeće, Tajništvo, Međunarodni sud i Starateljsko vijeće.","explanation":"Povelja ih navodi u poglavlju o organima; Starateljsko vijeće danas praktički nema funkciju."},
      {"id":"mpb03c02","question":"Kakvo je tijelo Opća skupština?","answer":"Jedino plenarno tijelo UN-a: diplomatska konferencija na kojoj svaka delegacija zastupa vladu i radi po njezinim uputama.","explanation":"Govornica svjetskog javnog mišljenja; sudjeluju samo države članice."},
      {"id":"mpb03c03","question":"Koliko glasova imaju članice u Općoj skupštini?","answer":"Svaka članica ima jedan glas (čl. 18. st. 1.).","explanation":"Izraz načela suverene jednakosti država."},
      {"id":"mpb03c04","question":"Što je opća nadležnost Opće skupštine?","answer":"Može raspravljati o svim pitanjima u okviru Povelje i davati preporuke članicama i drugim tijelima (čl. 10.).","explanation":"Za razliku od Vijeća sigurnosti, nadležnost joj nije specijalizirana."},
      {"id":"mpb03c05","question":"Što je supsidijarna nadležnost Opće skupštine?","answer":"Nadležnost za pitanja koja Poveljom nisu izrijekom dana nekom drugom organu, a spadaju u nadležnost UN-a.","explanation":"Dopunska je nadležnost uz opću."},
      {"id":"mpb03c06","question":"Kakvo je ograničenje Opće skupštine prema čl. 12. Povelje?","answer":"Dok Vijeće sigurnosti vrši svoje funkcije glede nekog spora, Opća skupština ne daje preporuke o njemu, osim na zahtjev Vijeća.","explanation":"Prvenstvo Vijeća sigurnosti u pitanjima mira."},
      {"id":"mpb03c07","question":"Kakva se zasjedanja Opće skupštine održavaju?","answer":"Redovna (svake godine u rujnu), izvanredna i hitna izvanredna.","explanation":"Izvanredna zasjedanja saziva glavni tajnik na zahtjev Vijeća sigurnosti ili većine članica."},
      {"id":"mpb03c08","question":"Što je Ujedinjenje za mir (1950.)?","answer":"Rezolucija Opće skupštine koja joj omogućuje hitno izvanredno zasjedanje i preporuku uporabe oružanih snaga ako Vijeće sigurnosti ne može štititi mir.","explanation":"Zasjedanje se saziva u roku od 24 sata na zahtjev većine članica ili Vijeća sigurnosti."},
      {"id":"mpb03c09","question":"Tko može zatražiti hitno izvanredno zasjedanje i u kojem roku?","answer":"Većina članica UN-a ili Vijeće sigurnosti; skupština se može sazvati u roku od 24 sata.","explanation":"Predviđeno rezolucijom Ujedinjenje za mir (Uniting for Peace)."},
      {"id":"mpb03c10","question":"Kakve su pravne posljedice rezolucija Opće skupštine?","answer":"U načelu su to neobvezujuće preporuke; neke su odluke obvezujuće, npr. financijske i primanje novog člana.","explanation":"Rezolucije su preporuke osim kad Povelja daje odlukama obvezujući učinak."},
      {"id":"mpb03c11","question":"Kako Opća skupština glasuje o važnim pitanjima (čl. 18.)?","answer":"Dvotrećinskom većinom prisutnih članova koji glasuju.","explanation":"Npr. izbori u drugim tijelima, prijem, suspenzija, isključenje, proračun; ostala pitanja običnom većinom."},
      {"id":"mpb03c12","question":"Koja su pitanja „važna“ za glasovanje u Općoj skupštini?","answer":"Mir i sigurnost, izbori članova vijeća, prijem, suspenzija, isključenje, starateljski sustav i proračun.","explanation":"Popis je u čl. 18. st. 2. Povelje."},
      {"id":"mpb03c13","question":"Kako je sastavljeno Vijeće sigurnosti?","answer":"Petnaest članica: pet stalnih (Francuska, Kina, Rusija, SAD, Velika Britanija) i deset nestalnih.","explanation":"Prvotno je bilo 11 članica; izmjena iz 1963. povećala ih je na 15."},
      {"id":"mpb03c14","question":"Kako se biraju nestalne članice Vijeća sigurnosti?","answer":"Bira ih Opća skupština na dvije godine prema zemljopisnoj raspodjeli; svake godine bira se polovina.","explanation":"Hrvatska je bila članica 2008.-2009."},
      {"id":"mpb03c15","question":"Koja je uloga Vijeća sigurnosti?","answer":"Glavno tijelo za očuvanje mira i sigurnosti, uređeno tako da može neprekidno djelovati.","explanation":"Nadležnost mu je specijalizirana i ograničena."},
      {"id":"mpb03c16","question":"Kako Vijeće sigurnosti donosi odluke (čl. 27.)?","answer":"Meritorne odluke: devet glasova uz pristanak stalnih članica; proceduralne: devet glasova.","explanation":"Veto stalne članice sprječava meritornu odluku, ali ne i proceduralnu."},
      {"id":"mpb03c17","question":"Što je pravo veta?","answer":"Pravo stalne članice da svojim negativnim glasom spriječi donošenje meritorne odluke Vijeća sigurnosti.","explanation":"Ne vrijedi za proceduralna pitanja; to je poseban položaj stalnih članica."},
      {"id":"mpb03c18","question":"Je li suzdržavanje stalne članice veto?","answer":"Ne, u praksi se suzdržavanje ne smatra glasom protiv (Mišljenje o Namibiji).","explanation":"Običajno pravo je promijenilo doslovni tekst čl. 27. st. 3."},
      {"id":"mpb03c19","question":"Što je pravo dvostrukog veta?","answer":"Stalna članica može vetom spriječiti da se pitanje označi proceduralnim, pa ono postaje meritorno, i potom ga opet vetirati.","explanation":"Pitanje je li neko pitanje meritorno ili proceduralno smatra se meritornim."},
      {"id":"mpb03c20","question":"Koje su ostale ovlasti Vijeća sigurnosti u vezi s članstvom i tijelima UN-a?","answer":"Preporučuje primanje, suspenziju i isključenje članica, glavnog tajnika, te s Općom skupštinom bira suce Međunarodnog suda.","explanation":"Daje i suglasnost na izmjene Povelje."},
      {"id":"mpb03c21","question":"Što je Ekonomsko i socijalno vijeće?","answer":"Tijelo od 54 članice koje bira Opća skupština na tri godine; svake se godine mijenja trećina.","explanation":"Nadležno za gospodarska i socijalna pitanja; prvotno je imalo 18 članica."},
      {"id":"mpb03c22","question":"Što radi Tajništvo UN-a i tko ga vodi?","answer":"Administrativno-tehničko tijelo koje vodi glavni tajnik, biran na pet godina.","explanation":"Bira ga Opća skupština na preporuku Vijeća sigurnosti; ima i političku ulogu (čl. 99.)."}
    ],
    quiz: [
      {"id":"mpb03q01","question":"U Općoj skupštini svaka članica ima:","options":["jedan glas","broj glasova razmjeran stanovništvu","dva glasa ako je stalna članica","glas razmjeran doprinosu proračunu"],"correct":0},
      {"id":"mpb03q02","question":"Supsidijarna nadležnost Opće skupštine odnosi se na pitanja koja:","options":["su izrijekom povjerena Vijeću sigurnosti","nisu izrijekom dana nekom drugom organu","se odnose samo na unutarnje stvari članica","se odnose samo na financijska pitanja"],"correct":1},
      {"id":"mpb03q03","question":"Hitno izvanredno zasjedanje Opće skupštine uređeno je:","options":["čl. 108. Povelje UN-a","Statutom Međunarodnog suda","rezolucijom iz 1950.","Jaltskom formulom iz 1945."],"correct":2},
      {"id":"mpb03q04","question":"Ujedinjenje za mir omogućuje Općoj skupštini da, ako Vijeće sigurnosti ne djeluje:","options":["samo zatraži izvješće od glavnog tajnika","ukine pravo veta stalnih članica","sama izabere nove stalne članice","preporuči članicama uporabu oružane sile"],"correct":3},
      {"id":"mpb03q05","question":"Odluke o važnim pitanjima Opća skupština donosi:","options":["dvotrećinskom većinom prisutnih koji glasuju","jednoglasno","većinom svih članica UN-a","uz suglasnost svih stalnih članica Vijeća sigurnosti"],"correct":0},
      {"id":"mpb03q06","question":"Vijeće sigurnosti ima ukupno:","options":["11 članica","15 članica","54 članice","193 članice"],"correct":1},
      {"id":"mpb03q07","question":"Nestalne članice Vijeća sigurnosti biraju se na:","options":["jednu godinu","tri godine","dvije godine","pet godina"],"correct":2},
      {"id":"mpb03q08","question":"Meritorna odluka Vijeća sigurnosti donosi se većinom od:","options":["osam glasova uz pristanak glavnog tajnika UN-a","devet glasova bez veta stalne članice","dvije trećine svih članica UN-a","sedam glasova uz pristanak većine stalnih članica"],"correct":1},
      {"id":"mpb03q09","question":"U praksi Vijeća sigurnosti suzdržavanje stalne članice:","options":["smatra se vetom","poništava ishod glasovanja","obvezuje je da izađe iz Vijeća","ne smatra se glasom protiv"],"correct":3},
      {"id":"mpb03q10","question":"Pravo veta stalne članice odnosi se na:","options":["sve odluke Vijeća, i proceduralne i meritorne","meritorne, ali ne i proceduralne odluke","samo na izbor glavnog tajnika UN-a","samo na odluke Opće skupštine"],"correct":1},
      {"id":"mpb03q11","question":"Ekonomsko i socijalno vijeće danas ima:","options":["15 članica","18 članica","54 članice","193 članice"],"correct":2},
      {"id":"mpb03q12","question":"Glavni tajnik UN-a bira se na:","options":["tri godine","četiri godine","devet godina","pet godina"],"correct":3},
      {"id":"mpb03q13","question":"Sudaca Međunarodnog suda ima:","options":["petnaest, biraju ih Skupština i Vijeće","devet, bira ih glavni tajnik","petnaest, biraju ih stalne članice Vijeća","dvanaest, bira ih Opća skupština UN-a"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpb03f01","sentence":"Opća skupština je jedino _______ tijelo UN-a, jer u njoj sudjeluju sve članice.","answer":"plenarno","hint":"Pridjev; zasjeda u punom sastavu."},
      {"id":"mpb03f02","sentence":"Redovno zasjedanje Opće skupštine započinje svake godine u mjesecu _______.","answer":"rujnu","hint":"Mjesec na početku jeseni."},
      {"id":"mpb03f03","sentence":"Rezolucija iz 1950. omogućuje sazivanje hitnog izvanrednog zasjedanja u roku od 24 _______.","answer":"sata","hint":"Mjerna jedinica vremena."},
      {"id":"mpb03f04","sentence":"Odluke Opće skupštine o važnim pitanjima donose se _______ većinom.","answer":"dvotrećinskom","hint":"Jedna riječ; kvalificirana većina."},
      {"id":"mpb03f05","sentence":"U Vijeću sigurnosti stalne članice imaju pravo _______ na meritorne odluke.","answer":"veta","hint":"Latinski „zabranjujem“."},
      {"id":"mpb03f06","sentence":"Vijeće sigurnosti ima deset _______ članica koje bira Opća skupština.","answer":"nestalnih","hint":"Pridjev; suprotno od stalnih."},
      {"id":"mpb03f07","sentence":"Međunarodni sud sa sjedištem u _______ ima petnaest sudaca.","answer":"Haagu","hint":"Nizozemski grad."},
      {"id":"mpb03f08","sentence":"Ekonomsko i socijalno vijeće ima _______ članica.","answer":"54","hint":"Znamenke; iza 50."}
    ],
    learn: {
      id: "mpb03lrn",
      title: "Organi Ujedinjenih naroda",
      content: `<h3>Pregled organa</h3>
<p>UN ima šest glavnih organa: <strong>Opću skupštinu</strong>, <strong>Vijeće sigurnosti</strong>, <strong>Ekonomsko i socijalno vijeće</strong>, <strong>Tajništvo</strong> (glavni tajnik), <strong>Međunarodni sud</strong> i <strong>Starateljsko vijeće</strong>. Na pitanje „tko donosi odluke u UN-u“ odgovor su prvenstveno dva organa: Opća skupština (opća nadležnost, uglavnom preporuke) i Vijeće sigurnosti (specijalizirana nadležnost, a u nekim pitanjima i obvezujuće odluke).</p>

<h3>Opća skupština</h3>
<p>Opća skupština je jedino <strong>plenarno</strong> i „kreativno“ tijelo UN-a, <strong>govornica svjetskog javnog mišljenja</strong>. Ona je u biti diplomatska konferencija na kojoj svaka delegacija zastupa interese svoje vlade i radi po njezinim uputama. Vrijedi <strong>načelo suverene jednakosti</strong>: svaka članica ima <strong>jedan glas</strong> (čl. 18. st. 1.). Samo države članice imaju pravo raspravljati i odlučivati o pitanjima iz nadležnosti Skupštine.</p>
<h4>Nadležnosti</h4>
<ul>
<li><strong>Opća nadležnost</strong> (čl. 10.): može raspravljati o svim pitanjima koja ulaze u okvir Povelje ili se odnose na ovlasti i funkcije bilo kojeg organa te davati preporuke članicama i drugim tijelima.</li>
<li><strong>Supsidijarna nadležnost</strong>: ako neko pitanje Poveljom nije izrijekom dano u nadležnost nekog drugog organa, a spada u nadležnost UN-a, njegovo je razmatranje u nadležnosti Opće skupštine.</li>
<li><strong>Ograničenje (čl. 12.)</strong>: dok Vijeće sigurnosti u vezi nekog spora ili situacije vrši funkcije koje mu Povelja daje, Opća skupština ne smije davati preporuke o tom sporu ili situaciji, osim ako to Vijeće sigurnosti od nje zatraži.</li>
</ul>
<p>Skupština još prima i razmatra izvješća ostalih organa, bira članove Ekonomskog i socijalnog vijeća i nestalne članice Vijeća sigurnosti, uz Vijeće sigurnosti bira glavnog tajnika i suce Međunarodnog suda te s njim daje prijedlog izmjene Povelje.</p>
<h4>Zasjedanja</h4>
<table>
<thead><tr><th>Vrsta</th><th>Obilježja</th></tr></thead>
<tbody>
<tr><td>redovno</td><td>svake godine u rujnu; raspravlja se o svim pitanjima iz nadležnosti Skupštine</td></tr>
<tr><td>izvanredno</td><td>saziva glavni tajnik na zahtjev Vijeća sigurnosti ili većine članica UN-a; kad je potrebna rasprava o posebno važnom političkom, gospodarskom ili humanitarnom problemu</td></tr>
<tr><td>hitno izvanredno</td><td>bavi se hitnim pitanjima ugrožavanja međunarodnog mira i sigurnosti</td></tr>
</tbody>
</table>
<h4>Ujedinjenje za mir (1950.)</h4>
<p>Rezolucija <strong>Uniting for Peace</strong> (1950.) omogućuje <strong>hitno izvanredno zasjedanje</strong>. Zasjedanje mogu zatražiti <strong>većina članica UN-a ili Vijeće sigurnosti</strong>. Ako Skupština u to vrijeme ne zasjeda, može se sazvati <strong>u roku od 24 sata</strong>. Opća skupština tada može članicama <strong>preporučiti uporabu oružanih snaga</strong>, ukoliko Vijeće sigurnosti nije u stanju izvršavati svoju obvezu očuvanja mira i sigurnosti. Time je Skupština preuzela dio uloge koju je Povelja namijenila Vijeću.</p>
<h4>Odluke Opće skupštine (čl. 18.)</h4>
<ul>
<li>Rezolucije su u načelu <strong>preporuke</strong>, dakle neobvezujuće. Neke su odluke obvezujuće, npr. financijske i primanje novog člana UN-a.</li>
<li>Odluke o <strong>važnim pitanjima</strong> donose se <strong>dvotrećinskom većinom prisutnih članova koji glasuju</strong>. To su: preporuke o miru i sigurnosti, izbor nestalnih članica Vijeća sigurnosti i članova Ekonomskog i socijalnog vijeća, primanje novih članica, suspenzija, isključenje te proračunska pitanja.</li>
<li>Ostala se pitanja odlučuju običnom većinom prisutnih koji glasuju.</li>
<li>Članica koja kasni s plaćanjem prinosa dvije godine gubi pravo glasa (čl. 19.), tzv. mala suspenzija.</li>
</ul>

<h3>Vijeće sigurnosti</h3>
<p>Vijeće sigurnosti je <strong>glavno tijelo za očuvanje mira i sigurnosti</strong>. Uređeno je tako da može neprekidno djelovati (čl. 28.), a njegova je nadležnost specijalizirana i ograničena. Vrsta je izvršnog organa UN-a.</p>
<h4>Sastav (čl. 23.)</h4>
<ul>
<li><strong>Petnaest članica</strong>: prvotno 11, a izmjenom iz 1963. povećano na 15.</li>
<li><strong>Pet stalnih</strong>: Francuska, Kina, Rusija, SAD i Velika Britanija.</li>
<li><strong>Deset nestalnih</strong>, prema zemljopisnoj raspodjeli; bira ih Opća skupština na <strong>dvije godine</strong>, svake godine polovinu. Hrvatska je bila članica 2008.-2009.</li>
</ul>
<h4>Odluke i veto (čl. 27.)</h4>
<ul>
<li>Svaka članica ima jedan glas.</li>
<li><strong>Proceduralne</strong> odluke donose se afirmativnim glasom devet članica.</li>
<li>Sve ostale (<strong>meritorne</strong>) odluke donose se većinom od <strong>devet glasova, uz suglasnost stalnih članica</strong>, tj. ako nijedna stalna članica ne uloži veto.</li>
<li>Stranka u sporu suzdržava se od glasovanja u postupcima Glave VI.</li>
</ul>
<p>Vijeće sigurnosti u načelu donosi <strong>neobvezujuće preporuke</strong>. Iznimka su odluke prema Glavi VII, koje obvezuju sve članice UN-a; na taj su način osnovani ICTY i ICTR.</p>
<h4>Poseban položaj stalnih članica</h4>
<ul>
<li><strong>Pravo veta</strong> na meritorne (o biti predmeta), ne i proceduralne (o pitanjima postupka) odluke. Stalna članica svojim protivljenjem može spriječiti donošenje meritorne odluke.</li>
<li>U praksi se <strong>suzdržavanje ne smatra glasom protiv</strong> (Mišljenje o Namibiji). To je primjer običajnog razvoja koji odstupa od doslovnog teksta čl. 27.</li>
<li><strong>Pravo dvostrukog veta</strong>: stalna članica može negativnim glasom spriječiti da se pitanje označi pitanjem postupka, pa ono postaje meritorno; kasnije pri odlučivanju o biti može ponovno uložiti veto. Rasprava o tome je li pitanje meritorno ili proceduralno smatra se meritornom.</li>
<li>Stalna članica <strong>ne može biti isključena iz članstva bez vlastitog pristanka</strong>.</li>
<li>Uz to je potrebna njezina ratifikacija za izmjene Povelje (čl. 108.).</li>
</ul>
<h4>Ostale ovlasti</h4>
<ul>
<li>preporučuje primanje, suspenziju i isključenje država iz članstva,</li>
<li>preporučuje glavnog tajnika,</li>
<li>paralelno s Općom skupštinom bira suce Međunarodnog suda,</li>
<li>daje suglasnost na izmjene Povelje.</li>
</ul>

<h3>Ekonomsko i socijalno vijeće</h3>
<ul>
<li><strong>54 članice</strong> bira Opća skupština na <strong>tri godine</strong>; prvotno ih je bilo 18, a broj je povećan 1963. (27) i 1971. Svake se godine mijenja trećina, uz vođenje računa o regionalnoj raspodjeli.</li>
<li>Jedno zasjedanje godišnje (New York ili Ženeva).</li>
<li>Nadležno je za sva gospodarska i socijalna pitanja: ljudska prava, razvoj, životni standard, poljoprivreda, kultura, prosvjeta, zdravlje.</li>
<li>Podnosi Općoj skupštini nacrte konvencija, nadzire i koordinira rad specijaliziranih ustanova, prima njihova izvješća i sklapa s njima ugovore o povezivanju s UN-om.</li>
<li>Osniva komisije: funkcionalne (socijalni razvoj, sprječavanje zločina, droge, stanovništvo, položaj žena) i regionalne (Afrika, Azija i Pacifik, Europa, Latinska Amerika i Karibi, Zapadna Azija).</li>
</ul>

<h3>Starateljsko vijeće</h3>
<p>Starateljsko vijeće nadziralo je upravljanje starateljskim područjima zajedno s Općom skupštinom. Sastav mu je određen čl. 86. Povelje. Od 1994., nakon stjecanja nezavisnosti Palaua, izgubilo je funkciju i sastaje se po potrebi. Konferencija iz 2005. usvojila je zaključak da glave XII. i XIII. Povelje treba ukloniti, pa je očekivano njegovo ukidanje pri prvoj izmjeni Povelje.</p>

<h3>Tajništvo</h3>
<ul>
<li>Administrativno-tehničko tijelo koje služi ostalim organima (osim Međunarodnog suda) u pripremnim i tehničkim poslovima i provedbi njihovih odluka.</li>
<li>Službenici su neovisni o vladama, a odgovorni samo UN-u.</li>
<li>Na čelu je <strong>glavni tajnik</strong>: bira ga Opća skupština na preporuku Vijeća sigurnosti (uz pristanak svih stalnih članica) na <strong>pet godina</strong>.</li>
<li>Ima i <strong>političku ulogu</strong>: podnosi godišnje izvješće Općoj skupštini, upozorava Vijeće sigurnosti na situacije opasne za mir (čl. 99.), registrira i objavljuje ugovore članica UN-a.</li>
</ul>

<h3>Međunarodni sud (samo kao organ)</h3>
<ul>
<li>Sjedište u <strong>Haagu</strong>; Statut je sastavni dio Povelje.</li>
<li>Dvije funkcije: presuđivanje sporova između država i davanje savjetodavnih mišljenja (o tome u kategoriji o Međunarodnom sudu).</li>
<li><strong>15 sudaca</strong> na devet godina; biraju ih Opća skupština i Vijeće sigurnosti, svako tijelo posebno; izabran je kandidat s apsolutnom većinom u oba tijela. Sud se svake tri godine obnavlja za jednu trećinu.</li>
</ul>

<h3>Na ispitu se pita</h3>
<p>Tipična pitanja: <strong>tko donosi odluke u UN-u</strong> (Opća skupština i Vijeće sigurnosti), <strong>Ujedinjenje za mir 1950.</strong>, <strong>supsidijarna nadležnost Opće skupštine</strong> i <strong>poseban položaj stalnih članica Vijeća sigurnosti</strong> (veto na meritorne odluke, suzdržavanje nije veto, nema isključenja bez pristanka).</p>`
    }
  },

  specijaliziraneRegionalne: {
    id: "mpb04cat",
    name: "Specijalizirane ustanove; NATO, Vijeće Europe, OESS",
    icon: "fa-network-wired",
    color: "#0f766e",
    flashcards: [
      {"id":"mpb04c01","question":"Što su specijalizirane ustanove UN-a?","answer":"Međunarodne organizacije osnovane ugovorom među državama, sa širokim odgovornostima na gospodarskom, socijalnom, kulturnom i srodnim poljima, povezane s UN-om.","explanation":"Imaju stalna tijela koja osiguravaju trajnost suradnje i stalan odnos s UN-om."},
      {"id":"mpb04c02","question":"Što propisuje čl. 57. Povelje UN-a?","answer":"Specijalizirane ustanove, osnovane međuvladinim sporazumom, povezuju se s UN-om prema odredbama čl. 63.","explanation":"Članak ih opisuje kao ustanove sa širokom međunarodnom odgovornošću u gospodarskim, socijalnim, kulturnim, obrazovnim i zdravstvenim područjima."},
      {"id":"mpb04c03","question":"Što propisuje čl. 63. Povelje UN-a?","answer":"Ekonomsko i socijalno vijeće sklapa sporazume sa specijaliziranim ustanovama o uvjetima povezivanja; Opća skupština ih odobrava.","explanation":"Na strani ustanove sporazum sklapa njezino nadležno tijelo."},
      {"id":"mpb04c04","question":"Kakav je pravni položaj svake specijalizirane ustanove?","answer":"Svaka je poseban subjekt međunarodnog prava i univerzalna međunarodna organizacija.","explanation":"Nisu organi UN-a: imaju vlastiti ustav, tijela i članstvo."},
      {"id":"mpb04c05","question":"Mora li članstvo u specijaliziranoj ustanovi biti isto kao članstvo u UN-u?","answer":"Ne, članstvo u specijaliziranim ustanovama ne mora se nužno preklapati s članstvom u UN-u.","explanation":"Odnos s UN-om uređuje poseban ugovor, a ne članstvo."},
      {"id":"mpb04c06","question":"Kako se glasuje u specijaliziranim ustanovama?","answer":"Većina primjenjuje načelo jednakog prava glasa; financijske ustanove glasove temelje na visini uplaćenih kvota u kapital.","explanation":"Primjer ustanova s kvotama su financijske organizacije poput Međunarodnog monetarnog fonda."},
      {"id":"mpb04c07","question":"Jesu li odluke specijaliziranih ustanova obvezujuće?","answer":"U načelu su pravno neobvezujuće, ali je svaka ustanova pronašla načine da se odluke provode u praksi.","explanation":"Ovlasti im se ravnaju po ustavu ustanove."},
      {"id":"mpb04c08","question":"Što je sadržaj odnosa UN-a i specijalizirane ustanove?","answer":"Pravo UN-a da daje preporuke za usklađivanje politike i djelatnosti; ustanove šalju izvješća, a predstavnici sudjeluju u ESV-u bez prava glasa.","explanation":"Ekonomsko i socijalno vijeće koordinira i nadzire njihov rad preporukama i savjetovanjem."},
      {"id":"mpb04c09","question":"Navedite primjere specijaliziranih ustanova UN-a.","answer":"ILO (rad), FAO (poljoprivreda i ishrana), UNESCO (prosvjeta, znanost, kultura), WHO (zdravlje), IMO (pomorstvo), UPU (pošta).","explanation":"Djelokrug je vidljiv već iz naziva; popis uključuje i Međunarodni monetarni fond. Svjetska trgovinska organizacija (WTO) nije specijalizirana ustanova, nego srodna organizacija izvan sustava."},
      {"id":"mpb04c10","question":"Kada i gdje je potpisan Sjevernoatlantski ugovor?","answer":"U Washingtonu, 4. travnja 1949.","explanation":"Ugovor je stupio na snagu 24. kolovoza 1949., nakon ratifikacija svih potpisnica."},
      {"id":"mpb04c11","question":"Što propisuje čl. 5. Sjevernoatlantskog ugovora?","answer":"Oružani napad na jednu ili više članica u Europi ili Sjevernoj Americi smatra se napadom na sve; svaka pomaže kako sama smatra nužnim.","explanation":"Temelj kolektivne obrane; poziva se na pravo samoobrane iz čl. 51. Povelje UN-a."},
      {"id":"mpb04c12","question":"Što se mora učiniti s mjerama poduzetim prema čl. 5. NATO ugovora?","answer":"O napadu i svim mjerama odmah se izvješćuje Vijeće sigurnosti; mjere prestaju kad ono poduzme potrebne mjere.","explanation":"Ugovor ne dira primarnu odgovornost Vijeća sigurnosti (čl. 7.)."},
      {"id":"mpb04c13","question":"Kako se prema čl. 10. NATO ugovora prima nova članica?","answer":"Članice jednoglasno pozivaju europsku državu koja može pridonijeti načelima ugovora i sigurnosti; ona polaže instrument pristupa u SAD.","explanation":"Dakle, pristup je moguć samo europskim državama i samo na poziv, jednoglasnom odlukom."},
      {"id":"mpb04c14","question":"Što je Vijeće Europe?","answer":"Regionalna opća organizacija europskih država, osnovana 1949., sa sjedištem u Strasbourgu; njezin je temeljni akt Statut.","explanation":"Skripta ga navodi kao primjer opće regionalne organizacije."},
      {"id":"mpb04c15","question":"Koji su ključni instrumenti zaštite ljudskih prava u okviru Vijeća Europe?","answer":"Europska konvencija za zaštitu ljudskih prava i temeljnih sloboda (1950.) i Europski sud za ljudska prava u Strasbourgu.","explanation":"Pojedinac može pokrenuti postupak ako su iscrpljena domaća pravna sredstva."},
      {"id":"mpb04c16","question":"Što je OESS i kako je nastao?","answer":"Organizacija za europsku sigurnost i suradnju, nastala iz KESS-a (Helsinki 1975.); Pariška povelja 1990.; preimenovana 1995.","explanation":"Skripta OESS navodi kao regionalnu organizaciju."}
    ],
    quiz: [
      {"id":"mpb04q01","question":"Prema čl. 63. Povelje UN-a, sporazume o povezivanju sa specijaliziranim ustanovama sklapa:","options":["Opća skupština Ujedinjenih naroda","Ekonomsko i socijalno vijeće","Vijeće sigurnosti UN-a","Tajništvo i glavni tajnik UN-a"],"correct":1},
      {"id":"mpb04q02","question":"Specijalizirane ustanove UN-a su:","options":["organi UN-a bez pravne osobnosti","pomoćna tijela Opće skupštine UN-a","posebni subjekti međunarodnog prava","odjeli Tajništva Ujedinjenih naroda"],"correct":2},
      {"id":"mpb04q03","question":"U financijskim specijaliziranim ustanovama pravo glasa temelji se na:","options":["načelu jedna država – jedan glas","visini kvota uplaćenih u kapital","odluci Vijeća sigurnosti UN-a","broju stanovnika svake države"],"correct":1},
      {"id":"mpb04q04","question":"Predstavnici specijaliziranih ustanova u radu Ekonomskog i socijalnog vijeća sudjeluju:","options":["s pravom glasa o svim pitanjima","samo na poziv Vijeća sigurnosti","bez prava glasa","samo kao promatrači Opće skupštine"],"correct":2},
      {"id":"mpb04q05","question":"Koja od navedenih organizacija NIJE specijalizirana ustanova UN-a?","options":["UNESCO","Svjetska zdravstvena organizacija","Međunarodna organizacija rada","Organizacija američkih država"],"correct":3},
      {"id":"mpb04q06","question":"Obveza pomoći napadnutoj članici NATO-a (čl. 5.) znači da svaka članica poduzima:","options":["automatski oružani odgovor svih članica","samo diplomatske prosvjede i savjetovanje","akciju koju sama smatra nužnom, i silu","akciju koju odredi Opća skupština UN-a"],"correct":2},
      {"id":"mpb04q07","question":"Pristup novih članica Sjevernoatlantskom ugovoru (čl. 10.) uvjetovan je:","options":["pozivom članica danim jednoglasno","većinom glasova Vijeća sigurnosti","odlukom Opće skupštine UN-a","referendumom u državi kandidatu"],"correct":0},
      {"id":"mpb04q08","question":"Sjedište Vijeća Europe je u:","options":["Bruxellesu","Luxembourgu","Haagu u Nizozemskoj","Strasbourgu"],"correct":3},
      {"id":"mpb04q09","question":"Europska konvencija za zaštitu ljudskih prava i temeljnih sloboda donesena je:","options":["1948.","1950.","1966.","1975."],"correct":1},
      {"id":"mpb04q10","question":"OESS je 1995. nastao preimenovanjem:","options":["Vijeća Europe i njegova Statuta","Organizacije zapadnoeuropske unije","Konferencije o europskoj sigurnosti","Sjevernoatlantskog vijeća i ugovora"],"correct":2},
      {"id":"mpb04q11","question":"Prema skripti, NATO i OESS po teritoriju i članstvu pripadaju:","options":["univerzalnim organizacijama","regionalnim organizacijama","supranacionalnim organizacijama","specijaliziranim ustanovama UN-a"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpb04f01","sentence":"Specijalizirane ustanove s UN-om povezuje sporazum, uz suglasnost Opće skupštine, koji sklapa Ekonomsko i _______ vijeće.","answer":"socijalno","hint":"Drugi pridjev u nazivu vijeća."},
      {"id":"mpb04f02","sentence":"Prema čl. 5. Sjevernoatlantskog ugovora, napad na jednu članicu smatra se napadom na _______ članice.","answer":"sve","hint":"Suprotno od „nijednu“."},
      {"id":"mpb04f03","sentence":"Sjevernoatlantski ugovor potpisan je u Washingtonu 4. travnja _______. godine.","answer":"1949","hint":"Znamenke; kraj 1940-ih."},
      {"id":"mpb04f04","sentence":"O oružanom napadu i poduzetim mjerama prema NATO ugovoru odmah se izvješćuje Vijeće _______.","answer":"sigurnosti","hint":"Glavno tijelo UN-a za očuvanje mira."},
      {"id":"mpb04f05","sentence":"Statut Vijeća Europe i Europski sud za ljudska prava vezani su uz grad _______.","answer":"Strasbourg","hint":"Grad na francusko-njemačkoj granici."},
      {"id":"mpb04f06","sentence":"Helsinški završni akt 1975. donesen je na Konferenciji o europskoj sigurnosti i _______.","answer":"suradnji","hint":"Imenica od glagola „surađivati“."}
    ],
    learn: {
      id: "mpb04lrn",
      title: "Specijalizirane ustanove; NATO, Vijeće Europe, OESS",
      content: `<h3>Pojam specijaliziranih ustanova UN-a</h3>
<p><strong>Specijalizirane ustanove</strong> su međunarodne organizacije utemeljene <strong>ugovorom među državama</strong>, sa širokim odgovornostima na različitim područjima (gospodarskom, socijalnom, kulturnom, zdravstvenom i srodnim), sa <strong>stalnim tijelima</strong> zaduženim za trajnost suradnje i sa stalnim odnosom s Ujedinjenim narodima. Svaka je <strong>poseban subjekt međunarodnog prava</strong> i <strong>univerzalna međunarodna organizacija</strong> — nisu dakle organi UN-a, nego samostalne organizacije povezane s UN-om ugovorom.</p>
<p>Njihov razvoj posljedica je intenziviranja odnosa među državama i razvoja tehnologije; 20. stoljeće se zato naziva stoljećem međunarodnih organizacija. Svaka ima vlastitim ustavom određen <strong>specijaliziran djelokrug</strong>, vidljiv već iz naziva (Svjetska zdravstvena organizacija, Svjetska meteorološka organizacija i sl.). U podjeli međunarodnih organizacija po nadležnosti one su <strong>specijalizirane</strong> (uža nadležnost), za razliku od <strong>općih</strong> (Liga naroda, UN, Vijeće Europe, Organizacija američkih država, Organizacija afričkog jedinstva), čija nadležnost obuhvaća politička, gospodarska i socijalna pitanja te rješavanje sporova.</p>

<h3>Povelja UN-a: čl. 57. i čl. 63.</h3>
<p><strong>Članak 57.</strong> određuje da se različite specijalizirane ustanove, osnovane međuvladinim sporazumom i sa širokom međunarodnom odgovornošću određenom njihovim temeljnim aktima u gospodarskim, socijalnim, kulturnim, obrazovnim, zdravstvenim i srodnim područjima, povezuju s Ujedinjenim narodima prema odredbama čl. 63.</p>
<p><strong>Članak 63.</strong> ovlašćuje <strong>Ekonomsko i socijalno vijeće</strong> da sa svakom takvom ustanovom sklopi sporazum kojim se određuju uvjeti povezivanja. Sporazumi podliježu <strong>odobrenju Opće skupštine</strong>. Dakle: u ime UN-a sporazum sklapa Ekonomsko i socijalno vijeće, a potvrđuje ga Opća skupština; na strani ustanove sklapa ga njezino nadležno tijelo.</p>

<h3>Odnos s UN-om i unutarnji ustroj</h3>
<ul>
<li><strong>Članstvo</strong> u specijaliziranim ustanovama ne mora se nužno preklapati s članstvom u UN-u.</li>
<li><strong>Sadržaj odnosa</strong>: UN ima pravo davati preporuke za usklađivanje politike i djelatnosti ustanova. Ekonomsko i socijalno vijeće to čini preporukama i savjetovanjem, ustanove mu šalju izvješća, a njihovi predstavnici mogu sudjelovati u radu Vijeća, ali <strong>bez prava glasa</strong>. Vijeće vrši nadzor i koordinira njihov rad.</li>
<li><strong>Glasovanje</strong>: većina ustanova primjenjuje načelo jednakog prava glasa; financijske ustanove pravo glasa temelje na <strong>visini kvota</strong> uplaćenih u njihov kapital.</li>
<li><strong>Pravna snaga odluka</strong>: odluke su u načelu pravno neobvezujuće, ali je svaka ustanova u praksi pronašla načine provođenja svojih odluka.</li>
</ul>

<h3>Pregled glavnih specijaliziranih ustanova</h3>
<table><thead><tr><th>Ustanova</th><th>Područje</th></tr></thead><tbody>
<tr><td>Međunarodna organizacija rada (ILO)</td><td>rad i radni odnosi</td></tr>
<tr><td>Organizacija za poljoprivredu i ishranu (FAO)</td><td>poljoprivreda i prehrana</td></tr>
<tr><td>UNESCO</td><td>prosvjeta, znanost i kultura</td></tr>
<tr><td>Svjetska zdravstvena organizacija (WHO)</td><td>zdravlje</td></tr>
<tr><td>Svjetska poštanska unija (UPU)</td><td>pošta</td></tr>
<tr><td>Međunarodna pomorska organizacija (IMO)</td><td>pomorstvo</td></tr>
<tr><td>Međunarodni monetarni fond</td><td>monetarna suradnja (glasovanje po kvotama)</td></tr>
<tr><td>Međunarodna unija za telekomunikaciju</td><td>telekomunikacije</td></tr>
</tbody></table>

<h3>Podjela po teritoriju i članstvu: gdje su NATO, Vijeće Europe i OESS</h3>
<p>Prema teritoriju i članstvu organizacije su <strong>univerzalne</strong> (cilj: okupiti sve države svijeta — UN i sve specijalizirane ustanove), <strong>regionalne</strong> (otvorene državama određene regije) i <strong>organizacije posebno zainteresiranih država</strong> (zatvorene, ali s državama iz cijelog svijeta, npr. OPEC). Skripta kao regionalne navodi Vijeće Europe, Organizaciju afričkog jedinstva i Organizaciju američkih država, a u zagradi i NATO te OESS. Dalje slijede ključne činjenice o te tri organizacije.</p>

<h3>NATO — Sjevernoatlantski ugovor (1949.)</h3>
<p>Sjevernoatlantski ugovor <strong>potpisan je u Washingtonu 4. travnja 1949.</strong>, a stupio je na snagu 24. kolovoza 1949. U preambuli članice potvrđuju vjeru u ciljeve i načela Povelje UN-a i odlučnost da ujedine napore za <strong>kolektivnu obranu</strong> i očuvanje mira i sigurnosti. Važnije odredbe:</p>
<ul>
<li><strong>Čl. 1.</strong> — mirno rješavanje sporova i suzdržavanje od prijetnje silom ili uporabe sile protivno ciljevima UN-a.</li>
<li><strong>Čl. 3.</strong> — samopomoć i uzajamna pomoć: razvoj pojedinačnih i kolektivnih sposobnosti otpora oružanom napadu.</li>
<li><strong>Čl. 4.</strong> — savjetovanje kad je, prema mišljenju bilo koje članice, ugrožen teritorijalni integritet, politička neovisnost ili sigurnost neke članice.</li>
<li><strong>Čl. 5.</strong> — <strong>kolektivna obrana</strong>: oružani napad na jednu ili više članica u Europi ili Sjevernoj Americi smatra se napadom na sve. Svaka članica, u izvršavanju prava na individualnu ili kolektivnu samoobranu iz čl. 51. Povelje UN-a, pomaže napadnutoj članici poduzimajući odmah, pojedinačno i zajedno s drugima, <em>akciju koju smatra nužnom</em>, uključujući uporabu oružane sile. Napad i sve poduzete mjere odmah se prijavljuju Vijeću sigurnosti; mjere prestaju kad Vijeće poduzme potrebne mjere za očuvanje mira.</li>
<li><strong>Čl. 6.</strong> — određuje područje na koje se čl. 5. odnosi.</li>
<li><strong>Čl. 7.</strong> — ugovor ne dira prava i obveze članica iz Povelje ni primarnu odgovornost Vijeća sigurnosti.</li>
<li><strong>Čl. 9.</strong> — osniva se Vijeće u kojem su zastupane sve članice.</li>
<li><strong>Čl. 10.</strong> — <strong>pristup</strong>: članice mogu, jednoglasnom odlukom, pozvati bilo koju drugu europsku državu koja može unaprijediti načela ugovora i pridonijeti sigurnosti sjevernoatlantskog područja. Pozvana država postaje članica polaganjem instrumenta pristupa kod vlade SAD-a.</li>
<li><strong>Čl. 13.</strong> — nakon dvadeset godina važenja članica može istupiti godinu dana nakon obavijesti.</li>
</ul>
<p>Valja razlikovati: čl. 5. ne nameće automatski oružani odgovor, nego obvezu pomoći akcijom koju svaka članica sama prosudi nužnom.</p>

<h3>Vijeće Europe</h3>
<p>Vijeće Europe je regionalna opća organizacija europskih država <strong>osnovana 1949.</strong>, sa sjedištem u <strong>Strasbourgu</strong>. Njegov je temeljni akt <strong>Statut</strong>. Najpoznatiji instrument je <strong>Europska konvencija za zaštitu ljudskih prava i temeljnih sloboda (1950.)</strong>, čije izvršavanje nadzire <strong>Europski sud za ljudska prava</strong> u Strasbourgu. Uvjeti postupka pred Sudom (prema skripti): povreda prava iz Konvencije, počinitelj je javna vlast, podnositelj je žrtva i nije anoniman, iscrpljena su domaća pravna sredstva, povreda se dogodila nakon stupanja Konvencije na snagu za tuženu državu i nije proteklo više od četiri mjeseca od konačne odluke (rok je od 1. veljače 2022., prema Protokolu br. 15, skraćen sa šest mjeseci). Vijeće Europe ne treba brkati s Europskom unijom ni s Vijećem Europske unije.</p>

<h3>OESS</h3>
<p><strong>Organizacija za europsku sigurnost i suradnju (OESS)</strong> nastala je iz <strong>Konferencije o europskoj sigurnosti i suradnji (KESS)</strong>, koja je svoj proces započela <strong>Helsinškim završnim aktom 1975.</strong> Nakon završetka hladnog rata KESS je dobio institucionalni oblik <strong>Pariškom poveljom za novu Europu 1990.</strong>, a <strong>1995. je preimenovan u OESS</strong>. Helsinški završni akt je politički, a ne pravno obvezujući dokument; OESS je regionalna organizacija za sigurnost i suradnju.</p>

<h3>Sažetak za učenje</h3>
<table><thead><tr><th>Organizacija</th><th>Obilježje</th></tr></thead><tbody>
<tr><td>Specijalizirane ustanove UN-a</td><td>posebni subjekti, povezani sporazumom (čl. 57. i 63.), univerzalne</td></tr>
<tr><td>NATO</td><td>1949., kolektivna obrana (čl. 5.), pristup na poziv (čl. 10.)</td></tr>
<tr><td>Vijeće Europe</td><td>1949., Strasbourg, Europska konvencija 1950.</td></tr>
<tr><td>OESS</td><td>KESS 1975., Pariška povelja 1990., preimenovan 1995.</td></tr>
</tbody></table>`
    }
  },

  zastitaCovjeka: {
    id: "mpb05cat",
    name: "Pojedinac i međunarodna zaštita čovjeka",
    icon: "fa-hand-holding-heart",
    color: "#be123c",
    flashcards: [
      {"id":"mpb05c01","question":"Je li pojedinac subjekt međunarodnog prava?","answer":"Pitanje je sporno; argument za subjektivitet je njegova izravna odgovornost za međunarodne zločine pred međunarodnim kaznenim sudovima.","explanation":"Primjeri su ICTY, ICTR i Međunarodni kazneni sud (ICC)."},
      {"id":"mpb05c02","question":"Zašto se čovjek ipak shvaća i kao objekt međunarodnog prava?","answer":"Jer je krajnji adresat pravila, a prava iz međunarodnih ugovora uglavnom štite države i provode ih države.","explanation":"Gledište o objektu suprotstavlja se gledištu o subjektivitetu pojedinca."},
      {"id":"mpb05c03","question":"Što zastupa solidaristička škola glede ljudskih prava?","answer":"Razvoj zaštite ljudskih prava ide na uštrb državne suverenosti.","explanation":"Smisao prava je zaštita čovjeka, a ne samo države."},
      {"id":"mpb05c04","question":"Kako je počela međunarodna zaštita čovjeka?","answer":"Borbom protiv ropstva i trgovine robljem te razvojem humanitarnog prava.","explanation":"Intenzivniji razvoj slijedi tek nakon Drugog svjetskog rata."},
      {"id":"mpb05c05","question":"Što se promijenilo nakon Drugog svjetskog rata glede ljudskih prava?","answer":"Zaštita se razvija uz relativizaciju državne suverenosti: odnos prema pojedincu više nije u isključivoj nadležnosti države.","explanation":"Većina tih pravila danas ima značaj ius cogensa."},
      {"id":"mpb05c06","question":"Što o pravima čovjeka potvrđuje Povelja UN-a (1945.)?","answer":"Vjeru u temeljna prava čovjeka, dostojanstvo i vrijednost čovjeka te ravnopravnost žena i muškaraca.","explanation":"Na tom temelju ustanovljena je Komisija za ljudska prava."},
      {"id":"mpb05c07","question":"Kada je usvojena Opća deklaracija o ljudskim pravima?","answer":"10. prosinca 1948. — taj se dan slavi kao Dan prava čovjeka.","explanation":"To je katalog neotuđivih ljudskih prava."},
      {"id":"mpb05c08","question":"Što kaže čl. 1. Opće deklaracije o ljudskim pravima?","answer":"Sva se ljudska bića rađaju slobodna i jednaka u dostojanstvu i pravima; obdarena su razumom i sviješću.","explanation":"Trebaju postupati jedni prema drugima u duhu bratstva."},
      {"id":"mpb05c09","question":"Koji je pravni značaj Opće deklaracije?","answer":"Zajedničko mjerilo postignuća svih naroda; zadobila je podršku novih država kao instrument koji definira običajna pravila.","explanation":"Danas je iskaz progresivnog razvoja i prava na snazi."},
      {"id":"mpb05c10","question":"Koja su dva međunarodna pakta iz 1966.?","answer":"Pakt o građanskim i političkim pravima te Pakt o ekonomskim, socijalnim i kulturnim pravima.","explanation":"Prvi nadzire Odbor za ljudska prava, drugi Odbor za ekonomska, socijalna i kulturna prava."},
      {"id":"mpb05c11","question":"Koje su važnije konvencije o ljudskim pravima i godine?","answer":"O genocidu 1948., o rasnoj diskriminaciji 1966., o diskriminaciji žena 1979., o pravima djeteta 1989., o osobama s invaliditetom 2006.","explanation":"Uz njih: konvencije o ropstvu iz 1926. i 1956."},
      {"id":"mpb05c12","question":"Koji su regionalni dokumenti o ljudskim pravima?","answer":"Europska konvencija (1950.), Američka konvencija (1969.) i Afrička povelja za prava čovjeka i naroda (1981.).","explanation":"Europska konvencija je donesena u okviru Vijeća Europe."},
      {"id":"mpb05c13","question":"Što je Agenda 2030 za održivi razvoj?","answer":"Plan akcije UN-a usvojen u Općoj skupštini 25. rujna 2015., s 17 ciljeva i 169 točaka, za sljedećih 15 godina.","explanation":"Usmjerena je na čovjeka, planet, napredak, mir i suradnju."},
      {"id":"mpb05c14","question":"Koji su odbori osnovani za provedbu međunarodnih dokumenata o ljudskim pravima?","answer":"Npr. Odbor za ljudska prava, Odbor za ekonomska, socijalna i kulturna prava, za rasnu diskriminaciju, za žene, za sprječavanje mučenja, za prava djeteta.","explanation":"Nadzire se putem periodičnih izvješća i pritužbi."},
      {"id":"mpb05c15","question":"Koji su uvjeti pritužbe pojedinca Odboru za ljudska prava?","answer":"Podnositelj je žrtva i prijava nije anonimna; Odbor je podnosi državi na očitovanje u roku od šest mjeseci.","explanation":"Sankcija je izvješće Odbora Općoj skupštini UN-a."},
      {"id":"mpb05c16","question":"Koji su uvjeti postupka pred Europskim sudom za ljudska prava?","answer":"Povreda prava iz Konvencije od javne vlasti, tužitelj je žrtva, nije anoniman, iscrpljena domaća sredstva, nakon stupanja Konvencije na snagu.","explanation":"Rok za podnošenje zahtjeva je četiri mjeseca od konačne odluke (Protokol br. 15, od 1. veljače 2022.; ranije šest mjeseci)."},
      {"id":"mpb05c17","question":"Koje su mjere osiguranja izvršenja prava iz konvencija?","answer":"Nadležnost Međunarodnog suda u sporu o tumačenju, pritužbe pojedinaca i periodična izvješća o provedbi dokumenta.","explanation":"Mjere ovise o pojedinoj konvenciji."}
    ],
    quiz: [
      {"id":"mpb05q01","question":"Argument u prilog subjektiviteta pojedinca u međunarodnom pravu je:","options":["pravo na diplomatsku zaštitu svoje države","njegova odgovornost za međunarodne zločine","sklapanje međunarodnih ugovora s državama članicama","članstvo u univerzalnim međuvladinim organizacijama"],"correct":1},
      {"id":"mpb05q02","question":"Opća deklaracija o ljudskim pravima usvojena je:","options":["10. prosinca 1948.","24. listopada 1945.","16. prosinca 1966.","4. studenoga 1950."],"correct":0},
      {"id":"mpb05q03","question":"Međunarodni paktovi o ljudskim pravima doneseni su:","options":["1948.","1950.","1966.","1989."],"correct":2},
      {"id":"mpb05q04","question":"Konvencija o pravima djeteta donesena je:","options":["1948.","1966.","1979.","1989."],"correct":3},
      {"id":"mpb05q05","question":"Afrička povelja za prava čovjeka i naroda donesena je:","options":["1981.","1950.","1969.","2006."],"correct":0},
      {"id":"mpb05q06","question":"Pritužbu pojedinca zbog povrede Pakta o građanskim i političkim pravima razmatra:","options":["Europski sud za ljudska prava","Međunarodni sud u Haagu","Odbor za ljudska prava","Vijeće sigurnosti UN-a"],"correct":2},
      {"id":"mpb05q07","question":"Prema Općoj deklaraciji, prvi članak govori da se ljudska bića rađaju:","options":["jednaka u pravima, ali ne i u dužnostima prema državi","slobodna i jednaka u dostojanstvu i pravima","slobodna samo u okviru državne suverenosti i zakona","jednaka samo pred zakonom svoje države"],"correct":1},
      {"id":"mpb05q08","question":"Plan akcije UN-a usvojen 25. rujna 2015. sadrži:","options":["17 ciljeva i 169 točaka","10 ciljeva i 100 točaka","30 načela i 54 točke","7 ciljeva i 70 točaka"],"correct":0},
      {"id":"mpb05q09","question":"Prema Povelji UN-a, ustanovljena je radi zaštite ljudskih prava:","options":["Komisija za međunarodno pravo","Komisija za ljudska prava","Starateljsko vijeće UN-a","Vijeće za razoružanje"],"correct":1},
      {"id":"mpb05q10","question":"Za postupak pred Europskim sudom za ljudska prava NIJE potrebno da:","options":["tužitelj bude žrtva same povrede","budu iscrpljena sva domaća pravna sredstva","tužba ne bude anonimna","prije toga odluči Vijeće sigurnosti"],"correct":3},
      {"id":"mpb05q11","question":"Solidaristička škola smatra da razvoj ljudskih prava ide:","options":["na uštrb državne suverenosti","u korist državne suverenosti","bez ikakva utjecaja na suverenost","samo uz pristanak svih država"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpb05f01","sentence":"Dan prava čovjeka slavi se na obljetnicu usvajanja Opće _______ o ljudskim pravima.","answer":"deklaracije","hint":"Dokument iz 1948., nije obvezujući ugovor."},
      {"id":"mpb05f02","sentence":"Većina pravila o zaštiti ljudskih prava danas ima značaj ius _______.","answer":"cogensa","hint":"Imperativne norme općeg međunarodnog prava."},
      {"id":"mpb05f03","sentence":"Američka konvencija o ljudskim pravima donesena je 1969., a Europska konvencija _______.","answer":"1950","hint":"Godina nakon Opće deklaracije i Konvencije o genocidu."},
      {"id":"mpb05f04","sentence":"Odbor za ljudska prava podnosi pritužbu državi na očitovanje u roku od _______ mjeseci.","answer":"šest","hint":"Broj mjeseci piše se riječju, ne znamenkom."},
      {"id":"mpb05f05","sentence":"Prema Povelji UN-a ustanovljena je Komisija za ljudska _______.","answer":"prava","hint":"Imenica u množini, nastavak naziva komisije."},
      {"id":"mpb05f06","sentence":"Prije Drugog svjetskog rata zaštita čovjeka započela je borbom protiv ropstva i trgovine _______.","answer":"robljem","hint":"Instrumental imenice „rob“."}
    ],
    learn: {
      id: "mpb05lrn",
      title: "Pojedinac i međunarodna zaštita čovjeka",
      content: `<h3>Pojedinac kao subjekt međunarodnog prava</h3>
<p>Klasično je međunarodno pravo bilo pravo država, a pojedinac je bio samo objekt, pa je pitanje je li čovjek subjekt međunarodnog prava dugo sporno. <strong>Argumenti u prilog subjektiviteta</strong> pojedinca: njegova <strong>odgovornost za međunarodne zločine</strong>, o kojoj odlučuju međunarodni kazneni sudovi i tribunali (ICTY, ICTR, ICC); uz to pojedinac je <strong>krajnji adresat</strong> pravila. S druge strane, pojedinac se shvaća kao <strong>objekt</strong> kad pravila vrijede za njega, ali ih provode države.</p>
<p><strong>Solidaristička škola</strong> naglašava da razvoj zaštite ljudskih prava ide <strong>na uštrb državne suverenosti</strong>: smisao pravnog poretka je čovjek, a ne država.</p>

<h3>Razvoj međunarodne zaštite čovjeka</h3>
<ul>
<li><strong>Početak</strong>: borba protiv ropstva i trgovine robljem te razvoj humanitarnog prava.</li>
<li><strong>Nakon Drugog svjetskog rata</strong>: ubrzani razvoj zaštite ljudskih prava uz <strong>relativizaciju državne suverenosti</strong>; odnos prema pojedincu više nije u isključivoj nadležnosti države.</li>
<li>Većina tih pravila danas ima značaj <strong>ius cogensa</strong>.</li>
<li><strong>Povelja UN-a (1945.)</strong> potvrđuje vjeru u temeljna prava čovjeka, dostojanstvo i vrijednost čovjeka te ravnopravnost žena i muškaraca. Ustanovljena je i <strong>Komisija za ljudska prava</strong> (2006. zamijenilo ju je Vijeće za ljudska prava).</li>
</ul>

<h3>Opća deklaracija o ljudskim pravima (1948.)</h3>
<p>Usvojena je <strong>10. prosinca 1948.</strong>, pa se taj dan slavi kao <strong>Dan prava čovjeka</strong>. Sadrži <strong>katalog neotuđivih ljudskih prava</strong>. Članak 1.: <em>sva se ljudska bića rađaju slobodna i jednaka u dostojanstvu i pravima; obdarena su razumom i sviješću i trebaju postupati jedni prema drugima u duhu bratstva</em>. Deklaracija je zamišljena kao zajedničko mjerilo postignuća svih naroda i nacija, kako bi se postupnim domaćim i međunarodnim mjerama osiguralo opće i djelotvorno priznanje i primjena prava.</p>
<p>Zadobila je sveopću podršku novih država kao instrument koji definira običajna pravila; danas je iskaz <strong>progresivnog razvoja i prava na snazi</strong>. Među pravima su: pravo na život, slobodu i osobnu sigurnost, zabrana ropstva, zabrana samovoljnog uhićenja, zatvora i izgona, zabrana mučenja i okrutnog, nečovječnog ili ponižavajućeg postupanja, pravo biti priznat kao osoba, pravo na rad i naknadu za rad, odmor, životni standard, socijalnu sigurnost, obrazovanje i jednakost pred zakonom.</p>

<h3>Međunarodni dokumenti o ljudskim pravima</h3>
<table><thead><tr><th>Vrsta</th><th>Dokument (godina)</th></tr></thead><tbody>
<tr><td>Paktovi</td><td>o građanskim i političkim pravima (1966.); o ekonomskim, socijalnim i kulturnim pravima (1966.)</td></tr>
<tr><td>Konvencije</td><td>o ropstvu (1926. i 1956.); o sprječavanju i kažnjavanju genocida (1948.); o ukidanju rasne diskriminacije (1966.); o ukidanju diskriminacije žena (1979.); o pravima djeteta (1989.); o zaštiti osoba s invaliditetom (2006.)</td></tr>
<tr><td>Regionalni dokumenti</td><td>Europska konvencija za zaštitu ljudskih prava i temeljnih sloboda (1950.); Američka konvencija o ljudskim pravima (1969.); Afrička povelja za prava čovjeka i naroda (1981.)</td></tr>
</tbody></table>

<h3>Agenda 2030 za održivi razvoj</h3>
<p>Najnovija težnja 21. stoljeća je Agenda 2030 (Agenda for Sustainable Development), <strong>plan akcije UN-a</strong> usvojen u Općoj skupštini <strong>25. rujna 2015.</strong>, usmjeren na napore, ciljeve i aktivnosti u sljedećih 15 godina. Sadrži <strong>17 ciljeva i 169 točaka</strong> usmjerenih na čovjeka, planet, napredak, mir i suradnju. Ciljevi uključuju okončanje siromaštva i gladi, zdrav život, obrazovanje, spolnu jednakost, dostupnost vode, zaštitu okoliša te mir, pravdu i djelotvorne institucije.</p>

<h3>Odbori i mjere osiguranja izvršenja</h3>
<p>Za provedbu dokumenata osnovani su odbori: Odbor za ljudska prava (Human Rights Committee), Odbor za ekonomska, socijalna i kulturna prava, Odbor za uklanjanje rasne diskriminacije, Odbor za uklanjanje diskriminacije prema ženama, Odbor za sprječavanje mučenja, Odbor za prava djeteta i drugi. Mjere osiguranja izvršenja prava iz konvencija su:</p>
<ul>
<li>nadležnost Međunarodnog suda u slučaju spora o tumačenju i primjeni;</li>
<li><strong>pritužbe pojedinaca</strong>;</li>
<li><strong>periodična izvješća</strong> o mjerama poduzetim u provedbi dokumenta.</li>
</ul>
<p><strong>Pritužba Odboru za ljudska prava</strong> zbog kršenja prava iz Pakta o građanskim i političkim pravima: podnositelj mora biti žrtva, prijava ne smije biti anonimna, Odbor je podnosi državi na očitovanje u roku od šest mjeseci. Sankcija je podnošenje izvješća Odbora Općoj skupštini UN-a.</p>

<h3>Postupak pred Europskim sudom za ljudska prava</h3>
<ul>
<li>povreda prava iz Europske konvencije;</li>
<li>počinitelj mora biti javna vlast;</li>
<li>tužitelj mora biti žrtva povrede, a prijava ne smije biti anonimna;</li>
<li>iscrpljena su sva domaća pravna sredstva;</li>
<li>povrede se odnose na vrijeme nakon stupanja Konvencije na snagu za tuženu državu;</li>
<li>zahtjev se podnosi unutar četiri mjeseca od konačne domaće odluke (Protokol br. 15, na snazi od 1. veljače 2022.; ranije je rok bio šest mjeseci, kako stoji u starijim izvorima).</li>
</ul>

<h3>Na ispitu se pita</h3>
<p>Pojedinac kao subjekt međunarodnog prava (argumenti za i protiv), Opća deklaracija 1948. i njezin značaj, paktovi iz 1966. te uvjeti pokretanja postupka pred Europskim sudom za ljudska prava.</p>`
    }
  },

  drzavljaniStranci: {
    id: "mpb06cat",
    name: "Državljani i stranci, ekstradicija, izbjeglice, manjine",
    icon: "fa-id-card",
    color: "#b45309",
    flashcards: [
      {"id":"mpb06c01","question":"Što je državljanstvo?","answer":"Pravna veza između države i osobe kojoj je podijelila svoje državljanstvo; ukupnost vlasti koju država vrši nad svojim državljanima.","explanation":"Država vlast nad čovjekom vrši na temelju državljanstva ili činjenice boravka na njezinu području."},
      {"id":"mpb06c02","question":"Čija je nadležnost uređenje državljanstva i što je ograničava?","answer":"Unutarnja (isključiva) nadležnost države; međunarodno pravo ograničava slobodu zakonodavstava, npr. čl. 15. Opće deklaracije.","explanation":"Čl. 15. Opće deklaracije: svatko ima pravo na državljanstvo."},
      {"id":"mpb06c03","question":"Koja se dva načela primjenjuju pri stjecanju državljanstva rođenjem?","answer":"Jus soli (rođenjem na području države) i jus sanguinis (podrijetlom roditelja).","explanation":"RH se primarno oslanja na podrijetlo roditelja."},
      {"id":"mpb06c04","question":"Kako se u RH stječe državljanstvo rođenjem?","answer":"Primarno podrijetlom: dijete čiji su oba roditelja ili jedan roditelj hrvatski državljani (uz uvjete ako je rođeno u inozemstvu).","explanation":"Dijete rođeno ili nađeno u RH može ga dobiti ako su roditelji nepoznati, nepoznata državljanstva ili bez državljanstva."},
      {"id":"mpb06c05","question":"Kada djetetu prestaje hrvatsko državljanstvo stečeno rođenjem u RH?","answer":"Ako se do navršene 14. godine utvrdi da su mu oba roditelja strani državljani.","explanation":"Dijete rođeno u inozemstvu s jednim hrvatskim roditeljem mora se do 21. godine prijaviti radi upisa."},
      {"id":"mpb06c06","question":"Tko je apatrid?","answer":"Osoba koju nijedna država ne priznaje svojim državljaninom (rođenje bez državljanstva ili gubitak bez stjecanja novog).","explanation":"Suprotnost je bipatrid/polipatrid, osoba s dva ili više državljanstava."},
      {"id":"mpb06c07","question":"Tko je bipatrid, odnosno polipatrid?","answer":"Osoba koju dvije ili više država smatraju svojim državljaninom.","explanation":"Nastaje stjecanjem više državljanstava rođenjem ili stjecanjem novog bez gubitka prijašnjeg."},
      {"id":"mpb06c08","question":"Što je ekspatrijacija?","answer":"Postupak u kojem osoba gubi državljanstvo jedne države i stječe državljanstvo druge.","explanation":"Ne miješati s ekstradicijom, izručenjem počinitelja."},
      {"id":"mpb06c09","question":"Što je naturalizacija (prirođenje)?","answer":"Postupak kojim država, na zamolbu pojedinca, njemu daje svoje državljanstvo.","explanation":"Diskrecijsko pravo države: može odbiti bez obrazloženja i postaviti uvjete; za supružnika je postupak pojednostavljen."},
      {"id":"mpb06c10","question":"Koji su uvjeti prirođenja u RH?","answer":"Najmanje 18 godina, otpust iz stranog državljanstva, 8 godina neprekidnog boravka uz stalni boravak, znanje jezika i kulture, poštovanje poretka.","explanation":"Stranac u braku s hrvatskim državljaninom može steći državljanstvo i ako ne ispunjava sve uvjete."},
      {"id":"mpb06c11","question":"Što propisuju konvencije o državljanstvu udate žene?","answer":"Ni udaja ni rastava braka ne povlače automatski promjenu državljanstva žene.","explanation":"Konvencija o državljanstvu udate žene (1957.) i Konvencija o ukidanju diskriminacije žena (1979.)."},
      {"id":"mpb06c12","question":"Što je ekstradicija?","answer":"Formalno izručenje osobe od jedne države drugoj, koja ju je zatražila, radi suđenja i kažnjavanja.","explanation":"Ne postoji opća obveza po običajnom pravu: vrši se temeljem učtivosti ili primjenom ugovora."},
      {"id":"mpb06c13","question":"Što znači načelo aut punire aut dedere?","answer":"Država ili sama kažnjava počinitelja ili ga izručuje državi koja je to zatražila.","explanation":"Država u kojoj je djelo počinjeno ima najviše interesa kazniti počinitelja."},
      {"id":"mpb06c14","question":"Što je načelo specijalnosti u ekstradiciji?","answer":"Izručenoj se osobi smije suditi samo za zločine sadržane u zahtjevu za izručenje.","explanation":"Država koja je dobila izručenje ne smije suditi za druge zločine."},
      {"id":"mpb06c15","question":"Zbog čega se može odbiti zahtjev za ekstradiciju?","answer":"Zločin je počinjen na području zamoljene države, djelo nije kažnjivo u njoj, pravomoćna osuda, političko djelo ili strah od progona.","explanation":"Progon npr. zbog vjerskih razloga ili političkog uvjerenja."},
      {"id":"mpb06c16","question":"Što je diplomatska zaštita stranaca?","answer":"Intervencija države čiji je stranac državljanin, a nakon iscrpljenja domaćih pravnih lijekova države boravka.","explanation":"Stranac je podvrgnut vlasti države boravka, ali ga država državljanstva ima pravo štititi."},
      {"id":"mpb06c17","question":"Pod kojim je uvjetima dopuštena eksproprijacija imovine stranaca?","answer":"Nije zabranjena (izraz suverenosti), ali uz javni interes, određenu vrstu imovine i isplatu naknade.","explanation":"Sva tri uvjeta moraju biti ispunjena."},
      {"id":"mpb06c18","question":"Što je azil i tko ga ne uživa?","answer":"Diskrecijsko pravo države da pruži utočište; ne uživaju ga obični zločinci, teroristi, ubojice državnih glavara i osobe protivne načelima UN-a.","explanation":"Opća deklaracija jamči pravo tražiti i uživati utočište, ne i za nepolitičke zločine."},
      {"id":"mpb06c19","question":"Tko je izbjeglica prema Konvenciji o pravnom položaju izbjeglica (1951.)?","answer":"Osoba izvan zemlje svog državljanstva koja se boji progona zbog rase, vjere, političkog mišljenja i sl., a ne može ili ne želi koristiti zaštitu svoje zemlje.","explanation":"Brigu vodi Ured Visokog povjerenika za izbjeglice (UNHCR), privremeno tijelo UN-a od 1951."},
      {"id":"mpb06c20","question":"Što je načelo non-refoulement?","answer":"Zabrana vraćanja izbjeglice u zemlju u kojoj bi mu zbog rase, vjere ili političkog mišljenja bila ugrožena sloboda ili život.","explanation":"Uređeno čl. 33. Konvencije o statusu izbjeglica iz 1951."},
      {"id":"mpb06c21","question":"Što je manjina i koje su vrste zaštite manjina?","answer":"Nedominantna skupina s etničkim, vjerskim ili jezičnim značajkama različitim od ostalih; zaštita je apsolutna ili relativna.","explanation":"Apsolutna: sadržaj prava je određen; relativna: jednakost s ostalim državljanima."},
      {"id":"mpb06c22","question":"Koja su temeljna prava manjina?","answer":"Pravo na opstanak, jednakost, zastupljenost u političkom odlučivanju, slobodu uporabe jezika i vlastite institucije.","explanation":"Čl. 27. Pakta o građanskim i političkim pravima naglašava obvezu trpljenja, ne aktivne činidbe."}
    ],
    quiz: [
      {"id":"mpb06q01","question":"Državljanstvo stečeno rođenjem na području države temelji se na načelu:","options":["jus sanguinis","jus soli","jus cogens","jus gentium"],"correct":1},
      {"id":"mpb06q02","question":"Osoba koju nijedna država ne smatra svojim državljaninom je:","options":["bipatrid","polipatrid","ekspatrijant","apatrid"],"correct":3},
      {"id":"mpb06q03","question":"Prema načelu specijalnosti u ekstradiciji, izručena osoba se smije suditi:","options":["za sve zločine koje je ikada počinila u životu","samo za zločine iz zahtjeva za izručenje","samo za politička djela i prekršaje","za djela počinjena tek nakon samog izručenja"],"correct":1},
      {"id":"mpb06q04","question":"Obvezu izručenja počinitelja prema općem običajnom međunarodnom pravu:","options":["država ima uvijek, prema svakoj državi svijeta","država ima samo prema susjednim državama","država nema; vrši se po ugovoru ili učtivosti","država ima samo za zločine protiv mira"],"correct":2},
      {"id":"mpb06q05","question":"Zahtjev za ekstradiciju zamoljena država najčešće odbija kad se radi o:","options":["gospodarskom kaznenom djelu","krađi veće vrijednosti","prometnom kaznenom djelu","političkom djelu"],"correct":3},
      {"id":"mpb06q06","question":"Za stjecanje hrvatskog državljanstva prirođenjem stranac mora imati prijavljen boravak neprekidno:","options":["8 godina","3 godine","5 godina","12 godina"],"correct":0},
      {"id":"mpb06q07","question":"Konvencija o pravnom položaju izbjeglica donesena je:","options":["1948.","1951.","1966.","1977."],"correct":1},
      {"id":"mpb06q08","question":"Diplomatska zaštita stranca dopuštena je tek nakon:","options":["odluke Vijeća sigurnosti UN-a","odluke Opće skupštine UN-a","iscrpljenja domaćih pravnih lijekova","sklapanja posebnog međunarodnog ugovora o azilu"],"correct":2},
      {"id":"mpb06q09","question":"Azil prema Općoj deklaraciji NE uživaju osobe progonjene zbog:","options":["političkog uvjerenja","vjerskih razloga","pripadnosti manjini","nepolitičkog zločina"],"correct":3},
      {"id":"mpb06q10","question":"Okvirna konvencija za zaštitu nacionalnih manjina donesena je:","options":["1995.","1950.","1966.","1992."],"correct":0},
      {"id":"mpb06q11","question":"Postupak kojim država na zamolbu pojedinca daje svoje državljanstvo je:","options":["ekspatrijacija","naturalizacija","ekstradicija","repatrijacija"],"correct":1},
      {"id":"mpb06q12","question":"Pri eksproprijaciji imovine stranaca NIJE uvjet:","options":["javni interes zbog kojeg se imovina oduzima","isplata naknade vlasniku oduzete imovine","određena vrsta imovine, a ne sva imovina","pristanak države državljanstva stranca"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpb06f01","sentence":"Osoba koju nijedna država ne priznaje svojim državljaninom naziva se _______.","answer":"apatrid","hint":"Naziv potječe od grčkog: bez domovine."},
      {"id":"mpb06f02","sentence":"Načelo _______ dopušta da se izručenoj osobi sudi samo za zločine iz zahtjeva za izručenje.","answer":"specijalnosti","hint":"Imenica na -osti; vezana uz uski opseg suđenja."},
      {"id":"mpb06f03","sentence":"Ekstradicija nije obveza po općem međunarodnom pravu, nego se vrši na temelju učtivosti ili _______.","answer":"ugovora","hint":"Izvor prava, uz običaj."},
      {"id":"mpb06f04","sentence":"Postupak kojim država na zamolbu daje državljanstvo stranca naziva se _______.","answer":"naturalizacija","hint":"Imenica na -cija, od latinskog „natura“."},
      {"id":"mpb06f05","sentence":"Državljanstvo rođenjem podrijetlom roditelja temelji se na načelu jus _______.","answer":"sanguinis","hint":"Latinski genitiv; drugo načelo uz jus soli."},
      {"id":"mpb06f06","sentence":"Konvencija o pravnom položaju izbjeglica donesena je _______. godine.","answer":"1951","hint":"Znamenke; početak 1950-ih."},
      {"id":"mpb06f07","sentence":"Stranac za prirođenje u RH mora imati navršenih _______ godina života.","answer":"18","hint":"Granica punoljetnosti."},
      {"id":"mpb06f08","sentence":"Diplomatska zaštita stranaca dopuštena je tek nakon iscrpljenja domaćih pravnih _______.","answer":"lijekova","hint":"Pravni ... su redovni i izvanredni (žalba, revizija)."}
    ],
    learn: {
      id: "mpb06lrn",
      title: "Državljani i stranci, ekstradicija, izbjeglice, manjine",
      content: `<h3>Teritorijalna i personalna suverenost</h3>
<p>Država nad čovjekom vrši vlast ili mu pruža zaštitu na temelju <strong>državljanstva</strong> (personalna suverenost) i na temelju <strong>činjenice boravka</strong> na njezinu području (teritorijalna suverenost).</p>

<h3>Državljanstvo</h3>
<p><strong>Državljanstvo</strong> je pravna veza između države i osobe kojoj je podijelila svoje državljanstvo, tj. ukupnost vlasti koju država vrši nad svojim državljanima. <strong>Državljanin</strong> je osoba koja je po zakonima države stekla njezino državljanstvo, a nije ga po tim zakonima kasnije izgubila. Opća deklaracija o ljudskim pravima (čl. 15.): <em>svatko ima pravo na državljanstvo</em>. Državljanstvo je <strong>unutarnja (isključiva) nadležnost države</strong>, ali međunarodno pravo ograničava slobodu zakonodavstava.</p>

<h3>Stjecanje državljanstva</h3>
<p><strong>Rođenjem</strong> se državljanstvo stječe primjenom dvaju načela: <strong>jus soli</strong> (rođenjem na području države) i <strong>jus sanguinis</strong> (podrijetlom roditelja).</p>
<p><strong>U Republici Hrvatskoj</strong> državljanstvo se stječe primarno podrijetlom roditelja. Podrijetlom stječe hrvatsko državljanstvo dijete:</p>
<ol>
<li>čija su oba roditelja u trenutku rođenja hrvatski državljani;</li>
<li>čiji je jedan roditelj hrvatski državljanin, a dijete je rođeno u RH;</li>
<li>čiji je jedan roditelj hrvatski državljanin, a dijete je rođeno u inozemstvu;</li>
<li>bez državljanstva ili sa stranim državljanstvom, ako su ga prema posebnom zakonu posvojili hrvatski državljani;</li>
<li>rođeno u inozemstvu, čiji je jedan roditelj hrvatski državljanin, ako do 21. godine života bude prijavljeno radi upisa kao hrvatski državljanin.</li>
</ol>
<p>Dijete rođeno ili nađeno na području RH može dobiti hrvatsko državljanstvo i ako su mu oba roditelja nepoznata, nepoznatog državljanstva ili bez državljanstva. Djetetu <strong>prestaje hrvatsko državljanstvo</strong> ako se do navršene 14. godine utvrdi da su mu oba roditelja strani državljani.</p>

<h3>Apatridi, bipatridi, ekspatrijacija</h3>
<table><thead><tr><th>Pojam</th><th>Značenje</th></tr></thead><tbody>
<tr><td>Apatrid</td><td>osoba koju nijedna država ne priznaje svojim državljaninom (rođenje bez državljanstva ili gubitak bez stjecanja novog)</td></tr>
<tr><td>Bipatrid / polipatrid</td><td>osoba koju dvije ili više država smatraju svojim državljaninom (više državljanstava rođenjem ili novo bez gubitka prijašnjeg)</td></tr>
<tr><td>Ekspatrijacija</td><td>postupak u kojem osoba gubi državljanstvo jedne i stječe državljanstvo druge države</td></tr>
<tr><td>Naturalizacija (prirođenje)</td><td>postupak kojim država na zamolbu pojedinca daje svoje državljanstvo</td></tr>
</tbody></table>

<h3>Naturalizacija i prirođenje u RH</h3>
<p>Naturalizacija je <strong>diskrecijsko pravo države</strong>: može odbiti zahtjev bez obrazloženja, postaviti uvjete, a za supružnika je predviđen pojednostavljeni postupak. Prirođenjem može steći hrvatsko državljanstvo stranac koji je podnio zahtjev ako:</p>
<ul>
<li>je navršio 18 godina života;</li>
<li>ima otpust iz stranog državljanstva ili dokaz da će ga dobiti ako bude primljen u hrvatsko;</li>
<li>živi u RH s prijavljenim boravkom 8 godina neprekidno do podnošenja zahtjeva i ima odobren stalni boravak;</li>
<li>poznaje hrvatski jezik i latinično pismo, kulturu i društveno uređenje;</li>
<li>poštuje pravni poredak i običaje, podmirio je dospjela davanja i nema sigurnosnih zapreka.</li>
</ul>
<p><strong>Državljanstvo udate žene</strong>: prema Konvenciji o državljanstvu udate žene (1957.) i Konvenciji o ukidanju svih oblika diskriminacije žena (1979.) ni udaja ni rastava braka ne povlače automatski promjenu državljanstva. Stranac u braku s hrvatskim državljaninom, kojem je odobren stalni boravak i koji živi u RH, može steći državljanstvo iako ne ispunjava pojedine uvjete.</p>

<h3>Ekstradicija — pojam i uvjeti</h3>
<p><strong>Ekstradicija</strong> je formalno izručenje osobe (zločinca) od jedne države drugoj, koja ju je zatražila, radi suđenja i kažnjavanja. <strong>Nikad nije postala obvezom država prema općem međunarodnom pravu</strong>; vrši se na temelju učtivosti ili primjenom ugovora. Razlog nastanka: država ne sudi za zločine počinjene izvan svojeg teritorija, a država u kojoj je djelo počinjeno ima najviše interesa kazniti počinitelja. Vodeće načelo je <strong>aut punire aut dedere</strong> (ili kazni ili izruči).</p>
<ul>
<li><strong>Načelo specijalnosti</strong>: država kojoj je izručenje odobreno smije suditi samo za zločine sadržane u zahtjevu za izručenje, ne za druge.</li>
<li><strong>Razlozi odbijanja</strong> zahtjeva: zločin je počinjen na području zamoljene države; djelo nije predviđeno u njezinu zakonu; postoji pravomoćna osuda; riječ je o <strong>političkom djelu</strong>; sumnja se da bi izručena osoba bila progonjena zbog npr. vjerskih razloga ili političkog uvjerenja.</li>
</ul>
<p>Ne miješati ekstradiciju s ekspatrijacijom (gubitak državljanstva).</p>

<h3>Stranci</h3>
<p><strong>Stranac</strong> je osoba koja nije državljanin zemlje u kojoj se nalazi. Podvrgnut je vlasti države boravka, ali ga država čiji je državljanin ima pravo štititi. Država boravak stranaca uređuje sama i/ili ugovorima. Država državljanstva može intervenirati: <strong>diplomatska zaštita</strong> pruža se nakon iscrpljenja domaćih pravnih lijekova.</p>
<p><strong>Eksproprijacija imovine stranaca</strong> nije zabranjena — izraz je suverenosti države — ali samo uz ispunjenje uvjeta: javni interes, određena vrsta imovine i isplata naknade.</p>

<h3>Azil</h3>
<p>Azil je <strong>diskrecijsko pravo države</strong>. Opća deklaracija (1948.) jamči pravo svakoga da traži i uživa utočište, ali ne za osobe progonjene zbog nepolitičkog zločina ili djela protivnog načelima UN-a. Azil ne uživaju: obični zločinci, teroristi, ubojice državnih glavara i osobe koje se političkim sredstvima bore za djelatnosti suprotne načelima međunarodnog prava (rasizam, genocid).</p>

<h3>Izbjeglice</h3>
<p>Nakon Prvog svjetskog rata uvedena je posebna putovnica za izbjeglice, a nakon Drugog osnovan je <strong>Ured Visokog povjerenika za izbjeglice (UNHCR)</strong>, privremeno tijelo UN-a od 1951. <strong>Konvencija o pravnom položaju izbjeglica (1951.)</strong> određuje da je izbjeglica osoba izvan zemlje svog državljanstva koja se boji progona zbog rase, vjere, političkog mišljenja i sl. te se ne želi ili ne može koristiti zaštitom svoje zemlje. Status nema osoba pravomoćno osuđena za teško kazneno djelo koja predstavlja opasnost za društvo te zemlje, niti tko je počinio ratni zločin, zločin protiv čovječnosti ili djelo protivno načelima UN-a. Od 1977. govori se o <em>izbjeglicama i raseljenim osobama</em>: osobama koje su zbog straha za život napustile domove, neovisno o tome jesu li unutar granica svoje zemlje ili u inozemstvu.</p>
<p><strong>Prava izbjeglica</strong>: zaštita jednaka onoj koju država pruža svojim državljanima (industrijsko i intelektualno vlasništvo, osnovno obrazovanje, vjerske slobode, pristup sudovima, radno zakonodavstvo) i zaštita jednaka onoj koju pruža strancima (stjecanje nekretnina i pokretnina, slobodne profesije, izbor mjesta boravka, slobodno kretanje).</p>
<p><strong>Načelo non-refoulement</strong> (čl. 33. Konvencije 1951.): zabrana vraćanja izbjeglice u državu u kojoj bi mu bili ugroženi život ili sloboda zbog rase, vjere, državljanstva, članstva u društvenoj skupini ili političkog mišljenja.</p>

<h3>Međunarodna zaštita manjina</h3>
<p><strong>Manjina</strong> je nedominantna skupina građana čiji pripadnici imaju etničke, vjerske ili jezične značajke različite od ostalog pučanstva te iskazuju osjećaj uzajamne solidarnosti usmjeren na očuvanje svojih obilježja. Zaštita može biti <strong>apsolutna</strong> (sadržaj prava je određen ili dovoljno odrediv) ili <strong>relativna</strong> (osigurana jednakost s ostalim državljanima u pravima i postupku).</p>
<p>Temeljna prava manjina: pravo na opstanak, na jednakost, na zastupljenost u političkom odlučivanju, na slobodu uporabe jezika i na vlastite institucije. Izvori:</p>
<ul>
<li>Europska konvencija za zaštitu ljudskih prava i temeljnih sloboda (1950.) — zabrana diskriminacije zbog pripadnosti manjini;</li>
<li>Međunarodni pakt o građanskim i političkim pravima (1966.), čl. 27. — pripadnicima etničkih, vjerskih ili jezičnih manjina ne smije se uskratiti pravo na vlastitu kulturu, jezik i vjeru; naglasak je na obvezi trpljenja, ne na aktivnoj činidbi;</li>
<li>Europska povelja o regionalnim ili manjinskim jezicima (1992.) — neotuđivo pravo na njihovu uporabu;</li>
<li>Okvirna konvencija za zaštitu nacionalnih manjina (1995.) — obveza država da načela unesu u svoje zakonodavstvo.</li>
</ul>

<h3>Na ispitu se pita</h3>
<p>Ekstradicija — pojam i uvjeti (formalno izručenje radi suđenja i kažnjavanja; nije obveza po općem pravu, temelji se na učtivosti ili ugovoru; načelo specijalnosti), te državljanstvo i prirođenje.</p>`
    }
  },

  kaznenaOdgovornost: {
    id: "mpb07cat",
    name: "Kaznena odgovornost pojedinca i međunarodni kazneni sudovi",
    icon: "fa-gavel",
    color: "#9f1239",
    flashcards: [
      {"id":"mpb07c01","question":"Koji su najstariji zločini prema međunarodnom pravu?","answer":"Piratstvo i ropstvo.","explanation":"Zločini vezani uz moderno humanitarno pravo (genocid, zločini protiv čovječnosti, ratni zločini, agresija) nastali su kasnije."},
      {"id":"mpb07c02","question":"Koja su četiri zločina vezana uz moderno međunarodno humanitarno pravo?","answer":"Genocid, zločin protiv čovječnosti, ratni zločin i agresija.","explanation":"Upravo ta četiri zločina čine stvarnu nadležnost Međunarodnog kaznenog suda."},
      {"id":"mpb07c03","question":"Koji je glavni prigovor međunarodnim kaznenim sudovima?","answer":"Selektivnost: sude se pobijeđeni ili se predmeti biraju po političkim kriterijima.","explanation":"Primjer su suđenja pobijeđenima u Drugom svjetskom ratu."},
      {"id":"mpb07c04","question":"Što je predviđao Versajski mirovni ugovor (1919.) o kaznenom sudu?","answer":"Međunarodni kazneni tribunal od pet sudaca za suđenje njemačkom caru.","explanation":"Teret: „teške povrede međunarodnog morala i svetosti ugovora“. Tribunal nije ostvaren."},
      {"id":"mpb07c05","question":"Kojim aktom je osnovan sud u Nürnbergu?","answer":"Londonskim sporazumom (sa Statutom) od 8. kolovoza 1945.","explanation":"Svrha: kažnjavanje glavnih nacističkih zločinaca."},
      {"id":"mpb07c06","question":"Kako je osnovan sud u Tokiju?","answer":"Posebnim proglasom vrhovnog zapovjednika savezničkih snaga (sa Statutom) 19. siječnja 1946.","explanation":"Svrha: kažnjavanje japanskih dužnosnika; nadležnost je slična nürnberškoj."},
      {"id":"mpb07c07","question":"Koji su zločini u nadležnosti sudova u Nürnbergu i Tokiju?","answer":"Zločini protiv mira, ratni zločini i zločini protiv čovječnosti.","explanation":"Zločin protiv mira = planiranje, pripremanje, poticanje ili vođenje agresivnog rata ili zavjera radi toga."},
      {"id":"mpb07c08","question":"Kako je osnovan Međunarodni kazneni tribunal za bivšu Jugoslaviju (ICTY)?","answer":"Rezolucijom 827 Vijeća sigurnosti UN-a od 25. svibnja 1993., temeljem Glave VII Povelje.","explanation":"Prethodila mu je rezolucija 808/1993 kojom je VS zatražilo izvješće glavnog tajnika."},
      {"id":"mpb07c09","question":"Koja je stvarna nadležnost ICTY-a?","answer":"Teška kršenja Ženevskih konvencija, kršenje zakona i običaja ratovanja, genocid, zločini protiv čovječnosti.","explanation":"Ograničena je na pravo koje je izvan svake sumnje dio međunarodnog običajnog prava."},
      {"id":"mpb07c10","question":"Koja je prostorna i vremenska nadležnost ICTY-a?","answer":"Zločini na području bivše Jugoslavije, počinjeni od 1. siječnja 1991.","explanation":"Nema vremenske granice na kraju; ratione loci i temporis vežu ga uz sukob na tom području."},
      {"id":"mpb07c11","question":"Kako i zašto je osnovan Tribunal za Ruandu (ICTR)?","answer":"Rezolucijom VS-a 955 (1994.) temeljem Glave VII; sjedište mu je u Arushi (Tanzanija).","explanation":"Odnosi se u cijelosti na nemeđunarodni oružani sukob, pa je stvarna nadležnost prilagođena tome."},
      {"id":"mpb07c12","question":"Koja je stvarna i vremenska nadležnost ICTR-a?","answer":"Genocid, zločini protiv čovječnosti, kršenje čl. 3. zajedničkog Ženevskim konvencijama i Protokola II; 1.1.–31.12.1994.","explanation":"Za razliku od ICTY-a, nema teških kršenja Ženevskih konvencija jer je sukob nemeđunarodni."},
      {"id":"mpb07c13","question":"Što je Rezidualni mehanizam?","answer":"Privremena institucija VS-a (2010.) koja nastavlja nadležnost i funkcije ad hoc tribunala i čuva njihovo nasljeđe.","explanation":"Ima dva ogranka: za Ruandu (Arusha, 2012.) i za bivšu Jugoslaviju (Haag, 2013.)."},
      {"id":"mpb07c14","question":"Na čemu se temelji Međunarodni kazneni sud (ICC)?","answer":"Na Rimskom statutu iz 1998.; sjedište mu je u Haagu.","explanation":"Statut je međunarodna konvencija otvorena svim državama; na snagu je stupio 2002."},
      {"id":"mpb07c15","question":"Koji zločini su u nadležnosti ICC-a (ratione materiae)?","answer":"Genocid, zločin protiv čovječnosti, ratni zločin i agresija.","explanation":"Za razliku od ad hoc tribunala, uključena je i agresija."},
      {"id":"mpb07c16","question":"Tko je pred ICC-om odgovoran (ratione personae)?","answer":"Fizičke osobe koje su u vrijeme počinjenja djela navršile 18 godina.","explanation":"Odgovornost je individualna; država kao takva ne može biti optužena."},
      {"id":"mpb07c17","question":"Kako ICC određuje nadležnost ratione temporis i loci?","answer":"Za zločine nakon stupanja Statuta na snagu za svaku državu; na području države stranke ili treće države (posebnim sporazumom).","explanation":"Zbog zločina na području države stranke sudi se svim osumnjičenicima, neovisno o njihovu državljanstvu."},
      {"id":"mpb07c18","question":"Što je zločin genocida prema Konvenciji iz 1948.?","answer":"Radnje protiv nacionalne, etničke, rasne ili vjerske skupine s namjerom njezina potpunog ili djelomičnog fizičkog uništenja.","explanation":"Pet radnji, među njima ubojstvo, uvjeti života koji vode uništenju i prisilno premještanje djece."},
      {"id":"mpb07c19","question":"Koji je ključni element zločina protiv čovječnosti?","answer":"Sustavan i rasprostranjen napad protiv civilnog stanovništva.","explanation":"Primjeri: ubojstvo, istrebljenje, zarobljavanje, protjerivanje, mučenje, silovanje, progoni."},
      {"id":"mpb07c20","question":"Što su internacionalizirani (hibridni) sudovi?","answer":"Treća generacija međunarodnih kaznenih sudova: mješovito međunarodno i domaće osoblje, primjena međunarodnog i domaćeg prava.","explanation":"Primjeri: Specijalni sud za Sierra Leone, Izvanredna vijeća u Kambodži, vijeća na Kosovu i Istočnom Timoru."}
    ],
    quiz: [
      {"id":"mpb07q01","question":"Sud u Nürnbergu osnovan je:","options":["Londonskim sporazumom sa Statutom","rezolucijom Vijeća sigurnosti UN-a","Rimskim statutom iz 1998.","posebnim proglasom saveznika"],"correct":0},
      {"id":"mpb07q02","question":"ICTY je osnovan:","options":["Rimskim statutom iz 1998. godine","rezolucijom Opće skupštine UN-a iz 1993.","rezolucijom Vijeća sigurnosti UN-a","Versajskim mirovnim ugovorom iz 1919."],"correct":2},
      {"id":"mpb07q03","question":"Što od navedenog NIJE u stvarnoj nadležnosti ICTR-a?","options":["genocid","zločini protiv čovječnosti","kršenje čl. 3. zajedničkog Ženevskim konvencijama","teška kršenja Ženevskih konvencija iz 1949."],"correct":3},
      {"id":"mpb07q04","question":"Sjedište Tribunala za Ruandu bilo je u:","options":["Haagu","Arushi","Nürnbergu","Ženevi"],"correct":1},
      {"id":"mpb07q05","question":"Vremenska nadležnost ICTR-a obuhvaća razdoblje:","options":["od 1. siječnja 1991. nadalje","od 1945. do 1950. godine","od 1. srpnja 2002. nadalje","samo tijekom 1994. godine"],"correct":3},
      {"id":"mpb07q06","question":"Koji od navedenih zločina NIJE u stvarnoj nadležnosti Međunarodnog kaznenog suda?","options":["genocid nad skupinom","zločin protiv čovječnosti","ratni zločin u sukobu","piratstvo na moru"],"correct":3},
      {"id":"mpb07q07","question":"Pred Međunarodnim kaznenim sudom može biti odgovorna:","options":["svaka država stranka Statuta","osoba starija od 18 godina","svaka međunarodna organizacija","samo osoba iz države stranke"],"correct":1},
      {"id":"mpb07q08","question":"Zločin protiv čovječnosti zahtijeva:","options":["namjeru uništenja nacionalne skupine","oružani sukob između dviju država","sustavan napad na civilno stanovništvo","pojedinačno ubojstvo ratnog zarobljenika"],"correct":2},
      {"id":"mpb07q09","question":"Rezidualni mehanizam za ad hoc tribunale ustanovljen je:","options":["odlukom Opće skupštine UN-a 2010.","Rimskim statutom iz 1998. godine","sporazumom Ruande i Tanzanije 1994.","odlukom Vijeća sigurnosti 2010."],"correct":3},
      {"id":"mpb07q10","question":"Što je prednost hibridnih sudova?","options":["sude u zemlji počinjenja zločina","ne primjenjuju domaće pravo uopće","uvijek lako sude najvišim dužnosnicima","nadležni su za sve države svijeta"],"correct":0},
      {"id":"mpb07q11","question":"Koji od navedenih je primjer ratnog zločina prema skripti?","options":["istrebljenje civila u miru","protjerivanje skupine zbog nacionalnosti","planiranje agresivnog rata","pljačkanje javne ili privatne imovine"],"correct":3},
      {"id":"mpb07q12","question":"Radnja kojom se djecu prisilno premješta iz jedne skupine u drugu predstavlja:","options":["ratni zločin protiv imovine","genocid","zločin protiv mira","povredu pomorskog prava"],"correct":1},
      {"id":"mpb07q13","question":"Kojim je aktom Vijeće sigurnosti prethodno zatražilo izvješće za osnivanje ICTY-a?","options":["rezolucijom 955","rezolucijom 827","rezolucijom 808","Rimskim statutom"],"correct":2}
    ],
    fillBlanks: [
      {"id":"mpb07f01","sentence":"Sud u Nürnbergu osnovan je _______ sporazumom 1945. godine.","answer":"Londonskim","hint":"Pridjev prema glavnom gradu u kojem je sklopljen sporazum."},
      {"id":"mpb07f02","sentence":"ICTY je osnovan rezolucijom Vijeća sigurnosti broj _______.","answer":"827","hint":"Znamenke; rezolucija iz svibnja 1993."},
      {"id":"mpb07f03","sentence":"Tribunal za Ruandu osnovan je rezolucijom 955 temeljem Glave _______ Povelje UN-a.","answer":"VII","hint":"Rimska znamenka; glava o mjerama prisile."},
      {"id":"mpb07f04","sentence":"Međunarodni kazneni sud počiva na _______ statutu iz 1998.","answer":"Rimskom","hint":"Pridjev prema gradu u kojem je statut usvojen."},
      {"id":"mpb07f05","sentence":"Nadležnost suda s obzirom na vrstu zločina naziva se ratione _______.","answer":"materiae","hint":"Latinski izraz u genitivu; uz njega stoje i ratione temporis i ratione loci."},
      {"id":"mpb07f06","sentence":"Mješoviti sudovi s domaćim i međunarodnim osobljem zovu se _______ sudovi.","answer":"hibridni","hint":"Pridjev; drugi naziv je „internacionalizirani“."},
      {"id":"mpb07f07","sentence":"Rezidualni mehanizam za ogranak bivše Jugoslavije smješten je u _______.","answer":"Haagu","hint":"Grad u Nizozemskoj; sjedište i Međunarodnog suda."}
    ],
    learn: {
      id: "mpb07lrn",
      title: "Kaznena odgovornost pojedinca i međunarodni kazneni sudovi",
      content: `<h3>Kaznena odgovornost pojedinca</h3>
<p>Prema međunarodnom pravu pojedinac može biti kazneno odgovoran izravno, neovisno o unutarnjem pravu svoje države. Najstariji zločini prema međunarodnom pravu su <strong>piratstvo</strong> i <strong>ropstvo</strong>. Zločini vezani uz moderno međunarodno humanitarno pravo su:</p>
<ul>
<li><strong>genocid</strong>,</li>
<li><strong>zločin protiv čovječnosti</strong>,</li>
<li><strong>ratni zločin</strong>,</li>
<li><strong>agresija</strong>.</li>
</ul>
<p>Namjera osnivanja međunarodnih kaznenih sudova je zadovoljiti osjećaj za pravdu. Njima se, međutim, često prigovara <strong>selektivnost</strong>, bez obzira je li uvjetovana pripadnošću određenoj (poraženoj) strani, kao kod suđenja pobijeđenima u Drugom svjetskom ratu, ili političkim kriterijima.</p>

<h3>Rani pokušaji</h3>
<ul>
<li><strong>Versajski mirovni ugovor (1919.)</strong> predviđao je osnivanje Međunarodnog kaznenog tribunala od pet sudaca za suđenje njemačkom caru zbog „teških povreda međunarodnog morala i svetosti ugovora“.</li>
<li><strong>Liga naroda</strong> je neuspješno pokušala ustanoviti Visoki sud međunarodne pravde (<em>High Court of International Justice</em>) za suđenje pojedincima.</li>
</ul>

<h3>Vojni tribunali u Nürnbergu i Tokiju</h3>
<table>
<thead><tr><th>Sud</th><th>Osnivanje</th><th>Svrha</th></tr></thead>
<tbody>
<tr><td><strong>Nürnberg</strong></td><td>Londonski sporazum (s priloženim Statutom), 8. kolovoza 1945.</td><td>kažnjavanje glavnih nacističkih zločinaca</td></tr>
<tr><td><strong>Tokio</strong></td><td>Poseban proglas vrhovnog zapovjednika savezničkih snaga (s priloženim Statutom), 19. siječnja 1946.</td><td>kažnjavanje japanskih dužnosnika</td></tr>
</tbody>
</table>
<p>Statuti na sličan način određuju nadležnost nad trima skupinama zločina:</p>
<ul>
<li><strong>zločini protiv mira</strong> — planiranje, pripremanje, poticanje ili poduzimanje agresivnog rata ili rata kršenjem međunarodnih ugovora, sporazuma ili jamstava, ili sudjelovanje u zajedničkom planu ili zavjeri radi toga,</li>
<li><strong>ratni zločini</strong> — kršenja zakona i običaja rata: ubojstvo, zlostavljanje ili deportacija na prisilni rad civilnog stanovništva okupiranog područja, ubojstvo ili zlostavljanje ratnih zarobljenika, ubijanje talaca, pljačkanje javne ili privatne imovine, obijesno razaranje gradova i sela,</li>
<li><strong>zločini protiv čovječnosti</strong> — ubojstvo, istrebljenje, porobljavanje, deportiranje i ostala nečovječna djela prema civilnom stanovništvu prije ili u vrijeme rata, te progoni zbog političkih, rasnih ili vjerskih razloga počinjeni u izvršenju nekog zločina.</li>
</ul>

<h3>ICTY — Tribunal za bivšu Jugoslaviju</h3>
<p>Rezolucijom 808 (1993.) Vijeće sigurnosti zatražilo je od glavnog tajnika UN-a pripremu izvješća. Zbog hitnosti situacije i eskalacije sukoba preporučeno je osnivanje tribunala na temelju <strong>Glave VII Povelje UN-a</strong>. Tribunal je osnovan <strong>rezolucijom Vijeća sigurnosti 827 od 25. svibnja 1993.</strong> Osnovna namjera: „Bringing war criminals to justice and justice to victims“. Prvi je takav sud osnovan rezolucijom, a ne ugovorom, zato njegov Statut obvezuje sve članice UN-a; sjedište je u Haagu.</p>
<p>Nadležnost je ograničena na međunarodno kazneno pravo koje je „izvan svake sumnje dio međunarodnog običajnog prava“: Ženevske konvencije (1949.), Haška konvencija IV o zakonima i običajima rata na kopnu (1907.), Konvencija o genocidu (1948.) i Statut Međunarodnog vojnog suda (1945.).</p>
<ul>
<li><strong>stvarna (ratione materiae)</strong>: teška kršenja Ženevskih konvencija, kršenje zakona i običaja ratovanja, genocid, zločini protiv čovječnosti,</li>
<li><strong>prostorna (ratione loci)</strong>: zločini počinjeni na području bivše Jugoslavije,</li>
<li><strong>vremenska (ratione temporis)</strong>: od 1. siječnja 1991.,</li>
<li><strong>osobna (ratione personae)</strong>: sve fizičke osobe.</li>
</ul>

<h3>ICTR — Tribunal za Ruandu</h3>
<p>Utemeljen je rezolucijom Vijeća sigurnosti <strong>955 (1994.)</strong> na temelju Glave VII Povelje; sjedište je u <strong>Arushi (Tanzanija)</strong>. Stvarna nadležnost prilagođena je činjenici da se on u cijelosti odnosi na <strong>nemeđunarodni oružani sukob</strong>: genocid, zločini protiv čovječnosti i kršenje članka 3. zajedničkog Ženevskim konvencijama te Dopunskog protokola II (1977.). Vremenska nadležnost: <strong>od 1. siječnja do 31. prosinca 1994.</strong></p>

<h3>Usporedba ICTY i ICTR</h3>
<table>
<thead><tr><th></th><th>ICTY</th><th>ICTR</th></tr></thead>
<tbody>
<tr><td>Osnovan</td><td>rezolucija VS 827 (1993.)</td><td>rezolucija VS 955 (1994.)</td></tr>
<tr><td>Temelj</td><td>Glava VII Povelje</td><td>Glava VII Povelje</td></tr>
<tr><td>Sjedište</td><td>Haag</td><td>Arusha (Tanzanija)</td></tr>
<tr><td>Sukob</td><td>sukob na području bivše Jugoslavije</td><td>nemeđunarodni oružani sukob</td></tr>
<tr><td>Zločini</td><td>teška kršenja Ženevskih konvencija, zakoni i običaji rata, genocid, zločini protiv čovječnosti</td><td>genocid, zločini protiv čovječnosti, čl. 3. zajednički i Protokol II</td></tr>
<tr><td>Vrijeme</td><td>od 1. siječnja 1991.</td><td>1. 1. do 31. 12. 1994.</td></tr>
</tbody>
</table>

<h3>Rezidualni mehanizam</h3>
<p>Krajem 2010. Vijeće sigurnosti ustanovilo je <strong>Mehanizam za međunarodne kaznene ad hoc tribunale</strong>, privremenu instituciju koja nastavlja nadležnost, prava, obveze i ključne funkcije tribunala te čuva njihovo nasljeđe. Rad se produžava odlukom Vijeća sigurnosti svake dvije godine. Ima dva ogranka: za Ruandu (Arusha, od 1. srpnja 2012.) i za bivšu Jugoslaviju (Haag, od 1. srpnja 2013.). Sudska vijeća: po jedno raspravno za svaki ogranak i jedno zajedničko žalbeno; tužitelj je jedan za oba ogranka.</p>
<p>Funkcije: lociranje, uhićenje i progon preostalih optuženika, žalbeni postupci, ponovljena suđenja, preispitivanje pravomoćnih presuda, suđenja zbog nepoštovanja tribunala, zaštita žrtava i svjedoka, nadgledanje izvršenja kazni, pomoć nacionalnim sudovima, čuvanje arhiva.</p>

<h3>Međunarodni kazneni sud (ICC)</h3>
<p>Napori oko osnivanja počeli su na početku UN-a: nakon Konvencije o genocidu pojavilo se pitanje suda za taj zločin, a prvi (neprihvaćeni) prijedlozi išli su prema posebnom odjelu Međunarodnog suda (ICJ) za suđenje pojedincima. Sud počiva na <strong>Rimskom statutu (1998.)</strong>, sjedište je u Haagu. Statut je međunarodna konvencija otvorena svim državama; stupio je na snagu 2002. Sud je zaseban subjekt međunarodnog prava, a s UN-om je povezan posebnim sporazumom. Postupak mogu pokrenuti Vijeće sigurnosti, svaka država stranka ili tužitelj na vlastitu inicijativu (<em>proprio motu</em>).</p>
<ul>
<li><strong>ratione materiae</strong>: genocid, zločin protiv čovječnosti, ratni zločin, agresija,</li>
<li><strong>ratione temporis</strong>: zločini počinjeni nakon stupanja Statuta na snagu za svaku pojedinu državu,</li>
<li><strong>ratione personae</strong>: fizičke osobe koje su u vrijeme djela navršile 18 godina,</li>
<li><strong>ratione loci</strong>: područje svake države stranke ili treće države (posebnim sporazumom); za zločine na području države stranke Sud može procesuirati sve osumnjičenike, bez obzira jesu li državljani stranke Statuta ili nestranke.</li>
</ul>

<h3>Hibridni (internacionalizirani) sudovi</h3>
<p>Treća su generacija međunarodnih kaznenih sudova (prva: Nürnberg i Tokio, druga: ad hoc tribunali i ICC). Sastavljeni su od međunarodnog i domaćeg osoblja te primjenjuju međunarodno i domaće pravo. Primjeri: Vijeća za teške zločine u Istočnom Timoru, Odjel za ratne zločine u BiH, vijeća na Kosovu (Uredba 64), Specijalni sud za Sierra Leone, Izvanredna vijeća u Kambodži.</p>
<table>
<thead><tr><th>Prednosti</th><th>Nedostaci</th></tr></thead>
<tbody>
<tr><td>sudi se u zemlji gdje su zločini počinjeni</td><td>mogućnost pritisaka, prijetnji i zastrašivanja s lokalne razine, vojnih ili političkih struktura</td></tr>
<tr><td>uključenje i poticaj razvoja domaćeg pravosuđa</td><td>teško suđenje najvišim dužnosnicima</td></tr>
<tr><td>prilagodba lokalnoj kulturi, jeziku i pravu uz očuvanje temeljnih vrijednosti</td><td>nesposobnost lokalnog pravosuđa da odgovori zahtjevima suđenja</td></tr>
<tr><td>niži troškovi (podijeljeni s državom počinjenja)</td><td></td></tr>
</tbody>
</table>

<h3>Zločini u stvarnoj nadležnosti</h3>
<h4>Teška kršenja Ženevskih konvencija (1949.)</h4>
<ul>
<li>ubojstvo, mučenje ili nečovječno postupanje, uključujući biološke pokuse,</li>
<li>hotimično nanošenje velikih patnji ili teških povreda tijela ili zdravlja,</li>
<li>uništavanje i oduzimanje imovine koje nije opravdano vojnom nuždom, a izvedeno je protupravno i bezobzirno,</li>
<li>prisiljavanje zarobljenika ili civila na služenje u snagama neprijateljske sile, ili uskraćivanje prava na pravičan postupak,</li>
<li>uzimanje civila za taoce.</li>
</ul>
<h4>Kršenja zakona i običaja ratovanja</h4>
<ul>
<li>otrovna oružja ili oružja smišljena za nepotrebne patnje,</li>
<li>bezobzirno razaranje gradova, naselja ili sela koje nije opravdano vojnom nuždom,</li>
<li>napad ili bombardiranje nebranjenih gradova, sela, stambenih objekata,</li>
<li>uništavanje ustanova namijenjenih religiji, dobrotvornim svrhama, obrazovanju, povijesnih spomenika i umjetničkih djela,</li>
<li>pljačkanje javne ili privatne imovine.</li>
</ul>
<h4>Genocid</h4>
<p>Prema Konvenciji o sprječavanju i kažnjavanju zločina genocida (1948.) to je smišljeno činjenje radnji protiv članova nacionalne, etničke, rasne ili vjerske skupine s namjerom njezina potpunog ili djelomičnog fizičkog uništenja:</p>
<ul>
<li>ubojstvo članova skupine,</li>
<li>nanošenje tjelesne ili duševne povrede članovima skupine,</li>
<li>namjerno podvrgavanje skupine uvjetima života koji bi doveli do njezina uništenja,</li>
<li>nametanje mjera kojima se želi spriječiti rađanje unutar skupine,</li>
<li>prisilno premještanje djece iz jedne skupine u drugu.</li>
</ul>
<h4>Zločin protiv čovječnosti</h4>
<p>Traži se <strong>sustavan i rasprostranjen napad protiv civilnog stanovništva</strong>: ubojstvo, istrebljenje, zarobljavanje, protjerivanje, zatočenje, mučenje, silovanje, proganjanje na političkoj, rasnoj ili vjerskoj osnovi, ostali neljudski postupci.</p>
<h4>Kršenja čl. 3. zajedničkog Ženevskim konvencijama i Protokola II (1977.)</h4>
<p>Nasilje protiv života, zdravlja i tjelesnog ili duševnog integriteta (ubojstvo, nečovječno postupanje, mučenje, sakaćenje), kolektivno kažnjavanje, uzimanje talaca, akti terorizma, povrede osobnog dostojanstva (uključujući silovanje i prisilnu prostituciju), ratna pljačka te izricanje kazne i smaknuće bez presude redovno ustanovljenog suda koji pruža sva sudska jamstva.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Usporedi ICTY i ICTR:</strong> koji zločini, na temelju koje odluke kojeg organa (rezolucije VS 827 i 955, Glava VII), sjedište, vremenska nadležnost.</li>
<li><strong>ICTY, ICTR i ICC (esejno):</strong> razlog osnivanja ICTY-a, prvi sud osnovan rezolucijom (statut obvezuje sve članice UN-a), zatim stalni ICC na temelju Rimskog statuta, njegove četiri nadležnosti (materiae, temporis, loci, personae) i tko pokreće postupak.</li>
</ul>`
    }
  },

  drzavnoPodrucje: {
    id: "mpb08cat",
    name: "Državno područje, granice i stjecanje područja",
    icon: "fa-map",
    color: "#15803d",
    flashcards: [
      {"id":"mpb08c01","question":"Što je državno područje?","answer":"Prostor na kojem država vrši svoju suverenost.","explanation":"Obuhvaća kopno unutar granica, more pod suverenošću, podzemlje i zrak iznad tih područja."},
      {"id":"mpb08c02","question":"Što sve obuhvaća državno područje?","answer":"Kopno unutar granica, unutarnje morske vode, teritorijalno more, arhipelaške vode, podzemlje i zračni prostor iznad njih.","explanation":"More je dio državnog područja samo ako je pod suverenošću obalne države."},
      {"id":"mpb08c03","question":"Koja su područja izvan državnog područja („slobodna“)?","answer":"Otvoreno more, terra nullius, zračni prostor iznad njih, svemir i Zona.","explanation":"Nitko na njima ne vrši teritorijalnu suverenost."},
      {"id":"mpb08c04","question":"Što je teritorijalno vrhovništvo?","answer":"Skup nadležnosti koje država pomoću svojih organa vrši na svom državnom području.","explanation":"Uključuje zaštitu suvereniteta i cjelovitosti; ograničeno je preuzetim ugovornim obvezama i pravom susjedstva."},
      {"id":"mpb08c05","question":"Mora li državno područje biti jedinstveno?","answer":"Ne. Mogu postojati enklave i eksklave.","explanation":"Zajedničku vlast više država nad istim područjem čine kondominij i koimperij."},
      {"id":"mpb08c06","question":"Što je državna granica?","answer":"Crta (ploha) koja omeđuje državno područje i označava domašaj državne vlasti.","explanation":"Ujedno je međa između dviju država."},
      {"id":"mpb08c07","question":"Što je thalweg?","answer":"Crta plovne matice rijeke, koja spaja najdublje točke u koritu.","explanation":"Primjenjuje se za granicu na plovnim rijekama."},
      {"id":"mpb08c08","question":"Kako se povlači granica na neplovnim rijekama?","answer":"Crtom geometrijske sredine, jednako udaljenom od obiju obala.","explanation":"Na plovnim rijekama thalweg, na neplovnim geometrijska sredina."},
      {"id":"mpb08c09","question":"Mijenja li promjena toka rijeke granicu?","answer":"Brza promjena ne mijenja granicu; spora (pomična granica) mijenja.","explanation":"Na mostu preko rijeke granica ide sredinom mosta."},
      {"id":"mpb08c10","question":"Što su umjetne (ugovorne) granice?","answer":"Granice koje ne slijede prirodni oblik tla i potanko se opisuju u ugovoru (elaboratu razgraničenja).","explanation":"Često su izlomljena crta od pravaca, nerijetko slijede meridijan ili paralelu."},
      {"id":"mpb08c11","question":"Što je uti possidetis kod sukcesije država?","answer":"Bez sporazuma slijednica, crta razgraničenja unutar prethodnice na dan sukcesije postaje državna granica.","explanation":"Isto vrijedi za vanjsku granicu slijednice prema ranije postojećim državama."},
      {"id":"mpb08c12","question":"Kako je uti possidetis primijenjen na raspad SFRJ?","answer":"Bivše republičke granice postale su državne granice.","explanation":"Primjenjiv je i za polazišnu točku morskih granica, gdje kopnena granica izbija na obalu."},
      {"id":"mpb08c13","question":"Kako se razlikuju delimitacija i demarkacija?","answer":"Delimitacija je postupak razgraničenja (definiranje granice), demarkacija je označavanje te granice na terenu.","explanation":"Na terenu se obilježava granica koja je prethodno utvrđena delimitacijom, uz elaborat i granične stupove."},
      {"id":"mpb08c14","question":"Što je originarno, a što derivativno stjecanje područja?","answer":"Originarno: područje koje nije bilo ničije. Derivativno: područje koje je pripadalo drugoj državi.","explanation":"Vrijedi načelo nemo plus juris transferre potest quam ipse habet."},
      {"id":"mpb08c15","question":"Koji su osnovni načini stjecanja područja?","answer":"Prirast, okupacija ničijeg područja, ustup, sila oružja, zastara i historijski naslov.","explanation":"Prirast je prirodno ili vještačko uvećanje područja (aluvij, nasipavanje, nov otok)."},
      {"id":"mpb08c16","question":"Koji su uvjeti pravovaljane okupacije?","answer":"Područje je terra nullius i zaposjednuto je efektivno, vidljivo i djelotvorno, s namjerom stjecanja.","explanation":"Simboličan čin ili samo otkriće nisu dovoljni; otkriće daje samo prednost."},
      {"id":"mpb08c17","question":"Što je ustup (cesija)?","answer":"Stjecanje područja međunarodnim ugovorom između cedenta i cesionara.","explanation":"Primjeri: prodaja Aljaske SAD-u 1867.; ustup Zadra i Cresa Mirovnim ugovorom s Italijom 1947."},
      {"id":"mpb08c18","question":"Što su plebiscit i opcija uz cesiju?","answer":"Plebiscit je odluka stanovništva o suverenosti područja; opcija je pravo pojedinca da izabere državljanstvo.","explanation":"Opcija talijanskog ili jugoslavenskog državljanstva nakon Mirovnog ugovora iz 1947."},
      {"id":"mpb08c19","question":"Može li se danas područje steći silom oružja?","answer":"Ne. Ugovor sklopljen pod silom je ništav, a stjecanje silom ili agresijom ne priznaje se.","explanation":"Temelji: Bečka konvencija 1969., Povelja UN-a, Deklaracija o sedam načela 1970., rezolucija o agresiji 1974."},
      {"id":"mpb08c20","question":"Koji su uvjeti stjecanja zastarom (historijskog naslova)?","answer":"Miroljubivo vršenje vlasti kroz razdoblje ovisno o slučaju, uz podrazumijevani pristanak zainteresiranih država.","explanation":"Efektivan protest sprečava zastaru; teret dokazivanja je na onoj strani koja se poziva na historijsko pravo."}
    ],
    quiz: [
      {"id":"mpb08q01","question":"Delimitacija granice je:","options":["označavanje granice na terenu","postupak razgraničenja","postavljanje graničnih stupova","stjecanje područja ustupom"],"correct":1},
      {"id":"mpb08q02","question":"Thalweg se primjenjuje kao granica kod:","options":["neplovnih rijeka","pograničnih jezera","plovnih rijeka","pomorskih tjesnaca"],"correct":2},
      {"id":"mpb08q03","question":"Prema načelu uti possidetis, granica između slijednica bez sporazuma je:","options":["razgraničenje prethodnice na dan sukcesije","crta koju jednostrano odredi najjača slijednica","crta prema thalwegu najbliže granične rijeke","crta prema broju stanovnika svake slijednice"],"correct":0},
      {"id":"mpb08q04","question":"Okupacija kao način stjecanja područja traži da je područje:","options":["priznato od Vijeća sigurnosti","ničije i efektivno zaposjednuto","samo otkriveno i simbolički označeno","prethodno ustupljeno ugovorom"],"correct":1},
      {"id":"mpb08q05","question":"Što je primjer derivativnog stjecanja područja?","options":["nastanak otoka nakon vulkanske erupcije","naplavine uz rijeku","zaposjedanje terra nullius","prodaja Aljaske SAD-u"],"correct":3},
      {"id":"mpb08q06","question":"Opcija je:","options":["odluka stanovništva o suverenosti područja","pravo pojedinca da izabere državljanstvo","ugovor o zamjeni područja između država","oblik zajedničke vlasti nad područjem"],"correct":1},
      {"id":"mpb08q07","question":"Što sprječava stjecanje naslova zastarom?","options":["dugo vršenje vlasti","miroljubivost vršenja vlasti","efektivan protest druge države","teret dokazivanja na stjecatelju"],"correct":2},
      {"id":"mpb08q08","question":"Stjecanje područja silom oružja danas je:","options":["dopušteno uz mirovni ugovor","dopušteno uz plebiscit","dopušteno nakon dvadeset godina","ništavo i neprihvatljivo"],"correct":3},
      {"id":"mpb08q09","question":"Kod raspada SFRJ državne granice između slijednica postale su:","options":["bivše republičke granice","granice određene plebiscitom","granice prema thalwegu","granice određene od UN-a"],"correct":0},
      {"id":"mpb08q10","question":"Zajednička vlast više država nad istim područjem naziva se:","options":["enklava","kondominij","eksklava","demarkacija"],"correct":1},
      {"id":"mpb08q11","question":"Kod spore promjene toka rijeke granica:","options":["ostaje neizmijenjena","uvijek postaje sporna","slijedi promjenu toka","prelazi na treću državu"],"correct":2},
      {"id":"mpb08q12","question":"Antarktik je prema Ugovoru iz 1959. područje na kojem:","options":["je suverenost podijeljena prema sektorima","je dopušteno uspostavljanje vojnih baza i pokusa oružja","svaka država stječe pravo okupacijom","je uporaba samo u miroljubive svrhe"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpb08f01","sentence":"Postupak razgraničenja naziva se _______, a označavanje granice na terenu demarkacija.","answer":"delimitacija","hint":"Imenica; „definiranje“ granice."},
      {"id":"mpb08f02","sentence":"Da bi okupacija bila pravovaljana, područje mora biti terra _______ i efektivno zaposjednuto.","answer":"nullius","hint":"Latinski pridjev u genitivu."},
      {"id":"mpb08f03","sentence":"Na plovnim rijekama granica se povlači po _______, a na neplovnim po crti geometrijske sredine.","answer":"thalwegu","hint":"Njemačkog podrijetla; spaja najdublje točke korita."},
      {"id":"mpb08f04","sentence":"Zajednička vlast više država nad istim područjem naziva se _______, a uz njega postoji i koimperij.","answer":"kondominij","hint":"Imenica latinskog podrijetla; počinje s „kon-“."},
      {"id":"mpb08f05","sentence":"Pravo pojedinca da se izjasni o državljanstvu nakon promjene suverenosti zove se _______.","answer":"opcija","hint":"Imenica latinskog podrijetla; veže se uz cesiju i plebiscit."},
      {"id":"mpb08f06","sentence":"Stjecanje područja koje je u tom trenutku pripadalo drugoj državi naziva se _______ stjecanje.","answer":"derivativno","hint":"Pridjev; suprotan od „originarno“."},
      {"id":"mpb08f07","sentence":"Načelo nemo plus juris transferre potest quam ipse _______ vrijedi kod derivativnog stjecanja.","answer":"habet","hint":"Posljednja riječ latinske izreke; glagol u 3. licu jednine."}
    ],
    learn: {
      id: "mpb08lrn",
      title: "Državno područje, granice i stjecanje područja",
      content: `<h3>Pojam državnog područja</h3>
<p>Znanost o razgraničenju državne vlasti u prostoru bavi se područjima na kojima država vrši svoju vlast. Uz državno područje postoje i „slobodna područja“: otvoreno more, <em>terra nullius</em>, zračni prostor iznad otvorenog mora i ničije zemlje, svemir i Zona.</p>
<p><strong>Državno područje</strong> je prostor na kojem država vrši svoju suverenost. Čine ga:</p>
<ul>
<li>kopno unutar granica,</li>
<li>more pod suverenošću obalne države: unutarnje morske vode, teritorijalno more, arhipelaške vode,</li>
<li>podzemlje te zračni prostor iznad tih područja.</li>
</ul>
<p>Područje ne mora biti jedinstveno: mogu postojati <strong>enklave</strong> i <strong>eksklave</strong> (te neprave enklave). Moguća je i zajednička vlast više država nad istim područjem: <strong>kondominij</strong> i <strong>koimperij</strong>.</p>
<p><strong>Teritorijalno vrhovništvo</strong> je skup nadležnosti koje država pomoću svojih organa vrši na svom državnom području; uključuje zaštitu suvereniteta i cjelovitosti. Suverenost nije neograničena vlast: ograničavaju je obveze preuzete međunarodnim ugovorima i pravo susjedstva.</p>

<h3>Državne granice</h3>
<p>Granica je crta (ploha) koja omeđuje državno područje, crta domašaja državne vlasti, odnosno međa između dviju država.</p>
<h4>Prirodna granica</h4>
<p>Određena je prirodnim oblikom tla kojim prolazi. Pravila za vodene tokove:</p>
<ul>
<li><strong>thalweg</strong> (crta sredine matice): crta plovne matice rijeke koja spaja najdublje točke u koritu,</li>
<li><strong>crta geometrijske sredine</strong>: spaja točke vodenog toka jednako udaljene od obiju obala,</li>
<li>usporedna primjena: kod plovnih rijeka thalweg, kod neplovnih geometrijska sredina.</li>
</ul>
<p>Brza promjena toka rijeke ne mijenja granicu. Spora promjena (tzv. pomična granica) mijenja je. Na mostu preko rijeke granica ide sredinom mosta. Granično jezero dijeli se na tri načina: koimperij, pojas uz obalu pripada državama a izvan njega je slobodno, ili podjela cijele površine jezera.</p>
<h4>Umjetne (ugovorne) granice</h4>
<p>Ne oslanjaju se na prirodni oblik tla, pa se moraju potanko opisati u ugovoru (elaboratu razgraničenja). Često su izlomljena crta sastavljena od pravaca i slijede meridijan ili paralelu.</p>

<h3>Granice kod sukcesije i uti possidetis</h3>
<p>Prema Bečkoj konvenciji o sukcesiji država glede međunarodnih ugovora (1978.) sukcesija ne utječe na granice ustanovljene ugovorom, niti na prava i obveze koje se odnose na režim granica. Ako sporazuma između slijednica nema, primjenjuje se <strong>uti possidetis</strong>: crta razgraničenja unutar prethodnice na dan sukcesije postaje njihova državna granica. Isto se odnosi na vanjsku granicu slijednice prema otprije postojećim državama. Kod raspada SFRJ bivše su republičke granice postale državne granice.</p>
<p>Načelo se primjenjuje na slučajeve teritorijalnih promjena zbog sukcesije i može poslužiti kao osnova za rješavanje sporova o razgraničenju. Primjenjivo je i za određivanje morskih granica između novih obalnih država, ali s ograničenjem: nisu poznati slučajevi razgraničenja morskih prostora između obalnih federalnih jedinica. Zato se morski prostor (npr. Hrvatska sa Slovenijom, BiH i Crnom Gorom) mora sporazumno razgraničiti prema općim pravilima o razgraničenju teritorijalnog mora, epikontinentalnog i gospodarskog pojasa. Uti possidetis služi za utvrđivanje točke na kojoj kopnene granice izbijaju na obalu, od koje polazi granica morskih prostora.</p>

<h3>Postupak uređenja granica</h3>
<ul>
<li>temeljni ugovor određuje granicu u glavnim crtama (politička i pravna aktivnost),</li>
<li>granica se određuje na terenu: komisije pravnika i geodeta,</li>
<li>pismeni elaborat s opisom granične crte i postavljenih graničnih stupova.</li>
</ul>
<table>
<thead><tr><th>Pojam</th><th>Značenje</th></tr></thead>
<tbody>
<tr><td><strong>delimitacija</strong></td><td>definiranje granice, postupak razgraničenja</td></tr>
<tr><td><strong>demarkacija</strong></td><td>označavanje na terenu granice prethodno utvrđene delimitacijom</td></tr>
</tbody>
</table>

<h3>Stjecanje područja</h3>
<p><strong>Originarno</strong> stjecanje odnosi se na područje koje nije bilo ni pod čijom vlašću, <strong>derivativno</strong> na područje koje je u tom trenutku pripadalo drugoj državi. Vrijedi: <em>nemo plus juris transferre potest quam ipse habet</em> — nitko ne može prenijeti više prava nego što sam ima.</p>
<p>Osnovni načini: (1) prirodno ili vještačko uvećanje područja, (2) okupacija ničijeg područja, (3) ustup, (4) sila oružja, (5) zastara i historijski naslov.</p>

<h4>1) Uvećanje (prirast)</h4>
<p>Na graničnoj rijeci, morskoj obali ili u moru: aluvij (naplavine uz obale graničnih rijeka), nastanak otoka nakon vulkanske erupcije, nasipavanje, podizanje brane, gradnja lukobrana.</p>

<h4>2) Okupacija</h4>
<p>Trajno zaposjedanje ničijeg područja s namjerom stjecanja. Uvjeti pravovaljanosti:</p>
<ul>
<li><strong>terra nullius</strong> — područje ne smije biti ni u čijoj vlasti,</li>
<li><strong>efektivnost</strong> — mora biti zaposjednuto na vidljiv i djelotvoran način, ne simboličnim činom ili otkrićem.</li>
</ul>
<p>Otkriće nije dovoljan naslov za stjecanje, ali daje prednost prilikom okupacije. <em>Teorija geografskog jedinstva</em> dopušta stjecanje pukim očitovanjem, bez efektivnosti, područja koje je u prirodnoj vezi sa zaposjednutim. <em>Teorija sektora</em> (Arktik) stjecanje protezanjem granica do pola; zastupale su je Rusija, Kanada, SAD, Danska i Norveška, ali nije priznata u međunarodnom pravu.</p>
<p><strong>Antarktik</strong> je područje s posebnim međunarodnim položajem. Zahtjevi država temeljili su se na geološkom jedinstvu ili susjedstvu (Argentina, Čile), istraživanju (Australija, Norveška), otkriću (Velika Britanija) i navodnoj okupaciji (Argentina). <strong>Ugovor o Antarktiku (1959.)</strong>: uporaba samo u miroljubive svrhe, zabrana nuklearnih eksplozija, pokusa oružja i uspostavljanja vojnih baza (prema Ugovoru; skripta navodi samo „baza“), sloboda znanstvenog istraživanja i razmjene podataka, očuvanje okoliša. Ugovor ne rješava pitanje suverenosti: svi zahtjevi miruju.</p>

<h4>3) Ustup (cesija)</h4>
<p>Stjecanje područja međunarodnim ugovorom između cedenta i cesionara ili mnogostranim ugovorom (npr. mirovnim). Temelji se na protučinidbi, zamjeni ili kupnji. Primjeri: Rusija je 1867. prodala Aljasku SAD-u; Velika Britanija je 1871. zamijenila Novu Gvineju za Sumatru s Nizozemskom; Mirovnim ugovorom s Italijom 1947. ustupljeni su Hrvatsko primorje, Zadar, Cres i drugo. Područje se preuzima kakvo je u trenutku stjecanja.</p>
<ul>
<li><strong>plebiscit</strong> — odluka stanovništva o suverenosti područja (nakon ratova, u dekolonizaciji),</li>
<li><strong>opcija</strong> — pravo pojedinca da se izjasni o državljanstvu (npr. izbor talijanskog ili jugoslavenskog državljanstva nakon Mirovnog ugovora iz 1947.).</li>
</ul>

<h4>4) Sila oružja</h4>
<p>U prošlosti značajan (mirovni ugovori, cesija; debelacija, ratna okupacija, aneksija). Danas je ništav svaki međunarodni ugovor sklopljen kao posljedica sile, a ne priznaje se ni stjecanje područja iz sile ili agresije. Temelji su Bečka konvencija o pravu međunarodnih ugovora (1969.), Povelja UN-a (1945.), Deklaracija o sedam načela (1970.) i rezolucija Opće skupštine o agresiji (1974.).</p>

<h4>5) Zastara i historijski naslov</h4>
<p>Opće načelo prava. Uvjeti: miroljubivo vršenje vlasti u razdoblju koje ovisi o svakom slučaju te podrazumijevani pristanak svih zainteresiranih država. Efektivan protest sprečava stjecanje putem zastare. Teret dokazivanja je na stranci koja se poziva na historijsko pravo: mora dokazati da ostale države nisu prosvjedovale.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Uti possidetis nakon bivše Jugoslavije:</strong> primjenjuje se na teritorijalne promjene zbog sukcesije i temelj je rješavanja sporova o razgraničenju; republičke granice postale su državne; vrijedi i za morske granice novih obalnih država, ali morski prostor treba sporazumno razgraničiti općim pravilima, a načelo odredi točku gdje kopnena granica izbija na obalu.</li>
</ul>`
    }
  },

  rijekeZrakSvemir: {
    id: "mpb09cat",
    name: "Rijeke i jezera, zračni prostor i svemir",
    icon: "fa-plane",
    color: "#0891b2",
    flashcards: [
      {"id":"mpb09c01","question":"Po čemu se razlikuju nacionalne i međunarodne rijeke?","answer":"Nacionalna rijeka cijelim tokom prolazi kroz jednu državu; međunarodna protječe kroz dvije ili više država ili ih dijeli.","explanation":"Prva je u cijelosti pod suverenošću jedne države, druga je predmet međunarodnog uređenja."},
      {"id":"mpb09c02","question":"Što je međunarodna rijeka u strogo pravnom smislu?","answer":"Rijeka čiji je režim uređen međunarodnim ugovorom.","explanation":"Geografski međunarodna rijeka nije nužno i pravno međunarodna; odlučuje ugovor."},
      {"id":"mpb09c03","question":"Koje su dvije vrste uporabe međunarodnih rijeka?","answer":"Plovidba i neplovidbene svrhe (npr. proizvodnja električne energije, industrija).","explanation":"Neplovidbena uporaba ograničena je pravima ostalih pribrežnih država."},
      {"id":"mpb09c04","question":"Što tvrdi Harmonova doktrina?","answer":"Država slobodno raspolaže vodama rijeke na svom području, bez obzira na posljedice za druge države.","explanation":"Danas se u neplovidbenim uporabama govori o ograničenjima korištenja u interesu ostalih pribrežnih država."},
      {"id":"mpb09c05","question":"Što je 1815. o plovidbi rijekama odredio Bečki kongres?","answer":"Plovidba međunarodnim rijekama otvorena je brodovima različitih država, uz početke međunarodnog uređenja.","explanation":"Ideja slobodne plovidbe javlja se s Francuskom revolucijom, a Bečki kongres je pretače u ugovorni režim."},
      {"id":"mpb09c06","question":"Što je Barcelonska konvencija (1921.)?","answer":"Konvencija o režimu plovnih putova od međunarodnog značaja, sa Statutom.","explanation":"Daje opća načela za plovidbu međunarodnim rijekama."},
      {"id":"mpb09c07","question":"Što je prvo načelo Barcelonske konvencije?","answer":"Sloboda plovidbe i jednak tretman za brodove svih država stranaka, uz izuzetak kabotaže.","explanation":"Kabotaža (prijevoz između luka iste države) ostaje rezervirana obalnoj državi."},
      {"id":"mpb09c08","question":"Što se smije naplaćivati za plovidbu prema Barcelonskoj konvenciji?","answer":"Samo pristojbe za stvarno pružene usluge i za održavanje plovnosti rijeke.","explanation":"Prolaz sam po sebi ne smije biti izvor prihoda."},
      {"id":"mpb09c09","question":"Koje obveze ima pribrežna država na svom dijelu plovnog puta?","answer":"Ne smije postavljati zapreke plovidbi i mora brinuti o plovnosti rijeke.","explanation":"Treće načelo Barcelonske konvencije."},
      {"id":"mpb09c10","question":"Koja su tri načina upravljanja međunarodnim rijekama?","answer":"Pojedinačno (svaka država u svom dijelu), regionalno (sve pribrežne) i međunarodno (i nepribrežne).","explanation":"Dunavska komisija primjer je zajedničkog upravljanja."},
      {"id":"mpb09c11","question":"Što propisuje Beogradska konvencija o plovidbi Dunavom (1948.)?","answer":"Plovidba Dunavom slobodna je i otvorena državljanima, trgovačkim brodovima i robi svih država na temelju ravnopravnosti.","explanation":"Prethodi joj Pariški ugovor (1856.); Dopunski protokol je iz 1998., a tijelo je Dunavska komisija."},
      {"id":"mpb09c12","question":"Zašto se režim plovidbe Rajnom razlikuje od Dunavskog?","answer":"Za brodove nepribrežnih država ne postoji potpuna sloboda plovidbe Rajnom.","explanation":"Izvori režima: Konvencija iz Mannheima (1868.) i Versajski mirovni ugovor (1919.)."},
      {"id":"mpb09c13","question":"Koje je načelo o zračnom prostoru utvrdila Pariška konvencija (1919.)?","answer":"Potpunu i isključivu suverenost države nad njezinim zračnim prostorom.","explanation":"To mišljenje prihvaćeno je i danas, nakon dugog spora o slobodi zračnog prometa."},
      {"id":"mpb09c14","question":"Što je Konvencija o međunarodnom civilnom zrakoplovstvu (Chicago, 1944.)?","answer":"Temeljni ugovor o zračnom prostoru: potpuna i isključiva suverenost država, uz uspostavu ICAO-a.","explanation":"SAD su na konferenciji tražile potpunu slobodu zračne plovidbe, ali su ostale države to odbile."},
      {"id":"mpb09c15","question":"Postoji li pravo neškodljivog prolaska kroz zračni prostor?","answer":"Ne. Država može odrediti zračne putove te privremeno ograničiti ili zabraniti prelijetanje svog područja.","explanation":"Razlika od mora: ondje neškodljivi prolazak postoji."},
      {"id":"mpb09c16","question":"Kako Čikaška konvencija dijeli zrakoplove?","answer":"Na civilne i državne zrakoplove.","explanation":"Konvencija se primjenjuje na civilne zrakoplove."},
      {"id":"mpb09c17","question":"Kojim se pravnim izrazima označava položaj svemira?","answer":"Res communis omnium i res extra commercium: svemir i svemirska tijela ne mogu se prisvajati.","explanation":"Običajno pravilo koje je kodificirao Ugovor o svemiru."},
      {"id":"mpb09c18","question":"Što je Ugovor o svemiru (1967.)?","answer":"Temeljni ugovor o svemiru: miroljubivo iskorištavanje, demilitarizacija, odgovornost za štetu.","explanation":"Astronauti se smatraju predstavnicima čovječanstva u svemiru."},
      {"id":"mpb09c19","question":"Koji je događaj iz 1957. potaknuo razvoj prava svemira?","answer":"Lansiranje Sputnika (SSSR), prvog umjetnog satelita.","explanation":"Pitanje je postalo praktično: može li se svemir steći okupacijom?"},
      {"id":"mpb09c20","question":"Gdje počinje svemir?","answer":"Granica nije utvrđena; prijedlozi se kreću od 10 do 100 milja od Zemlje.","explanation":"Otvoreno pitanje, vezano i uz geostacionarnu orbitu."}
    ],
    quiz: [
      {"id":"mpb09q01","question":"Međunarodna rijeka u strogo pravnom smislu je rijeka koja:","options":["protječe kroz dvije ili više država na kopnu","ima režim uređen međunarodnim ugovorom","je plovna za velike pomorske brodove i teglenice","tvori državnu granicu između dviju susjednih država"],"correct":1},
      {"id":"mpb09q02","question":"Načelo da država slobodno raspolaže vodama rijeke na svom području izražava:","options":["Harmonova doktrina","Barcelonska konvencija","Konvencija iz Mannheima","Beogradska konvencija"],"correct":0},
      {"id":"mpb09q03","question":"Prema Barcelonskoj konvenciji pristojbe za plovidbu rijekom smiju se naplaćivati:","options":["za sve brodove nepribrežnih država ponaosob","radi pokrića troškova obrane obalnog pojasa","uvijek kad rijeka služi međunarodnom prometu","samo za pružene usluge i plovnost rijeke"],"correct":3},
      {"id":"mpb09q04","question":"Izuzetak od slobode plovidbe i jednakog tretmana po Barcelonskoj konvenciji je:","options":["tranzit tereta","kabotaža","pilotaža","peljarenje"],"correct":1},
      {"id":"mpb09q05","question":"Konvencija o režimu plovidbe Dunavom donesena je:","options":["1856. u Parizu","1868. u Mannheimu","1919. u Versaillesu","1948. u Beogradu"],"correct":3},
      {"id":"mpb09q06","question":"Plovidba kojom rijekom nije potpuno slobodna za brodove nepribrežnih država?","options":["Dunavom","Rajnom","Dunavom i Rajnom jednako","Ni jednom od njih"],"correct":1},
      {"id":"mpb09q07","question":"Potpunu i isključivu suverenost države nad zračnim prostorom utvrdila je prva:","options":["Čikaška konvencija iz 1944.","Pariška konvencija iz 1919.","Francusko-njemački sporazum iz 1913.","Konferencija u Parizu iz 1910."],"correct":1},
      {"id":"mpb09q08","question":"Što NE vrijedi za zračni prostor prema Čikaškoj konvenciji?","options":["država može odrediti zračne putove","prelijetanje se može privremeno zabraniti","suverenost je potpuna i isključiva","postoji pravo neškodljivog prolaska"],"correct":3},
      {"id":"mpb09q09","question":"Međunarodna organizacija za civilno zrakoplovstvo osnovana je:","options":["Pariškom konvencijom iz 1919.","Ugovorom o svemiru iz 1967.","Barcelonskom konvencijom iz 1921.","Čikaškom konvencijom iz 1944."],"correct":3},
      {"id":"mpb09q10","question":"Svemir i svemirska tijela su po pravnom položaju:","options":["državno područje prve države koja ih iskoristi","res nullius","res communis omnium","područje pod upravom Zone"],"correct":2},
      {"id":"mpb09q11","question":"Ugovorom o svemiru astronauti se smatraju:","options":["državnim službenicima države lansiranja","diplomatskim predstavnicima države zastave","vojnim osobljem u službi UN-a","predstavnicima čovječanstva u svemiru"],"correct":3},
      {"id":"mpb09q12","question":"Gdje počinje svemir prema pravnoj literaturi i praksi?","options":["točno 100 km od Zemlje, po Ugovoru o svemiru iz 1967.","granica nije utvrđena; prijedlozi 10 do 100 milja","na visini koju određuje Čikaška konvencija iz 1944.","gdje prestaje suverenost države koja lansira letjelicu"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpb09f01","sentence":"Prema Barcelonskoj konvenciji, plovidba je slobodna uz izuzetak _______.","answer":"kabotaže","hint":"Prijevoz između luka iste države."},
      {"id":"mpb09f02","sentence":"Režim plovidbe Dunavom uređuje Konvencija potpisana u _______ 1948.","answer":"Beogradu","hint":"Glavni grad dunavske države."},
      {"id":"mpb09f03","sentence":"Pariška konvencija iz 1919. uvela je načelo potpune i isključive državne _______ nad zračnim prostorom.","answer":"suverenosti","hint":"Imenica, vrhovna vlast države."},
      {"id":"mpb09f04","sentence":"Prema Čikaškoj konvenciji, u zračnom prostoru ne postoji pravo _______ prolaska.","answer":"neškodljivog","hint":"Isti pridjev kao uz teritorijalno more."},
      {"id":"mpb09f05","sentence":"Svemir i svemirska tijela ne mogu biti predmet _______.","answer":"prisvajanja","hint":"Zabrana okupacije i stjecanja suvereniteta."},
      {"id":"mpb09f06","sentence":"Prvi umjetni satelit, lansiran 1957., bio je _______.","answer":"Sputnik","hint":"Naziv sovjetskog satelita."},
      {"id":"mpb09f07","sentence":"Svemir se smije koristiti isključivo u _______ svrhe.","answer":"miroljubive","hint":"Suprotno od vojnih."}
    ],
    learn: {
      id: "mpb09lrn",
      title: "Rijeke i jezera, zračni prostor i svemir",
      content: `<h3>Rijeke i jezera</h3>
<p>Rijeke se dijele na <strong>nacionalne</strong> i <strong>međunarodne</strong>. Nacionalna rijeka cijelim tokom prolazi kroz područje jedne države. Međunarodna rijeka protječe kroz dvije ili više država ili ih dijeli. U <strong>strogo pravnom smislu</strong> međunarodna je ona rijeka čiji je režim uređen međunarodnim ugovorom, pa geografska međunarodnost sama ne određuje pravni položaj rijeke.</p>

<h4>Uporabe međunarodnih rijeka</h4>
<ul>
<li><strong>plovidba</strong></li>
<li><strong>neplovidbene svrhe</strong>, npr. proizvodnja električne energije ili industrija</li>
</ul>
<p>Kod neplovidbenih uporaba sukobljavaju se interesi pribrežnih država. <strong>Harmonova doktrina</strong> zastupa stajalište da država slobodno raspolaže vodama na svom području, dok se danas ističu <strong>ograničenja korištenja</strong> u interesu drugih pribrežnih država.</p>

<h3>Plovidba međunarodnim rijekama</h3>
<p>Otvara se pitanje je li plovidba slobodna za sve države. Ideja slobode plovidbe javlja se s <strong>Francuskom revolucijom</strong>, a prvi ugovorni korak je <strong>Bečki kongres (1815.)</strong>. Opća načela sadrži <strong>Barcelonska konvencija o režimu plovnih putova od međunarodnog značaja i Statut (1921.)</strong>.</p>
<h4>Načela Barcelonske konvencije</h4>
<ol>
<li><strong>sloboda plovidbe i jednakog tretmana</strong> za brodove svih država stranaka, uz izuzetak <strong>kabotaže</strong></li>
<li>pristojbe se smiju naplaćivati samo za <strong>stvarno pružene usluge</strong> i za održavanje plovnosti rijeke</li>
<li>svaka pribrežna država ima obveze na svom dijelu plovnog puta: ne smije postavljati zapreke i mora brinuti o plovnosti</li>
<li>načini upravljanja međunarodnim rijekama (tablica niže)</li>
</ol>
<table>
<thead><tr><th>Način upravljanja</th><th>Tko upravlja</th></tr></thead>
<tbody>
<tr><td>pojedinačno</td><td>svaka država na svom dijelu rijeke</td></tr>
<tr><td>regionalno</td><td>sve pribrežne države zajedno</td></tr>
<tr><td>međunarodno</td><td>sve države, uključujući nepribrežne</td></tr>
</tbody>
</table>

<h4>Dunav</h4>
<p>Plovidba Dunavom uređena je <strong>Pariškim ugovorom (1856.)</strong> i <strong>Beogradskom konvencijom o režimu plovidbe Dunavom (1948.)</strong>. Prema njoj plovidba Dunavom bit će slobodna i otvorena državljanima, trgovačkim brodovima i robi svih država na temelju ravnopravnosti. <strong>Dopunski protokol</strong> je iz 1998., a tijelo suradnje je <strong>Dunavska komisija</strong>.</p>
<h4>Rajna</h4>
<p>Plovidba Rajnom uređena je <strong>Konvencijom iz Mannheima (1868.)</strong> i <strong>Versajskim mirovnim ugovorom (1919.)</strong>. Za brodove nepribrežnih država ne postoji potpuna sloboda plovidbe. Otvaranjem <strong>kanala Rajna–Dunav</strong> (skripta navodi 1986., no kanal je u cijelosti otvoren tek 1992.) postala je vidljiva razlika u međunarodnom režimu plovidbe za dvije rijeke.</p>

<h3>Zračni prostor</h3>
<p>Bitna pitanja su je li zračni prostor slobodan za svakoga ili podložan suverenosti države te dokle suverenost države seže uvis. Sukobljavali su se <strong>načelo slobode prometa zrakom</strong> i <strong>neograničeno vrhovništvo države</strong>. Etape razvoja: Međunarodna konferencija u Parizu (1910.), Francusko-njemački sporazum (1913.) te <strong>Pariška konvencija (1919.)</strong> koja je utvrdila načelo <strong>potpune i isključive državne suverenosti</strong> nad zračnim prostorom. To je mišljenje prihvaćeno i danas.</p>
<h4>Čikaška konferencija (1944.)</h4>
<p>SAD su nastojale postići potpunu slobodu zračne plovidbe, no ostale su zemlje to odbile. Rezultat je <strong>Konvencija o međunarodnom civilnom zrakoplovstvu</strong>:</p>
<ul>
<li>potpuna i isključiva državna suverenost nad zračnim prostorom</li>
<li><strong>nema prava neškodljivog prolaska</strong> kroz zračni prostor</li>
<li>država može odrediti zračne putove</li>
<li>država može privremeno ograničiti ili zabraniti prelijetanje svog područja</li>
<li>zrakoplovi se dijele na <strong>civilne</strong> i <strong>državne</strong></li>
</ul>
<p>Konvencijom je osnovana <strong>Međunarodna organizacija za civilno zrakoplovstvo</strong> (ICAO).</p>

<h3>Svemir</h3>
<p>Pravo svemira razvilo se iz običaja nakon što je SSSR 1957. lansirao <strong>Sputnik</strong>. Svemir i svemirska tijela <strong>ne mogu biti predmet prisvajanja</strong> (<em>res communis omnium</em>, <em>res extra commercium</em>), a koriste se <strong>isključivo u miroljubive svrhe</strong>. Otvorena pitanja bila su može li se svemir ili svemirsko tijelo steći okupacijom, kako urediti <strong>geostacionarnu orbitu</strong> te gdje svemir počinje: prijedlozi se kreću između 10 i 100 milja od Zemlje, a jedinstvena granica nije utvrđena.</p>
<h4>Ugovor o svemiru (1967.)</h4>
<ul>
<li><strong>miroljubivo iskorištavanje</strong> svemira</li>
<li><strong>demilitarizacija</strong></li>
<li>astronauti su <strong>predstavnici čovječanstva</strong> u svemiru</li>
<li><strong>međunarodna odgovornost za štetu</strong></li>
</ul>

<h3>Povezanost s ostalim područjima</h3>
<p>Kod zračnog prostora ne postoji nikakav neškodljivi prolazak, dok morski pojasevi poznaju bogatiju lepezu prava prolaska (neškodljivi, tranzitni, arhipelaški prolazak). Ta razlika temelj je mnogih ispitnih usporedbi.</p>`
    }
  },

  moreTeritorijalno: {
    id: "mpb10cat",
    name: "More I: unutarnje vode, teritorijalno more, arhipelaške vode, vanjski pojas",
    icon: "fa-water",
    color: "#1d4ed8",
    flashcards: [
      {"id":"mpb10c01","question":"Što su unutarnje morske vode i kakva je vlast države nad njima?","answer":"Prostor mora u najužoj vezi s kopnom, nad kojim država ima potpunu suverenost stečenu ipso facto.","explanation":"Isto kao na kopnu; obalna država samostalno uređuje pristup brodova."},
      {"id":"mpb10c02","question":"Koje su obične polazne crte?","answer":"Crte koje prate liniju niske vode (oseke) kad je more najniže.","explanation":"Nestalne su i neprikladne za plovidbu; čl. 5. UNCLOS-a."},
      {"id":"mpb10c03","question":"Koje uvjete moraju ispunjavati ravne polazne crte?","answer":"Prate opći smjer obale, more unutar njih blisko je povezano s kopnom, ne odvajaju tuđe teritorijalno more od otvorenog mora.","explanation":"Spajaju najistaknutije točke obale i vanjskih otoka; čl. 7. UNCLOS-a."},
      {"id":"mpb10c04","question":"Koja je presuda postavila pravila o ravnim polaznim crtama?","answer":"Presuda Međunarodnog suda o Norveškom ribolovu (1951.).","explanation":"Njezina su pravila prihvaćena u konvencijama 1958. i 1982."},
      {"id":"mpb10c05","question":"Koje uvjete mora ispuniti zaljev da bi bio unutarnja voda?","answer":"Površina veća od polukruga nad crtom ulaza, ulaz najviše 24 nm, obale pripadaju jednoj državi.","explanation":"Čl. 10. UNCLOS-a; ulaz širi od 24 nm: crta od 24 nm unutar zaljeva."},
      {"id":"mpb10c06","question":"Što su historijski zaljevi?","answer":"Zaljevi koji ne ispunjavaju uvjete, ali ih država efektivno nadzire bez prigovora drugih država.","explanation":"Primjeri su Hudsonov zaljev (520 nm) i St. Lawrence (460 nm)."},
      {"id":"mpb10c07","question":"Kako se uređuje pristup stranih brodova lukama otvorenim za međunarodni promet?","answer":"Svaka država sama određuje koje su to luke; pristup je otvoren trgovačkim brodovima na nenuklearni pogon.","explanation":"Svim ostalim brodovima obalna država može zabraniti ulazak ili ga uvjetovati odobrenjem ili najavom."},
      {"id":"mpb10c08","question":"Što obalna država smije prema trgovačkom brodu u svojoj luci?","answer":"Brod je pod njezinom jurisdikcijom, ali se suzdržava od sudbenosti u unutarnjim stvarima broda.","explanation":"Ne vrši građansku sudbenost u sporovima posade; kaznenu samo ako se narušava red i mir ili zapovjednik traži pomoć."},
      {"id":"mpb10c09","question":"Koji se položaj ima strani ratni brod u luci?","answer":"Uživa imunitet za djela u službenoj dužnosti, ali je dužan poštivati propise obalne države.","explanation":"Imunitet ne pokriva djela posade na kopnu izvan službene dužnosti."},
      {"id":"mpb10c10","question":"Što je teritorijalno more i koliko je široko?","answer":"Pojas mora od polaznih crta u kojem država ima suverenost; najviše 12 nm (čl. 3. UNCLOS-a).","explanation":"Stječe se ipso facto, a obuhvaća vodeni stup, morsko dno i zračni prostor iznad."},
      {"id":"mpb10c11","question":"Što je neškodljivi prolazak?","answer":"Pravo svih brodova da brzo i neprekinuto plove teritorijalnim morem radi presijecanja ili ulaska/izlaska iz unutarnjih voda.","explanation":"Čl. 17.–18. UNCLOS-a; pravo imaju ratni, trgovački i ribarski brodovi obalnih i neobalnih država."},
      {"id":"mpb10c12","question":"Što od aktivnosti prolazak čini škodljivim?","answer":"Vojne vježbe i prikupljanje podataka, ribolov, onečišćenje, istraživanje, carinski i zdravstveni prekršaji, svaka aktivnost bez veze s prolaskom.","explanation":"Čl. 19. st. 2. UNCLOS-a; prolazak je neškodljiv dok ne dira u mir, red ili sigurnost obalne države."},
      {"id":"mpb10c13","question":"Kako moraju ploviti podmornice u teritorijalnom moru?","answer":"Površinom, uz isticanje zastave države pripadnosti.","explanation":"Čl. 20. UNCLOS-a; zaustavljanje i sidrenje dopušteni su samo iznimno (čl. 18.), a ribolov čini prolazak škodljivim (čl. 19.)."},
      {"id":"mpb10c14","question":"Može li obalna država obustaviti neškodljivi prolazak?","answer":"Samo privremeno, u točno određenim dijelovima, bez diskriminacije i nakon objave, radi zaštite sigurnosti.","explanation":"Čl. 25. st. 3. UNCLOS-a; primjer je vježba s oružjem."},
      {"id":"mpb10c15","question":"Kakvu sudbenost obalna država ima nad stranim ratnim brodom u teritorijalnom moru?","answer":"Nikakvu: ratni brod uživa suvereni imunitet, ali mora poštivati propise obalne države.","explanation":"Ako se ne pridržava, može ga se zatražiti da odmah napusti more (čl. 30.); država zastave odgovara za štetu (čl. 31.)."},
      {"id":"mpb10c16","question":"Kada obalna država vrši kaznenu sudbenost nad brodom koji samo presijeca njezino more?","answer":"Kad se posljedice protežu na nju, remeti se mir i red, zapovjednik ili konzul traži pomoć, ili se suzbija trgovina drogom.","explanation":"Čl. 27. st. 1. UNCLOS-a: inače „ne bi trebala“ uhićivati ni provoditi istragu."},
      {"id":"mpb10c17","question":"Što je s građanskom sudbenošću nad trgovačkim brodom u prolasku?","answer":"Obalna država ne bi trebala zaustavljati brod, osim zbog obveza koje je brod sam preuzeo na tom putovanju.","explanation":"Čl. 28. UNCLOS-a; ovrha i zadržavanje broda dopušteni su samo zbog obveza nastalih na putovanju."},
      {"id":"mpb10c18","question":"Što ako trgovački brod izlazi iz unutarnjih voda obalne države?","answer":"Obalna država može vršiti svaku vrstu sudbenosti.","explanation":"Čl. 27. st. 2. i čl. 28. st. 3. UNCLOS-a."},
      {"id":"mpb10c19","question":"Što su arhipelaške vode i kako se stječu?","answer":"Vode unutar ravnih arhipelaških polaznih crta; država ih stječe proglasom i ima suverenost.","explanation":"Uvela ih je Konvencija iz 1982.; crte najviše 100 nm (3 % do 125 nm), odnos vode i kopna 1:1 do 9:1 (čl. 47.)."},
      {"id":"mpb10c20","question":"Kakvi su prolasci kroz arhipelaške vode?","answer":"Neškodljivi prolazak (može se privremeno obustaviti) i arhipelaški prolazak (nikad se ne obustavlja).","explanation":"Kod arhipelaškog prolaska podmornice smiju ploviti ispod površine, a dopušten je i prelet zrakoplova."},
      {"id":"mpb10c21","question":"Što je vanjski morski pojas i koliko seže?","answer":"Pojas uz teritorijalno more do najviše 24 nm od polaznih crta; stječe se proglasom.","explanation":"Čl. 33. UNCLOS-a; 1958. je iznosio najviše 12 nm."},
      {"id":"mpb10c22","question":"Koja prava obalna država ima u vanjskom pojasu?","answer":"Ograničena prava nadzora i kažnjavanja povreda carinskih, fiskalnih, zdravstvenih i useljeničkih propisa.","explanation":"Nije državno područje; od 1982. i zaštita arheoloških i povijesnih nalazišta na dnu."}
    ],
    quiz: [
      {"id":"mpb10q01","question":"Obične polazne crte slijede:","options":["najistaknutije točke obale i vanjskih otoka","crtu niske vode (oseke) kad je more najniže","crtu najviše plime uz samu obalu kopna","najudaljenije točke otočnog niza u moru"],"correct":1},
      {"id":"mpb10q02","question":"Najveća širina ulaza u zaljev da bi njegove vode bile unutarnje je:","options":["12 nm","100 nm","24 nm","200 nm"],"correct":2},
      {"id":"mpb10q03","question":"Hudsonov zaljev (520 nm) i St. Lawrence (460 nm) smatraju se:","options":["zaljevima s ravnim polaznim crtama","arhipelaškim vodama","tjesnacima na ulazu u unutarnje vode","historijskim zaljevima"],"correct":3},
      {"id":"mpb10q04","question":"Strani ratni brod u luci obalne države uživa imunitet za:","options":["sva djela posade, i na kopnu","djela koja ne remete lokalni red","djela u službenoj dužnosti","samo djela počinjena na brodu"],"correct":2},
      {"id":"mpb10q05","question":"Najveća širina teritorijalnog mora prema UNCLOS-u je:","options":["3 nm","24 nm","200 nm","12 nm"],"correct":3},
      {"id":"mpb10q06","question":"Norveški ratni brod ulazi u teritorijalno more RH. Što mu to dopušta?","options":["neškodljivi prolazak","arhipelaški prolazak","tranzitni prolazak","pravo vrućeg progona"],"correct":0},
      {"id":"mpb10q07","question":"Ako ratni brod zanemari propise o prolasku i zahtjeve za poštovanjem, obalna država može:","options":["ga zaplijeniti i voditi sudski postupak","izreći kaznu zapovjedniku broda","zahtijevati da odmah napusti more","zatvoriti posadu u lučkoj tamnici"],"correct":2},
      {"id":"mpb10q08","question":"Što se NE smatra škodljivim prolaskom prema čl. 19. UNCLOS-a?","options":["ribolov u teritorijalnom moru","vježbe oružjem u prolasku","prikupljanje podataka o obrani","neprekinuta plovidba"],"correct":3},
      {"id":"mpb10q09","question":"Strani brod lovi ribu 22 nm od polazne crte obalne države (teritorijalno more 12 nm; gospodarski pojas nije proglašen). Ima li obalna država nad njim sudbenost?","options":["ima, jer je brod u vanjskom pojasu","nema, jer je brod izvan teritorijalnog mora","ima, jer je brod u unutarnjim morskim vodama","ima, jer je brod u arhipelaškim vodama"],"correct":1},
      {"id":"mpb10q10","question":"Obalna država smije vršiti kaznenu sudbenost nad trgovačkim brodom u prolasku, među ostalim, kad se:","options":["brod promijeni državu zastave","na brodu zabrani ribarenje","brod zaustavi radi odmora posade","brod bavi trgovinom drogom"],"correct":3},
      {"id":"mpb10q11","question":"Arhipelaški prolazak razlikuje se od neškodljivog time što se:","options":["primjenjuje samo na ratne brodove","nikad ne smije obustaviti","za njega naplaćuje pristojba","ne primjenjuje na zrakoplove"],"correct":1},
      {"id":"mpb10q12","question":"Najveća širina vanjskog morskog pojasa prema UNCLOS-u (od polaznih crta) je:","options":["24 nm","12 nm","100 nm","200 nm"],"correct":0},
      {"id":"mpb10q13","question":"U vanjskom pojasu obalna država smije kažnjavati povrede propisa:","options":["ribolovnih i rudarskih propisa","pomorskih i zrakoplovnih propisa","ustavnih i kaznenih propisa","carinskih i zdravstvenih propisa"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpb10f01","sentence":"Ravne polazne crte spajaju najistaknutije točke obale i _______ obalnog arhipelaga.","answer":"vanjskih otoka","hint":"Dvije riječi: pridjev i imenica u genitivu množine."},
      {"id":"mpb10f02","sentence":"Pravila o ravnim polaznim crtama postavljena su u presudi o Norveškom _______ iz 1951.","answer":"ribolovu","hint":"Imenica u lokativu; sporna je bila širina norveških polaznih crta."},
      {"id":"mpb10f03","sentence":"Teritorijalno more stječe se ipso facto, a vanjski morski pojas _______.","answer":"proglasom","hint":"Jednostrani akt države."},
      {"id":"mpb10f04","sentence":"U teritorijalnom moru podmornice moraju ploviti površinom i isticati _______.","answer":"zastavu","hint":"Znak državne pripadnosti."},
      {"id":"mpb10f05","sentence":"Za štetu koju ratni brod počini u prolasku međunarodno odgovara država _______.","answer":"zastave","hint":"Imenica u genitivu jednine ženskog roda."},
      {"id":"mpb10f06","sentence":"Država koju čini skupina otoka ima suverenost nad vodama unutar ravnih _______ polaznih crta.","answer":"arhipelaških","hint":"Pridjev izveden iz naziva za skupinu otoka."},
      {"id":"mpb10f07","sentence":"Ulaz u zaljev ne smije biti širi od _______ morske milje da bi zaljev bio unutarnja voda.","answer":"24","hint":"Znamenke; broj veći od 20."},
      {"id":"mpb10f08","sentence":"Nad stranim ratnim brodom u teritorijalnom moru obalna država nikad ne vrši _______.","answer":"sudbenost","hint":"Imenica na -ost; vezana uz imunitet ratnog broda."}
    ],
    learn: {
      id: "mpb10lrn",
      title: "More I: unutarnje vode, teritorijalno more, arhipelaške vode, vanjski pojas",
      content: `<h3>Podjela morskih prostora</h3>
<p>Prema odnosu obalne države i drugih država razlikuju se tri skupine prostora. Izvori su običajno pravo, četiri Ženevske konvencije (1958.) i <strong>Konvencija UN o pravu mora, UNCLOS (1982.)</strong>.</p>
<table>
<thead><tr><th>Skupina</th><th>Prostori</th></tr></thead>
<tbody>
<tr><td>A) državno područje (suverenost obalne države)</td><td>unutarnje morske vode, arhipelaške vode, teritorijalno more</td></tr>
<tr><td>B) suverena ili neka druga prava obalne države</td><td>vanjski pojas, gospodarski pojas, epikontinentalni pojas</td></tr>
<tr><td>C) izvan nacionalnih jurisdikcija</td><td>otvoreno more, Zona</td></tr>
</tbody>
</table>
<p>U ovom dijelu obrađuju se prostori iz skupine A te vanjski pojas.</p>

<h3>Unutarnje morske vode</h3>
<p>To je prostor mora u najužoj vezi s kopnom, nad kojim država ostvaruje <strong>potpunu suverenost</strong>, stečenu <strong>ipso facto</strong>. Čine ga:</p>
<ol>
<li>more do i unutar <strong>polaznih crta</strong></li>
<li><strong>luke</strong></li>
<li><strong>ušća rijeka</strong></li>
<li><strong>zaljevi</strong></li>
</ol>
<h4>Polazne crte</h4>
<p><strong>Obične polazne crte</strong> prate crtu niske vode (oseke) u vrijeme kad je more najniže (čl. 5.). Nestalne su i neprikladne za plovidbu: pomiču se neznatno gdje je obala strma, a značajno kod plitkih obala.</p>
<p><strong>Ravne polazne crte</strong> (čl. 7. UNCLOS-a; prema skripti i čl. 18. Pomorskog zakonika RH) spajaju najistaknutije točke obale i vanjskih otoka obalnog arhipelaga, pod uvjetom da:</p>
<ul>
<li>prate opći smjer obale</li>
<li>postoji povezanost mora i otoka s kopnom (more unutar crta mora biti dovoljno usko povezano s kopnom da podliježe režimu unutarnjih voda)</li>
<li>ne odvajaju teritorijalno more druge države od otvorenog mora ili gospodarskog pojasa</li>
</ul>
<p>Pravila su postavljena u <strong>presudi Međunarodnog suda o Norveškom ribolovu (1951.)</strong>, a prihvaćena su u konvencijama 1958. i 1982.</p>
<h4>Luke, ušća i zaljevi</h4>
<ul>
<li><strong>luke</strong>: sve u koje uplovljavaju brodovi i koje služe međunarodnoj trgovini; granica su crte koje spajaju najistaknutije lučke građevine (umjetni otoci i građevine udaljene od obale se ne računaju)</li>
<li><strong>ušća rijeka</strong>: jedan ulaz u more, pravac preko ušća (čl. 9.); estuarij se uređuje pravilima za zaljeve</li>
<li><strong>zaljevi</strong> (čl. 10.): morska površina zaljeva mora biti veća od površine polukruga kojem je promjer crta preko ulaza; ulaz ne smije biti širi od <strong>24 nm</strong> (ako je širi, povlači se crta od 24 nm unutar zaljeva); obale moraju pripadati samo jednoj državi</li>
</ul>
<p><strong>Historijski zaljevi</strong> ne ispunjavaju te uvjete, ali država nad njima vrši efektivnu vlast bez prigovora drugih država. Primjeri: Hudsonov zaljev (520 nm) i St. Lawrence (460 nm).</p>

<h4>Režimi unutarnjih voda</h4>
<p><strong>1) Unutarnje vode do crta niske vode, luke isključene iz međunarodnog prometa, ušća i zaljevi.</strong> Potpuna suverenost kao na kopnu. Država može zabranjivati pristup brodova i samostalno uređivati to pitanje; ako dopusti, primjenjuje se režim luke otvorene za međunarodni promet. Ulaz brodova u nevolji uvijek se dopušta.</p>
<p><strong>2) Luke otvorene za međunarodni promet.</strong> Svaka država sama određuje koje su to luke. Pristup je otvoren trgovačkim brodovima na nenuklearni pogon, a svim ostalim brodovima država može zabraniti ili uvjetovati ulazak odobrenjem ili najavom. Konvencija o lukama (1923.) uvodi reciprocitet pristupa trgovačkih brodova ugovornica. Danas se pristup svim trgovačkim brodovima na nenuklearni pogon dopušta iz učtivosti; otvoreno je je li to već opći običaj.</p>
<ul>
<li><strong>trgovački brod u luci</strong> pod jurisdikcijom je obalne države, no ona se suzdržava vršenja <em>građanske sudbenosti</em> u sporovima zapovjednika, časnika i posade te <em>kaznene sudbenosti</em> u stvarima unutarnje discipline ili djela među članovima posade, osim ako djelo narušava red i mir ili zapovjednik odnosno konzul traži pomoć</li>
<li><strong>strani ratni i državni netrgovački brodovi u luci</strong> uživaju imunitet za sva djela u službenoj dužnosti (na brodu i na kopnu), osim za djela posade na kopnu izvan službene dužnosti; dužni su poštivati propise obalne države</li>
</ul>
<p><strong>3) Vode naknadno zahvaćene ravnim polaznim crtama.</strong> Kad država ravnim crtama obuhvati prostor koji je prije bio teritorijalno ili otvoreno more, u njemu se primjenjuje režim teritorijalnog mora i vrijedi <strong>neškodljivi prolazak</strong> (čl. 8. st. 2.). Svrha crta je pomicanje granica morskih pojaseva.</p>

<h3>Teritorijalno more</h3>
<p>Pojas mora od polaznih crta do vanjske granice teritorijalnog mora u kojem država ima suverenost i isključivo pravo donošenja propisa. Stječe se <strong>ipso facto</strong>. Vanjska granica je državna granica na moru. Širinu je tek 1982. odredio UNCLOS: <strong>najviše 12 nm</strong> (čl. 3.), što je danas opće običajno pravilo. Obuhvaća vodeni stup, morsko dno i zračni prostor iznad vode.</p>

<h4>Pravo neškodljivog prolaska</h4>
<p>To je pravo svih brodova (ratnih, ribarskih, znanstvenih, trgovačkih; obalnih i neobalnih država) da <strong>brzo i neprekinuto plove</strong> površinom teritorijalnog mora radi (čl. 17.–18.):</p>
<ol>
<li>presijecanja teritorijalnog mora, ili</li>
<li>ulaska u unutarnje morske vode odnosno izlaska iz njih.</li>
</ol>
<p>Zaustavljanje i sidrenje dopušteni su samo ako su uzgredni ili ih nameće viša sila, nevolja ili pružanje pomoći. Prolazak je <strong>neškodljiv</strong> dok ne dira u mir, red ili sigurnost obalne države (čl. 19.).</p>
<p><strong>Obveze stranih brodova:</strong> poštivati propise obalne države (čl. 21.) i međunarodne propise o izbjegavanju sudara; zabranjeno je zaustavljanje, ribarenje i sidrenje; podmornice moraju ploviti površinom i vijati zastavu (čl. 20.).</p>
<p><strong>Što prolazak čini škodljivim</strong> (čl. 19. st. 2.): prijetnja silom ili uporaba sile, vježbe oružjem, prikupljanje podataka na štetu obrane, propaganda, polijetanje ili slijetanje zrakoplova i vojnih naprava, utovar ili istovar protivno carinskim, useljeničkim, fiskalnim i zdravstvenim propisima, namjerno i teško onečišćenje, ribolov, istraživanje i mjerenje, ometanje komunikacijskih sustava te svaka druga djelatnost koja nema izravne veze s prolaskom.</p>
<p><strong>Ovlasti obalne države:</strong> donosi zakone i propise o neškodljivom prolasku (čl. 21.), može propisati plovne putove i sustave odijeljenog prometa te zahtijevati da ih tankeri, nuklearni brodovi i brodovi s opasnim tvarima koriste (čl. 22.). Ne smije postavljati zahtjeve koji bi onemogućili prolazak niti diskriminirati brodove (čl. 24.). Ne smije naplaćivati pristojbu za sam prolazak, samo za pružene usluge (čl. 26.). Smije poduzeti potrebne mjere protiv prolaska koji nije neškodljiv (čl. 25.) te <strong>privremeno obustaviti</strong> neškodljivi prolazak u točno određenim dijelovima, bez diskriminacije i nakon objave, ako je to bitno za sigurnost, uključujući vježbe oružjem (čl. 25. st. 3.).</p>

<h3>Sudbenost obalne države nad stranim brodom u teritorijalnom moru</h3>
<table>
<thead><tr><th>Brod</th><th>Položaj</th></tr></thead>
<tbody>
<tr><td>ratni brod</td><td>uživa suvereni imunitet; obalna država nad njim nikad nema sudbenost; mora poštivati propise obalne države</td></tr>
<tr><td>trgovački brod koji presijeca teritorijalno more</td><td>obalna država „ne bi trebala“ vršiti kaznenu ni građansku sudbenost, osim u navedenim iznimkama</td></tr>
<tr><td>trgovački brod koji izlazi iz unutarnjih voda</td><td>obalna država može vršiti svaku vrstu sudbenosti</td></tr>
</tbody>
</table>
<h4>Ratni brod</h4>
<p>Ako ratni brod ne poštuje propise obalne države i zanemari zahtjev za poštovanjem, država može zatražiti da <strong>odmah napusti</strong> teritorijalno more (čl. 30.). Za štetu odgovara <strong>država zastave</strong> (čl. 31.). Imunitet ratnih i državnih brodova ostaje (čl. 32.). Obalna država nad ratnim brodom i osobama na njemu ne vrši ni građansku ni kaznenu sudbenost.</p>
<h4>Trgovački brod u prolasku</h4>
<p><strong>Kaznena sudbenost</strong> (čl. 27.): obalna država „ne bi trebala“ uhićivati osobe ni provoditi istragu o djelu počinjenom na brodu za vrijeme prolaska, osim:</p>
<ol>
<li>ako se posljedice kaznenog djela protežu na obalnu državu</li>
<li>ako djelo remeti mir i red u zemlji ili u teritorijalnom moru</li>
<li>ako se brod bavi trgovinom drogom (suzbijanje nedopuštene trgovine opojnim drogama i psihotropnim tvarima)</li>
<li>ako pomoć zatraži zapovjednik, diplomatski agent ili konzul države zastave</li>
</ol>
<p><strong>Građanska sudbenost</strong> (čl. 28.): obalna država ne bi trebala zaustavljati brod ni skretati ga s puta radi građanske sudbenosti prema osobi na brodu, niti smije provoditi ovrhu ili zadržati brod zbog građanskog postupka, osim zbog obveza koje je brod sam preuzeo ili odgovornosti nastale tijekom plovidbe vodama obalne države.</p>
<p>Ako trgovački brod u prolasku izlazi iz unutarnjih voda, država može poduzimati sve mjere radi kažnjavanja kršenja svojih zakona počinjenih u luci i drugim unutarnjim vodama.</p>

<h3>Arhipelaške vode</h3>
<p>Institut je prihvaćen Konvencijom iz 1982. Država stječe ih <strong>proglasom</strong> i nad njima ima suverenost. Njezino državno područje sastoji se samo od otoka, otočića, hridi ili arhipelaga koji s morem čini zaokruženu cjelinu. Širina teritorijalnog mora i svih ostalih pojaseva arhipelaške države mjeri se od <strong>ravnih arhipelaških polaznih crta</strong>. Prema čl. 47. UNCLOS-a crte ne smiju biti dulje od 100 nm (do 3 % crta smije dosegnuti 125 nm), a odnos površine vode i kopna mora biti između 1:1 i 9:1.</p>
<table>
<thead><tr><th>Prolazak</th><th>Obilježja</th></tr></thead>
<tbody>
<tr><td>neškodljivi prolazak</td><td>pravo brodova svih država; obalna država ga smije privremeno obustaviti u točno određenim dijelovima (čl. 52.)</td></tr>
<tr><td>arhipelaški prolazak</td><td>nikada se ne smije obustaviti; podmornice smiju ploviti ispod površine; dopušten je prelet zrakoplova (čl. 53.)</td></tr>
</tbody>
</table>

<h3>Vanjski morski pojas</h3>
<p>Površina vode uz vanjsku granicu teritorijalnog mora. Priznat je od Konvencije o teritorijalnom moru i vanjskom pojasu (1958.), kada je mogao imati najviše 12 nm; UNCLOS (čl. 33.) dopušta najviše <strong>24 nm</strong> od polaznih crta. Stječe se <strong>proglasom</strong>. Dio je otvorenog mora samo ako država ne proglasi gospodarski pojas. Obalna država nije suverena, nego ima <strong>ograničena prava nadzora i kažnjavanja</strong> povreda carinskih, fiskalnih, zdravstvenih i useljeničkih propisa na svom području i u teritorijalnom moru. Od 1982. ima i pravo zaštite arheoloških i povijesnih nalazišta, uključujući ona na dnu vanjskog pojasa.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>norveški ratni brod u našem teritorijalnom moru</strong>: smije ući na temelju prava neškodljivog prolaska koje imaju svi brodovi svih država; zabranjene su mu škodljive djelatnosti iz čl. 19. i dužan je poštivati propise obalne države; sudbenost nad njim obalna država nema, može samo tražiti da odmah napusti more, a država zastave odgovara za štetu</li>
<li><strong>brod 22 nm od polazne crte lovi ribu</strong>: ako obalna država nije proglasila gospodarski pojas, prema ispitnom odgovoru nema sudbenost jer je teritorijalno more najviše 12 nm, a vanjski pojas (do 24 nm) daje samo carinske, fiskalne, zdravstvene i useljeničke ovlasti. Ako je gospodarski pojas proglašen (RH ga je proglasila 2021.; prije toga ZERP), ribolov stranog broda bez dopuštenja krši suverena prava obalne države (čl. 56., 62. i 73. UNCLOS-a); vidi kategoriju More II</li>
<li><strong>sudbena vlast obalne države nad stranim brodom</strong>: vidi tablicu gore (ratni brod, trgovac u prolasku, trgovac koji izlazi iz unutarnjih voda)</li>
<li><strong>vanjski morski pojas</strong>: najviše 24 nm, proglas, nadzor i kažnjavanje povreda carinskih, fiskalnih, zdravstvenih, useljeničkih propisa; nije državno područje</li>
<li><strong>neškodljivi prolazak</strong>: definicija i ograničenja (podmornice, zabrane, privremena obustava)</li>
</ul>`
    }
  },

  moreOtvoreno: {
    id: "mpb11cat",
    name: "More II: epikontinentalni i gospodarski pojas, otvoreno more, Zona, tjesnaci i kanali",
    icon: "fa-ship",
    color: "#0e7490",
    flashcards: [
      {"id":"mpb11c01","question":"Što obuhvaća epikontinentalni pojas i kako se stječe?","answer":"Samo morsko dno i podmorje izvan teritorijalnog mora; stječe se ipso facto, bez okupacije i proglasa.","explanation":"Ne dira u status mora iznad niti zračnog prostora (čl. 77. i 78. UNCLOS-a)."},
      {"id":"mpb11c02","question":"Kako se mijenjala granica epikontinentalnog pojasa 1958. i 1969.?","answer":"1958.: dubina do 200 m ili iskoristivost. Presuda MS-a 1969.: pojas je prirodni produžetak kopna.","explanation":"Kriterij iskoristivosti kritiziran je kao neodređen jer ovisi o tehnologiji."},
      {"id":"mpb11c03","question":"Koje su granice epikontinentalnog pojasa prema UNCLOS-u?","answer":"Vanjski rub orubine ili 200 nm; kod duge orubine najviše 350 nm ili 100 nm od izobate od 2 500 m.","explanation":"Čl. 76.; granice izvan 200 nm prijavljuju se Komisiji za granice epikontinentalnog pojasa."},
      {"id":"mpb11c04","question":"Koja prava obalna država ima u epikontinentalnom pojasu?","answer":"Isključiva suverena prava istraživanja i iskorištavanja neživih bogatstava i sjedilačkih (živih) vrsta od dna.","explanation":"Prava su isključiva: bez pristanka obalne države nitko ne smije istraživati ni iskorištavati (čl. 77.)."},
      {"id":"mpb11c05","question":"Što je gospodarski pojas i koliko seže?","answer":"Vodeni stup i površina mora u nastavku teritorijalnog mora do najviše 200 nm; režim sui generis, stječe se proglasom.","explanation":"Čl. 55. i 57. UNCLOS-a; ne dira u status zračnog prostora."},
      {"id":"mpb11c06","question":"Koja prava i jurisdikciju obalna država ima u gospodarskom pojasu?","answer":"Suverena prava nad živim i neživim bogatstvima; jurisdikciju nad umjetnim otocima, istraživanjem i zaštitom mora.","explanation":"Čl. 56. UNCLOS-a; uz to i korištenje energije vode, struja i vjetrova."},
      {"id":"mpb11c07","question":"Koje slobode uživaju treće države u gospodarskom pojasu?","answer":"Slobodu plovidbe i prelijetanja te polaganja kabela i cjevovoda.","explanation":"Čl. 58. UNCLOS-a; uz dužno poštovanje prava i propisa obalne države."},
      {"id":"mpb11c08","question":"Što je otvoreno more prema UNCLOS-u?","answer":"Dijelovi mora koji nisu unutarnje vode, teritorijalno more, arhipelaške vode ni gospodarski pojas.","explanation":"Čl. 86.; obuhvaća vodeni stup, površinu i zračni prostor, ne dno i podmorje."},
      {"id":"mpb11c09","question":"Koje su slobode otvorenog mora?","answer":"Plovidba, prelijetanje, polaganje kabela i cjevovoda, podizanje umjetnih otoka, ribolov i znanstveno istraživanje.","explanation":"Čl. 87. UNCLOS-a; sve u miroljubive svrhe i uz dužno poštovanje interesa drugih država."},
      {"id":"mpb11c10","question":"Što znači načelo jedne zastave i genuine link?","answer":"Brod vije zastavu samo jedne države i na otvorenom moru podliježe isključivo njezinoj sudbenosti.","explanation":"Mora postojati stvarna veza između države i broda (čl. 91. i 92.)."},
      {"id":"mpb11c11","question":"Kada ratni brod smije pregledati strani brod na otvorenom moru?","answer":"Kod sumnje na piratstvo, trgovinu robljem, neovlašteno emitiranje, brod bez državne pripadnosti ili iste pripadnosti.","explanation":"Čl. 110. UNCLOS-a; to je izuzetak od pravila da brod zaustavlja samo brod iste države."},
      {"id":"mpb11c12","question":"Tko ima sudbenost nad stranim trgovačkim brodom koji na otvorenom moru prevozi drogu?","answer":"Država zastave; druge države samo surađuju i traže zahtjev ili pristanak države zastave.","explanation":"Čl. 108. UNCLOS-a: trgovina drogom nije u popisu čl. 110., pa pregleda nema bez pristanka."},
      {"id":"mpb11c13","question":"Što je piratstvo i tko smije zaplijeniti gusarski brod?","answer":"Nezakonito nasilje ili otmica za privatne ciljeve s privatnog broda; svaka država, ratnim brodom.","explanation":"Čl. 101., 105. i 107.; sve države moraju surađivati u suzbijanju (čl. 100.)."},
      {"id":"mpb11c14","question":"Što je pravo vrućeg progona i kada prestaje?","answer":"Progon stranog broda koji je prekršio propise obalne države; počinje u njezinim vodama, prestaje ulaskom u teritorijalno more svoje ili treće države.","explanation":"Čl. 111.; neprekinut, nakon znaka upozorenja, ratnim brodom ili zrakoplovom u javnoj službi."},
      {"id":"mpb11c15","question":"Što je Zona i kakav je njezin pravni položaj?","answer":"Dno i podmorje izvan nacionalnih jurisdikcija; zajednička baština čovječanstva, bez prisvajanja.","explanation":"Čl. 136. i 137.: nitko ne smije prisvojiti ni tražiti suverenost; sva prava pripadaju čovječanstvu."},
      {"id":"mpb11c16","question":"Koji su organi Zone?","answer":"Vlast (Skupština, Vijeće sa 36 članova, Tajništvo) sa sjedištem u Kingstonu te Poduzeće.","explanation":"Vlast je osnovana 1996.; članice su ipso facto sve stranke Konvencije."},
      {"id":"mpb11c17","question":"Što je Sporazum o primjeni Dijela XI (1994.)?","answer":"Sporazum kojim je napušteno načelo opće baštine čovječanstva: ukinuta kontrola proizvodnje i obveza pomoći državama.","explanation":"Fond za gospodarsku pomoć zemljama u razvoju tek iz viška prihoda Vlasti."},
      {"id":"mpb11c18","question":"Što su morski tjesnaci i koje vrste postoje?","answer":"Suženi dijelovi mora kojima je moguć prolaz brodova; pet vrsta, od ulaza u unutarnje vode do ugovornog režima.","explanation":"Ulaz u unutarnje vode, širi od 24 nm, neškodljivi prolazak, tranzitni prolazak, poseban ugovorni režim."},
      {"id":"mpb11c19","question":"Što je tranzitni prolazak i gdje vrijedi?","answer":"Pravo svih brodova i zrakoplova na slobodan, neprekinut prolaz tjesnacem između dva dijela otvorenog mora ili gospodarskog pojasa.","explanation":"Čl. 37.–38.; podmornice smiju ploviti pod vodom, prelijetanje je dopušteno, nikad se ne obustavlja (čl. 44.)."},
      {"id":"mpb11c20","question":"Kada se u tjesnacima primjenjuje neškodljivi prolazak?","answer":"Između otoka i kopna obalne države uz alternativni put, te između otvorenog mora i teritorijalnog mora strane države.","explanation":"Čl. 45.; primjeri su Krfski tjesnac i Tiranski prolaz; prolazak se ne smije obustaviti."},
      {"id":"mpb11c21","question":"Kakav je režim Bospora i Dardanela?","answer":"Posebni ugovorni režim iz Montreuxa (1936.): sloboda plovidbe, različita za trgovačke i ratne brodove.","explanation":"Spajaju Crno i Sredozemno more; unutarnje su vode Turske, prelijetanje samo civilnih zrakoplova uz najavu."},
      {"id":"mpb11c23","question":"Strani brod bez dopuštenja lovi ribu 22 nm od polazne crte obalne države koja je proglasila gospodarski pojas. Što obalna država smije?","answer":"Ukrcati ga, pregledati, uhititi i pokrenuti sudski postupak: u gospodarskom pojasu ribolovna su prava njezina (čl. 56., 62. i 73. UNCLOS-a).","explanation":"RH je 2021. proglasila gospodarski pojas (prije toga ZERP). Uhićeni brod i posada brzo se puštaju uz razumno jamstvo (čl. 73. st. 2.)."},
      {"id":"mpb11c22","question":"Kakav je režim Sueskog i Panamskog kanala?","answer":"Suez: Carigradska konvencija (1888.), slobodan prolaz u svako doba. Panama: slobodan prolaz, neutraliziran.","explanation":"Umjetni prolazi pod suverenošću jedne države, ali internacionalizirani; prolazak se naplaćuje."}
    ],
    quiz: [
      {"id":"mpb11q01","question":"Epikontinentalni pojas obuhvaća:","options":["vodeni stup do 200 nm","morsko dno i podmorje","zračni prostor iznad mora","vodeni stup i morsko dno"],"correct":1},
      {"id":"mpb11q02","question":"Epikontinentalni pojas obalna država stječe:","options":["proglasom","okupacijom dna","ipso facto","posebnim ugovorom"],"correct":2},
      {"id":"mpb11q03","question":"Prema UNCLOS-u epikontinentalni pojas može doseći najviše 350 nm od polazne crte ili:","options":["24 nm od izobate od 2 500 m","200 nm od izobate od 200 m","12 nm od vanjskog ruba orubine","100 nm od izobate od 2 500 m"],"correct":3},
      {"id":"mpb11q04","question":"Presuda Međunarodnog suda o epikontinentalnom pojasu (1969.) odredila je da je on:","options":["prirodni produžetak kopna","zajednička baština čovječanstva","dio državnog područja","sastavni dio vanjskog pojasa"],"correct":0},
      {"id":"mpb11q05","question":"Što od navedenog vrijedi za treće države u gospodarskom pojasu obalne države?","options":["moraju tražiti dozvolu za plovidbu","slobodu plovidbe i prelijetanja","smiju ribariti bez ograničenja","podliježu isključivo svojoj sudbenosti"],"correct":1},
      {"id":"mpb11q06","question":"Za koji od navedenih razloga UNCLOS (čl. 110.) NE dopušta pregled stranog broda na otvorenom moru?","options":["sumnja na piratstvo","sumnja na trgovinu robljem","sumnja na brod bez državne pripadnosti","sumnja na trgovinu drogom"],"correct":3},
      {"id":"mpb11q07","question":"Strani trgovački brod na otvorenom moru prevozi drogu. Sudbenost nad njim ima:","options":["svaka obalna država","država zastave broda","država koja ga prva uoči","država čiji je ratni brod u blizini"],"correct":1},
      {"id":"mpb11q08","question":"Piratstvo se vrši:","options":["radi privatnih ciljeva","u službi države zastave","isključivo u unutarnjim vodama","samo prema ratnim brodovima"],"correct":0},
      {"id":"mpb11q09","question":"Pravo vrućeg progona prestaje kad strani brod uplovi u:","options":["gospodarski pojas obalne države","vanjski pojas progonitelja","tuđe ili svoje teritorijalno more","epikontinentalni pojas treće države"],"correct":2},
      {"id":"mpb11q10","question":"Pravni položaj Zone i njezinih bogatstava je:","options":["suverenitet najbliže obalne države","zajednička baština čovječanstva","res nullius dostupan prvom korisniku","područje pod isključivom upravom Vlasti"],"correct":1},
      {"id":"mpb11q11","question":"Tranzitni prolazak vrijedi u tjesnacima koji povezuju:","options":["dva dijela otvorenog mora ili gospodarskog pojasa","unutarnje vode s teritorijalnim morem strane države","otvoreno more s unutarnjim vodama jedne države","Sredozemno i Crno more kroz tursko područje"],"correct":0},
      {"id":"mpb11q12","question":"Krfski tjesnac (između otoka i kopna, uz alternativni put) podliježe:","options":["tranzitnom prolasku tjesnacem","neškodljivom prolasku","slobodi plovidbe svih brodova","ugovornom režimu iz Montreuxa"],"correct":1},
      {"id":"mpb11q13","question":"Režim plovidbe Bosporom i Dardanelima uređuje se Konvencijom iz:","options":["Carigrada 1888.","Mannheima 1868.","Montreuxa 1936.","Barcelone 1921."],"correct":2},
      {"id":"mpb11q15","question":"Strani brod bez dopuštenja lovi ribu 22 nm od polazne crte obalne države koja je proglasila gospodarski pojas. Obalna država:","options":["nema nadležnost jer je brod već izvan njezina teritorijalnog mora i vanjskog pojasa","smije ga samo zatražiti da napusti pojas, bez ukrcaja i bilo kakvih daljnjih mjera","smije djelovati samo ako brod uplovi u njezino teritorijalno more ili unutarnje vode","smije ga ukrcati, pregledati i uhititi te pokrenuti sudski postupak"],"correct":3},
      {"id":"mpb11q14","question":"Sueski kanal slobodan je za sve brodove u svako doba prema Konvenciji iz:","options":["Montreuxa 1936.","Carigrada 1888.","Pariza 1856.","Montego Baya 1982."],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpb11f01","sentence":"Epikontinentalni pojas se stječe _______, bez okupacije i proglasa.","answer":"ipso facto","hint":"Dvije latinske riječi."},
      {"id":"mpb11f02","sentence":"Gospodarski pojas ne smije se protezati više od _______ morskih milja od polaznih crta.","answer":"200","hint":"Znamenke; troznamenkasti okrugli broj."},
      {"id":"mpb11f03","sentence":"Prema čl. 91. UNCLOS-a, između države zastave i broda mora postojati tzv. _______ link.","answer":"genuine","hint":"Engleski pridjev."},
      {"id":"mpb11f04","sentence":"Pregled stranog broda na otvorenom moru izvodi ratni brod ili brod u _______ službi.","answer":"javnoj","hint":"Suprotno od privatne."},
      {"id":"mpb11f05","sentence":"Zona je zajednička _______ čovječanstva, što propisuje čl. 136. UNCLOS-a.","answer":"baština","hint":"Imenica ženskog roda na -ina."},
      {"id":"mpb11f06","sentence":"Vlast za Zonu ima sjedište u _______ na Jamajci.","answer":"Kingstonu","hint":"Glavni grad Jamajke."},
      {"id":"mpb11f07","sentence":"Prolazak kroz tjesnace pod režimom tranzitnog prolaska se nikad ne smije _______.","answer":"obustaviti","hint":"Glagol u infinitivu; dovršnog vida."},
      {"id":"mpb11f08","sentence":"Prolazak kroz Sueski kanal uređen je Carigradskom konvencijom iz godine _______.","answer":"1888","hint":"Prije kraja 19. stoljeća."}
    ],
    learn: {
      id: "mpb11lrn",
      title: "More II: epikontinentalni i gospodarski pojas, otvoreno more, Zona, tjesnaci i kanali",
      content: `<h3>Epikontinentalni pojas</h3>
<p>Epikontinentalni pojas nastao je u običajnom pravu, a uređuje ga Konvencija o epikontinentalnom pojasu (1958.) i UNCLOS (Dio VI.). Obuhvaća <strong>samo morsko dno i podmorje</strong>, a stječe se <strong>ipso facto</strong>: prava obalne države ne ovise o okupaciji ni o proglasu (čl. 77. st. 3.). Preklapa se s gospodarskim pojasom (od 1982.) ako je ovaj proglašen.</p>
<h4>Granice</h4>
<ul>
<li><strong>1958.</strong>: dubina (do 200 m) ili iskoristivost (do točke do koje dubina dopušta iskorištavanje)</li>
<li><strong>presuda Međunarodnog suda o epikontinentalnom pojasu (1969.)</strong>: epikontinentalni pojas tvori prirodni produžetak kopna</li>
<li><strong>UNCLOS, čl. 76.</strong>: do vanjskog ruba kontinentalne orubine ili 200 nm od polazne crte (ako je orubina kratka); ako je orubina dugačka, najviše 350 nm od polazne crte ili 100 nm od izobate od 2 500 metara</li>
</ul>
<p>Granice izvan 200 nm prijavljuju se <strong>Komisiji za granice epikontinentalnog pojasa</strong>.</p>
<h4>Prava i obveze obalne države</h4>
<p>Obalna država ima <strong>isključiva suverena prava</strong> istraživanja i iskorištavanja prirodnih bogatstava: <em>neživih</em> (rudnih i mineralnih) i <em>živih</em> bogatstava vrsta od dna (sjedilačke vrste, čl. 77. st. 4.). Prava su isključiva u smislu da nitko bez izričitog pristanka obalne države ne smije istraživati niti iskorištavati. Ne dira se u pravni status mora iznad pojasa ni zračnog prostora (čl. 78.).</p>

<h3>Gospodarski pojas</h3>
<p>Običajnog je podrijetla, potvrđen 1982. Obuhvaća <strong>vodeni stup i površinu</strong> u nastavku teritorijalnog mora, najviše <strong>200 nm</strong> od polaznih crta (čl. 55. i 57.). Stječe se <strong>proglasom</strong>, a ne dira u status zračnog prostora. Riječ je o režimu <em>sui generis</em>.</p>
<p><strong>Suverena prava</strong> obalne države: istraživanje, iskorištavanje, očuvanje i gospodarenje živim i neživim prirodnim bogatstvima mora, morskog dna i podzemlja, te druge djelatnosti gospodarskog iskorištavanja. U ribolovu obalna država ima najveća prava, ali i neka ograničenja. <strong>Jurisdikcija</strong> (čl. 56.): podizanje umjetnih otoka i naprava, znanstveno istraživanje mora i zaštita morskog okoliša.</p>
<p><strong>Prava trećih država</strong> (čl. 58.): slobode plovidbe i prelijetanja te polaganja kabela i cjevovoda (prema propisima za epikontinentalni pojas).</p>

<h3>Otvoreno more</h3>
<p>Otvoreno more čine <strong>vodeni stup, površina i zračni prostor</strong> izvan nacionalnih jurisdikcija, ne i dno. Prema 1958. to su dijelovi mora izvan unutarnjih voda i teritorijalnog mora; prema <strong>UNCLOS-u (čl. 86.)</strong> izvan unutarnjih voda, teritorijalnog mora, arhipelaških voda i gospodarskog pojasa. Rezervirano je za miroljubive svrhe (čl. 88.); suverenost nad njim ne može se zahtijevati (čl. 89.).</p>
<h4>Slobode otvorenog mora (čl. 87.)</h4>
<ul>
<li><strong>plovidba</strong>: svaki brod vije zastavu SAMO jedne države i na otvorenom moru podliježe isključivo njezinoj sudbenosti; mora postojati stvarna veza države i broda (<em>genuine link</em>, čl. 91. i 92.)</li>
<li><strong>prelijetanje</strong>: za sve države, obalne i neobalne</li>
<li><strong>polaganje kabela i cjevovoda</strong>: zabranjeno ometanje; na epikontinentalnom pojasu pravac uz suglasnost obalne države</li>
<li><strong>podizanje umjetnih otoka i naprava</strong>: ali ne iznad epikontinentalnog pojasa obalne države</li>
<li><strong>ribolov</strong>: sloboda za sve (Konvencija o ribolovu 1958.) uz obvezu suradnje na očuvanju; UNCLOS ga ograničava gospodarskim pojasom i ugovorima o zaštiti vrsta</li>
<li><strong>znanstveno istraživanje</strong>: miroljubive svrhe; ograničeno iznad epikontinentalnog pojasa i u Zoni</li>
</ul>

<h4>Pravo pregleda stranog broda (čl. 110.)</h4>
<p>Izuzetak je od pravila da ratni brod na otvorenom moru može zaustaviti samo brod iste državne pripadnosti. Ratni brod smije pregledati strani brod ako postoji sumnja da:</p>
<ol>
<li>se bavi <strong>piratstvom</strong></li>
<li>se bavi <strong>trgovinom robljem</strong></li>
<li>se bavi neovlaštenim emitiranjem</li>
<li>je <strong>bez državne pripadnosti</strong></li>
<li>vije stranu zastavu ili odbija istaknuti zastavu, a zapravo je iste pripadnosti kao ratni brod</li>
</ol>
<p>Prema Konvenciji iz 1958. razlozi su bili piratstvo, trgovina robljem i ista pripadnost. Ako sumnja bude neosnovana, brod ima pravo na naknadu štete (čl. 110. st. 3.).</p>
<h4>Piratstvo, ropstvo, droga</h4>
<ul>
<li><strong>piratstvo</strong> (čl. 101.): nezakonito nasilje, zadržavanje ili pljačka počinjeni <em>iz privatnih ciljeva</em> posadom ili putnicima privatnog broda ili zrakoplova na otvorenom moru ili izvan jurisdikcije bilo koje države; sve države surađuju u suzbijanju (čl. 100.), svaka država smije zaplijeniti gusarski brod, a to smiju činiti samo ratni brodovi ili brodovi u javnoj službi, uz sudske ovlasti države zapljene (čl. 105. i 107.)</li>
<li><strong>trgovina robljem</strong> (čl. 99.): države sprječavaju i kažnjavaju prijevoz robova; rob na brodu je ipso facto slobodan</li>
<li><strong>trgovina drogom</strong> (čl. 108.): postoji samo <strong>obveza suradnje</strong> država u suzbijanju; za zaustavljanje stranog broda nužan je <strong>zahtjev ili pristanak države zastave</strong>, a pregled po čl. 110. za drogu ne postoji</li>
</ul>
<h4>Pravo vrućeg progona (čl. 111.)</h4>
<p>Strani brod koji je prekršio propise obalne države u dijelovima mora u kojima ona ima pravo kažnjavati takvu povredu može se progoniti i na otvorenom moru:</p>
<ul>
<li>progon počinje u unutarnjim vodama, arhipelaškim vodama, teritorijalnom moru ili vanjskom pojasu (u vanjskom pojasu samo za povredu prava radi kojih je pojas ustanovljen); primjenjuje se i na gospodarski pojas i epikontinentalni pojas</li>
<li>počinje nakon znaka upozorenja i mora biti <strong>neprekinut</strong></li>
<li>vrše ga samo ratni brodovi i zrakoplovi ili brodovi u javnoj službi; ne smiju se zaustavljati brodovi s imunitetom</li>
<li><strong>prestaje</strong> kad strani brod uplovi u teritorijalno more svoje ili treće države</li>
</ul>

<h3>Zona i zajednička baština čovječanstva</h3>
<p>Zona (<em>Area</em>) je <strong>dno i podmorje otvorenog mora</strong> izvan nacionalne jurisdikcije. <strong>Deklaracija o načelima kojima se uređuje morsko dno (1970.)</strong> proglasila ga je <strong>zajedničkom baštinom čovječanstva</strong>. Načela iskorištavanja: nemogućnost prisvajanja, interes čovječanstva, miroljubive svrhe i suradnja država.</p>
<ul>
<li><strong>čl. 136.</strong>: Zona i njezina bogatstva zajednička su baština čovječanstva</li>
<li><strong>čl. 137.</strong>: nijedna država ne može zahtijevati suverenost niti suverena prava nad Zonom; sva prava pripadaju čovječanstvu kao cjelini, u čije ime djeluje Vlast</li>
<li><strong>čl. 140.</strong>: djelatnosti se izvode za dobrobit čovječanstva, uz posebnu brigu za države u razvoju</li>
</ul>
<h4>Organi</h4>
<ul>
<li><strong>Vlast</strong>: međunarodna organizacija za upravljanje Zonom, osnovana 1996., članice su ipso facto sve stranke Konvencije; sjedište je <strong>Kingston</strong> (Jamajka)</li>
<li><strong>Skupština</strong>: sve članice po jedan glas; bira Vijeće, odlučuje o proračunu, donosi propise</li>
<li><strong>Vijeće</strong>: izvršni organ s 36 članova; odobrava ugovore i utvrđuje politiku</li>
<li><strong>Tajništvo</strong>: glavnog tajnika bira Skupština na četiri godine</li>
<li><strong>Poduzeće</strong>: organ za istraživanje i iskorištavanje Zone; prema Sporazumu 1994. dio funkcija obavlja Tajništvo</li>
</ul>
<p><strong>Sporazum o primjeni Dijela XI (1994.)</strong> napušta načelo opće baštine: ukinuta je obveza Vlasti da pomaže države proizvođače minerala, fond za pomoć puni se tek iz viška prihoda Vlasti, a ukida se kontrola proizvodnje. Uređuje mineralna bogatstva Zone, uključujući polimetaličke nodule.</p>

<h3>Morski tjesnaci</h3>
<p>Tjesnaci su prirodni suženi dijelovi mora između dva dijela kopna, uključujući otoke, kroz koje je moguć prolazak brodova; međunarodni služe međunarodnoj plovidbi. UNCLOS uvodi <strong>tranzitni prolazak</strong> (1958. samo zabrana obustave prolaska).</p>
<table>
<thead><tr><th>Vrsta</th><th>Režim</th><th>Primjer</th></tr></thead>
<tbody>
<tr><td>1. na ulazu u unutarnje morske vode</td><td>nisu međunarodni; neškodljivi prolazak za trgovačke brodove na nenuklearni pogon ako vode do luke otvorene za međunarodni promet</td><td>Vela Vrata (Kvarner)</td></tr>
<tr><td>2. širi od 24 nm</td><td>sloboda plovidbe, uz ograničenja u gospodarskom pojasu</td><td>Otrantska Vrata</td></tr>
<tr><td>3. neškodljivi prolazak</td><td>između otoka i kopna obalne države uz alternativni put, ili između otvorenog mora i teritorijalnog mora strane države; ne obustavlja se, nema prelijetanja, podmornice površinom</td><td>Krfski tjesnac, Tiranski prolaz</td></tr>
<tr><td>4. tranzitni prolazak</td><td>uži od 24 nm, između dva dijela otvorenog mora ili gospodarskog pojasa</td><td>Hormuški tjesnac, Bab el Mandab, Sunda, Surigao</td></tr>
<tr><td>5. poseban ugovorni režim</td><td>posebne konvencije</td><td>Bospor i Dardaneli, Gibraltarska vrata, Magellanov prolaz</td></tr>
</tbody>
</table>
<h4>Tranzitni prolazak (čl. 37.–44.)</h4>
<ul>
<li>pravo <strong>svih brodova svih zastava</strong>, bez zaustavljanja</li>
<li><strong>podmornice smiju ploviti ispod vode</strong></li>
<li>dopušteno prelijetanje svih vrsta zrakoplova</li>
<li>obalna država određuje plovne putove, zračne ceste i sustave odijeljenog prometa te donosi propise o sigurnosti plovidbe i okolišu (čl. 41. i 42.)</li>
<li>tranzitni prolazak se <strong>nikad ne smije obustaviti</strong> (čl. 44.)</li>
</ul>
<p>Ako tjesnac tvori otok i kopno obalne države, tranzit ne vrijedi ako postoji jednako prikladan put otvorenim morem ili gospodarskim pojasom (čl. 38. st. 1.), pa se primjenjuje neškodljivi prolazak (čl. 45.).</p>
<h4>Bospor i Dardaneli</h4>
<p>Spajaju Crno, Mramorno, Egejsko i Sredozemno more; unutarnje su vode Turske. Vrijedi <strong>Konvencija iz Montreuxa (1936.)</strong>: sloboda plovidbe, različita za trgovačke i ratne brodove te za doba mira (ili rata u kojem Turska nije zaraćena) i rata. Prelijetanje je dopušteno samo civilnim zrakoplovima, zračnim cestama koje propisuje Turska, uz prethodnu najavu.</p>

<h3>Kanali</h3>
<p>Kanali ili prokopi su umjetni morski prolazi; prolazak se <strong>obvezno naplaćuje</strong>. Međunarodni kanali su pod posebnim ugovornim režimom: pod suverenošću jedne države, ali internacionalizirani (<strong>načelo slobodnog prolaska</strong>).</p>
<ul>
<li><strong>Sueski kanal</strong> spaja Sredozemno i Crveno more s Indijskim oceanom. Carigradska konvencija (1888.) vrijedi i danas: slobodan prolaz za sve brodove u svako doba, i kad je Turska u ratu; ratni brodovi zaraćenih država uz razmak od 24 sata.</li>
<li><strong>Panamski kanal</strong> spaja Atlantski i Tihi ocean. Do 31. 12. 1999. bio je pod upravom SAD-a na temelju dvaju ugovora SAD-a i Paname iz 1977.; slobodan prolaz za sve vrste brodova, neutraliziran. Proširenje je otvoreno 2016.</li>
<li><strong>Kielski kanal</strong> (Njemačka): prema Versajskom ugovoru (1919.) otvoren trgovačkim i ratnim brodovima svih država s kojima Njemačka nije u ratu (čl. 380.).</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>epikontinentalni pojas</strong>: obuhvaća samo morsko dno i podmorje, od vanjske granice teritorijalnog mora; stječe se ipso facto; suverena prava (ne suverenost) na istraživanje i iskorištavanje bogatstava; granica 200 nm, do 350 nm ili 100 nm od izobate od 2 500 m</li>
<li><strong>strani trgovački brod prevozi drogu na otvorenom moru</strong>: nadležna je država zastave; druge države samo surađuju i traže njezin zahtjev ili pristanak; brod druge države (npr. britanski) nema nadležnost nad njim bez pristanka države zastave</li>
<li><strong>strani brod lovi ribu 22 nm od polazne crte</strong>: ako je obalna država proglasila gospodarski pojas (RH ga je proglasila 2021.; prije toga ZERP), ribolov bez dopuštenja krši njezina suverena prava; smije poduzeti mjere nadzora, uključujući ukrcaj, pregled, uhićenje i sudski postupak (čl. 56., 62. i 73. UNCLOS-a). Bez proglašenog gospodarskog pojasa država nema sudbenost nad ribolovom izvan teritorijalnog mora (vidi More I)</li>
<li><strong>tjesnaci</strong> (esejno): definicija, pet vrsta (tablica gore), tranzitni i neškodljivi prolazak, ugovorni režimi</li>
</ul>`
    }
  },

  mirnoRjesavanje: {
    id: "mpb12cat",
    name: "Mirno rješavanje sporova i samopomoć",
    icon: "fa-dove",
    color: "#a16207",
    flashcards: [
      {"id":"mpb12c01","question":"Što je međunarodni spor?","answer":"Neslaganje o nekoj točki prava ili činjenice, suprotstavljanje dvaju stavova.","explanation":"Uz mirnodopske odnose i oružane sukobe, spor je jedan od tri oblika odnosa među državama."},
      {"id":"mpb12c02","question":"Što propisuje čl. 2. st. 3. Povelje UN-a o sporovima?","answer":"Sve članice rješavaju međunarodne sporove mirnim sredstvima, tako da se ne ugroze mir, sigurnost i pravda.","explanation":"Uz njega ide zabrana prijetnje silom ili uporabe sile iz čl. 2. st. 4."},
      {"id":"mpb12c03","question":"Koja sredstva nabraja čl. 33. Povelje UN-a?","answer":"Pregovore, istragu, posredovanje, mirenje, arbitražu, sudsko rješavanje, regionalne ustanove ili druga mirna sredstva po izboru.","explanation":"Stranke najprije same traže rješenje; Vijeće sigurnosti ih može pozvati da to učine."},
      {"id":"mpb12c04","question":"Kako se dijele načini mirnog rješavanja sporova?","answer":"Diplomatska, institucionalizirana i sredstva koja dovode do obvezujuće presude.","explanation":"Prva dva ne moraju dovesti do konačne odluke; treća skupina (arbitraža, Sud) dovodi."},
      {"id":"mpb12c05","question":"Što su izravni pregovori i jesu li obvezatni?","answer":"Rješavanje bez trećeg sudionika; neobvezatni su, osim obveze pregovaranja kod pactum de contrahendo.","explanation":"Pactum de contrahendo je obveza pregovaranja radi sklapanja budućeg ugovora."},
      {"id":"mpb12c06","question":"Što su dobre usluge?","answer":"Treća strana navodi stranke na pregovore ili na dogovor o drugom načinu rješavanja, ne dotičući predmet spora.","explanation":"Treba suglasnost obiju strana; prednost je fleksibilnost jer nema pravila."},
      {"id":"mpb12c07","question":"Što je posredovanje (medijacija) i po čemu se razlikuje od dobrih usluga?","answer":"Treća država se aktivno upliće u predmet spora i savjetima nudi rješenje.","explanation":"Kod dobrih usluga treća strana samo približava stranke i ne nudi rješenje."},
      {"id":"mpb12c08","question":"Što je istraga (anketa)?","answer":"Komisija stručnjaka utvrđuje činjenično stanje spora; ne nudi rješenje, a izvješće ne obvezuje stranke.","explanation":"Institucionalizirano sredstvo; pomaže pronalaženju rješenja u daljnjim pregovorima."},
      {"id":"mpb12c09","question":"Što je mirenje (koncilijacija)?","answer":"Komisija nepristranih stručnjaka nastoji strankama ponuditi najprihvatljivije rješenje; izvješće ih ne obvezuje.","explanation":"Predlaže cjelovito rješenje i ostavlja rok da ga obje strane prihvate ili odbace."},
      {"id":"mpb12c10","question":"Po čemu se razlikuju istraga i mirenje?","answer":"Istraga samo nepristrano utvrđuje činjenice; mirenje nastoji izmiriti stajališta i predložiti rješenje spora.","explanation":"Komisiju u mirenju imenuju stranke; u oba slučaja izvješće nije obvezujuće."},
      {"id":"mpb12c11","question":"Koji je glavni nedostatak mirenja i istrage?","answer":"Formalizam: stranke definiraju predmet spora, a komisije ga ne smiju prekoračiti.","explanation":"Predmet spora obvezuje komisiju, kao i arbitra."},
      {"id":"mpb12c12","question":"Što istraga i mirenje imaju zajedničko s arbitražom?","answer":"Stranke određuju predmet spora i sastavljaju tijelo stručnjaka; postupak je kontradiktoran, uz agenta i odvjetnike.","explanation":"Razlika: arbitraža završava obvezujućom presudom, a ne izvješćem."},
      {"id":"mpb12c13","question":"Što je arbitraža?","answer":"Rješavanje sporova među državama i drugim subjektima obvezujućom i konačnom odlukom arbitara koje su izabrale stranke.","explanation":"Temelji se na sporazumnom pristanku stranaka."},
      {"id":"mpb12c14","question":"Po čemu se razlikuju arbitražna klauzula i arbitražni kompromis?","answer":"Klauzula obuhvaća buduće sporove iz ugovora; kompromis je pristanak na arbitražu za već nastali spor.","explanation":"Kompromis se naziva i pristatna pogodba."},
      {"id":"mpb12c15","question":"Što određuje arbitražni kompromis?","answer":"Mjerodavno pravo, broj i imenovanje arbitara, predmet spora, postupak, rok presude, jezik, sjedište i troškove.","explanation":"Predmet spora koji kompromis odredi arbitar ne smije prekoračiti."},
      {"id":"mpb12c16","question":"Koje pravo arbitar primjenjuje ako kompromis ne kaže ništa?","answer":"Pravila međunarodnog prava (opće međunarodno pravo, čl. 38. Statuta MS).","explanation":"Stranke mogu odrediti i ad hoc pravila ili odlučivanje po pravičnosti, ex aequo et bono."},
      {"id":"mpb12c17","question":"Kako teče arbitražni postupak?","answer":"Pismeni dio je obvezan, usmeni samo po sporazumu stranaka ili ako ga arbitar smatra nužnim.","explanation":"Stranke zastupa agent, službeni predstavnik vlade čije izjave obvezuju državu."},
      {"id":"mpb12c18","question":"Kakva je arbitražna presuda?","answer":"Većinom glasova, obrazložena, javno objavljena; konačna i obvezuje samo stranke, koje je moraju izvršiti bez odlaganja.","explanation":"Priziv je moguć samo ako su ga stranke unaprijed dogovorile, što je rijetko."},
      {"id":"mpb12c19","question":"Što je samopomoć i koje su joj vrste?","answer":"Jednostrana mjera države kao odgovor na kršenje vlastitih prava: dopuštena samopomoć, retorzija i represalije.","explanation":"Izvan okvira mirnih sredstava; vrijedi zabrana prijetnje silom i uporabe sile."},
      {"id":"mpb12c20","question":"Što je retorzija?","answer":"Zakonit, ali neprijateljski odgovor države na jednako ponašanje druge države.","explanation":"Skripta: pretjerano kruto korištenje vlastitim pravima kao protumjera; ne krši pravo."},
      {"id":"mpb12c21","question":"Što su represalije (protumjere)?","answer":"Jednostrana mjera kojom država nastoji od druge iznuditi prestanak protupravnog ponašanja i ispravljanje štete.","explanation":"Okolnost koja isključuje protupravnost; nakon notifikacije zahtjeva za prestankom, razmjerne i privremene."},
      {"id":"mpb12c22","question":"Što represalije ne smiju kršiti?","answer":"Obvezu suzdržavanja od prijetnje silom, ljudska i humanitarna prava te obveze iz jus cogens normi.","explanation":"Represalije dakle ne uključuju uporabu sile."}
    ],
    quiz: [
      {"id":"mpb12q01","question":"Koje od navedenih sredstava spada među diplomatska sredstva mirnog rješavanja sporova?","options":["mirenje pred komisijom","dobre usluge treće strane","arbitraža na temelju kompromisa","istraga pred komisijom"],"correct":1},
      {"id":"mpb12q02","question":"Po čemu se posredovanje razlikuje od dobrih usluga?","options":["posrednik savjetima nudi rješenje spora","posrednik donosi obvezujuću odluku","posrednik može biti samo organizacija","posredovanje ne traži pristanak obiju strana"],"correct":0},
      {"id":"mpb12q03","question":"Komisija stručnjaka čija je zadaća samo nepristrano utvrditi činjenično stanje spora provodi:","options":["mirenje u užem smislu","arbitražu po kompromisu","posredovanje treće države","istragu (anketu)"],"correct":3},
      {"id":"mpb12q04","question":"Izvješće komisije za mirenje:","options":["obvezuje stranke nakon isteka roka","stranke ga smiju prihvatiti ili odbaciti","obvezuje samo državu koja ga je zatražila","ima snagu presude Međunarodnog suda"],"correct":1},
      {"id":"mpb12q05","question":"Što je zajedničko istrazi, mirenju i arbitraži?","options":["obvezujuća presuda na kraju postupka","tijelo stručnjaka koje bira Opća skupština","predmet spora određuju same stranke","cilj im je izmiriti suprotna stajališta stranaka"],"correct":2},
      {"id":"mpb12q06","question":"Pristanak na arbitražu za spor koji je već nastao naziva se:","options":["arbitražna klauzula","fakultativna klauzula","pactum de contrahendo","arbitražni kompromis"],"correct":3},
      {"id":"mpb12q07","question":"Arbitražni kompromis određuje, među ostalim:","options":["predmet spora i rok za presudu","tko su suci ad hoc Međunarodnog suda","visinu naknade koju određuje Vijeće sigurnosti","pravo žalbe Općoj skupštini UN-a"],"correct":0},
      {"id":"mpb12q08","question":"Ako kompromis ne sadrži upute o mjerodavnom pravu, arbitar primjenjuje:","options":["samo načela pravičnosti","pravila međunarodnog prava","pravo države sjedišta arbitraže","pravo države tužitelja"],"correct":1},
      {"id":"mpb12q09","question":"Arbitražna presuda je:","options":["savjetodavna i neobvezujuća","u pravilu podložna prizivu pred Međunarodnim sudom","konačna i obvezuje samo stranke u sporu","obvezujuća za sve članice UN-a"],"correct":2},
      {"id":"mpb12q10","question":"Retorzija je:","options":["protupravna mjera kojom država iznuđuje naknadu štete","zakonita, ali neprijateljska mjera protiv jednakog ponašanja","mjera koju smije poduzeti samo uz odobrenje Vijeća sigurnosti","uporaba oružane sile protiv države koja je prekršila obvezu"],"correct":1},
      {"id":"mpb12q11","question":"Represalije (protumjere) se razlikuju od retorzije jer:","options":["ih smije poduzeti samo Vijeće sigurnosti","odgovaraju na zakonit čin druge države","odgovaraju na protupravan čin države","uvijek uključuju uporabu oružane sile"],"correct":2},
      {"id":"mpb12q12","question":"Što protumjere ne smiju povrijediti?","options":["gospodarske interese države koja je počinila protupravan čin","jus cogens norme i zabranu prijetnje silom","izvoz robe u državu koja je počinila protupravan čin","diplomatske kontakte s državom koja je počinila protupravan čin"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpb12f01","sentence":"Neslaganje dviju država o točki prava ili činjenice naziva se međunarodni _______.","answer":"spor","hint":"Pojam iz naslova cijele cjeline."},
      {"id":"mpb12f02","sentence":"Treća država koja se aktivno upliće u predmet spora i savjetima nudi rješenje provodi _______.","answer":"posredovanje","hint":"Imenica na -nje; ne miješati s dobrim uslugama."},
      {"id":"mpb12f03","sentence":"Institucionalizirano sredstvo u kojem komisija nepristranih stručnjaka predlaže cjelovito rješenje spora zove se _______.","answer":"mirenje","hint":"Komisija ga predlaže, a stranke ga mogu odbaciti."},
      {"id":"mpb12f04","sentence":"Pristanak na arbitražu za već postojeći spor zove se arbitražni _______.","answer":"kompromis","hint":"Odnosi se na spor koji je već nastao."},
      {"id":"mpb12f05","sentence":"U arbitražnom postupku državu zastupa _______, službeni predstavnik vlade.","answer":"agent","hint":"Njegove izjave obvezuju državu."},
      {"id":"mpb12f06","sentence":"Jednostrana mjera kojom država iznuđuje prestanak protupravnog ponašanja druge države zove se _______.","answer":"represalije","hint":"Množina; pravno dopuštene, ako su razmjerne."},
      {"id":"mpb12f07","sentence":"Arbitar može odlučivati i izvan strogog prava, ex aequo et _______, ako ga stranke na to ovlaste.","answer":"bono","hint":"Završna riječ latinskog izraza."}
    ],
    learn: {
      id: "mpb12lrn",
      title: "Mirno rješavanje sporova i samopomoć",
      content: `<h3>Spor i obveza mirnog rješavanja</h3>
<p>Odnosi među državama mogu biti <strong>normalni mirnodopski odnosi</strong>, <strong>međunarodni sporovi</strong> i <strong>oružani sukobi</strong>. <strong>Spor</strong> je neslaganje o nekoj točki prava ili činjenice, suprotstavljanje dvaju stavova.</p>
<p>Povelja UN-a u čl. 2. st. 3. propisuje da sve članice svoje međunarodne sporove rješavaju <strong>mirnim sredstvima</strong>, tako da se ne ugroze međunarodni mir, sigurnost i pravda. Uz to ide zabrana prijetnje silom ili uporabe sile protiv teritorijalne cjelovitosti ili političke neovisnosti država (čl. 2. st. 4.). Vrijedi i <strong>načelo slobodnog i obostranog izbora</strong> prikladnih načina mirnog rješavanja: države same biraju sredstvo.</p>
<p>Čl. 33. Povelje nabraja sredstva: pregovore, istragu, posredovanje, mirenje, arbitražu, sudsko rješavanje, regionalne ustanove ili druga mirna sredstva po vlastitu izboru. Stranke spora koji bi mogao ugroziti mir i sigurnost dužne su <em>najprije</em> potražiti rješenje tim sredstvima, a Vijeće sigurnosti ih, kad smatra potrebnim, može pozvati da to učine.</p>

<h3>Podjela sredstava</h3>
<table><thead><tr><th>Skupina</th><th>Sredstva</th><th>Obvezuje li ishod?</th></tr></thead><tbody>
<tr><td>Diplomatska</td><td>izravni pregovori, dobre usluge, posredovanje</td><td>ne</td></tr>
<tr><td>Institucionalizirana</td><td>istraga (anketa), mirenje</td><td>ne, ne moraju dovesti do konačne odluke</td></tr>
<tr><td>Sredstva koja dovode do obvezujuće presude</td><td>arbitraža, Međunarodni sud</td><td>da</td></tr>
</tbody></table>

<h3>Diplomatska sredstva</h3>
<h4>Izravni pregovori</h4>
<p>Vode se <strong>bez sudjelovanja trećeg</strong> i neobvezatni su. Iznimka je <em>pactum de contrahendo</em>: tada postoji obveza pregovaranja radi sklapanja budućeg ugovora.</p>
<h4>Dobre usluge</h4>
<p>Treća strana navodi stranke na pregovore ili da se suglase o nekom drugom načinu rješavanja spora. Potrebna je <strong>suglasnost obiju strana</strong>. Dobre usluge se ne odnose na predmet spora, pa se ne smiju miješati s posredovanjem. Prednost: odsutnost pravila i fleksibilnost.</p>
<h4>Posredovanje (medijacija)</h4>
<p>Treća država se <strong>aktivno upliće u predmet spora</strong> radi iznalaženja rješenja; posrednik svojim savjetima nudi rješenje. Opet je nužna suglasnost obiju strana, a prednost je ista: nema pravila, pa je postupak fleksibilan.</p>

<h3>Institucionalizirana sredstva</h3>
<p>Istraga i mirenje <strong>ne moraju dovesti do konačne odluke</strong>.</p>
<h4>Istraga (anketa)</h4>
<p>Tijelo (komisija) sastavljeno od stručnjaka <strong>utvrđuje činjenično stanje</strong> spora i ne nudi rješenje. Izvješće komisije ne obvezuje stranke; služi da pomogne pronalaženju rješenja u daljnjim pregovorima.</p>
<h4>Mirenje (koncilijacija)</h4>
<p>Postupak se vodi pred komisijom nepristranih stručnjaka koje imenuju stranke. Komisija nastoji <strong>izmiriti suprotna gledišta</strong> i ponuditi najprihvatljivije rješenje. Ako ne uspije, sastavlja izvješće u kojem predlaže cjelovito rješenje i ostavlja rok da ga obje strane prihvate ili odbace. Izvješće ne obvezuje stranke; komisija može predložiti i nagodbu. Nedostatak je <strong>formalizam</strong>: stranke definiraju predmet spora, a komisija ga ne smije prekoračiti.</p>
<h4>Sličnosti i razlike s arbitražom</h4>
<ul>
<li><strong>Sličnosti:</strong> stranke određuju predmet spora i sastavljaju tijelo stručnjaka od svojega povjerenja; postupak je kontradiktoran; svaku stranku zastupa po jedan agent uz odvjetnike.</li>
<li><strong>Razlike:</strong> cilj istrage je nepristrano utvrđivanje činjenica; cilj mirenja je izmiriti stajališta i navesti stranke na prihvatljivo rješenje; arbitraža jedina nudi obvezujuću presudu.</li>
</ul>

<h3>Arbitraža</h3>
<p><strong>Arbitraža</strong> je rješavanje sporova između država i drugih subjekata međunarodnog prava <strong>obvezujućom i konačnom odlukom arbitara</strong> koje su stranke izabrale.</p>
<h4>Osnova arbitraže</h4>
<p>Temelj je <strong>sporazumni pristanak stranaka</strong>, dan na dva načina:</p>
<ul>
<li><strong>arbitražna klauzula</strong> u mnogostranim i dvostranim ugovorima: svi budući sporovi o primjeni i tumačenju tog ugovora rješavat će se arbitražom;</li>
<li><strong>arbitražni kompromis</strong> (pristatna pogodba): pristanak na arbitražu za već postojeći spor.</li>
</ul>
<p>Kompromis određuje mjerodavno pravo, broj i način imenovanja arbitara, predmet spora, postupak, rok za izricanje presude, jezik, sjedište, raspodjelu troškova i slično. <strong>Predmet spora arbitar ne smije prekoračiti.</strong></p>
<h4>Mjerodavno pravo</h4>
<ul>
<li>stranke mogu u kompromisu propisati materijalna pravila ad hoc;</li>
<li>kompromis može uputiti na opće međunarodno pravo (čl. 38. Statuta Međunarodnog suda), na načela pravičnosti ili na odlučivanje <em>ex aequo et bono</em>;</li>
<li>ako kompromis ne sadrži upute, primjenjuju se pravila međunarodnog prava.</li>
</ul>
<h4>Postupak</h4>
<p>Svaku stranku zastupa <strong>agent</strong>, službeni predstavnik vlade čije izjave obvezuju državu, te po potrebi savjetnici i odvjetnici. Kod institucionalne arbitraže postupak se može pokrenuti tužbom; kod prigodne (ad hoc) arbitraže stranke ili tribunal odlučuju koja će podnijeti prvo parnično pismo. Stranke same propisuju pravila postupka ili ga upućuju na gotova pravila, npr. Pravilnik o arbitražnom postupku (Institut za međunarodno pravo, 1875.) ili Uzorak pravila o arbitražnom postupku (Komisija za međunarodno pravo, 1958.); primjenjuju se i opća postupovna načela prava.</p>
<ul>
<li><strong>Pismeni dio</strong> je obvezan: stranke formuliraju zahtjeve i protuzahtjeve, predočuju dokumente, svi se prijepisi dostavljaju drugoj strani; mogu predložiti svjedoke, vještake, uviđaj na terenu.</li>
<li><strong>Usmeni dio</strong> je samo po sporazumu stranaka ili ako arbitar smatra da je nužan. Vodi ga predsjednik ili nadarbitar; javnost se može isključiti, vodi se zapisnik; agenti, savjetnici i odvjetnici obrazlažu zahtjeve, saslušavaju se svjedoci i vještaci, izvode dokazi. Nakon toga slijedi tajno vijećanje i sastavljanje presude.</li>
</ul>
<h4>Presuda</h4>
<ul>
<li>donosi se većinom glasova, potpisuju je predsjednik i svi arbitri, mora imati obrazloženje;</li>
<li>objavljuje se na javnoj sjednici, a obvezuje od objave ili notifikacije;</li>
<li>konačna je, osim ako su se stranke unaprijed dogovorile o priziv drugom tijelu (rijetko);</li>
<li>stranke je moraju izvršiti bez odlaganja; obvezuje samo stranke u sporu.</li>
</ul>

<h3>Samopomoć</h3>
<p>Uz mirna sredstva postoji <strong>samopomoć</strong>: jednostrane mjere države kao odgovor na kršenje vlastitih prava. Skripta navodi vrste: neke jednostrane mjere u odgovoru na kršenje prava koje proizlaze iz općih načela prava, dopuštena (legitimna) samopomoć, retorzija i represalije. Pritom ostaje na snazi zabrana prijetnje silom i uporabe sile iz čl. 2. st. 4. Povelje.</p>
<table><thead><tr><th>Mjera</th><th>Narav</th><th>Odgovara na</th></tr></thead><tbody>
<tr><td>Retorzija</td><td>zakonita, ali neprijateljska mjera (pretjerano kruto korištenje vlastitim pravima)</td><td>jednako ponašanje druge države</td></tr>
<tr><td>Represalije (protumjere)</td><td>jednostrana mjera kojom se iznuđuje prestanak protupravnog ponašanja i ispravljanje štete</td><td>protupravan čin druge države</td></tr>
</tbody></table>
<h4>Protumjere (legitimne represalije)</h4>
<p>Protumjere su jedna od okolnosti koje <strong>isključuju protupravnost</strong> djela (uz pristanak oštećenog, samoobranu, višu silu, nesreću i stanje nužde); one ne okončavaju samu pravnu obvezu, a nijedna od tih okolnosti ne opravdava kršenje normi <em>jus cogens</em>. Uvjeti protumjera:</p>
<ul>
<li>odgovor su na <strong>protupravan čin</strong> druge države;</li>
<li>poduzimaju se nakon <strong>notifikacije zahtjeva za prestankom</strong> protupravnog ponašanja;</li>
<li>moraju biti <strong>razmjerne i privremene</strong>;</li>
<li>ne smiju štetiti obvezi suzdržavanja od prijetnje silom, ljudskim i humanitarnim pravima te obvezama iz jus cogens normi.</li>
</ul>
<p>Zato represalije <strong>ne uključuju uporabu sile</strong>. Samoobrana (čl. 51. Povelje) zasebna je okolnost: usmjerena je na agresora i ne smije pogađati treće države.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li>samopomoć i njezine vrste: dopuštena samopomoć, retorzija, represalije;</li>
<li>razlika između ankete i mirenja;</li>
<li>mirenje i arbitraža: sličnosti i razlike;</li>
<li>definicija mirenja kao institucionalnog sredstva.</li>
</ul>`
    }
  },

  medjunarodniSud: {
    id: "mpb13cat",
    name: "Međunarodni sud u Haagu",
    icon: "fa-building-columns",
    color: "#6d28d9",
    flashcards: [
      {"id":"mpb13c01","question":"Koji je položaj Međunarodnog suda u sustavu UN-a?","answer":"Glavni sudski organ UN-a, osnovan Poveljom (čl. 92.); djeluje prema Statutu koji je njezin sastavni dio.","explanation":"Statut se temelji na Statutu Stalnog suda međunarodne pravde."},
      {"id":"mpb13c02","question":"Tko je stranka Statuta Međunarodnog suda?","answer":"Sve članice UN-a po samom članstvu (čl. 93. Povelje); nečlanica uz uvjete koje određuje Opća skupština.","explanation":"Opća skupština odlučuje na preporuku Vijeća sigurnosti, od slučaja do slučaja."},
      {"id":"mpb13c03","question":"Koliko sudaca ima Sud i može li ih biti dvoje istog državljanstva?","answer":"Petnaest sudaca; među njima ne smiju biti dva državljana iste države (čl. 3. Statuta).","explanation":"Suci su neovisni i biraju se bez obzira na državljanstvo."},
      {"id":"mpb13c04","question":"Tko bira suce Međunarodnog suda?","answer":"Opća skupština i Vijeće sigurnosti paralelno, neovisno jedno o drugome (čl. 4. i 8. Statuta).","explanation":"Biraju s popisa kandidata koje predlažu nacionalne skupine Stalnog arbitražnog suda."},
      {"id":"mpb13c05","question":"Kada je kandidat izabran za suca?","answer":"Kad dobije apsolutnu većinu glasova i u Općoj skupštini i u Vijeću sigurnosti (čl. 10. Statuta).","explanation":"U Vijeću sigurnosti nema razlike između stalnih i nestalnih članica."},
      {"id":"mpb13c06","question":"Koliko traje mandat suca i obnavlja li se Sud?","answer":"Devet godina, uz mogućnost ponovnog izbora; Sud se obnavlja svake treće godine za trećinu.","explanation":"Prvi sastav: pet sudaca na tri, pet na šest godina (čl. 13. Statuta)."},
      {"id":"mpb13c07","question":"Može li suca smijeniti država ili organ UN-a?","answer":"Ne; do isteka mandata je nesmjenjiv, osim jednoglasnom odlukom ostalih sudaca (čl. 18.); može dati ostavku.","explanation":"Ostavka se upućuje predsjedniku Suda, koji je prenosi glavnom tajniku (čl. 13.)."},
      {"id":"mpb13c08","question":"Što je sudac ad hoc?","answer":"Sudac kojeg stranka bez suca svojeg državljanstva imenuje za konkretan spor (čl. 31. Statuta).","explanation":"Ima potpuno ista prava kao ostali suci; ako Sud ima suca državljanina jedne stranke, druga bira ad hoc suca."},
      {"id":"mpb13c09","question":"Koje su dvije funkcije Međunarodnog suda?","answer":"Rješavanje sporova među državama i davanje savjetodavnih mišljenja.","explanation":"Mišljenja traže Opća skupština i Vijeće sigurnosti, a pod ovlaštenjem i drugi organi."},
      {"id":"mpb13c10","question":"Tko može biti stranka u sporu pred Međunarodnim sudom?","answer":"Samo države (čl. 34. Statuta).","explanation":"Organizacije samo daju informacije Sudu; pojedinci i organizacije nisu stranke."},
      {"id":"mpb13c11","question":"Kako se spor može podnijeti Sudu u sporu koji već postoji?","answer":"Posebnim sporazumom (kompromisom): postupak počinje priopćenjem kompromisa Sudu.","explanation":"Čl. 36. st. 1.: nadležnost obuhvaća sve predmete koje mu stranke podnesu."},
      {"id":"mpb13c12","question":"Što je kompromisna klauzula?","answer":"Odredba ugovora kojom stranke pristaju da će se budući sporovi iz tog ugovora iznijeti pred Sud.","explanation":"Primjer iz skripte: Konvencija o genocidu iz 1948."},
      {"id":"mpb13c13","question":"Što je fakultativna klauzula (čl. 36. st. 2. Statuta)?","answer":"Jednostrana izjava da država prihvaća nadležnost Suda prema svakoj državi koja je dala isto.","explanation":"Polaže se kod glavnog tajnika UN-a; vrijedi za pravne sporove i bez posebnog sporazuma."},
      {"id":"mpb13c14","question":"Što znači forum prorogatum?","answer":"Nadležnost Suda koju tužena država prihvaća naknadno, uslijed same tužbe, pristankom u postupku.","explanation":"Pristanak se izražava ponašanjem u postupku, a ne unaprijed ugovorom."},
      {"id":"mpb13c15","question":"Kako se postupak pred Sudom pokreće jednostranom tužbom?","answer":"Pisanom tužbom upućenom tajniku Suda (čl. 40. Statuta); u njoj se navode predmet spora i stranke.","explanation":"Tajnik odmah obavještava sve zainteresirane i članice UN-a."},
      {"id":"mpb13c16","question":"Koje dijelove ima postupak pred Sudom?","answer":"Pismeni (spomenica, odgovor, protuodgovor) i usmeni dio (čl. 43. Statuta).","explanation":"Rasprava je javna, osim ako Sud odluči drukčije ili stranke zatraže tajnost (čl. 46.)."},
      {"id":"mpb13c17","question":"Što su prethodni prigovori?","answer":"Prigovori tužene strane nadležnosti Suda ili dopuštenosti tužbe; Sud ih rješava prije glavne stvari.","explanation":"Ako ih uvaži, postupak se obustavlja; ako odbaci, nastavlja se glavni postupak."},
      {"id":"mpb13c18","question":"Što su privremene mjere (čl. 41. Statuta)?","answer":"Mjere kojima Sud, kad okolnosti to zahtijevaju, čuva prava stranaka dok traje postupak.","explanation":"Obavijest o njima odmah ide strankama i Vijeću sigurnosti; mogu se odrediti i prije utvrđenja nadležnosti."},
      {"id":"mpb13c19","question":"Što se događa ako jedna stranka ne pristupi Sudu?","answer":"Druga strana može tražiti presudu u svoju korist, ali Sud mora provjeriti nadležnost i osnovanost zahtjeva.","explanation":"Čl. 53. Statuta: zahtjev mora biti osnovan u činjenicama i pravu."},
      {"id":"mpb13c20","question":"Kakva je presuda Međunarodnog suda?","answer":"Konačna i bez priziva; obvezuje samo stranke i samo u tom predmetu (čl. 59. i 60. Statuta).","explanation":"Donosi se većinom prisutnih sudaca, uz obrazloženje; odvojeno mišljenje smije dati svaki sudac."},
      {"id":"mpb13c21","question":"Kako se presuda izvršava prema čl. 94. Povelje?","answer":"Članice se obvezuju presudu izvršiti; ako stranka ne izvrši, druga se može obratiti Vijeću sigurnosti.","explanation":"Vijeće sigurnosti može dati preporuke ili odlučiti o mjerama za izvršenje presude."},
      {"id":"mpb13c22","question":"Tko može tražiti savjetodavno mišljenje Suda?","answer":"Opća skupština i Vijeće sigurnosti za svako pravno pitanje; drugi organi UN-a i ustanove uz ovlaštenje Opće skupštine.","explanation":"Čl. 96. Povelje i čl. 65. Statuta; države ne mogu tražiti mišljenje."},
      {"id":"mpb13c23","question":"Je li savjetodavno mišljenje obvezujuće?","answer":"Nije; organ koji ga je tražio može, ali ne mora postupiti prema njemu.","explanation":"Mišljenje je autoritativno očitovanje Suda o pravu na snazi, ali samo pravno, ne političko."}
    ],
    quiz: [
      {"id":"mpb13q01","question":"Međunarodni sud u Haagu je u sustavu UN-a:","options":["glavni sudski organ","pomoćno tijelo Opće skupštine","specijalizirana ustanova","organ Ekonomskog i socijalnog vijeća"],"correct":0},
      {"id":"mpb13q02","question":"Suce Međunarodnog suda biraju:","options":["samo države stranke Statuta","Opća skupština i Vijeće sigurnosti paralelno","Opća skupština na prijedlog glavnog tajnika","Vijeće sigurnosti uz suglasnost svih stalnih članica"],"correct":1},
      {"id":"mpb13q03","question":"Mandat suca Međunarodnog suda traje:","options":["tri godine","pet godina","devet godina","petnaest godina"],"correct":2},
      {"id":"mpb13q04","question":"Koliko sudaca čini Međunarodni sud i koliko ih smije biti istog državljanstva?","options":["petnaest, najviše dvoje istog državljanstva","dvanaest, najviše troje istog državljanstva","petnaest, nijedan par istog državljanstva","osamnaest, najviše dvoje istog državljanstva"],"correct":2},
      {"id":"mpb13q05","question":"Sudac ad hoc u Međunarodnom sudu je:","options":["sudac kojeg imenuje glavni tajnik UN-a","osoba koju bira Vijeće sigurnosti kad Sud ne postigne većinu","član stalnog Vijeća koje rješava hitne predmete","osoba koju stranka izabere za konkretan spor"],"correct":3},
      {"id":"mpb13q06","question":"Stranke u sporu pred Međunarodnim sudom mogu biti:","options":["samo države","države i međunarodne organizacije","države i pojedinci","samo članice UN-a"],"correct":0},
      {"id":"mpb13q07","question":"Fakultativna klauzula iz čl. 36. st. 2. Statuta je:","options":["odredba ugovora o nadležnosti Suda za buduće sporove iz tog ugovora","odluka Vijeća sigurnosti o upućivanju spora Sudu","jednostrana izjava glavnom tajniku o prihvaćanju nadležnosti Suda","sporazum dviju država o iznošenju već nastalog spora pred Sud"],"correct":2},
      {"id":"mpb13q08","question":"Pristanak država da im Sud sudi o sporu koji je već nastao sadržan je u:","options":["kompromisu","fakultativnoj klauzuli","savjetodavnom mišljenju","privremenoj mjeri"],"correct":0},
      {"id":"mpb13q09","question":"Odredba ugovora (npr. Konvencije o genocidu iz 1948.) koja nadležnost Suda utvrđuje za buduće sporove naziva se:","options":["arbitražni kompromis","kompromisna klauzula","prethodni prigovor","pristanak forum prorogatum"],"correct":1},
      {"id":"mpb13q10","question":"Presuda Međunarodnog suda obvezuje:","options":["sve članice UN-a","samo države koje su sudjelovale u glasovanju","samo stranke u tom predmetu","sve države stranke Statuta"],"correct":2},
      {"id":"mpb13q11","question":"Ako stranka ne izvrši presudu, druga se prema čl. 94. Povelje može obratiti:","options":["Općoj skupštini","Međunarodnom kaznenom sudu","glavnom tajniku UN-a","Vijeću sigurnosti"],"correct":3},
      {"id":"mpb13q12","question":"Koji organi mogu bez posebnog ovlaštenja tražiti savjetodavno mišljenje Suda?","options":["Opća skupština i Vijeće sigurnosti","Ekonomsko i socijalno vijeće s Tajništvom","Opća skupština i glavni tajnik UN-a zajednički","svaka država članica UN-a po vlastitoj odluci"],"correct":0},
      {"id":"mpb13q13","question":"Savjetodavno mišljenje Međunarodnog suda je:","options":["obvezujuće za organ koji ga je tražio","obvezujuće za sve članice UN-a","pravno, ali neobvezujuće","dopušteno i za politička pitanja"],"correct":2},
      {"id":"mpb13q14","question":"Postupak u parnici pred Sudom u pravilu ima:","options":["samo pismeni dio","pismeni i usmeni dio","samo usmenu raspravu","tri obvezna dijela: pregovore, pismeni i usmeni dio"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpb13f01","sentence":"Sud ima _______ sudaca, od kojih nijedan par ne smije imati isto državljanstvo.","answer":"petnaest","hint":"Broj kao riječ; veći od deset."},
      {"id":"mpb13f02","sentence":"Suce Međunarodnog suda biraju paralelno Opća skupština i Vijeće _______.","answer":"sigurnosti","hint":"Organ UN-a s petnaest članova."},
      {"id":"mpb13f03","sentence":"Jamstvo neovisnosti sudaca Međunarodnog suda je to što su do isteka mandata _______.","answer":"nesmjenjivi","hint":"Pridjev u množini muškog roda."},
      {"id":"mpb13f04","sentence":"Pred Međunarodnim sudom stranke u sporu mogu biti samo _______.","answer":"države","hint":"Subjekti međunarodnog prava s teritorijem i stanovništvom."},
      {"id":"mpb13f05","sentence":"Fakultativna klauzula polaže se kod glavnog _______ UN-a.","answer":"tajnika","hint":"Imenica u genitivu, muški rod; najviši dužnosnik UN-a."},
      {"id":"mpb13f06","sentence":"Prema čl. 94. Povelje, ako stranka ne izvrši presudu, druga se može obratiti Vijeću _______.","answer":"sigurnosti","hint":"Može dati preporuku ili odlučiti o mjerama."},
      {"id":"mpb13f07","sentence":"Savjetodavno mišljenje Suda ima samo pravnu, a nema _______ snagu.","answer":"obveznu","hint":"Pridjev ženskog roda u akuzativu, od imenice „obveza“."}
    ],
    learn: {
      id: "mpb13lrn",
      title: "Međunarodni sud u Haagu",
      content: `<h3>Položaj i sastav</h3>
<p><strong>Međunarodni sud</strong> (MS) osnovan je Poveljom UN-a kao njezin <strong>glavni sudski organ</strong> (čl. 92. Povelje). Djeluje prema Statutu koji je sastavni dio Povelje, a temelji se na Statutu Stalnog suda međunarodne pravde. Sve članice UN-a su po samom članstvu stranke Statuta (čl. 93. st. 1.); država koja nije članica može postati stranka pod uvjetima koje u svakom slučaju određuje Opća skupština na preporuku Vijeća sigurnosti (čl. 93. st. 2.).</p>
<h4>Suci</h4>
<ul>
<li>Sud ima <strong>15 sudaca</strong>, među kojima nikoja dvojica nisu državljani iste države (čl. 3. Statuta). Neovisni su, visokog moralnog ugleda, a biraju se bez obzira na državljanstvo.</li>
<li>Pri izboru se vodi računa da su u cjelini zastupljeni glavni oblici civilizacije i glavni pravni sustavi svijeta (čl. 9.).</li>
<li>Mandat traje <strong>9 godina</strong>, uz mogućnost ponovnog izbora (čl. 13.). U prvom sastavu isteklo je pet mandata nakon tri godine, a pet nakon šest, zato se Sud obnavlja <strong>svake treće godine za trećinu</strong> (tako skripta).</li>
<li>Suci su <strong>nesmjenjivi</strong> do isteka mandata, osim ako ostali suci jednoglasno ocijene da više ne ispunjavaju uvjete (čl. 18.). Mogu dati ostavku, upućenu predsjedniku Suda (čl. 13. st. 4.).</li>
<li>Ne smiju obavljati političku ni upravnu funkciju niti drugo zanimanje (čl. 16.), niti nastupati kao agent ili odvjetnik u predmetima (čl. 17.).</li>
<li>Sud bira predsjednika i potpredsjednika na tri godine (čl. 21.); kvorum je devet sudaca (čl. 25.).</li>
</ul>
<h4>Izbor sudaca</h4>
<p>Suce <strong>bira Opća skupština i Vijeće sigurnosti paralelno</strong>, neovisno jedno o drugome (čl. 8.). Biraju s popisa osoba koje predlažu nacionalne skupine članova Stalnog arbitražnog suda; skupina može predložiti najviše četiri osobe, od kojih najviše dvije vlastitog državljanstva (čl. 4. i 5.). Izabran je kandidat koji dobije <strong>apsolutnu većinu</strong> glasova i u Općoj skupštini i u Vijeću sigurnosti (čl. 10.). Pri glasovanju u Vijeću sigurnosti nema razlike između stalnih i nestalnih članica, pa nema prava veta.</p>
<h4>Suci ad hoc</h4>
<p>Suci državljanstva stranaka zadržavaju pravo sudjelovati u predmetu. Ako Sud u sastavu ima suca državljanina jedne stranke, <strong>druga stranka može izabrati osobu koja će sjediti kao sudac</strong> (<em>ad hoc</em>); isto vrijedi ako Sud nema suca nijedne stranke (čl. 31.). Takav sudac odlučuje na temelju potpune jednakosti s ostalim sucima.</p>
<h4>Vijeća</h4>
<p>Sud može osnivati vijeća od triju ili više sudaca za posebne vrste predmeta ili za pojedini predmet, i to ako stranke to zatraže (čl. 26.). Svake godine osniva i vijeće od pet sudaca za skraćeni postupak (čl. 29.). Presuda vijeća smatra se presudom Suda (čl. 27.).</p>

<h3>Funkcije Suda</h3>
<ul>
<li>izricanje presuda u <strong>parnicama između država</strong>;</li>
<li>izricanje <strong>savjetodavnih mišljenja</strong> na zahtjev ovlaštenih organa UN-a.</li>
</ul>

<h3>Nadležnost u sporovima</h3>
<p>Stranke u sporu pred Sudom mogu biti <strong>samo države</strong> (čl. 34. st. 1.). Sud je otvoren državama strankama Statuta (čl. 35.); međunarodne organizacije mu mogu davati informacije. Nadležnost obuhvaća sve predmete koje mu stranke podnesu te sve što je posebno predviđeno Poveljom ili ugovorima na snazi (čl. 36. st. 1.).</p>
<table><thead><tr><th>Temelj nadležnosti</th><th>Sadržaj</th><th>Za koji spor</th></tr></thead><tbody>
<tr><td>Poseban sporazum (kompromis, pristatna pogodba)</td><td>stranke zajednički iznose spor Sudu; postupak počinje priopćenjem kompromisa Sudu</td><td>spor koji je već nastao</td></tr>
<tr><td>Kompromisna klauzula</td><td>odredba ugovora o nadležnosti Suda (npr. Konvencija o genocidu, 1948.)</td><td>budući sporovi iz tog ugovora</td></tr>
<tr><td>Fakultativna klauzula (čl. 36. st. 2.)</td><td>jednostrana izjava glavnom tajniku UN-a o prihvaćanju nadležnosti prema svakoj državi koja je prihvatila istu obvezu</td><td>sve buduće pravne sporove s takvim državama</td></tr>
<tr><td>Forum prorogatum</td><td>nadležnost koju tužena država prihvati naknadno, nakon podnošenja tužbe</td><td>konkretan spor</td></tr>
</tbody></table>
<p>Fakultativnom klauzulom države priznaju nadležnost Suda kao obveznu <em>ipso facto</em> i bez posebnog sporazuma za pravne sporove o tumačenju ugovora, bilo kojem pitanju međunarodnog prava, postojanju činjenice koja bi bila povreda međunarodne obveze te vrsti i opsegu naknade (čl. 36. st. 2.). Izjava može biti bezuvjetna, uz reciprocitet ili na određeno vrijeme (st. 3.), a polaže se kod glavnog tajnika (st. 4.). Ako se spori nadležnost, <strong>odlučuje sam Sud</strong> (st. 6.).</p>
<p>Pri odlučivanju Sud primjenjuje međunarodne ugovore, običaj, opća načela prava te kao pomoćno sredstvo sudske odluke i nauk najstručnijih pravnika (čl. 38.); ako se stranke slože, može suditi i <em>ex aequo et bono</em>.</p>

<h3>Postupak u parnici</h3>
<h4>Pokretanje</h4>
<p>Predmet se pokreće ili <strong>priopćenjem kompromisa</strong> ili <strong>pisanom tužbom</strong> upućenom tajniku Suda; u oba se slučaja navode predmet spora i stranke (čl. 40.). Svaku stranku zastupa agent, a mogu imati i savjetnike i odvjetnike (čl. 42.). Službeni jezici su francuski i engleski (čl. 39.). U svakom trenutku Sud može spojiti dvije ili više parnica; kad dvije države tuže treću zbog istog predmeta, vodi se jedinstvena rasprava i donosi jedinstvena presuda.</p>
<h4>Pismeni dio</h4>
<p>Čine ga <strong>spomenica</strong> (izlaganje činjenica, primjenjivog prava i zaključaka), <strong>odgovor</strong> (priznavanje ili osporavanje činjenica, dopunske činjenice, primjedbe, zaključci) i po potrebi protuodgovor (čl. 43.). Pisma se dostavljaju preko tajnika, rokove određuje Sud. Kod tužbe tužitelj podnosi prvo parnično pismo, a tuženik odgovara; kod kompromisa svaka stranka podnosi prvo pismo i odgovor na protivnikovo. Stranke same dokazuju pravo primjenjivo na spor.</p>
<h4>Prethodni prigovori i privremene mjere</h4>
<ul>
<li>U roku određenom za odgovor tužena strana može istaknuti <strong>prethodne prigovore</strong> nadležnosti Suda ili dopuštenosti tužbe; Sud prekida postupak o glavnoj stvari. Ako ih uvaži, utvrđuje nenadležnost i postupak se obustavlja; ako ih odbaci, nastavlja se glavni postupak uz nove rokove; može i spojiti prigovore s glavnom stvari.</li>
<li><strong>Privremene mjere</strong> (čl. 41.): Sud može, ako smatra da okolnosti to zahtijevaju, odrediti mjere radi očuvanja prava stranaka. Prema skripti može ih odrediti na zahtjev stranke i po službenoj dužnosti, ako se dokaže hitnost i mjera može spriječiti ili umanjiti štetu, i to prije utvrđenja nadležnosti. Obavijest o njima odmah se šalje strankama i Vijeću sigurnosti.</li>
</ul>
<h4>Usmeni dio</h4>
<p>Čine ga saslušanje svjedoka, vještaka, agenata, savjetnika i odvjetnika (čl. 43. st. 5.). Rasprava je <strong>javna</strong>, osim ako Sud odluči drukčije ili stranke zatraže isključenje javnosti (čl. 46.); vodi je predsjednik, vodi se zapisnik (čl. 45. i 47.). Suci mogu postavljati pitanja. Nakon obrade predmeta predsjednik objavljuje završetak rasprave, a Sud se povlači na <strong>tajno vijećanje</strong> (čl. 54.).</p>
<p>Ako jedna strana ne pristupi ili ne brani svoju stvar, druga može tražiti presudu u svoju korist, no Sud se prije mora uvjeriti da je nadležan i da je zahtjev osnovan u činjenicama i pravu (čl. 53.).</p>
<h4>Presuda</h4>
<ul>
<li>odlučuje se većinom prisutnih sudaca, a pri jednakosti glasova odlučuje glas predsjednika (čl. 55.);</li>
<li>presuda mora biti <strong>obrazložena</strong> (čl. 56.); sudac koji se ne slaže može dati odvojeno mišljenje (čl. 57.);</li>
<li>proglašava se na <strong>javnoj sjednici</strong> u prisutnosti stranaka (čl. 58.);</li>
<li>presuda je <strong>konačna i bez priziva</strong>; sporove o njezinu smislu rješava Sud tumačenjem na zahtjev stranke (čl. 60.);</li>
<li>obvezuje <strong>samo stranke i samo u tom predmetu</strong> (čl. 59.);</li>
<li>revizija je moguća samo zbog nove odlučne činjenice, u roku šest mjeseci od otkrića i najkasnije deset godina od presude (čl. 61.);</li>
<li>svaka strana snosi vlastite troškove, ako Sud ne odluči drukčije (čl. 64.).</li>
</ul>
<h4>Izvršenje (čl. 94. Povelje)</h4>
<p>Svaka članica UN-a obvezuje se prihvatiti odluku Suda u svakom sporu u kojem je stranka. Ako stranka ne izvrši obveze iz presude, druga se strana može obratiti <strong>Vijeću sigurnosti</strong>, koje može dati preporuku ili odlučiti o mjerama za izvršenje presude. Čl. 95. dopušta državama da svoje sporove povjere i drugim sudovima.</p>

<h3>Savjetodavno mišljenje</h3>
<p>Mišljenje (<em>advisory opinion</em>) mogu tražiti <strong>Opća skupština i Vijeće sigurnosti</strong> za svako pravno pitanje, a drugi organi UN-a i specijalizirane ustanove koje Opća skupština na to ovlasti, za pravna pitanja iz svojeg djelokruga (čl. 96. Povelje; čl. 65. Statuta). <strong>Države ne mogu tražiti mišljenje.</strong> Sud daje samo pravna mišljenja; ako pitanje nije pravno, mišljenje se odbija.</p>
<ul>
<li>Zahtjev je <strong>pisani podnesak</strong> koji precizira pravno pitanje, uz dokumente koji ga osvjetljavaju; upućuje se preko glavnog tajnika UN-a ili najvišeg dužnosnika ovlaštene ustanove (čl. 65. st. 2.).</li>
<li>Tajnik Suda priopćuje zahtjev državama koje se mogu pojaviti pred Sudom i organizacijama koje bi mogle dati informacije; one mogu podnijeti pismene izjave i komentirati izjave drugih (čl. 66.).</li>
<li>Nakon pismenog dijela Sud odlučuje o <strong>javnoj raspravi</strong>.</li>
<li>Mišljenje se donosi na <strong>tajnom vijećanju</strong>, izriče na javnoj sjednici (čl. 67.), otpravak se upućuje organu koji ga je zatražio i objavljuje u zborniku presuda i mišljenja Suda.</li>
<li>Sud se u savjetodavnom postupku vodi odredbama Statuta o parnicama u mjeri u kojoj ih smatra primjenjivima (čl. 68.).</li>
</ul>
<p>Mišljenje <strong>nema obveznu snagu</strong>: organ koji ga je tražio može postupiti prema njemu, ali i ne mora. Ipak je autoritativno očitovanje Suda o međunarodnom pravu na snazi.</p>
<table><thead><tr><th></th><th>Parnica</th><th>Savjetodavno mišljenje</th></tr></thead><tbody>
<tr><td>Tko pokreće</td><td>država (kompromis ili tužba)</td><td>Opća skupština, Vijeće sigurnosti, ovlašteni organi i ustanove UN-a</td></tr>
<tr><td>Što Sud daje</td><td>presudu</td><td>pravno mišljenje</td></tr>
<tr><td>Snaga</td><td>obvezna za stranke, konačna</td><td>neobvezujuća</td></tr>
</tbody></table>

<h3>Sličnosti i razlike Suda i arbitraže</h3>
<ul>
<li>Oboje sude <strong>po pravu</strong> i mogu suditi po pravičnosti, ako ih stranke ovlaste za popunjavanje praznine u pravnoj normi.</li>
<li>Suci Međunarodnog suda su <strong>neovisniji</strong>, što povećava povjerenje u objektivnost i olakšava izvršenje presuda.</li>
<li>Sude <strong>dugi niz godina</strong>: iskustvo i kontinuitet te rješenja koja se kasnije mogu primijeniti na druge sporove.</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li>kad Opća skupština ili Vijeće sigurnosti podnese predmet Sudu: to je <strong>savjetodavni postupak</strong>, ne parnica; njegove karakteristike;</li>
<li>mandat sudaca, tko ih bira i tko može pokrenuti postupak: 15 sudaca na 9 godina, bira ih paralelno Opća skupština i Vijeće sigurnosti, postupak pokreću države pod fakultativnom klauzulom ili po drugoj osnovi nadležnosti;</li>
<li>izvršenje presude prema čl. 94. Povelje.</li>
</ul>`
    }
  },

  pravoOruzanihSukoba: {
    id: "mpb14cat",
    name: "Pravo oružanih sukoba: izvori, vrste sukoba, ograničenja ratovanja",
    icon: "fa-shield",
    color: "#b91c1c",
    flashcards: [
      {"id":"mpb14c01","question":"Što je pravo oružanih sukoba (međunarodno humanitarno pravo)?","answer":"Običajna i ugovorna pravila koja ograničavaju sukobljene strane u sredstvima i metodama ratovanja te štite osobe pogođene sukobom.","explanation":"Primjenjuje se u svim vrstama oružanih sukoba; cilj je sukob humanizirati i očuvati dostojanstvo čovjeka."},
      {"id":"mpb14c02","question":"Po čemu se razlikuju haško i ženevsko pravo?","answer":"Haško (ratno) uređuje načine i sredstva ratovanja; ženevsko (humanitarno) štiti osobe u sukobu i ublažava posljedice.","explanation":"S vremenom su srasli u jedan sustav, međunarodno humanitarno pravo (Savjetodavno mišljenje MS-a o nuklearnom oružju, 1996.)."},
      {"id":"mpb14c03","question":"Što propisuje Martensova klauzula?","answer":"U slučajevima koje pisano pravo ne obuhvaća, stanovništvo i ratnici ostaju pod zaštitom običaja, zakona čovječnosti i zahtjeva javne savjesti.","explanation":"Nalazi se u preambuli IV. Haaške konvencije iz 1907."},
      {"id":"mpb14c04","question":"Koji su temeljni izvori prava oružanih sukoba?","answer":"Haaške konvencije (1899., 1907.), četiri Ženevske konvencije (1949.) te Dopunski protokoli I i II (1977.) i III (2005.).","explanation":"Uz njih je Konvencija o poboljšanju sudbine ranjenika iz 1864. i Ženevski protokol o plinovima iz 1925."},
      {"id":"mpb14c05","question":"Koje četiri konvencije čine Ženevske konvencije iz 1949.?","answer":"O ranjenicima i bolesnicima u kopnenim snagama, o brodolomcima na moru, o ratnim zarobljenicima i o zaštiti civila u ratu.","explanation":"Sve četiri imaju zajednički čl. 3. za sukobe bez međunarodnog karaktera."},
      {"id":"mpb14c06","question":"Što uređuju Dopunski protokoli I, II i III?","answer":"DP I štiti žrtve međunarodnih, DP II žrtve nemeđunarodnih oružanih sukoba, a DP III (2005.) uređuje razlikovni amblem.","explanation":"Protokoli I i II doneseni su 1977. na Diplomatskoj konferenciji 1974. – 1977."},
      {"id":"mpb14c07","question":"Što su međunarodni oružani sukobi?","answer":"Objavljeni rat, sukob stranaka Ženevskih konvencija, okupacija te borba naroda protiv kolonijalne dominacije, strane okupacije i rasističkih režima.","explanation":"Posljednji slučaj uvodi tek čl. 1. st. 4. Dopunskog protokola I iz 1977."},
      {"id":"mpb14c08","question":"Što je nemeđunarodni oružani sukob prema DP-u II?","answer":"Sukob državnih snaga i odmetničkih snaga ili organiziranih skupina pod odgovornim zapovjedništvom koje nadziru dio područja i vode stalne vojne operacije.","explanation":"Čl. 1. st. 1. DP-a II; ratno stanje ne nastaje."},
      {"id":"mpb14c09","question":"Što uređuje zajednički čl. 3. Ženevskih konvencija?","answer":"Čovječno postupanje s osobama koje ne sudjeluju u neprijateljstvima; zabrana ubojstva, mučenja, uzimanja talaca i osuda bez suđenja.","explanation":"Prema presudi u predmetu Nikaragva običajno je pravilo primjenjivo u svim vrstama sukoba."},
      {"id":"mpb14c10","question":"Zašto unutarnji nemiri i zategnutosti nisu oružani sukob?","answer":"Pobune i izolirani, sporadični čini nasilja izvan su DP-a II; pitanje je isključive nadležnosti države na njezinu području.","explanation":"Nema druge strane u sukobu, ratnog stanja ni neutralnosti; vrijede ljudska prava."},
      {"id":"mpb14c11","question":"Što je ratište, a što područje ratnih operacija?","answer":"Ratište je sav prostor na kojem se mogu pripremati i voditi neprijateljstva; područje operacija onaj na kojem se borbe doista vode.","explanation":"Ratište obuhvaća državna područja zaraćenih (i njihova mora) te otvoreno more."},
      {"id":"mpb14c12","question":"Što je perfidija?","answer":"Čin kojim se zadobiva povjerenje neprijatelja da ima pravo na zaštitu, s namjerom da se to povjerenje iznevjeri.","explanation":"Primjeri: lažno predavanje, zlouporaba zaštićenih amblema; uvijek je zabranjena. Zabranjen je i napad u neprijateljskoj odori (DP I, čl. 39.)."},
      {"id":"mpb14c13","question":"Što su ratna lukavstva?","answer":"Radnje usmjerene na obmanu protivnika koje ne krše humanitarno pravo, npr. kamuflaža, dezinformacije i lažne operacije.","explanation":"Dopuštena su, ali ne smiju prijeći u perfidiju."},
      {"id":"mpb14c14","question":"Kakav je položaj špijuna?","answer":"Špijunaža nije zabranjena niti je zločin, ali uhvaćeni špijun nema pravo na položaj ratnog zarobljenika.","explanation":"Ako je uhićen nakon što se vratio svojima, smatra se ratnim zarobljenikom."},
      {"id":"mpb14c15","question":"Tko je plaćenik?","answer":"Osoba unovačena za borbu radi osobne koristi i znatno više naknade, a nije državljanin stranke sukoba ni njezin pripadnik.","explanation":"Nema položaj vojnika ni ratnog zarobljenika."},
      {"id":"mpb14c16","question":"Koje su zabranjene vrste oružja?","answer":"Oružje koje bez razlike pogađa vojne i civilne ciljeve ili prouzrokuje suvišne ozljede i patnje, npr. dum-dum meci, otrov i otrovni plinovi.","explanation":"Zabranjene su i mine iznenađenja, protupješačke mine i lasersko oružje; nuklearno oružje je sporno."},
      {"id":"mpb14c17","question":"Pod kojim se uvjetima mjesto proglašava nebranjenim?","answer":"U njemu nema vojnika, oružja i vojne opreme, nepokretne vojne instalacije se ne koriste, a vlasti ne poduzimaju neprijateljske čine.","explanation":"Takvo mjesto nije dopušteno napadati."},
      {"id":"mpb14c18","question":"Što je zaštićeno ratione instrumenti uz nebranjena mjesta?","answer":"Kulturna dobra, objekti nužni za preživljavanje civila te brane, nasipi i nuklearne elektrane s opasnim silama.","explanation":"Izgladnjivanje civila je zabranjeno; objekti s opasnim silama ne napadaju se ni kad su vojni cilj."},
      {"id":"mpb14c19","question":"Tko su regularni, a tko neregularni vojnici?","answer":"Regularni su pripadnici oružanih snaga; neregularni milicije i pokreti otpora izvan njih, koji imaju status ako se pridržavaju uvjeta.","explanation":"Uvjeti: znak raspoznavanja, otvoreno oružje, poštivanje zakona rata, odgovorni zapovjednik."},
      {"id":"mpb14c20","question":"Što je pučki ustanak?","answer":"Spontano laćanje oružja stanovništva neokupiranog područja pri približavanju neprijatelja, bez vremena za organiziranje.","explanation":"Status vojnika imaju ako otvoreno nose oružje i poštuju zakone i običaje rata."},
      {"id":"mpb14c21","question":"Koji je položaj sanitetskog i vjerskog osoblja?","answer":"Zaštićene su osobe, nisu vojnici niti ratni zarobljenici ako padnu u ruke neprijatelja.","explanation":"Mogu se zadržati ako to traže zdravstveno stanje, duhovne potrebe ili broj zarobljenika, ranjenika i civila."},
      {"id":"mpb14c22","question":"Koja prava imaju ratni zarobljenici?","answer":"Human postupak bez diskriminacije, zaštitu života i dostojanstva; odaju samo ime, čin, datum rođenja i matični broj.","explanation":"Štićeni su od zarobljavanja do repatrijacije i u vlasti su neprijateljske sile, a ne pojedinca."}
    ],
    quiz: [
      {"id":"mpb14q01","question":"Pravo koje se prvenstveno bavi načinima i sredstvima ratovanja jest:","options":["haško (ratno) pravo","ženevsko (humanitarno) pravo","pravo ljudskih prava","pravo neutralnosti"],"correct":0},
      {"id":"mpb14q02","question":"Martensova klauzula nalazi se u preambuli:","options":["Ženevske konvencije o ratnim zarobljenicima","Dopunskog protokola I iz 1977.","Povelje Ujedinjenih naroda","IV. Haaške konvencije iz 1907."],"correct":3},
      {"id":"mpb14q03","question":"Borba naroda protiv kolonijalne dominacije međunarodnim oružanim sukobom smatra se tek od:","options":["Haaških konferencija 1899. i 1907.","Ženevskih konvencija iz 1949.","Dopunskog protokola I iz 1977.","Dopunskog protokola III iz 2005."],"correct":2},
      {"id":"mpb14q04","question":"Koji se skup pravila primjenjuje u nemeđunarodnim oružanim sukobima?","options":["zajednički čl. 3. i Dopunski protokol II","sve četiri Ženevske konvencije i Dopunski protokol I","samo Haaški pravilnik o kopnenom ratovanju","pravila o neutralnosti i Konvencija o genocidu"],"correct":0},
      {"id":"mpb14q05","question":"Unutarnji nemiri i izolirani čini nasilja:","options":["na njih se primjenjuje Dopunski protokol II","predstavljaju nemeđunarodni oružani sukob","nisu oružani sukob, već pitanje države","uzrokuju ratno stanje i neutralnost trećih"],"correct":2},
      {"id":"mpb14q06","question":"Vojnik u neprijateljskoj odori izvodi napad na protivnika. Takvo postupanje je:","options":["dopušteno kao ratno lukavstvo","dopušteno ako je odora ukradena","dopušteno samo uz zapovijed zapovjednika","zabranjeno kao zlouporaba odore"],"correct":3},
      {"id":"mpb14q07","question":"Uhvaćeni špijun, za razliku od vojnika:","options":["nema pravo na položaj ratnog zarobljenika","ima status plaćenika","uživa zaštitu kao civilno sanitetsko osoblje","ne može biti pozvan na odgovornost"],"correct":0},
      {"id":"mpb14q08","question":"Koji uvjet NE vrijedi za osobu da bi bila plaćenik?","options":["unovačena je za borbu u sukobu","djeluje za znatno višu materijalnu naknadu","državljanin je stranke sukoba","nije pripadnik oružanih snaga stranke sukoba"],"correct":2},
      {"id":"mpb14q09","question":"Što od navedenog je prema izvoru zabranjeno oružje?","options":["dum-dum meci","minobacači","protuavionski topovi","oklopna vozila"],"correct":0},
      {"id":"mpb14q10","question":"Nebranjeno mjesto mora ispunjavati uvjet da:","options":["u njemu žive samo civili s dozvolom vlasti","se u njemu nalazi najviše tisuću stanovnika","ga je neprijatelj već zauzeo i opskrbljuje ga","u njemu nema vojnika, oružja ni opreme"],"correct":3},
      {"id":"mpb14q11","question":"Pripadnici neregularnih vojnih postrojbi imaju položaj ratnog zarobljenika ako:","options":["nose otvoreno oružje i poštuju zakone rata","su civilne osobe u okupiranom području","su zarobljeni prije početka neprijateljstava","služe kao sanitetsko osoblje"],"correct":0},
      {"id":"mpb14q12","question":"Sanitetsko i vjersko osoblje koje padne u ruke neprijatelja:","options":["smatra se ratnim zarobljenicima","smatra se špijunima","ima položaj zaštićenih osoba","smatra se plaćenicima"],"correct":2},
      {"id":"mpb14q13","question":"Osobe hors de combat jesu one koje:","options":["su izvan bojnog ustroja, npr. ranjene","pripadaju sanitetskoj službi neprijatelja stranke","su unovačene radi osobne materijalne koristi","nose otvoreno oružje bez znaka raspoznavanja"],"correct":0},
      {"id":"mpb14q14","question":"Ratni zarobljenik obvezan je odati samo:","options":["vojni raspored i naoružanje svoje postrojbe","imena i činove drugih zarobljenika","ime, čin, datum rođenja i matični broj","podatke o zapovjedniku i planovima operacija"],"correct":2}
    ],
    fillBlanks: [
      {"id":"mpb14f01","sentence":"Martensova klauzula nalazi se u preambuli _______ Haaške konvencije iz 1907. godine.","answer":"četvrte","hint":"Redni broj; genitiv ženskog roda."},
      {"id":"mpb14f02","sentence":"Četiri Ženevske konvencije o humanitarnom pravu donesene su godine _______.","answer":"1949","hint":"Nekoliko godina nakon Drugog svjetskog rata."},
      {"id":"mpb14f03","sentence":"Zajednički članak _______ Ženevskih konvencija uređuje sukobe koji nemaju međunarodni karakter.","answer":"3","hint":"Jedna znamenka."},
      {"id":"mpb14f04","sentence":"Zlouporaba povjerenja neprijatelja pretvaranjem da se ima pravo na zaštitu naziva se _______.","answer":"perfidija","hint":"Za razliku od ratnih lukavstava, uvijek je zabranjena."},
      {"id":"mpb14f05","sentence":"Osoba koju se ne smije napadati jer je onesposobljena ranama ili je položila oružje naziva se hors de _______.","answer":"combat","hint":"Francuska imenica."},
      {"id":"mpb14f06","sentence":"Uhvaćeni špijun nema pravo na položaj ratnog _______.","answer":"zarobljenika","hint":"Imenica u genitivu jednine, muški rod."},
      {"id":"mpb14f07","sentence":"Pripadnici pučkog ustanka imaju status vojnika ako otvoreno nose _______ i poštuju zakone rata.","answer":"oružje","hint":"Ono čime se bore."},
      {"id":"mpb14f08","sentence":"Ratni zarobljenici zaštićeni su od zarobljavanja do _______.","answer":"repatrijacije","hint":"Imenica u genitivu; završna faza zarobljeništva."}
    ],
    learn: {
      id: "mpb14lrn",
      title: "Pravo oružanih sukoba: izvori, vrste sukoba, ograničenja ratovanja",
      content: `<h3>Pojam i sadržaj prava oružanih sukoba</h3>
<p><strong>Pravo oružanih sukoba</strong> (ratno pravo, humanitarno pravo) je skup pravnih pravila, običajnih i ugovornih, koja imaju za cilj rješavanje humanitarnih problema što proizlaze iz oružanih sukoba. Ona <strong>ograničavaju pravo sukobljenih strana</strong> u korištenju metoda i sredstava ratovanja koji im stoje na raspolaganju te <strong>štite osobe</strong> pogođene sukobom. Primjenjuje se u svim vrstama oružanih sukoba.</p>
<p>Cilj <strong>međunarodnog humanitarnog prava (MHP)</strong> je zaštititi ljudska bića i očuvati dostojanstvo čovjeka u izvanrednoj situaciji oružanog sukoba, tj. sukob humanizirati. Pravila koja teže razumu i humanosti postavljaju se u nerazumnim uvjetima (paradoks humanizacije). MHP ne donosi pravila koja bi rat smatrala nemogućim, nego se mora pomiriti s ratom da bi njegove učinke zadržalo unutar granica apsolutne vojne nužnosti.</p>
<h3>Ratno i humanitarno pravo</h3>
<ul>
<li><strong>Haško (ratno) pravo</strong> prvenstveno se bavi <strong>načinima i sredstvima ratovanja</strong>.</li>
<li><strong>Ženevsko (humanitarno) pravo</strong> prvenstveno se bavi <strong>zaštitom osoba</strong> u sukobima i ublažavanjem njegovih posljedica; to je ljudskopravna komponenta rata.</li>
</ul>
<p>Haško i ženevsko pravo toliko su se povezali da su prerasli u jedan kompleksni sustav, međunarodno humanitarno pravo (Savjetodavno mišljenje Međunarodnog suda o legalnosti uporabe nuklearnog oružja, 1996.).</p>
<h3>Razvoj i izvori</h3>
<table><thead><tr><th>Izvor</th><th>Sadržaj</th></tr></thead><tbody>
<tr><td>Konvencija o ranjenicima u vojskama u ratu (1864.)</td><td>početak ugovornog humanitarnog prava</td></tr>
<tr><td>Haaške mirovne konferencije (1899., 1907.)</td><td>Haaški pravilnik o kopnenom ratovanju; konvencije o pomorskom ratovanju</td></tr>
<tr><td>Ženevski protokol (1925.)</td><td>zabrana plinovitih i bakterioloških sredstava</td></tr>
<tr><td>Ženevske konvencije (1949.)</td><td>četiri konvencije: ranjenici i bolesnici u oružanim snagama; ranjenici, bolesnici i brodolomci na moru; ratni zarobljenici; zaštita civila u ratu</td></tr>
<tr><td>Dopunski protokoli I i II (1977.)</td><td>zaštita žrtava međunarodnih (DP I) i nemeđunarodnih (DP II) oružanih sukoba</td></tr>
<tr><td>Dopunski protokol III (2005.)</td><td>razlikovni amblem</td></tr>
</tbody></table>
<p><strong>Martensova klauzula</strong> (preambula IV. Haaške konvencije iz 1907.): u situacijama koje nisu obuhvaćene pisanim pravom, stanovništvo i ratnici ostaju pod zaštitom načela međunarodnog prava koja proizlaze iz običaja među civiliziranim narodima, iz zakona čovječnosti i zahtjeva javne savjesti.</p>
<h3>Od rata do oružanih sukoba</h3>
<p>Do kraja Drugog svjetskog rata razlikovali su se <strong>rat</strong> (borba među državama s namjerom ratovanja), uporaba oružane sile koja ne dovodi do rata i građanski rat. Zabranu agresivnog rata donio je tek Briand-Kellogov pakt iz 1928. Nakon Drugog svjetskog rata govori se o: međunarodnim oružanim sukobima, nemeđunarodnim (unutarnjim, građanskim) oružanim sukobima te unutarnjim nemirima, pobunama i izoliranim i sporadičnim činima nasilja.</p>
<p>Kod klasičnog <strong>rata</strong> barem jedna strana mora imati namjeru ratovanja; otpočinje bezuvjetnom ili uvjetnom objavom rata ili objavom države žrtve neobjavljenog napada. Nastaje ratno stanje, a treće države koje se nisu svrstale uz zaraćene strane uživaju prava i dužnosti neutralaca. <strong>Uporaba oružane sile koja ne dovodi do rata</strong> ne stvara ratno stanje ni neutralnost trećih (nepriznati ratovi, oružane represalije, akti samoobrane i druge oružane intervencije).</p>
<h3>Vrste oružanih sukoba i primjenjiva pravila</h3>
<table><thead><tr><th>Vrsta</th><th>Obilježja</th><th>Primjenjivo pravo</th></tr></thead><tbody>
<tr><td>Međunarodni oružani sukobi</td><td>objavljeni rat; oružani sukob stranaka Ženevskih konvencija (i kad jedna ne priznaje ratno stanje); okupacija stranke (i bez oružanog otpora); borba protiv kolonijalne dominacije, strane okupacije i rasističkih režima (čl. 1. st. 4. DP-a I)</td><td>Ženevske konvencije 1949., DP I 1977., sva pravila ratnog prava (Haaške konvencije) te pravila o neutralnosti</td></tr>
<tr><td>Nemeđunarodni oružani sukobi</td><td>neprijateljstva na području jedne države između oružanih snaga te države i odmetničkih snaga ili organiziranih skupina pod odgovornim zapovjedništvom koje nadziru dio područja i vode neprekidne, usmjerene operacije (čl. 1. st. 1. DP-a II); ratno stanje ne nastaje</td><td>zajednički čl. 3. Ženevskih konvencija i DP II; pravila o ograničenju ratovanja; pravila o neutralnosti se ne primjenjuju</td></tr>
<tr><td>Unutarnji nemiri i zategnutosti</td><td>pobune, izolirani i sporadični čini nasilja; to nisu oružani sukobi; nema druge strane osim državne vlasti</td><td>DP II se ne primjenjuje; isključiva nadležnost države; vrijede ljudska prava</td></tr>
</tbody></table>
<p><strong>Zajednički čl. 3. Ženevskih konvencija</strong> nalaže čovječno postupanje s osobama koje ne sudjeluju izravno u neprijateljstvima (uključujući pripadnike snaga koji su položili oružje i osobe izvan bojnog ustroja). Zabranjeni su nasilje protiv života i tijela, ubojstvo, sakaćenje, mučenje, uzimanje talaca, povrede osobnog dostojanstva i izricanje kazni bez prethodnog suđenja.</p>
<p>Međunarodni sud u predmetu Nikaragva ocijenio je da je zajednički čl. 3. dio običajnog prava primjenjiv u svim vrstama sukoba.</p>
<h3>Ograničenja ratovanja ratione loci</h3>
<p><strong>Ratište</strong> je sav prostor na kojem zaraćeni mogu pripremati i voditi neprijateljstva: cijelo državno područje zaraćenih (i morski prostori pod njihovom suverenošću) te otvoreno more. <strong>Područje ratnih operacija</strong> (bojište, vojišna prostorija) je područje na kojem se borbe doista vode.</p>
<h3>Ograničenja s obzirom na sredstva i metode ratovanja</h3>
<ul>
<li>zabranjeno je podmuklo ubijanje ili ranjavanje neprijatelja te gađanje padobranaca koji iskaču u nevolji;</li>
<li>zabranjena je izjava o nedavanju milosti neprijatelju;</li>
<li>zabranjena je zlouporaba parlamentarne zastave i ženevskih znakova.</li>
</ul>
<p><strong>Perfidija</strong>: čini kojima se zadobiva povjerenje neprijatelja, uvjeravajući ga da ima pravo na zaštitu ili obvezu pružiti zaštitu po međunarodnom pravu, s namjerom da se to povjerenje iznevjeri. Primjeri: lažno predavanje pa napad; pretvaranje da se ima status zaštićene osobe; zlouporaba zaštićenih amblema. Zabranjena je i uporaba zastava, amblema, znakova ili odora protivnika pri napadu (DP I, čl. 39. st. 2.), što skripta svrstava među primjere perfidije.</p>
<p><strong>Ratna lukavstva</strong> su radnje usmjerene na obmanu protivnika ili navođenje na neopreznost koje ne krše MHP (kamuflaža, dezinformacije, lažne operacije). Dopuštena su, ali ne smiju prijeći u perfidiju.</p>
<p><strong>Špijunaža</strong> je tajno ili lažno djelovanje radi prikupljanja obavijesti na području operacije jedne zaraćene strane s namjerom da se prenesu drugoj. Nije zabranjena niti je zločin, ali špijun uhvaćen u špijunaži nema pravo na položaj ratnog zarobljenika. Ako je uhićen nakon špijunaže (kad se vratio svojima), smatra se ratnim zarobljenikom.</p>
<p><strong>Plaćenik</strong> nema položaj vojnika ni ratnog zarobljenika, a kumulativno: (a) unovačen je da bi se borio u oružanom sukobu, (b) djeluje radi osobne koristi za naknadu znatno višu od one koju dobivaju vojnici stranke, (c) nije državljanin stranke sukoba, nema u njoj boravište i nije pripadnik njezinih oružanih snaga.</p>
<p><strong>Zabranjena oružja</strong>: ono koje bez razlike pogađa vojne ciljeve i civilne objekte ili prouzrokuje suvišne ozljede i nepotrebne patnje; projektili lakši od 400 grama, dum-dum meci, otrov i otrovni plinovi, mine iznenađenja, protupješačke mine, lasersko oružje. Nuklearno oružje je sporno.</p>
<h3>Ograničenja ratione instrumenti</h3>
<ul>
<li><strong>Nebranjena mjesta</strong>: uvjeti su da se u naselju ne nalaze vojnici, oružje i vojna oprema, da se nepokretne vojne instalacije ne koriste u neprijateljstvima te da vlasti ne poduzimaju neprijateljske čine ni akcije za podršku vojnim operacijama.</li>
<li><strong>Kulturna dobra</strong>: zgrade namijenjene bogoslužju, umjetnosti, znanosti, povijesni spomenici i bolnice, pod uvjetom da se ne koriste u vojne svrhe (Haaški pravilnik 1907., Konvencija o zaštiti kulturnih dobara 1954., DP I 1977., Rimski statut 1998.).</li>
<li><strong>Objekti nužni za preživljavanje stanovništva</strong>: zabranjeno je izgladnjivanje civila i uništavanje dobara poput usjeva, stoke i pitke vode (DP I i II).</li>
<li><strong>Postrojenja s opasnim silama</strong>: brane, nasipi i nuklearne elektrane ne napadaju se ni kad su vojni cilj ako bi napad oslobodio opasne sile i prouzročio velike gubitke među civilima (DP I i II).</li>
</ul>
<h3>Ograničenja ratione personae</h3>
<p>Temelj je načelo razlikovanja sudionika u neprijateljstvima i onih koji ne sudjeluju: civila od vojnika te vojnih od civilnih ciljeva.</p>
<p><strong>Civil</strong> je u međunarodnom sukobu svaka osoba koja nije pripadnik oružanih snaga niti ratni zarobljenik; u nemeđunarodnom svaka osoba koja ne sudjeluje izravno ili je prestala sudjelovati u neprijateljstvima.</p>
<p><strong>Borci</strong> su osobe koje aktivno sudjeluju u neprijateljstvima. Pripadnike jedne strane ne smije se siliti da sudjeluju u operacijama protiv vlastite domovine. U neprijateljskim rukama imaju pravo na status ratnog zarobljenika. Osobe <em>hors de combat</em> (u vlasti protivnika, koje jasno izražavaju namjeru predaje ili su onesposobljene ranama ili bolešću) ne smiju biti napadnute; ubijanje ili ranjavanje vojnika koji je položio oružje je ratni zločin (Rimski statut).</p>
<table><thead><tr><th>Skupina</th><th>Obilježja</th><th>Položaj</th></tr></thead><tbody>
<tr><td>Regularni vojnici</td><td>pripadnici oružanih snaga, milicije i dobrovoljačkih odreda u njihovu sastavu (pod odgovornim zapovjedništvom); strana sama odlučuje hoće li miliciju smatrati oružanim snagama</td><td>ratni zarobljenici</td></tr>
<tr><td>Neregularni vojnici</td><td>milicije, dobrovoljački i pokreti otpora izvan oružanih snaga koji pripadaju strani u sukobu i djeluju unutar njezina područja</td><td>ratni zarobljenici ako imaju uočljiv znak, nose otvoreno oružje, poštuju zakone rata i vodi ih odgovorni zapovjednik</td></tr>
<tr><td>Pučki ustanak</td><td>stanovništvo neokupiranog područja koje se spontano laća oružja kad se neprijatelj približava</td><td>vojnici/ratni zarobljenici ako otvoreno nose oružje i poštuju zakone rata</td></tr>
<tr><td>Sanitetsko i vjersko osoblje (vojno ili civilno)</td><td>nemaju status vojnika</td><td>zaštićene osobe; ne smatraju se ratnim zarobljenicima, a mogu se zadržati zbog zdravstvenog stanja, duhovnih potreba ili broja zarobljenika, ranjenika ili civila</td></tr>
</tbody></table>
<p><strong>Ratni zarobljenici</strong> štićeni su Ženevskom konvencijom (1949.) od trenutka zarobljavanja do repatrijacije. To su osobe sa statusom vojnika u međunarodnom sukobu i osobe koje prate oružane snage. U vlasti su neprijateljske sile, a ne pojedinca, pa je država odgovorna za poštivanje pravila. Imaju pravo na human postupak bez diskriminacije te na zaštitu života, dostojanstva, osobnih prava i uvjerenja; zadržavaju uniforme. Ne smiju se siliti da odaju podatke osim imena, čina, datuma rođenja i matičnog broja.</p>
<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Podjela oružanih sukoba i primjenjiva pravila</strong> te razlika oružanih i neoružanih sukoba.</li>
<li><strong>Nemeđunarodni sukobi i zategnuti odnosi</strong>: ne temelje se na istom pravu (DP II i čl. 3. naspram isključive nadležnosti države).</li>
<li><strong>Vojnik koristi znak Crvenog križa i uniformu suparnika</strong>: nije dopušteno; riječ je o perfidiji (zlouporaba zaštićenog amblema) i o zabranjenoj uporabi odore protivnika pri napadu, za razliku od dopuštenih ratnih lukavstava.</li>
</ul>`
    }
  },

  ratStanjeNeutralnost: {
    id: "mpb15cat",
    name: "Rat: početak i svršetak, okupacija, rat na moru, neutralci, blokada",
    icon: "fa-anchor",
    color: "#57534e",
    flashcards: [
      {"id":"mpb15c01","question":"Koje su glavne pravne posljedice izbijanja međunarodnog oružanog sukoba?","answer":"Nestaju miroljubivi odnosi država, uglavnom se prekidaju diplomatski odnosi, dio ugovora se poništava, a počinje primjena humanitarnog prava.","explanation":"Primateljica mora poštivati diplomatske privilegije i imunitete do napuštanja njezina područja."},
      {"id":"mpb15c02","question":"Mogu li zaraćene strane održavati diplomatske odnose?","answer":"Da, iako se oni uglavnom prekidaju; primjer su Irak i Iran za vrijeme sukoba 1980. – 1988.","explanation":"Prekid diplomatskih odnosa je uobičajena, ali ne i nužna posljedica sukoba."},
      {"id":"mpb15c03","question":"Što se zbiva s dvostranim ugovorima po izbijanju sukoba?","answer":"Poništavaju se ugovori o trgovini, prometu, vojnoj ili političkoj suradnji i ekstradiciji, ili se ne izvršavaju zbog nemogućnosti izvršenja.","explanation":"Istodobno počinju djelovati ugovori o humanitarnom pravu."},
      {"id":"mpb15c04","question":"Koji ugovori ostaju na snazi unatoč oružanom sukobu?","answer":"Ugovori o granicama, oni koji ustanovljuju objektivne režime erga omnes, ugovori s trećim državama i ustavi međunarodnih organizacija.","explanation":"Takvi ugovori ne ovise o miroljubivim odnosima zaraćenih strana."},
      {"id":"mpb15c05","question":"Kako može prestati međunarodni oružani sukob?","answer":"Mirovnim ugovorom, sporazumom o primirju, jednostranom izjavom pobjednice, prestankom neprijateljstava bez ugovora ili upokorenjem.","explanation":"Pet načina prestanka sukoba prema skripti."},
      {"id":"mpb15c06","question":"Što je mirovni ugovor i što je postliminium?","answer":"Uobičajen način okončanja sukoba koji uređuje sva sporna pitanja; ako nema rješenja, vrijedi postliminium: obnova prijeratnih osobnih prava.","explanation":"Kod aneksije se kao pravna fikcija uzima kontinuitet državnosti, ali ne smije proteći previše vremena."},
      {"id":"mpb15c07","question":"Što je sporazum o primirju kao način prestanka sukoba?","answer":"Sklopljen radi prekida neprijateljstava; ako mirovni ugovor izostane, smatra se ugovorom o prestanku oružanog sukoba.","explanation":"Primirje je najprije sredstvo okončanja neprijateljstava, a ne trajnog mira."},
      {"id":"mpb15c08","question":"Što je jednostrana izjava sile pobjednice?","answer":"Način prestanka sukoba kad mirovni ugovor iz političkih razloga nije izgledan; praksa nakon Drugog svjetskog rata prema Njemačkoj, Austriji i Japanu.","explanation":"Sukob se okončava aktom jedne strane."},
      {"id":"mpb15c09","question":"Što je upokorenje (debelacija)?","answer":"Osvajanje cijelog područja neprijatelja i aneksija nakon prestanka svakog otpora; država prestaje biti subjekt međunarodnog prava.","explanation":"Danas bi bilo pravno nevaljano i čin agresije."},
      {"id":"mpb15c10","question":"Koji su načini okončanja neprijateljstava?","answer":"Primirje, opća bezuvjetna kapitulacija, prekid neprijateljstava po nalogu Vijeća sigurnosti i drugi ugovori o obustavi neprijateljstava.","explanation":"Okončanje neprijateljstava nije isto što i prestanak sukoba."},
      {"id":"mpb15c11","question":"Kako se razlikuje lokalno i opće primirje?","answer":"Lokalno vrijedi za određene dijelove vojski i područje, a sklapaju ga i zapovjednici; opće na svim frontovima, sklapaju ga najviši državni organi.","explanation":"Primirje mora biti službeno i na vrijeme priopćeno vlastima i postrojbama."},
      {"id":"mpb15c12","question":"Što je opća bezuvjetna kapitulacija?","answer":"Jednostrani čin poražene države uz sporazum o predaji svih vojnih postrojbi i dokidanje civilnih vlasti u njoj.","explanation":"Primijenjena na Njemačku u Drugom svjetskom ratu: privremeni i ograničeni protektorat saveznika."},
      {"id":"mpb15c13","question":"Kako je Vijeće sigurnosti okončalo Zaljevski rat 1991.?","answer":"Rezolucijom 686 objavljen je prekid neprijateljstava, a rezolucija 687 predstavlja vrstu mirovnog ugovora.","explanation":"Primjer prekida neprijateljstava po nalogu Vijeća sigurnosti."},
      {"id":"mpb15c14","question":"Što je ratna okupacija i stječe li okupator suverenitet?","answer":"Faktična i privremena vlast strane vojske nad tuđim područjem; okupator ne stječe suverenitet nad tim područjem.","explanation":"Zaštitu stanovništva uređuje IV. Ženevska konvencija."},
      {"id":"mpb15c15","question":"Što je blokada u ratu na moru?","answer":"Zabrana pomorskog prometa postignuta zatvaranjem luke ili dijela obale ratnim brodovima i zrakoplovima.","explanation":"Blokirati se može neprijateljska luka ili obala, vlastita ako ju drži neprijatelj, ili neutralno područje na koje su proširene operacije."},
      {"id":"mpb15c16","question":"Koji su uvjeti valjanosti blokade?","answer":"Efektivnost, deklaracija (objava) i notifikacija (priopćenje); mora se jednako primijeniti na brodove svih zastava.","explanation":"Ne smije se koristiti za sprječavanje dostave isključivo namijenjene civilnom stanovništvu."},
      {"id":"mpb15c17","question":"Što je ratni plijen?","answer":"Neprijateljska sredstva i imovina koje zaraćena strana zarobi; na moru se zarobljavaju brodovi i tereti, uz odluku priznog suda.","explanation":"Neutralni brod može biti zarobljen ako krši blokadu ili prevozi ratni krijumčar."},
      {"id":"mpb15c18","question":"Tko uživa prava i dužnosti neutralaca u ratu?","answer":"Treće države koje se nisu svrstale uz zaraćene strane, kad je nastupilo ratno stanje.","explanation":"Kod oružane sile koja ne dovodi do rata ne nastaje ni neutralnost trećih."},
      {"id":"mpb15c19","question":"Koje su osnovne dužnosti neutralne države?","answer":"Nepristranost prema zaraćenima, uzdržavanje od pomaganja jednoj strani i sprječavanje korištenja svojeg područja za ratne operacije.","explanation":"Neutralno područje je nepovredivo."},
      {"id":"mpb15c20","question":"Koja prava ima neutralna država?","answer":"Nepovredivost područja i pravo da zaraćene strane poštuju njezinu neutralnost uz njezino poštivanje obveza.","explanation":"Neutralci moraju trpjeti zakonite mjere zaraćenih, npr. blokadu i pregled brodova."}
    ],
    quiz: [
      {"id":"mpb15q01","question":"Po izbijanju međunarodnog oružanog sukoba uglavnom se:","options":["prekidaju diplomatski odnosi","sklapaju novi savezi s trećim državama","ukidaju ugovori o granicama","gasi ustav međunarodnih organizacija"],"correct":0},
      {"id":"mpb15q02","question":"Oružani sukob NE utječe na važnost ugovora:","options":["o trgovini i prometu","o vojnoj suradnji država","o ekstradiciji između zaraćenih strana","o državnim granicama"],"correct":3},
      {"id":"mpb15q03","question":"Načelo postliminium znači:","options":["trajni prijenos područja na pobjednika","obnovu prijeratnih osobnih prava","ukidanje svih međunarodnih ugovora zaraćenih","obvezu plaćanja ratne odštete pobjedniku"],"correct":1},
      {"id":"mpb15q04","question":"Jednostrana izjava sile pobjednice kao način prestanka sukoba primijenjena je nakon Drugog svjetskog rata prema:","options":["Francuskoj, Belgiji i Nizozemskoj","Italiji, Španjolskoj i Grčkoj","Poljskoj, Mađarskoj i Rumunjskoj","Njemačkoj, Austriji i Japanu"],"correct":3},
      {"id":"mpb15q05","question":"Upokorenje (debelacija) danas je:","options":["pravno nevaljano i čin agresije","dopušteno uz odluku Vijeća sigurnosti","obični način okončanja rata","dopušteno ako nestane otpor"],"correct":0},
      {"id":"mpb15q06","question":"Opće primirje, za razliku od lokalnog, mogu sklopiti:","options":["vojni zapovjednici na pojedinom bojištu","samo najviši državni organi zastupanja","vojnici i parlamentarci na frontu rata","neutralne države u ulozi posrednika"],"correct":1},
      {"id":"mpb15q07","question":"Opća bezuvjetna kapitulacija primijenjena je na Njemačku u:","options":["Prvom svjetskom ratu","Zaljevskom ratu 1991.","Drugom svjetskom ratu","ratu u Indokini 1954."],"correct":2},
      {"id":"mpb15q08","question":"Rezolucija Vijeća sigurnosti 687/91 predstavlja:","options":["vrstu mirovnog ugovora nakon rata","objavu prekida neprijateljstava u ratu","nalog za kapitulaciju poražene države","opće primirje na svim frontovima rata"],"correct":0},
      {"id":"mpb15q09","question":"Okupator na okupiranom području:","options":["stječe suverenitet","stječe vlast koja je trajna","ne stječe suverenitet","postaje nova država"],"correct":2},
      {"id":"mpb15q10","question":"Blokada kao ratna mjera mora biti:","options":["objavljena samo u mirnodopskim uvjetima","primijenjena samo na brodove neprijatelja","usmjerena na prekid dostave civilima","djelotvorna, objavljena i priopćena"],"correct":3},
      {"id":"mpb15q11","question":"Blokada NE smije biti usmjerena na:","options":["isključivo civilnu dostavu stanovništvu","brodove neprijateljske zastave i terete","ulaz u neprijateljsku luku ili obalu","brodove koje prate neprijateljski ratni brodovi"],"correct":0},
      {"id":"mpb15q12","question":"Treće države uživaju prava i dužnosti neutralaca ako:","options":["izričito podupiru jednu zaraćenu stranu","su članice Vijeća sigurnosti","se nisu svrstale uz nijednu zaraćenu stranu","sudjeluju u operacijama pod ovlaštenjem UN-a"],"correct":2}
    ],
    fillBlanks: [
      {"id":"mpb15f01","sentence":"Ponovno uspostavljanje prijeratnih osobnih prava naziva se načelo _______.","answer":"postliminium","hint":"Latinska imenica na -um."},
      {"id":"mpb15f02","sentence":"Osvajanje cijelog područja neprijateljske države nakon kojeg slijedi aneksija zove se _______.","answer":"debelacija","hint":"Imenica latinskog podrijetla na -cija."},
      {"id":"mpb15f03","sentence":"Opću bezuvjetnu _______ primijenili su saveznici prema Njemačkoj 1945.","answer":"kapitulaciju","hint":"Imenica u akuzativu na -ju."},
      {"id":"mpb15f04","sentence":"Rezolucijom Vijeća sigurnosti 686/91. objavljen je prekid neprijateljstava u _______ ratu.","answer":"Zaljevskom","hint":"Rat u kojem je sudjelovao Irak 1991. godine."},
      {"id":"mpb15f05","sentence":"Uvjeti valjanosti blokade su efektivnost, deklaracija i _______.","answer":"notifikacija","hint":"Imenica latinskog podrijetla na -cija."},
      {"id":"mpb15f06","sentence":"Blokada mora biti primijenjena jednako prema brodovima _______ zastava.","answer":"svih","hint":"Zamjenički pridjev u genitivu množine."},
      {"id":"mpb15f07","sentence":"Okupator na okupiranom području ne stječe _______.","answer":"suverenitet","hint":"Imenica latinskog podrijetla; po njoj se okupacija razlikuje od aneksije."},
      {"id":"mpb15f08","sentence":"Treće države koje se nisu svrstale uz zaraćene strane uživaju prava i dužnosti _______.","answer":"neutralaca","hint":"Imenica u genitivu množine, muški rod."}
    ],
    learn: {
      id: "mpb15lrn",
      title: "Rat: početak i svršetak, okupacija, rat na moru, neutralci, blokada",
      content: `<h3>Pravne posljedice izbijanja međunarodnog oružanog sukoba</h3>
<p>Izbijanjem međunarodnog oružanog sukoba nestaju <strong>miroljubivi odnosi država</strong>. Uglavnom se <strong>prekidaju diplomatski odnosi</strong>; država primateljica ipak je dužna poštivati diplomatske privilegije i imunitete do napuštanja njezina područja (u zadanom roku). Praksa poznaje i slučajeve u kojima su zaraćene strane održavale diplomatske odnose (Irak i Iran za vrijeme sukoba 1980. – 1988.).</p>
<ul>
<li><strong>Dvostrani ugovori</strong> (o trgovini, prometu, vojnoj ili političkoj suradnji, ekstradiciji) poništavaju se ili se ne izvršavaju zbog nemogućnosti izvršenja.</li>
<li>Počinje primjena <strong>ugovora o humanitarnom pravu</strong>.</li>
<li>Sukob <strong>nema utjecaja</strong> na važnost ugovora o granicama, ugovora koji ustanovljuju objektivne režime <em>erga omnes</em>, ugovora s trećim državama i ugovora koji su ustavi međunarodnih organizacija.</li>
</ul>
<h3>Prestanak međunarodnog oružanog sukoba</h3>
<table><thead><tr><th>Način</th><th>Obilježja</th></tr></thead><tbody>
<tr><td>Mirovni ugovor (ili ugovor druge vrste)</td><td>uobičajen način; uređuje sva sporna pitanja (povlačenje postrojbi, repatrijaciju zarobljenika, naknadu štete, sukcesiju); bez konkretnijih rješenja vrijedi načelo <em>postliminium</em>, tj. ponovno se uspostavljaju osobna prava iz vremena prije rata (okupacije); kod aneksije uzima se kao pravna fikcija kontinuitet državnosti, ali ne smije proteći previše vremena</td></tr>
<tr><td>Sporazum o primirju</td><td>sklopljen da okonča neprijateljstva; ako mirovni ugovor ne bude sklopljen, smatra se ugovorom o prestanku oružanog sukoba</td></tr>
<tr><td>Jednostrana izjava sile pobjednice</td><td>kad mirovni ugovor iz političkih razloga nije izgledan; praksa poslije Drugog svjetskog rata prema Njemačkoj, Austriji i Japanu</td></tr>
<tr><td>Prestanak neprijateljstava bez posebnog ugovora</td><td>sukob jednostavno zamre</td></tr>
<tr><td>Upokorenje (debelacija)</td><td>osvajanje cijelog područja neprijatelja i aneksija, uz uvjet da nestane svaki otpor i vlast upokorene države, koja prestaje biti subjekt međunarodnog prava; danas pravno nevaljano i čin agresije</td></tr>
</tbody></table>
<h3>Okončanje neprijateljstava</h3>
<p><strong>Primirje</strong> obustavlja ratne operacije uzajamnim sporazumom zaraćenih strana; mora biti službeno i pravodobno priopćeno nadležnim vlastima i postrojbama. <em>Lokalno</em> primirje vrijedi samo za određene dijelove vojski i područje, a mogu ga sklopiti i vojni zapovjednici. <em>Opće</em> primirje vrijedi na svim frontovima, a mogu ga sklopiti samo najviši državni organi vanjskog zastupanja.</p>
<p><strong>Opća bezuvjetna kapitulacija</strong> je jednostrani čin poražene države praćen sporazumom o predaji svih vojnih postrojbi i dokidanjem civilnih vlasti u njoj. Primijenjena je u Drugom svjetskom ratu: bezuvjetna kapitulacija Njemačke, privremeno dokidanje njemačke vlasti na svim razinama i „okupacija” saveznika, tj. privremeni i ograničeni protektorat.</p>
<p><strong>Prekid neprijateljstava ili primirje po nalogu Vijeća sigurnosti</strong> traje za vrijeme određeno rezolucijom, a u tom roku treba postići trajniji politički sporazum uz posredovanje UN-a. Primjer: rezolucija 686/91. objavila je prekid neprijateljstava u Zaljevskom ratu 1991., a rezolucija 687/91. predstavlja vrstu mirovnog ugovora. Postoje i <strong>drugi ugovori</strong> o obustavi neprijateljstava, sklopljeni na diplomatskim konferencijama ili uz posredovanje trećih država (npr. Ženevska konferencija o Indokini 1954.).</p>
<h3>Ratna okupacija</h3>
<p>Prema skripti je okupacija stranke Ženevskih konvencija međunarodni oružani sukob, čak i ako ne nailazi na oružani otpor. Osnovna pravila: okupacija je <strong>faktična i privremena vlast</strong> strane vojske nad tuđim područjem; <strong>okupator ne stječe suverenitet</strong> nad njim. Stanovništvo štiti <strong>IV. Ženevska konvencija</strong> (zaštita građanskih osoba u ratu) i Haaški pravilnik iz 1907. Stjecanje područja silom danas je nevaljano (Povelja UN-a, Deklaracija o 7 načela iz 1970.).</p>
<h3>Rat na moru: ratni plijen i blokada</h3>
<p><strong>Ratni plijen</strong> zaraćena strana na moru može zarobiti neprijateljske trgovačke brodove i terete, a neutralne brodove ako krše blokadu ili prevoze ratni krijumčar; zakonitost zarobljavanja ocjenjuje prizni sud zarobitelja.</p>
<p><strong>Blokada</strong> je zabrana pomorskog prometa koja se postiže zatvaranjem luke ili dijela obale pomoću ratnih brodova i zrakoplova. Blokirati se može neprijateljska luka ili obala, vlastita luka ili obala ako je u vlasti neprijatelja, ili neutralno područje na koje su proširene ratne operacije. Uvjeti valjanosti:</p>
<ul>
<li><strong>efektivnost</strong> (stvarno zatvaranje, ne samo na papiru);</li>
<li><strong>deklaracija</strong> (objava blokade);</li>
<li><strong>notifikacija</strong> (priopćenje blokade);</li>
<li>jednaka primjena prema brodovima <strong>svih zastava</strong> (nepristranost).</li>
</ul>
<p>Blokada se ne smije koristiti da bi se spriječila dostava koja je isključivo namijenjena civilnom stanovništvu. Je li blokada dopuštena? Kao ratna mjera dopuštena je uz navedene uvjete; u miru bi, bez ovlaštenja Vijeća sigurnosti ili samoobrane, uporaba sile bila zabranjena Poveljom UN-a.</p>
<h3>Neutralci</h3>
<p>Kad nastupi ratno stanje, treće države koje se nisu svrstale uz zaraćene strane uživaju <strong>prava i dužnosti neutralaca</strong>. Kod uporabe oružane sile koja ne dovodi do rata (i u građanskom ratu) neutralnost trećih ne nastaje. Dužnosti neutralca su <strong>nepristranost</strong>, uzdržavanje od pomaganja zaraćenima i sprječavanje korištenja svojeg područja za ratne operacije; prava su <strong>nepovredivost područja</strong> i poštivanje neutralnosti od zaraćenih; neutralac mora trpjeti zakonite mjere, npr. blokadu. Za razliku od toga, trajna neutralnost je stanje države koja ne sudjeluje ni u kojem sukobu i ne sklapa vojne saveze (npr. Švicarska).</p>
<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Ratna blokada</strong>: pojam (zatvaranje luke ili obale ratnim brodovima i zrakoplovima), uvjeti (efektivnost, deklaracija, notifikacija), jednaka primjena prema svim zastavama i zabrana sprječavanja dostave civilima.</li>
</ul>`
    }
  }
};

if (typeof window !== 'undefined') window.mpPfriM2 = mpPfriM2;
if (typeof module !== 'undefined' && module.exports) module.exports = mpPfriM2;
