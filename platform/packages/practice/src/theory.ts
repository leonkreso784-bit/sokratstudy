// Short theory ("Podsjetnik") per kind of task, and the Teorija pages per topic.
// Hand-written, ported from Otok brojeva's lessons.js. Numbers use non-breaking spaces.
import type { TopicId } from './question';
import { fmt } from './numbers';

export interface Reminder {
  id: string;
  topic: TopicId;
  title: string;
  /** One or two sentences, **bold** allowed. */
  rule: string;
  /** One worked example, shown on a white card. */
  example: string;
  /** "Riječi koje zvuče slično" rows. */
  pairs?: [string, string][];
  /** A short trick, shown under the example. */
  tip?: string;
}

export const REMINDERS: Reminder[] = [
  {
    id: 'nule', topic: 'dek', title: 'Nula čuva mjesto',
    rule: 'Šesteroznamenkasti broj ima **6 mjesta**: ST, DT, T, S, D, J. Ako neke jedinice **nema**, na njezino mjesto piše se **0**. Inače se sve znamenke pomaknu i broj postane drugi.',
    example: '4 ST + 2 T + 7 J = **402 007**, a ne 427',
    tip: 'Prvo nacrtaj tablicu ST · DT · T · S · D · J, upiši što imaš, a u prazna mjesta stavi 0.',
  },
  {
    id: 'rastavi', topic: 'dek', title: 'Rastavljanje broja',
    rule: 'Za **svaku znamenku** koja nije 0 napiše se koliko je ima i **na kojem je mjestu**. Nule se ne pišu u rastavu, ali one određuju mjesto ostalih znamenaka.',
    example: '703 050 = **7 ST + 3 T + 5 D**',
    tip: 'Mjesta se broje s desna: J, D, S, T, DT, ST.',
  },
  {
    id: 'rijeci', topic: 'rijeci', title: 'Kako čitamo velike brojeve',
    rule: 'Veliki broj se dijeli na **dva dijela**: zadnje tri znamenke su ostatak, a sve lijevo od njih su **tisuće**. Svaki dio se čita kao obično.\nIza dvije, tri ili četiri kaže se **tisuće** (šezdeset tri tisuće). Inače se kaže **tisuća** (pet tisuća, dvanaest tisuća, dvadeset jedna tisuća).',
    example: '307 060 → **tristo sedam tisuća** | **šezdeset**',
    pairs: [['dvjesto', '200'], ['dvadeset', '20'], ['tristo', '300'], ['trideset', '30']],
  },
  {
    id: 'vrijednost', topic: 'mv', title: 'Mjesto određuje vrijednost',
    rule: 'Ista znamenka vrijedi različito, ovisno o tome **na kojem je mjestu**.',
    example: '5 u J = 5 · u D = 50 · u S = 500 · u T = 5 000 · u DT = 50 000 · u ST = **500 000**',
    tip: 'Vrijednost je znamenka, a iza nje onoliko nula koliko je mjesta desno od nje.',
  },
  {
    id: 'pretvaranje', topic: 'mv', title: 'Ljestve dekadskih jedinica',
    rule: 'Svaka jedinica je **10 puta veća** od one desno od nje. Jedna stepenica je jedna nula više.',
    example: '1 ST = 10 DT = 100 T = 1 000 S = 10 000 D = **100 000 J**',
    tip: 'ST je 5 stepenica iznad J, pa je 1 ST = 1 i pet nula = 100 000 J.',
  },
  {
    id: 'zaJedan', topic: 'mv', title: 'Za 1 DT veći, za 1 ST manji',
    rule: '„Za 1 DT veći” znači: dodaj **10 000**. Mijenja se samo znamenka na mjestu DT. Ako je ondje 9, postaje 0, a mjesto lijevo dobije 1 više.',
    example: '593 678 + 1 DT + 1 D = **603 688**',
    tip: 'Prvo nađi mjesto, pa promijeni samo njega.',
  },
  {
    id: 'usporedi', topic: 'usp', title: 'Kako uspoređujemo brojeve',
    rule: '1. **Prebroji znamenke.** Broj s više znamenaka je veći.\n2. Ako ih je jednako, uspoređuj **s lijeva**: ST, pa DT, pa T…\n3. Prvo mjesto na kojem se razlikuju **odlučuje**.',
    example: '4**6**5 202 > 4**5**6 301, jer je 6 DT > 5 DT',
    tip: 'Otvorena strana znaka > uvijek gleda prema većem broju, kao gladni krokodil.',
  },
  {
    id: 'poredaj', topic: 'usp', title: 'Poredaj brojeve',
    rule: 'Prvo nađi **najmanji** broj (najmanje znamenaka, pa najmanja prva znamenka), zapiši ga i prekriži. Onda ponovi s ostalima.',
    example: '45 504 < 405 450 < 450 045 < 450 450',
    tip: '„Veći od a, a manji od b” znači da je broj **između**, ne smije biti jednak ni a ni b.',
  },
  {
    id: 'znamenke', topic: 'usp', title: 'Najveći i najmanji broj od znamenaka',
    rule: '**Najveći:** znamenke od najveće prema najmanjoj. **Najmanji:** od najmanje, ali broj ne smije početi nulom, pa prvo ide najmanja znamenka koja nije 0, a odmah iza nje 0.',
    example: '0, 8, 3, 2, 4, 9 → najveći **984 320**, najmanji **203 489**',
  },
  {
    id: 'niz', topic: 'niz', title: 'Nizovi po pravilu',
    rule: '1. Oduzmi dva susjedna broja, to je **korak**.\n2. Provjeri korak i na sljedećem paru.\n3. Dodaj ili oduzmi korak, a pazi na prijelaz preko 9.',
    example: '274 998 → 274 999 → **275 000** → 275 001',
    tip: 'Kod koraka 1 000 mijenja se mjesto T, kod koraka 10 000 mjesto DT. Ostala mjesta ostaju ista.',
  },
  {
    id: 'susjedi', topic: 'niz', title: 'Prethodnik i sljedbenik',
    rule: '**Prethodnik** je za 1 manji, stoji ispred. **Sljedbenik** je za 1 veći, stoji iza.',
    example: '**399 999** ← 400 000 → **400 001**',
    tip: 'Kad se od broja s nulama na kraju oduzme 1, nule postanu devetke: 70 000 − 1 = 69 999.',
  },
  {
    id: 'pravac', topic: 'niz', title: 'Brojevni pravac',
    rule: '1. Pogledaj prvi i zadnji broj.\n2. Izračunaj koliko vrijedi **jedan razmak**: razlika podijeljena brojem razmaka.\n3. Broji crtice od početka do strelice.',
    example: '999 990 … 1 000 000, 10 razmaka → 1 razmak = 1, pa je 4 razmaka nakon 999 990 broj **999 994**',
    tip: '999 994 ima 6 znamenaka kao i susjedi na pravcu, a ne 5.',
  },
  {
    id: 'pisanoZbrajanje', topic: 'zbr', title: 'Pisano zbrajanje',
    rule: 'Brojeve potpiši tako da su **jedinice ispod jedinica**, desetice ispod desetica i tako dalje. Zbraja se **zdesna**. Ako je zbroj u stupcu 10 ili više, zapiši jedinice, a **1 prenesi** u sljedeći stupac.\nRiječi **ukupno, zajedno, još** obično znače zbrajanje.',
    example: '4\u00a0835 + 2\u00a0678 = **7\u00a0513**',
    tip: 'Provjeri oduzimanjem: 7\u00a0513 − 2\u00a0678 = 4\u00a0835.',
  },
  {
    id: 'pisanoOduzimanje', topic: 'odu', title: 'Pisano oduzimanje',
    rule: 'Veći broj ide gore, manji ispod, jedinice ispod jedinica. Oduzima se **zdesna**. Ako je gornja znamenka manja, **posudi** 1 od susjednog stupca: gornja dobije 10 više, a susjedna postane za 1 manja.\nRiječi **ostalo, preostalo, prodano, platila** obično znače oduzimanje.',
    example: '500\u00a0000 − 123\u00a0456 = **376\u00a0544**',
    tip: 'Provjeri zbrajanjem: 376\u00a0544 + 123\u00a0456 = 500\u00a0000.',
  },
  {
    id: 'zaKoliko', topic: 'raz', title: 'Za koliko više, za koliko manje',
    rule: '**Za koliko** je jedan broj veći ili manji od drugoga, dobiva se **oduzimanjem**: veći − manji.\nPazi: „b **više od** a” znači a + b, a „b **manje od** a” znači a − b.',
    example: 'Ana 12\u00a0400, Marko 3\u00a0100 više → Marko ima 12\u00a0400 + 3\u00a0100 = **15\u00a0500**',
  },
  {
    id: 'pocetak', topic: 'nep', title: 'Kad se traži početak',
    rule: 'Ako je nešto **oduzeto** (prodano, potrošeno) i znamo koliko je ostalo, početak se dobiva **zbrajanjem**: ostalo + oduzeto.\nAko je nešto **dodano** i znamo koliko je bilo na kraju, početak se dobiva **oduzimanjem**: kraj − dodano.',
    example: 'Prodano 3\u00a0200, ostalo 5\u00a0800 → na početku 5\u00a0800 + 3\u00a0200 = **9\u00a0000**',
    tip: 'Provjeri tako da priču ispričaš od početka s dobivenim brojem.',
  },
  {
    id: 'dvaKoraka', topic: 'dva', title: 'Zadatak u dva koraka',
    rule: 'Rastavi priču na **dva dijela** i računaj redom: prvo ono što se dogodilo prvo, pa ono drugo. Svaki međurezultat zapiši.',
    example: '8\u00a0000 kg + 1\u00a0500 kg = 9\u00a0500 kg, pa 9\u00a0500 kg − 2\u00a0700 kg = **6\u00a0800 kg**',
  },
  {
    id: 'zbrojStupci', topic: 'pzb', title: 'Pisano zbrajanje po stupcima',
    rule: 'Brojeve potpiši tako da su **jedinice ispod jedinica**, desetice ispod desetica i tako dalje. Zbrajaj **zdesna**. Ako je zbroj u stupcu 10 ili više, napiši samo jedinice, a **1 prenesi** u sljedeći stupac i ondje je pribroji.',
    example: `${fmt(4835)} + ${fmt(2678)} = **${fmt(7513)}**`,
    tip: 'Prenesenu 1 ne zaboravi: u stupcu desetica ovdje je 3 + 7 + 1 = 11.',
  },
  {
    id: 'zbrojDevetke', topic: 'pzb', title: 'Prijenos kroz devetke',
    rule: 'Kad je u brojevima mnogo devetki, prijenos putuje **dalje, stupac po stupac**: 9 + 1 = 10, napiši 0, a 1 opet prenesi. Zato se kraj broja često pretvori u nule.',
    example: `${fmt(48999)} + ${fmt(1347)} = **${fmt(50346)}**`,
    tip: `Provjeri oduzimanjem: ${fmt(50346)} − ${fmt(1347)} = ${fmt(48999)}.`,
  },
  {
    id: 'razlikaStupci', topic: 'poo', title: 'Pisano oduzimanje po stupcima',
    rule: 'Veći broj ide gore, manji ispod, **jedinice ispod jedinica**. Oduzimaj **zdesna**. Ako je gornja znamenka manja od donje, **posudi** 1 iz sljedećeg stupca: gornja znamenka dobije 10 više, a sljedeći stupac postane **za 1 manji**.',
    example: `${fmt(7513)} − ${fmt(2678)} = **${fmt(4835)}**`,
    tip: `Provjeri zbrajanjem: ${fmt(4835)} + ${fmt(2678)} = ${fmt(7513)}.`,
  },
  {
    id: 'razlikaNule', topic: 'poo', title: 'Posuđivanje preko nule',
    rule: 'Iz nule se ne može posuditi. Posudi iz **prvog stupca slijeva koji nije 0**: on postane za 1 manji, nule između njega i tvog stupca postanu **9**, a tvoj stupac dobije 10.\nU broju 50 000 prva znamenka 5 postane 4, tri nule postanu 9, a zadnja nula postane 10.',
    example: `${fmt(50000)} − ${fmt(23476)} = **${fmt(26524)}**`,
    tip: `Provjeri zbrajanjem: ${fmt(26524)} + ${fmt(23476)} = ${fmt(50000)}.`,
  },
  {
    id: 'nepoznatiClan', topic: 'veza', title: 'Nepoznati pribrojnik, umanjenik i umanjitelj',
    rule: '**Pribrojnik** = zbroj − poznati pribrojnik.\n**Umanjenik** = razlika + umanjitelj.\n**Umanjitelj** = umanjenik − razlika.',
    example: `□ + ${fmt(3456)} = ${fmt(9000)}, pa je □ = ${fmt(9000)} − ${fmt(3456)} = **${fmt(5544)}**`,
    tip: 'Upiši broj na mjesto kvadratića i provjeri je li jednakost točna.',
  },
  {
    id: 'provjera', topic: 'veza', title: 'Provjera zbrajanjem i oduzimanjem',
    rule: 'Zbrajanje i oduzimanje su **obrnute radnje**.\nOduzimanje provjeravamo zbrajanjem: **razlika + umanjitelj = umanjenik**.\nZbrajanje provjeravamo oduzimanjem: **zbroj − pribrojnik = drugi pribrojnik**.',
    example: `${fmt(9000)} − ${fmt(3456)} = ${fmt(5544)}, jer je ${fmt(5544)} + ${fmt(3456)} = **${fmt(9000)}**`,
    tip: 'Ako provjera ne vrati prvi broj, negdje je pogreška.',
  },
  {
    id: 'slovoBroj', topic: 'jed', title: 'Slovo je broj',
    rule: 'U jednakosti **slovo** (x, n, a …) znači broj koji tražimo. Rješava se kao zadatak s kvadratićem: odluči koja je radnja potrebna, pa izračunaj. Obje strane jednakosti moraju imati **istu vrijednost**.',
    example: `x + ${fmt(1250)} = ${fmt(4000)}, pa je x = ${fmt(4000)} − ${fmt(1250)} = **${fmt(2750)}**`,
    tip: `Zamijeni slovo brojem: ${fmt(2750)} + ${fmt(1250)} = ${fmt(4000)}. Točno!`,
  },
  {
    id: 'objeStrane', topic: 'jed', title: 'Prvo izračunaj stranu s računom',
    rule: 'Ako je s jedne strane jednakosti **račun**, prvo ga izračunaj. To je vrijednost cijele strane. Zatim traži nepoznati broj kao i prije.',
    example: `x + ${fmt(1250)} = ${fmt(3000)} + ${fmt(1000)}, ${fmt(3000)} + ${fmt(1000)} = ${fmt(4000)}, pa je x = ${fmt(4000)} − ${fmt(1250)} = **${fmt(2750)}**`,
  },
  {
    id: 'usporediIzraze', topic: 'nej', title: 'Usporedi izraze',
    rule: 'Prvo **izračunaj** svaki izraz, pa usporedi dobivene brojeve. Znak <, = ili > stavlja se tek na kraju.',
    example: `${fmt(4500)} + ${fmt(3200)} < ${fmt(9000)} − ${fmt(1000)}, jer je ${fmt(7700)} < ${fmt(8000)}`,
    tip: 'Otvorena strana znaka uvijek gleda prema većem broju.',
  },
  {
    id: 'nejednadzba', topic: 'nej', title: 'Najmanji i najveći broj u nejednakosti',
    rule: 'Izračunaj **granicu**. Znak < ili > granicu **ne uključuje**. Prirodni brojevi su 1, 2, 3 …\nKad x mora biti **veći** od granice g, najmanji je **g + 1**. Kad mora biti **manji** od g, najveći je **g − 1**.',
    example: `x + ${fmt(2300)} > ${fmt(5000)}, granica je ${fmt(2700)}, pa je najmanji x = **${fmt(2701)}**`,
    tip: `Sam broj ${fmt(2700)} nije rješenje: ${fmt(2700)} + ${fmt(2300)} = ${fmt(5000)}, a to nije veće od ${fmt(5000)}.`,
  },

  {
    id: 'tablica', topic: 'tab', title: 'Kako čitamo tablicu',
    rule: 'Prvo pročitaj **naslov** i **zaglavlje**: govore što brojevi znače. Zatim nađi **redak** koji se traži i pročitaj broj u njemu.',
    example: 'Posuđene knjige: travanj **86**, svibanj **124**. U svibnju su posuđene **124** knjige.',
    tip: 'Prstom prati redak slijeva nadesno, da oko ne skoči u susjedni.',
  },
  {
    id: 'tablicaRacun', topic: 'tab', title: 'Računanje s podatcima',
    rule: '**Koliko više?** Oduzmi manji broj od većeg. **Koliko zajedno?** Zbroji. Ako nedostaje jedan broj, od **zbroja svih** oduzmi brojeve koje znaš.',
    example: `Travanj ${86}, svibanj ${124}: u svibnju je ${124} − ${86} = **${124 - 86}** više`,
    tip: 'Riječ „više” u pitanju „koliko više” znači oduzimanje, ne zbrajanje.',
  },
  {
    id: 'grafikon', topic: 'gra', title: 'Kako čitamo stupčasti grafikon',
    rule: 'Što je **stupac viši**, to je broj veći. Od **vrha stupca** pogledaj ravno ulijevo, do osi s brojevima. Prvo odredi koliko vrijedi **jedan razmak**.',
    example: 'Na osi piše 0, 20, 40, a između su po 2 razmaka. Jedan razmak vrijedi 20 : 2 = **10**.',
    tip: 'Ako stupac završi na pola razmaka, uzmi broj točno u sredini.',
  },
  {
    id: 'sigurno', topic: 'vje', title: 'Sigurno, moguće ili nemoguće',
    rule: '**Siguran** događaj mora se dogoditi. **Nemoguć** događaj ne može se dogoditi. Ako se može dogoditi, ali i ne mora, događaj je **moguć, ali nije siguran**.',
    example: 'Igraća kocka (1 do 6): broj manji od 7 je **sigurno**, broj 4 je **moguće**, broj 9 je **nemoguće**.',
    tip: 'Pitaj se: mora li se dogoditi? Ako ne mora, može li se uopće dogoditi?',
  },
  {
    id: 'vjerojatnije', topic: 'vrj', title: 'Što je vjerojatnije?',
    rule: '**Prebroji**. Ono čega ima više, **vjerojatnije** je izvući. Ono čega ima manje, **manje je vjerojatno**. Ako ih je jednako, **jednako je vjerojatno**.',
    example: 'U vrećici: 5 crvenih i 2 plave. **Vjerojatnije** je izvući crvenu.',
    tip: 'Vjerojatnije ne znači sigurno: i dalje možeš izvući plavu.',
  },

  {
    id: 'vrsteKutova', topic: 'kut', title: 'Pravi, šiljasti i tupi kut',
    rule: '**Pravi kut** je kao ugao lista papira. **Šiljasti kut** je manji od pravog. **Tupi kut** je veći od pravog.',
    example: 'Prisloni ugao papira uz kut. Krak je unutar papira: **šiljasti**. Krak viri izvan papira: **tupi**.',
    tip: 'Duljina krakova ne mijenja kut. Gleda se samo koliko su krakovi razmaknuti.',
  },
  {
    id: 'dijeloviKuta', topic: 'kut', title: 'Dijelovi kuta',
    rule: 'Kut ima jedan **vrh** i dva **kraka**. Točka **pripada kutu** ako je između krakova ili na kraku.',
    example: 'Kut s vrhom **V** i krakovima **a** i **b**.',
  },
  {
    id: 'krugKruznica', topic: 'kru', title: 'Krug i kružnica',
    rule: '**Kružnica** je samo zaobljena crta. **Krug** je ta crta zajedno sa svime što je unutar nje.',
    example: 'Obruč je kao **kružnica**, a novčić je kao **krug**.',
    tip: 'Točka na kružnici pripada i krugu. Središte pripada krugu, ali ne i kružnici.',
  },
  {
    id: 'polumjer', topic: 'kru', title: 'Središte i polumjer',
    rule: '**Polumjer** je dužina od **središta** do bilo koje točke kružnice. Svi polumjeri iste kružnice **jednako su dugi**.',
    example: 'Od središta S do točke T na kružnici je 4 cm. Polumjer je **4 cm**.',
    tip: 'Mjeri od središta, a ne s jednog kraja kruga na drugi.',
  },
  {
    id: 'dijeloviTrokuta', topic: 'tro', title: 'Vrhovi, stranice i kutovi trokuta',
    rule: 'Trokut ima **3 vrha** (A, B, C), **3 stranice** (a, b, c) i **3 kuta**. Stranica a je **nasuprot** vrhu A, b nasuprot vrhu B, a c nasuprot vrhu C.',
    example: 'Stranica **a** spaja vrhove **B i C**, zato ne dodiruje vrh **A**.',
    tip: 'U imenu stranice i vrhova koje ona spaja pojave se sva tri slova: a, B, C.',
  },
  {
    id: 'opsegTrokuta', topic: 'ops', title: 'Opseg trokuta',
    rule: '**Opseg** je zbroj duljina svih triju stranica: **a + b + c**. Ako znaš opseg i dvije stranice, treću dobiješ tako da od opsega **oduzmeš obje** poznate.',
    example: 'a = 5 cm, b = 7 cm, c = 8 cm. Opseg je 5 + 7 + 8 = **20 cm**.',
    tip: 'Zamisli da hodaš uz rub trokuta jedan cijeli krug i zbrojiš put.',
  },

  // Priroda i društvo: Prošlost moje domovine (one card per big idea of each lesson).
  {
    id: 'pid-doseljenje', topic: 'dom', title: 'Hrvati dolaze u novu domovinu',
    rule: 'Hrvati su se u **7. stoljeću** doselili iz **Bijele Hrvatske** u **Dalmaciju**. Do početka 9. stoljeća osnovali su prve države, **kneževine**, a na njihovu čelu bili su **knezovi**.',
    example: 'Tri kneževine: **Hrvatska** (najveća, od mora do Kupe), **Donja Panonija** (između Kupe i Drave) i **Neretvanska** (na jugu, uz Neretvu).',
    tip: 'Kupa dijeli Hrvatsku i Donju Panoniju. Neretvanska je uz Neretvu, kako joj i ime kaže.',
  },
  {
    id: 'pid-krscanstvo', topic: 'dom', title: 'Hrvati postaju kršćani',
    rule: 'Hrvati su kršćanstvo upoznali u **Dalmaciji**. Prelazak je trajao **nekoliko stoljeća**, a većina ga je prihvatila do kraja 9. stoljeća. S kršćanstvom su došli pismenost, umjetnost i kultura.',
    example: '**Višeslavova krstionica** (početak 9. stoljeća) toliko je velika jer su se krstili odrasli.',
  },
  {
    id: 'pid-knezovi', topic: 'kra', title: 'Knezovi i prvi kralj',
    rule: 'U 9. stoljeću vladali su **knez Trpimir** (po njemu **Trpimirovići**) i **knez Branimir**, kojeg je papa priznao kao samostalnog vladara. U **10. stoljeću** Hrvatska postaje **kraljevstvo**, a prvi kralj je **Tomislav**.',
    example: 'Natpis „**Branimir, knez Hrvata**”: hrvatsko ime prvi put uklesano u kamen.',
    tip: 'Redom: knez Trpimir, knez Branimir, kralj Tomislav, kralj Zvonimir.',
  },
  {
    id: 'pid-vrhunac', topic: 'kra', title: 'Vrhunac moći i Bašćanska ploča',
    rule: 'U **11. stoljeću** Hrvatska je na vrhuncu moći za **Petra Krešimira IV.** (Šibenik je „Krešimirov grad”) i **Zvonimira** (Knin je „Zvonimirov grad”). Pisalo se **latinicom, glagoljicom i ćirilicom**.',
    example: '**Bašćanska ploča**, otok Krk: glagoljica, hrvatski jezik, „**Zvonimir, kralj hrvatski**”.',
  },
  {
    id: 'pid-zajednice', topic: 'eur', title: 'Hrvatska u zajednici s drugima',
    rule: 'Zvonimir nije ostavio sina nasljednika, pa početkom 12. stoljeća vlast preuzimaju **mađarski kraljevi** (**Ugarsko-Hrvatsko Kraljevstvo**). U 16. stoljeću Hrvati biraju **Habsburgovce** (**Habsburška Monarhija**). Istrom i Dalmacijom vlada **Venecija**, a **Dubrovnik** je samostalan.',
    example: 'Redom: hrvatski vladari, Ugarsko-Hrvatsko Kraljevstvo, Habsburška Monarhija.',
    tip: 'Godine: 1102. s Mađarima, 1527. s Habsburgovcima.',
  },
  {
    id: 'pid-ban', topic: 'eur', title: 'Ban, Sabor i plemići',
    rule: '**Ban** je kraljev zamjenik: upravlja Hrvatskom, zapovijeda vojskom i predsjeda **Saborom**. Sabor je skup plemića koji raspravlja o važnim pitanjima. Najmoćnije obitelji su **Zrinski i Frankopani**.',
    example: 'Ban = kraljev zamjenik + zapovjednik vojske + predsjednik Sabora.',
  },
  {
    id: 'pid-turci', topic: 'eur', title: 'Stogodišnji rat s Turcima',
    rule: 'Turci stižu sredinom 15. stoljeća. **1493.** Hrvati su poraženi na **Krbavskom polju**, a **1593.** pobjeđuju **kod Siska** i zaustavljaju turska osvajanja.',
    example: '**Nikola Šubić Zrinski** branio je **Siget** 1566. **Petar Zrinski i Fran Krsto Frankopan** u 17. stoljeću suprotstavili su se Habsburgovcima.',
    tip: 'Od 1493. do 1593. je 100 godina, zato „stogodišnji rat”.',
  },
  {
    id: 'pid-selo', topic: 'svj', title: 'Život na selu',
    rule: 'Seljaci rade u polju s lošim alatom, urodi su mali i često je **glad**. Jedu **povrće i žitarice** (kaša, varivo), meso rijetko. Kuća je **drvena**, s **dvije prostorije**: za ljude i za stoku, a u sredini je **ognjište**.',
    example: 'U selu: imanje gospodara, crkva s grobljem, **kovačnica**, pašnjaci, **mlin** za brašno.',
  },
  {
    id: 'pid-grad', topic: 'svj', title: 'Život u gradu i život plemića',
    rule: 'U gradu su ulice blatne, a kanalizacija teče ulicom, pa se šire **zarazne bolesti**. Drvene, zbijene kuće često **gore**. Građani se bave **trgovinom i obrtom**. **Plemići** su bliski s vladarom, žive u **utvrdama na brdu**, a slobodno vrijeme provode u **lovu i gozbama**.',
    example: 'Selo: glad. Grad: bolesti i požari. Plemići: lov, gozbe, zabave.',
  },
];

const SKILL_REMINDER: Record<string, string> = {
  'dek:unitsToNum': 'nule', 'dek:multToNum': 'nule', 'dek:unitsToTable': 'nule', 'dek:cards': 'nule',
  'dek:decompose': 'rastavi', 'dek:fillUnits': 'rastavi',
  'mv:digitValue': 'vrijednost', 'mv:digitAtPlace': 'vrijednost', 'mv:conversions': 'pretvaranje', 'mv:moreLess': 'zaJedan',
  'usp:cmpSwap': 'usporedi', 'usp:cmpLen': 'usporedi', 'usp:cmpUnits': 'usporedi', 'usp:cmpClose': 'usporedi', 'usp:fixed-1': 'usporedi',
  'usp:order': 'poredaj', 'usp:between': 'poredaj', 'usp:fromDigits': 'znamenke', 'usp:fixed-2': 'znamenke',
  'niz:sequence': 'niz', 'niz:countBack': 'niz', 'niz:neighbours': 'susjedi', 'niz:numberLine': 'pravac', 'niz:fixed-1': 'pravac', 'niz:fixed-2': 'pravac',
  'pzb:noCarry4': 'zbrojStupci', 'pzb:carry4': 'zbrojStupci', 'pzb:noCarryBig': 'zbrojStupci', 'pzb:carryBig': 'zbrojStupci', 'pzb:pickSum': 'zbrojStupci',
  'pzb:chain': 'zbrojDevetke', 'pzb:fixed-1': 'zbrojDevetke', 'pzb:fixed-2': 'zbrojStupci', 'pzb:fixed-3': 'zbrojStupci',
  'poo:noBorrow4': 'razlikaStupci', 'poo:borrow4': 'razlikaStupci', 'poo:noBorrowBig': 'razlikaStupci', 'poo:borrowBig': 'razlikaStupci', 'poo:pickDiff': 'razlikaStupci',
  'poo:zeros': 'razlikaNule', 'poo:fixed-1': 'razlikaNule', 'poo:fixed-2': 'razlikaStupci', 'poo:fixed-3': 'razlikaNule',
  'veza:addend': 'nepoznatiClan', 'veza:minuend': 'nepoznatiClan', 'veza:subtrahend': 'nepoznatiClan',
  'veza:fixed-1': 'nepoznatiClan', 'veza:fixed-2': 'nepoznatiClan', 'veza:fixed-3': 'nepoznatiClan',
  'veza:checkSub': 'provjera', 'veza:checkAdd': 'provjera', 'veza:verdict': 'provjera',
  'jed:xPlus': 'slovoBroj', 'jed:plusX': 'slovoBroj', 'jed:xMinus': 'slovoBroj', 'jed:minusX': 'slovoBroj', 'jed:pickRoot': 'slovoBroj',
  'jed:fixed-1': 'slovoBroj', 'jed:fixed-2': 'slovoBroj', 'jed:fixed-3': 'slovoBroj', 'jed:bothSides': 'objeStrane',
  'tab:read': 'tablica', 'tab:extreme': 'tablica', 'tab:rank': 'tablica', 'tab:sentence': 'tablica', 'tab:diff': 'tablicaRacun', 'tab:both': 'tablicaRacun', 'tab:missing': 'tablicaRacun',
  'kut:parts': 'dijeloviKuta', 'kut:inside': 'dijeloviKuta', 'kru:radiusGrid': 'polumjer', 'kru:distance': 'polumjer', 'kru:parts': 'polumjer',
  'nej:cmpExpr': 'usporediIzraze', 'nej:fixed-1': 'usporediIzraze',
  'nej:pickIneq': 'nejednadzba', 'nej:smallest': 'nejednadzba', 'nej:largest': 'nejednadzba', 'nej:howMany': 'nejednadzba', 'nej:fixed-2': 'nejednadzba', 'nej:fixed-3': 'nejednadzba',
};

export const theoryFor = (topic: TopicId): Reminder[] => REMINDERS.filter(r => r.topic === topic);

/** The reminder for a skill ("topic:generator"); unknown skills get their topic's first reminder. */
export function reminderFor(skill: string): Reminder {
  const id = SKILL_REMINDER[skill];
  const hit = id && REMINDERS.find(r => r.id === id);
  if (hit) return hit;
  const topic = skill.split(':')[0] as TopicId;
  return theoryFor(topic)[0] ?? REMINDERS[0];
}
