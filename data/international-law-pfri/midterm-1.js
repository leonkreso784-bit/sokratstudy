// Međunarodno pravo (PFRI) — Međuispit
// Granica iz izvedbenog plana 2026./27.: tematske cjeline 1–5 (uvodna pitanja, izvori, subjekti, organi međunarodnih odnosa, odgovornost).
// Plan i izvori: docs/subjects/INTERNATIONAL_LAW_PLAN.md
// Pravo ugovora građeno iz Bečke konvencije o pravu ugovora (1969.) — studentske skripte ga nemaju.

const mpPfriM1 = {
  pojamPodjela: {
    id: "mpa01cat",
    name: "Pojam, narav i podjela međunarodnog prava",
    icon: "fa-globe",
    color: "#4338ca",
    flashcards: [
      {"id":"mpa01c01","question":"Kako skripta definira međunarodno pravo?","answer":"Sustav pravnih pravila koji na pravni način uređuju odnose između subjekata tog prava.","explanation":"Svaki dio definicije nosi poseban smisao: „sustav“, „pravna pravila“, „na pravni način“, „subjekti“."},
      {"id":"mpa01c02","question":"Tko je subjekt međunarodnog prava?","answer":"Nositelj prava i obveza u MP koji djeluje izravno po njegovim pravilima i izravno je podvrgnut tom poretku.","explanation":"Subjekt se ne mora oslanjati na posredovanje drugog subjekta da bi imao prava i obveze."},
      {"id":"mpa01c03","question":"Koje dvije sposobnosti imaju subjekti MP?","answer":"Pravnu (biti nositelj prava i obveza) i djelatnu (sudjelovati u stvaranju i izmjeni normi MP).","explanation":"Djelatna sposobnost uključuje sklapanje ugovora, isticanje zahtjeva i odgovornost za protupravna djela."},
      {"id":"mpa01c04","question":"Kako se kroz povijest mijenjalo shvaćanje o subjektima MP?","answer":"Dugo je država bila jedini subjekt; od 19. st. uz države se pojavljuju i drugi subjekti.","explanation":"Uz države, javljaju se međunarodne komisije, papa, ustanici i narodi."},
      {"id":"mpa01c05","question":"Tko se danas može pojaviti kao subjekt MP?","answer":"Države, međuvladine organizacije, ustanici i oslobodilački pokreti te internacionalizirana područja.","explanation":"Svi nisu jednaki: države imaju punu sposobnost, ustanici i pokreti samo ograničenu."},
      {"id":"mpa01c06","question":"Što su međuvladine međunarodne organizacije?","answer":"Subjekti MP koje su osnovale države i kojima su države članice.","explanation":"Razlikuju se od države po tome što im sposobnost proizlazi iz volje država osnivača."},
      {"id":"mpa01c07","question":"Što znači da je MP uređeno „na pravni način“?","answer":"Kršenje pravila MP povlači odgovornost, za razliku od pukog običaja i pravila kurtoazije.","explanation":"Odgovornost je mjerilo po kojem se pravno pravilo razlikuje od običajnog ili uljudbenog."},
      {"id":"mpa01c08","question":"Što znači da je MP „sustav“ pravnih pravila?","answer":"To je povezana cjelina pravila; pravna praznina popunjava se analogijom s već usvojenim rješenjima.","explanation":"Praznina ne znači da pravila nema, nego se rješava prema srodnim pravilima sustava."},
      {"id":"mpa01c09","question":"Zašto je država glavni subjekt MP?","answer":"Suverena država je od 19. st. glavni stvaratelj pravila MP, a ta se pravila uglavnom primjenjuju na države.","explanation":"Suverenost država je u korelaciji s potrebama međunarodne zajednice kao cjeline."},
      {"id":"mpa01c10","question":"Zašto se postavlja pitanje je li međunarodna zajednica subjekt MP?","answer":"Imperativnu normu prihvaća međunarodna zajednica u cjelini, a ugovori štite interese čovječanstva i zajedničku baštinu.","explanation":"Primjeri zajedničke baštine su Zona (UNCLOS, 1982.) i svemir (Ugovor o svemiru, 1967.)."},
      {"id":"mpa01c11","question":"Kako se MP dijeli prema prostornoj važnosti?","answer":"Opće pravo djeluje u cijeloj međunarodnoj zajednici, a partikularno među užim krugom subjekata.","explanation":"Primjer partikularnog izvora je ugovor koji vežu samo njegove stranke."},
      {"id":"mpa01c12","question":"Kako se norme MP dijele prema domašaju važnosti?","answer":"Na dispozitivne (stranke ih mogu mijenjati sporazumom) i imperativne (ius cogens) od kojih se ne smije odstupiti.","explanation":"Imperativne se nazivaju i apsolutno obveznima ili kogentnima."},
      {"id":"mpa01c13","question":"Što je imperativna (kogentna) norma prema čl. 53. Bečke konvencije?","answer":"Norma koju je prihvatila i priznala čitava međunarodna zajednica država, bez dopuštenog odstupanja, izmjenjiva samo novom normom iste prirode.","explanation":"Definicija je dana „za potrebe Konvencije“ iz 1969."},
      {"id":"mpa01c14","question":"Što se događa s ugovorom u sukobu s imperativnom normom?","answer":"Ugovor koji je u trenutku sklapanja protivan imperativnoj normi je ništav (čl. 53.).","explanation":"Ako nova imperativna norma tek nastane, postojeći ugovor u sukobu s njom postaje ništav i prestaje (čl. 64.)."},
      {"id":"mpa01c15","question":"Po čemu se razlikuju ugovori-zakoni i ugovori-pogodbe?","answer":"Zakoni: identična volja stranaka usmjerena istom cilju (zabrana genocida). Pogodbe: različita volja usmjerena istom cilju (kupoprodaja).","explanation":"Zakon (uglava) stvara opću normu, pogodba uređuje razmjenu među strankama."},
      {"id":"mpa01c16","question":"Koje oblike može imati međunarodnopravna norma?","answer":"Usmeni (običaj) i pisani, tj. opće konvencije o kodifikaciji te ugovori (zakoni i pogodbe).","explanation":"Opće konvencije o kodifikaciji potvrđuju pravila općeg MP."},
      {"id":"mpa01c17","question":"Što je „pravo rata“, a što „pravo mira“?","answer":"Podjela normi po vremenu primjene; neki autori je u sustavu s Poveljom UN-a smatraju neopravdanom.","explanation":"Ipak, norme humanitarnog prava primjenjuju se tek izbijanjem oružanog sukoba."},
      {"id":"mpa01c18","question":"Koja se razdoblja razlikuju u povijesti MP?","answer":"Najstarije doba, Grčka i Rim, srednji vijek, 1789. do I. svj. rata, međuratno razdoblje, doba od II. svj. rata.","explanation":"Najstariji su ugovori o arbitraži radi razgraničenja (Sumerani) i ugovori hetitske države."}
    ],
    quiz: [
      {"id":"mpa01q01","question":"Prema skripti, međunarodno pravo je:","options":["sustav pravnih pravila koji uređuje odnose između subjekata tog prava","skup običaja i pravila kurtoazije koji uređuje odnose između država i organizacija","skup propisa naddržavne vlasti koji obvezuje sve države svijeta jednako","grana unutarnjeg prava koja uređuje vanjskopolitičke odnose pojedine države"],"correct":0},
      {"id":"mpa01q02","question":"Pravna sposobnost subjekta MP znači da je on:","options":["ovlašten sklapati međunarodne ugovore","nositelj prava i obveza u MP","sudionik u izmjeni normi općeg prava","odgovoran isključivo za protupravna djela"],"correct":1},
      {"id":"mpa01q03","question":"Što od navedenog spada u djelatnu sposobnost subjekta MP?","options":["pripadanje pravnom poretku međunarodne zajednice","uživanje prava i obveza prema pravilima MP","sudjelovanje u stvaranju i izmjeni normi MP","podvrgnutost obvezama iz običajnog prava"],"correct":2},
      {"id":"mpa01q04","question":"Do 19. stoljeća, a dugo i poslije, u međunarodnom je pravu kao jedini subjekt prevladavala:","options":["međunarodna organizacija","papinska stolica","međunarodna komisija","država"],"correct":3},
      {"id":"mpa01q05","question":"Ustanici i oslobodilački pokreti kao subjekti MP imaju:","options":["ograničenu pravnu i djelatnu sposobnost","jednaku sposobnost kao države","samo pravnu, ali nikako djelatnu sposobnost","sposobnost koja ovisi o članstvu u UN-u"],"correct":0},
      {"id":"mpa01q06","question":"Pravilo MP razlikuje se od pravila kurtoazije po tome što:","options":["ga stvaraju isključivo međunarodne organizacije","njegovo kršenje povlači odgovornost","obvezuje samo najjače države svijeta","se primjenjuje samo za vrijeme mira"],"correct":1},
      {"id":"mpa01q07","question":"Pravna praznina u MP, kao sustavu pravnih pravila, popunjava se:","options":["odlukom Vijeća sigurnosti UN-a o sporu","isključivo novim ugovorom svih država","analogijom s usvojenim rješenjima","primjenom prava države sjedišta suda"],"correct":2},
      {"id":"mpa01q08","question":"Norme koje stranke mogu mijenjati sporazumom nazivaju se:","options":["imperativnima","kogentnima","apsolutno obveznima","dispozitivnima"],"correct":3},
      {"id":"mpa01q09","question":"Prema čl. 53. Bečke konvencije o pravu ugovora, ugovor koji je u trenutku sklapanja u sukobu s imperativnom normom općeg MP je:","options":["ništav","pobojan do ratifikacije","valjan do prigovora treće države","valjan, ali neprimjenjiv u sukobu"],"correct":0},
      {"id":"mpa01q10","question":"Koji se primjer navodi za ugovor-zakon (identična volja usmjerena istom cilju)?","options":["ugovor o kupoprodaji","ugovor o zabrani genocida","ugovor o razmjeni zemljišta","ugovor o trgovinskoj koncesiji"],"correct":1},
      {"id":"mpa01q11","question":"Najstariji poznati međunarodni ugovori, spomenuti u povijesnom pregledu skripte, bili su:","options":["ugovori o trgovini iz razdoblja Rimskog carstva","ugovori o savezništvu srednjovjekovnih država","ugovori o arbitraži radi razgraničenja","ugovori o osnivanju međunarodnih komisija"],"correct":2},
      {"id":"mpa01q12","question":"Zona i svemir u međunarodnim ugovorima navode se kao primjer:","options":["državnog područja pod suverenitetom","partikularnog običajnog prava","područja pod isključivom nadležnošću UN-a","zajedničke baštine čovječanstva"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpa01f01","sentence":"Nositelj prava i obveza u međunarodnom pravu, koji djeluje izravno po njegovim pravilima, zove se _______ međunarodnog prava.","answer":"subjekt","hint":"Osnovni pojam o sudionicima međunarodnog pravnog poretka."},
      {"id":"mpa01f02","sentence":"Sposobnost sudjelovanja u stvaranju i izmjeni normi međunarodnog prava zove se _______ sposobnost.","answer":"djelatna","hint":"Suprotstavlja se „pravnoj“ sposobnosti."},
      {"id":"mpa01f03","sentence":"Norme od kojih stranke mogu odstupiti sporazumom zovu se _______ norme.","answer":"dispozitivne","hint":"Suprotne imperativnim normama."},
      {"id":"mpa01f04","sentence":"Ugovor koji je u trenutku sklapanja u sukobu s imperativnom normom općeg MP je, prema čl. 53. Bečke konvencije, _______.","answer":"ništav","hint":"Pravna posljedica: nema učinka od samog početka."},
      {"id":"mpa01f05","sentence":"Prema prostornoj važnosti razlikujemo opće i _______ međunarodno pravo.","answer":"partikularno","hint":"Vrijedi samo za uži krug subjekata."},
      {"id":"mpa01f06","sentence":"Ugovori u kojima je volja stranaka identična i usmjerena istom cilju, npr. zabrana genocida, zovu se ugovori-_______.","answer":"zakoni","hint":"Suprotno od ugovora-pogodbi."},
      {"id":"mpa01f07","sentence":"Kršenje pravila međunarodnog prava povlači pravnu _______, što ga razlikuje od pukog običaja.","answer":"odgovornost","hint":"Imenica; posljedica protupravnog djela."}
    ],
    learn: {
      id: "mpa01lrn",
      title: "Pojam, narav i podjela međunarodnog prava",
      content: `<h3>Definicija međunarodnog prava</h3>
<p>Prema skripti, <strong>međunarodno pravo (MP)</strong> je <strong>sustav pravnih pravila koji na pravni način uređuju odnose između subjekata tog prava</strong>. Definicija je kratka, ali svaka njezina sastavnica nosi poseban smisao, pa je korisno razraditi ih jednu po jednu: tko su subjekti, što znači „na pravni način“ i što znači „sustav pravnih pravila“.</p>

<h3>Tko je subjekt međunarodnog prava</h3>
<p><strong>Subjekt MP</strong> je nositelj prava i obveza u međunarodnom pravu. Djeluje <strong>izravno po pravilima MP</strong> i izravno je <strong>podvrgnut međunarodnopravnom poretku</strong>, što znači da mu pravila ne dolaze posredstvom nekog drugog subjekta.</p>
<p>Svaki subjekt MP ima dvije sposobnosti:</p>
<ul>
<li><strong>pravnu sposobnost</strong> – biti nositelj prava i obveza;</li>
<li><strong>djelatnu sposobnost</strong> – sudjelovati u stvaranju i izmjeni normi MP. Prema završnoj skripti ona obuhvaća i sklapanje međunarodnih ugovora, isticanje zahtjeva prema drugim subjektima te odgovornost za protupravna djela.</li>
</ul>
<p>Subjekti nisu jednaki po opsegu sposobnosti: države imaju punu sposobnost, a neki drugi subjekti, primjerice ustanici i oslobodilački pokreti, samo ograničenu pravnu i djelatnu sposobnost.</p>

<h3>Razvoj shvaćanja o subjektima</h3>
<p>Skripta kao polazišta razvoja subjekata navodi Rimsko carstvo i Huga Grotiusa. Dugo je vremena <strong>država bila jedini subjekt MP</strong>, a tijekom 19. stoljeća prevladavalo je gledište da je upravo ona jedini subjekt. Od 19. stoljeća uz države se pojavljuju i neki novi subjekti: međunarodne komisije, papa, ustanici, narodi. Danas prevladava gledište da je krug subjekata <strong>širi od država</strong>.</p>

<h3>Tko se danas može pojaviti kao subjekt</h3>
<ul>
<li><strong>države</strong> – glavni subjekti;</li>
<li><strong>međuvladine međunarodne organizacije</strong> – osnovane od država, kojima su države članice;</li>
<li><strong>ustanici i oslobodilački pokreti</strong> – imaju ograničenu pravnu i djelatnu sposobnost; ustanik je privremeni subjekt koji se bori za državnost ili za vlast u nekoj državi;</li>
<li><strong>internacionalizirana područja</strong> – područja s posebnim položajem, primjerice Gdanjsk (Danzig) i Saar.</li>
</ul>

<h3>Zašto je država glavni subjekt</h3>
<p>Od 19. stoljeća suverena je država <strong>glavni stvaratelj pravila MP</strong>, a ta se pravila uglavnom primjenjuju upravo na države. Suverenost država ipak stoji u korelaciji s potrebama međunarodne zajednice kao cjeline: održanjem međunarodnog mira i sigurnosti, poštovanjem dostojanstva svake ljudske osobe, zaštitom ljudskog okoliša i održanjem minimalnog međunarodnog pravnog poretka.</p>

<h3>Je li međunarodna zajednica subjekt MP</h3>
<p>Završna skripta postavlja to pitanje i daje dva argumenta za razmišljanje. Prvo, <strong>imperativna norma</strong> definirana je kao norma koju je prihvatila i priznala <em>čitava međunarodna zajednica</em>. Drugo, neki međunarodni ugovori govore o zaštiti interesa čovječanstva, njegovoj dobrobiti i <strong>zajedničkoj baštini</strong>: Zona u Konvenciji UN o pravu mora (1982.) i svemir u Ugovoru o svemiru (1967.). Međunarodna se zajednica dakle pojavljuje kao nositelj zajedničkih interesa, a ne samo kao zbroj država.</p>

<h3>„Na pravni način“ i „sustav pravnih pravila“</h3>
<p>Izraz <strong>„na pravni način“</strong> odgovara na pitanje odgovornosti. Za razliku od <strong>pukog običaja i pravila kurtoazije</strong>, kršenje pravila MP povlači <strong>međunarodnu odgovornost</strong>. Izraz <strong>„sustav pravnih pravila“</strong> znači da je MP sustavna cjelina s povezanim pravnim pravilima. Što ako se pojavi <strong>pravna praznina</strong>? Rješava se <strong>analogijom</strong> s drugim, već usvojenim rješenjima iz sustava, a ne tvrdnjom da pravila nema.</p>

<h3>Kratak pregled povijesti MP</h3>
<p>Skripta povijest MP daje samo kao popis razdoblja:</p>
<ol>
<li>najstarije doba – ugovori o arbitraži radi razgraničenja (Sumerani) i ugovori hetitske države;</li>
<li>Grčka i Rim;</li>
<li>srednji vijek;</li>
<li>razvoj od 1789. do Prvog svjetskog rata;</li>
<li>razdoblje između dva svjetska rata;</li>
<li>razdoblje od kraja Drugog svjetskog rata do danas.</li>
</ol>

<h3>Podjela međunarodnog prava</h3>
<p>Skripta MP dijeli prema nekoliko mjerila.</p>
<table>
<thead><tr><th>Mjerilo</th><th>Podjela</th></tr></thead>
<tbody>
<tr><td>prostorna važnost</td><td><strong>opće MP</strong> djeluje u čitavoj međunarodnoj zajednici; <strong>partikularno MP</strong> djeluje između užeg kruga subjekata</td></tr>
<tr><td>domašaj važnosti</td><td><strong>dispozitivne norme</strong> stranke mogu mijenjati sporazumom; <strong>imperativne</strong> (apsolutno obvezne, <em>ius cogens</em>) norme ne smije se kršiti</td></tr>
<tr><td>oblik norme</td><td><strong>usmene</strong> (običaj) i <strong>pisane</strong> norme</td></tr>
<tr><td>vrijeme primjene</td><td>„pravo rata“ i „pravo mira“</td></tr>
</tbody>
</table>

<h3>Imperativne (kogentne) norme</h3>
<p>Prema <strong>čl. 53. Bečke konvencije o pravu ugovora (1969.)</strong> imperativna norma općeg MP je norma koju je <strong>prihvatila i priznala čitava međunarodna zajednica država</strong> kao normu od koje <strong>nije dopušteno nikakvo odstupanje</strong> i koja se može izmijeniti samo <strong>novom normom općeg MP iste prirode</strong>. Dvije posljedice izravno su uređene Konvencijom:</p>
<ul>
<li>ugovor koji je u trenutku sklapanja u sukobu s imperativnom normom <strong>ništav</strong> je (čl. 53.);</li>
<li>ako nastane <strong>nova imperativna norma</strong>, svaki postojeći ugovor koji joj je protivan postaje <strong>ništav i prestaje</strong> (čl. 64.).</li>
</ul>

<h3>Oblici pisanih normi</h3>
<p>Skripta među pisanim normama navodi tri skupine:</p>
<ul>
<li><strong>opće konvencije o kodifikaciji MP</strong> – potvrđuju pravila općeg MP;</li>
<li><strong>ugovori-zakoni (uglave)</strong> – identična volja stranaka usmjerena istom cilju, npr. zabrana genocida;</li>
<li><strong>ugovori-pogodbe</strong> – volja različitog sadržaja usmjerena istom cilju, npr. kupoprodaja.</li>
</ul>

<h3>Pravo rata i pravo mira</h3>
<p>Podjela prema vremenu primjene na „pravo rata“ i „pravo mira“ danas je sporna. U sustavu koji zabranjuje oružane sukobe (Povelja UN-a) pojedini autori smatraju da ta podjela nema opravdanje. No ipak postoje norme <strong>međunarodnog humanitarnog prava</strong> koje svoju primjenu nalaze tek u trenutku izbijanja oružanog sukoba.</p>

<h3>Za ispit</h3>
<p>Na ispitu se pita: <em>Zašto je država subjekt i tko je subjekt u MP?</em> Odgovor treba imati definiciju subjekta (pravna i djelatna sposobnost), razvoj od države kao jedinog subjekta u 19. stoljeću do današnjeg šireg kruga (međuvladine organizacije, priznati ustanici) te objašnjenje zašto je država ipak glavni stvaratelj pravila MP.</p>`
    }
  },

  odnosMpUp: {
    id: "mpa02cat",
    name: "Odnos međunarodnog i unutarnjeg prava; pravičnost",
    icon: "fa-scale-balanced",
    color: "#0f766e",
    flashcards: [
      {"id":"mpa02c01","question":"Koje pitanje otvara odnos međunarodnog i unutarnjeg prava?","answer":"Kakav je njihov međusobni odnos i kako se rješava sukob između propisa MP i unutarnjeg prava.","explanation":"Teorije su: monizam (primat MP ili primat UP) i dualizam."},
      {"id":"mpa02c02","question":"Što tvrdi monizam?","answer":"Da postoji jedinstveni poredak koji sadrži pravila o rješavanju sukoba između pravila MP i unutarnjeg prava (UP).","explanation":"Razlikuju se dvije inačice: primat MP i primat unutarnjeg prava."},
      {"id":"mpa02c03","question":"Koja su polazišta monizma s primatom MP?","answer":"Obveze države po MP imaju prednost i pred ustavom; država ih ne može razriješiti izmjenom svojih zakona.","explanation":"Suci moraju paziti da su njihove odluke usklađene s MP."},
      {"id":"mpa02c04","question":"Što tvrdi monizam s primatom unutarnjeg prava?","answer":"MP je vanjsko državno pravo; država se uvijek može razriješiti međunarodnih obveza.","explanation":"Polazište je pretjerano shvaćanje suverenosti, koje u biti negira MP."},
      {"id":"mpa02c05","question":"Kojeg se mislioca veže uz primat unutarnjeg prava?","answer":"Hegela, čije se shvaćanje suverenosti ocjenjuje pretjeranim i kao negaciju MP.","explanation":"Hegel je tako ostao polazna točka za tu varijantu monizma."},
      {"id":"mpa02c06","question":"Koji su argumenti za primat unutarnjeg prava?","answer":"Ne postoji naddržavna vlast, a organi države svoju ovlast izvode iz unutarnjeg prava.","explanation":"Oba argumenta počivaju na ideji da država nije podređena višoj vlasti."},
      {"id":"mpa02c07","question":"Što tvrdi dualizam?","answer":"MP i UP su odijeljeni, usporedni i potpuno neovisni sustavi.","explanation":"Zato pravila UP ne mogu mijenjati pravila MP, a pravila MP ne vrijede neposredno u UP."},
      {"id":"mpa02c08","question":"Kojim se teorijama dualizam objašnjava vrijedi li MP u unutarnjem poretku?","answer":"Teorijom transformacije i teorijom adopcije.","explanation":"Obje polaze od toga da pravila MP ne vrijede neposredno u unutarnjem pravu."},
      {"id":"mpa02c09","question":"Koje je mjesto međunarodnih ugovora u pravnom poretku RH?","answer":"Sklopljeni, potvrđeni, objavljeni i na snazi čine dio unutarnjeg poretka, po pravnoj snazi iznad zakona.","explanation":"Odredba je u Ustavu RH (čl. 141.)."},
      {"id":"mpa02c10","question":"Kako se prema Ustavu RH mogu izmijeniti ili ukinuti odredbe međunarodnog ugovora?","answer":"Samo uz uvjete i na način utvrđen u samom ugovoru ili suglasno općim pravilima međunarodnog prava.","explanation":"Hrvatski zakonodavac ih dakle ne može izmijeniti običnim zakonom."},
      {"id":"mpa02c11","question":"Što propisuje čl. 27. Bečke konvencije o pravu ugovora?","answer":"Stranka se ne može pozvati na odredbe svog unutarnjeg prava kao opravdanje za neizvršenje ugovora.","explanation":"Uz iznimku iz čl. 46. o očitoj povredi bitnog pravila o nadležnosti za sklapanje ugovora."},
      {"id":"mpa02c12","question":"Što je pravičnost prema skripti?","answer":"Jasna i sigurna prosudba što je pravedno, a što nepravedno, te sposobnost pravične procjene dokaza i presude.","explanation":"U sudskoj praksi uključuje procjenu dokaza, utvrđenje činjeničnog stanja i donošenje presude."},
      {"id":"mpa02c13","question":"Što je pravičnost infra legem?","answer":"Pravičnost uključena u ispravnu primjenu prava; sudac bira najpravičnije rješenje među više mogućnosti.","explanation":"Primjer: određivanje visine naknade štete ili novčane kazne."},
      {"id":"mpa02c14","question":"Što je pravičnost praeter legem?","answer":"Pravičnost pri odlučivanju u slučaju praznina u pravu; sudac ima široku ovlast, ali i veliku odgovornost.","explanation":"Primjer: razgraničenje sporazumom radi pravičnog rješenja u Konvenciji UN o pravu mora (1982.)."},
      {"id":"mpa02c15","question":"Što je pravičnost contra legem?","answer":"Pravičnost suprotna pravu; moguća samo ako je predviđena izričitim sporazumom stranaka.","explanation":"U Statutu MS to je odlučivanje ex aequo et bono."},
      {"id":"mpa02c16","question":"Kada Međunarodni sud smije suditi ex aequo et bono?","answer":"Samo ako o tome postoji sporazum stranaka (čl. 38. st. 2. Statuta MS).","explanation":"U skripti stoji da nema zabilježenih presuda MS u kojima je takva pravičnost primijenjena."},
      {"id":"mpa02c17","question":"Koje granice ima odlučivanje contra legem čak i uz sporazum stranaka?","answer":"Ne smije zadirati u prava trećih niti se suprotstaviti kogentnoj normi.","explanation":"Sporazum stranaka ne može obvezati treće ni izmijeniti ius cogens."}
    ],
    quiz: [
      {"id":"mpa02q01","question":"Prema monizmu s primatom MP, obveze države po MP:","options":["vrijede samo ako ih je država prenijela u zakon","uvijek imaju prednost, čak i pred njezinim ustavom","vrijede samo dok ih država ne izmijeni svojim zakonom","imaju prednost samo pred običnim zakonima"],"correct":1},
      {"id":"mpa02q02","question":"Argument da ne postoji naddržavna vlast ide u prilog:","options":["dualizmu u teoriji transformacije","monizmu s primatom međunarodnog prava","teoriji adopcije u dualizmu","monizmu s primatom unutarnjeg prava"],"correct":3},
      {"id":"mpa02q03","question":"Teorija prema kojoj su MP i UP odijeljeni, usporedni i neovisni sustavi je:","options":["monizam s primatom MP","monizam s primatom unutarnjeg prava","dualizam","teorija o naddržavnoj vlasti"],"correct":2},
      {"id":"mpa02q04","question":"Prema skripti, uz dualizam se vežu teorija transformacije i:","options":["teorija adopcije","teorija recepcije običaja","teorija suverene jednakosti","teorija pravne sukcesije"],"correct":0},
      {"id":"mpa02q05","question":"Prema Ustavu RH potvrđeni i objavljeni međunarodni ugovori po pravnoj su snazi:","options":["jednaki ustavnim odredbama","ispod zakona, a iznad uredaba","iznad zakona","jednaki zakonima"],"correct":2},
      {"id":"mpa02q06","question":"Što od navedenog tvrdi primat unutarnjeg prava?","options":["države se ne mogu jednostrano razriješiti međunarodnih obveza","država se uvijek može razriješiti svojih međunarodnih obveza","suci moraju štititi usklađenost odluka s MP","izmjena zakona ne mijenja obveze po ugovoru"],"correct":1},
      {"id":"mpa02q07","question":"Pravičnost koja se očituje u izboru između više mogućnosti pri diskrecijskom odlučivanju, npr. u određivanju visine naknade štete, je:","options":["pravičnost contra legem","pravičnost praeter legem","pravičnost ex aequo et bono","pravičnost infra legem"],"correct":3},
      {"id":"mpa02q08","question":"Pravičnost praeter legem veže se uz:","options":["slučajeve praznina u pravu","ispravnu primjenu pravnih pravila","izričit sporazum stranaka o izuzeću od prava","primjenu običajnih pravila MP"],"correct":0},
      {"id":"mpa02q09","question":"Međunarodni sud može suditi ex aequo et bono:","options":["kad to zatraži Vijeće sigurnosti UN-a","samo uz sporazum stranaka u sporu","kad nema primjenjivog ugovora u sporu","kad to jednoglasno odluče svi suci"],"correct":1},
      {"id":"mpa02q10","question":"Prema skripti, presude Međunarodnog suda u kojima je primijenjena pravičnost contra legem:","options":["česte su u sporovima o razgraničenju","donesene su samo u sporovima o državnim granicama","nisu zabilježene","donose se samo uz odobrenje Opće skupštine"],"correct":2},
      {"id":"mpa02q11","question":"Odlučivanje contra legem ni uz sporazum stranaka ne smije:","options":["uzeti u obzir sve okolnosti slučaja koji rješava","uključivati procjenu dokaza i činjenica spora","zahtijevati izričit pristanak obiju stranaka u sporu","zadirati u prava trećih niti u kogentne norme"],"correct":3},
      {"id":"mpa02q12","question":"Prema čl. 27. Bečke konvencije o pravu ugovora, država stranka ne može opravdati neizvršenje ugovora pozivom na:","options":["odredbe svog unutarnjeg prava","običajna pravila treće države","odluku međunarodne organizacije","stajalište druge ugovorne stranke"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpa02f01","sentence":"Shvaćanje o jedinstvenom poretku koji sadrži pravila za rješavanje sukoba MP i unutarnjeg prava zove se _______.","answer":"monizam","hint":"Za razliku od dualizma, polazi od jednog poretka."},
      {"id":"mpa02f02","sentence":"Primat unutarnjeg prava oslanja se na pretjerano shvaćanje suverenosti kod filozofa _______.","answer":"Hegel","hint":"Njemački filozof 19. stoljeća."},
      {"id":"mpa02f03","sentence":"Dualisti smatraju da su MP i unutarnje pravo odijeljeni, usporedni i potpuno _______ sustavi.","answer":"neovisni","hint":"Svaki sustav stoji samostalno."},
      {"id":"mpa02f04","sentence":"Prema Ustavu RH međunarodni ugovori po pravnoj su snazi iznad _______.","answer":"zakona","hint":"Propisi koje donosi Hrvatski sabor."},
      {"id":"mpa02f05","sentence":"Pravičnost koja je uključena u ispravnu primjenu prava zove se pravičnost _______ legem.","answer":"infra","hint":"Prva od triju vrsta pravičnosti u skripti."},
      {"id":"mpa02f06","sentence":"Pravičnost pri odlučivanju u slučaju praznina u pravu zove se pravičnost _______ legem.","answer":"praeter","hint":"Druga od triju vrsta pravičnosti u skripti."},
      {"id":"mpa02f07","sentence":"Međunarodni sud može suditi ex aequo et bono samo ako postoji _______ stranaka.","answer":"sporazum","hint":"Dvostrani ili višestrani pristanak na takvo suđenje."}
    ],
    learn: {
      id: "mpa02lrn",
      title: "Odnos međunarodnog i unutarnjeg prava; pravičnost",
      content: `<h3>Što je problem odnosa MP i unutarnjeg prava</h3>
<p>Država istodobno živi u dva pravna svijeta: u svom <strong>unutarnjem pravu (UP)</strong> i u <strong>međunarodnom pravu (MP)</strong>. Što ako se propis unutarnjeg prava sukobi s pravilom MP, ili ako treba odgovoriti vrijedi li pravilo MP u državi i bez ikakve radnje države? Skripta to opisuje kao pitanje o <strong>njihovu međusobnu odnosu i rješavanju sukoba</strong> između propisa MP i unutarnjeg prava. Odgovaraju dvije velike teorije: <strong>monizam</strong> i <strong>dualizam</strong>.</p>

<h3>Monizam</h3>
<p><strong>Monizam</strong> polazi od <strong>jedinstvenog poretka</strong> koji sadrži pravila o rješavanju sukoba između pravila MP i unutarnjeg prava. Postoje dvije inačice, ovisno o tome koje pravo ima prednost.</p>
<h4>Primat međunarodnog prava</h4>
<ul>
<li>Obveze države po MP <strong>uvijek imaju prednost</strong>, čak i u odnosu na njezin ustav.</li>
<li>Država se <strong>ne može jednostrano razriješiti</strong> svojih međunarodnih obveza pukom izmjenom vlastitih zakona.</li>
<li>Suci uvijek moraju paziti na <strong>usklađenost svojih odluka s MP</strong>.</li>
</ul>
<h4>Primat unutarnjeg prava</h4>
<ul>
<li>Polazište je <strong>pretjerano shvaćanje suverenosti</strong>, koje se veže uz Hegela i koje je u biti negacija MP.</li>
<li>MP se ovdje shvaća kao <strong>vanjsko državno pravo</strong>.</li>
<li>Država se zato <strong>uvijek može razriješiti</strong> svojih međunarodnih obveza.</li>
<li>Argumenti: ne postoji <strong>naddržavna vlast</strong>, a državni organi svoju ovlast izvode iz unutarnjeg prava.</li>
</ul>
<p>Tom shvaćanju protivi se pravilo čl. 27. Bečke konvencije o pravu ugovora: stranka se ne može pozvati na odredbe svog unutarnjeg prava kao opravdanje za neizvršenje ugovora. Iznimka je čl. 46.: država se može pozvati na povredu unutarnjeg pravila o nadležnosti za sklapanje ugovora samo ako je ta povreda bila očita i ticala se pravila temeljne važnosti.</p>

<h3>Dualizam</h3>
<p><strong>Dualizam</strong> drži da su MP i UP <strong>odijeljeni, usporedni i potpuno neovisni sustavi</strong>. Iz toga slijedi:</p>
<ul>
<li>pravila unutarnjeg prava <strong>ne mogu mijenjati</strong> pravila MP;</li>
<li>pravila MP <strong>ne vrijede neposredno</strong> u unutarnjem pravu.</li>
</ul>
<p>Budući da pravila MP ne vrijede neposredno, valja objasniti kako ipak ulaze u unutarnji poredak. Skripta kao odgovore navodi <strong>teoriju transformacije</strong> i <strong>teoriju adopcije</strong>. Prema transformaciji pravilo MP mora se pretvoriti u pravilo unutarnjeg prava da bi ondje vrijedilo, a prema adopciji unutarnji ga poredak prihvaća (usvaja) kao takvo.</p>

<h3>Usporedba teorija</h3>
<table>
<thead><tr><th>Teorija</th><th>Odnos MP i UP</th><th>Posljedica u sukobu</th></tr></thead>
<tbody>
<tr><td>monizam – primat MP</td><td>jedinstven poredak</td><td>prednost imaju obveze po MP, čak i pred ustavom</td></tr>
<tr><td>monizam – primat UP</td><td>jedinstven poredak; MP je vanjsko državno pravo</td><td>država se uvijek može razriješiti međunarodnih obveza</td></tr>
<tr><td>dualizam</td><td>dva odijeljena i neovisna sustava</td><td>UP ne mijenja MP, a MP ne vrijedi izravno u UP</td></tr>
</tbody>
</table>

<h3>Ustav Republike Hrvatske</h3>
<p>Kao primjer rješenja služi odredba Ustava RH o međunarodnim ugovorima (<strong>čl. 141.</strong> pročišćenog teksta). Prema njoj:</p>
<ul>
<li>međunarodni ugovori koji su <strong>sklopljeni i potvrđeni</strong> u skladu s Ustavom, <strong>objavljeni</strong> i <strong>na snazi</strong> čine dio unutarnjeg pravnog poretka RH;</li>
<li>po pravnoj su snazi <strong>iznad zakona</strong>;</li>
<li>njihove se odredbe mogu mijenjati ili ukidati samo uz uvjete i na način utvrđen u njima samima ili suglasno općim pravilima međunarodnog prava.</li>
</ul>
<p>Hrvatski zakonodavac, dakle, ne može običnim zakonom izmijeniti obvezu preuzetu ugovorom. Ugovor stoji iznad zakona, ali ne iznad Ustava: uvjet je da je sklopljen i potvrđen u skladu s Ustavom.</p>

<h3>Pravičnost</h3>
<p><strong>Pravičnost</strong> je definirana, jasna i sigurna prosudba što je pravedno, a što nepravedno. U sudskoj praksi to je i sposobnost „pravične“ procjene dokaza, utvrđenja činjeničnog stanja i donošenja presude. Skripta razlikuje tri vrste.</p>
<h4>Pravičnost infra legem</h4>
<p>Uključena je u <strong>ispravnu primjenu prava</strong>. Prepoznaje se po sposobnosti izbora između više mogućnosti pri diskrecijskom odlučivanju, npr. kako odrediti visinu naknade štete, novčane kazne ili vremensku kaznu zatvora. Sudac uvijek bira najpravičnije rješenje uzimajući u obzir sve okolnosti slučaja.</p>
<h4>Pravičnost praeter legem</h4>
<p>Veže se uz odlučivanje u slučaju <strong>praznina u pravu</strong>. Sudac ima široku ovlast, ali i veliku odgovornost da prosudi pravično. Primjer je Konvencija UN o pravu mora (1982.): razgraničenje isključivog gospodarskog pojasa (čl. 74.) i epikontinentalnog pojasa (čl. 83.) između država sa suprotnim ili susjednim obalama provodi se sporazumom na temelju međunarodnog prava radi postizanja pravičnog rješenja.</p>
<h4>Pravičnost contra legem</h4>
<p>Moguća je <strong>samo ako je predviđena izričitim sporazumom stranaka</strong>. Čl. 38. st. 2. Statuta Međunarodnog suda (MS) kaže da MS može suditi <em>ex aequo et bono</em> samo ako o tome postoji sporazum stranaka. Prema skripti nema zabilježenih presuda MS u kojima je takva pravičnost primijenjena. Čak i kad bi postojala, ne smije zadirati u prava trećih niti se suprotstaviti kogentnoj normi.</p>
<table>
<thead><tr><th>Vrsta</th><th>Odnos prema pravu</th><th>Pretpostavka</th></tr></thead>
<tbody>
<tr><td>infra legem</td><td>unutar prava, kao dio njegove primjene</td><td>diskrecijsko odlučivanje</td></tr>
<tr><td>praeter legem</td><td>uz pravo, popunjava praznine</td><td>praznina u pravu</td></tr>
<tr><td>contra legem</td><td>suprotno pravu (ex aequo et bono)</td><td>izričit sporazum stranaka</td></tr>
</tbody>
</table>`
    }
  },

  izvoriNacela: {
    id: "mpa03cat",
    name: "Izvori međunarodnog prava i opća načela prava",
    icon: "fa-book",
    color: "#b45309",
    flashcards: [
      {"id":"mpa03c01","question":"Što su izvori prava u formalnom smislu?","answer":"Izvori prava i obveza za stranke nekog akta.","explanation":"Odgovaraju na pitanje iz čega neki subjekt crpi svoja prava i obveze."},
      {"id":"mpa03c02","question":"Što su izvori prava u materijalnom smislu?","answer":"Složeni postupci stvaranja, izmjene i prestanka pravnih pravila.","explanation":"Odgovaraju na pitanje kako pravno pravilo nastaje, mijenja se i prestaje."},
      {"id":"mpa03c03","question":"Koji su danas poznati i priznati izvori MP?","answer":"Ugovori, običaji (opći i partikularni), opća načela prava i jednostrani akti država.","explanation":"Čl. 38. Statuta MS ne navodi jednostrane akte, ali su priznati kao izvor."},
      {"id":"mpa03c04","question":"Što je čl. 38. Statuta Međunarodnog suda?","answer":"Odredba koja nabraja što Sud primjenjuje u rješavanju sporova: konvencije, običaj, opća načela i pomoćna sredstva.","explanation":"Funkcija Suda je odlučivati prema međunarodnom pravu u sporovima koji su mu podneseni."},
      {"id":"mpa03c05","question":"Što je prvi izvor u čl. 38. st. 1. Statuta MS?","answer":"Međunarodne konvencije, opće ili posebne, koje utvrđuju pravila izričito priznata od država stranaka u sporu.","explanation":"Navedene su pod točkom (a)."},
      {"id":"mpa03c06","question":"Što je drugi izvor u čl. 38. st. 1. Statuta MS?","answer":"Međunarodni običaj kao dokaz opće prakse prihvaćene kao pravo.","explanation":"Navedene pod točkom (b); sastavnice običaja su praksa i uvjerenje da je pravo."},
      {"id":"mpa03c07","question":"Što je treći izvor u čl. 38. st. 1. Statuta MS?","answer":"Opća načela prava priznata od civiliziranih naroda.","explanation":"Navedena pod točkom (c)."},
      {"id":"mpa03c08","question":"Što su sudske presude i naučavanja publicista prema čl. 38. Statuta MS?","answer":"Pomoćno sredstvo za utvrđivanje pravnih pravila, uz rezervu čl. 59. Statuta.","explanation":"To nije samostalni izvor prava, nego sredstvo za utvrđivanje već postojećih pravila."},
      {"id":"mpa03c09","question":"Postoji li hijerarhija među izvorima iz točaka (a), (b) i (c) čl. 38.?","answer":"Ne; među ugovorima, običajima i općim načelima nema hijerarhije u primjeni.","explanation":"Imperativne norme (ius cogens) ipak ograničavaju što ugovori smiju sadržavati."},
      {"id":"mpa03c10","question":"Što propisuje čl. 59. Statuta MS?","answer":"Odluka Suda nema obvezatne snage osim među strankama i u pogledu tog određenog slučaja.","explanation":"Zato sudske odluke nisu obvezujući precedent, nego pomoćno sredstvo."},
      {"id":"mpa03c11","question":"Što znače „opća načela prava priznata od civiliziranih naroda“?","answer":"Načela nastala i primjenjiva u svim pravnim poredcima, bez kojih pravni poredak ne bi bio moguć.","explanation":"U MP su uvelike dio običajnog prava i potvrđena konvencijama."},
      {"id":"mpa03c12","question":"Kako se dijele opća načela prava?","answer":"Na materijalna (svojstvena pravu ugovora) i postupovna (svojstvena sudskim i arbitražnim postupcima).","explanation":"Prva uređuju sadržaj odnosa, druga način odlučivanja."},
      {"id":"mpa03c13","question":"Koja su materijalna opća načela prava prema skripti?","answer":"Pacta sunt servanda, bona fides, pacta tertiis nec nocent nec prosunt, nemo plus iuris (...) i inadimplenti non est adimplendum.","explanation":"Uz njih su načela koja poništavaju pristanak na obvezu i ona koja isključuju protupravnost."},
      {"id":"mpa03c14","question":"Što izražavaju pacta sunt servanda i bona fides?","answer":"Da se ugovori moraju ispunjavati i da se to mora činiti u dobroj vjeri.","explanation":"Načelo dobre vjere izraženo je i u Bečkoj konvenciji o pravu ugovora."},
      {"id":"mpa03c15","question":"Što znači načelo pacta tertiis nec nocent nec prosunt?","answer":"Ugovori trećim stranama ne štete niti koriste.","explanation":"Ugovor stvara prava i obveze samo za njegove stranke."},
      {"id":"mpa03c16","question":"Što znači načelo nemo plus iuris ad alium transferre potest quam ipse habet?","answer":"Nitko ne može na drugoga prenijeti više prava nego što ih sam ima.","explanation":"Prenositelj ne može dati bolji pravni položaj od vlastitog."},
      {"id":"mpa03c17","question":"Što znači načelo inadimplenti non est adimplendum?","answer":"Ne mora se ispuniti obveza prema onome koji sam ne ispunjava svoju.","explanation":"U skripti je zapisano kao „inadimplendi non est adimplendum“."},
      {"id":"mpa03c18","question":"Koja materijalna načela poništavaju pristanak, a koja isključuju protupravnost djela?","answer":"Poništavaju: mane volje (zabluda, prijevara, korupcija, prisila). Isključuju protupravnost: pristanak, samoobrana, nužda.","explanation":"Prva se tiču valjanosti pristanka na obvezu, druga opravdanja protupravnog djela."},
      {"id":"mpa03c19","question":"Koja su postupovna opća načela prava?","answer":"Neovisnost i nepristranost suda, ravnopravnost i obostrano saslušanje stranaka, litispendencija i res iudicata.","explanation":"Povreda ovih načela može imati za posljedicu ništavost sudske presude."}
    ],
    quiz: [
      {"id":"mpa03q01","question":"Izvori prava u materijalnom smislu su:","options":["postupci stvaranja, izmjene i prestanka pravnih pravila","pisani dokumenti i zbirke u kojima su pravila sadržana i objavljena","akti iz kojih za stranke proizlaze prava i obveze u pojedinom slučaju","odluke sudova i arbitraža koje utvrđuju postojanje pravnih pravila"],"correct":0},
      {"id":"mpa03q02","question":"Što od navedenog nije izvor MP prema popisu skripte?","options":["opća načela prava","partikularni običaji","unutarnji zakoni država","jednostrani akti država"],"correct":2},
      {"id":"mpa03q03","question":"Prema čl. 38. Statuta MS, međunarodni običaj je:","options":["pomoćno sredstvo za utvrđivanje pravnih pravila","izvor koji ima prednost pred konvencijama","izvor koji se primjenjuje samo za opće običaje","dokaz opće prakse prihvaćene kao pravo"],"correct":3},
      {"id":"mpa03q04","question":"Pomoćno sredstvo za utvrđivanje pravnih pravila prema čl. 38. Statuta MS jesu:","options":["međunarodni ugovori i opća načela prava","sudske presude i naučavanja publicista","opći običaji i jednostrani akti država","rezolucije političkih organa organizacija"],"correct":1},
      {"id":"mpa03q05","question":"Odnos izvora iz točaka (a), (b) i (c) čl. 38. u primjeni je takav da:","options":["ugovori uvijek imaju prednost pred običajima","običaji imaju prednost pred ugovorima","među njima nema hijerarhije u primjeni","opća načela imaju prednost pred ugovorima"],"correct":2},
      {"id":"mpa03q06","question":"Prema čl. 59. Statuta MS odluka Suda obvezuje:","options":["sve članice UN-a","sve države stranke Statuta","sve države koje priznaju nadležnost Suda","samo stranke u tom slučaju"],"correct":3},
      {"id":"mpa03q07","question":"Opća načela prava dijele se na:","options":["materijalna i postupovna","opća i partikularna","dispozitivna i imperativna","ugovorna i običajna"],"correct":0},
      {"id":"mpa03q08","question":"Načelo pacta tertiis nec nocent nec prosunt znači da ugovor:","options":["obvezuje sve države svijeta bez iznimke","ne može štetiti niti koristiti trećima","vrijedi samo dok je država član organizacije","mora biti potvrđen u svakoj trećoj državi"],"correct":1},
      {"id":"mpa03q09","question":"Što od navedenog je primjer načela koje isključuje protupravnost djela?","options":["korupcija zastupnika","prijevara druge stranke","pristanak oštećene države","prisila nad predstavnikom države"],"correct":2},
      {"id":"mpa03q10","question":"Zabluda, prijevara, korupcija i prisila su:","options":["razlozi za isključenje protupravnosti djela","postupovna načela sudskih postupaka","dokazna sredstva običajnog procesa","mane volje kod pristanka na obvezu"],"correct":3},
      {"id":"mpa03q11","question":"Litispendencija i res iudicata spadaju u:","options":["postupovna opća načela prava","materijalna opća načela prava","partikularne običaje","pomoćna sredstva za utvrđivanje prava"],"correct":0},
      {"id":"mpa03q12","question":"Povreda postupovnih općih načela prava može imati za posljedicu:","options":["prestanak članstva države u UN-u","ništavost sudske presude","gubitak imuniteta od sudbenosti","pretvaranje običaja u ugovor"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpa03f01","sentence":"Izvori prava u _______ smislu su izvori prava i obveza za stranke nekog akta.","answer":"formalnom","hint":"Suprotno materijalnom smislu."},
      {"id":"mpa03f02","sentence":"Sudske presude i naučavanja publicista su prema čl. 38. Statuta MS _______ sredstvo za utvrđivanje pravnih pravila.","answer":"pomoćno","hint":"Nisu samostalni izvor prava."},
      {"id":"mpa03f03","sentence":"Prema čl. 59. Statuta odluka Suda obvezuje samo stranke i u pogledu tog određenog _______.","answer":"slučaja","hint":"Pojedinačni spor o kojem je Sud odlučivao."},
      {"id":"mpa03f04","sentence":"Zabluda, prijevara, korupcija i prisila nazivaju se mane _______.","answer":"volje","hint":"Dio odluke o pristanku na obvezu."},
      {"id":"mpa03f05","sentence":"Postupovna načela uključuju neovisnost i nepristranost _______.","answer":"suda","hint":"Tijelo koje odlučuje u sporu."},
      {"id":"mpa03f06","sentence":"Načela koja isključuju protupravnost djela su pristanak, samoobrana i _______.","answer":"nužda","hint":"Stanje u kojem se postupa radi izbjegavanja opasnosti."},
      {"id":"mpa03f07","sentence":"Među ugovorima, običajima i općim _______ prava u primjeni nema hijerarhije.","answer":"načelima","hint":"Treći izvor iz čl. 38. st. 1."}
    ],
    learn: {
      id: "mpa03lrn",
      title: "Izvori međunarodnog prava i opća načela prava",
      content: `<h3>Što su izvori prava</h3>
<p>Izraz „izvor prava“ može se shvatiti na dva načina.</p>
<ul>
<li><strong>Izvori u formalnom smislu</strong> – izvori prava i obveza za stranke nekog akta.</li>
<li><strong>Izvori u materijalnom smislu</strong> – složeni postupci stvaranja, izmjene i prestanka pravnih pravila.</li>
</ul>
<p>Prvi odgovara na pitanje iz čega neki subjekt crpi prava i obveze, a drugi na pitanje kako pravilo nastaje, mijenja se i prestaje.</p>
<p>Danas poznati i priznati izvori MP su:</p>
<ul>
<li><strong>ugovori</strong>;</li>
<li><strong>običaji</strong>, opći i partikularni;</li>
<li><strong>opća načela prava</strong>;</li>
<li><strong>jednostrani akti država</strong>.</li>
</ul>

<h3>Čl. 38. Statuta Međunarodnog suda</h3>
<p>Najpoznatiji popis izvora nalazi se u čl. 38. Statuta Međunarodnog suda (MS; engl. ICJ). Sud ima zadaću odlučivati prema međunarodnom pravu u sporovima koji su mu podneseni, a u tome primjenjuje:</p>
<ol>
<li><strong>međunarodne konvencije</strong>, opće ili posebne, koje utvrđuju pravila izričito priznata od država stranaka u sporu;</li>
<li><strong>međunarodni običaj</strong> kao dokaz opće prakse prihvaćene kao pravo;</li>
<li><strong>opća načela prava</strong> priznata od civiliziranih naroda;</li>
<li>uz rezervu čl. 59., <strong>sudske presude i naučavanja najpozvanijih publicista</strong> različitih naroda kao <strong>pomoćno sredstvo</strong> za utvrđivanje pravnih pravila.</li>
</ol>
<p>Čl. 38. st. 2. dodaje da ta odredba ne dira u ovlast Suda da odluči u predmetu <em>ex aequo et bono</em>, ako se stranke s tim slože.</p>
<p>Dva su važna zapažanja. Prvo, među izvorima pod (a), (b) i (c) <strong>nema hijerarhije u primjeni</strong>. Drugo, izvori pod (d) nisu samostalni izvori, nego sredstva za utvrđivanje pravila koja već postoje. Njihova je snaga ograničena <strong>čl. 59. Statuta</strong>: odluka Suda nema obvezatne snage osim među strankama i u pogledu tog određenog slučaja. Zato presuda MS nije precedent kao u anglosaksonskom pravu, ali ima autoritet kao dokaz onoga što je pravo.</p>
<p>Jednostrani akti država nisu navedeni u čl. 38., no priznati su kao izvor MP i imaju važnu ulogu u razvoju i dokazivanju MP.</p>

<h3>Opća načela prava</h3>
<p>Čl. 38. govori o načelima „priznatim od civiliziranih naroda“. To su načela koja su <strong>nastala i primjenjiva u svim pravnim poredcima</strong> i bez kojih <strong>pravni poredak ne bi bio moguć</strong>. U MP su uvelike dio običajnog prava i potvrđena su konvencijama. Dijele se na:</p>
<ul>
<li><strong>materijalna</strong> – svojstvena pravu ugovora;</li>
<li><strong>postupovna</strong> – svojstvena sudskim i arbitražnim postupcima.</li>
</ul>

<h3>Materijalna opća načela prava</h3>
<table>
<thead><tr><th>Načelo</th><th>Smisao</th></tr></thead>
<tbody>
<tr><td><em>pacta sunt servanda</em></td><td>ugovori se moraju ispunjavati</td></tr>
<tr><td><em>bona fides</em></td><td>obveze se izvršavaju u dobroj vjeri</td></tr>
<tr><td><em>pacta tertiis nec nocent nec prosunt</em></td><td>ugovori trećima ne štete niti koriste</td></tr>
<tr><td><em>nemo plus iuris ad alium transferre potest quam ipse habet</em></td><td>nitko ne može prenijeti više prava nego što ih sam ima</td></tr>
<tr><td><em>inadimplenti non est adimplendum</em></td><td>obveza se ne mora ispuniti prema onome koji sam ne ispunjava svoju</td></tr>
</tbody>
</table>
<p>Skripta navodi i dvije skupine načela koja se tiču valjanosti pristanka i protupravnosti djela:</p>
<ul>
<li><strong>načela koja poništavaju pristanak na obvezu</strong>, tzv. mane volje – zabluda, prijevara, korupcija, prisila;</li>
<li><strong>načela koja isključuju protupravnost djela</strong> – pristanak, samoobrana, nužda.</li>
</ul>
<p>Prva se tiču toga je li obveza uopće valjano preuzeta, a druga toga može li se protupravno djelo opravdati. Načelo <em>inadimplenti non est adimplendum</em> u skripti je zapisano kao „inadimplendi non est adimplendum“; ovdje je dano uobičajeno latinsko pisanje.</p>

<h3>Postupovna opća načela prava</h3>
<ul>
<li><strong>neovisnost i nepristranost suda</strong>;</li>
<li><strong>ravnopravnost i obostrano saslušanje</strong> stranaka;</li>
<li><strong>litispendencija</strong> – isti spor ne smije teći pred dva suda;</li>
<li><strong>res iudicata</strong> – pravomoćno presuđena stvar ne može se ponovno suditi.</li>
</ul>
<p>Povreda ovih načela može imati za posljedicu <strong>ništavost sudske presude</strong>.</p>

<h3>Veza s ostalim izvorima</h3>
<p>Opća načela prava nisu pomoćno sredstvo, nego samostalan izvor jednake težine kao ugovori i običaji. Načelo <em>pacta sunt servanda</em> daje ugovorima obvezatnost, a postupovna načela jamče da je odlučivanje o povredi pravila uopće pravno. Običaj, ugovori i jednostrani akti obrađuju se u zasebnim cjelinama.</p>

<h3>Pregled</h3>
<table>
<thead><tr><th>Izvor</th><th>Mjesto u čl. 38. st. 1.</th><th>Težina</th></tr></thead>
<tbody>
<tr><td>međunarodne konvencije</td><td>točka (a)</td><td>samostalni izvor</td></tr>
<tr><td>međunarodni običaj</td><td>točka (b)</td><td>samostalni izvor</td></tr>
<tr><td>opća načela prava</td><td>točka (c)</td><td>samostalni izvor</td></tr>
<tr><td>sudske presude i naučavanja publicista</td><td>točka (d)</td><td>pomoćno sredstvo, uz rezervu čl. 59.</td></tr>
<tr><td>jednostrani akti država</td><td>nisu navedeni</td><td>priznati izvor</td></tr>
</tbody>
</table>`
    }
  },

  obicajKodifikacija: {
    id: "mpa04cat",
    name: "Običaj u međunarodnom pravu i kodifikacija",
    icon: "fa-scroll",
    color: "#be123c",
    flashcards: [
      {"id":"mpa04c01","question":"Koje vrste međunarodnog običaja razlikujemo?","answer":"Opći i partikularni; čl. 38. Statuta MS spominje samo opći običaj.","explanation":"Sam je MS u svojoj praksi ipak utvrdio postojanje partikularnog običaja."},
      {"id":"mpa04c02","question":"Koji su osnovni elementi općeg običaja?","answer":"Opća praksa (materijalni element) i opinio iuris sive necessitatis (psihološki element).","explanation":"Bez oba elementa nema običaja, nego puka navika."},
      {"id":"mpa04c03","question":"Što je opća praksa kao element običaja i kakva mora biti?","answer":"Ponavljano vršenje određenog ponašanja; mora biti stalna, jednoobrazna i kontinuirana.","explanation":"Vrše je prvenstveno države, ali i organi vanjskog zastupanja te tijela međunarodnih organizacija."},
      {"id":"mpa04c04","question":"Postoji li vremenski rok za nastanak općeg običaja?","answer":"Dugo trajanje nije nužno: primjer „instant“ običaja je lansiranje Sputnjika (1957.), a pitanje se veže uz presudu o Sjevernom moru (1969.).","explanation":"Običaj može nastati i brzo; važnije su jednoobraznost prakse i pravna svijest."},
      {"id":"mpa04c05","question":"Što je opinio iuris sive necessitatis?","answer":"Pravna svijest da je određeno ponašanje pravno obvezatno, a suprotna praksa bila bi kršenje MP.","explanation":"Subjektivni i psihološki element običaja; bez njega govorimo o pukom običaju bez pravne obveze."},
      {"id":"mpa04c06","question":"Što je kristalizacija običaja?","answer":"Trenutak nastanka uvjerenja da praksa predstavlja pravnu obvezu.","explanation":"Odnosi se na opinio iuris: od ponavljane prakse postaje pravno pravilo."},
      {"id":"mpa04c07","question":"Po čemu se razlikuju dokumentarna i materijalna sredstva običajnog procesa?","answer":"Dokumentarna dokazuju postojanje običaja; materijalna djeluju kao čimbenik u njegovu stvaranju.","explanation":"Čl. 38. Statuta MS kao pomoćna sredstva navodi samo sudsku praksu i znanost."},
      {"id":"mpa04c08","question":"Koja su sredstva običajnog procesa (njih sedam)?","answer":"Ugovori, zaključci međunarodnih konferencija, deklaracije političkih organa, sastanci glavara država, jednostrani akti, sudska praksa, znanost.","explanation":"Svako od njih može biti dokaz, poticaj ili čak akt kristalizacije običaja."},
      {"id":"mpa04c09","question":"Kako ugovori djeluju na običajni proces?","answer":"Kao dokaz postojanja običaja, kao kodifikacija postojećih pravila ili kao transformacija ugovora u opće MP.","explanation":"Primjeri: Bečka konvencija o diplomatskim odnosima (1961.); Briand-Kellogov pakt (1928.)."},
      {"id":"mpa04c10","question":"Što su završni akti međunarodnih konferencija za običajni proces?","answer":"Dokaz već postojećeg običajnog prava ili poticaj za nastanak novog.","explanation":"Primjeri: Završni akt KSS u Europi (1975.); Haaške mirovne konferencije (1899., 1907.)."},
      {"id":"mpa04c11","question":"Koju ulogu imaju deklaracije političkih organa međunarodnih organizacija?","answer":"Mogu poticati običajnu praksu, potvrđivati i artikulirati običajna pravila te kristalizirati običaj.","explanation":"Primjeri: Opća deklaracija o ljudskim pravima (1948.), Deklaracija o svemiru (1963.)."},
      {"id":"mpa04c12","question":"Kako zaključci sastanaka glavara država utječu na običajni proces?","answer":"Kao dokaz prakse, osnova buduće prakse i dokaz opinio iurisa.","explanation":"Skripta navodi da takvi dokumenti imaju obvezujući karakter."},
      {"id":"mpa04c13","question":"Koji su jednostrani akti samostalan izvor MP, a koji nisu?","answer":"Samostalan izvor: obećanje, odreknuće, akti kojima se stječu nova prava. Nisu: priznanje, protest, notifikacija.","explanation":"Jednostrani akti nisu navedeni u čl. 38., ali usmjeravaju razvoj MP."},
      {"id":"mpa04c14","question":"Kako sudska i arbitražna praksa djeluje na običaj?","answer":"Kao dokaz postojanja običaja i prakse, snagom autoriteta utječe na praksu i ugovore te može kristalizirati običaj.","explanation":"Primjer kristalizacije: savjetodavno mišljenje MS o naknadi štete u službi UN-a (1949.) o subjektivitetu organizacija."},
      {"id":"mpa04c15","question":"Kako nastaje, mijenja se i prestaje opće MP?","answer":"Isključivo općim običajnim procesom; opći običaj može stvoriti i manji broj subjekata (npr. pravo mora, svemir).","explanation":"Pasivna država ne može spriječiti nastanak općeg običaja ako su uvjeti nastanka ispunjeni."},
      {"id":"mpa04c16","question":"Što država mora učiniti da se izuzme od općeg običaja?","answer":"Mora ulagati ponavljajući protest, npr. pokretanjem sudskog ili arbitražnog postupka.","explanation":"Samo šutnja ne štiti od običaja koji ispunjava uvjete nastanka."},
      {"id":"mpa04c17","question":"Što mora dokazati strana koja se poziva na opći običaj, a što ona koja ga niječe?","answer":"Pozivatelj: što više primjera u praksi i da protivnik nije protestirao. Poricatelj: da elementi ne postoje i da je protestirao.","explanation":"Uzima se u obzir i broj prakse i izostanak protesta."},
      {"id":"mpa04c18","question":"Po čemu se partikularni običaj razlikuje od općeg u uvjetima nastanka?","answer":"Pasivnost može spriječiti njegov nastanak, a pozivatelj mora dokazati praksu i opinio iuris stranke za koju tvrdi da je vezana.","explanation":"Zbog uskog kruga primjene sličniji je ugovoru i ne obvezuje subjekt koji na njega nije pristao."},
      {"id":"mpa04c19","question":"Koje vrste partikularnog običaja skripta razlikuje?","answer":"Lokalni (Pravo prolaska), regionalni (Pravo azila) i specijalni običaj u ugovornom odnosu (Namibija).","explanation":"Presude MS: Indija/Portugal 1960., Kolumbija/Peru 1950., savjetodavno mišljenje o Namibiji 1971."},
      {"id":"mpa04c20","question":"Kako se provodi kodifikacija MP?","answer":"Unutar UN-a (Komisija za međunarodno pravo; Opća skupština potiče, čl. 13. Povelje) i izvan UN-a (Ženevske konvencije 1949.).","explanation":"Komisija priprema nacrte konvencija o kodifikaciji i progresivnom razvoju."},
      {"id":"mpa04c21","question":"Po čemu se razlikuju kodifikacija i progresivni razvoj?","answer":"Kodifikacija preciznije formulira postojeća pravila; progresivni razvoj priprema nacrte o predmetima koje MP još ne uređuje.","explanation":"Primjeri iz UNCLOS-a: teritorijalno more (kodifikacija); gospodarski pojas, arhipelaške vode (progresivni razvoj)."},
      {"id":"mpa04c22","question":"Što je legislacija u MP?","answer":"Donošenje propisa s potpuno novim rješenjima kad običajni proces još nije ni počeo.","explanation":"Primjeri iz UNCLOS-a: tranzitni prolazak tjesnacima i pravila o Zoni."}
    ],
    quiz: [
      {"id":"mpa04q01","question":"Osnovni elementi općeg običaja su:","options":["opća praksa i opinio iuris","ugovorna praksa i protest država","sudska praksa i naučavanja znanosti","pristanak država i potvrda organizacija"],"correct":0},
      {"id":"mpa04q02","question":"Opinio iuris sive necessitatis kao element običaja je:","options":["materijalni i objektivni element","subjektivni i psihološki element","dokazno sredstvo pred sudom","oblik pisane kodifikacije"],"correct":1},
      {"id":"mpa04q03","question":"Primjer „instant“ običaja prema skripti je:","options":["presuda o Anglo-norveškom ribolovu","Završni akt KSS-a iz 1975.","lansiranje Sputnjika 1957.","Briand-Kellogov pakt iz 1928."],"correct":2},
      {"id":"mpa04q04","question":"Dokumentarna sredstva običajnog procesa služe kao:","options":["čimbenik u stvaranju običajnog prava","dio običajnog procesa kao poticaj prakse","izraz opće prakse država stranaka","dokaz postojanja običajnog prava"],"correct":3},
      {"id":"mpa04q05","question":"Država koja se želi izuzeti od djelovanja općeg običaja mora:","options":["ulagati ponavljajući protest","ostati pasivna tijekom cijelog procesa","iz Opće skupštine zatražiti izuzeće","sklopiti ugovor s državama koje vrše praksu"],"correct":0},
      {"id":"mpa04q06","question":"Pasivnost države:","options":["sprječava nastanak i općeg i partikularnog običaja","može spriječiti nastanak partikularnog, ne i općeg običaja","ne može spriječiti ni opći ni partikularni običaj","sprječava samo nastanak općeg, ali ne partikularnog običaja"],"correct":1},
      {"id":"mpa04q07","question":"Što od navedenog nije samostalan izvor MP među jednostranim aktima?","options":["obećanje","odreknuće","protest","stjecanje novih prava"],"correct":2},
      {"id":"mpa04q08","question":"Pravo prolaska (Indija/Portugal, 1960.) primjer je:","options":["regionalnog običaja","općeg običaja","specijalnog običaja","lokalnog običaja"],"correct":3},
      {"id":"mpa04q09","question":"U presudi o Pravu azila (Kolumbija/Peru, 1950.) Peru je ostao izvan djelovanja običaja jer je:","options":["ostao pasivan i nije prihvatio konvencije o azilu","uložio izričit prosvjed pred Vijećem sigurnosti UN-a","istupio iz Organizacije američkih država prije spora","pozvao se na opći običaj o azilu pred Sudom"],"correct":0},
      {"id":"mpa04q10","question":"Savjetodavno mišljenje o Namibiji (1971.) primjer je:","options":["lokalnog običaja između dviju država","specijalnog običaja u ugovornom odnosu","regionalnog običaja jedne skupine država u regiji","općeg običaja svih članica Ujedinjenih naroda"],"correct":1},
      {"id":"mpa04q11","question":"Pripremanje nacrta konvencija o predmetima koje MP još nije uredilo ili u kojima praksa nije jednoobrazna je:","options":["čista kodifikacija","legislacija","progresivni razvoj","autoritativno tumačenje"],"correct":2},
      {"id":"mpa04q12","question":"Tranzitni prolazak tjesnacima i pravila o Zoni iz UNCLOS-a primjeri su:","options":["kodifikacije običajnog prava","običaja nastalog „instant“ postupkom","progresivnog razvoja","legislacije"],"correct":3},
      {"id":"mpa04q13","question":"Čl. 13. Povelje UN-a daje Općoj skupštini ovlast da:","options":["potiče proučavanja i preporuke o razvoju i kodifikaciji MP","donosi obvezujuće konvencije o kodifikaciji međunarodnog prava","izravno mijenja opće običajno pravo bez pristanka država","tumači i mijenja presude Međunarodnog suda u sporovima"],"correct":0},
      {"id":"mpa04q14","question":"Država koja niječe postojanje općeg običaja mora dokazati:","options":["da je običaj samo lokalnog značaja i nije opći","da ne postoje elementi običaja i da je izrazila protest","da je običaj nastao tek nakon njezina osnutka kao države","da običaj nije zapisan ni u jednom međunarodnom ugovoru"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpa04f01","sentence":"Opća praksa i opinio iuris dva su elementa _______ običaja.","answer":"općeg","hint":"Suprotno partikularnom običaju."},
      {"id":"mpa04f02","sentence":"Opća praksa je materijalni i _______ element običaja.","answer":"objektivni","hint":"Suprotan subjektivnom elementu."},
      {"id":"mpa04f03","sentence":"Trenutak nastanka uvjerenja da praksa predstavlja pravnu obvezu naziva se _______.","answer":"kristalizacija","hint":"Pojam posuđen iz kemije."},
      {"id":"mpa04f04","sentence":"Država koja se ne želi vezati općim običajem mora ulagati ponavljajući _______.","answer":"protest","hint":"Izraz neslaganja, npr. pokretanjem sudskog postupka."},
      {"id":"mpa04f05","sentence":"Tranzit civila i robe između portugalskih enklava u Indiji temelji se na _______ običaju.","answer":"lokalnom","hint":"Najuži od triju vrsta partikularnog običaja."},
      {"id":"mpa04f06","sentence":"Preciznija formulacija i sistematizacija pravila MP na području gdje već postoje praksa i precedenti zove se _______.","answer":"kodifikacija","hint":"Naziv za pretvaranje običaja u pisani tekst."},
      {"id":"mpa04f07","sentence":"Priprema nacrta konvencija o predmetima koje MP još ne uređuje zove se _______ razvoj.","answer":"progresivni","hint":"Pridjev; označava napredovanje prava."},
      {"id":"mpa04f08","sentence":"Donošenje propisa s potpuno novim rješenjima, kad običajni proces još nije počeo, zove se _______.","answer":"legislacija","hint":"Treći pojam uz kodifikaciju i progresivni razvoj."}
    ],
    learn: {
      id: "mpa04lrn",
      title: "Običaj u međunarodnom pravu i kodifikacija",
      content: `<h3>Opći i partikularni običaj</h3>
<p>U MP razlikujemo <strong>opći</strong> i <strong>partikularni</strong> običaj. Čl. 38. Statuta Međunarodnog suda (MS) spominje samo opći običaj, ali je sam MS u svojoj praksi utvrdio i postojanje partikularnog običaja i dao mu pravni učinak.</p>
<p>Osnovni elementi <strong>općeg običaja</strong> su dva: <strong>opća praksa</strong> i <em>opinio iuris sive necessitatis</em>.</p>

<h3>Opća praksa</h3>
<p>Opća praksa je <strong>materijalni i objektivni</strong> element običaja: ponavljano vršenje određenog ponašanja.</p>
<ul>
<li><strong>Tko vrši praksu</strong> – subjekti MP, prvenstveno države, ali i organi vanjskog zastupanja, zakonodavni, sudski i administrativni organi, te tijela međunarodnih organizacija (npr. glavni tajnik UN-a).</li>
<li><strong>Kakva mora biti</strong> – stalna, jednoobrazna i kontinuirana.</li>
<li><strong>Vrijeme</strong> – skripta pita postoji li vremensko ograničenje za nastanak običaja i upućuje na presudu MS o epikontinentalnom pojasu u Sjevernom moru (1969.). Uz to navodi „instant“ običaj, npr. lansiranje Sputnjika (1957.), nakon kojeg je Deklaracija o svemiru (1963.) potvrdila načelo slobode svemirskih letova. Običaj dakle ne mora dugo trajati da bi nastao.</li>
</ul>

<h3>Opinio iuris sive necessitatis</h3>
<p>To je <strong>subjektivni i psihološki</strong> element: pravna svijest, tj. uvjerenje da je određeno ponašanje pravno obvezatno i da bi suprotna praksa bila odstupanje od MP, pa i kršenje. Ako nema pravne svijesti, ne govorimo o običaju, nego o <strong>pukom običaju</strong>, u kojem ne postoji obveza postupanja prema nekom pravu. Pitanje <strong>kristalizacije</strong> odnosi se na trenutak nastanka tog uvjerenja, kad praksa postaje pravna obveza.</p>

<h3>Materijalna i dokumentarna sredstva</h3>
<ul>
<li><strong>Dokumentarna sredstva</strong> služe kao dokaz postojanja običajnog prava. U čl. 38. Statuta MS to su „pomoćna sredstva“, ali samo sudska praksa i znanost.</li>
<li><strong>Materijalna sredstva</strong> djeluju kao čimbenik u stvaranju običajnog prava i dio su običajnog procesa.</li>
</ul>
<p>Skripta razlikuje sedam sredstava.</p>
<table>
<thead><tr><th>Sredstvo</th><th>Uloga u običajnom procesu</th><th>Primjeri iz skripte</th></tr></thead>
<tbody>
<tr><td>1. ugovori</td><td>dokaz običaja; kodifikacija postojećih pravila; transformacija u opće MP</td><td>Bečka konvencija o diplomatskim odnosima (1961.), UNCLOS (1982.); Briand-Kellogov pakt (1928.), Opća deklaracija o ljudskim pravima (1948.)</td></tr>
<tr><td>2. završni akti konferencija</td><td>dokaz postojećeg prava; poticaj za novo</td><td>Završni akt KSS u Europi (1975.); Haaške mirovne konferencije (1899., 1907.)</td></tr>
<tr><td>3. deklaracije političkih organa organizacija</td><td>poticaj prakse, kristalizacija, potvrda i tumačenje običaja</td><td>Deklaracija o davanju neovisnosti kolonijalnim zemljama (1960.), Deklaracija o svemiru (1963.), Deklaracija sedam načela (1970.)</td></tr>
<tr><td>4. sastanci glavara država</td><td>dokaz prakse, osnova buduće prakse, dokaz opinio iurisa</td><td>zaključci imaju obvezujući karakter</td></tr>
<tr><td>5. jednostrani akti država</td><td>razvoj, dokazivanje i usmjeravanje MP</td><td>proklamacije SAD-a iz 1945.</td></tr>
<tr><td>6. sudska i arbitražna praksa</td><td>dokaz običaja; utjecaj na praksu i ugovore; kristalizacija</td><td>Sjeverno more (1969.); Anglo-norveški ribolov (1951.); savjetodavno mišljenje o naknadi štete u službi UN-a (1949.)</td></tr>
<tr><td>7. znanost</td><td>danas više međunarodna znanstvena tijela nego pojedinci</td><td>Komisija za međunarodno pravo, Društvo za MP, Institut za MP</td></tr>
</tbody>
</table>
<p>Nekoliko dodatnih pojedinosti iz skripte. Rezolucija Opće skupštine UN-a iz 1946. potvrdila je načela MP iz Statuta Međunarodnog vojnog suda, a Deklaracija sedam načela (1970.) razradila je načela iz čl. 1. i 2. Povelje UN-a. Savjetodavno mišljenje o rezervama na Konvenciju o genocidu (1951.) utjecalo je na kasniju Bečku konvenciju o pravu ugovora (1969.), a presuda o Anglo-norveškom ribolovu (1951.) na Ženevsku konvenciju o teritorijalnom moru (1958.) i UNCLOS (1982.). Mišljenje iz 1949. o naknadi štete u službi UN-a kristaliziralo je subjektivitet međunarodnih organizacija.</p>
<p>Jednostrani akti dijele se na one koji su <strong>samostalan izvor</strong> MP i ustanovljuju prava i obveze država (obećanje, odreknuće, jednostrani akti kojima se stječu nova prava) i one koji to nisu (priznanje, protest, notifikacija).</p>

<h3>Uvjeti nastanka i domašaj općeg običaja</h3>
<ul>
<li>Opći običajni proces je <strong>jedini način nastanka, izmjene i prestanka općeg MP</strong>. Opći običaj može stvoriti i manji broj subjekata, npr. pravo mora, svemir.</li>
<li><strong>Pasivna država</strong> ne može svojom pasivnošću spriječiti nastanak općeg običaja ako su zadovoljeni uvjeti njegova nastanka.</li>
<li>Država koja se želi izuzeti od djelovanja običaja ili ne želi da do njega dođe mora <strong>ulagati ponavljajući protest</strong>, npr. pokretanjem sudskog ili arbitražnog postupka.</li>
<li>Država koja se poziva na opći običaj mora dokazati <strong>što veći broj primjera u praksi</strong> i činjenicu da suprotna strana nije protestirala.</li>
<li>Država koja niječe opći običaj mora dokazati da ne postoje njegovi elementi i da je izrazila vlastiti protest.</li>
</ul>

<h3>Partikularni običaj</h3>
<p>Odnosi se na <strong>uži krug subjekata</strong>, ne spominje se u čl. 38., ali ga je MS otkrio i dao mu pravni učinak. Sastoji se od prakse i <em>opinio iurisa</em> kao i opći običaj, ali je zbog ograničene primjene sličniji ugovoru i <strong>ne može obvezivati subjekte koji na njega nisu pristali</strong>. Za razliku od općeg običaja:</p>
<ul>
<li>pasivnost <strong>može</strong> spriječiti njegov nastanak;</li>
<li>stranka koja se na njega poziva mora dokazati praksu i opinio iuris <strong>stranke za koju tvrdi da je njime vezana</strong>.</li>
</ul>
<h4>Vrste partikularnih običaja</h4>
<ol>
<li><strong>Lokalni običaj</strong> – Pravo prolaska (Indija/Portugal, 1960.): tranzit civila i robe, ali ne i oružja i vojske, između portugalskog posjeda Damao i portugalskih enklava u unutrašnjosti Indije, temeljem stalne i jednoobrazne prakse uz svijest da je prihvaćena kao pravo.</li>
<li><strong>Regionalni običaj</strong> – pravo azila u Latinskoj Americi; Pravo azila (Kolumbija/Peru, 1950.): Peru je ostao pasivan, nije prihvatio konvencije o političkom azilu i time ostao izvan djelovanja običaja. Pripadnost regiji ne znači vezanost regionalnim običajem.</li>
<li><strong>Specijalni običaj u ugovornom odnosu</strong> – izmjena ugovora kroz dulje razdoblje bez formalne izmjene teksta; savjetodavno mišljenje o Namibiji (1971.): uzdržavanje stalne članice Vijeća sigurnosti ne znači njezino protivljenje usvajanju rezolucije za koju se traži pristanak svih stalnih članica.</li>
</ol>

<h3>Kodifikacija, progresivni razvoj i legislacija</h3>
<p>Najočitiji utjecaj na razvoj običajnog prava ima priprema i usvajanje konvencija o <strong>kodifikaciji i progresivnom razvoju</strong> pojedine grane MP.</p>
<p>Kodifikacija se provodi <strong>unutar UN-a</strong> (Komisija za međunarodno pravo; Opća skupština potiče proučavanje i daje preporuke, čl. 13. Povelje) i <strong>izvan UN-a</strong> (npr. Ženevske konvencije o zaštiti žrtava rata iz 1949.).</p>
<table>
<thead><tr><th>Pojam</th><th>Što je</th><th>Primjer iz UNCLOS-a (1982.)</th></tr></thead>
<tbody>
<tr><td>kodifikacija</td><td>preciznija formulacija i sistematizacija pravila na području gdje već postoje praksa, precedenti i mišljenja znanosti; ugovor je dokaz postojanja i sadržaja običaja</td><td>režimi teritorijalnog mora, vanjskog pojasa, epikontinentalnog pojasa, otvorenog mora</td></tr>
<tr><td>progresivni razvoj</td><td>nacrti konvencija o predmetima koje MP još ne uređuje ili u kojima praksa nije jednoobrazna; konvencija može okončati običajni proces</td><td>gospodarski pojas, arhipelaške vode</td></tr>
<tr><td>legislacija</td><td>propisi s potpuno novim rješenjima za nove odnose; običajni proces još nije ni počeo; usklađuju se oprečni interesi mnogih država</td><td>tranzitni prolazak tjesnacima, pravila o Zoni</td></tr>
</tbody>
</table>`
    }
  },

  medjunarodniUgovori: {
    id: "mpa05cat",
    name: "Međunarodni ugovori i jednostrani akti",
    icon: "fa-file-signature",
    color: "#0369a1",
    flashcards: [
      {"id":"mpa05c01","question":"Što je međunarodni ugovor prema Bečkoj konvenciji o pravu ugovora (1969.)?","answer":"Međunarodni sporazum među državama u pisanom obliku, uređen međunarodnim pravom, bez obzira na naziv.","explanation":"Može biti u jednoj ispravi ili u više povezanih (čl. 2.)."},
      {"id":"mpa05c02","question":"Kako se po sadržaju razlikuju ugovori-zakoni (uglave) i ugovori-pogodbe?","answer":"Zakoni: identična volja stranaka usmjerena istom cilju (zabrana genocida). Pogodbe: različita volja usmjerena istom cilju (kupoprodaja).","explanation":"Podjela iz skripte; zakoni stvaraju opća pravila, pogodbe uređuju razmjenu među strankama."},
      {"id":"mpa05c03","question":"Kako se ugovori dijele po broju stranaka i mogućnosti pristupa?","answer":"Dvostrani (dvije stranke) i mnogostrani; mnogostrani su otvoreni (mogući pristup novih država) ili zatvoreni (krug stranaka je ograničen).","explanation":"Otvorenost se u konvenciji vidi u pristupu (čl. 15.); zatvorenost u ograničenom broju država pregovarateljica (čl. 20. st. 2.)."},
      {"id":"mpa05c04","question":"Tko ima sposobnost sklapanja ugovora i što je punomoć?","answer":"Svaka država ima sposobnost sklapanja ugovora (čl. 6.). Punomoć je isprava nadležnog tijela kojom se osoba ovlašćuje zastupati državu.","explanation":"Osoba zastupa državu ako predoči punomoć ili iz prakse proizlazi da se punomoć ne traži (čl. 7. st. 1.)."},
      {"id":"mpa05c05","question":"Tko zastupa državu bez predočenja punomoći (čl. 7. st. 2.)?","answer":"Šef države, šef vlade i ministar vanjskih poslova za sve radnje sklapanja ugovora.","explanation":"Šefovi diplomatskih misija i predstavnici na konferenciji ili u organizaciji to čine samo za usvajanje teksta."},
      {"id":"mpa05c06","question":"Kako se usvaja tekst ugovora (čl. 9.)?","answer":"Pristankom svih država sudionica izrade; na međunarodnoj konferenciji dvotrećinskom većinom prisutnih država koje glasuju.","explanation":"Konferencija većinom od dvije trećine može odlučiti i da primijeni drugo pravilo."},
      {"id":"mpa05c07","question":"Kako se tekst ugovora utvrđuje vjerodostojnim i konačnim (čl. 10.)?","answer":"Postupkom predviđenim u tekstu ili dogovorenim među državama; inače potpisom, potpisom ad referendum ili parafiranjem teksta.","explanation":"Parafira se i potpisuje tekst ugovora ili Završni akt konferencije koji ga sadrži."},
      {"id":"mpa05c08","question":"Kojim se načinima izražava pristanak države da bude vezana ugovorom (čl. 11.)?","answer":"Potpisom, razmjenom isprava, ratifikacijom, prihvatom, odobrenjem, pristupom ili drugim dogovorenim načinom.","explanation":"Pristanak je pravno odlučan čin kojim država na međunarodnoj razini postaje vezana ugovorom."},
      {"id":"mpa05c09","question":"Kad se pristanak izražava ratifikacijom (čl. 14.)?","answer":"Kad to ugovor predviđa, kad je tako dogovoreno ili je predstavnik potpisao uz pridržaj ratifikacije.","explanation":"Prihvat i odobrenje djeluju pod uvjetima sličnim ratifikaciji (čl. 14. st. 2.)."},
      {"id":"mpa05c10","question":"Što je pristup ugovoru (čl. 15.)?","answer":"Izražavanje pristanka kad ugovor predviđa takav način ili su se tako sporazumjele pregovaračke države odnosno sve stranke.","explanation":"Tipičan je za otvorene mnogostrane ugovore, za države koje nisu sudjelovale u izradi."},
      {"id":"mpa05c11","question":"Što je rezerva na ugovor (čl. 2. st. 1. t. d)?","answer":"Jednostrana izjava države pri potpisu, ratifikaciji, prihvatu, odobrenju ili pristupu kojom isključuje ili mijenja pravni učinak nekih odredaba.","explanation":"Nije bitan naziv izjave; bitno je da joj je cilj izmijeniti učinak odredaba za tu državu."},
      {"id":"mpa05c12","question":"Kad država ne smije staviti rezervu (čl. 19.)?","answer":"Kad je ugovor zabranjuje, dopušta samo određene druge rezerve ili je rezerva nespojiva s predmetom i svrhom ugovora.","explanation":"Prva dva razloga su ugovorna, treći je opće ograničenje kad ugovor šuti."},
      {"id":"mpa05c13","question":"Što se događa kad država prigovori na tuđu rezervu (čl. 20.–21.)?","answer":"Ugovor ipak stupa na snagu među njima, osim ako prigovaratelj izrijekom izrazi suprotnu namjeru; odredbe obuhvaćene rezervom ne primjenjuju se među njima.","explanation":"Prešutno prihvaćanje: nema prigovora u roku 12 mjeseci od obavijesti o rezervi (čl. 20. st. 5.)."},
      {"id":"mpa05c14","question":"Kad ugovor stupa na snagu (čl. 24.)?","answer":"Na način i dan koji ugovor predviđa ili države dogovore; inače čim je pristanak utvrđen za sve države pregovarateljice.","explanation":"Za državu koja pristane kasnije, ugovor stupa na snagu na dan njezina pristanka (čl. 24. st. 3.)."},
      {"id":"mpa05c15","question":"Što je pacta sunt servanda i može li se protiv nje pozvati na unutarnje pravo?","answer":"Svaki ugovor na snazi obvezuje stranke i mora se izvršavati u dobroj vjeri (čl. 26.); unutarnje pravo nije opravdanje za neizvršenje (čl. 27.).","explanation":"Iznimka čl. 27. je čl. 46.: očita povreda unutarnje norme temeljne važnosti o nadležnosti za sklapanje ugovora."},
      {"id":"mpa05c16","question":"Što znači neretroaktivnost ugovora (čl. 28.)?","answer":"Ugovor ne obvezuje stranku glede akta ili činjenice koji su prethodili njegovu stupanju na snagu za nju, ako nije drukčije utvrđeno.","explanation":"Isto vrijedi za stanje koje je prestalo postojati prije tog dana."},
      {"id":"mpa05c17","question":"Koje je opće pravilo tumačenja ugovora (čl. 31.–32.)?","answer":"U dobroj vjeri, prema uobičajenom značenju izraza u njihovu kontekstu te u svjetlu predmeta i svrhe ugovora.","explanation":"Dopunska sredstva (pripremni radovi, okolnosti sklapanja) služe potvrdi ili kad je smisao nejasan ili očito besmislen."},
      {"id":"mpa05c18","question":"Što ugovor znači za treće države (čl. 34.–36.)?","answer":"Bez pristanka treće države ugovor joj ne stvara ni obveze ni prava; obvezu mora izrijekom pisano prihvatiti, pravo se pretpostavlja prihvaćenim.","explanation":"Pravilo iz ugovora može obvezati treću državu kao običajno pravilo (čl. 38.)."},
      {"id":"mpa05c19","question":"Što je ius cogens i koja je njegova posljedica za ugovore (čl. 53. i 64.)?","answer":"Imperativna norma općeg prava od koje nema odstupanja; ugovor u sukobu s njom je ništav, a stariji ugovor prestaje ako nastane nova norma.","explanation":"Norma se može izmijeniti samo novom normom općeg međunarodnog prava iste naravi."},
      {"id":"mpa05c20","question":"Koji su razlozi prestanka ugovora zbog okolnosti (čl. 60.–62.)?","answer":"Bitna povreda ugovora, naknadna nemogućnost izvršenja i temeljna promjena okolnosti (rebus sic stantibus), ne za ugovor o granici.","explanation":"Povreda mora biti odricanje od ugovora ili povreda odredbe bitne za svrhu; čl. 62. st. 2. isključuje ugovor o granici."},
      {"id":"mpa05c21","question":"Što propisuje čl. 80. Bečke konvencije o registraciji ugovora?","answer":"Nakon stupanja na snagu ugovori se dostavljaju Tajništvu UN-a radi registracije i objave.","explanation":"Povezano s čl. 102. Povelje: neregistrirani ugovor se ne smije isticati pred organom UN-a."},
      {"id":"mpa05c22","question":"Koji su jednostrani akti država samostalan izvor međunarodnog prava?","answer":"Obećanje, odreknuće i jednostrani akti kojima se stječu nova prava; priznanje, protest i notifikacija nisu samostalan izvor.","explanation":"Nisu navedeni u čl. 38. Statuta Međunarodnog suda, ali oblikuju pravo (npr. proklamacije SAD-a iz 1945.)."}
    ],
    quiz: [
      {"id":"mpa05q01","question":"Što je međunarodni ugovor prema Bečkoj konvenciji o pravu ugovora (čl. 2.)?","options":["Sporazum sklopljen među državama u pisanom obliku i uređen međunarodnim pravom","Sporazum sklopljen među državama usmeno i potvrđen običajem u praksi država","Sporazum sklopljen među državama i organizacijama te uređen unutarnjim pravom stranke","Sporazum sklopljen u pisanom obliku i uređen nacionalnim pravom jedne od stranaka"],"correct":0},
      {"id":"mpa05q02","question":"Koji od navedenih ugovora je primjer ugovora-zakona (uglave)?","options":["Ugovor o kupoprodaji između dviju država","Sporazum o zakupu vojne baze na tuđem području","Mnogostrani ugovor o zabrani genocida","Dvostrani ugovor o izmjeni državne granice"],"correct":2},
      {"id":"mpa05q03","question":"Tko prema čl. 7. st. 2. Bečke konvencije zastupa državu bez punomoći za sve radnje sklapanja ugovora?","options":["Šef diplomatske misije u državi primateljici","Šef države, šef vlade i ministar vanjskih poslova","Predsjednik parlamenta i predsjednik vrhovnog suda","Opunomoćeni predstavnik države na međunarodnoj konferenciji"],"correct":1},
      {"id":"mpa05q04","question":"Kojom se većinom usvaja tekst ugovora na međunarodnoj konferenciji, ako države ne odluče drukčije?","options":["Jednostavnom većinom država prisutnih na konferenciji","Tri četvrtine država koje su pozvane na konferenciju","Većinom država koje će postati stranke ugovora","Dvije trećine država koje su prisutne i glasuju"],"correct":3},
      {"id":"mpa05q05","question":"Kad se pristanak države izražava pristupom (čl. 15.)?","options":["Kad ugovor predviđa da se pristanak može izraziti pristupom","Kad je predstavnik potpisao tekst uz pridržaj odobrenja države","Kad su isprave razmijenjene između država pregovarateljica","Kad je tekst parafiran, a države su dogovorile da to vrijedi kao potpis"],"correct":0},
      {"id":"mpa05q06","question":"Što vrijedi kad država prigovori na rezervu, a nije izrijekom izrazila suprotnu namjeru (čl. 20. st. 4. t. b)?","options":["Ugovor ne stupa na snagu između tih dviju država ni u kojem slučaju","Rezerva postaje ništava prema svim strankama ugovora bez iznimke","Ugovor stupa na snagu između njih, bez odredbi obuhvaćenih rezervom","Država koja je stavila rezervu gubi pravo biti strankom ugovora"],"correct":2},
      {"id":"mpa05q07","question":"Kad ugovor stupa na snagu ako o tome ne postoji odredba ni dogovor (čl. 24. st. 2.)?","options":["Kad ga potpiše polovica država koje su sudjelovale u pregovorima","Čim je pristanak utvrđen za sve države pregovarateljice","Kad ga prime na znanje depozitar ugovora i Tajništvo UN-a","Protekom jedne godine od dana usvajanja teksta ugovora"],"correct":1},
      {"id":"mpa05q08","question":"Što propisuje čl. 27. Bečke konvencije o odnosu ugovora i unutarnjeg prava?","options":["Unutarnje pravo ustavne naravi ima prednost pred ugovorom u svakom slučaju","Unutarnje pravo mijenja ugovor nakon objave u službenom listu države","Ugovor vrijedi samo ako ga je država preuzela u domaći zakon","Stranka se ne može pozvati na unutarnje pravo radi neizvršenja ugovora"],"correct":3},
      {"id":"mpa05q09","question":"Što znači neretroaktivnost ugovora (čl. 28.)?","options":["Ugovor ne obvezuje stranku glede ranijih akata i činjenica, osim ako je drukčije utvrđeno","Ugovor se primjenjuje samo na države koje su ga potpisale prije njegova stupanja na snagu","Ugovor se ne može mijenjati nakon stupanja na snagu ni uz pristanak svih njegovih stranaka","Ugovor obvezuje stranku samo na dijelu njezina državnog područja koji ona sama odredi"],"correct":0},
      {"id":"mpa05q10","question":"Kad za treću državu nastaje obveza iz ugovora (čl. 34. i 35.)?","options":["Čim ugovor stupi na snagu među strankama koje su ga sklopile","Kad je obvezu prihvati većina država stranaka ugovora","Kad su stranke to htjele i treća država je izrijekom pisano prihvati","Kad treća država ne prigovori u roku od dvanaest mjeseci od obavijesti"],"correct":2},
      {"id":"mpa05q11","question":"Koja je posljedica sklapanja ugovora prisilom države prijetnjom ili uporabom sile (čl. 52.)?","options":["Ugovor je pobojan samo na zahtjev države žrtve","Ugovor je ništav","Ugovor vrijedi, ali se može raskinuti nakon dvanaest mjeseci","Ugovor je valjan ako ga ratificira parlament države žrtve"],"correct":1},
      {"id":"mpa05q12","question":"Što daje bitna povreda dvostranog ugovora jednom od stranaka prema čl. 60. st. 1.?","options":["Ugovor automatski prestaje bez ikakve obavijesti drugoj stranci","Pravo tražiti da o prestanku ugovora odluči Vijeće sigurnosti","Ugovor se nastavlja primjenjivati u cijelosti, a stranke traže naknadu štete","Pravo pozvati se na povredu kao razlog prestanka ili suspenzije ugovora"],"correct":3},
      {"id":"mpa05q13","question":"Na koji se ugovor ne može pozvati radi prestanka zbog temeljne promjene okolnosti (čl. 62.)?","options":["Ugovor kojim se utvrđuje državna granica","Ugovor o gospodarskoj i trgovinskoj suradnji država","Ugovor o razmjeni studenata i znanstvenika","Ugovor o zajedničkom korištenju morske luke"],"correct":0},
      {"id":"mpa05q14","question":"Koji je od navedenih jednostranih akata samostalan izvor međunarodnog prava?","options":["Priznanje","Obećanje","Protest","Notifikacija"],"correct":1}
    ],
    fillBlanks: [
      {"id":"mpa05f01","sentence":"Načelo da svaki ugovor na snazi obvezuje stranke i mora se izvršavati u dobroj vjeri zove se pacta sunt _______.","answer":"servanda","hint":"Latinska izreka o obveznosti ugovora"},
      {"id":"mpa05f02","sentence":"Rezerva nije dopuštena ako je nespojiva s predmetom i _______ ugovora (čl. 19.).","answer":"svrhom","hint":"Drugi dio mjerila spojivosti"},
      {"id":"mpa05f03","sentence":"Rezerva se prešutno smatra prihvaćenom ako država ne prigovori u roku od _______ mjeseci (čl. 20. st. 5.).","answer":"12","hint":"Broj mjeseci od obavijesti o rezervi"},
      {"id":"mpa05f04","sentence":"Ugovor je ništav ako je u trenutku sklapanja u sukobu s _______ normom općeg međunarodnog prava, od koje nije dopušteno nikakvo odstupanje.","answer":"imperativnom","hint":"Pridjev; čl. 53. Bečke konvencije"},
      {"id":"mpa05f05","sentence":"Država se ne može pozvati na odredbe svojeg _______ prava kao opravdanje za neizvršenje ugovora (čl. 27.).","answer":"unutarnjeg","hint":"Suprotno od međunarodnog"},
      {"id":"mpa05f06","sentence":"Ugovor se tumači u dobroj vjeri prema uobičajenom _______ izraza u njihovu kontekstu (čl. 31.).","answer":"značenju","hint":"Što riječi ugovora označavaju"},
      {"id":"mpa05f07","sentence":"Svaki ugovor sklopljen nakon stupanja Povelje na snagu mora se što prije registrirati u _______ UN-a (čl. 102. Povelje).","answer":"Tajništvu","hint":"Upravni organ UN-a"},
      {"id":"mpa05f08","sentence":"Obećanje i odreknuće ubrajaju se u _______ akte država koji su samostalan izvor međunarodnog prava.","answer":"jednostrane","hint":"Suprotno od dvostranih"}
    ],
    learn: {
      id: "mpa05lrn",
      title: "Međunarodni ugovori i jednostrani akti",
      content: `<h3>Pojam i podjela ugovora</h3>
<p>Prema Bečkoj konvenciji o pravu ugovora iz 1969. (čl. 2. st. 1. t. a) <strong>ugovor</strong> je međunarodni sporazum sklopljen <strong>među državama u pisanom obliku</strong> i uređen međunarodnim pravom, bez obzira na to je li sadržan u jednoj ispravi ili u dvije ili više povezanih isprava i kako se zove.</p>
<p>Podjela ugovora:</p>
<ul>
<li><strong>Po sadržaju:</strong> <em>ugovori-zakoni (uglave)</em> izražavaju identičnu volju usmjerenu istom cilju (npr. zabrana genocida); <em>ugovori-pogodbe</em> izražavaju volju različitog sadržaja usmjerenu istom cilju (npr. kupoprodaja).</li>
<li><strong>Po broju stranaka i pristupu:</strong> dvostrani i mnogostrani; otvoreni mnogostrani ugovori dopuštaju pristup i državama koje nisu sudjelovale u izradi (čl. 15.), zatvoreni vežu ograničen krug država.</li>
</ul>
<p>Razlikuju se <strong>država pregovarateljica</strong> (sudjelovala u izradi teksta), <strong>država ugovornica</strong> (pristala je biti vezana), <strong>stranka</strong> (pristala je i ugovor je za nju na snazi) i <strong>treća država</strong> (nije stranka).</p>

<h3>Sklapanje ugovora</h3>
<h4>Sposobnost i punomoć</h4>
<p>Svaka država ima sposobnost sklapanja ugovora (čl. 6.). <strong>Punomoć</strong> je isprava nadležnog tijela države kojom određuje osobu da je zastupa pri pregovorima, usvajanju ili utvrđivanju teksta, izražavanju pristanka ili drugim radnjama u vezi s ugovorom (čl. 2. st. 1. t. c; čl. 7. st. 1.).</p>
<p>Bez punomoći, zbog svoje funkcije, državu zastupaju (čl. 7. st. 2.):</p>
<ul>
<li>šef države, šef vlade i ministar vanjskih poslova, za sve radnje sklapanja ugovora;</li>
<li>šefovi diplomatskih misija, za usvajanje teksta ugovora između države šiljateljice i države primateljice;</li>
<li>predstavnici akreditirani na međunarodnoj konferenciji ili pri međunarodnoj organizaciji, za usvajanje teksta na toj konferenciji ili u toj organizaciji.</li>
</ul>
<h4>Usvajanje i vjerodostojnost teksta</h4>
<p><strong>Usvajanje teksta</strong> zahtijeva pristanak svih država koje sudjeluju u izradi (čl. 9. st. 1.). Na međunarodnoj konferenciji tekst se usvaja <strong>dvotrećinskom većinom država prisutnih i koje glasuju</strong>, osim ako istom većinom odluče primijeniti drukčije pravilo (čl. 9. st. 2.).</p>
<p><strong>Vjerodostojnost i konačnost teksta</strong> utvrđuje se postupkom predviđenim u tekstu ili dogovorenim među državama; ako takvog postupka nema, potpisom, potpisom <em>ad referendum</em> ili parafiranjem teksta (ili Završnog akta konferencije koji ga sadrži) (čl. 10.).</p>
<h4>Pristanak da bude vezana ugovorom</h4>
<p>Čl. 11. nabraja načine pristanka: <strong>potpis, razmjena isprava koje čine ugovor, ratifikacija, prihvat, odobrenje, pristup</strong> ili bilo koji drugi dogovoreni način.</p>
<table>
<thead><tr><th>Način</th><th>Kad pristanak izražava</th></tr></thead>
<tbody>
<tr><td>Potpis (čl. 12.)</td><td>Ugovor tako predviđa, države su se tako dogovorile ili namjera proizlazi iz punomoći ili pregovora. Potpis <em>ad referendum</em> je potpun potpis ako ga država potvrdi.</td></tr>
<tr><td>Razmjena isprava (čl. 13.)</td><td>Isprave tako predviđaju ili su se države tako dogovorile.</td></tr>
<tr><td>Ratifikacija (čl. 14.)</td><td>Ugovor to predviđa, tako je dogovoreno ili je potpisan uz pridržaj ratifikacije. Prihvat i odobrenje pod sličnim uvjetima.</td></tr>
<tr><td>Pristup (čl. 15.)</td><td>Ugovor tako predviđa ili su se države pregovarateljice odnosno sve stranke tako dogovorile.</td></tr>
</tbody>
</table>
<p>Isprave o ratifikaciji, prihvatu, odobrenju ili pristupu uspostavljaju pristanak razmjenom, polaganjem kod depozitara ili priopćenjem (čl. 16.). Država koja je potpisala ugovor uz pridržaj ratifikacije ili je razmijenila isprave pod tim uvjetom mora se uzdržavati od djela kojima bi osujetila <strong>predmet i svrhu</strong> ugovora dok jasno ne izrazi namjeru da neće postati stranka (čl. 18.).</p>

<h3>Rezerve</h3>
<p><strong>Rezerva</strong> je jednostrana izjava, bez obzira na naziv, koju država daje pri potpisu, ratifikaciji, prihvatu, odobrenju ili pristupu i kojom želi isključiti ili izmijeniti pravni učinak određenih odredaba ugovora u njihovoj primjeni na tu državu (čl. 2. st. 1. t. d).</p>
<ul>
<li><strong>Formuliranje (čl. 19.):</strong> dopušteno je, osim ako rezervu ugovor zabranjuje, dopušta samo druge rezerve ili je nespojiva s predmetom i svrhom ugovora.</li>
<li><strong>Prihvat i prigovor (čl. 20.):</strong> rezerva izričito dopuštena ugovorom ne traži naknadni prihvat; kad je primjena ugovora u cijelosti bitan uvjet pristanka svih (mali broj pregovaračkih država), traži se prihvat svih stranaka; za osnivački akt organizacije prihvat njezina organa. Inače prihvat druge države čini državu s rezervom strankom prema njoj, a prigovor ne sprječava stupanje ugovora na snagu među njima, osim ako je prigovaratelj izrijekom izrazio suprotnu namjeru. Rezerva se smatra prihvaćenom ako država ne prigovori u roku od <strong>12 mjeseci</strong> od obavijesti ili do datuma izražavanja pristanka, ovisno o tome što je kasnije.</li>
<li><strong>Učinci (čl. 21.):</strong> rezerva mijenja odredbe u odnosu između države s rezervom i države koja ju je prihvatila, u opsegu rezerve i u oba smjera; ostale stranke među sobom ostaju vezane cijelim ugovorom. Kod prigovora bez protivljenja stupanju na snagu odredbe obuhvaćene rezervom ne primjenjuju se između te dvije države.</li>
<li><strong>Povlačenje i postupak (čl. 22.–23.):</strong> rezerva i prigovor mogu se povući u svako doba; rezerva, prihvat i prigovor daju se pisano; rezerva dana pri potpisu mora se potvrditi pri izražavanju pristanka.</li>
</ul>

<h3>Stupanje na snagu</h3>
<p>Ugovor stupa na snagu na način i na dan koji sam predviđa ili koje države pregovarateljice dogovore. Ako nema takve odredbe ni dogovora, stupa na snagu čim je pristanak utvrđen za sve države pregovarateljice. Ako država pristane nakon stupanja na snagu, ugovor za nju stupa na snagu na dan njezina pristanka (čl. 24.).</p>

<h3>Obveznost, primjena i tumačenje</h3>
<ul>
<li><strong>Pacta sunt servanda (čl. 26.):</strong> svaki ugovor na snazi obvezuje stranke i one ga moraju izvršavati u dobroj vjeri.</li>
<li><strong>Unutarnje pravo (čl. 27.):</strong> stranka se ne može pozivati na odredbe svog unutarnjeg prava kao opravdanje za neizvršenje ugovora; iznimka je čl. 46. Prema Ustavu RH (čl. 141.) sklopljeni, potvrđeni i objavljeni međunarodni ugovori dio su unutarnjeg poretka i po snazi iznad zakona.</li>
<li><strong>Neretroaktivnost (čl. 28.):</strong> ako nije drukčije utvrđeno, ugovor ne obvezuje stranku glede akta ili činjenice koji su se zbili ili stanja koje je prestalo prije dana stupanja ugovora na snagu za tu stranku.</li>
<li><strong>Opće pravilo tumačenja (čl. 31.):</strong> u dobroj vjeri, prema uobičajenom značenju izraza ugovora u njihovu kontekstu i u svjetlu njegova predmeta i svrhe. Kontekst čine tekst s preambulom i prilozima te sporazumi i isprave sklopljeni uz ugovor; uz njega se uzimaju kasniji sporazum o tumačenju, kasnija praksa stranaka i mjerodavna pravila međunarodnog prava.</li>
<li><strong>Dopunska sredstva (čl. 32.):</strong> pripremni radovi i okolnosti sklapanja, kad je smisao nejasan ili besmislen.</li>
</ul>

<h3>Ugovori i treće države</h3>
<p>Ugovor ne stvara ni obveze ni prava za treću državu bez njezina pristanka (čl. 34.). <strong>Obveza</strong> nastaje ako su je stranke htjele ugovorom ustanoviti i treća država je izrijekom prihvati u pisanom obliku (čl. 35.). <strong>Pravo</strong> nastaje ako su stranke htjele dati pravo trećoj državi (ili skupini država ili svima), a ona pristane; pristanak se pretpostavlja dok se ne pokaže suprotno (čl. 36.). Pravilo iz ugovora može obvezivati treću državu i kao običajno (čl. 38.).</p>

<h3>Izmjena ugovora</h3>
<p>Ugovor se može izmijeniti sporazumom stranaka; primjenjuju se pravila o sklapanju ugovora (čl. 39.).</p>

<h3>Ništavost ugovora</h3>
<table>
<thead><tr><th>Razlog</th><th>Članak</th><th>Kratko</th></tr></thead>
<tbody>
<tr><td>Povreda unutarnjeg prava o nadležnosti</td><td>46.</td><td>Država se može pozvati samo ako je povreda očita i odnosila se na unutarnje pravilo temeljne važnosti</td></tr>
<tr><td>Pogreška</td><td>48.</td><td>O činjenici ili stanju koje je bilo bitna osnova pristanka; ne vrijedi ako je država pogrešci pridonijela</td></tr>
<tr><td>Prijevara</td><td>49.</td><td>Država navedena na pristanak prijevarom druge države može se na nju pozvati</td></tr>
<tr><td>Podmićivanje predstavnika</td><td>50.</td><td>Pristanak ishođen korupcijom njezina predstavnika</td></tr>
<tr><td>Prisila nad predstavnikom</td><td>51.</td><td>Pristanak je bez pravnog učinka</td></tr>
<tr><td>Prisila nad državom prijetnjom ili uporabom sile</td><td>52.</td><td>Ugovor je ništav, ako je sklopljen kršenjem načela međunarodnog prava iz Povelje UN-a</td></tr>
<tr><td>Sukob s imperativnom normom (ius cogens)</td><td>53.</td><td>Ugovor je ništav ako je u trenutku sklapanja u sukobu s imperativnom normom općeg međunarodnog prava</td></tr>
</tbody>
</table>
<p><strong>Imperativna (kogentna) norma</strong> je norma koju je prihvatila i priznala čitava međunarodna zajednica država kao normu od koje nije dopušteno nikakvo odstupanje i koja se može izmijeniti samo novom normom općeg međunarodnog prava iste naravi (čl. 53.).</p>

<h3>Prestanak i suspenzija ugovora</h3>
<ul>
<li><strong>Prema odredbama ugovora ili suglasnošću svih stranaka</strong> (čl. 54. i 57.). Ugovor bez odredbe o prestanku može se otkazati samo ako je to bila namjera stranaka ili proizlazi iz naravi ugovora, uz otkazni rok od najmanje 12 mjeseci (čl. 56.).</li>
<li><strong>Bitna povreda (čl. 60.):</strong> kod dvostranog ugovora druga stranka može se pozvati na povredu kao razlog prestanka ili suspenzije u cijelosti ili djelomično. Kod mnogostranog: sve druge stranke jednoglasno, država posebno pogođena povredom te svaka stranka kad povreda bitno mijenja položaj svih stranaka. Bitna povreda je odricanje od ugovora koje konvencija ne dopušta ili povreda odredbe bitne za postizanje predmeta ili svrhe ugovora.</li>
<li><strong>Naknadna nemogućnost izvršenja (čl. 61.):</strong> trajan nestanak ili uništenje predmeta nužnog za izvršenje daje razlog za prestanak, privremena nemogućnost samo za suspenziju; ne može se pozvati stranka koja ju je izazvala.</li>
<li><strong>Temeljna promjena okolnosti, rebus sic stantibus (čl. 62.):</strong> promjena koju stranke nisu predvidjele, ako su okolnosti bile bitna osnova pristanka i promjena radikalno mijenja opseg obveza koje tek treba izvršiti. Ne može se pozvati za ugovor o granici niti stranka čija je povreda uzrokovala promjenu.</li>
<li><strong>Nova imperativna norma (čl. 64.):</strong> ugovor u sukobu s njom postaje ništav i prestaje (čl. 53.: sukob već pri sklapanju).</li>
</ul>

<h3>Registracija i objava</h3>
<p>Nakon stupanja na snagu ugovori se dostavljaju Tajništvu UN-a radi registracije ili pohrane i objave; imenovanje depozitara ujedno ga ovlašćuje da to učini (čl. 80. Konvencije). Čl. 102. Povelje UN-a: svaki ugovor članice UN-a mora se što prije registrirati u Tajništvu i objaviti; neregistrirani se ne može isticati pred organom UN-a.</p>

<h3>Jednostrani akti država</h3>
<p>Jednostrani akti nisu navedeni u čl. 38. Statuta Međunarodnog suda, ali imaju važnu ulogu u razvoju i dokazivanju prava (npr. proklamacije SAD-a iz 1945.).</p>
<ul>
<li><strong>Samostalni izvor prava</strong> (ustanovljuju prava i obveze država): obećanje, odreknuće i jednostrani akti kojima se stječu nova prava.</li>
<li><strong>Nisu samostalni izvor prava:</strong> priznanje, protest i notifikacija.</li>
</ul>

<h3>Na ispitu se pita…</h3>
<p>Pitanje „Ugovor po sadržaju" traži podjelu na ugovore-zakone (identična volja prema istom cilju, npr. zabrana genocida) i ugovore-pogodbe (različita volja prema istom cilju, npr. kupoprodaja). Uz to treba znati pristanak, rezerve te razloge ništavosti i prestanka.</p>`
    }
  },

  drzavaTemeljnaPrava: {
    id: "mpa06cat",
    name: "Država kao subjekt i temeljna prava država",
    icon: "fa-flag",
    color: "#7c3aed",
    flashcards: [
      {"id":"mpa06c01","question":"Što je subjekt međunarodnog prava i koje sposobnosti ima?","answer":"Nositelj prava i obveza koji djeluje izravno po međunarodnom pravu: ima pravnu i djelatnu sposobnost.","explanation":"Djelatna sposobnost: sklapanje ugovora, utjecaj na razvoj normi, isticanje zahtjeva i odgovornost za protupravna djela."},
      {"id":"mpa06c02","question":"Koji su subjekti međunarodnog prava uz države?","answer":"Međuvladine organizacije, priznati ustanici i područja s posebnim položajem (npr. Gdanjsk, Saar).","explanation":"Danas prevladava gledište da je krug subjekata širi od država; one su ipak glavni stvaratelji pravila."},
      {"id":"mpa06c03","question":"Kako se definira država kao subjekt međunarodnog prava?","answer":"Zajednica koja na određenom području djeluje kao najviša organizacija pravnog poretka i nije podložna nijednoj drugoj organizaciji.","explanation":"Arbitražna komisija: zajednica područja i stanovništva pod organiziranom političkom vlašću koja je čini suverenom."},
      {"id":"mpa06c04","question":"Koji su elementi postojanja države?","answer":"Kumulativno: stanovništvo, područje i organizacija vlasti neovisna o drugoj državi.","explanation":"Neki autori traže i sposobnost ulaska u odnose s drugim državama, priznanje i miroljubivost prema Povelji UN-a."},
      {"id":"mpa06c05","question":"Što je o nastanku i priznanju države rekla Arbitražna komisija za bivšu Jugoslaviju?","answer":"Postojanje ili nestanak države je pitanje činjenica, a učinci priznanja su deklaratorne naravi.","explanation":"Uskrata priznanja ne sprječava državu da postoji; nepriznata država ostaje izolirana u odnosima."},
      {"id":"mpa06c06","question":"Što vrijedi za državno područje kao element države?","answer":"Granice ne moraju biti konačno određene (Belgija 1830.–1839.); okupacija ne dovodi do nestanka države (Austrija, Čehoslovačka).","explanation":"Područje čine kopno s rijekama i jezerima, unutarnje more, teritorijalno more, arhipelaške vode i zračni prostor."},
      {"id":"mpa06c07","question":"Što je suverenost države?","answer":"Vrhovna vlast države na njezinu području koja isključuje vlast drugih država i nije podvrgnuta višoj vlasti.","explanation":"Prema vani se očituje kao neovisnost; okupacija i dobrovoljni prijenos ovlasti ne gase državnost."},
      {"id":"mpa06c08","question":"Po čemu se razlikuju originaran i derivativan nastanak države?","answer":"Originaran je nastanak na području bez ikakve državne vlasti (terra nullius), bez prethodnice i sukcesije; derivativan ima prethodnicu i slijednicu.","explanation":"Danas je originaran nastanak praktički nemoguć jer je cijeli kopneni prostor pod državnom vlašću."},
      {"id":"mpa06c09","question":"Koji su načini derivativnog nastanka države?","answer":"Ustup (cesija), prisajedinjenje, ujedinjenje, odvajanje (secesija), raspad (disolucija) i podjela (particija).","explanation":"Pri ujedinjenju i raspadu prethodnice nestaju; pri odvajanju prethodnica ostaje sa smanjenim područjem."},
      {"id":"mpa06c10","question":"Kojim se pravnim temeljima mogla stvoriti nova država (primjeri)?","answer":"Ugovorom (Vatikan), odlukom političkog organa UN-a (Izrael), ugovorom s kolonijalnom silom (Alžir), pravnim aktom (Indija i Pakistan).","explanation":"Alžir: Evianski sporazum s Francuskom; Indija i Pakistan: unutarnji akt britanskog parlamenta (Indian Independence Act)."},
      {"id":"mpa06c11","question":"Kako država prestaje postojati?","answer":"Nestankom elementa (područja ili stanovništva) ili prestankom državne vlasti: raspadom, ujedinjenjem, pripojenjem, osvajanjem, podjelom, aneksijom.","explanation":"Nestanak ne uzrokuje sama okupacija područja."},
      {"id":"mpa06c12","question":"Što je Deklaracija o načelima međunarodnog prava iz 1970. godine?","answer":"Deklaracija o prijateljskim odnosima i suradnji država u skladu s Poveljom UN-a (Deklaracija sedam načela), autentično tumačenje Povelje.","explanation":"Načela su formulirana kao načela općeg međunarodnog prava; temeljna prava države pripadaju joj činjenicom postojanja."},
      {"id":"mpa06c13","question":"Koja su sedam temeljnih načela Deklaracije iz 1970.?","answer":"Zabrana sile, mirno rješavanje sporova, neintervencija, suradnja, ravnopravnost i samoodređenje naroda, suverena jednakost, dobra vjera.","explanation":"Zadnje je načelo ispunjavanja preuzetih obveza u dobroj vjeri (pacta sunt servanda)."},
      {"id":"mpa06c14","question":"Što zabranjuje čl. 2. st. 4. Povelje UN-a?","answer":"Prijetnju silom ili uporabu sile protiv teritorijalne cjelovitosti i političke neovisnosti bilo koje države ili nespojivu s ciljevima UN-a.","explanation":"Zabrana nasilnih promjena granica; zahtjevi za promjenom granica nisu zabranjeni, ali se ostvaruju mirno i sporazumno (Helsinki 1975.)."},
      {"id":"mpa06c15","question":"Što je izuzetak od zabrane uporabe sile prema čl. 51. Povelje UN-a?","answer":"Neotuđivo pravo na individualnu ili kolektivnu samoobranu ako se dogodi oružani napad na člana UN-a, dok Vijeće sigurnosti ne poduzme potrebne mjere.","explanation":"Mjere samoobrane odmah se dojavljuju Vijeću sigurnosti i ne diraju u njegove ovlasti."},
      {"id":"mpa06c16","question":"Koji su uvjeti zakonite samoobrane (slučajevi Caroline i Nikaragva)?","answer":"Caroline (1837.): trenutna neotklonjiva opasnost bez izbora i vremena. Nikaragva (1986.): nužan i proporcionalan odgovor na napad.","explanation":"Prema presudi Međunarodnog suda, djelo mora poduzeti žrtva prethodnog napada."},
      {"id":"mpa06c17","question":"Što znači načelo mirnog rješavanja sporova i koje su vrste sredstava?","answer":"Države rješavaju sporove mirnim sredstvima po slobodnom izboru: diplomatska, institucionalizirana (istraga, mirenje) i ona s obvezujućom presudom (arbitraža, ICJ).","explanation":"Međunarodni spor je neslaganje o točki prava ili činjenice; propisuje ga čl. 2. st. 3. Povelje."},
      {"id":"mpa06c18","question":"Što je nedopuštena intervencija prema načelu neintervencije?","answer":"Diktatorsko miješanje u poslove unutarnje ili vanjske nadležnosti države bez njezina pristanka.","explanation":"Iznimka: kolektivne mjere Vijeća sigurnosti na temelju Glave VII Povelje (čl. 2. st. 7.)."},
      {"id":"mpa06c19","question":"Koja su tri stupa odgovornosti za zaštitu (RtoP)?","answer":"Država štiti stanovništvo; međunarodna zajednica pomaže državi; ako država ne štiti, zajednica poduzima kolektivne mjere prema Povelji.","explanation":"Štiti se od genocida, ratnih zločina, zločina protiv čovječnosti i etničkog čišćenja; izvješće glavnog tajnika iz 2009."},
      {"id":"mpa06c20","question":"Što je Istočnotimorska presuda Međunarodnog suda (1995.) utvrdila o samoodređenju?","answer":"Načelo samoodređenja naroda ima domašaj erga omnes.","explanation":"Narodi slobodno određuju politički status: suverena država, udruživanje s drugom državom ili drugi oblik."},
      {"id":"mpa06c21","question":"Što uključuje načelo suverene jednakosti država?","answer":"Pravnu jednakost, uživanje prava suverenosti i obvezu poštivanja suverenosti drugih; jednaka prava i obveze bez obzira na razlike.","explanation":"Primjeri: abecedno glasovanje na konferencijama, službeni jezici obiju stranaka dvostranog ugovora; iznimka veto stalnih članica Vijeća."},
      {"id":"mpa06c22","question":"Što je načelo ispunjavanja obveza u dobroj vjeri i koja je iznimka?","answer":"Slobodno preuzete obveze moraju se izvršavati u dobroj vjeri (pacta sunt servanda); u sukobu prevladavaju obveze iz Povelje (čl. 103.).","explanation":"Čl. 2. st. 2. Povelje: članovi savjesno ispunjavaju obveze preuzete Poveljom."}
    ],
    quiz: [
      {"id":"mpa06q01","question":"Koji su kumulativni elementi države?","options":["Stanovništvo, područje i priznanje većine drugih država u međunarodnoj zajednici","Područje, vlast i članstvo u Ujedinjenim narodima te u regionalnoj organizaciji","Stanovništvo, područje i organizacija vlasti neovisna o drugoj državi","Stanovništvo, vlast i vlastita oružana sila na cijelom području države"],"correct":2},
      {"id":"mpa06q02","question":"Što o učinku priznanja države tvrdi Arbitražna komisija za bivšu Jugoslaviju?","options":["Učinci priznanja su deklaratorni, a postojanje države je pitanje činjenica","Učinci priznanja su konstitutivni, država postoji tek priznanjem većine država","Država postoji tek ako ju je primila Opća skupština UN-a","Priznanje je pravno irelevantno i bez ikakvih političkih posljedica"],"correct":0},
      {"id":"mpa06q03","question":"Kad država nastaje originarno?","options":["Odvajanjem dijela područja već postojeće države uz njezin pristanak","Ujedinjenjem dviju ili više država prethodnica u jednu novu državu","Na području na kojem prije toga nije bilo nikakve državne vlasti","Raspadom države prethodnice na više novih država slijednica"],"correct":2},
      {"id":"mpa06q04","question":"Koja je država nastala odlukom Opće skupštine UN-a?","options":["Alžir","Izrael","Vatikan","Indija"],"correct":1},
      {"id":"mpa06q05","question":"Što NE dovodi do nestanka države?","options":["Okupacija državnog područja","Raspad države na više novih država","Ujedinjenje s drugom državom u novu državu","Prijelaz područja pod suverenost države slijednice"],"correct":0},
      {"id":"mpa06q06","question":"Koje NIJE među sedam temeljnih načela Deklaracije iz 1970.?","options":["Načelo neintervencije","Načelo suverene jednakosti država","Načelo ispunjavanja obveza u dobroj vjeri","Načelo kolektivne obrane"],"correct":3},
      {"id":"mpa06q07","question":"Što zabranjuje čl. 2. st. 4. Povelje UN-a?","options":["Miješanje u unutarnju nadležnost drugih država članica UN-a bez ikakve prisile i pritiska","Prijetnju silom i uporabu sile protiv cjelovitosti i neovisnosti država","Ratovanje bez prethodne objave rata drugoj državi članici međunarodne organizacije","Uporabu sile bez prethodnog odobrenja Opće skupštine UN-a i Vijeća sigurnosti UN-a"],"correct":1},
      {"id":"mpa06q08","question":"Do kada traje pravo na samoobranu prema čl. 51. Povelje UN-a?","options":["Dok Opća skupština UN-a ne donese rezoluciju o samom oružanom napadu","Dok napadnuta država ne zatraži pomoć od svih svojih saveznika","Dok Međunarodni sud ne presudi o zakonitosti i posljedicama tog napada","Dok Vijeće sigurnosti ne poduzme mjere potrebne za mir i sigurnost"],"correct":3},
      {"id":"mpa06q09","question":"Što je prema slučaju Caroline (1837.) uvjet opravdane samoobrane?","options":["Trenutna i neotklonjiva opasnost, bez izbora i vremena za razmišljanje","Prethodna pisana obavijest napadaču o namjeri obrane i njezinoj naravi","Suglasnost međunarodne organizacije kojoj je država koja se brani članica","Postojanje ratnog stanja između država koje su ušle u oružani sukob"],"correct":0},
      {"id":"mpa06q10","question":"Koje od sredstava mirnog rješavanja sporova dovodi do obvezujuće presude?","options":["Mirenje (koncilijacija)","Dobre usluge","Arbitraža","Istraga (anketa)"],"correct":2},
      {"id":"mpa06q11","question":"Što je prvi stup odgovornosti za zaštitu (RtoP)?","options":["Odgovornost međunarodne zajednice da pomaže državama u zaštiti njihovih stanovnika od zločina","Primarna odgovornost države da zaštiti stanovništvo od genocida i ratnih zločina","Odgovornost međunarodne zajednice da poduzme kolektivne mjere prema Povelji UN-a","Odgovornost Vijeća sigurnosti da unaprijed odobri svaku vojnu intervenciju u svijetu"],"correct":1},
      {"id":"mpa06q12","question":"Što je Međunarodni sud utvrdio u presudi o Istočnom Timoru (1995.)?","options":["Samoodređenje naroda ima domašaj erga omnes","Samoodređenje je samo preporuka bez obvezujućeg učinka","Samoodređenje vrijedi samo među strankama spora","Samoodređenje uvijek ima prednost pred teritorijalnom cjelovitošću"],"correct":0},
      {"id":"mpa06q13","question":"Što prema čl. 103. Povelje UN-a prevladava u sukobu obveza?","options":["Obveze iz kasnije sklopljenog ugovora","Obveze iz ugovora koji štiti više država","Obveze iz Statuta Međunarodnog suda","Obveze iz Povelje UN-a"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpa06f01","sentence":"Elementi države su stanovništvo, područje i organizirana državna _______ neovisna o drugoj državi.","answer":"vlast","hint":"Treći element države"},
      {"id":"mpa06f02","sentence":"Država koja nastaje na području bez ikakve državne vlasti, tzv. terra nullius, nastaje _______, bez prethodnice i sukcesije.","answer":"originarno","hint":"Suprotno od derivativnog nastanka"},
      {"id":"mpa06f03","sentence":"Kad nova država nastane na dijelu područja postojeće države, a prethodnica nastavlja postojati sa smanjenim područjem, riječ je o _______.","answer":"secesiji","hint":"Imenica u lokativu, stranog podrijetla; jedan od načina derivativnog nastanka"},
      {"id":"mpa06f04","sentence":"Deklaracija o načelima međunarodnog prava iz 1970. godine naziva se i Deklaracija _______ načela.","answer":"sedam","hint":"Broj načela, pisan riječju"},
      {"id":"mpa06f05","sentence":"Prema čl. 2. st. 4. Povelje UN-a članovi se uzdržavaju od prijetnje silom ili _______ sile.","answer":"uporabe","hint":"Genitiv imenice; ono što se zabranjuje uz prijetnju"},
      {"id":"mpa06f06","sentence":"Mjere poduzete u samoobrani prema čl. 51. Povelje odmah se dojavljuju _______ sigurnosti.","answer":"Vijeću","hint":"Organ UN-a u dativu"},
      {"id":"mpa06f07","sentence":"Zabrana sile zabranjuje nasilne promjene granica, ali ne i _______ za promjenama.","answer":"zahtjeve","hint":"Što države smiju iznijeti mirnim putem"},
      {"id":"mpa06f08","sentence":"Vojna intervencija u okviru koncepta zaštite mora biti opravdana, proporcionalna, adekvatno vođena i _______ sredstvo.","answer":"posljednje","hint":"Kad su iscrpljena sva ostala sredstva"}
    ],
    learn: {
      id: "mpa06lrn",
      title: "Država kao subjekt i temeljna prava država",
      content: `<h3>Subjekti međunarodnog prava</h3>
<p><strong>Subjekti međunarodnog prava</strong> su nositelji prava i obveza koji djeluju izravno po pravilima međunarodnog prava i izravno su podvrgnuti tom poretku. Svaki subjekt ima:</p>
<ul>
<li><strong>pravnu sposobnost</strong> (nositelj je prava i obveza);</li>
<li><strong>djelatnu sposobnost</strong>: sklapa međunarodne ugovore, utječe na razvoj normi, ističe zahtjeve prema drugim subjektima i odgovara za protupravna djela.</li>
</ul>
<p>U 19. stoljeću prevladavalo je gledište da je država jedini subjekt. Danas se krug subjekata širi: uz države to su <strong>međuvladine organizacije</strong>, <strong>priznati ustanici</strong> (privremeni subjekti koji se bore za državnost ili vlast) i područja s posebnim položajem (Gdanjsk, Saar). Država je ipak glavni stvaratelj pravila. Njezina se suverenost povezuje s potrebama međunarodne zajednice kao cjeline: očuvanje mira i sigurnosti, dostojanstvo čovjeka, zaštita okoliša. U nekim ugovorima spominje se zaštita interesa čovječanstva i zajednička baština (Zona prema Konvenciji UN-a o pravu mora iz 1982., svemir prema Ugovoru o svemiru iz 1967.).</p>

<h3>Pojam države i njezini elementi</h3>
<p><strong>Država</strong> je zajednica koja na određenom području djeluje u obliku najviše organizacije pravnog poretka i pritom nije podložna nijednoj drugoj organizaciji. Prema Arbitražnoj komisiji za bivšu Jugoslaviju država je zajednica koja se sastoji od područja i stanovništva, podvrgnutih organiziranoj političkoj vlasti koja državu čini suverenom.</p>
<p>Elementi postojanja države (<strong>kumulativno</strong>):</p>
<ol>
<li><strong>stanovništvo</strong>,</li>
<li><strong>područje</strong>,</li>
<li><strong>organizacija vlasti neovisna o drugoj državi</strong>.</li>
</ol>
<p>Neki autori i izvori dodaju: sposobnost ulaska u odnose s drugim državama, priznanje drugih država te (uz Povelju UN-a) miroljubivost, prihvaćanje obveza iz Povelje i sposobnost i volju da ih država izvršava. Prema Arbitražnoj komisiji postojanje ili nestanak države je <strong>pitanje činjenica</strong>, a učinci priznanja su <strong>deklaratorne</strong> naravi. Uskrata priznanja ne sprječava državu da postoji, ali nepriznata država je izolirana u dvostranim i mnogostranim odnosima.</p>
<h4>Područje</h4>
<p><strong>Državno područje</strong> su granice unutar kojih tijela vlasti vrše nadležnost: kopno (uključujući rijeke i jezera), more (unutarnje morske vode, teritorijalno more, arhipelaške vode) i zračni prostor iznad kopna i mora, do krajnje granice teritorijalnog mora. Gubitak područja dovodi do nestanka države, ali okupacija ne (Austrija, Čehoslovačka). Granice ne moraju biti konačno određene (Belgija 1830.–1839.).</p>
<h4>Stanovništvo</h4>
<p>Stanovništvo je zajednica ljudi na području države, državljani i stranci. Uvjete stjecanja državljanstva određuje sama država. Broj stanovnika nije važan: od Indije i Kine s više od milijardu stanovnika do Tuvalua i Naurua s oko 10.000.</p>
<h4>Vlast i suverenost</h4>
<p><strong>Suverenost</strong> je vrhovna vlast države na određenom prostoru koja isključuje vlast drugih država i nije podvrgnuta nikakvoj višoj vlasti; prema vani se očituje kao neovisnost. Sve su države pravno jednake. Neovisnost vlasti ne gubi se okupacijom ni dobrovoljnim prijenosom ovlasti.</p>

<h3>Nastanak i nestanak države</h3>
<table>
<thead><tr><th>Način</th><th>Obilježje</th></tr></thead>
<tbody>
<tr><td>Originaran</td><td>Država nastaje na području bez ikakve druge državne vlasti (<em>terra nullius</em>); nema prethodnice ni sukcesije</td></tr>
<tr><td>Derivativan</td><td>Postoje država prethodnica i država slijednica: ustup (cesija), prisajedinjenje, ujedinjenje, odvajanje (secesija), raspad (disolucija), podjela (particija)</td></tr>
</tbody>
</table>
<p>Nova država može nastati:</p>
<ul>
<li><strong>međunarodnim ugovorom</strong> (Država Vatikanskog grada);</li>
<li><strong>odlukom političkog organa UN-a</strong> (Izrael: rezolucija Opće skupštine);</li>
<li><strong>ugovorom kolonijalne sile i oslobodilačkog pokreta</strong> (Alžir: Evianski sporazum s Francuskom; mnoge države u dekolonizaciji);</li>
<li><strong>pravnim aktom</strong> (Indija i Pakistan: Indian Independence Act britanskog parlamenta; Češka i Slovačka).</li>
</ul>
<p>Država <strong>nestaje</strong> kad nestane neki element (područje ili stanovništvo), kad područje pređe pod suverenost države slijednice ili kad prestane državna vlast (raspad, ujedinjenje, pripojenje, osvajanje, podjela, aneksija).</p>

<h3>Temeljna prava i obveze država; Deklaracija sedam načela</h3>
<p>Temeljna prava i obveze pripadaju državi činjenicom postojanja (proizvod škole prirodnog prava, preko Lige naroda do UN-a). Moderno pravo posebno naglašava teritorijalnu cjelovitost i neovisnost. Izvor je <strong>Deklaracija o načelima međunarodnog prava o prijateljskim odnosima i suradnji između država u skladu s Poveljom UN-a (1970.)</strong>, Deklaracija sedam načela, autentično tumačenje Povelje UN-a. Sva su načela formulirana kao načela općeg međunarodnog prava.</p>
<ol>
<li>načelo zabrane sile;</li>
<li>načelo mirnog rješavanja sporova;</li>
<li>načelo neintervencije;</li>
<li>obveza država da međusobno surađuju u skladu s Poveljom;</li>
<li>načelo ravnopravnosti i samoodređenja naroda;</li>
<li>načelo suverene jednakosti država;</li>
<li>načelo ispunjavanja preuzetih obveza u dobroj vjeri.</li>
</ol>

<h3>1) Zabrana sile i samoobrana</h3>
<p>U Ligi naroda rat nije bio zabranjen, ali je bio uvjetovan postupkom mirnog rješavanja spora. <strong>Briand-Kelloggov pakt (1928.)</strong> osudio je pribjegavanje ratu i odrekao ga se, uz obvezu mirnog rješavanja sporova. Povelja UN-a, čl. 2. st. 4.: članovi se u međusobnim odnosima uzdržavaju od <strong>prijetnje silom ili uporabe sile</strong> uperene protiv teritorijalne cjelovitosti i političke neovisnosti bilo koje države ili na bilo koji način nespojive s ciljevima UN-a.</p>
<p>Deklaracija 1970.: prijetnja silom i uporaba sile kršenje su međunarodnog prava i Povelje; zabranjen je agresivni rat. Zabrana sile nije jamstvo teritorijalne cjelovitosti, ali zabranjuje <strong>nasilne</strong> promjene granica, a ne i zahtjeve za promjenama. Helsinški završni akt (1975.): sudionice smatraju nepovredivim sve svoje granice i granice svih europskih država; granice se mogu mijenjati u skladu s međunarodnim pravom, sporazumno i mirnim sredstvima.</p>
<h4>Samoobrana (čl. 51. Povelje)</h4>
<p>Ništa u Povelji ne dira <strong>neotuđivo pravo na individualnu ili kolektivnu samoobranu</strong> ako se dogodi oružani napad na člana UN-a, <strong>dok Vijeće sigurnosti ne poduzme mjere potrebne</strong> za održavanje mira i sigurnosti. Mjere samoobrane odmah se dojavljuju Vijeću sigurnosti i ne diraju u njegove ovlasti.</p>
<ul>
<li><strong>Caroline (1837.):</strong> samoobrana je opravdana kad je opasnost trenutna i neotklonjiva, nema izbora sredstava ni vremena za razmišljanje.</li>
<li><strong>Nikaragva (Međunarodni sud, 1986.):</strong> djelo mora biti nužan i proporcionalan odgovor na prethodno počinjen napad i mora ga poduzeti žrtva napada.</li>
</ul>

<h3>2) Mirno rješavanje sporova</h3>
<p><strong>Međunarodni spor</strong> je neslaganje o nekoj točki prava ili činjenice. Države slobodno biraju sredstvo. Povelja (čl. 2. st. 3.): članovi rješavaju sporove mirnim sredstvima tako da ne ugroze mir, sigurnost i pravdu.</p>
<table>
<thead><tr><th>Skupina</th><th>Sredstva</th></tr></thead>
<tbody>
<tr><td>Diplomatska</td><td>Izravni pregovori, dobre usluge, posredovanje (medijacija) trećih</td></tr>
<tr><td>Institucionalizirana</td><td>Istraga (anketa), mirenje (koncilijacija)</td></tr>
<tr><td>Obvezujuća presuda</td><td>Arbitraža, Međunarodni sud (ICJ)</td></tr>
</tbody>
</table>

<h3>3) Neintervencija i odgovornost za zaštitu</h3>
<p>Načelo neintervencije temelji se na poštivanju teritorijalne suverenosti i blisko je zabrani sile. <strong>Nedopuštena intervencija</strong> je diktatorsko miješanje u poslove unutarnje ili vanjske nadležnosti države bez njezina pristanka. Unutarnja nadležnost je pravo izbora unutarnjeg sustava, vanjska pravo djelovanja u međunarodnoj zajednici. Povelja (čl. 2. st. 7.) ne dopušta UN-u miješanje u stvari unutarnje nadležnosti, ali to ne dira kolektivne mjere Glave VII (prijetnja miru, narušenje mira, agresija).</p>
<p>Pitanje <strong>humanitarnih intervencija</strong> (Grotius: borba za tuđe podanike opravdana je radi spašavanja od zločina njihovih vladara). Uvjeti: teška kršenja ljudskih prava, prethodna neuspješna diplomatska sredstva, proporcionalnost sile, prestanak čim je rezultat ostvaren. Čl. 56. Povelje obvezuje članice na zajedničko i pojedinačno djelovanje s UN-om radi ciljeva iz čl. 55. (ljudska prava i temeljne slobode), no to treba pomiriti sa zabranom sile.</p>
<h4>Odgovornost za zaštitu (RtoP)</h4>
<p>Koncept potječe iz izvješća Međunarodne komisije za intervenciju i državni suverenitet (2001.): <em>prevencija</em>, <em>reakcija</em> (uključujući vojnu intervenciju u ekstremnim slučajevima, kao najspornijim dijelom) i <em>rekonstrukcija</em>. Vojna intervencija mora biti opravdana, proporcionalna, <strong>posljednje sredstvo</strong> (prekida se čim je rezultat ostvaren) i adekvatno vođena. Najvažniji dokument je Završni dokument Svjetskog summita (2005.), prihvaćen od oko 190 država. Tri stupa (izvješće glavnog tajnika, 2009.):</p>
<ol>
<li>države imaju primarnu odgovornost zaštititi stanovništvo od genocida, ratnih zločina, zločina protiv čovječnosti i etničkog čišćenja;</li>
<li>međunarodna zajednica potiče i pomaže države u ostvarenju te odgovornosti;</li>
<li>zajednica koristi diplomatska, humanitarna i druga sredstva, a ako država ne štiti stanovništvo, poduzima kolektivne mjere u skladu s Poveljom.</li>
</ol>

<h3>4) Suradnja, samoodređenje, jednakost, dobra vjera</h3>
<ul>
<li><strong>Suradnja:</strong> poželjna suradnja radi mira, ekonomske stabilnosti i općeg blagostanja; izuzetak je pravo države da sama uređuje odnose s drugima (priznanje, diplomatski odnosi) i rezolucije Vijeća sigurnosti prema Glavi VII.</li>
<li><strong>Samoodređenje:</strong> narodi imaju pravo slobodno odrediti politički status (neovisna država, slobodno udruživanje s drugom državom...). Pretpostavka je za ljudska prava, ali je u napetosti s teritorijalnom cjelovitošću postojećih država. Povelja ga spominje u čl. 1. st. 2. i čl. 55. Presuda o Istočnom Timoru (ICJ, 1995.): načelo ima domašaj <em>erga omnes</em>.</li>
<li><strong>Suverena jednakost</strong> (čl. 2. st. 1. Povelje): pravna jednakost, uživanje prava suverenosti i poštivanje suverenosti drugih; jednaka prava i obveze bez obzira na gospodarske, socijalne i političke razlike. Primjeri: abecedno ili poimenično glasovanje na konferencijama, službeni jezici obiju stranaka u dvostranim ugovorima; u UN-u je pitanje veto pet stalnih članica Vijeća sigurnosti.</li>
<li><strong>Dobra vjera:</strong> slobodno preuzete obveze moraju se izvršavati (<em>pacta sunt servanda</em>; čl. 2. st. 2. Povelje). Izuzetak, čl. 103. Povelje: u sukobu obveza prema Povelji i drugom sporazumu prevladavaju obveze iz Povelje.</li>
</ul>

<h3>Na ispitu se pita…</h3>
<p>Pitanje „Zašto je država subjekt i tko je subjekt u međunarodnom pravu" traži pravnu i djelatnu sposobnost, tri elementa države i popis drugih subjekata. Uz to ispituju se nastanak države, deklaratorno priznanje i sedam načela.</p>`
    }
  },

  sukcesijaDrzava: {
    id: "mpa07cat",
    name: "Sukcesija država",
    icon: "fa-right-left",
    color: "#047857",
    flashcards: [
      {"id":"mpa07c01","question":"Što je sukcesija država?","answer":"Zamjena jedne države drugom glede odgovornosti za međunarodne odnose nekog područja, nastala teritorijalnom promjenom.","explanation":"Na takvo se stanje primjenjuju sva postojeća pravila međunarodnog prava."},
      {"id":"mpa07c02","question":"Koje su dvije bečke konvencije o sukcesiji država?","answer":"Konvencija o sukcesiji glede međunarodnih ugovora (1978.) i glede državne imovine, arhiva i dugova (1983.).","explanation":"Prva uređuje ugovore, druga imovinu, arhive i dugove."},
      {"id":"mpa07c03","question":"Koji su glavni tipovi sukcesije država?","answer":"Ustup, prisajedinjenje, ujedinjenje, odvajanje (secesija), raspad (disolucija) i podjela (particija).","explanation":"Razlikuju se po tome nestaje li prethodnica i nastaje li nova država."},
      {"id":"mpa07c04","question":"Što je ustup (cesija) kao tip sukcesije?","answer":"Dio područja prelazi s jedne države na drugu; ne nestaje nijedna država niti nastaje nova.","explanation":"Mijenjaju se samo granice dviju postojećih država."},
      {"id":"mpa07c05","question":"Po čemu se prisajedinjenje (asimilacija) razlikuje od ujedinjenja?","answer":"Kod prisajedinjenja prethodnica nestaje a slijednica širi područje; kod ujedinjenja nestaju prethodnice i nastaje nova država.","explanation":"Kod ujedinjenja ni jedna od prethodnih država ne nastavlja postojati."},
      {"id":"mpa07c06","question":"Što je odvajanje (secesija)?","answer":"Na dijelu područja nastaje nova država, a prethodnica nastavlja postojati na umanjenom području.","explanation":"Primjeri iz skripte: Bangladeš od Pakistana, Singapur od Malezijske Federacije, Južni Sudan."},
      {"id":"mpa07c07","question":"Što je raspad (disolucija) države?","answer":"Prethodnica prestaje postojati, a sve su slijednice nove države.","explanation":"Za razliku od odvajanja, nema države koja nastavlja kontinuitet prethodnice."},
      {"id":"mpa07c08","question":"Što je podjela (particija)?","answer":"Država se razdijeli između susjeda i prestaje postojati.","explanation":"Njezino područje pripada susjednim državama, ne nastaje nova država."},
      {"id":"mpa07c09","question":"Koja se pitanja uređuju pri sukcesiji država?","answer":"Područje, državljanstvo, dugovi, arhivi, mirovine, imovina, članstva u organizacijama i sudjelovanje u ugovorima.","explanation":"Većina se rješava sporazumom slijednica, uz pravila običajnog prava i konvencija."},
      {"id":"mpa07c10","question":"Što se događa s područjem i granicama kod sukcesije?","answer":"Slijednica stječe područje koje je držala prethodnica; sukcesija ne utječe na granice (uti possidetis).","explanation":"Načelo uti possidetis čuva postojeće granice, npr. unutarnje granice kao nove državne."},
      {"id":"mpa07c11","question":"Kako se uređuje državljanstvo iza sukcesije?","answer":"Državljani prethodnice u pravilu stječu državljanstvo nove države; ne smiju nastati osobe bez državljanstva.","explanation":"Slijednice slobodno uređuju državljanstvo svojim zakonima; ako prethodnica postoji, može se dati pravo opcije."},
      {"id":"mpa07c12","question":"Što je s mirovinama i privatnim vlasništvom kod sukcesije?","answer":"Pravo na mirovinu stečeno u prethodnici zadržava se u slijednici; privatno vlasništvo nije predmet sukcesije.","explanation":"Privatno vlasništvo ne podliježe podjeli među slijednicama."},
      {"id":"mpa07c13","question":"Što se događa s nepokretnom državnom imovinom prethodnice?","answer":"Ostaje slijednici na čijem se području nalazi; ona izvan tog područja dijeli se sporazumno po pravičnom ključu.","explanation":"Kod neravnomjerne raspoređenosti (npr. vojarne) moguće su pravične kompenzacije."},
      {"id":"mpa07c14","question":"Što se događa s pokretnom državnom imovinom prethodnice?","answer":"Ona vezana uz djelovanje na području slijednice ostaje tamo; ostala se dijeli sporazumno po ad hoc ključu.","explanation":"Uz mogućnost pravičnih kompenzacija."},
      {"id":"mpa07c15","question":"Što je alocirani, a što nealocirani državni dug?","answer":"Alocirani je dug utrošen na području slijednice (prelazi na nju); nealocirani se dijeli po ključu pravične razmjere.","explanation":"Nealocirani je npr. kredit za održavanje monetarne stabilnosti ili zajedničkih troškova."},
      {"id":"mpa07c16","question":"Kako se dijele državni arhivi prethodnice?","answer":"Potrebni za upravljanje područjem predaju se u kopijama; oni koji se izravno odnose na područje u originalima.","explanation":"Ostali se dijele po ključu pravedne raspodjele; svi arhivi ostaju otvoreni slijednicama."},
      {"id":"mpa07c17","question":"Koje je osnovno pravilo o ugovorima ako identitet prethodnice nije doveden u pitanje?","answer":"Država ostaje strankom svih ugovora i članicom međunarodnih organizacija.","explanation":"Isto vrijedi kad je kontinuitet nove države općenito priznat."},
      {"id":"mpa07c18","question":"Na što sukcesija NE utječe glede ugovora?","answer":"Na granicu ustanovljenu ugovorom, prava i obveze o režimu granica te druge teritorijalne (objektivne) režime.","explanation":"Načelo „promjenjivosti teritorijalnih granica“ vrijedi za cesiju i odvajanje."},
      {"id":"mpa07c19","question":"Što je s dvostranim, a što s mnogostranim ugovorima pri sukcesiji?","answer":"Dvostrani se privremeno primjenjuju do novog dogovora; otvoreni mnogostrani u pravilu na slijednice, zatvoreni traže pristupanje.","explanation":"U praksi je sporno je li za otvorene potrebna notifikacija o sukcesiji; za opće konvencije dovoljna je."},
      {"id":"mpa07c20","question":"Kako je riješena sukcesija u članstvu međunarodnih organizacija?","answer":"Nema općeg pravila; ako je identitet prethodnice nedirnut, ona ostaje članica, inače odlučuje volja većine članica.","explanation":"Primjer iz skripte: Rusija i mjesto u Vijeću sigurnosti UN-a."}
    ],
    quiz: [
      {"id":"mpa07q01","question":"Kod kojeg tipa sukcesije prethodnica prestaje postojati, a sve su slijednice nove države?","options":["Raspad (disolucija)","Odvajanje (secesija)","Ustup (cesija)","Prisajedinjenje (asimilacija)"],"correct":0},
      {"id":"mpa07q02","question":"Prema skripti, Kosovo se odvojilo od Srbije. O kojem je tipu sukcesije riječ?","options":["Raspad","Ujedinjenje","Podjela","Odvajanje"],"correct":3},
      {"id":"mpa07q03","question":"Od koje je države odvajanjem nastao Bangladeš?","options":["Od Pakistana","Od Malezijske Federacije","Od Sudana","Od Srbije"],"correct":0},
      {"id":"mpa07q04","question":"Što se događa s dugom koji je podignut i utrošen na području slijednice?","options":["Dijeli se među svim slijednicama po ključu","Prelazi na slijednicu kao alocirani dug","Ostaje isključivo na teret prethodnice","Prelazi na treće države, vjerovnice duga"],"correct":1},
      {"id":"mpa07q05","question":"Kako se dijeli nealocirani opći dug, npr. kredit za monetarnu stabilnost?","options":["Prema broju stanovnika sjedišta","Prema volji vjerovnika države","Po ključu pravične razmjere","Cijeli prelazi na najveću slijednicu"],"correct":2},
      {"id":"mpa07q06","question":"Što je s privatnim vlasništvom kod sukcesije država?","options":["Nije predmet sukcesije i ne dijeli se","Dijeli se po ključu pravične raspodjele","Prelazi na državu slijednicu","Podliježe nacionalizaciji u korist svih"],"correct":0},
      {"id":"mpa07q07","question":"Kako se postupa s arhivima koji se izravno odnose na područje slijednice?","options":["Predaju se u kopijama","Dijele se po ad hoc ključu","Ostaju prethodnici u originalu","Predaju se u originalima"],"correct":3},
      {"id":"mpa07q08","question":"Što vrijedi za državljanstvo iza sukcesije?","options":["Slijednica ga smije uskratiti svim osobama","Obvezno nastaje dvostruko državljanstvo ljudi","Svatko ostaje državljanin same prethodnice","Ne smiju nastati osobe bez državljanstva"],"correct":3},
      {"id":"mpa07q09","question":"Koja je posljedica sukcesije za dvostrane ugovore prethodnice?","options":["Prestaju vrijediti automatski danom sukcesije","Privremeno se primjenjuju do novog dogovora","Postaju mnogostrani ugovori svih slijednica","Prelaze samo na prvu nastalu slijednicu"],"correct":1},
      {"id":"mpa07q10","question":"Što trebaju učiniti nove države da bi postale strankama zatvorenih mnogostranih konvencija?","options":["Provesti postupak pristupanja","Samo dati izjavu o sukcesiji","Ništa, postaju stranke ipso facto","Zatražiti odluku Opće skupštine"],"correct":0},
      {"id":"mpa07q11","question":"Tko odlučuje o sukcesiji u članstvu međunarodne organizacije ako je identitet prethodnice doveden u pitanje?","options":["Međunarodni sud u Haagu","Politička volja većine članica","Bečka konvencija iz 1978.","Sama država slijednica pojedinačno"],"correct":1},
      {"id":"mpa07q12","question":"Koje načelo čuva postojeće granice pri sukcesiji?","options":["Pacta sunt servanda","Rebus sic stantibus","Uti possidetis","Ex iniuria ius non oritur"],"correct":2}
    ],
    fillBlanks: [
      {"id":"mpa07f01","sentence":"Kod odvajanja prethodnica nastavlja postojati, ali na _______ području.","answer":"umanjenom","hint":"Područje joj više nije isto."},
      {"id":"mpa07f02","sentence":"Dug koji je u cijelosti utrošen na području slijednice naziva se _______ dug.","answer":"alocirani","hint":"Pridjev; dug koji se može pripisati točno jednoj slijednici."},
      {"id":"mpa07f03","sentence":"Nepokretna državna imovina ostaje slijednici na čijem se području _______.","answer":"nalazi","hint":"Odlučuje položaj imovine."},
      {"id":"mpa07f04","sentence":"Bečka konvencija o sukcesiji država glede državne imovine, arhiva i dugova donesena je 1983., a ona glede ugovora _______.","answer":"1978","hint":"Godina iz sedamdesetih godina 20. stoljeća."},
      {"id":"mpa07f05","sentence":"Privatno vlasništvo nije predmet sukcesije i ne podliježe _______.","answer":"podjeli","hint":"Ne dijeli se među slijednicama."},
      {"id":"mpa07f06","sentence":"Prema skripti, rješenje sukcesije u članstvu međunarodnih organizacija ovisi o političkoj volji _______ članica.","answer":"većine","hint":"Glasuje se, ne odlučuje svaka zasebno."},
      {"id":"mpa07f07","sentence":"Državne arhive koji su potrebni za redovito upravljanje područjem slijednice predaju se u _______.","answer":"kopijama","hint":"Original ostaje drugdje."}
    ],
    learn: {
      id: "mpa07lrn",
      title: "Sukcesija država",
      content: `<h3>Pojam sukcesije država</h3>
<p><strong>Sukcesija država</strong> je stanje ili novo stanje nastalo teritorijalnim promjenama, na koje se primjenjuju sva postojeća pravila međunarodnog prava. Svodi se na <strong>zamjenu jedne države drugom glede odgovornosti za međunarodne odnose nekog područja</strong>. Država koja je prije bila odgovorna za područje je <em>prethodnica</em>, a ona koja je preuzela tu odgovornost <em>slijednica</em>.</p>
<p>Pravila su uglavnom običajna, a djelomično ih je kodificirala:</p>
<ul>
<li>Bečka konvencija o sukcesiji država glede međunarodnih ugovora (1978.),</li>
<li>Bečka konvencija o sukcesiji država glede državne imovine, arhiva i dugova (1983.).</li>
</ul>
<h3>Glavni tipovi sukcesije</h3>
<table><thead><tr><th>Tip</th><th>Što se događa</th></tr></thead><tbody>
<tr><td><strong>Ustup (cesija)</strong></td><td>Nema nestanka države ni nastanka nove; dio područja prelazi s jedne države na drugu.</td></tr>
<tr><td><strong>Prisajedinjenje (asimilacija)</strong></td><td>Prethodnica nestaje, slijednica širi svoje područje.</td></tr>
<tr><td><strong>Ujedinjenje</strong></td><td>Prethodnice nestaju, nastaje nova država.</td></tr>
<tr><td><strong>Odvajanje (secesija)</strong></td><td>Nastaju nove države, a prethodnica nastavlja postojati i umanjuje svoje područje.</td></tr>
<tr><td><strong>Raspad (disolucija)</strong></td><td>Prethodnica prestaje postojati, sve su slijednice nove države.</td></tr>
<tr><td><strong>Podjela (particija)</strong></td><td>Država se razdijeli između susjeda.</td></tr>
</tbody></table>
<p>Razlika odvajanja i raspada je presudna: kod <strong>odvajanja</strong> (djelomična sukcesija) postoji država koja nastavlja kontinuitet prethodnice, kod <strong>raspada</strong> ne postoji. Primjeri odvajanja iz skripte su odvajanje Bangladeša od Pakistana, Singapura od Malezijske Federacije te Južnog Sudana od Sudana. <strong>Kosovo se odvojilo od Srbije</strong>, što je također odvajanje (secesija).</p>
<h3>Pitanja koja se uređuju pri sukcesiji</h3>
<ul>
<li>područje,</li>
<li>državljanstvo,</li>
<li>dugovi,</li>
<li>arhivi,</li>
<li>mirovine,</li>
<li>imovina,</li>
<li>članstva u međunarodnim organizacijama,</li>
<li>sudjelovanje u međunarodnim ugovorima.</li>
</ul>
<h3>Područje</h3>
<p>Slijednica stječe područje koje je držala prethodnica. Sukcesija <strong>ne utječe na granice</strong>, a primjenjuje se načelo <em>uti possidetis</em>: postojeće granice (uključujući nekadašnje unutarnje granice) ostaju granice novih država.</p>
<h3>Državljanstvo</h3>
<p>Državljanstvo je ukupnost vlasti koju država vrši nad svojim državljanima. Pitanje državljanstva je <strong>unutarnja nadležnost</strong> slijednice, odnosno slijednica, koje ga slobodno uređuju svojim zakonima. Međutim:</p>
<ul>
<li>svaki čovjek na području koje je promijenilo suverenitet ima pravo na državljanstvo,</li>
<li>opće je pravilo da državljani države prethodnice stječu državljanstvo nove države,</li>
<li>ako stara država postoji, može se dati <strong>pravo opcije</strong>: zadržati državljanstvo stare države ili uzeti državljanstvo nove,</li>
<li>ne smiju se stvarati osobe bez državljanstva (apatridi),</li>
<li>pitanje se rješava i dvostranim ili višestranim međunarodnim ugovorima, kojima se može dopustiti dvostruko ili višestruko državljanstvo.</li>
</ul>
<h3>Mirovine i privatno vlasništvo</h3>
<p>Svatko tko je stekao <strong>pravo na mirovinu</strong> u prethodnici zadržava to pravo i u slijednici; pojedinosti uređuju sporazumi slijednica. <strong>Privatno vlasništvo</strong> nije predmet sukcesije i ne podliježe podjeli. Isto vrijedi za imovinu bivših članica federacije, općina, gradova i drugih teritorijalnih cjelina: ona ostaje u njihovu vlasništvu.</p>
<h3>Državna imovina</h3>
<p>Državna imovina su imovina, prava i pravni interesi koji su prethodnici, prema njezinu unutarnjem pravu, pripadali na dan sukcesije. Dijeli se na nepokretnu i pokretnu.</p>
<table><thead><tr><th>Vrsta</th><th>Pravilo</th></tr></thead><tbody>
<tr><td>Nepokretna na području slijednice</td><td>Ostaje slijednici na čijem se području nalazi.</td></tr>
<tr><td>Nepokretna izvan područja sukcesije</td><td>Dijeli se sporazumno u pravičnim razmjerima (ključ pravične raspodjele).</td></tr>
<tr><td>Pokretna vezana uz djelovanje prethodnice na području slijednice</td><td>Ostaje tamo, uz mogućnost kompenzacija.</td></tr>
<tr><td>Ostala pokretna</td><td>Dijeli se sporazumno, po ad hoc ključu pravične raspodjele.</td></tr>
</tbody></table>
<p>Ako je imovina neravnomjerno raspoređena (npr. vojna postrojenja, vojarne), moguće je procijeniti vrijednost i odrediti uzajamne pravične kompenzacije.</p>
<h3>Državni dugovi</h3>
<ul>
<li><strong>Alocirani dug</strong> je dug koji je podigla bivša federalna jedinica, općina ili poduzeće s područja prethodnice, ili sama prethodnica, a u cijelosti je utrošen na području slijednice. Prelazi na tu slijednicu.</li>
<li><strong>Nealocirani dug</strong> je onaj za koji se ne može točno utvrditi gdje je potrošen, npr. kredit radi održavanja monetarne stabilnosti ili zajedničkih troškova. Dijeli se među slijednicama po <strong>ključu pravične razmjere</strong>, koji bi trebao odgovarati ključu za podjelu državne imovine.</li>
</ul>
<h3>Državni arhivi</h3>
<p>Arhivi su dokumenti koje je prethodnica izdala ili primila u obavljanju svojih funkcija, a koji su joj pripadali na dan sukcesije. Dijele se u tri skupine:</p>
<ol>
<li>oni koji su radi redovitog upravljanja područjem potrebni slijednici moraju biti u državama slijednicama; predaju se <strong>u kopijama</strong>,</li>
<li>oni koji se izravno odnose na područje jedne ili više slijednica predaju se <strong>u originalima</strong>; slijednice se dogovaraju koja dobiva original, a koja kopiju,</li>
<li>svi ostali dijele se po ključu pravedne raspodjele.</li>
</ol>
<p>Svi arhivi prethodnice moraju ostati otvoreni za slobodan pristup slijednicama.</p>
<h3>Sukcesija glede međunarodnih ugovora</h3>
<p>Uređuje je Bečka konvencija o sukcesiji država glede međunarodnih ugovora (1978.). <strong>Osnovno pravilo:</strong> ako identitet države prethodnice nije doveden u pitanje, ili je kontinuitet nove države općenito priznat, takva država ostaje strankom svih ugovora i članicom međunarodnih organizacija.</p>
<p>Za cesiju i odvajanje vrijedi načelo <em>promjenjivosti teritorijalnih granica</em>: ugovori prethodnice prestaju vezati odvojeno područje, a počinju vezati ugovori slijednice. Sukcesija <strong>ne utječe</strong> na:</p>
<ul>
<li>granicu ustanovljenu ugovorom,</li>
<li>prava i obveze ustanovljene ugovorom koje se odnose na režim granica,</li>
<li>druge teritorijalne režime (npr. one kojima je stvoren neki objektivni režim).</li>
</ul>
<table><thead><tr><th>Ugovori</th><th>Pravilo</th></tr></thead><tbody>
<tr><td>Dvostrani</td><td>Privremena primjena do sklapanja novog ugovora ili novog dogovora; ovisi o sporazumu stranaka.</td></tr>
<tr><td>Mnogostrani otvoreni</td><td>Trebali bi se primjenjivati automatski na sve slijednice; u praksi je sporno je li potrebna notifikacija o sukcesiji. Za opće konvencije dovoljna je notifikacija.</td></tr>
<tr><td>Mnogostrani zatvoreni</td><td>Nove države ne mogu ipso facto postati stranke; treba provesti postupak pristupanja.</td></tr>
</tbody></table>
<h3>Sukcesija u članstvu međunarodnih organizacija</h3>
<p>Ne postoji opće pravilo međunarodnog prava. Ako je identitet prethodnice nedirnut, ona ostaje članica organizacije. U ostalim slučajevima odlučujuća je <strong>politička volja većine članica</strong> organizacije. Primjer iz skripte je Rusija i njezino mjesto u Vijeću sigurnosti UN-a.</p>
<h3>Na ispitu se pita</h3>
<p>Kosovo: koja je to sukcesija (odvajanje, uz primjere Bangladeša, Singapura, Južnog Sudana), kako se nasljeđuju dugovi (alocirani prelaze na slijednicu, nealocirani po ključu pravične razmjere) i međunarodni ugovori (za opće mnogostrane konvencije dovoljna je notifikacija, za dvostrane ovisi o sporazumu stranaka). Također: kako se prenose dugovi i imovina te kako se uređuje državljanstvo iza sukcesije.</p>`
    }
  },

  vrsteDrzava: {
    id: "mpa08cat",
    name: "Složene i trajno neutralne države; Sveta Stolica",
    icon: "fa-landmark",
    color: "#c2410c",
    flashcards: [
      {"id":"mpa08c01","question":"Što su unitarne (centralističke) države?","answer":"Države s jedinstvenom vlašću i jedinstvenim organima međunarodnih odnosa.","explanation":"Samouprava dijelova postoji samo u skladu s državnim propisima."},
      {"id":"mpa08c02","question":"Što su složene države i koja su im četiri osnovna tipa?","answer":"Imaju zajednička i samostalna tijela sastavnica; tipovi: personalna unija, realna unija, federacija, konfederacija.","explanation":"Ključno pitanje kod svake vrste: tko je subjekt međunarodnog prava."},
      {"id":"mpa08c03","question":"Što je personalna unija?","answer":"Zajednica vladara dviju država, kad se poklope nasljedni redovi ili vladar jedne postane vladar druge.","explanation":"Raskida se slučajnom činjenicom; članice su subjekti međunarodnog prava."},
      {"id":"mpa08c04","question":"Koji je primjer personalne unije i je li ona danas aktualna?","answer":"Nizozemska i Luksemburg (1815.–1890.); pripada prošlosti.","explanation":"Unija je okončana kad su se nasljedni redovi razišli."},
      {"id":"mpa08c05","question":"Što je realna unija?","answer":"Veza više država sa zajedničkim vladarom, stvorena s namjerom trajnosti, ugovorom ili ustavnom transformacijom.","explanation":"Pored vladara imaju i druge zajedničke organe."},
      {"id":"mpa08c06","question":"Tko je subjekt međunarodnog prava u realnoj uniji?","answer":"Unija; iznimno su članice nastupale samostalno u poslovima neprenesenim na Uniju.","explanation":"Primjer: Austrija i Ugarska (1867.–1918.)."},
      {"id":"mpa08c07","question":"Što je konfederacija?","answer":"Veza slobodnih i neovisnih država radi zajedničkih ciljeva (predstavljanje prema inozemstvu, zaštita od napada).","explanation":"Temelj je međunarodni ugovor, npr. Švicarska (1815.–1848.)."},
      {"id":"mpa08c08","question":"Tko je subjekt međunarodnog prava u konfederaciji?","answer":"Države članice; konfederacija nema odlika države i nastupa samo u okviru prenesenih nadležnosti.","explanation":"Zajednički organi imaju samo ono što su im članice prenijele."},
      {"id":"mpa08c09","question":"Što je federacija?","answer":"Zajednica država ustanovljena na državnopravnom temelju, saveznim ustavom, s vlastitim područjem, stanovništvom i suverenošću.","explanation":"Odnosi među članicama ne ravnaju se po međunarodnom pravu."},
      {"id":"mpa08c10","question":"Tko je subjekt međunarodnog prava u federaciji i mogu li to biti članice?","answer":"Federacija; članice samo ako im to dopusti ustavni propis.","explanation":"Federalne klauzule uređuju odgovornost federacije za radnje članica."},
      {"id":"mpa08c11","question":"Po čemu se federacija razlikuje od konfederacije?","answer":"Federacija se temelji na saveznom ustavu i sama je subjekt; konfederacija na međunarodnom ugovoru i subjekti su članice.","explanation":"Kod konfederacije zajednički organi imaju samo prenesene nadležnosti."},
      {"id":"mpa08c12","question":"Što je trajna neutralnost?","answer":"Pravno i političko stanje države obvezne ne sudjelovati ni u kojem sukobu, uz obvezu drugih da to poštuju.","explanation":"Drugi, npr., ne smiju koristiti njezino područje za ratne operacije."},
      {"id":"mpa08c13","question":"Na čemu se temelji trajna neutralnost?","answer":"Na međunarodnom ugovoru (Država Vatikanskog Grada, 1929.) ili izjavi države koju druge prihvate (Austrija, 1955.).","explanation":"Austrija je neutralnost proglasila Ustavnim zakonom."},
      {"id":"mpa08c14","question":"Kako je nastala trajna neutralnost Švicarske?","answer":"Politika nemiješanja u ratove od 16. stoljeća, potvrđena Bečkim kongresom (1815.) i Versajskim ugovorom (1919.).","explanation":"Švicarska je klasičan primjer trajno neutralne države."},
      {"id":"mpa08c15","question":"Koja su prava i obveze trajno neutralne države?","answer":"Suzdržava se od ratova, zadržava samoobranu, ne smije sklapati vojne saveze; oružane snage samo za obranu.","explanation":"Smije imati vlastitu vojsku, ali ne za napad ni za savezništva."},
      {"id":"mpa08c16","question":"Što je Garancijski zakon (1871.)?","answer":"Akt nakon anektiranja Papinske države, kojim je Sveta Stolica izgubila suverenitet nad teritorijem.","explanation":"Stanje je trajalo do Lateranskog ugovora."},
      {"id":"mpa08c17","question":"Što je uređeno Lateranskim ugovorom (1929.)?","answer":"Ustanovljena je Država Vatikanskog Grada, a Svetoj Stolici priznata suverenost.","explanation":"Ujedno je temelj trajne neutralnosti Države Vatikanskog Grada."},
      {"id":"mpa08c18","question":"Što je Sveta Stolica, a što Država Vatikanskog Grada?","answer":"Sveta Stolica je središnji upravni organ (papa, kardinali, državni tajnik, kongregacije); DVG je subjekt ustanovljen ugovorom.","explanation":"To su akti različitih organa istog subjekta međunarodnog prava."}
    ],
    quiz: [
      {"id":"mpa08q01","question":"Koja složena država nastaje zajedničkim vladarom dviju država uslijed poklapanja nasljednih redova?","options":["Realna unija","Personalna unija","Konfederacija","Državna federacija"],"correct":1},
      {"id":"mpa08q02","question":"Koji je primjer realne unije naveden u skripti?","options":["Nizozemska i Luksemburg","Austrija i Ugarska","Švicarska 1815.–1848.","Sveta Stolica i Italija"],"correct":1},
      {"id":"mpa08q03","question":"Tko je subjekt međunarodnog prava kod konfederacije?","options":["Same države članice","Zajednički organ konfederacije","Vladar konfederacije","Zajednica svih građana"],"correct":0},
      {"id":"mpa08q04","question":"Na čemu se temelji federacija?","options":["Na međunarodnom ugovoru država","Na zajedničkom vladaru","Na izjavi o neutralnosti","Na saveznom ustavu"],"correct":3},
      {"id":"mpa08q05","question":"Kada članice federacije mogu nastupati kao subjekti međunarodnog prava?","options":["Uvijek, jer su suverene države","Samo ako im to dopusti ustav","Samo uz odobrenje Vijeća sigurnosti","Nikada, ni u kojem slučaju"],"correct":1},
      {"id":"mpa08q06","question":"Koji je primjer personalne unije naveden u skripti?","options":["Austrija i Ugarska","Švicarska 1815.–1848.","Nizozemska i Luksemburg","Država Vatikanskog Grada"],"correct":2},
      {"id":"mpa08q07","question":"Što trajno neutralna država smije?","options":["Imati oružane snage samo za obranu","Sklopiti vojni savez s jednom državom","Dopustiti ratne operacije na svom području","Sudjelovati u ratu uz saveznika"],"correct":0},
      {"id":"mpa08q08","question":"Kojim je aktom Austrija zasnovala trajnu neutralnost (1955.)?","options":["Ugovorom s Vatikanom","Odlukom Opće skupštine UN-a","Bečkim kongresom iz 1815.","Ustavnim zakonom"],"correct":3},
      {"id":"mpa08q09","question":"Koji je akt iz 1929. ustanovio Državu Vatikanskog Grada?","options":["Lateranski ugovor","Garancijski zakon","Versajski ugovor","Bečki kongres"],"correct":0},
      {"id":"mpa08q10","question":"Što je Sveta Stolica u odnosu na Državu Vatikanskog Grada?","options":["Druga suverena država u uniji s DVG","Središnji upravni organ istog subjekta","Federalna jedinica Države Vatikana","Konfederacijsko tijelo uz Državu Vatikana"],"correct":1},
      {"id":"mpa08q11","question":"Što je bila posljedica anektiranja Papinske države, prema skripti i Garancijskom zakonu iz 1871.?","options":["Ustanovljena je Država Vatikanskog Grada","Švicarska je postala trajno neutralna","Sveta Stolica je izgubila suverenost","Papa je postao vladar realne unije"],"correct":2},
      {"id":"mpa08q12","question":"Za koju vrstu države vrijedi jedinstvena vlast i jedinstveni organi međunarodnih odnosa?","options":["Unitarnu","Realnu uniju","Konfederaciju","Federaciju"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpa08f01","sentence":"Švicarska od 1815. do 1848. bila je primjer _______ država.","answer":"konfederacije","hint":"Veza neovisnih država temeljena na ugovoru."},
      {"id":"mpa08f02","sentence":"Nizozemska i Luksemburg (1815.–1890.) bili su povezani _______ unijom.","answer":"personalnom","hint":"Prvi od četiri osnovna tipa složenih država."},
      {"id":"mpa08f03","sentence":"Odnosi između članica federacije ne ravnaju se po _______ pravu.","answer":"međunarodnom","hint":"Ravnaju se po saveznom ustavu."},
      {"id":"mpa08f04","sentence":"Trajno neutralna država ne smije sklapati vojne _______.","answer":"saveze","hint":"Npr. NATO-ov tip povezivanja."},
      {"id":"mpa08f05","sentence":"Država Vatikanskog Grada ustanovljena je Lateranskim ugovorom godine _______.","answer":"1929","hint":"Zbivanje u međuratnom razdoblju."},
      {"id":"mpa08f06","sentence":"Subjekt međunarodnog prava kod konfederacije su _______ članice.","answer":"države","hint":"Ne sama zajednica."},
      {"id":"mpa08f07","sentence":"Pitanje odgovornosti za radnje članica uređuju tzv. _______ klauzule.","answer":"federalne","hint":"Naziv potječe od oblika države."}
    ],
    learn: {
      id: "mpa08lrn",
      title: "Složene i trajno neutralne države; Sveta Stolica",
      content: `<h3>Podjela država po unutarnjem ustroju</h3>
<p>Države se mogu dijeliti prema tome kako je organizirana njihova vlast i tko nastupa u međunarodnim odnosima. Osnovna je razlika između unitarnih i složenih država.</p>
<h3>Unitarne (centralističke) države</h3>
<ul>
<li>imaju <strong>jedinstvenu vlast</strong>,</li>
<li>imaju <strong>jedinstvene organe</strong> međunarodnih odnosa,</li>
<li>samouprava dijelova postoji samo u skladu s državnim propisima.</li>
</ul>
<p>Nema dvojbe tko je subjekt međunarodnog prava: jedina država.</p>
<h3>Složene države</h3>
<p>Složene države imaju zajednička tijela, ali i samostalna tijela svake sastavnice. Postoje različite vrste, a glavno je pitanje <strong>tko je subjekt međunarodnog prava</strong>: država kao cjelina, ili njezine sastavnice. Skripta razlikuje četiri osnovna tipa: <strong>personalnu uniju, realnu uniju, federaciju i konfederaciju</strong>.</p>
<h3>Personalna unija</h3>
<p>Personalna unija je zajednica vladara dviju država. Nastaje kad se poklope nasljedni redovi ili kad se vladar jedne države izabere za vladara druge. Obilježja:</p>
<ul>
<li>raskida se slučajnom činjenicom (npr. promjenom nasljednog reda),</li>
<li><strong>članice unije su subjekti međunarodnog prava</strong>,</li>
<li>pripada prošlosti; primjer je Nizozemska i Luksemburg (1815.–1890.).</li>
</ul>
<h3>Realna unija</h3>
<p>Realna unija je veza više država sa zajedničkim vladarom, stvorena <strong>s namjerom trajnosti</strong>. Nastaje međunarodnim ugovorom ili ustavnom transformacijom države. Primjer je Austrija i Ugarska (1867.–1918.).</p>
<ul>
<li>postoje zajednički vladar i drugi zajednički organi,</li>
<li><strong>subjekt međunarodnog prava je Unija</strong>,</li>
<li>iznimno su članice nastupale samostalno, i to u poslovima koji nisu preneseni na Uniju.</li>
</ul>
<h3>Konfederacija</h3>
<p>Konfederacija je veza više slobodnih i neovisnih država radi ostvarenja zajedničkih ciljeva, poglavito predstavljanja prema inozemstvu i zaštite od napada. Temelj joj je <strong>međunarodni ugovor</strong>; primjer je Švicarska od 1815. do 1848.</p>
<ul>
<li><strong>subjekti međunarodnog prava su države članice</strong>,</li>
<li>konfederacija nema odlika države,</li>
<li>prema inozemstvu nastupa samo u okviru nadležnosti koje su države članice prenijele na zajedničke organe.</li>
</ul>
<h3>Federacija</h3>
<p>Federacija je zajednica više država ustanovljena na <strong>državnopravnom temelju, saveznom ustavu</strong>. Odnosi između članica ne ravnaju se po međunarodnom pravu. Ima vlastito područje, stanovništvo i suverenost.</p>
<ul>
<li><strong>subjekt međunarodnog prava je federacija</strong>,</li>
<li>članice mogu nastupati kao subjekti samo ako im to dopusti ustavni propis,</li>
<li>federalne klauzule uređuju pitanje odgovornosti federacije za postupke članica.</li>
</ul>
<h3>Usporedba</h3>
<table><thead><tr><th>Tip</th><th>Temelj</th><th>Subjekt međunarodnog prava</th><th>Primjer</th></tr></thead><tbody>
<tr><td>Personalna unija</td><td>Zajednički vladar (slučaj)</td><td>Članice</td><td>Nizozemska i Luksemburg</td></tr>
<tr><td>Realna unija</td><td>Ugovor ili ustavna transformacija</td><td>Unija</td><td>Austrija i Ugarska</td></tr>
<tr><td>Konfederacija</td><td>Međunarodni ugovor</td><td>Države članice</td><td>Švicarska 1815.–1848.</td></tr>
<tr><td>Federacija</td><td>Savezni ustav</td><td>Federacija</td><td>Federacije općenito</td></tr>
</tbody></table>
<h3>Trajno neutralne države</h3>
<p><strong>Trajna neutralnost</strong> je pravno i političko stanje države koja je obvezna ne sudjelovati ni u kojem sukobu, a druge države se obvezuju poštivati tu neutralnost (npr. ne koristiti njezino područje kao područje ratnih operacija).</p>
<p>Temelj trajne neutralnosti može biti:</p>
<ul>
<li><strong>međunarodni ugovor</strong>, npr. Lateranski ugovor za Državu Vatikanskog Grada (1929.),</li>
<li><strong>izjava države koju druge prihvate</strong>, npr. Austrija, Ustavni zakon (1955.).</li>
</ul>
<p><strong>Švicarska</strong> od 16. stoljeća provodi politiku nemiješanja u ratove, što su potvrdili Bečki kongres (1815.) i Versajski mirovni ugovor (1919.).</p>
<p>Prava i obveze trajno neutralne države:</p>
<ul>
<li>suzdržava se od sudjelovanja u ratovima, ali zadržava <strong>pravo samoobrane</strong>,</li>
<li>ne smije sklapati vojne saveze,</li>
<li>može imati vlastite oružane snage, ali samo za obranu.</li>
</ul>
<h3>Sveta Stolica i Država Vatikanskog Grada</h3>
<ul>
<li><strong>Garancijski zakon (1871.)</strong>: nakon anektiranja Papinske države Sveta Stolica gubi suverenost nad područjem.</li>
<li><strong>Lateranski ugovor (1929.)</strong>: ustanovljena je Država Vatikanskog Grada (DVG), a Svetoj Stolici priznata je suverenost.</li>
</ul>
<table><thead><tr><th>Pojam</th><th>Što je</th></tr></thead><tbody>
<tr><td>Sveta Stolica</td><td>Središnji upravni organ (papa, zbor kardinala, državni tajnik, kongregacije)</td></tr>
<tr><td>Država Vatikanskog Grada</td><td>Subjekt međunarodnog prava ustanovljen međunarodnim ugovorom</td></tr>
</tbody></table>
<p>Pitanje odnosa vlade i države rješava se tako da se radi o <strong>aktima različitih organa istog subjekta međunarodnog prava</strong>.</p>
<h3>Na ispitu se pita</h3>
<p>Iz ovog dijela nema posebnog pitanja na popisima, ali ključno je znati razlikovati četiri tipa složenih država prema temelju i subjektu međunarodnog prava te navesti primjere i temelj trajne neutralnosti.</p>`
    }
  },

  priznanjeUstanici: {
    id: "mpa09cat",
    name: "Priznanje država i vlada; ustanici i oslobodilački pokreti",
    icon: "fa-handshake",
    color: "#9d174d",
    flashcards: [
      {"id":"mpa09c01","question":"Što je priznanje države?","answer":"Akt slobodne volje kojim država konstatira postojanje nove države i izražava volju da je smatra članicom međunarodne zajednice.","explanation":"Priznanje je diskrecijsko pravo svake države."},
      {"id":"mpa09c02","question":"Postoji li obveza priznavanja nove države?","answer":"Ne; ne postoji obveza priznanja, niti pravo nove države na priznanje.","explanation":"Priznanje je politički i diskrecijski čin na koji se nadovezuju pravne posljedice."},
      {"id":"mpa09c03","question":"Što tvrdi konstitutivna teorija priznanja?","answer":"Država tek po priznanju postaje subjekt međunarodnog prava.","explanation":"Priznanje stvara međunarodnu osobnost nove države."},
      {"id":"mpa09c04","question":"Što tvrdi deklaratorna teorija priznanja?","answer":"Priznanje samo konstatira činjenicu; država to postaje automatski čim ispuni uvjete za nastanak države.","explanation":"Uskrata priznanja ne sprječava državu da postoji."},
      {"id":"mpa09c05","question":"Kakav je učinak priznanja države kad je dano trajno?","answer":"Konačno je, neopozivo i djeluje retroaktivno od stvarnog nastanka priznate države.","explanation":"Iznimka je priznanje koje je privremeno."},
      {"id":"mpa09c06","question":"Što je izričito priznanje države?","answer":"Priznanje izrijekom, svečanim oblikom: ugovorom ili aktom na međunarodnoj konferenciji ili u organizaciji.","explanation":"Može biti kolektivno ili individualno."},
      {"id":"mpa09c07","question":"Što je prešutno (šutke dano) priznanje?","answer":"Konkludentan čin iz kojeg jasno proizlazi namjera priznanja, npr. uspostava diplomatskih odnosa.","explanation":"Prešutno se priznanje nikad ne pretpostavlja."},
      {"id":"mpa09c08","question":"Što je priznanje vlade i kada se javlja?","answer":"Slobodan akt kojim druge države priznaju legitimnost nove vlade, nakon revolucije ili državnog udara.","explanation":"Izražava se istim načinima kao priznanje države i politički je stav prema režimu."},
      {"id":"mpa09c09","question":"Što je bila praksa Svete Alijanse glede vlada?","answer":"Zaštita načela legitimiteta i intervencija protiv revolucija (npr. Napulj i Španjolska 1821. i 1822.).","explanation":"Primjer poricanja novih vlada iz revolucija."},
      {"id":"mpa09c10","question":"Što su Tobarova i Wilsonova doktrina?","answer":"Doktrine po kojima se ne priznaju vlade proizašle iz revolucija.","explanation":"Protivna im je Estradina doktrina; danas prevladava doktrina efektivnosti."},
      {"id":"mpa09c11","question":"Koje je danas načelo o priznanju vlada?","answer":"Doktrina efektivnosti: postojanje vlade je faktičko pitanje, a nove činjenice stvaraju pravo.","explanation":"Otvorena pitanja: prerano priznanje kao miješanje i zakašnjelo kao povreda samoodređenja."},
      {"id":"mpa09c12","question":"Što su ustanici i oslobodilački pokreti prema skripti?","answer":"Cjeline prijelaznog značaja bez objektivne međunarodne osobnosti.","explanation":"Priznanjem dobivaju ograničen subjektivitet u odnosu na državu koja ih je priznala."},
      {"id":"mpa09c13","question":"Kakav je učinak priznanja ustanika?","answer":"Konstitutivan: ustanici postaju subjekt međunarodnog prava tek kad ih država prizna, i to ograničeno.","explanation":"Razlika od priznanja država i vlada, kod kojih je učinak deklaratoran."},
      {"id":"mpa09c14","question":"Koje su pretpostavke priznanja zaraćenosti u građanskom ratu?","answer":"Poštivanje ratnog prava od svih, pobunjenička vlast na širem području i organizirano zapovjedništvo.","explanation":"Primjeri: bivše španjolske kolonije u Južnoj Americi, građanski rat u SAD-u (1861.–1865.)."},
      {"id":"mpa09c15","question":"Po čemu je priznanje ustanika u užem smislu različito od priznanja zaraćenosti?","answer":"Uže je: ustanici ne vrše efektivnu vlast nad većim dijelom područja; inspirirano je humanitarnim razlozima.","explanation":"Cilj: zaštita vlastitih državljana i imovine."},
      {"id":"mpa09c16","question":"Što je priznanje „naroda“?","answer":"Priznanje čehoslovačkog i poljskog naroda tijekom I. svjetskog rata, temelj nacionalnih vojski u inozemstvu.","explanation":"Dano uz nepoštivanje načela efektivnosti; ima političku vrijednost."},
      {"id":"mpa09c17","question":"Koje pokrete obuhvaća priznanje oslobodilačkih pokreta?","answer":"One koji se bore protiv kolonijalne dominacije, strane okupacije i rasističkih režima, kao izraz prava naroda na samoodređenje.","explanation":"Mijenja se kvalifikacija oružanog sukoba."},
      {"id":"mpa09c18","question":"Koji je primjer oslobodilačkog pokreta iz skripte?","answer":"Privremena vlada Alžirske Republike (1958.); Evianski sporazum 1962. donio je neovisnost Alžira.","explanation":"Takvi pokreti uglavnom imaju položaj promatrača u UN-u."},
      {"id":"mpa09c19","question":"U čemu je glavna razlika između priznanja države i priznanja ustanika?","answer":"Država postoji i bez priznanja, a ustanici su subjekt tek priznanjem države koja ih prizna; oni su prijelazne cjeline.","explanation":"Treće države priznanjem ustanika ne smatraju pobunjenike kršiteljima prava."},
      {"id":"mpa09c20","question":"Što tvrdi Estradina doktrina?","answer":"Da je samo priznavanje (ili nepriznavanje) vlada uvredljivo miješanje stranih država u unutarnje prilike.","explanation":"Suprotstavlja se Tobarovoj i Wilsonovoj doktrini nepriznanja vlada nastalih revolucijom."}
    ],
    quiz: [
      {"id":"mpa09q01","question":"Koja teorija tvrdi da država postaje subjekt međunarodnog prava tek priznanjem?","options":["Konstitutivna","Deklaratorna","Teorija efektivnosti","Teorija legitimiteta"],"correct":0},
      {"id":"mpa09q02","question":"Što tvrdi deklaratorna teorija o priznanju?","options":["Priznanje stvara novu državu","Priznanje je pravna obveza svake države","Priznanje konstatira već nastalu državu","Priznanje mora dati Vijeće sigurnosti"],"correct":2},
      {"id":"mpa09q03","question":"Postoji li obveza država da priznaju novu državu?","options":["Da, ako ispunjava sve uvjete države","Ne, priznanje je diskrecijsko pravo","Da, nakon odluke Opće skupštine UN-a","Da, nakon deset godina postojanja države"],"correct":1},
      {"id":"mpa09q04","question":"Koji je od navedenih primjer prešutnog priznanja države?","options":["Ugovor o priznanju","Odluka međunarodne konferencije","Izjava u međunarodnoj organizaciji","Uspostava diplomatskih odnosa"],"correct":3},
      {"id":"mpa09q05","question":"Kakav učinak ima priznanje ustanika?","options":["Konstitutivan, uz ograničen subjektivitet","Deklaratoran, jednako kao kod priznanja država","Nema nikakvih pravnih učinaka ni za koga ikada","Daje ustanicima odmah punu državnost i suverenost"],"correct":0},
      {"id":"mpa09q06","question":"Koja od navedenih NIJE pretpostavka priznanja zaraćenosti?","options":["Organizirano zapovjedništvo","Poštivanje ratnog prava od svih","Pobunjenička vlast na širem području","Članstvo ustanika u UN-u"],"correct":3},
      {"id":"mpa09q07","question":"Što je glavni razlog priznanja ustanika u užem smislu?","options":["Humanitarni razlozi","Dobivanje članstva u UN-u","Širenje teritorija države","Sklapanje vojnog saveza"],"correct":0},
      {"id":"mpa09q08","question":"Koje je priznanje dano tijekom I. svjetskog rata?","options":["Priznanje nove vlade Španjolske 1822.","Priznanje poljskog i čehoslovačkog naroda","Priznanje Alžira kao nove neovisne države","Priznanje ustanika u Južnoj Americi"],"correct":1},
      {"id":"mpa09q09","question":"Što je od navedenog primjer priznanja zaraćenosti u građanskom ratu?","options":["Evianski sporazum o neovisnosti","Priznanje poljskog naroda 1918.","Južnjačke države u ratu u SAD-u","Garancijski zakon o Papinskoj državi"],"correct":2},
      {"id":"mpa09q10","question":"Koja se doktrina danas primjenjuje pri priznanju vlada?","options":["Doktrina efektivnosti","Doktrina legitimiteta","Doktrina nepriznanja","Doktrina intervencije"],"correct":0},
      {"id":"mpa09q11","question":"Koje pokrete skripta navodi kao oslobodilačke prema Povelji UN-a?","options":["Pobunjenike u svakom građanskom ratu","Pokrete za promjenu vlade države","Pokrete za veća prava manjina u državi","Borce protiv kolonijalizma i rasizma"],"correct":3},
      {"id":"mpa09q13","question":"Koja doktrina drži da je priznavanje vlada uvredljivo miješanje u unutarnje prilike drugih država?","options":["Tobarova doktrina","Wilsonova doktrina","Estradina doktrina","Doktrina efektivnosti"],"correct":2},
      {"id":"mpa09q12","question":"Kojem je oslobodilačkom pokretu pripadala Privremena vlada osnovana 1958., a neovisnost je dobila Evianskim sporazumom 1962.?","options":["Alžirskom","Kosovskom","Bangladeškom","Čehoslovačkom"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpa09f01","sentence":"Priznanje države je akt slobodne volje, odnosno _______ pravo svake države.","answer":"diskrecijsko","hint":"Ne postoji dužnost priznavanja."},
      {"id":"mpa09f02","sentence":"Priznanje koje samo konstatira činjenicu postojanja države ima _______ učinak.","answer":"deklaratoran","hint":"Suprotno od konstitutivnog."},
      {"id":"mpa09f03","sentence":"Prešutno priznanje nikad se ne _______.","answer":"pretpostavlja","hint":"Namjera mora jasno proizlaziti iz čina."},
      {"id":"mpa09f04","sentence":"Ustanici i oslobodilački pokreti su cjeline _______ značaja.","answer":"prijelaznog","hint":"Nisu trajna tvorevina."},
      {"id":"mpa09f05","sentence":"Priznanje ustanika ima konstitutivan učinak, za razliku od priznanja _______ i vlada.","answer":"država","hint":"Nije riječ o pobunjenicima."},
      {"id":"mpa09f06","sentence":"Pretpostavka priznanja zaraćenosti je i poštivanje pravila ratnog _______ od svih strana.","answer":"prava","hint":"Pravila vođenja rata."},
      {"id":"mpa09f07","sentence":"Priznanje vlada u današnje vrijeme počiva na doktrini _______.","answer":"efektivnosti","hint":"Vlada je faktičko pitanje."}
    ],
    learn: {
      id: "mpa09lrn",
      title: "Priznanje država i vlada; ustanici i oslobodilački pokreti",
      content: `<h3>Priznanje države</h3>
<p><strong>Priznanje države</strong> je akt slobodne volje kojim država konstatira postojanje nove države i pokazuje svoju volju da je smatra članicom međunarodne zajednice. Riječ je o <strong>diskrecijskom pravu</strong>: ne postoji obveza priznanja, niti pravo nove države na priznanje. Priznanje je politički čin na koji se nadovezuju pravne posljedice.</p>
<h3>Učinak priznanja: dvije teorije</h3>
<table><thead><tr><th>Teorija</th><th>Što tvrdi</th></tr></thead><tbody>
<tr><td><strong>Konstitutivna</strong></td><td>Tek po priznanju država postaje subjekt međunarodnog prava.</td></tr>
<tr><td><strong>Deklaratorna</strong></td><td>Priznanje samo konstatira činjenicu postojanja novog subjekta; država to postaje automatski čim su ispunjeni uvjeti potrebni za nastanak države.</td></tr>
</tbody></table>
<p>Uz deklaratornu teoriju nepriznata država postoji, jer uskrata priznanja ne sprječava državu da postoji. Kad priznanje nije privremeno, ono je <strong>konačno, neopozivo i djeluje retroaktivno</strong> od stvarnog nastanka priznate države. Iz skripte se kao otvoreno postavlja pitanje što je s državom koja nije priznata te može li se priznanje dati prerano ili prekasno.</p>
<h3>Oblici priznanja</h3>
<ul>
<li><strong>Izrijekom</strong>: svečani oblik, ugovor ili akt na međunarodnoj konferenciji odnosno unutar međunarodne organizacije; može biti kolektivno ili individualno.</li>
<li><strong>Šutke (prešutno)</strong>: konkludentni čin, npr. uspostava diplomatskih odnosa. Prešutno se priznanje nikad ne pretpostavlja; namjera priznanja mora jasno proizlaziti iz poduzetih čina.</li>
</ul>
<h3>Priznanje vlade</h3>
<p><strong>Priznanje vlade</strong> je slobodan akt kojim druge države priznaju legitimnost nove vlade. Javlja se kao posljedica promjene vlade nastale revolucijom ili državnim udarom. Izražava se istim načinima kao i priznanje država, a politički je stav prema novom režimu.</p>
<ul>
<li>Praksa <strong>Svete Alijanse</strong>: zaštita načela legitimiteta i intervencija u revolucije (npr. Napulj i Španjolska, 1821. i 1822.).</li>
<li><strong>Tobarova i Wilsonova doktrina</strong>: nepriznanje vlada proizašlih iz revolucija.</li>
<li><strong>Estradina doktrina</strong>: samo je priznavanje vlada <strong>uvredljivo miješanje</strong> stranih država u unutarnje prilike.</li>
<li>Danas: <strong>doktrina efektivnosti</strong>; postojanje vlade je faktičko pitanje, a nove činjenice stvaraju pravo.</li>
</ul>
<p>Otvorena pitanja iz skripte: može li se nova vlada priznati prerano ili prekasno; je li prerano priznanje miješanje u unutarnje poslove; je li zakašnjelo ili nepriznavanje nove vlade zadiranje u pravo naroda na samoodređenje.</p>
<h3>Ustanici i oslobodilački pokreti</h3>
<p>To su cjeline prijelaznog značaja bez objektivne međunarodne osobnosti. <strong>Priznanje ustanika kao zaraćene strane</strong> daje im ograničen međunarodnopravni subjektivitet u odnosu na državu koja ih je priznala. Učinak je <strong>konstitutivan</strong>, za razliku od priznanja država i vlada.</p>
<h4>Četiri oblika</h4>
<ol>
<li><strong>Priznanje zaraćenosti u građanskom ratu</strong> (prva polovica 19. stoljeća; bivše španjolske kolonije u Južnoj Americi; građanski rat u SAD-u 1861.–1865., južnjačke konfederalne države). Pretpostavke: poštivanje pravila ratnog prava od svih, uspostava pobunjeničke vlasti na širem području i organizirano zapovjedništvo.</li>
<li><strong>Priznanje ustanika u užem smislu</strong>: uže od priznanja zaraćenosti; ustanici ne vrše efektivnu vlast nad većim dijelom područja; inspirirano humanitarnim razlozima i zaštitom vlastitih državljana i imovine.</li>
<li><strong>Priznanje „naroda“</strong>: tijekom I. svjetskog rata priznanje čehoslovačkog i poljskog naroda; temelj stvaranju nacionalnih vojski u inozemstvu, ali uz nepoštivanje načela efektivnosti; ima političku vrijednost.</li>
<li><strong>Priznanje oslobodilačkih pokreta</strong>: pokreti koji se bore protiv kolonijalne dominacije, strane okupacije i rasističkih režima (u skladu s Poveljom UN-a); mijenja se kvalifikacija oružanog sukoba; izraz prava naroda na samoodređenje. Primjer: Privremena vlada Alžirske Republike (1958.) i Evianski sporazum (1962.) o neovisnosti Alžira. Uglavnom imaju položaj promatrača u UN-u i različit položaj u državama koje su ih priznale.</li>
</ol>
<h3>Razlika između priznanja države i priznanja ustanika</h3>
<table><thead><tr><th>Obilježje</th><th>Priznanje države</th><th>Priznanje ustanika</th></tr></thead><tbody>
<tr><td>Učinak</td><td>Država postoji i bez priznanja (deklaratorno gledište)</td><td>Konstitutivan: subjekt su tek po priznanju</td></tr>
<tr><td>Narav subjekta</td><td>Trajan, ravnopravan član zajednice</td><td>Cjelina prijelaznog značaja</td></tr>
<tr><td>Razlog</td><td>Politički i diskrecijski čin</td><td>Humanitarni razlozi</td></tr>
<tr><td>Narav priznanja</td><td>Kad nije privremeno: konačno, neopozivo, retroaktivno</td><td>Treće države ne tretiraju pobunjenike kao kršitelje prava</td></tr>
</tbody></table>
<h3>Na ispitu se pita</h3>
<p>Razlika priznanja države i priznanja ustanika (tablica gore). Također pitanje o Kosovu kao subjektu međunarodnog prava kad ga nije priznala međunarodna zajednica: odgovor se gradi kroz dvije teorije; prema deklaratornoj postojanje države ne ovisi o priznanju, ako su ispunjeni uvjeti za nastanak države, a prema konstitutivnoj subjektivitet nastaje priznanjem. Priznanje je diskrecijsko, pa nepriznavanje ne znači da država ne postoji.</p>`
    }
  },

  imunitetDrzave: {
    id: "mpa10cat",
    name: "Imunitet države od sudbenosti i ovrhe",
    icon: "fa-shield-halved",
    color: "#1d4ed8",
    flashcards: [
      {"id":"mpa10c01","question":"Što znači načelo par in parem non habet judicium?","answer":"Jedna država ne može od druge tražiti podvrgavanje vlasti svojih unutarnjih sudbenih i drugih tijela.","explanation":"Izvor imuniteta države od sudbenosti: ravnopravnost suverenih država."},
      {"id":"mpa10c02","question":"Što je apsolutni imunitet države?","answer":"Shvaćanje da država može biti tužena samo pred svojim sudom; strani sud nad njom nema sudbenost.","explanation":"Odstupanje je moguće uz poseban pristanak države."},
      {"id":"mpa10c03","question":"Što je ograničeni (relativni) imunitet?","answer":"Imunitet pokriva akte državne vlasti, ali ne i druge (npr. komercijalne) aktivnosti države.","explanation":"Prihvaćen praksom država tijekom XX. stoljeća."},
      {"id":"mpa10c04","question":"Što je UN Konvencija o sudbenom imunitetu država i njihove imovine (2004.)?","answer":"Odbacuje apsolutni imunitet i usvaja ograničeni; još nije stupila na snagu.","explanation":"Sudbeni imunitet države i imovine prihvaćen je kao načelo običajnog prava."},
      {"id":"mpa10c05","question":"Što propisuje čl. 5. UN Konvencije iz 2004.?","answer":"Država uživa imunitet od sudbenosti pred sudovima druge države za sebe i svoju imovinu, pod rezervom propisa Konvencije.","explanation":"Imunitet je pravilo, a iznimke su navedene u Konvenciji."},
      {"id":"mpa10c06","question":"Koja je glavna iznimka od imuniteta u Konvenciji?","answer":"Komercijalne transakcije između države i stranih fizičkih ili pravnih osoba.","explanation":"Ne i transakcije između samih država."},
      {"id":"mpa10c07","question":"Tko uživa imunitet ratione personae?","answer":"Država i njezina tijela, dijelovi federacije ovlašteni na akte suverene vlasti, agencije i predstavnici koji djeluju u njezino ime.","explanation":"Pripada stranoj državi, ne njezinu pojedinom predstavniku kao privatnoj osobi."},
      {"id":"mpa10c08","question":"Kakav je imunitet diplomatskih zastupnika i misija pred stranim sudovima?","answer":"Apsolutan; pravila Konvencije o imunitetu država na njega ne utječu.","explanation":"Diplomatski imunitet ima zasebna pravila."},
      {"id":"mpa10c09","question":"Što su actiones jure imperii?","answer":"Akti javne državne vlasti (akti državnog nastupa); i dalje su pokriveni imunitetom.","explanation":"Suprotnost su akti gospodarskog, trgovačkog nastupa."},
      {"id":"mpa10c10","question":"Što su actiones jure gestionis?","answer":"Akti u kojima država nastupa kao privatna strana; za njih nema imuniteta od sudbenosti.","explanation":"Suprotnost su akti javne državne vlasti (jure imperii), koji ostaju pokriveni imunitetom."},
      {"id":"mpa10c11","question":"Koji su primjeri akata za koje država ne uživa imunitet?","answer":"Komercijalne transakcije, ugovori o zapošljavanju, nanošenje štete osobi ili imovini, trgovački brodovi u državnom vlasništvu.","explanation":"Još: nediplomatska imovina u državi foruma i sudjelovanje u vlasništvu kompanije."},
      {"id":"mpa10c12","question":"Mora li se država izričito pozvati na imunitet?","answer":"Ne; ne vrijedi načelo qui tacet consentire videtur. Sud foruma ima opću obvezu priznati imunitet strane države.","explanation":"Sud se uzdržava od sudbenosti u postupku pred svojim sudom."},
      {"id":"mpa10c13","question":"Kada se smatra da je postupak protiv strane države započet?","answer":"Kad je navedena kao stranka ili kad parnica stvarno pogađa njezinu imovinu, prava i interese.","explanation":"Imunitet se štiti i kad država nije formalno tužena."},
      {"id":"mpa10c14","question":"Kada se država ne može pozvati na imunitet?","answer":"Kad je izričito priznala sudbenost foruma ugovorom ili pismenim podneskom, kad je sama pokrenula postupak ili kad intervenira u parnici.","explanation":"To su slučajevi odricanja od imuniteta."},
      {"id":"mpa10c15","question":"Podrazumijeva li pristanak na sudbenost i pristanak na ovrhu?","answer":"Ne. Za ovrhu je potrebno posebno odricanje od imuniteta od sredstava ovrhe (čl. 20. Konvencije).","explanation":"Potvrđeno i u diplomatskim i konzularnim konvencijama."},
      {"id":"mpa10c16","question":"Koja je imovina strane države izuzeta od ovrhe?","answer":"Imovina koja se ne koristi u komercijalne svrhe: diplomatskih misija, vojna, centralne banke, kulturna baština i izložbe.","explanation":"Izuzeće vrijedi ako nije dan poseban pristanak na takve mjere."},
      {"id":"mpa10c17","question":"Što je imunitet ratione materiae kod države?","answer":"Imunitet vezan uz vrstu akta: pokriva akte državnog nastupa, a ne akte gospodarskog nastupa.","explanation":"Na njemu se temelji teorija ograničenog imuniteta."}
    ],
    quiz: [
      {"id":"mpa10q01","question":"Načelo par in parem non habet judicium odnosi se na:","options":["imunitet države od sudbenosti","povrat u prijašnje stanje štete","nadležnost međunarodnog suda","pravo na diplomatsku zaštitu"],"correct":0},
      {"id":"mpa10q02","question":"Prema UN Konvenciji iz 2004. država ima:","options":["apsolutni imunitet","ograničeni imunitet","imunitet samo od ovrhe","imunitet samo u građanskim stvarima"],"correct":1},
      {"id":"mpa10q03","question":"Konvencija UN-a o sudbenom imunitetu država i njihove imovine (2004.):","options":["na snazi je za sve države","zamijenila je običajno pravo","još nije stupila na snagu","ne obuhvaća imovinu države"],"correct":2},
      {"id":"mpa10q04","question":"Kao glavna iznimka od imuniteta u Konvenciji navode se:","options":["diplomatske misije","vojne operacije","akti zakonodavnih tijela","komercijalne transakcije"],"correct":3},
      {"id":"mpa10q05","question":"Za akte iure imperii država:","options":["uživa imunitet","ne uživa imunitet","uživa ga samo na svom teritoriju","uživa ga samo kao tužitelj"],"correct":0},
      {"id":"mpa10q06","question":"Ugovor o zapošljavanju osobe i trgovački brod u vlasništvu države primjeri su akata:","options":["iure imperii","iure gestionis","jus cogens ugovora","ex gratia plaćanja"],"correct":1},
      {"id":"mpa10q07","question":"Strana država koja sama pokrene postupak pred sudom foruma:","options":["zadržava imunitet od ovrhe","uživa imunitet kao tuženik","gubi pravo na imunitet","mora pokrenuti i arbitražu"],"correct":2},
      {"id":"mpa10q08","question":"Za provedbu ovrhe temeljem izrečene presude potrebno je:","options":["samo izričito priznanje sudbenosti","tuženikovo šutljivo pristajanje","odluka Vijeća sigurnosti UN-a o ovrsi","posebno odricanje od imuniteta ovrhe"],"correct":3},
      {"id":"mpa10q09","question":"Od ovrhe je (bez posebnog pristanka) izuzeta imovina strane države:","options":["koja služi trgovačkim poslovima","koja je vojne naravi","koja je u zakupu stranaca","koja je upisana u zemljišne knjige"],"correct":1},
      {"id":"mpa10q10","question":"Prema skripti, u pitanju imuniteta države načelo qui tacet consentire videtur:","options":["vrijedi: šutnja države smatra se odricanjem od imuniteta","ne vrijedi: šutnja države ne smatra se odricanjem","vrijedi samo nakon godinu dana neprekinute šutnje države","vrijedi samo ako sud izričito zatraži izjašnjenje države"],"correct":1},
      {"id":"mpa10q11","question":"Diplomatski zastupnici i misije pred stranim sudovima uživaju:","options":["samo ograničeni imunitet","imunitet samo za komercijalne akte","apsolutni imunitet","imunitet samo uz pristanak suda"],"correct":2},
      {"id":"mpa10q12","question":"Postupak se smatra započetim protiv strane države i kada:","options":["parnica stvarno pogađa njezina prava","je tužena njezina fizička osoba kao privatnik","je ona u parnici samo svjedok","je tužen državljanin te države u drugoj parnici"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpa10f01","sentence":"Načelo par in parem non habet _______ govori o imunitetu države.","answer":"judicium","hint":"Posljednja riječ latinske izreke o ravnopravnosti država."},
      {"id":"mpa10f02","sentence":"Akti javne državne vlasti nazivaju se actiones jure _______.","answer":"imperii","hint":"Latinski genitiv; drugi dio naziva za akte državnog nastupa."},
      {"id":"mpa10f03","sentence":"Akti kojima država nastupa kao privatna strana jesu actiones jure _______.","answer":"gestionis","hint":"Latinski genitiv; drugi dio naziva za akte gospodarskog nastupa."},
      {"id":"mpa10f04","sentence":"UN Konvencija o sudbenom imunitetu država usvaja _______ imunitet.","answer":"ograničeni","hint":"Suprotno od apsolutnog."},
      {"id":"mpa10f05","sentence":"Za ovrhu je potrebno posebno odricanje, a propisuje ga čl. _______ Konvencije.","answer":"20","hint":"Dvoznamenkasti broj."},
      {"id":"mpa10f06","sentence":"Imovina _______ banke strane države izuzeta je od ovrhe.","answer":"centralne","hint":"Monetarna vlast, ne poslovna banka."},
      {"id":"mpa10f07","sentence":"Država se ne može pozvati na imunitet ako je u parnici _______.","answer":"intervenirala","hint":"Glagol ženskog roda u prošlom vremenu; treći slučaj odricanja iz popisa."}
    ],
    learn: {
      id: "mpa10lrn",
      title: "Imunitet države od sudbenosti i ovrhe",
      content: `<h3>Pojam imuniteta države</h3>
<p>Imunitet države od sudbenosti temelji se na načelu <em>par in parem non habet judicium</em>: jedna država ne može od druge tražiti da se podvrgne vlasti njezinih unutarnjih sudbenih i drugih tijela. Pravilo da država može biti tužena samo pred svojim sudom odraz je shvaćanja o <strong>apsolutnom imunitetu</strong> od sudbenosti. Ipak, uz poseban pristanak država može biti tužena pred sudom strane države.</p>

<h3>Apsolutni i ograničeni imunitet</h3>
<table><thead><tr><th>Teorija</th><th>Bit</th></tr></thead><tbody>
<tr><td>Apsolutni imunitet</td><td>država je izuzeta od sudbenosti stranih sudova u svemu; tužiti je se može samo pred njezinim sudom, ili uz poseban pristanak</td></tr>
<tr><td>Ograničeni (relativni) imunitet</td><td>imunitet pokriva samo akte državne vlasti; praksa država tijekom XX. stoljeća počela je razlikovati akte državnog nastupa</td></tr>
</tbody></table>
<p><strong>UN Konvencija o sudbenom imunitetu država i njihove imovine (2004.)</strong> odbacuje apsolutni imunitet i usvaja ograničeni. Još nije stupila na snagu, ali je sudbeni imunitet država i njihove imovine prihvaćen kao načelo običajnog međunarodnog prava. Prema <strong>čl. 5.</strong> država uživa imunitet od sudbenosti pred sudovima druge države u odnosu na sebe i svoju imovinu, pod rezervom propisa Konvencije. Glavna iznimka su <strong>komercijalne transakcije</strong> između države i stranih fizičkih i pravnih osoba (ne i takve transakcije između samih država).</p>

<h3>Imunitet ratione personae</h3>
<p>Imunitet pripada (stranoj) državi, a obuhvaća:</p>
<ul>
<li>državu i njezina tijela,</li>
<li>dijelove federacije i političke jedinice ovlaštene obavljati akte suverene vlasti,</li>
<li>agencije i predstavnike države koji djeluju u njezino ime.</li>
</ul>
<p>To ne utječe na pravila o imunitetu diplomatskih zastupnika, misija i drugih organa vanjskog zastupanja: oni pred stranim sudovima uživaju <strong>apsolutni imunitet</strong>.</p>

<h3>Imunitet ratione materiae: iure imperii i iure gestionis</h3>
<p>Teorija ograničenog imuniteta razlikuje dvije vrste akata.</p>
<table><thead><tr><th>Vrsta akta</th><th>Imunitet</th><th>Primjeri</th></tr></thead><tbody>
<tr><td><em>Acta iure imperii</em> (akti javne državne vlasti)</td><td>da, i dalje pokriveni imunitetom</td><td>akti javne vlasti države</td></tr>
<tr><td><em>Acta iure gestionis</em> (akti državnog gospodarskog nastupa)</td><td>ne</td><td>napadi na fizički integritet osobe ili šteta imovini; komercijalne transakcije; ugovori o zapošljavanju; vlasništvo, korištenje i posjed nediplomatske imovine u državi foruma; sudjelovanje u vlasništvu kompanije; trgovački brodovi u državnom vlasništvu</td></tr>
</tbody></table>

<h3>Postupak pozivanja na imunitet</h3>
<p>Ne vrijedi načelo <em>qui tacet consentire videtur</em>: država se ne mora izričito pozivati na imunitet. Država foruma ima opću pravnu obvezu priznati učinak imuniteta strane države i uzdržati se od sudbenosti u postupku pred svojim sudom. Postupak protiv strane države smatra se započetim:</p>
<ul>
<li>ako je ona navedena u parnici kao stranka, ili</li>
<li>ako nije navedena u tom svojstvu, ali parnica stvarno pogađa njezinu imovinu, prava i interese.</li>
</ul>

<h3>Nemogućnost pozivanja na imunitet (odricanje)</h3>
<p>Strana država se ne može pozvati na imunitet:</p>
<ul>
<li>ako je izričito priznala sudbenost države foruma u međunarodnom ugovoru ili u pismenom podnesku pred sudom,</li>
<li>ako je sama otpočela postupak pred sudom države foruma (kao tužitelj),</li>
<li>ako intervenira u parnici.</li>
</ul>

<h3>Imunitet od sredstava ovrhe</h3>
<p>Ovrha je zaseban korak: da bi se ovrha temeljem izrečene presude provela, traži se <strong>posebno odricanje</strong> od imuniteta. Izričit pristanak na sudbenost države foruma ne podrazumijeva pristanak na sredstva ovrhe (<strong>čl. 20.</strong> Konvencije). To je potvrđeno i u diplomatskim i konzularnim konvencijama.</p>

<h3>Imovina izuzeta od ovrhe</h3>
<p>Ako nije dan poseban pristanak na takve mjere, od ovrhe je izuzeta imovina strane države koja se ne smije koristiti u komercijalne svrhe:</p>
<ul>
<li>imovina diplomatskih i ostalih misija,</li>
<li>imovina vojne naravi,</li>
<li>imovina središnje banke ili monetarnih vlasti strane države,</li>
<li>imovina koja čini dio kulturne baštine ili izložbe predmeta povijesnog ili znanstvenog značaja, a nije namijenjena prodaji.</li>
</ul>

<h3>Sažetak za učenje</h3>
<ul>
<li>Imunitet od <strong>sudbenosti</strong> i imunitet od <strong>ovrhe</strong> dva su odvojena pitanja; pristanak na prvo ne znači pristanak na drugo.</li>
<li>Danas vrijedi <strong>ograničeni imunitet</strong>: razlikuju se akti iure imperii i iure gestionis.</li>
<li>Do odricanja dolazi priznanjem sudbenosti u ugovoru ili podnesku, pokretanjem postupka ili intervencijom.</li>
</ul>
<p>Na ispitu: imunitet države u ponuđenim ispitnim popisima nema zasebnog pitanja; pitanja o imunitetu odnose se na diplomatske povlastice i imunitet ratnih brodova, što su druge cjeline.</p>`
    }
  },

  diplomatskaMisija: {
    id: "mpa11cat",
    name: "Organi vanjskog zastupanja i diplomatska misija",
    icon: "fa-building-flag",
    color: "#15803d",
    flashcards: [
      {"id":"mpa11c01","question":"Koji su unutarnji organi države u međunarodnim odnosima?","answer":"Glavar države, vlada, ministar vanjskih poslova i najviše zakonodavno tijelo (parlament).","explanation":"Djeluju iz same države; vanjski organi zastupaju državu u inozemstvu."},
      {"id":"mpa11c02","question":"Koji su vanjski organi zastupanja države?","answer":"Diplomatska predstavništva, konzularna predstavništva i misije pri međunarodnim organizacijama.","explanation":"U izvanrednim situacijama (oružani sukob) državu zastupaju i vojni zapovjednici."},
      {"id":"mpa11c03","question":"Kakav je položaj glavara države u međunarodnim odnosima?","answer":"Najviši je organ vanjskog zastupanja i predstavlja državu; počasti se ukazuju državi koju zastupa, a ne njemu osobno.","explanation":"Položaj je naslijeđe apsolutizma; njegove izjave obvezuju državu."},
      {"id":"mpa11c04","question":"Kakav imunitet uživa glavar države u inozemstvu?","answer":"Potpuni imunitet u kaznenim stvarima te građanski imunitet, kojeg se može odreći.","explanation":"Odricanje: upusti li se u parnicu u kojoj je tužen, uloži protutužbu ili se sam pojavi kao tužitelj."},
      {"id":"mpa11c05","question":"Koje vanjskopolitičke ovlasti ima Predsjednik RH prema čl. 98. Ustava?","answer":"Odlučuje o osnivanju misija i imenovanju šefova misija, prima vjerodajnice te izdaje patentna pisma i egzekvature.","explanation":"Imenovanje i osnivanje uz supotpis predsjednika Vlade; egzekvature i patentna pisma na prijedlog ministra vanjskih poslova."},
      {"id":"mpa11c06","question":"Treba li predsjednik vlade ili ministar vanjskih poslova punomoć za vanjsko zastupanje?","answer":"Ne. Njihove izjave obvezuju državu, a države si samo notificiraju promjene tih osoba.","explanation":"Predsjednik vlade ne simbolizira državu, ali je u službenom posjetu šef specijalne misije."},
      {"id":"mpa11c07","question":"Zašto parlament nema šire pravo vanjskog zastupanja?","answer":"Zbog utjecaja vlada te radi očuvanja tajnosti diplomacije, pregovora te državnih i vojnih tajni.","explanation":"Hrvatski sabor ipak potvrđuje određene ugovore (npr. one koji traže izmjenu zakona)."},
      {"id":"mpa11c08","question":"Što je diplomatsko pravo?","answer":"Pravila međunarodnog prava o diplomatskim odnosima, funkcijama misije te povlasticama i imunitetima, uz pravila unutarnjeg prava o diplomatskoj službi.","explanation":"Ima međunarodni i nacionalni sloj."},
      {"id":"mpa11c09","question":"Koji su najvažniji izvori diplomatskog i konzularnog prava?","answer":"Bečke konvencije o diplomatskim (1961.) i konzularnim odnosima (1963.), Konvencija o specijalnim misijama (1969.) te Bečka konvencija iz 1975.","explanation":"Konvencija iz 1975. uređuje predstavljanje država u odnosu s univerzalnim međunarodnim organizacijama."},
      {"id":"mpa11c10","question":"Što je pravo poslanstva?","answer":"Pravo države da prima strane diplomatske predstavnike (pasivno) i šalje svoje u druge države (aktivno).","explanation":"Ne postoji obveza stupanja u diplomatske odnose; uspostavljaju se uzajamnim pristankom."},
      {"id":"mpa11c11","question":"Što je diplomatska misija i koje su joj vrste?","answer":"Stalno zastupstvo države šiljateljice kod države primateljice ili međunarodne organizacije; veleposlanstvo, poslanstvo, otpravništvo poslova.","explanation":"Misija postoji bez obzira na rang misije i njezina šefa."},
      {"id":"mpa11c12","question":"Koje su funkcije diplomatske misije?","answer":"Predstavljanje, pregovaranje, zaštita interesa šiljateljice i njezinih građana, prikupljanje obavijesti dopuštenim sredstvima i unapređenje prijateljskih odnosa.","explanation":"Prikupljanje obavijesti smije biti samo dopuštenim sredstvima."},
      {"id":"mpa11c13","question":"Koji su razredi šefova diplomatskih misija?","answer":"1. veleposlanici (ili nunciji), 2. poslanici (ili internunciji), 3. otpravnici poslova.","explanation":"Razlike među njima danas postoje samo u prvenstvu i etiketi."},
      {"id":"mpa11c14","question":"Kod koga su akreditirani veleposlanici i poslanici, a kod koga otpravnici poslova?","answer":"Veleposlanici i poslanici kod šefa države, a otpravnici poslova kod ministra vanjskih poslova.","explanation":"Otpravnik poslova može biti stalni ili ad interim (privremeni)."},
      {"id":"mpa11c15","question":"Što je diplomatski zbor i tko je doyen?","answer":"Zbor čine svi šefovi misija u jednoj državi; doyen je šef najvišeg razreda koji je najdulje neprekidno na tom položaju.","explanation":"Čl. 16. Bečke konvencije: prvenstvo u razredu po datumu i satu preuzimanja funkcije; ne dira praksu države primateljice o prvenstvu predstavnika Svete Stolice (običajno nuncij)."},
      {"id":"mpa11c16","question":"Što je agrément?","answer":"Pristanak države primateljice na osobu predloženog šefa misije, koji može odbiti bez obrazloženja.","explanation":"Traži ga šiljateljica prije imenovanja šefa misije."},
      {"id":"mpa11c17","question":"Što je vjerodajnica i od kada teče funkcija šefa misije?","answer":"Osobno pismo glavara šiljateljice glavaru primateljice; funkcija teče od trenutka predaje vjerodajnice.","explanation":"Predaje se na svečanoj audijenciji; stalni otpravnik poslova predaje je ministru vanjskih poslova."},
      {"id":"mpa11c18","question":"Što je opozivno pismo?","answer":"Isprava kojom glavar šiljateljice opoziva šefa misije, samo u slučaju redovitog opoziva.","explanation":"Funkcija prestaje, ali diplomatska zaštita traje do odlaska u razumnom roku."},
      {"id":"mpa11c19","question":"Što znači proglašenje osobe persona non grata?","answer":"Primateljica, bez obrazloženja, traži opoziv osobe; ako šiljateljica ne opozove, primateljica je prestaje smatrati članom osoblja.","explanation":"Izvanredan prestanak dužnosti; danas često „odlazak na konzultacije“."},
      {"id":"mpa11c20","question":"Koje su kategorije osoblja diplomatske misije?","answer":"Šef misije, diplomatsko osoblje, administrativno i tehničko osoblje te poslužno osoblje.","explanation":"Šef i diplomatsko osoblje su diplomatski predstavnici; broj članova određuje se sporazumom."},
      {"id":"mpa11c21","question":"Što su specijalne misije (ad hoc diplomacija)?","answer":"Privremene misije za posebne zadaće, uređene Konvencijom iz 1969.; članovi imaju iste povlastice kao stalno diplomatsko osoblje.","explanation":"Mogu se slati i bez diplomatskih ili konzularnih odnosa."},
      {"id":"mpa11c22","question":"Koje misije države imaju pri međunarodnim organizacijama?","answer":"Stalne misije pri organizaciji (ako to dopuštaju njezina pravila) i izaslanstva u tijelima i na konferencijama.","explanation":"Uređuje ih Bečka konvencija iz 1975.; izaslanstva sliče specijalnim misijama."}
    ],
    quiz: [
      {"id":"mpa11q01","question":"Koji od navedenih organa NIJE unutarnji organ zastupanja države?","options":["Ministar vanjskih poslova","Glavar države","Konzularno predstavništvo","Najviše zakonodavno tijelo"],"correct":2},
      {"id":"mpa11q02","question":"Građanski imunitet glavara države u inozemstvu prestaje se primjenjivati ako:","options":["napusti dužnost glavara države","se sam pojavi kao tužitelj u parnici","posjet traje dulje od mjesec dana","ga na to pozove ministar primateljice"],"correct":1},
      {"id":"mpa11q03","question":"Prema Ustavu RH vjerodajnice inozemnih šefova diplomatskih misija prima:","options":["ministar vanjskih poslova","predsjednik Hrvatskog sabora","predsjednik Vlade","Predsjednik Republike"],"correct":3},
      {"id":"mpa11q04","question":"Funkcija šefa diplomatske misije počinje teći:","options":["predajom vjerodajnice glavaru primateljice","izdavanjem agrémenta u državi primateljici","dolaskom veleposlanika u prijestolnicu","potpisom ministra vanjskih poslova šiljateljice"],"correct":0},
      {"id":"mpa11q05","question":"Agrément je:","options":["isprava kojom šiljateljica opoziva šefa misije","pristanak primateljice na osobu šefa misije","odobrenje za otvaranje konzularnog ureda","popis osoblja diplomatske misije u državi"],"correct":1},
      {"id":"mpa11q06","question":"Stalni otpravnik poslova vjerodajnicu predaje:","options":["glavaru države primateljice","doyenu diplomatskog zbora u državi","ministru vanjskih poslova primateljice","predsjedniku vlade države šiljateljice"],"correct":2},
      {"id":"mpa11q07","question":"Doyen diplomatskog zbora je šef misije koji:","options":["predstavlja državu s najbrojnijim osobljem misije","zastupa državu s najvećim brojem stanovnika u zboru","je prvi predao vjerodajnicu bez obzira na razred misije","je najvišeg razreda, najdulje neprekidno na položaju"],"correct":3},
      {"id":"mpa11q08","question":"Opozivno pismo koristi se:","options":["pri redovitom opozivu diplomatskog predstavnika","kad je osoba proglašena persona non grata","pri prekidu diplomatskih odnosa","kad izbije rat između šiljateljice i primateljice"],"correct":0},
      {"id":"mpa11q09","question":"Koje osoblje misije uživa samo funkcionalni imunitet, za djela u obavljanju službe?","options":["savjetnik i tajnik","poslužno osoblje","ministar savjetnik","ataše posebne stručnosti"],"correct":1},
      {"id":"mpa11q10","question":"Konvencija o specijalnim misijama iz 1969. predviđa da članovi specijalne misije imaju:","options":["samo funkcionalni imunitet za službena djela","povlastice uz obvezu odricanja od imuniteta","iste povlastice kao stalno diplomatsko osoblje","povlastice samo ako postoje diplomatski odnosi"],"correct":2},
      {"id":"mpa11q11","question":"Ako šiljateljica ne opozove osobu proglašenu persona non grata, primateljica smije:","options":["uhititi tu osobu i izvesti je pred sud","zatražiti odštetu od međunarodne organizacije","oduzeti imovinu misije u korist primateljice","izjaviti da je više ne smatra članom osoblja"],"correct":3},
      {"id":"mpa11q13","question":"Prema čl. 16. Bečke konvencije o diplomatskim odnosima šefovi misija u istom razredu imaju prvenstvo prema:","options":["starosti šefa misije prema datumu njegova rođenja","abecednom redu naziva svih država šiljateljica u zboru","datumu i satu preuzimanja funkcija šefa misije","broju stanovnika države šiljateljice koju zastupaju"],"correct":2},
      {"id":"mpa11q12","question":"Prvo ministarstvo vanjskih poslova osnovano je 1626. u:","options":["Francuskoj","Veneciji","Milanu","Dubrovniku"],"correct":0}
    ],
    fillBlanks: [
      {"id":"mpa11f01","sentence":"Država koja šalje diplomatsku misiju zove se država _______.","answer":"šiljateljica","hint":"Suprotno od države primateljice."},
      {"id":"mpa11f02","sentence":"Pristanak primateljice na osobu šefa misije naziva se _______.","answer":"agrément","hint":"Francuski izraz; primateljica ga može odbiti bez obrazloženja."},
      {"id":"mpa11f03","sentence":"Osobno pismo glavara šiljateljice glavaru primateljice zove se _______.","answer":"vjerodajnica","hint":"Predaje se na svečanoj audijenciji; od njezine predaje teče funkcija šefa misije."},
      {"id":"mpa11f04","sentence":"Osoba koja nije prihvatljiva primateljici proglašava se _______ non grata.","answer":"persona","hint":"Latinski izraz; prva riječ, imenica u nominativu."},
      {"id":"mpa11f05","sentence":"Svi šefovi misija u jednoj državi čine diplomatski _______.","answer":"zbor","hint":"Skup na čelu s doyenom."},
      {"id":"mpa11f06","sentence":"Diplomatska misija može biti veleposlanstvo, poslanstvo ili _______ poslova.","answer":"otpravništvo","hint":"Najniža vrsta misije; njome upravlja otpravnik poslova."},
      {"id":"mpa11f07","sentence":"Konvencija o specijalnim misijama donesena je _______. godine.","answer":"1969","hint":"Četiri znamenke; kraj šezdesetih godina 20. stoljeća."}
    ],
    learn: {
      id: "mpa11lrn",
      title: "Organi vanjskog zastupanja i diplomatska misija",
      content: `<h3>Organi države u međunarodnim odnosima</h3>
<p>Država kao pravna osoba djeluje kroz svoje organe. U međunarodnim odnosima razlikujemo <strong>unutarnje organe zastupanja</strong> i <strong>vanjske organe zastupanja</strong>.</p>
<table><thead><tr><th>Unutarnji organi</th><th>Vanjski organi</th></tr></thead><tbody>
<tr><td>glavar države</td><td>diplomatska predstavništva</td></tr>
<tr><td>vlada</td><td>konzularna predstavništva</td></tr>
<tr><td>ministar vanjskih poslova</td><td>misije pri međunarodnim organizacijama</td></tr>
<tr><td>najviše zakonodavno tijelo (parlament)</td><td>u izvanrednim situacijama (oružani sukob): vojni zapovjednici</td></tr>
</tbody></table>

<h3>Glavar države</h3>
<p><strong>Glavar države</strong> je najviši organ vanjskog zastupanja i predstavlja državu. Taj položaj je naslijeđe apsolutizma. U posjetu inozemstvu ukazuju mu se najviše počasti, ali <em>ne njemu osobno, nego državi koju zastupa</em>. Uživa i posebnu zaštitu: nepovredivost protiv napada na život, integritet i čast.</p>
<ul>
<li><strong>Kazneni imunitet je potpun</strong>: ne smije biti uhićen, pritvoren, pozvan na sud ni sudski gonjen.</li>
<li><strong>Građanski imunitet</strong> također postoji, ali ga se može odreći: ako se upusti u parnicu u kojoj je tužen, ako uloži protutužbu ili ako se sam pojavi kao tužitelj.</li>
<li>Pitanje imuniteta članova obitelji glavara i bivšeg glavara u inozemstvu je sporno: je li riječ o pravnoj obvezi ili o učtivosti.</li>
<li><strong>Izjave glavara države obvezuju državu.</strong></li>
</ul>
<p>Ovlasti <strong>Predsjednika RH</strong> (čl. 98. Ustava RH): surađuje s Vladom u oblikovanju i vođenju vanjske politike; odlučuje o osnivanju diplomatskih misija i konzularnih ureda (na prijedlog Vlade, uz supotpis predsjednika Vlade); odlučuje o imenovanju i opozivu šefova diplomatskih misija RH (uz supotpis predsjednika Vlade); prima vjerodajnice i opozivna pisma inozemnih šefova diplomatskih misija; izdaje patentna pisma šefovima konzularnih ureda RH i egzekvature šefovima stranih konzularnih ureda (na prijedlog ministra vanjskih poslova).</p>

<h3>Vlada, predsjednik vlade i ministar vanjskih poslova</h3>
<p><strong>Predsjednik vlade</strong> ne simbolizira svoju zemlju i ne ukazuju mu se počasti glavara države. Tijekom službenih posjeta inozemstvu po položaju je <strong>šef specijalne misije</strong>; Konvencija o specijalnim misijama (1969.) predviđa mu iste povlastice i imunitete kao članovima stalne diplomatske misije. Za vanjsko zastupanje ne treba punomoć, pa si države međusobno <em>notificiraju</em> promjene u osobi predsjednika vlade.</p>
<p><strong>Vlada RH</strong> vodi vanjsku i unutarnju politiku, utvrđuje prijedloge za osnivanje misija i konzularnih ureda te za postavljanje i opoziv njihovih šefova (i dostavlja ih Predsjedniku RH), određuje vrstu konzularnog ureda i konzularno područje (u dogovoru s državom primateljicom) te Uredbom o unutarnjem ustrojstvu uređuje ustroj službe vanjskih poslova.</p>
<p><strong>Ministar vanjskih poslova</strong> redovito je član vlade; povijesno se razvio iz funkcije tajnika apsolutističkih vladara. Rukovodi ministarstvom, pregovara i nadzire sastavljanje međunarodnih ugovora, nadređen je cjelokupnom diplomatskom osoblju u inozemstvu i štiti strane diplomatske predstavnike akreditirane u svojoj zemlji. Njegove izjave obvezuju državu, a ni on ne treba punomoć; promjene u njegovoj osobi također se notificiraju.</p>

<h3>Parlament</h3>
<p>Predstavničko tijelo nema šire pravo vanjskog zastupanja zbog utjecaja vlada, očuvanja tajnosti diplomacije i pregovora te čuvanja državnih i vojnih tajni. Međunarodno se povezuje kroz Interparlamentarnu uniju. <strong>Hrvatski sabor potvrđuje ugovore</strong> koji traže donošenje ili izmjenu zakona, vojne i političke naravi, koji financijski obvezuju RH ili kojima se međunarodnoj organizaciji ili savezu daju ovlasti izvedene iz Ustava.</p>

<h3>Diplomacija i diplomatsko pravo</h3>
<p>Diplomacija je aktivnost stara koliko i ljudsko društvo. Do kraja XVIII. stoljeća pojam „diplomacija“ bio je nepoznat (govorilo se o „pregovaranju“); prvi put se rabi 1796. kao aktivnost prikupljanja informacija, objašnjavanja namjera i stvaranja naklonosti. Prva stalna diplomatska misija: Milano u Genovi (1455.); prvo ministarstvo vanjskih poslova: Francuska, 1626. Tada diplomati postaju državni službenici, a razvoj prerasta okvir dvorske diplomacije. Danas se razlikuju bilateralna, multilateralna, summit, ekonomska i javna diplomacija.</p>
<p><strong>Diplomatsko pravo</strong> je skup pravila međunarodnog prava o pravima i obvezama država u diplomatskim odnosima, funkcijama misije te privilegijama i imunitetima agenata i drugih članova misije, plus pravila unutarnjeg prava o organizaciji diplomatske službe.</p>
<p>Najvažniji izvori:</p>
<ul>
<li>Bečka konvencija o diplomatskim odnosima (1961.)</li>
<li>Bečka konvencija o konzularnim odnosima (1963.)</li>
<li>Konvencija o specijalnim misijama (1969.)</li>
<li>Bečka konvencija o predstavljanju država u odnosima s univerzalnim međunarodnim organizacijama (1975.)</li>
</ul>

<h3>Pravo poslanstva i diplomatska misija</h3>
<p><strong>Pravo poslanstva</strong> je pravo države da prima strane diplomatske predstavnike (pasivno) i šalje svoje (aktivno). Ne postoji obveza stupanja u diplomatske odnose; uspostavljaju se na temelju uzajamnog pristanka. Država može imenovati istog šefa misije u više država, a više država istog šefa u jednoj primateljici, ako primateljice na to pristanu.</p>
<p><strong>Diplomatska misija</strong> je stalno zastupstvo jednog međunarodnog subjekta (šiljateljice) kod drugog subjekta (države primateljice ili međunarodne organizacije), bez obzira na rang misije i njezina šefa. Vrste: <strong>veleposlanstva</strong> (ambasade), <strong>poslanstva</strong> i <strong>otpravništva poslova</strong>.</p>
<p><strong>Funkcije misije:</strong> predstavljanje šiljateljice u primateljici; pregovaranje s primateljicom; zaštita interesa šiljateljice i njezinih građana; prikupljanje obavijesti svim dopuštenim sredstvima; unapređivanje prijateljskih odnosa.</p>

<h3>Šefovi misija i diplomatski zbor</h3>
<table><thead><tr><th>Razred</th><th>Šef misije</th><th>Akreditiran kod</th></tr></thead><tbody>
<tr><td>1.</td><td>veleposlanik (ambasador, poklisar) ili nuncij</td><td>šef države</td></tr>
<tr><td>2.</td><td>poslanik (ministar) ili internuncij</td><td>šef države</td></tr>
<tr><td>3.</td><td>otpravnik poslova (stalni; razlikuje se od otpravnika ad interim)</td><td>ministar vanjskih poslova</td></tr>
</tbody></table>
<p>Razlike među razredima danas postoje samo u pogledu prvenstva i etikete (nakon II. svjetskog rata razlike se napuštaju).</p>
<p><strong>Diplomatski zbor (kor)</strong> čine svi šefovi diplomatskih misija u jednoj zemlji; ima protokolarnu funkciju i pravo prvenstva. <strong>Doyen</strong> je šef misije najvišeg razreda koji je na tom položaju neprekidno proveo najdulje vrijeme; u pretežito katoličkim zemljama po običaju je to nuncij Svete Stolice. Ostali dobivaju rang u svakom razredu prema danu i času predaje vjerodajnice. Prema <strong>čl. 16. Bečke konvencije o diplomatskim odnosima</strong> šefovi misija imaju prvenstvo u svom razredu prema datumu i satu preuzimanja funkcija (čl. 13.), a promjena vjerodajnice bez promjene razreda na prvenstvo ne utječe. Taj članak ne dira praksu koju primateljica prihvaća glede prvenstva predstavnika Svete Stolice; zato je u pretežito katoličkim državama doyen običajno nuncij.</p>

<h3>Uspostava misije i početak funkcije</h3>
<ul>
<li>Šiljateljica traži <strong>agrément</strong> (pristanak) primateljice; primateljica ga može odbiti bez obrazloženja.</li>
<li>Do dolaska šefa misije posao često vodi diplomatski djelatnik „niže razine“, privremeni otpravnik poslova (ad interim).</li>
<li><strong>Vjerodajnica</strong> je osobno pismo glavara šiljateljice glavaru primateljice; predaje se na svečanoj audijenciji. <strong>Od trenutka predaje vjerodajnice počinje teći funkcija šefa misije.</strong> Veleposlanici i poslanici predaju je glavaru države, stalni otpravnici poslova ministru vanjskih poslova.</li>
<li>Slijedi posjet doyenu diplomatskog zbora i poštivanje mjesnih običaja (dan odmora, post, boje, simboli).</li>
</ul>

<h3>Prestanak dužnosti šefa misije</h3>
<table><thead><tr><th>Redovito</th><th>Izvanredno</th></tr></thead><tbody>
<tr><td>istek mandata, premještaj, umirovljenje</td><td>prekid diplomatskih odnosa, rat, proglašenje persona non grata</td></tr>
</tbody></table>
<p><strong>Persona non grata:</strong> šiljateljica će osobu opozvati, a ako to ne učini, primateljica ima pravo izjaviti (bez obrazloženja) da je prestaje smatrati članom diplomatskog osoblja. Nekad se dostavljala putovnica, danas se češće ide na „odlazak na konzultacije“.</p>
<p><strong>Opozivno pismo</strong> postoji samo za redoviti opoziv: isprava kojom glavar šiljateljice opoziva šefa misije, paralelna vjerodajnici. Funkcija pravno prestaje, ali osoba uživa diplomatsku zaštitu dok unutar razumnog roka ne napusti primateljicu.</p>

<h3>Osoblje diplomatske misije</h3>
<ol>
<li><strong>šef misije</strong></li>
<li><strong>diplomatsko osoblje</strong> (npr. ministar savjetnik, savjetnik, 1.–3. tajnik, ataše, uključujući vojne, gospodarske i kulturne atašee) — zajedno sa šefom čine <em>diplomatske predstavnike</em>, uglavnom državljane šiljateljice</li>
<li><strong>administrativno i tehničko osoblje</strong> (referenti, tajnice, blagajnici, prevoditelji)</li>
<li><strong>poslužno osoblje</strong> (vratari, čistači, vozači) i privatna posluga</li>
</ol>
<p>Dolazak i odlazak osoblja (i obitelji) notificira se primateljici. Za manje povjerljive poslove može se angažirati i mjesno osoblje (također uz notifikaciju). Broj članova misije utvrđuje se sporazumom. Uobičajeni rang: papinski nuncij, veleposlanik, poslanik, stalni otpravnik poslova, privremeni otpravnik poslova, ministar savjetnik, savjetnik, tajnici, ataše.</p>

<h3>Specijalne misije i misije pri međunarodnim organizacijama</h3>
<p><strong>Specijalne misije</strong> su ad hoc diplomacija koja se razvija nakon II. svjetskog rata: posjeti glavara, predsjednika vlade, ministara vanjskih poslova i stručnjaka radi pregovora, rješavanja spora ili sklapanja ugovora. Uređuje ih Konvencija iz 1969. Nepostojanje diplomatskih i konzularnih odnosa ne sprječava slanje specijalnih misija. Nepovredivost, povlastice i imuniteti članova i prostorija jednaki su onima stalnog diplomatskog osoblja.</p>
<p>Bečka konvencija iz 1975. uređuje <strong>stalne misije pri međunarodnim organizacijama</strong> (države ih mogu otvoriti ako to predviđaju pravila organizacije) te <strong>izaslanstva država</strong> u tijelima i na konferencijama organizacije, koja nalikuju specijalnim misijama.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Doyen – može li šef misije RH biti doyen u Londonu?</strong> Doyen je šef misije najvišeg razreda koji je najdulje neprekidno na položaju (Bečka konvencija 1961.). Međunarodne zabrane za šefa misije RH nema: može biti doyen ako je veleposlanik (najviši razred) i među njima je najdulje neprekidno na položaju. U pretežito katoličkim državama po običaju je doyen nuncij.</li>
<li><strong>Egzekvatura i vjerodajnica:</strong> vjerodajnica je akreditivno pismo glavara šiljateljice glavaru primateljice (šef diplomatske misije); egzekvatura je odobrenje primateljice konzularnom uredu (vidi sljedeću kategoriju).</li>
<li><strong>Diplomatske funkcije:</strong> predstavljanje, zaštita interesa, pregovaranje, prikupljanje obavijesti, unapređenje odnosa.</li>
</ul>`
    }
  },

  povlasticeKonzuli: {
    id: "mpa12cat",
    name: "Diplomatske povlastice i imuniteti; konzularno pravo",
    icon: "fa-passport",
    color: "#a16207",
    flashcards: [
      {"id":"mpa12c01","question":"Koja je svrha diplomatskih privilegija i imuniteta?","answer":"Osigurati djelotvorno obavljanje dužnosti diplomatskih predstavnika kao predstavnika država, a ne stvoriti povlašten položaj pojedincima.","explanation":"Funkcionalna svrha; pravila vrijede kao opće običajno pravo i za države izvan konvencije."},
      {"id":"mpa12c02","question":"Tko i što uživa diplomatske privilegije i imunitete?","answer":"Diplomatski agenti i njihove obitelji, prostorije, dokumenti, arhivi, valiza i imovina misije te, uz ograničenja, ostalo osoblje.","explanation":"Ostalo osoblje: administrativno, tehničko i poslužno."},
      {"id":"mpa12c03","question":"Koliko traju privilegije i imuniteti diplomatskog agenta?","answer":"Cijelo vrijeme dok službeno boravi u primateljici, do napuštanja zemlje.","explanation":"Odnose se na sve vezano uz funkciju, privatni stan, dopisivanje i imovinu."},
      {"id":"mpa12c04","question":"Kakav je kazneni imunitet diplomatskog agenta?","answer":"Potpun: ne smije se uhititi, pritvoriti ni suditi mu, i za djela izvan obavljanja službe.","explanation":"Primateljica ga može proglasiti persona non grata, a za obična djela može mu se suditi u vlastitoj državi."},
      {"id":"mpa12c05","question":"Diplomat je iz nehaja počinio kazneno djelo. Može li mu se suditi u primateljici?","answer":"Ne, izuzet je od kaznene sudbenosti primateljice; ona ga može proglasiti persona non grata.","explanation":"Odgovornost ostaje u državi šiljateljici; imunitet vrijedi i za djela izvan službe."},
      {"id":"mpa12c06","question":"Od kojih je građanskih i upravnih tužbi diplomat NE izuzet?","answer":"Tužbi o privatnim nekretninama u primateljici, o nasljeđivanju i o profesionalnoj djelatnosti izvan službenih funkcija.","explanation":"Inače je izuzet od građanske i upravne sudbenosti."},
      {"id":"mpa12c07","question":"Koji imunitet uživa administrativno i tehničko osoblje misije?","answer":"Potpun kazneni imunitet; građanski i upravni samo za djela izvršena u obavljanju funkcija (funkcionalni imunitet; čl. 37. st. 2.).","explanation":"Poslužno osoblje uživa samo funkcionalni imunitet, za djela u obavljanju dužnosti (čl. 37. st. 3.)."},
      {"id":"mpa12c08","question":"Što vrijedi za prostorije misije?","answer":"Nepovredive su: ulazak i pretres samo uz odobrenje šefa misije; primateljica ih mora štititi; smiju isticati zastavu i grb.","explanation":"Prostorije se ne smiju koristiti na način nespojiv s funkcijama misije."},
      {"id":"mpa12c09","question":"Što vrijedi za arhive i dokumente misije?","answer":"Nepovredivi su u svako doba i gdje god se nalazili, čak i pri prekidu diplomatskih odnosa ili oružanom sukobu.","explanation":"Primateljica ih mora štititi i poštivati."},
      {"id":"mpa12c10","question":"Što je diplomatska valiza?","answer":"Pošta i pošiljke misije s vidljivim vanjskim oznakama; smiju sadržavati samo diplomatske dokumente ili predmete za službenu uporabu; ne smije se otvoriti ni zadržati.","explanation":"Diplomatski kurir se ne smije uhititi ni pritvoriti, a nepovredivost prestaje predajom valize."},
      {"id":"mpa12c11","question":"Tko i što uživa pravo komuniciranja kod diplomatskih misija?","answer":"Misija: primateljica mora dopustiti i štititi njezino općenje za sve službene svrhe, uz kurire i šifrirane poruke.","explanation":"Sloboda kretanja članova misije ograničena je samo u zabranjenim zonama zbog državne sigurnosti."},
      {"id":"mpa12c12","question":"Što je diplomatski azil?","answer":"Azil kojeg država daje političkom bjeguncu u svojem diplomatskom predstavništvu; ne priznaje se po općem međunarodnom pravu.","explanation":"Posljedica fikcije eksteritorijalnosti; regionalni običaj u Latinskoj Americi."},
      {"id":"mpa12c13","question":"Što je konzularno pravo?","answer":"Skup međunarodnopravnih pravila o odnosima konzularnih predstavništava te pravima i obvezama članova konzularnog ureda prema primateljici.","explanation":"Glavni izvor je Bečka konvencija o konzularnim odnosima (1963.)."},
      {"id":"mpa12c14","question":"Kako se uspostavljaju konzularni odnosi i jesu li vezani za diplomatske?","answer":"Temelje se na uzajamnom pristanku država i mogu postojati neovisno o diplomatskim odnosima.","explanation":"Konzularni uredi se obraćaju uglavnom mjesnim tijelima primateljice."},
      {"id":"mpa12c15","question":"Koje su vrste konzularnih ureda?","answer":"Generalni konzulat, konzulat, vicekonzulat i konzularna agencija.","explanation":"Broj osoblja mora biti normalan i razuman."},
      {"id":"mpa12c16","question":"Koje su vrste konzula i po čemu se razlikuju?","answer":"Konzuli po zvanju (karijerni, državni službenici šiljateljice) i počasni (uglavnom državljani primateljice s drugim zanimanjem).","explanation":"Počasni konzul ima manji opseg privilegija, ne i za članove obitelji, i ne mora biti plaćen."},
      {"id":"mpa12c17","question":"Što su patentno pismo i egzekvatura?","answer":"Patentno pismo izdaje šiljateljica za šefa ureda; egzekvatura je odobrenje primateljice da obavlja funkcije.","explanation":"Egzekvaturu izdaje primateljica kao odgovor na patentno pismo; vjerodajnica je pak pismo glavara za šefa diplomatske misije."},
      {"id":"mpa12c18","question":"Po čemu se razlikuju egzekvatura i vjerodajnica?","answer":"Vjerodajnica: glavar šiljateljice glavaru primateljice za šefa misije; egzekvatura: odobrenje primateljice šefu konzularnog ureda.","explanation":"Egzekvatura odgovara na patentno pismo šiljateljice."},
      {"id":"mpa12c19","question":"Kakav je imunitet od sudbenosti karijernih konzularnih dužnosnika?","answer":"Samo funkcionalni: za djela počinjena u obavljanju službe; za ostala djela odgovaraju primateljici.","explanation":"Razlika prema diplomatima koji imaju potpun osobni kazneni imunitet."},
      {"id":"mpa12c20","question":"Kada se smije uhititi ili pritvoriti karijerni konzularni dužnosnik?","answer":"Do suđenja samo za teško kazneno djelo i na temelju odluke nadležne sudbene vlasti; postupak se pokreće u najkraćem roku.","explanation":"O uhićenju, pritvoru ili postupku primateljica odmah obavještava šefa ureda (čl. 42.); inače zatvor samo u izvršenju pravomoćne odluke (čl. 41. st. 2.)."},
      {"id":"mpa12c21","question":"Zašto prometna šteta ne ulazi u funkcionalni imunitet konzula?","answer":"Građanska tužba za naknadu štete od prometne nesreće i tužba iz ugovora u osobnom svojstvu izuzeti su od imuniteta.","explanation":"Konzul mora ispunjavati i obveze osiguranja od odgovornosti za vozila, brodove i zrakoplove."},
      {"id":"mpa12c22","question":"Kako se razlikuje svjedočenje karijernog konzula i počasnog konzula?","answer":"Karijerni se može očitovati pismeno ili tražiti ispitivanje u uredu/stanu; počasni se mora odazvati pozivu bez tih mogućnosti.","explanation":"Nijedan nije dužan svjedočiti o činjenicama koje se odnose na konzularne funkcije."},
      {"id":"mpa12c23","question":"Koje su konzularne funkcije?","answer":"Zaštita interesa države i građana, putovnice i vize, matičar i javni bilježnik, nadzor nad brodovima i zrakoplovima, poticanje odnosa.","explanation":"Uključuje i prikupljanje podataka dopuštenim sredstvima te zastupanje građana pred sudovima."},
      {"id":"mpa12c24","question":"Može li se odreći imuniteta diplomatskog agenta i tko to čini (čl. 32. Bečke konvencije o diplomatskim odnosima)?","answer":"Da: odriče se država šiljateljica, i to uvijek izričito. Pokretanjem postupka agent gubi imunitet za izravno povezanu protutužbu.","explanation":"Odricanje od imuniteta od sudbenosti ne obuhvaća ovrhu presude: za nju je potrebno zasebno odricanje."},
      {"id":"mpa12c25","question":"Što je nepovredivo kod konzularnih prostorija (čl. 31. Bečke konvencije o konzularnim odnosima)?","answer":"Samo dio prostorija koji se isključivo koristi za rad ureda; vlasti ne smiju ući bez pristanka šefa ureda (pristanak se pretpostavlja kod požara).","explanation":"Primateljica ih mora štititi od provale i oštećenja; izuzete su od rekvizicije za obranu ili javnu korist."},
      {"id":"mpa12c26","question":"Po čemu se konzularna valiza razlikuje od diplomatske (čl. 35. st. 3.)?","answer":"Ne otvara se i ne zadržava, ali uz ozbiljnu sumnju vlasti mogu zahtijevati otvaranje u nazočnosti predstavnika šiljateljice; ako odbije, vraća se.","explanation":"Diplomatska valiza ne smije se ni otvoriti ni zadržati (čl. 27. st. 3. Bečke konvencije o diplomatskim odnosima)."}
    ],
    quiz: [
      {"id":"mpa12q01","question":"Imunitet diplomatskog agenta od kaznene sudbenosti države primateljice odnosi se na:","options":["samo djela počinjena u obavljanju službe","samo prekršaje u prometu","sva djela, i ona izvan obavljanja službene dužnosti","samo djela počinjena protiv državljana šiljateljice"],"correct":2},
      {"id":"mpa12q02","question":"Diplomat ne uživa imunitet od građanske sudbenosti u sporu o:","options":["ugovoru o zakupu prostorija same misije","privatnoj nekretnini u primateljici","naknadi za službeno putovanje članova","službenom dopisivanju misije s vladom"],"correct":1},
      {"id":"mpa12q03","question":"Što se smije sadržavati u diplomatskoj valizi?","options":["osobne stvari članova misije i članova njihovih obitelji","novac za privatne potrebe osoblja misije i njihovih obitelji","diplomatski dokumenti i predmeti za službenu uporabu","roba namijenjena prodaji na tržištu države primateljice"],"correct":2},
      {"id":"mpa12q04","question":"Diplomatski azil prema općem međunarodnom pravu:","options":["obvezan je za sve države","dopušten je samo za šefove država","dopušten je uz odobrenje Vijeća sigurnosti","ne priznaje se, osim kao regionalni običaj"],"correct":3},
      {"id":"mpa12q05","question":"Egzekvaturu šefu konzularnog ureda izdaje:","options":["država primateljica","država šiljateljica","ministar vanjskih poslova šiljateljice","doyen konzularnog zbora"],"correct":0},
      {"id":"mpa12q06","question":"Patentno (proviziono) pismo potvrđuje:","options":["odobrenje primateljice za rad šefa ureda","svojstvo šefa konzularnog ureda i podatke o njemu","imunitet članova obitelji svih konzula","prestanak funkcije šefa diplomatske misije u zemlji"],"correct":1},
      {"id":"mpa12q07","question":"Karijerni konzularni dužnosnik uživa imunitet od sudbenosti:","options":["potpun, jednako kao diplomatski agent","samo za građanske sporove","samo za djela u obavljanju službe","samo ako ga odobri primateljica"],"correct":2},
      {"id":"mpa12q08","question":"Koja je razlika počasnog konzula u odnosu na karijernog pri svjedočenju?","options":["ne može zatražiti ispitivanje u svom stanu","ne mora se odazvati pozivu na svjedočenje","dužan je svjedočiti o svim konzularnim aktima","može dati pismenu izjavu umjesto dolaska"],"correct":0},
      {"id":"mpa12q09","question":"Konzularni dužnosnik ne uživa funkcionalni imunitet u tužbi za:","options":["izdavanje putovnice državljaninu šiljateljice","naknadu štete iz prometne nesreće","ovjeru isprave kao javni bilježnik","vođenje matičnih knjiga"],"correct":1},
      {"id":"mpa12q10","question":"Počasni konzuli su najčešće:","options":["državni službenici države šiljateljice","članovi diplomatskog zbora primateljice","državljani države primateljice","osobe bez ikakvog imuniteta"],"correct":2},
      {"id":"mpa12q11","question":"Koja je funkcija specifična za konzularni ured, a ne za diplomatsku misiju?","options":["pregovaranje s vladom primateljice o ugovorima","predstavljanje šiljateljice u primateljici pred glavarom","unapređivanje prijateljskih odnosa među državama","izdavanje viza i nadzor nad plovilima"],"correct":3},
      {"id":"mpa12q12","question":"Konzularni odnosi mogu postojati:","options":["neovisno o diplomatskim odnosima","samo uz uspostavljene diplomatske odnose","samo među državama članicama UN-a","samo uz odobrenje međunarodne organizacije"],"correct":0},
      {"id":"mpa12q14","question":"Prema čl. 32. Bečke konvencije o diplomatskim odnosima, odricanje od imuniteta diplomatskog agenta od sudbenosti:","options":["može dati sam agent prešutnim ponašanjem pred sudom","daje država primateljica nakon odluke svog vrhovnog suda","pretpostavlja se kad agent ne istakne imunitet u postupku","daje država šiljateljica i uvijek mora biti izričito"],"correct":3},
      {"id":"mpa12q15","question":"Po čemu se konzularna valiza razlikuje od diplomatske?","options":["uz ozbiljnu sumnju može se otvoriti u nazočnosti predstavnika šiljateljice","smije sadržavati osobne stvari svih članova konzularnog ureda i njihovih obitelji","primateljica je smije zadržati do završetka sudskog postupka protiv članova ureda","na zahtjev suda otvara se bez ikakve nazočnosti predstavnika šiljateljice ureda"],"correct":0},
      {"id":"mpa12q13","question":"Poslužno osoblje konzularnog ureda uživa:","options":["potpun kazneni imunitet","imunitet od sudbenosti, ali ne za sva djela","nikakav imunitet od sudbenosti","imunitet samo za članove obitelji"],"correct":2}
    ],
    fillBlanks: [
      {"id":"mpa12f01","sentence":"Imunitet administrativnog i tehničkog osoblja za djela u službi zove se _______ imunitet.","answer":"funkcionalni","hint":"Suprotno od potpunog (osobnog) imuniteta."},
      {"id":"mpa12f02","sentence":"Diplomatski _______ prenosi poštu misije i ne smije se uhititi ni pritvoriti.","answer":"kurir","hint":"Osoba koja nosi valizu."},
      {"id":"mpa12f03","sentence":"Odobrenje primateljice šefu konzularnog ureda zove se _______.","answer":"egzekvatura","hint":"Odgovor na patentno pismo."},
      {"id":"mpa12f04","sentence":"Konzuli koji su državni službenici šiljateljice i taj posao obavljaju kao jedino zanimanje zovu se konzuli po _______.","answer":"zvanju","hint":"Još se zovu karijerni."},
      {"id":"mpa12f05","sentence":"Najniža vrsta konzularnog ureda je konzularna _______.","answer":"agencija","hint":"Nakon generalnog konzulata, konzulata i vicekonzulata."},
      {"id":"mpa12f06","sentence":"Bečka konvencija o konzularnim odnosima donesena je _______. godine.","answer":"1963","hint":"Četiri znamenke; početak šezdesetih godina 20. stoljeća."},
      {"id":"mpa12f07","sentence":"Konzularni dužnosnik smije se uhititi samo za teško kazneno djelo i na temelju odluke nadležne _______ vlasti.","answer":"sudbene","hint":"Pridjev u genitivu; kakva vlast odlučuje o uhićenju."},
      {"id":"mpa12f08","sentence":"Odricanje od imuniteta diplomatskog agenta prema čl. 32. Bečke konvencije mora uvijek biti _______.","answer":"izričito","hint":"Ne smije se zaključiti iz šutnje ni iz ponašanja."}
    ],
    learn: {
      id: "mpa12lrn",
      title: "Diplomatske povlastice i imuniteti; konzularno pravo",
      content: `<h3>Svrha i opseg diplomatskih povlastica</h3>
<p>Privilegije i imuniteti priznaju se diplomatskim agentima i članovima njihovih obitelji, prostorijama misije, dokumentima, arhivima, valizi i imovini misije te administrativnom, tehničkom i poslužnom osoblju (uz ograničenja u odnosu na diplomatsko osoblje). Njihova je <strong>svrha funkcionalna</strong>: ne stvara se povlašten položaj pojedincima, nego se osigurava djelotvorno obavljanje dužnosti diplomatskih predstavnika kao predstavnika država. Pravila Bečke konvencije o diplomatskim odnosima (1961.) vrijede i kao opće običajno pravo, pa obvezuju i države koje nisu stranke konvencije ili je naknadno otkažu.</p>

<h3>Osobni imunitet diplomatskog agenta</h3>
<ul>
<li>Povlastice traju cijelo vrijeme dok osoba službeno boravi u primateljici, do napuštanja zemlje. Odnose se na sve vezano uz funkciju, privatni stan, dopisivanje i imovinu.</li>
<li><strong>Osobna nepovredivost:</strong> zabrana pritvaranja, uhićenja i suđenja. Izuzetak je osoba proglašena <em>persona non grata</em>. Pitanje prekršajne odgovornosti u skripti ostaje otvoreno. Prema ispitnom odgovoru, agent zatečen u fizičkom napadu na drugu osobu ili u izvršenju zločina smije se nakratko zadržati i odmah pustiti.</li>
<li><strong>Kaznena sudbenost:</strong> diplomat je izuzet od kaznene sudbenosti primateljice za <em>sva</em> djela, pa i ona izvan obavljanja službene dužnosti. Za obična kaznena djela može mu se suditi u vlastitoj državi.</li>
<li><strong>Građanska i upravna sudbenost:</strong> izuzeće vrijedi, osim kod tužbi o (a) privatnim nekretninama na području primateljice, (b) nasljeđivanju i (c) profesionalnoj djelatnosti koju obavlja u primateljici izvan službenih funkcija.</li>
<li>Izuzet je i od propisa o socijalnom osiguranju te poreza i taksi (uz iznimke iz Konvencije).</li>
<li><strong>Odricanje (čl. 32.):</strong> od imuniteta od sudbenosti odriče se država šiljateljica, i to uvijek izričito. Agent koji sam pokrene postupak ne može se pozivati na imunitet glede izravno povezane protutužbe. Odricanje od imuniteta od sudbenosti ne podrazumijeva odricanje od imuniteta od ovrhe, za koju je potrebno zasebno odricanje.</li>
<li>Za djela u obavljanju službe imunitet ostaje i nakon prestanka funkcije; ostale povlastice traju do odlaska iz zemlje ili isteka razumnog roka za odlazak (čl. 39. st. 2.).</li>
</ul>
<p>Na ispitnom pitanju o diplomatu koji je kazneno djelo počinio iz nehaja odgovor je dakle: <strong>ne može mu se suditi u primateljici</strong> jer uživa potpun kazneni imunitet (i za djela izvan službe); primateljica ga može proglasiti <em>persona non grata</em>, a odgovornost se može ostvariti u državi šiljateljici.</p>

<h3>Ostalo osoblje misije</h3>
<table><thead><tr><th>Kategorija</th><th>Imunitet od sudbenosti</th></tr></thead><tbody>
<tr><td>diplomatsko osoblje</td><td>potpun kazneni; građanski i upravni uz tri iznimke</td></tr>
<tr><td>administrativno i tehničko osoblje</td><td>potpun kazneni (čl. 37. st. 2.); građanski i upravni samo za djela u obavljanju dužnosti (funkcionalni imunitet)</td></tr>
<tr><td>poslužno osoblje</td><td>samo funkcionalni imunitet, za djela u obavljanju dužnosti (čl. 37. st. 3.)</td></tr>
</tbody></table>
<p>Službena putovnica koja se izdaje administrativnom i tehničkom osoblju osigurava mu privilegije i imunitete (ne i mjesnom osoblju). Prema ispitnom popisu za ovu skupinu stoji samo funkcionalni imunitet za građansku sudbenost; Konvencija (čl. 37. st. 2.) uz to daje i potpun kazneni imunitet, pa vrijedi tekst Konvencije.</p>

<h3>Prostorije, imovina i arhiv misije</h3>
<ul>
<li>Prostorije imaju pravo isticati <strong>zastavu i grb</strong> (i na prijevoznim sredstvima); vrijeđanje državnih amblema povreda je međunarodnog prava.</li>
<li><strong>Nepovredivost:</strong> zabrana ulaska i pretresa bez odobrenja šefa misije; prostorije, njihov namještaj, ostala imovina i prijevozna sredstva izuzeti su od pretresa, rekvizicije, pljenidbe i ovrhe (čl. 22.). Primateljica je dužna štititi misiju svojim redarstvenim snagama, čak i pri prekidu diplomatskih odnosa ili oružanom sukobu.</li>
<li>Zabranjeno je koristiti prostorije na način nespojiv s funkcijama misije; misija poštuje zakone i običaje primateljice.</li>
<li><strong>Arhivi i dokumenti</strong> nepovredivi su u svako doba i gdje god se nalazili (čl. 24.).</li>
</ul>

<h3>Sloboda komuniciranja i diplomatska valiza</h3>
<p>Primateljica mora dopustiti i štititi <strong>općenje misije za sve službene svrhe</strong>. Misija smije koristiti sva pogodna sredstva, uključujući diplomatske kurire i kodirane ili šifrirane poruke. Sloboda kretanja i putovanja osigurana je svim članovima misije, osim u područjima čiji je pristup zabranjen ili ograničen radi državne sigurnosti.</p>
<p><strong>Diplomatska valiza</strong> (kurirsko pismo, pošta, pošiljke i kurirska prtljaga s vidljivim vanjskim oznakama) smije sadržavati <strong>samo diplomatske dokumente i predmete namijenjene službenoj uporabi</strong> (čl. 27. st. 4.); ne smije se otvoriti ni zadržati (čl. 27. st. 3.). Opravdanost rendgenske provjere je sporna. Kurir se ne smije uhititi ni pritvoriti, a njegova nepovredivost prestaje predajom valize.</p>

<h3>Diplomatski azil</h3>
<p><strong>Diplomatski azil</strong> je azil koji država daje političkom bjeguncu u svojem diplomatskom predstavništvu, kao posljedica fikcije eksteritorijalnosti. Po općem međunarodnom pravu se <em>ne priznaje</em>; postoji kao partikularni (regionalni) običaj u Latinskoj Americi. Davanje azila ostaje diskrecijsko pravo države, a sporno je dovodi li do povrede suvereniteta teritorijalne države.</p>

<h3>Konzularno pravo: pojam i uspostava odnosa</h3>
<p><strong>Konzularno pravo</strong> je skup međunarodnopravnih pravila o odnosima konzularnih predstavništava te pravima i obvezama članova konzularnog ureda prema državi primateljici i njezinim tijelima. Konzularni odnosi temelje se na uzajamnom pristanku država i mogu postojati <strong>neovisno o diplomatskim odnosima</strong>. Uredi se otvaraju pretežito s ovlastima za dio područja ili za cijeli teritorij, a obraćaju se uglavnom mjesnim tijelima primateljice. Glavni izvor je Bečka konvencija o konzularnim odnosima (1963.).</p>
<p>Vrste ureda: <strong>generalni konzulat, konzulat, vicekonzulat, konzularna agencija.</strong> Broj osoblja mora biti normalan i razuman.</p>

<h3>Vrste konzula</h3>
<table><thead><tr><th></th><th>Konzul po zvanju (karijerni)</th><th>Počasni konzul</th></tr></thead><tbody>
<tr><td>Tko je</td><td>državni službenik šiljateljice kojemu je konzularni posao jedino zanimanje</td><td>obično državljanin primateljice, slobodno zanimanje, društveni ugled i tradicija</td></tr>
<tr><td>Naknada</td><td>plaća</td><td>ne mora biti plaćen; može zadržati dio pristojbi</td></tr>
<tr><td>Povlastice</td><td>uži opseg nego diplomati</td><td>manji opseg; ne vrijede za članove obitelji</td></tr>
</tbody></table>
<p>Konzul ne predstavlja svoju državu, nema diplomatsku važnost i nije akreditiran kod glavara države ni ministra vanjskih poslova primateljice; obavlja tehničke funkcije važne za dvostrane sporazume.</p>

<h3>Imenovanje šefa konzularnog ureda: patentno pismo i egzekvatura</h3>
<p>Šiljateljica izdaje <strong>patentno (proviziono) pismo</strong> koje potvrđuje svojstvo šefa konzularnog ureda s osnovnim podacima o njemu i uredu (područje, kategorija, sjedište). Primateljica izdaje <strong>egzekvaturu</strong> i dostavlja je nadležnim organima: to je odobrenje šefu da obavlja svoje funkcije. Prvenstvo (preseans) šefova konzularnih ureda određuje se prema razredu, a unutar razreda prema datumu izdavanja egzekvature (konzularni zbor).</p>
<table><thead><tr><th></th><th>Vjerodajnica</th><th>Egzekvatura</th></tr></thead><tbody>
<tr><td>Za koga</td><td>šef diplomatske misije</td><td>šef konzularnog ureda</td></tr>
<tr><td>Tko izdaje</td><td>glavar šiljateljice</td><td>primateljica (odgovor na patentno pismo)</td></tr>
<tr><td>Kome</td><td>glavaru primateljice</td><td>šiljateljici / nadležnim organima</td></tr>
</tbody></table>

<h3>Zaštita konzularnih prostorija i arhiva</h3>
<p>Konzularni ured je nepovrediv u mjeri koju određuje Bečka konvencija iz 1963. (čl. 31.): vlasti primateljice ne smiju ući samo u <strong>onaj dio prostorija koji se isključivo koristi za rad ureda</strong>, osim uz pristanak šefa ureda; pristanak se pretpostavlja kod požara ili druge elementarne nepogode. Primateljica mora poduzeti sve potrebne mjere da spriječi nasilno zaposjedanje ili oštećenje ureda, a prostorije su izuzete od rekvizicije za obranu ili javnu korist. Šiljateljica ured smije koristiti samo za konzularne svrhe. Ured ima pravo isticati zastavu i grb; arhivi i dokumenti nepovredivi su u svako vrijeme, kao i kod diplomatske misije. Šiljateljica smije komunicirati sa svojom vladom, misijama i uredima, a ured se obraća mjesnim tijelima (čl. 35. i 38.). <strong>Konzularna valiza</strong> ne smije se otvarati ni zadržavati, ali ako vlasti imaju ozbiljan razlog vjerovati da sadrži nešto drugo osim službene pošte i predmeta za službenu uporabu, mogu zahtijevati da je u njihovoj nazočnosti otvori ovlašteni predstavnik šiljateljice; ako šiljateljica to odbije, valiza se vraća u mjesto podrijetla (čl. 35. st. 3.). To je razlika prema diplomatskoj valizi, koja se ne smije ni otvoriti ni zadržati.</p>

<h3>Povlastice i imuniteti karijernih konzula</h3>
<ul>
<li>Primateljica postupa s dužnim poštovanjem i štiti dužnosnika, njegovu slobodu i dostojanstvo; opseg povlastica je uži, a uži je i krug osoba koje ih uživaju.</li>
<li><strong>Trajanje:</strong> od ulaska na područje primateljice radi stupanja na dužnost (ili preuzimanja dužnosti) do odlaska ili isteka razumnog roka koji odredi primateljica.</li>
<li><strong>Imunitet od sudbenosti (čl. 43.):</strong> ako dvostranim ugovorom nije drukčije uređeno, konzularni dužnosnici i službenici uživaju imunitet <em>samo za djela počinjena u obavljanju konzularnih funkcija</em> (funkcionalni imunitet). Poslužno osoblje ne uživa imunitet od sudbenosti. Šiljateljica se može odreći imuniteta, izričito i pisano priopćeno primateljici (čl. 45.).</li>
<li><strong>Osobna nepovredivost (čl. 41.):</strong> nema uhićenja ni pritvora do suđenja, osim za teško kazneno djelo i na temelju odluke nadležne sudbene vlasti; tada se postupak pokreće u najkraćem roku. U ostalim slučajevima zatvor ili drugo ograničenje slobode moguće je tek u izvršenju pravomoćne sudske odluke. Dužnosnik se mora pojaviti pred tijelima kad je protiv njega pokrenut kazneni postupak, ali uz poštovanje njegova položaja. O uhićenju, pritvoru ili postupku primateljica odmah obavještava šefa ureda, a ako je on sam u pitanju, šiljateljicu diplomatskim putem (čl. 42.).</li>
<li><strong>Građanska sudbenost:</strong> imunitet za djela u službi, osim tužbe iz ugovora sklopljenog u osobnom svojstvu i tužbe za naknadu štete iz prometne nesreće (prometne štete ne spadaju u funkcionalni imunitet).</li>
<li><strong>Svjedočenje:</strong> može se pozvati kao svjedok, ali nije dužan svjedočiti o činjenicama i dokumentima o konzularnoj funkciji niti pokazivati službene dopise. Karijerni dužnosnik može dati pismeno očitovanje i tražiti ispitivanje u uredu ili stanu; ako odbije svjedočiti, ne smije se primijeniti prisilna mjera ni sankcija. Taj povoljniji položaj nemaju ostali službenici ni počasni konzuli.</li>
</ul>

<h3>Počasni konzuli</h3>
<p>Počasni konzuli konzularnu dužnost obavljaju uz svoju redovitu profesiju, uglavnom stalno borave u mjestu sjedišta, često su državljani primateljice i ne primaju naknadu. Arhivi i dokumenti nepovredivi su pod uvjetom da su <strong>odvojeni</strong> od ostalih spisa i privatnog dopisivanja. Imunitet od sudbenosti isti je kao kod karijernih (samo za djela u službi), ali se počasni konzul <strong>mora odazvati pozivu na svjedočenje</strong>, ne može tražiti ispitivanje u stanu ili uredu ni dati pismenu izjavu, no nije dužan svjedočiti o činjenicama konzularnih funkcija. Pri pritvaranju postupak se pokreće u najkraćem roku, uz obaveznu notifikaciju, ali ga ne štiti ograničenje primjenjivo na karijernog konzula.</p>

<h3>Konzularne funkcije</h3>
<ul>
<li>zaštita interesa države, njezinih državljana i pravnih osoba u primateljici</li>
<li>izdavanje putovnica i viza</li>
<li>matičar i javni bilježnik; predstavljanje građana pred sudovima</li>
<li>pomoć i inspekcija brodova i zrakoplova šiljateljice</li>
<li>poticanje gospodarskih, trgovinskih, kulturnih i znanstvenih odnosa te unapređivanje prijateljskih odnosa</li>
<li>prikupljanje podataka svim dopuštenim sredstvima</li>
<li>sve druge radnje predviđene dvostranim sporazumima ili koje primateljica ne zabranjuje</li>
</ul>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Razlika konzularnog i diplomatskog imuniteta:</strong> diplomat je izuzet od kaznene sudbenosti za sva djela, pa i izvan službe; konzul samo za djela u obavljanju konzularnih funkcija, a za ostala je odgovoran primateljici. Konzul za razliku od diplomata mora ispunjavati obveze osiguranja od odgovornosti za štetu upotrebom vozila, brodova i zrakoplova. Uhićenje je moguće samo za teško kazneno djelo uz odluku sudbene vlasti.</li>
<li><strong>Diplomatske i konzularne funkcije:</strong> diplomatske su predstavljanje, pregovaranje, zaštita interesa, prikupljanje obavijesti i unapređenje odnosa; konzularne uz zaštitu i poticanje odnosa dodaju izdavanje viza i isprava te nadzor brodova i zrakoplova.</li>
<li><strong>Tko ima pravo komuniciranja:</strong> misija, za sve službene svrhe, uz zaštitu primateljice (kuriri, šifrirane poruke).</li>
<li><strong>Egzekvatura i vjerodajnica:</strong> vidi tablicu iznad.</li>
</ul>`
    }
  },

  odgovornostDrzave: {
    id: "mpa13cat",
    name: "Odgovornost države i zaštita okoliša",
    icon: "fa-triangle-exclamation",
    color: "#b91c1c",
    flashcards: [
      {"id":"mpa13c01","question":"Što je međunarodna odgovornost države?","answer":"Odnos između države kršiteljice i povrijeđene države nakon protupravnog djela; traje dok se šteta ne ispravi ili se povrijeđena država ne odrekne zahtjeva.","explanation":"Svako protupravno djelo povlači odgovornost po pravu i obvezu repariranja štete."},
      {"id":"mpa13c02","question":"Koja su dva elementa međunarodno protupravnog djela?","answer":"Pripisivost državi (subjektivni element) i protupravnost, tj. povreda međunarodne obveze (objektivni element).","explanation":"Elementi moraju biti ispunjeni kumulativno; zla namjera nije potrebna."},
      {"id":"mpa13c03","question":"Je li za odgovornost države potrebna krivnja ili zla namjera?","answer":"Ne. Danas je odgovornost posljedica kršenja međunarodne obveze i obveze ispravljanja štete, bez traženja krivnje.","explanation":"Prije je osnova odgovornosti bila šteta; sada je to povreda obveze koja se može pripisati državi."},
      {"id":"mpa13c05","question":"Što je obveza odgovorne države kad se protupravno djelo dogodi?","answer":"Okončati djelo i ponuditi prikladno osiguranje i jamstvo neponavljanja, uz ispravljanje štete.","explanation":"Država se ne može okoristiti kršenjem obveze niti se pozvati na unutarnje pravo kao razlog kršenja."},
      {"id":"mpa13c06","question":"Kako se državi pripisuje djelo njezina organa?","answer":"Djelo (činjenje ili propust) svakog tijela javne vlasti državno je djelo, bez obzira na hijerarhijski položaj i funkciju tijela.","explanation":"Tijelo je svaka osoba ili jedinica s takvim položajem prema unutarnjem pravu, uključujući teritorijalne jedinice."},
      {"id":"mpa13c07","question":"Odgovara li država za akte ultra vires svojih organa?","answer":"Da, odgovara za prekoračenje ovlasti jer takva djela nije spriječila; ne odgovara ako je osoba djelovala u osobnom svojstvu.","explanation":"Ultra vires = izvan ovlasti; organ se i dalje pojavljuje kao državni."},
      {"id":"mpa13c08","question":"Kada odgovornost države prouzroči sudbena vlast?","answer":"Uskratom pravosuđa ili nedonošenjem odluke u primjerenom roku.","explanation":"Uskrata pravosuđa smatra se i iscrpljenjem pravnog lijeka."},
      {"id":"mpa13c09","question":"Kada odgovornost države prouzroči zakonodavna vlast?","answer":"Nedonošenjem potrebnih zakona ili donošenjem zakona kojim država krši svoju međunarodnu obvezu.","explanation":"Primjer činjenja i propusta zakonodavca."},
      {"id":"mpa13c10","question":"Kada odgovornost države prouzroči izvršna vlast?","answer":"Npr. kršenjem stečenih prava stranaca, samovoljnim uhićenjem ili protjerivanjem stranaca, protupravnim djelima oružanih snaga.","explanation":"Djelo izvršnih organa najčešći je izvor odgovornosti prema strancima."},
      {"id":"mpa13c11","question":"Kada su djela privatnih osoba pripisiva državi?","answer":"Ako stvarno djeluju po nalozima države ili pod njezinim (efektivnim) nadzorom (čl. 8. Nacrta).","explanation":"Nadzor mora biti sveobuhvatan: snabdijevanje, obuka, financiranje."},
      {"id":"mpa13c12","question":"Što je naknadno prihvaćanje protupravnog ponašanja (čl. 11. Nacrta)?","answer":"Ponašanje koje nije pripisivo državi smatra se njezinim ako ga ona prihvaća i priznaje kao svoje.","explanation":"Primjer je presuda Međunarodnog suda o napadu na američku ambasadu u Teheranu (1980.)."},
      {"id":"mpa13c13","question":"Što je odgovornost za rizik?","answer":"Obveza naknade sve stvarno nastale štete iako ponašanje nije protupravno; postoji samo ako je izričito ugovorena.","explanation":"Primjeri: prijevoz opasnih tvari, lansiranje svemirskih objekata."},
      {"id":"mpa13c14","question":"Odgovaraju li prema skripti države članice za protupravna djela međunarodne organizacije?","answer":"Ne; nema ni solidarne ni supsidijarne odgovornosti članica. Organizacija odgovara za djela svojih tijela.","explanation":"Posljedica je međunarodnopravnog subjektiviteta organizacije."},
      {"id":"mpa13c15","question":"Koje okolnosti isključuju protupravnost djela?","answer":"Pristanak oštećenog, samoobrana, protumjere, viša sila, nesreća i stanje nužde.","explanation":"Isključuju protupravnost, ali ne okončavaju pravnu obvezu; nikad ne vrijede za jus cogens."},
      {"id":"mpa13c16","question":"Što je viša sila kao okolnost isključenja protupravnosti?","answer":"Vanjski nepredviđeni događaj izvan kontrole države koji izvršenje obveze čini nemogućim; nema mogućnosti izbora.","explanation":"Npr. prisilno slijetanje zrakoplova. Ne vrijedi ako je država preuzela odgovornost za rizik."},
      {"id":"mpa13c17","question":"Što je nesreća, a što stanje nužde?","answer":"Nesreća: spašavanje života povjerenih na skrb. Stanje nužde: jedini način očuvanja temeljnog interesa od teške i neposredne opasnosti.","explanation":"Nužda se ne može pozvati ako je država sama pridonijela šteti (Torrey Canyon, 1976.)."},
      {"id":"mpa13c18","question":"Koji su uvjeti za zakonite protumjere?","answer":"Odgovor na protupravni čin, nakon notifikacije zahtjeva za prestanak; razmjernost i privremenost; bez povrede jus cogens i ljudskih prava.","explanation":"Ne smiju biti na uštrb suzdržavanja od prijetnje silom ni humanitarnog prava."},
      {"id":"mpa13c19","question":"Koja su tri oblika ispravljanja štete i kojim redom?","answer":"Povrat u prijašnje stanje, obeštećenje (kompenzacija) i zadovoljština (satisfakcija); redom supsidijarnosti.","explanation":"Sveobuhvatni su; mogu biti samostalni ili u kombinaciji."},
      {"id":"mpa13c20","question":"Što je povrat u prijašnje stanje (restitutio in integrum)?","answer":"Ponovna uspostava stanja kakvo je postojalo u trenutku djela, osim ako je materijalno nemoguć ili nerazmjeran šteti.","explanation":"Prvenstveno se traži povrat."},
      {"id":"mpa13c21","question":"Što pokriva obeštećenje (kompenzacija)?","answer":"Svu štetu koju je moguće financijski procijeniti, uključujući izmaklu dobit (lucrum cessans); najčešće je novčano.","explanation":"Može biti samostalno ili akcesorno uz restituciju."},
      {"id":"mpa13c22","question":"Za što služi zadovoljština (satisfakcija)?","answer":"Za nematerijalnu štetu i moralnu uvredu; ne smije biti nesrazmjerna šteti niti ponižavati odgovornu državu.","explanation":"Oblici: priznanje povrede, žaljenje, isprika, pozdrav zastavi, fond za žrtve."},
      {"id":"mpa13c23","question":"Što je diplomatska zaštita?","answer":"Država preuzima štetu svog državljanina (fizičke ili pravne osobe) kao vlastitu i pokreće diplomatsku akciju ili postupak.","explanation":"Mavromatis presuda: država time ističe svoje pravo da se međunarodno pravo poštuje."}
    ],
    quiz: [
      {"id":"mpa13q01","question":"Pripisivost protupravnog djela državi je:","options":["subjektivni element odgovornosti","objektivni element odgovornosti","okolnost isključenja protupravnosti","oblik ispravljanja štete"],"correct":0},
      {"id":"mpa13q02","question":"Povreda postojeće međunarodne obveze države je:","options":["subjektivni element odgovornosti","pripisivost djela državi","objektivni element odgovornosti","oblik zadovoljštine"],"correct":2},
      {"id":"mpa13q04","question":"Ako država prihvati i prizna kao svoje ponašanje koje joj izvorno nije pripisivo, ono se:","options":["nikad joj se ne pripisuje","pripisuje joj se prihvaćanjem","pretvara u odgovornost za rizik","isključuje kao viša sila"],"correct":1},
      {"id":"mpa13q05","question":"Za privatne osobe država odgovara ako one:","options":["borave na njezinu državnom području","imaju njezino državljanstvo","djeluju po njezinu nalogu","djeluju u osobnom svojstvu"],"correct":2},
      {"id":"mpa13q06","question":"Uskrata pravosuđa primjer je odgovornosti države za djelo:","options":["izvršne vlasti","zakonodavne vlasti","privatnih osoba","sudbene vlasti"],"correct":3},
      {"id":"mpa13q08","question":"Odgovornost za rizik postoji:","options":["uvijek kad nastane šteta","samo ako je izričito ugovorena","samo kod protupravnog ponašanja","samo uz nepažnju države"],"correct":1},
      {"id":"mpa13q09","question":"Prema skripti, za protupravna djela međunarodne organizacije države članice odgovaraju:","options":["solidarno","supsidijarno","ne odgovaraju","samo ako su glasale za"],"correct":2},
      {"id":"mpa13q10","question":"Koja od navedenih NIJE okolnost koja isključuje protupravnost?","options":["pristanak oštećenog","protumjere","viša sila","zadovoljština"],"correct":3},
      {"id":"mpa13q11","question":"Nijedna okolnost isključenja protupravnosti ne vrijedi za djelo protivno:","options":["normi jus cogens","dvostranom ugovoru","običaju o prelijetanju","pravilu o nadležnosti"],"correct":0},
      {"id":"mpa13q12","question":"Vanjski nepredviđeni događaj izvan kontrole države koji izvršenje obveze čini nemogućim je:","options":["stanje nužde","viša sila","protumjera","pristanak oštećenog"],"correct":1},
      {"id":"mpa13q13","question":"Zadovoljština se traži kada šteta:","options":["se ne može ispraviti ostalim oblicima","može biti ispravljena povratom","je financijski procjenjiva u cijelosti","je posredna i novčana"],"correct":0},
      {"id":"mpa13q14","question":"Izmakla dobit (lucrum cessans) pokriva se:","options":["zadovoljštinom","obeštećenjem","povratom u prijašnje stanje","protumjerom"],"correct":1},
      {"id":"mpa13q15","question":"Isprika i izražavanje žaljenja oblici su:","options":["restitucije","kompenzacije","satisfakcije","retorzije"],"correct":2},
      {"id":"mpa13q16","question":"Prema skripti, diplomatskoj zaštiti u državi drugog državljanstva smeta:","options":["državljanstvo pravne osobe po sjedištu","iscrpljenje domaćih pravnih lijekova","uskrata pravosuđa u državi štetnika","dvostruko državljanstvo oštećenika"],"correct":3}
    ],
    fillBlanks: [
      {"id":"mpa13f01","sentence":"Prekoračenje ovlasti državnog organa naziva se akt _______ vires.","answer":"ultra","hint":"Latinski prijedlog; prva riječ izraza."},
      {"id":"mpa13f02","sentence":"Ponovna uspostava stanja prije djela naziva se _______ in integrum.","answer":"restitutio","hint":"Latinska imenica uz „in integrum“."},
      {"id":"mpa13f03","sentence":"Odgovornost države prema Nacrtu pravila temelji se na pripisivosti i _______ djela.","answer":"protupravnosti","hint":"Objektivni element odgovornosti."},
      {"id":"mpa13f04","sentence":"Odgovornost bez protupravnog ponašanja, ako je ugovorena, zove se odgovornost za _______.","answer":"rizik","hint":"Primjer: lansiranje svemirskih objekata."},
      {"id":"mpa13f05","sentence":"Prethodno odricanje od diplomatske zaštite, uz ograničenje na domaće lijekove, zove se _______ klauzula.","answer":"Calvo","hint":"Naziv klauzule potječe iz Latinske Amerike."},
      {"id":"mpa13f06","sentence":"Protumjere moraju biti razmjerne i _______.","answer":"privremene","hint":"Ne smiju trajati zauvijek."},
      {"id":"mpa13f07","sentence":"Obeštećenje najčešće ima _______ oblik.","answer":"novčani","hint":"Pridjev muškog roda; vrsta naknade koja je najčešća."}
    ],
    learn: {
      id: "mpa13lrn",
      title: "Odgovornost države i zaštita okoliša",
      content: `<h3>Pojam međunarodne odgovornosti</h3>
<p>Svako <strong>protupravno djelo</strong> države povlači njezinu odgovornost po međunarodnom pravu i obvezu <strong>repariranja štete</strong>. Međunarodna odgovornost je odnos između države kršiteljice i povrijeđene države nakon počinjenog protupravnog djela. Traje dok kršiteljica ne ispravi štetu ili dok se povrijeđena država ne odrekne svog zahtjeva.</p>
<p>Nekada je osnova odgovornosti bila <em>šteta</em>. Danas je naglasak na <strong>ispravljanju štete</strong> kao posljedici kršenja međunarodne obveze; krivnja ni zla namjera nisu potrebne. Pravila su sažeta u <strong>Nacrtu pravila o odgovornosti država</strong> (Rezolucija Opće skupštine UN-a 56/83, 2002.). Skupština ga je samo uzela na znanje i preporučila pozornosti država; on je <em>restatement</em> pravila međunarodnog prava o odgovornosti.</p>

<h3>Osnova odgovornosti</h3>
<ul>
<li><strong>Pripisivost</strong> — djelo se može pripisati državi na temelju međunarodnog prava (subjektivni element).</li>
<li><strong>Protupravnost</strong> — djelom se krši postojeća međunarodna obveza (objektivni element).</li>
</ul>
<p>Oba elementa moraju biti ispunjena <strong>kumulativno</strong>. Posljedice su: odgovorna država mora okončati djelo i ponuditi prikladno osiguranje i jamstvo neponavljanja. Država se ne može okoristiti kršenjem obveze pa tvrditi da ona više ne postoji (povrijeđena država ima pravo izbora), niti se može pozvati na odredbe unutarnjeg prava kao razlog kršenja.</p>

<h3>Pripisivost</h3>
<h4>Djela državnih organa</h4>
<p>Djelo (čini ili propust) tijela javne vlasti je djelo države. Tijelo je svaka osoba ili jedinica koja taj položaj ima prema unutarnjem pravu; hijerarhijski položaj nije bitan. Država odgovara i za djela teritorijalnih jedinica. Odgovara i za <strong>prekoračenje ovlasti</strong> (akti <em>ultra vires</em>), jer ta djela nije spriječila, osim ako osoba djeluje u osobnom svojstvu.</p>
<table><thead><tr><th>Vlast</th><th>Primjeri odgovornosti</th></tr></thead><tbody>
<tr><td>Sudbena</td><td>uskrata pravosuđa; nedonošenje odluke u primjerenom roku</td></tr>
<tr><td>Zakonodavna</td><td>nedonošenje zakona; donošenje zakona kojim država krši međunarodnu obvezu</td></tr>
<tr><td>Izvršna</td><td>kršenje stečenih prava stranaca; samovoljna uhićenja ili protjerivanja stranaca; protupravna djela oružanih snaga</td></tr>
</tbody></table>
<h4>Privatne osobe pod nadzorom države</h4>
<p>Ponašanje privatnih osoba nije pripisivo državi, <strong>osim</strong> ako te osobe ili skupine stvarno djeluju po nalozima države ili su pod njezinim nadzorom (čl. 8. Nacrta). Traži se <strong>efektivan nadzor</strong>: sveobuhvatan, izravan nadzor, npr. snabdijevanje, obuka, financiranje.</p>
<h4>Naknadno prihvaćanje</h4>
<p>Prema čl. 11. Nacrta ponašanje koje nije pripisivo državi ipak se smatra njezinim ako ga ona prihvaća i priznaje kao svoje. Primjer je presuda Međunarodnog suda o napadu na američku ambasadu u Teheranu (1980.). Uz to se spominje i <strong>propust dužne pažnje</strong> (<em>due diligence</em>): država odgovara što napad na veleposlanstvo nije spriječila (prevencija događaja).</p>

<h3>Protupravnost</h3>
<p>Djelo je protupravno kad nije u skladu sa zahtjevom obveze države iz općeg međunarodnog prava, ugovora, općeg načela prava ili jednokratnog akta. Ako obveza u času djela još nije nastupila ili je istekla, nema povrede. Vrste djela: jednokratna (npr. otvaranje vatre), produljena (kršenje ljudskih prava), kršenje obveze prevencije (napad na veleposlanstvo) i složena.</p>
<p><strong>Odgovornost za rizik</strong> je posljedica ponašanja koje nije protupravno: država nadoknađuje svu stvarno nastalu štetu neovisno o zloj namjeri ili nepažnji. Postoji samo ako je <strong>izričito ugovorena</strong> (npr. prijevoz opasnih tvari, lansiranje svemirskih objekata).</p>

<h3>Međunarodne organizacije</h3>
<p>Ne postoji ni solidarna ni supsidijarna odgovornost država članica za protupravna djela međunarodne organizacije. Organizacija odgovara za djela svojih tijela i osoba koje djeluju u njezino ime — to je posljedica njezina međunarodnopravnog subjektiviteta.</p>

<h3>Okolnosti koje isključuju protupravnost</h3>
<p>Šest okolnosti: <strong>pristanak oštećenog, samoobrana, protumjere, viša sila, nesreća, stanje nužde</strong>. One isključuju protupravnost djela, ali ne okončavaju samu pravnu obvezu. Nijedna ne isključuje protupravnost djela protivnog normama <em>jus cogens</em>.</p>
<table><thead><tr><th>Okolnost</th><th>Bit</th></tr></thead><tbody>
<tr><td>Pristanak</td><td>valjani pristanak države isključuje protupravnost u granicama pristanka (npr. prelijetanje civilnih zrakoplova, stacioniranje oružanih snaga)</td></tr>
<tr><td>Samoobrana</td><td>zakonita mjera po čl. 51. Povelje UN-a; usmjerena na agresora, ne smije pogađati treće države; sporna je preventivna samoobrana</td></tr>
<tr><td>Protumjere</td><td>odgovor na protupravni čin, nakon notifikacije zahtjeva za prestanak; razmjerne i privremene; ne smiju vrijeđati zabranu prijetnje silom, ljudska i humanitarna prava, jus cogens</td></tr>
<tr><td>Viša sila</td><td>vanjski nepredviđeni događaj izvan kontrole koji izvršenje čini nemogućim (prisilno slijetanje zrakoplova, zaustavljanje broda); ne vrijedi ako je država preuzela odgovornost za rizik</td></tr>
<tr><td>Nesreća</td><td>počinitelj nema razumno drugog načina da sačuva svoj život ili živote povjerenih osoba; ne vrijedi ako bi djelo stvorilo veću opasnost (nuklearna podmornica, zrakoplov u havariji)</td></tr>
<tr><td>Stanje nužde</td><td>jedini način očuvanja temeljnog interesa od teške i neposredne opasnosti, bez ozbiljne štete takvom interesu druge države; ne vrijedi ako je država sama pridonijela šteti (bombardiranje tankera Torrey Canyon, 1976.)</td></tr>
</tbody></table>

<h3>Šteta i pozivanje na odgovornost</h3>
<p>Država mora u cijelosti ispraviti nastalu štetu. Štetnik i oštećeni u pravilu su subjekti međunarodnog prava; iznimno država odgovara za štetu pojedinaca ili štiti pojedinca kojem je druga država povrijedila pravo. Vrste šteta: <strong>materijalna</strong> (izraziva u novcu), <strong>nematerijalna (moralna)</strong> — napad na čast, ugled, simbol države, <strong>neposredna</strong> (nužna posljedica djela, uzročna veza) i <strong>posredna</strong> (akcesorna, pravni učinak tek uz neposrednu).</p>
<p>Obveze mogu proizlaziti iz dvostranog ugovora (diplomatska zaštita), iz ugovora <em>erga omnes</em> (svaka stranka može tražiti izvršenje) ili iz općeg običajnog prava (teška kršenja imperativnih normi, obveze prema međunarodnoj zajednici u cjelini).</p>
<p>Oštećena država šalje <strong>notifikaciju</strong> s pozivom na prekid protupravnog ponašanja i oblikom ispravljanja štete. Ona ne obvezuje: odgovorna država može osporiti djelo ili odgovornost, ili priznati odgovornost, ali ne i način ispravljanja. Moguća je isplata <em>ex gratia</em>. Odgovornost prestaje ispravljanjem štete; pitanja se rješavaju pregovorima ili sudskim ili arbitražnim postupkom.</p>

<h3>Diplomatska zaštita</h3>
<p>Šteta fizičkim i pravnim osobama jedne države smatra se štetom toj državi ako preuzme njihovu zaštitu i pokrene diplomatsku akciju ili postupak. Potrebna je <strong>državljanska veza</strong> u trenutku djela i pokretanja postupka; stranac i apatrid ne mogu je dobiti, a dvostruko državljanstvo smeta zaštiti u državi drugog državljanstva. Državljanstvo pravne osobe određuje se sjedištem, mjestom upisa u registar ili nadzorom većinskih dioničara. Međunarodna organizacija agentu može pružiti samo funkcionalnu zaštitu (za djela u službi).</p>
<p><strong>Iscrpljenje pravnih lijekova</strong>: najprije se treba obratiti svim redovitim sudovima države štetnika; propuštanje rokova znači gubitak prava na diplomatsku zaštitu. Kod uskrate pravosuđa lijek se smatra iscrpljenim (teret dokaza na oštećenom); izuzeto je i obraćanje koje je očito beskorisno. <em>Calvo klauzula</em> je prethodno odricanje od diplomatske zaštite uz ograničenje na domaće lijekove, dvojbena u praksi.</p>

<h3>Oblici ispravljanja štete</h3>
<table><thead><tr><th>Oblik</th><th>Sadržaj</th></tr></thead><tbody>
<tr><td>Povrat u prijašnje stanje (<em>restitutio in integrum</em>)</td><td>stanje kakvo je bilo u trenutku djela, osim ako je materijalno nemoguć ili nerazmjeran šteti</td></tr>
<tr><td>Obeštećenje (kompenzacija)</td><td>najčešći način; sva financijski procjenjiva šteta, uključujući izmaklu dobit; uglavnom novčano (iznimno nenovčano, npr. umjetnine jednake vrijednosti); samostalno ili akcesorno</td></tr>
<tr><td>Zadovoljština (satisfakcija)</td><td>supsidijarna; za nematerijalnu štetu i moralnu uvredu; priznanje povrede, žaljenje, isprika, pozdrav zastavi, fond za žrtve; ne smije biti nerazmjerna ni ponižavajuća</td></tr>
</tbody></table>
<p>Ovi oblici su sveobuhvatni; drugih nema. Prvenstveno se traži povrat, obeštećenje tek ako povrat nije moguć, a zadovoljština ako šteta nije ispravljena prvima. Mogu se i kombinirati.</p>

<h3>Zaštita okoliša</h3>
<p>Zaštita okoliša uklapa se u opća pravila o odgovornosti. Suverenost države stoji u korelaciji s potrebama međunarodne zajednice, među ostalim s nužnošću zaštite ljudskog okoliša. Odgovornost za rizik (opasne tvari, svemirski objekti) pokazuje kako se štetne posljedice mogu pripisati državi i bez protupravnog ponašanja, a okolnosti isključenja protupravnosti (npr. stanje nužde, slučaj Torrey Canyon) pokazuju granice pozivanja na opasnost kad je država sama pridonijela šteti.</p>

<h3>Na ispitu se pita…</h3>
<ul>
<li><strong>Osnovne odgovornosti države</strong> — protupravno djelo, pripisivost (subjektivni) i protupravnost (objektivni element), kumulativno; zla namjera nije bitna.</li>
<li><strong>Odgovornost državnih organa</strong> — djelo organa je djelo države neovisno o funkciji; teritorijalne cjeline; izvršna, zakonodavna, sudbena vlast.</li>
<li><strong>Oblici naknade štete</strong> — povrat, obeštećenje, zadovoljština.</li>
<li><strong>Odgovornost za napad gomile</strong> (esejno) — u skripti nema posebnog odjeljka; vidi privatne osobe pod nadzorom (čl. 8.), naknadno prihvaćanje (čl. 11.) i propust dužne pažnje.</li>
</ul>`
    }
  }
};

if (typeof window !== 'undefined') window.mpPfriM1 = mpPfriM1;
if (typeof module !== 'undefined' && module.exports) module.exports = mpPfriM1;
