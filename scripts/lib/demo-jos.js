// demo-jos.js — DRUGI skup pokaznih podataka za `scripts/demo-zajednica.js --jos` (samo STAGING). Izmišljeni nadimci.
// Predmet `accounting` se namjerno NE koristi: u njega pišu authed testovi M3/M4, pa bi im brojke smetale.
'use strict';

const materijali = [
  { kljuc: 'rac', autor: 'bilanca_ok', predmet: 'accounting-hr', sati: 16, slika: 'city-ston.jpg',
    naziv: 'Bilanca i račun dobiti i gubitka', opis: 'Dva temeljna izvještaja, s primjerom malog hotela.',
    lekcije: [
      { n: 'Bilanca',
        t: ['Bilanca prikazuje imovinu, obveze i kapital na određeni dan.', 'Imovina je uvijek jednaka zbroju obveza i kapitala.'],
        k: [['Aktiva', 'Imovina kojom poduzeće raspolaže.'], ['Pasiva', 'Izvori imovine: kapital i obveze.'], ['Kapital', 'Vlastiti izvor financiranja: imovina umanjena za obveze.']],
        p: [['Imovina je 100, obveze su 60. Kapital je:', '40', '160', '60'], ['Bilanca prikazuje stanje:', 'na određeni dan', 'kroz cijelu godinu', 'samo na početku poslovanja']],
        d: [['Popis izvora imovine u bilanci zove se ___.', 'pasiva']] },
      { n: 'Račun dobiti i gubitka',
        t: ['Račun dobiti i gubitka prikazuje prihode i rashode kroz razdoblje. Razlika je dobit ili gubitak.'],
        k: [['Prihod', 'Povećanje ekonomskih koristi, npr. prodaja noćenja.'], ['Rashod', 'Smanjenje ekonomskih koristi, npr. trošak struje.'], ['Dobit', 'Prihodi veći od rashoda.']],
        p: [['Ako su rashodi veći od prihoda, nastaje:', 'gubitak', 'dobit', 'kapital']],
        d: [['Prodana noćenja hotelu su ___.', 'prihod']] }
    ] },
  { kljuc: 'mak', autor: 'makro_mia', predmet: 'macroeconomics-hr', sati: 5,
    naziv: 'BDP i inflacija za početnike', opis: 'Što se mjeri i gdje svi griješe.',
    lekcije: [
      { n: 'Bruto domaći proizvod',
        t: ['BDP je tržišna vrijednost svih finalnih dobara i usluga proizvedenih u zemlji u određenom razdoblju.', 'Intermedijarna dobra se ne broje zasebno, da se ista vrijednost ne zbroji dvaput.'],
        k: [['BDP', 'Vrijednost finalnih dobara i usluga proizvedenih u zemlji u razdoblju.'], ['Realni BDP', 'BDP iskazan u stalnim cijenama bazne godine.'], ['Nominalni BDP', 'BDP iskazan u tekućim cijenama.']],
        p: [['Što se NE broji zasebno u BDP?', 'Brašno koje kupi pekara', 'Kruh koji kupi kućanstvo', 'Šišanje kod frizera'], ['BDP bez utjecaja promjene cijena je:', 'realni', 'nominalni', 'ukupni']],
        d: [['Vrijednost proizvodnje u tekućim cijenama je ___ BDP.', 'nominalni']] },
      { n: 'Inflacija',
        t: ['Inflacija je rast opće razine cijena. Jedan poskupjeli proizvod još nije inflacija.'],
        k: [['Inflacija', 'Rast opće razine cijena, uz pad kupovne moći novca.'], ['Deflacija', 'Pad opće razine cijena.'], ['Indeks potrošačkih cijena', 'Mjeri promjenu cijene košarice koju kupuje prosječno kućanstvo.']],
        p: [['Uz inflaciju kupovna moć novca:', 'pada', 'raste', 'ostaje ista']],
        d: [['Pad opće razine cijena zove se ___.', 'deflacija']] }
    ] },
  { kljuc: 'men', autor: 'tim_lider', predmet: 'management-hr', sati: 33,
    naziv: 'Funkcije menadžmenta', opis: 'Pet funkcija i po jedan primjer za svaku.',
    lekcije: [
      { n: 'Planiranje i organiziranje',
        t: ['Planiranje određuje ciljeve i put do njih, a organiziranje raspoređuje ljude, zadatke i ovlasti.'],
        k: [['Planiranje', 'Određivanje ciljeva i načina da se ostvare.'], ['Organiziranje', 'Podjela zadataka, ovlasti i resursa.'], ['Raspon kontrole', 'Broj podređenih kojima izravno upravlja jedan menadžer.']],
        p: [['Koja funkcija prethodi ostalima?', 'Planiranje', 'Kontroliranje', 'Vođenje']],
        d: [['Podjela zadataka i ovlasti pripada funkciji ___.', 'organiziranja']] },
      { n: 'Vođenje i kontroliranje',
        t: ['Vođenje utječe na ljude da rade prema ciljevima, a kontroliranje uspoređuje ostvareno s planiranim.'],
        k: [['Vođenje', 'Utjecanje na ljude da doprinose ciljevima.'], ['Kontroliranje', 'Usporedba ostvarenog s planom i ispravljanje odstupanja.'], ['Kadroviranje', 'Pribavljanje, raspored i razvoj zaposlenika.']],
        p: [['Usporedba ostvarenog s planom je:', 'kontroliranje', 'vođenje', 'kadroviranje']],
        d: [['Zapošljavanje i razvoj ljudi zove se ___.', 'kadroviranje']] }
    ] },
  { kljuc: 'geo', autor: 'karta_u_ruci', predmet: 'geography-hr', sati: 11, slika: 'city-dubrovnik.jpg',
    naziv: 'Jadranska Hrvatska ukratko', opis: 'Reljef, klima i otoci, bez suvišnog.',
    lekcije: [
      { n: 'Reljef i klima',
        t: ['Hrvatska obala je razvedena i pretežno građena od vapnenca, zato su česti krški oblici.'],
        k: [['Krš', 'Reljef nastao otapanjem vapnenca i dolomita.'], ['Bura', 'Hladan i mahovit vjetar koji puše s kopna prema moru.'], ['Jugo', 'Topao i vlažan vjetar s jugoistoka.'], ['Polje u kršu', 'Velika, zaravnjena krška udubina.']],
        p: [['Koji vjetar puše s kopna i donosi hladnoću?', 'Bura', 'Jugo', 'Maestral'], ['Krš nastaje otapanjem:', 'vapnenca', 'granita', 'pijeska']],
        d: [['Topao i vlažan jugoistočni vjetar zove se ___.', 'jugo']] },
      { n: 'Otoci i gradovi',
        t: ['Najveći hrvatski otoci su Krk i Cres. Dubrovnik i Split na popisu su svjetske baštine UNESCO-a.'],
        k: [['Dioklecijanova palača', 'Rimska palača oko koje je nastao Split.'], ['Dubrovačke zidine', 'Obrambeni zid oko stare gradske jezgre.'], ['Pelješac', 'Poluotok poznat po vinogradima i stonskim zidinama.']],
        p: [['Oko koje je građevine nastao Split?', 'Dioklecijanove palače', 'Arene', 'Eufrazijeve bazilike']],
        d: [['Stonske zidine nalaze se na poluotoku ___.', 'Pelješcu']] }
    ] },
  { kljuc: 'kaz', autor: 'pravo_i_kava', predmet: 'criminal-law-pfri', sati: 58,
    naziv: 'Kazneno djelo: temeljni pojmovi', opis: 'Za prvi prolaz prije udžbenika.',
    lekcije: [
      { n: 'Načelo zakonitosti i krivnja',
        t: ['Nitko ne može biti kažnjen za djelo koje prije počinjenja nije bilo propisano kao kazneno djelo.'],
        k: [['Načelo zakonitosti', 'Nema kaznenog djela ni kazne bez zakona.'], ['Namjera', 'Počinitelj je svjestan djela i hoće ga ili na njega pristaje.'], ['Nehaj', 'Povreda dužne pažnje bez namjere.'], ['Ubrojivost', 'Sposobnost shvatiti značenje svojeg postupanja i vladati svojom voljom.']],
        p: [['„Nema kazne bez zakona" izražava načelo:', 'zakonitosti', 'razmjernosti', 'javnosti'], ['Povreda dužne pažnje bez namjere je:', 'nehaj', 'namjera', 'pokušaj']],
        d: [['Sposobnost vladati svojom voljom dio je ___.', 'ubrojivosti']] }
    ] },
  { kljuc: 'mar', autor: 'erasmus_lea', predmet: 'marketing', sati: 21,
    naziv: 'Marketing basics: needs, wants, demand', opis: 'Short notes in English for the first midterm.',
    lekcije: [
      { n: 'Core concepts',
        t: ['Marketing starts with human needs. A want is a need shaped by culture, and demand is a want backed by buying power.'],
        k: [['Need', 'A state of felt deprivation, such as hunger.'], ['Want', 'The form a need takes, shaped by culture and personality.'], ['Demand', 'A want backed by buying power.'], ['Exchange', 'Getting a desired object by offering something in return.']],
        p: [['A want backed by buying power is a:', 'demand', 'need', 'market'], ['Wanting sushi when hungry is a:', 'want', 'need', 'demand']],
        d: [['Hunger is an example of a basic ___.', 'need']] }
    ] },
  { kljuc: 'kva', autor: 'nocna_smjena', predmet: 'sit-hr', sati: 44,
    naziv: 'Posebni oblici turizma: pregled', opis: 'Tablica u glavi: oblik, motiv, primjer.',
    lekcije: [
      { n: 'Oblici i motivi',
        t: ['Posebni oblici turizma razlikuju se po motivu dolaska: zdravlje, priroda, kultura, događaji ili sport.'],
        k: [['Zdravstveni turizam', 'Putovanje radi očuvanja ili poboljšanja zdravlja.'], ['Kulturni turizam', 'Glavni motiv su baština, muzeji ili događaji.'], ['Ruralni turizam', 'Boravak u seoskom prostoru i upoznavanje načina života.'], ['Kongresni turizam', 'Putovanje radi skupova i poslovnih susreta.']],
        p: [['Boravak u toplicama radi oporavka je:', 'zdravstveni turizam', 'kongresni turizam', 'ruralni turizam']],
        d: [['Putovanje na stručni skup spada u ___ turizam.', 'kongresni']] }
    ] }
];

const danaOdDanas = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const rasprave = [
  { kljuc: 'r1', autor: 'zadnji_red', predmet: 'accounting-hr', vrsta: 'pitanje', sati: 3, naslov: 'Je li kredit prihod?', tekst: 'Banka nam je uplatila novac, pa bih rekao da je prihod, ali rješenje kaže da nije.' },
  { kljuc: 'r2', autor: 'makro_mia', predmet: 'macroeconomics-hr', vrsta: 'savjet', sati: 18, naslov: 'BDP učite kroz primjer pekare', tekst: 'Zrno, brašno, kruh. Čim shvatite zašto se broji samo kruh, ostalo sjedne.' },
  { kljuc: 'r3', autor: 'tim_lider', predmet: 'management-hr', vrsta: 'rok', sati: 8, naslov: 'Predaja grupnog projekta', tekst: 'Prezentacija do 10 minuta, svi iz grupe govore.', rok: danaOdDanas(9) },
  { kljuc: 'r4', autor: 'kava_pa_ucim', predmet: 'geography-hr', vrsta: 'pitanje', sati: 6, naslov: 'Kako zapamtiti razliku bure i juga?', tekst: 'Stalno ih miješam na slijepoj karti.' },
  { kljuc: 'r5', autor: 'zadnji_red', predmet: 'marketing-hr', vrsta: 'pitanje', sati: 2, naslov: 'Spada li recepcija u ljude ili u fizičke dokaze?', tekst: 'Mislim na 7P. Recepcioner ili sam pult?' },
  { kljuc: 'r6', autor: 'pravo_i_kava', predmet: 'criminal-law-pfri', vrsta: 'pitanje', sati: 28, naslov: 'Gdje je granica svjesnog nehaja i namjere?', tekst: 'Treba mi jednostavan primjer za usmeni.' },
  { kljuc: 'r7', autor: 'erasmus_lea', predmet: 'marketing', vrsta: 'pitanje', sati: 12, naslov: 'Is a need ever created by marketing?', tekst: 'My notes say no, but our group could not agree.' },
  { kljuc: 'r8', autor: 'indeks_torba', predmet: 'statistics-hr', vrsta: 'savjet', sati: 10, naslov: 'Prvo nacrtaj podatke, pa računaj', tekst: 'Na grafu se odmah vidi ima li ekstrema i koja srednja vrijednost ima smisla.' }
];

const komentari = [
  ['k1', 'rasprava', 'r1', 'bilanca_ok', 'Nije. Kredit moraš vratiti, pa istodobno raste novac i raste obveza. Kapital se ne mijenja.', null, true],
  ['k2', 'rasprava', 'r1', 'zadnji_red', 'Aha, zato ide u pasivu. Hvala!', 'k1'],
  ['k3', 'rasprava', 'r4', 'karta_u_ruci', 'Bura s kopna, hladna i suha. Jugo s mora, toplo i vlažno. Nacrtaj dvije strelice i gotovo.', null, true],
  ['k4', 'rasprava', 'r4', 'nocna_smjena', 'Meni pomaže: poslije bure je vedro, za juga su oblaci i valovi.'],
  ['k5', 'rasprava', 'r5', 'tim_lider', 'Recepcioner su ljudi, a uređenje pulta i uniforma fizički dokazi.'],
  ['k6', 'rasprava', 'r7', 'kava_pa_ucim', 'Marketing shapes wants, not needs. Hunger exists without any ad.', null, true],
  ['k7', 'rasprava', 'r2', 'zadnji_red', 'Pekara me spasila na kolokviju.'],
  ['k8', 'rasprava', 'r3', 'nocna_smjena', 'Predaje li se i pisani dio ili samo prezentacija?'],
  ['k9', 'rasprava', 'r3', 'tim_lider', 'Samo prezentacija, ali popis izvora mora biti na zadnjem slajdu.', 'k8'],
  ['k10', 'objava', 'rac', 'zadnji_red', 'Primjer s hotelom je pun pogodak.'],
  ['k11', 'objava', 'mak', 'kava_pa_ucim', 'Može li se dodati i BDP po stanovniku?'],
  ['k12', 'objava', 'mak', 'makro_mia', 'Može, dodajem u sljedećoj verziji.', 'k11'],
  ['k13', 'objava', 'geo', 'erasmus_lea', 'Super za ponavljanje u autobusu.'],
  ['k14', 'objava', 'kaz', 'bilanca_ok', 'Nisam s prava, a sve sam razumio.'],
  ['k15', 'objava', 'men', 'karta_u_ruci', 'Kratko i jasno, hvala.'],
  ['k16', 'objava', 'kva', 'indeks_torba', 'Fali još vjerski turizam, inače odlično.']
];

const glasovi = {
  rac: ['zadnji_red', 'makro_mia', 'tim_lider', 'nocna_smjena'],
  geo: ['erasmus_lea', 'kava_pa_ucim', 'zadnji_red', 'bilanca_ok', 'pravo_i_kava', 'nocna_smjena'],
  mak: ['kava_pa_ucim', 'bilanca_ok'],
  men: ['karta_u_ruci', 'erasmus_lea', 'zadnji_red'],
  kaz: ['bilanca_ok'],
  kva: ['karta_u_ruci', 'tim_lider', 'indeks_torba']
};

module.exports = { materijali, glasovi, rasprave, komentari };
