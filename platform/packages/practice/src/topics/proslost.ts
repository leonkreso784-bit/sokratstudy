// Priroda i društvo, 4. razred: Prošlost moje domovine, lessons 1 to 4. Written from the curriculum outcomes
// (PID OŠ C.4 / D.4: Croatian history up to the Middle Ages) in our own words; the facts match what 4th-grade books teach.
// Each `fact` is one thing to know, asked two or three ways.
import type { Topic } from './common';
import { choose, fact, inOrder, number, trueFalse } from './facts';

// 1. Hrvati u novoj domovini
export const dom: Topic = {
  id: 'dom',
  title: 'Hrvati u novoj domovini',
  gens: [
    fact('doseljenje', [
      number('U kojem su se stoljeću Hrvati doselili u novu domovinu?', ['U ', null, '. stoljeću.'], 7, 'Hrvati su se doselili u **7. stoljeću**.'),
      choose('Kada su se Hrvati doselili u novu domovinu?', 'u 7. stoljeću', ['u 10. stoljeću', 'u 12. stoljeću', 'u 15. stoljeću'], 'Hrvati su se doselili u **7. stoljeću**.'),
    ]),
    fact('odakle', [
      choose('Odakle su Hrvati došli u novu domovinu?', 'iz Bijele Hrvatske', ['iz Italije', 'iz Ugarske', 'iz Venecije'], 'Hrvati su došli iz **Bijele Hrvatske** i naselili se u **Dalmaciji**.'),
      choose('Gdje su se Hrvati naselili kad su stigli u novu domovinu?', 'u Dalmaciji', ['u Istri', 'u Ugarskoj', 'u Italiji'], 'Iz Bijele Hrvatske Hrvati su došli u **Dalmaciju**.'),
    ]),
    fact('knez', [
      choose('Tko je bio na čelu kneževine?', 'knez', ['kralj', 'ban', 'papa'], 'Prve hrvatske države zovemo **kneževine** jer su na njihovu čelu bili **knezovi**.'),
      trueFalse('Na čelu prvih hrvatskih država bili su knezovi.', true, 'Točno. Zato te države zovemo **kneževine**.'),
    ]),
    fact('triKnezevine', [
      choose('Koja od ovih NIJE bila hrvatska kneževina?', 'Bijela Hrvatska', ['kneževina Hrvatska', 'Donja Panonija', 'Neretvanska kneževina'], 'Tri hrvatske kneževine bile su **Hrvatska**, **Donja Panonija** i **Neretvanska kneževina**. Bijela Hrvatska je kraj iz kojeg su Hrvati došli.'),
      choose('Koliko je bilo hrvatskih kneževina?', 'tri', ['dvije', 'četiri', 'pet'], 'Bile su **tri**: Hrvatska, Donja Panonija i Neretvanska kneževina.'),
    ]),
    fact('najveca', [
      choose('Koja je hrvatska kneževina bila najveća?', 'kneževina Hrvatska', ['Donja Panonija', 'Neretvanska kneževina'], 'Najveća je bila **kneževina Hrvatska**, od Jadranskog mora do rijeke Kupe, sa središtem u Dalmaciji.'),
      trueFalse('Neretvanska kneževina bila je najveća hrvatska kneževina.', false, 'Netočno. Najveća je bila **kneževina Hrvatska**. Neretvanska je bila na jugu, uz rijeku Neretvu.'),
    ]),
    fact('panonija', [
      choose('Između kojih se rijeka prostirala Donja Panonija?', 'između Kupe i Drave', ['između Neretve i Cetine', 'između Save i Dunava', 'između Krke i Zrmanje']
        , '**Donja Panonija** bila je između rijeka **Kupe i Drave**.'),
      trueFalse('Kneževinu Hrvatsku i Donju Panoniju dijelila je rijeka Kupa.', true, 'Točno. Kneževina Hrvatska išla je do Kupe, a iza Kupe, do Drave, bila je **Donja Panonija**.'),
      trueFalse('Neretvanska kneževina graničila je s kneževinom Hrvatskom na rijeci Kupi.', false, 'Netočno. Kupa je dijelila kneževinu Hrvatsku i **Donju Panoniju**. Neretvanska kneževina bila je na jugu.'),
    ]),
    fact('neretva', [
      choose('Gdje je bila Neretvanska kneževina?', 'na jugu, uz rijeku Neretvu', ['na sjeveru, uz Dravu', 'u Istri', 'oko Zagreba'], '**Neretvanska kneževina** bila je na jugu današnje Hrvatske, uz rijeku **Neretvu**.'),
      choose('Koja se kneževina prostirala uz rijeku Neretvu?', 'Neretvanska kneževina', ['Donja Panonija', 'kneževina Hrvatska', 'Bijela Hrvatska'], 'Na jugu, uz rijeku **Neretvu**, bila je **Neretvanska kneževina**. Ime je dobila po rijeci.'),
    ]),
    fact('krscanstvo', [
      choose('Gdje su Hrvati upoznali kršćanstvo?', 'u Dalmaciji', ['u Bijeloj Hrvatskoj', 'u Ugarskoj', 'u Donjoj Panoniji'], 'Hrvati su kršćanstvo upoznali u **Dalmaciji**.'),
      trueFalse('Hrvati su kršćanstvo prihvatili u jednoj godini.', false, 'Netočno. Hrvati su kršćani postajali polako, **kroz nekoliko stoljeća**. Do kraja 9. stoljeća bila ih je kršćana većina.'),
      choose('Što se širilo zajedno s kršćanstvom?', 'pismenost, umjetnost i kulturu', ['ratove i bolesti', 'igre na sreću', 'turske običaje'], 'Zajedno s novom vjerom ljudi su učili čitati i pisati, a stizale su i nova **umjetnost i kultura**.'),
    ]),
    fact('krstionica', [
      choose('Po kome je dobila ime Višeslavova krstionica?', 'po knezu Višeslavu', ['po kralju Tomislavu', 'po banu Zrinskom', 'po papi'], 'Ime je dobila po **knezu Višeslavu** jer je napravljena u njegovo vrijeme, početkom 9. stoljeća.'),
      choose('Zašto su krstionice nekad bile tako velike?', 'krstili su se odrasli ljudi', ['krstilo se više djece odjednom', 'bile su ukras crkve', 'u njima se čuvala voda za grad'], 'Kad su se Hrvati pokrštavali, krstili su se **odrasli**, pa je u krstionicu morala stati odrasla osoba.'),
    ]),
  ],
  fixed: [],
};

// 2. Hrvatska u doba knezova i kraljeva
export const kra: Topic = {
  id: 'kra',
  title: 'Doba knezova i kraljeva',
  gens: [
    fact('trpimir', [
      choose('Po kojem su knezu hrvatski vladari nazvani Trpimirovići?', 'po Trpimiru', ['po Branimiru', 'po Višeslavu', 'po Zvonimiru'], 'Vladarska obitelj **Trpimirovići** nazvana je po **knezu Trpimiru** iz 9. stoljeća.'),
      choose('Kako se zvala obitelj hrvatskih vladara nazvana po knezu Trpimiru?', 'Trpimirovići', ['Habsburgovci', 'Zrinski', 'Frankopani'], 'Po knezu Trpimiru ta se obitelj zove **Trpimirovići**.'),
    ]),
    fact('branimir', [
      choose('Kojeg je kneza papa priznao kao samostalnog vladara?', 'Branimira', ['Trpimira', 'Višeslava', 'Kolomana'], 'Papa je priznao **kneza Branimira** kao samostalnog vladara i nazvao ga „dragim sinom”. Tako se Hrvatska **prvi put osamostalila**.'),
      trueFalse('Papa je kneza Branimira nazvao „dragim sinom”.', true, 'Točno. Papa je blagoslovio Branimira, hrvatski narod i državu i priznao Branimira kao **samostalnog vladara**.'),
    ]),
    fact('kamen', [
      choose('Na natpisu kojeg je kneza hrvatsko ime prvi put uklesano u kamen?', 'kneza Branimira', ['kneza Trpimira', 'kralja Tomislava', 'kralja Zvonimira'], 'Na natpisu **kneza Branimira** („Branimir, knez Hrvata”) hrvatsko je ime prvi put uklesano u kamen.'),
      choose('Što piše na kamenom natpisu kneza Branimira?', 'Branimir, knez Hrvata', ['Zvonimir, kralj hrvatski', 'Tomislav, prvi kralj', 'Krešimirov grad'], 'Piše **„Branimir, knez Hrvata”**. Tu je hrvatsko ime prvi put uklesano u kamen.'),
    ]),
    fact('nin', [
      choose('Gdje je bilo sjedište prvog hrvatskog biskupa?', 'u Ninu', ['u Kninu', 'u Zagrebu', 'u Splitu'], 'Prvi hrvatski biskup imao je sjedište u **Ninu**.'),
      choose('Koji su ljudi iz Italije došli u Hrvatsku i gradili crkve?', 'redovnici', ['vitezovi', 'trgovci', 'vojnici'], 'Iz Italije su došli **redovnici**. Živjeli su u samostanima, gradili crkve i širili kulturu, umjetnost i pismenost.'),
    ]),
    fact('tomislav', [
      choose('Tko je bio prvi hrvatski kralj?', 'Tomislav', ['Zvonimir', 'Branimir', 'Petar Krešimir IV.'], 'Prvi hrvatski kralj bio je **Tomislav**, u 10. stoljeću.'),
      number('U kojem je stoljeću Hrvatska postala kraljevstvo?', ['U ', null, '. stoljeću.'], 10, 'Hrvatska je postala kraljevstvo u **10. stoljeću**, a prvi kralj bio je **Tomislav**.'),
      choose('Čije je napade odbio kralj Tomislav?', 'Mađara i Bugara', ['Turaka i Venecije', 'Austrijanaca i Čeha', 'Franaka i Rimljana'], 'Sa svojom jakom vojskom Tomislav se obranio od **Mađara i Bugara** i spojio većinu hrvatskih krajeva, od Jadrana sve do Drave, u jednu državu.'),
    ]),
    fact('vrhunac', [
      number('U kojem je stoljeću Hrvatsko Kraljevstvo bilo na vrhuncu moći?', ['U ', null, '. stoljeću.'], 11, 'Na vrhuncu moći bilo je u **11. stoljeću**, za kraljeva **Petra Krešimira IV.** i **Zvonimira**.'),
      choose('Za koja je dva kralja Hrvatska bila na vrhuncu moći?', 'Petar Krešimir IV. i Zvonimir', ['Tomislav i Branimir', 'Trpimir i Višeslav', 'Koloman i Ladislav'], 'U 11. stoljeću vladali su **Petar Krešimir IV.** i njegov nasljednik **Zvonimir**.'),
    ]),
    fact('gradovi', [
      choose('Koji grad često zovemo „Krešimirov grad”?', 'Šibenik', ['Knin', 'Nin', 'Zadar'], 'U vrijeme Petra Krešimira IV. osnovani su Biograd i **Šibenik**, pa Šibenik zovemo „Krešimirov grad”.'),
      choose('Koji grad zovemo „Zvonimirov grad”?', 'Knin', ['Šibenik', 'Biograd', 'Split'], 'Kralj Zvonimir imao je dvor u **Kninu**, pa Knin zovemo „Zvonimirov grad”.'),
    ]),
    fact('pisma', [
      choose('Koje se pismo NIJE koristilo u Hrvatskoj u srednjem vijeku?', 'arapsko pismo', ['glagoljica', 'latinica', 'ćirilica'], 'U Hrvatskoj su se pisala tri pisma: **latinica**, **glagoljica** i, kasnije na jugu Dalmacije, **ćirilica**.'),
      choose('Kojim su se pismima pisali Hrvati u srednjem vijeku?', 'latinicom, glagoljicom i ćirilicom', ['samo latinicom', 'arapskim pismom i grčkim', 'samo ćirilicom'], 'Prvo **latinicom i glagoljicom**, a kasnije se na jugu Dalmacije pisalo i **ćirilicom**.'),
    ]),
    fact('bascanska', [
      choose('Kojim je pismom napisana Bašćanska ploča?', 'glagoljicom', ['latinicom', 'ćirilicom'], 'Bašćanska ploča napisana je **glagoljicom**, na hrvatskom jeziku.'),
      choose('Na kojem je otoku pronađena Bašćanska ploča?', 'na Krku', ['na Braču', 'na Rabu', 'na Pagu'], 'Pronađena je u Jurandvoru kod Baške, na otoku **Krku**.'),
      choose('O čemu govori Bašćanska ploča?', 'kralj Zvonimir darovao je zemlju za crkvu', ['krunidba kralja Tomislava', 'bitka s Turcima', 'doseljenje Hrvata'], 'Ploča govori o daru: **kralj Zvonimir** dao je zemlju na kojoj je podignuta crkva sv. Lucije.'),
      choose('Čije se ime i titula prvi put spominju na hrvatskom jeziku na Bašćanskoj ploči?', 'Zvonimir, kralj hrvatski', ['Branimir, knez Hrvata', 'Tomislav, prvi kralj', 'Stjepan, kralj Dalmacije'], 'Na Bašćanskoj ploči prvi put na hrvatskom jeziku piše ime i titula vladara: **„Zvonimir, kralj hrvatski”**.'),
    ]),
    fact('crkve', [
      choose('U kojem se gradu nalazi crkva sv. Donata?', 'u Zadru', ['u Ninu', 'u Kninu', 'u Splitu'], 'Crkva **sv. Donata** nalazi se u **Zadru**. Sagrađena je početkom 9. stoljeća.'),
      choose('Koja je crkva u Ninu služila kao dvorska crkva hrvatskih vladara?', 'crkva Sv. Križa', ['crkva sv. Donata', 'crkva sv. Lucije', 'zagrebačka katedrala'], 'U Ninu je **crkva Sv. Križa**, dvorska crkva hrvatskih vladara.'),
    ]),
    fact('redKnezKralj', [
      inOrder('Složi redom, od najstarijeg prema najmlađem.', ['knez Trpimir', 'knez Branimir', 'kralj Tomislav', 'kralj Zvonimir'], 'Trpimir i Branimir bili su **knezovi u 9. stoljeću**, Tomislav je **prvi kralj u 10. stoljeću**, a Zvonimir je vladao u **11. stoljeću**.'),
      inOrder('Složi redom kako se događalo.', ['Hrvatska se osamostaljuje', 'Hrvatska postaje kraljevstvo', 'Hrvatska na vrhuncu moći'], 'U 9. stoljeću Branimir je osamostalio Hrvatsku, u 10. stoljeću postala je **kraljevstvo**, a u 11. stoljeću bila je **na vrhuncu moći**.'),
    ]),
  ],
  fixed: [],
};

// 3. Hrvatska u europskom okruženju
export const eur: Topic = {
  id: 'eur',
  title: 'Hrvatska u europskom okruženju',
  gens: [
    fact('madjari', [
      choose('Tko je zavladao Hrvatskom početkom 12. stoljeća, nakon Zvonimira?', 'mađarski kraljevi', ['Habsburgovci', 'Turci', 'Venecija'], 'Zvonimir je umro bez sina nasljednika, a njegova žena Jelena Lijepa potjecala je iz mađarske kraljevske obitelji. Tako je početkom 12. stoljeća krunu preuzeo **mađarski kralj**.'),
      choose('Kako zovemo zajedničku državu Hrvata i Mađara?', 'Ugarsko-Hrvatsko Kraljevstvo', ['Habsburška Monarhija', 'Neretvanska kneževina', 'Mletačka Republika'], 'Ta se zajednička država zove **Ugarsko-Hrvatsko Kraljevstvo**. Mađarski kraljevi vladali su do 16. stoljeća.'),
      trueFalse('Nakon Zvonimira na prijestolje je sjeo njegov sin.', false, 'Netočno. Zvonimir **nije ostavio sina nasljednika**, pa su vlast preuzeli mađarski kraljevi.'),
    ]),
    fact('koloman', [
      choose('Tko je bio prvi mađarski kralj na hrvatskom prijestolju?', 'Koloman', ['Tomislav', 'Zvonimir', 'Petar Svačić'], 'Prvi mađarski kralj na hrvatskom prijestolju bio je **Koloman**.'),
      choose('Koji se hrvatski kralj borio protiv mađarskog kralja Kolomana?', 'Petar Svačić', ['Tomislav', 'Branimir', 'Nikola Šubić Zrinski'], 'Kralj **Petar Svačić** borio se protiv Kolomanove vojske. Poginuo je, a mjesto njegove pogibije zove se **Petrova gora**.'),
    ]),
    fact('habsburgovci', [
      choose('Koje su kraljeve Hrvati izabrali u 16. stoljeću?', 'Habsburgovce', ['mađarske kraljeve', 'turske sultane', 'mletačke duždeve'], 'U 16. stoljeću Hrvati su izabrali **Habsburgovce**, austrijsku vladarsku obitelj.'),
      choose('Kako se zvala država kojom su vladali Habsburgovci?', 'Habsburška Monarhija', ['Osmansko Carstvo', 'Bijela Hrvatska', 'Mletačka Republika'], 'Po Habsburgovcima ta se država zvala **Habsburška Monarhija**. U njoj su uz Hrvate živjeli Austrijanci, Mađari, Slovenci, Česi, Slovaci i drugi.'),
      choose('Zašto su Hrvati u 16. stoljeću izabrali nove kraljeve?', 'zbog turskih osvajanja', ['zbog velike poplave', 'zbog gladi', 'zbog smrti kralja Tomislava'], 'Turci su osvajali i Ugarsku i Hrvatsku, pa su Hrvati **zbog turskih osvajanja** izabrali **Habsburgovce** da im pomognu.'),
    ]),
    fact('razdoblja', [
      inOrder('Tko je vladao Hrvatskom? Složi redom, od najranijeg.', ['hrvatski knezovi i kraljevi', 'mađarski kraljevi', 'Habsburgovci'], 'Prvo su vladali **hrvatski knezovi i kraljevi**, od 12. stoljeća Hrvatska je u **zajednici s Mađarima**, a od 16. stoljeća u **zajednici s Habsburgovcima**.'),
      inOrder('Složi događaje redom, od najranijeg.', ['1102. zajednica s Mađarima', '1493. Krbavska bitka', '1527. dolaze Habsburgovci', '1593. pobjeda kod Siska'], '**1102.** Ugarsko-Hrvatsko Kraljevstvo, **1493.** Krbavska bitka, **1527.** Hrvatska ulazi u Habsburšku Monarhiju, **1593.** pobjeda kod Siska.'),
    ]),
    fact('venecija', [
      choose('Tko je početkom 15. stoljeća zavladao Istrom i Dalmacijom?', 'Venecija', ['Habsburgovci', 'Turci', 'Dubrovnik'], 'Početkom 15. stoljeća vlast u Istri i Dalmaciji preuzeli su Mlečani, odnosno **Venecija**.'),
      choose('Koji je grad bio samostalna država sve do početka 19. stoljeća?', 'Dubrovnik', ['Split', 'Zadar', 'Šibenik'], '**Dubrovnik** je stoljećima bio slobodan i ostao je svoja država sve do početka 1800-ih.'),
    ]),
    fact('ban', [
      choose('Tko je bio ban?', 'kraljev zamjenik u Hrvatskoj', ['papin izaslanik', 'turski zapovjednik', 'gradonačelnik Zagreba'], '**Ban** je bio kraljev zamjenik. Upravljao je Hrvatskom, zapovijedao vojskom i predsjedao Saborom.'),
      choose('Koja NIJE bila banova dužnost?', 'biranje pape', ['zapovijedanje hrvatskom vojskom', 'predsjedanje Saborom', 'upravljanje Hrvatskom'], 'Ban je **upravljao Hrvatskom**, bio **vrhovni zapovjednik vojske** i **predsjedao Saborom**. Papu nije birao.'),
    ]),
    fact('sabor', [
      choose('Što je bio Sabor?', 'sastanak plemića koji su odlučivali o važnim stvarima', ['kraljeva vojska', 'tvrđava na brdu', 'crkva u Ninu'], 'Na **Saboru** su se okupljali plemići i dogovarali o važnim stvarima za cijelu zemlju. Vodio ga je ban.'),
      trueFalse('Saborom je predsjedao ban.', true, 'Točno. **Ban** je predsjedao Saborom i zapovijedao vojskom.'),
    ]),
    fact('obitelji', [
      choose('Koje su dvije hrvatske plemićke obitelji bile najmoćnije?', 'Zrinski i Frankopani', ['Arpadovići i Habsburgovci', 'Turci i Mlečani', 'Mađari i Bugari'], 'Najmoćnije plemićke obitelji bile su **Zrinski i Frankopani**. Imale su mnoge jake utvrde.'),
      choose('Koja je od ovih bila moćna hrvatska plemićka obitelj?', 'Frankopani', ['Habsburgovci', 'Arpadovići', 'Mlečani'], '**Frankopani** i **Zrinski** bili su najmoćnije hrvatske plemićke obitelji.'),
    ]),
    fact('turci', [
      choose('Gdje su Hrvati 1493. teško poraženi od Turaka?', 'na Krbavskom polju', ['kod Siska', 'kod Sigeta', 'na Petrovoj gori'], 'Na **Krbavskom polju** u Lici Turci su **1493.** pobijedili hrvatsku vojsku. Tada počinje stogodišnji rat s Turcima.'),
      choose('Gdje su Hrvati 1593. pobijedili Turke i zaustavili njihova osvajanja?', 'kod Siska', ['na Krbavskom polju', 'kod Knina', 'u Dubrovniku'], 'Kad su Hrvati **1593.** pobijedili **kod Siska**, Turci više nisu mogli dalje osvajati.'),
      number('Koliko je otprilike godina trajao rat s Turcima, od Krbave do Siska?', ['Oko ', null, ' godina.'], 100, 'Od 1493. do 1593. prošlo je **100 godina**, zato ga zovemo **stogodišnji rat**.'),
    ]),
    fact('zrinski', [
      choose('Tko je branio Siget od Turaka 1566.?', 'Nikola Šubić Zrinski', ['Petar Zrinski', 'Fran Krsto Frankopan', 'kralj Zvonimir'], '**Nikola Šubić Zrinski** branio je Siget od velike turske vojske. Kad su ostali bez hrane, poveo je posljednji juriš i poginuo, 1566.'),
      choose('Koja se dvojica plemića u 17. stoljeću suprotstavila Habsburgovcima?', 'Petar Zrinski i Fran Krsto Frankopan', ['Nikola Šubić Zrinski i ban Jelačić', 'Trpimir i Branimir', 'Koloman i Petar Svačić'], '**Petar Zrinski i Fran Krsto Frankopan** smatrali su da Habsburgovci loše vladaju Hrvatskom. Vladar ih je dao smaknuti, a pokopani su u zagrebačkoj katedrali.'),
    ]),
  ],
  fixed: [],
};

// 4. Kako se živjelo u srednjem vijeku
export const svj: Topic = {
  id: 'svj',
  title: 'Život u srednjem vijeku',
  gens: [
    fact('srednjiVijek', [
      choose('Između kojih je razdoblja srednji vijek?', 'između antike i modernog doba', ['između kamenog doba i antike', 'prije antike', 'nakon modernog doba'], '**Srednji vijek** dolazi nakon **antike**, a prije **modernog doba**.'),
      choose('Gdje su u srednjem vijeku živjeli vladari?', 'u utvrdama i dvorcima', ['u seoskim kućama', 'u samostanima', 'u šatorima'], 'Dom vladara bio je u **utvrdi ili dvorcu**.'),
    ]),
    fact('seljaciHrana', [
      choose('Što su seljaci najčešće jeli?', 'povrće i žitarice, kao kašu ili varivo', ['meso svaki dan', 'ribu i voće', 'kruh iz dućana'], 'Na stolu su najčešće bili **kaša ili varivo** od **povrća i žitarica**. Meso se jelo samo ponekad.'),
      choose('Zašto je kod seljaka često bilo gladi?', 'urodi su bili mali, a alat loš', ['nisu htjeli raditi', 'sve su prodavali u gradu', 'zemlja je bila zabranjena'], 'Alat nije bio dobar, pa su **urodi bili mali**. Kad bi urod bio slab, izbijala je **glad**.'),
      trueFalse('Seljaci su u srednjem vijeku meso jeli rijetko.', true, 'Točno. Jeli su uglavnom povrće i žitarice, a meso **rijetko**.'),
    ]),
    fact('seoskaKuca', [
      choose('Za što su služile dvije prostorije seoske kuće?', 'jedna za ljude, druga za stoku', ['jedna za kuhanje, druga za goste', 'obje za spavanje', 'jedna za školu, druga za crkvu'], 'U jednoj prostoriji živjela je obitelj, a u drugoj **stoka**. Tako su ljudi i životinje bili pod istim krovom.'),
      choose('Od čega su najčešće bile građene seoske kuće?', 'od drva', ['od opeke', 'od stakla', 'od mramora'], 'Seoske kuće najčešće su bile **drvene**, a pod je bio od nabijene gline.'),
      choose('Čemu je služilo ognjište u sredini kuće?', 'za kuhanje i grijanje', ['za ukras', 'za spremanje žita', 'za pranje rublja'], 'Na **ognjištu** se pripremala hrana, a ono je i **grijalo** kuću.'),
      choose('Na čemu su seljaci spavali?', 'na madracima od slame', ['na svilenim jastucima', 'na tepisima', 'na stolu'], 'Spavali su na **madracima od slame**, najčešće na podu.'),
    ]),
    fact('selo', [
      choose('Gdje su seljaci od žita dobivali brašno?', 'u mlinu', ['u kovačnici', 'u crkvi', 'na pašnjaku'], 'Žito se nosilo u **mlin**, gdje se mljelo u brašno.'),
      choose('Gdje su seljaci mogli napraviti ili popraviti alat?', 'u kovačnici', ['u mlinu', 'na groblju', 'u vrtu'], 'Alat se radio i popravljao u **seoskoj kovačnici**.'),
      choose('Koja se od ovih žitarica NIJE sijala u srednjovjekovnom selu?', 'kukuruz', ['raž', 'pšenica', 'zob'], 'Najviše su se sijali **raž, pšenica, ječam i zob**. Kukuruz je u Europu stigao tek kasnije, iz Amerike.'),
    ]),
    fact('gradBolesti', [
      choose('Zašto su u srednjovjekovnim gradovima često izbijale zarazne bolesti?', 'ulice su bile prljave, a otpad je tekao sredinom ulice', ['ljudi su jeli previše mesa', 'gradovi su bili na brdima', 'nije bilo crkava'], 'U blatu i otpadu na ulicama lako su se množile klice, pa su se brzo širile **zarazne bolesti**.'),
      trueFalse('Život u srednjovjekovnom gradu bio je ugodniji nego danas.', false, 'Netočno. Ulice su bile blatne i prljave, a česte su bile **zarazne bolesti** i **požari**.'),
    ]),
    fact('gradPozar', [
      choose('Zašto bi vatra u srednjovjekovnom gradu lako zahvatila cijelu ulicu?', 'kuće su bile drvene i zbijene jedna uz drugu', ['nije bilo kiše', 'ljudi su palili vatre na ulici', 'kuće su bile od kamena'], 'Kuće su bile **od drva** i **zbijene jedna uz drugu**, pa se vatra brzo širila cijelim gradom.'),
      trueFalse('Mnoge kuće u srednjovjekovnim gradovima bile su od drva.', true, 'Točno. Drvene kuće zbijene jedna uz drugu lako su gorjele, pa su **požari** bili velik problem.'),
    ]),
    fact('gradjani', [
      choose('Čime su se građani najčešće bavili?', 'trgovinom i obrtom', ['lovom i gozbama', 'ratovanjem', 'uzgojem stoke'], 'Građani su se bavili **trgovinom i obrtom**.'),
      choose('Što se nalazilo u prizemlju kuće srednjovjekovnog građanina?', 'radnja ili dućan', ['štala za stoku', 'kapelica', 'zatvor'], 'Dolje je bio **dućan ili radionica**, a gore, **na katu**, stanovala je obitelj.'),
    ]),
    fact('plemici', [
      choose('Čime su se plemići bavili u slobodno vrijeme?', 'lovom i gozbama', ['radom u polju', 'trgovinom na tržnici', 'popravljanjem alata'], 'Za zabavu su plemići išli u **lov** i priređivali velike **gozbe**.'),
      choose('Tko je plemiće zabavljao na gozbama?', 'putujući zabavljači', ['seljaci iz polja', 'redovnici', 'turski vojnici'], 'Na gozbe su dolazili **putujući zabavljači** koji su pjevali pjesme o ljubavi i junačkim djelima.'),
      choose('Kakav je bio odnos plemića i vladara?', 'dobar, zajedno su upravljali državom', ['vladar ih nije poznavao', 'stalno su se borili protiv njega', 'nisu smjeli s njim razgovarati'], 'Plemići su bili **bliski s vladarom** i zajedno s njim upravljali državom.'),
    ]),
    fact('utvrda', [
      choose('Gdje su plemići obično živjeli?', 'u utvrdama na vrhu brda', ['u seoskim kućama', 'u gradskim dućanima', 'u mlinovima'], 'Plemići su živjeli u **utvrdama na vrhu brda**, a obitelj je stanovala u glavnoj kuli.'),
      choose('Zašto su prostorije u utvrdi bile tamne i hladne?', 'kroz male prozore ulazilo je malo svjetla, a kamina još nije bilo', ['zidovi su bili od drva', 'nisu imali vrata', 'utvrde su bile pod zemljom'], 'Kroz **male prozore** ulazilo je malo svjetla, a toplinu su **kamini** počeli davati tek kasnije.'),
      choose('Za što je služila glavna dvorana u plemićevu stanu?', 'za gozbe, zabave, primanje gostiju i sastanke', ['za spremanje žita', 'za držanje stoke', 'za kovanje alata'], '**Glavna dvorana** bila je mjesto za gozbe i zabave, za dočeke gostiju, a tu su se plemići i sastajali.'),
    ]),
    fact('rat', [
      choose('Koja je bila jedna od glavnih obveza plemića?', 'pomoći vladaru u ratu', ['obrađivati polje', 'graditi seoske kuće', 'prodavati na tržnici'], 'Kad bi vladar ratovao, plemić je morao ići s njim u boj. Zato mu je trebala dobra i skupa **ratna oprema**.'),
      choose('Zašto je plemić morao imati skupu i kvalitetnu ratnu opremu?', 'da bude zaštićen kad pomaže vladaru u ratu', ['da lakše jaše konja', 'da ga seljaci ne prepoznaju', 'jer ju je dobio od Turaka'], 'Plemić je morao **pomagati vladaru u ratu**, pa mu je trebala dobra oprema da bude što bolje **zaštićen** u borbi.'),
    ]),
    fact('usporedi', [
      choose('Što je bio najveći problem seljaka?', 'glad', ['požari u gradu', 'previše gozbi', 'skupa ratna oprema'], 'Na selu je zbog malih uroda nedostajalo hrane, pa je bilo **gladi**. U gradu su problem bile **zarazne bolesti**.'),
      choose('Što je bio veliki problem u srednjovjekovnim gradovima?', 'zarazne bolesti', ['glad zbog slabog uroda', 'premalo crkava', 'previše lova'], 'U gradovima su se zbog prljavštine širile **zarazne bolesti**, a drvene kuće često su gorjele.'),
    ]),
  ],
  fixed: [],
};
