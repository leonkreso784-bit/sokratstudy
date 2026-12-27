/* eslint-disable no-console */
// ===== POKAZNI PODACI ZAJEDNICE (STAGING) — da se novi izgled ima na čemu pogledati =====
//   node scripts/demo-zajednica.js             stvori pokazne podatke i OSTAVI ih (drugi put ne duplira)
//   node scripts/demo-zajednica.js --ocisti    ukloni SVE što je skripta stvorila
//   … --jos                                    DRUGI skup, još 10 ljudi (`lib/demo-jos.js`); i čisti se zasebno, `--jos --ocisti`
//   … --proba                                  mali zaseban skup (vlastiti prefiks); služi za provjeru čišćenja
//
// ⚠️ PIŠE u bazu → TVRDO odbija sve osim STAGING-a.
// ⚠️ Dok podaci stoje, `community_*` na stagingu nije prazan: ako koja brana mjeri brojke bez filtra
//    po predmetu, prije nje pokreni `--ocisti`.
//
// Skup se prepoznaje ISKLJUČIVO po e-pošti `demo-zajednica-<nadimak>@sokrat-test.invalid` (bez datoteke
// stanja: scratchpad se briše, račun ne). Autora je 6, jer NOV račun smije 1 objavu u 24 sata (`objavi_materijal`),
// a brane se ne zaobilaze. Datumi se potom razmaknu servisnim ključem, da „Za tebe" i „Novo" imaju što razlikovati.
// `mod_actions` se ne dira.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
for (const line of fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const so = require('./lib/staging-oauth');

const STAGING_REF = 'czljmvigkgiajzjxtndq';
if (!so.BASE || !so.ANON || !so.SERVICE || so.jeProdukcija() || so.ref() !== STAGING_REF) {
  console.error('❌ Odbijeno: skripta PIŠE u bazu i smije SAMO na staging (' + STAGING_REF + ', uz STAGING_SUPABASE_URL/ANON/SERVICE_KEY).');
  process.exit(2);
}

const PROBA = process.argv.includes('--proba');
const OCISTI = process.argv.includes('--ocisti');
const JOS = !PROBA && process.argv.includes('--jos');
const PREFIKS = PROBA ? 'demo-proba-' : JOS ? 'demo-jos-' : 'demo-zajednica-';
const MAIL = new RegExp('^' + PREFIKS + '[a-z0-9_]+@sokrat-test\\.invalid$');

// ---- pozivi ---------------------------------------------------------------------------------------
const zaglavlja = (tok, extra) => Object.assign({ apikey: so.ANON, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, extra);
async function zahtjev(put, opt) {
  const r = await so.http(put, opt);
  const tekst = await r.text();
  let json = null;
  try { json = tekst ? JSON.parse(tekst) : null; } catch (e) { /* nije json */ }
  return { status: r.status, tekst, json };
}
const opis = (r) => r.status + ' ' + r.tekst.slice(0, 260);
const uspjeh = (r) => r.status >= 200 && r.status < 300;
const rpc = (tok, ime, tijelo) => zahtjev('/rest/v1/rpc/' + ime, { method: 'POST', headers: zaglavlja(tok), body: JSON.stringify(tijelo || {}) });
const svc = (put, opt = {}) => zahtjev(put, Object.assign({}, opt, { headers: Object.assign({}, so.svcHeaders(), opt.headers) }));
async function svcMora(put, opt) {
  const r = await svc(put, opt);
  if (!uspjeh(r)) throw new Error((opt && opt.method || 'GET') + ' ' + put + ' → ' + opis(r));
  return r.json;
}
async function mora(k, ime, args) {
  const r = await rpc(k.jwt, ime, args);
  if (!uspjeh(r)) throw new Error(k.nadimak + ': ' + ime + ' ' + opis(r));
  return r.json;
}
const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));
const inUpit = (a) => 'in.(' + a.join(',') + ')';

async function racuni() {
  const van = [];
  for (let s = 1; ; s++) {
    const j = await svcMora('/auth/v1/admin/users?page=' + s + '&per_page=100');
    van.push(...(j.users || []).filter((u) => MAIL.test(u.email || '')));
    if (!j.users || j.users.length < 100) return van;
  }
}

async function noviAutor(nadimak) {
  const email = PREFIKS + nadimak + '@sokrat-test.invalid';
  const password = 'Demo-' + crypto.randomBytes(12).toString('hex') + '!9';
  await svcMora('/auth/v1/admin/users', { method: 'POST', body: JSON.stringify({ email, password, email_confirm: true }) });
  let jwt;
  for (let i = 0; !jwt; i++) {
    try { jwt = await so.prijava(email, password); }
    catch (e) { if (i >= 20 || !/^signIn 429/.test(e.message)) throw e; console.log('  prijava: 429, čekam 30 s'); await spavaj(30000); }
  }
  const k = { nadimak, jwt };
  k.id = JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url').toString()).sub;
  await mora(k, 'set_profile_handle', { p_handle: nadimak });
  await mora(k, 'set_profile_visibility', { p_vidljivost: 'public' });
  return k;
}

// ---- gradivo --------------------------------------------------------------------------------------
// lekcija: { n: naziv, t: odlomci Learn teksta, k: [pojam, objašnjenje][], p: [pitanje, točan, krivi…][], d: [rečenica, odgovor][] }
function sadrzaj(lekcije) {
  const van = { schemaVersion: 2 };
  lekcije.forEach((l, i) => {
    const kartice = l.k.map((x, j) => ({ id: 'k' + j, question: x[0], answer: x[1] }));
    van['l' + (i + 1)] = {
      name: l.n,
      flashcards: kartice,
      // točan odgovor ne stoji uvijek na istom mjestu
      quiz: l.p.map((x, j) => {
        const mjesto = (i + j) % (x.length - 1);
        const opcije = x.slice(2);
        opcije.splice(mjesto, 0, x[1]);
        return { id: 'q' + j, question: x[0], options: opcije, correct: mjesto };
      }),
      fillBlanks: l.d.map((x, j) => ({ id: 'f' + j, sentence: x[0], answer: x[1] })),
      learn: {
        title: l.n,
        blocks: [{ id: 'h', type: 'heading', level: 2, text: l.n }]
          .concat(l.t.map((t, j) => ({ id: 'b' + j, type: 'paragraph', text: t })))
          .concat([{ id: 's', type: 'list', items: l.k.map((x) => x[0] + ': ' + x[1]) }])
      }
    };
  });
  return van;
}

const MATERIJALI = [
  { kljuc: 'mix', autor: 'student_ri', predmet: 'marketing-hr', slika: 'city-dubrovnik.jpg', sati: 9,
    naziv: 'Marketinški splet: 4P i 7P', opis: 'Sažetak za kolokvij, s primjerima iz turizma.',
    lekcije: [
      { n: 'Proizvod i cijena',
        t: ['Marketinški splet je skup varijabli kojima poduzeće upravlja kako bi izazvalo željenu reakciju ciljnog tržišta.', 'Kod usluga je proizvod iskustvo: gost ne može isprobati noćenje prije nego što ga kupi.'],
        k: [['Marketinški splet', 'Skup elemenata kojima poduzeće upravlja: proizvod, cijena, distribucija i promocija.'], ['Proizvod', 'Sve što se može ponuditi tržištu da zadovolji potrebu ili želju.'], ['Životni ciklus proizvoda', 'Uvođenje, rast, zrelost i opadanje.'], ['Cijena', 'Jedini element spleta koji donosi prihod; ostali stvaraju trošak.'], ['Penetracijska cijena', 'Niska ulazna cijena radi brzog osvajanja tržišnog udjela.']],
        p: [['Koji element spleta izravno donosi prihod?', 'Cijena', 'Promocija', 'Distribucija', 'Proizvod'], ['U kojoj fazi ciklusa prodaja raste najbrže?', 'U fazi rasta', 'U fazi uvođenja', 'U fazi zrelosti']],
        d: [['Visoka početna cijena kojom se „skida vrhnje" zove se strategija ___.', 'obiranja']] },
      { n: 'Distribucija i promocija',
        t: ['Distribucija određuje kako i gdje kupac dolazi do ponude; u turizmu su to vlastite stranice, agencije i mrežni posrednici.', 'Promocija obuhvaća oglašavanje, osobnu prodaju, unapređenje prodaje, odnose s javnošću i izravni marketing.'],
        k: [['Izravni kanal', 'Prodaja bez posrednika, npr. rezervacija na stranici hotela.'], ['OTA', 'Mrežna turistička agencija koja prodaje smještaj uz proviziju.'], ['Promocijski splet', 'Oglašavanje, osobna prodaja, unapređenje prodaje, odnosi s javnošću i izravni marketing.'], ['Odnosi s javnošću', 'Upravljanje ugledom i odnosom s javnostima, uglavnom bez plaćenog prostora.']],
        p: [['Rezervacija preko mrežne agencije primjer je:', 'neizravnog kanala', 'izravnog kanala', 'osobne prodaje']],
        d: [['Posrednik za prodanu sobu hotelu naplaćuje ___.', 'proviziju']] },
      { n: 'Tri dodatna P za usluge',
        t: ['Usluge se opisuju sa sedam P: uz klasična četiri dolaze ljudi, procesi i fizički dokazi.'],
        k: [['Ljudi', 'Zaposlenici i drugi gosti koji utječu na doživljaj usluge.'], ['Procesi', 'Koraci kojima se usluga isporučuje, npr. prijava u hotel.'], ['Fizički dokazi', 'Opipljivi znakovi kvalitete: prostor, uniforme, materijali.']],
        p: [['Što NE pripada trima dodatnim P za usluge?', 'Provizija', 'Ljudi', 'Procesi', 'Fizički dokazi']],
        d: [['Uređenje recepcije i uniforme spadaju u fizičke ___.', 'dokaze']] }
    ] },
  { kljuc: 'seg', autor: 'faks_ekipa', predmet: 'marketing-hr', sati: 30,
    naziv: 'Segmentacija, ciljanje i pozicioniranje', opis: 'STP ukratko, plus pitanja.',
    lekcije: [
      { n: 'Segmentacija tržišta',
        t: ['Segmentacija dijeli tržište na skupine kupaca sličnih potreba, kako bi se ponuda mogla prilagoditi.'],
        k: [['Segment', 'Skupina kupaca koji na istu ponudu reagiraju slično.'], ['Geografska segmentacija', 'Podjela po državi, regiji, gradu ili klimi.'], ['Demografska segmentacija', 'Podjela po dobi, spolu, dohotku, obrazovanju i sličnom.'], ['Psihografska segmentacija', 'Podjela po životnom stilu, vrijednostima i osobnosti.'], ['Bihevioralna segmentacija', 'Podjela po ponašanju: prigoda kupnje, vjernost, učestalost.']],
        p: [['Podjela gostiju po životnom stilu je:', 'psihografska', 'demografska', 'geografska'], ['Koji je kriterij bihevioralni?', 'Vjernost marki', 'Dob', 'Regija']],
        d: [['Podjela po dobi i dohotku je ___ segmentacija.', 'demografska']] },
      { n: 'Ciljanje i pozicioniranje',
        t: ['Nakon segmentacije poduzeće bira koje će segmente posluživati i kako želi biti doživljeno u glavi kupca.'],
        k: [['Ciljno tržište', 'Segment ili segmenti koje poduzeće odluči posluživati.'], ['Koncentrirani marketing', 'Usmjerenost na jedan uži segment.'], ['Pozicioniranje', 'Mjesto koje ponuda zauzima u svijesti kupca u odnosu na konkurenciju.'], ['Diferencijacija', 'Stvaranje razlike koju kupac vidi i cijeni.']],
        p: [['Obiteljski hotel koji posluje samo za bicikliste primjenjuje:', 'koncentrirani marketing', 'masovni marketing', 'nediferencirani marketing']],
        d: [['Slika koju ponuda ima u glavi kupca rezultat je ___.', 'pozicioniranja']] }
    ] },
  { kljuc: 'pot', autor: 'eko_tim', predmet: 'microeconomics-hr', slika: 'city-split.jpg', sati: 20,
    naziv: 'Ponuda, potražnja i elastičnost', opis: 'Sve za prvi dio gradiva.',
    lekcije: [
      { n: 'Potražnja i ponuda',
        t: ['Zakon potražnje: uz ostalo nepromijenjeno, viša cijena znači manju traženu količinu.', 'Ravnoteža je cijena pri kojoj je tražena količina jednaka ponuđenoj.'],
        k: [['Zakon potražnje', 'Uz ostalo jednako, rast cijene smanjuje traženu količinu.'], ['Zakon ponude', 'Uz ostalo jednako, rast cijene povećava ponuđenu količinu.'], ['Ravnotežna cijena', 'Cijena pri kojoj su tražena i ponuđena količina jednake.'], ['Manjak', 'Tražena količina veća od ponuđene, kod cijene ispod ravnotežne.'], ['Višak', 'Ponuđena količina veća od tražene, kod cijene iznad ravnotežne.']],
        p: [['Cijena ispod ravnotežne stvara:', 'manjak', 'višak', 'ravnotežu'], ['Rast dohotka kod normalnog dobra:', 'pomiče krivulju potražnje udesno', 'pomiče krivulju potražnje ulijevo', 'ne mijenja potražnju']],
        d: [['Promjena cijene dobra uzrokuje pomak ___ krivulje potražnje, a ne pomak same krivulje.', 'duž']] },
      { n: 'Elastičnost',
        t: ['Cjenovna elastičnost potražnje mjeri postotnu promjenu tražene količine na postotnu promjenu cijene.'],
        k: [['Elastična potražnja', 'Koeficijent po apsolutnoj vrijednosti veći od 1.'], ['Neelastična potražnja', 'Koeficijent po apsolutnoj vrijednosti manji od 1.'], ['Jedinična elastičnost', 'Postotna promjena količine jednaka je postotnoj promjeni cijene.'], ['Zamjenska dobra', 'Rast cijene jednoga povećava potražnju za drugim.'], ['Komplementarna dobra', 'Rast cijene jednoga smanjuje potražnju za drugim.']],
        p: [['Kod neelastične potražnje rast cijene ukupni prihod:', 'povećava', 'smanjuje', 'ne mijenja'], ['Kava i čaj su primjer:', 'zamjenskih dobara', 'komplementarnih dobara', 'inferiornih dobara']],
        d: [['Kad je koeficijent elastičnosti točno 1, potražnja je ___ elastična.', 'jedinično']] }
    ] },
  { kljuc: 'tro', autor: 'kolokvij24', predmet: 'microeconomics-hr', sati: 2,
    naziv: 'Troškovi proizvodnje', opis: 'Kratko i jasno, za ponavljanje večer prije.',
    lekcije: [
      { n: 'Vrste troškova',
        t: ['U kratkom roku dio inputa je fiksan, pa razlikujemo fiksne i varijabilne troškove.'],
        k: [['Fiksni trošak', 'Ne ovisi o količini proizvodnje, npr. najam prostora.'], ['Varijabilni trošak', 'Mijenja se s količinom proizvodnje, npr. sirovine.'], ['Ukupni trošak', 'Zbroj fiksnih i varijabilnih troškova.'], ['Prosječni trošak', 'Ukupni trošak podijeljen s količinom.'], ['Oportunitetni trošak', 'Vrijednost najbolje propuštene mogućnosti.']],
        p: [['Koji je trošak fiksan u kratkom roku?', 'Najam', 'Sirovine', 'Ambalaža']],
        d: [['Zbroj fiksnih i varijabilnih troškova je ___ trošak.', 'ukupni']] },
      { n: 'Granični trošak',
        t: ['Granični trošak pokazuje koliko košta proizvesti još jednu jedinicu. Njegova krivulja siječe krivulju prosječnog troška u minimumu.'],
        k: [['Granični trošak', 'Promjena ukupnog troška za jednu dodatnu jedinicu.'], ['Opadajući prinosi', 'Svaka dodatna jedinica inputa uz fiksne ostale daje sve manji prirast.'], ['Ekonomija obujma', 'Prosječni trošak pada kako proizvodnja raste u dugom roku.']],
        p: [['Gdje granični trošak siječe prosječni ukupni trošak?', 'U njegovu minimumu', 'U njegovu maksimumu', 'U ishodištu']],
        d: [['Trošak dodatne jedinice proizvoda zove se ___ trošak.', 'granični']] }
    ] },
  { kljuc: 'sta', autor: 'brucos', predmet: 'statistics-hr', slika: 'city-makarska.jpg', sati: 50,
    naziv: 'Deskriptivna statistika od nule', opis: 'Srednje vrijednosti i raspršenost bez muke.',
    lekcije: [
      { n: 'Srednje vrijednosti',
        t: ['Srednja vrijednost jednim brojem opisuje tipičnu razinu podataka. Aritmetička sredina osjetljiva je na ekstreme, medijan nije.'],
        k: [['Aritmetička sredina', 'Zbroj svih vrijednosti podijeljen s njihovim brojem.'], ['Medijan', 'Vrijednost koja uređeni niz dijeli na dvije jednake polovice.'], ['Mod', 'Vrijednost koja se najčešće pojavljuje.'], ['Ekstremna vrijednost', 'Podatak znatno udaljen od ostalih.'], ['Uzorak', 'Dio populacije na kojem se mjeri.']],
        p: [['Na ekstreme je najosjetljivija:', 'aritmetička sredina', 'medijan', 'mod'], ['Medijan niza 2, 3, 7, 9, 30 je:', '7', '9', '10,2']],
        d: [['Najčešća vrijednost u nizu zove se ___.', 'mod']] },
      { n: 'Mjere raspršenosti',
        t: ['Dva skupa mogu imati istu sredinu, a posve različitu raspršenost. Zato se uz sredinu uvijek navodi i mjera disperzije.'],
        k: [['Raspon', 'Razlika najveće i najmanje vrijednosti.'], ['Varijanca', 'Prosjek kvadrata odstupanja od aritmetičke sredine.'], ['Standardna devijacija', 'Drugi korijen iz varijance, u jedinicama podataka.'], ['Koeficijent varijacije', 'Standardna devijacija u postotku aritmetičke sredine.']],
        p: [['Koja mjera dopušta usporedbu raspršenosti različitih jedinica?', 'Koeficijent varijacije', 'Raspon', 'Varijanca']],
        d: [['Drugi korijen iz varijance je standardna ___.', 'devijacija']] }
    ] },
  { kljuc: 'ust', autor: 'ispitni_rok', predmet: 'constitutional-law-pfri', sati: 75,
    naziv: 'Ustavno pravo: trodioba vlasti', opis: 'Temeljni pojmovi prije usmenog.',
    lekcije: [
      { n: 'Trodioba vlasti',
        t: ['U Republici Hrvatskoj vlast je ustrojena po načelu diobe na zakonodavnu, izvršnu i sudbenu, uz međusobnu suradnju i provjeru.'],
        k: [['Zakonodavna vlast', 'Pripada Hrvatskom saboru.'], ['Izvršna vlast', 'Obavljaju je Vlada i, u dijelu ovlasti, Predsjednik Republike.'], ['Sudbena vlast', 'Obavljaju je sudovi, samostalni i neovisni.'], ['Sustav kočnica i ravnoteža', 'Međusobna kontrola tijela vlasti radi sprječavanja zlouporabe.']],
        p: [['Zakone u RH donosi:', 'Hrvatski sabor', 'Vlada', 'Ustavni sud']],
        d: [['Sudbenu vlast obavljaju ___.', 'sudovi']] },
      { n: 'Ustavni sud',
        t: ['Ustavni sud nije dio redovnog sudstva. Ocjenjuje suglasnost zakona s Ustavom i štiti ljudska prava putem ustavne tužbe.'],
        k: [['Ocjena ustavnosti', 'Provjera je li zakon suglasan s Ustavom.'], ['Ustavna tužba', 'Sredstvo zaštite ljudskih prava i temeljnih sloboda pred Ustavnim sudom.'], ['Vladavina prava', 'Vlast je vezana Ustavom i zakonom.'], ['Pravna država', 'Država u kojoj su i tijela vlasti podložna pravu.']],
        p: [['Ustavnu tužbu rješava:', 'Ustavni sud', 'Vrhovni sud', 'Hrvatski sabor']],
        d: [['Pojedinac povredu ustavnog prava štiti ustavnom ___.', 'tužbom']] }
    ] }
];

// rang „Za tebe" = (glasovi+1)/(starost+2)^1,5 — najnovija objava nema glasova, pa se poredak razlikuje od „Novo"
const GLASOVI = { mix: ['eko_tim', 'brucos', 'kolokvij24', 'faks_ekipa', 'ispitni_rok'], pot: ['student_ri', 'brucos', 'kolokvij24', 'ispitni_rok'], seg: ['eko_tim', 'brucos'], sta: ['student_ri'] };

const danaOdDanas = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const RASPRAVE = [
  { kljuc: 't1', autor: 'brucos', predmet: 'statistics-hr', vrsta: 'pitanje', sati: 4, naslov: 'Kad koristim medijan umjesto aritmetičke sredine?', tekst: 'Na vježbama smo dobili plaće s jednom ogromnom vrijednosti i nisam siguran što napisati na ispitu.' },
  { kljuc: 't2', autor: 'student_ri', predmet: 'marketing-hr', vrsta: 'savjet', sati: 14, naslov: 'Učite 7P na jednom primjeru hotela', tekst: 'Uzmite jedan hotel koji poznajete i za svaki P zapišite jednu rečenicu. Meni je sve sjelo za pola sata.' },
  { kljuc: 't3', autor: 'kolokvij24', predmet: 'microeconomics-hr', vrsta: 'rok', sati: 7, naslov: 'Drugi kolokvij iz mikroekonomije', tekst: 'Ulaze elastičnost i troškovi.', rok: danaOdDanas(12) },
  { kljuc: 't4', autor: 'eko_tim', predmet: 'microeconomics-hr', vrsta: 'pitanje', sati: 26, naslov: 'Pomak krivulje ili pomak po krivulji?', tekst: 'Ako poskupi gorivo, što se događa s potražnjom za automobilima?' },
  { kljuc: 't5', autor: 'ispitni_rok', predmet: 'constitutional-law-pfri', vrsta: 'pitanje', sati: 40, naslov: 'Je li Ustavni sud dio sudbene vlasti?', tekst: 'U skripti mi piše jedno, a kolega tvrdi drugo.' },
  { kljuc: 't6', autor: 'faks_ekipa', predmet: 'marketing-hr', vrsta: 'pitanje', sati: 1, naslov: 'Ima li tko primjer koncentriranog marketinga?', tekst: 'Treba mi za seminar, po mogućnosti iz turizma.' }
];

// [id, cilj, na što, autor, tekst, odgovor na (id), prihvaćen]
const KOMENTARI = [
  ['c1', 'rasprava', 't1', 'eko_tim', 'Medijan kad imaš ekstreme: jedna golema plaća povuče prosjek, a medijan ostaje tipična vrijednost.', null, true],
  ['c2', 'rasprava', 't1', 'brucos', 'To je to, hvala! Znači navedem oboje i objasnim razliku.', 'c1'],
  ['c3', 'rasprava', 't1', 'ispitni_rok', 'I nacrtaj distribuciju, profesori to vole.'],
  ['c4', 'rasprava', 't4', 'student_ri', 'Gorivo i automobil su komplementi, pa se cijela krivulja potražnje za automobilima pomiče ulijevo.', null, true],
  ['c5', 'rasprava', 't4', 'eko_tim', 'Aha, jer se nije promijenila cijena samog automobila. Jasno.', 'c4'],
  ['c6', 'rasprava', 't5', 'student_ri', 'Ustav ga uređuje u zasebnoj glavi, odvojeno od sudbene vlasti.'],
  ['c7', 'rasprava', 't6', 'kolokvij24', 'Hotel samo za bicikliste: spremište za bicikle, servis i doručak rano ujutro.'],
  ['c8', 'objava', 'mix', 'brucos', 'Odličan sažetak, primjeri iz turizma puno pomažu.'],
  ['c9', 'objava', 'mix', 'student_ri', 'Drago mi je. Javite ako negdje fali primjer.', 'c8'],
  ['c10', 'objava', 'mix', 'faks_ekipa', 'Dodao bih još usporedbu 4P i 4C.'],
  ['c11', 'objava', 'pot', 'kolokvij24', 'Pitanja o elastičnosti su baš kao na lanjskom kolokviju.'],
  ['c12', 'objava', 'pot', 'eko_tim', 'Super, sretno svima!', 'c11'],
  ['c13', 'objava', 'sta', 'faks_ekipa', 'Napokon razumijem koeficijent varijacije.'],
  ['c14', 'rasprava', 't2', 'ispitni_rok', 'Radi i s restoranom, probao sam.']
];

const PROBNI = {
  materijali: [{ kljuc: 'mix', autor: 'proba_autor', predmet: 'marketing-hr', slika: 'city-split.jpg', sati: 3, naziv: 'Proba čišćenja', opis: 'proba',
    lekcije: [{ n: 'Proba', t: ['Tekst.'], k: [['Pojam', 'Objašnjenje']], p: [['Pitanje?', 'da', 'ne']], d: [['Ovo je ___.', 'proba']] }] }],
  glasovi: { mix: ['proba_glas'] },
  rasprave: [{ kljuc: 't1', autor: 'proba_glas', predmet: 'marketing-hr', vrsta: 'pitanje', sati: 2, naslov: 'Proba čišćenja rasprave', tekst: 'proba' }],
  komentari: [['c1', 'rasprava', 't1', 'proba_autor', 'proba odgovora', null, true], ['c2', 'objava', 'mix', 'proba_glas', 'proba komentara']]
};
const SKUP = PROBA ? PROBNI : JOS ? require('./lib/demo-jos') : { materijali: MATERIJALI, glasovi: GLASOVI, rasprave: RASPRAVE, komentari: KOMENTARI };
const NADIMCI = [...new Set(SKUP.materijali.map((m) => m.autor).concat(Object.values(SKUP.glasovi).flat(), SKUP.rasprave.map((r) => r.autor)))];

// ---- stvaranje ------------------------------------------------------------------------------------
async function objavi(k, m) {
  const node = await mora(k, 'create_node', { p_parent: null, p_kind: 'study', p_name: m.naziv });
  const v = await zahtjev('/rest/v1/node_content?node_id=eq.' + node + '&select=version', { headers: zaglavlja(k.jwt) });
  await mora(k, 'publish_node', { p_node_id: node, p_payload: sadrzaj(m.lekcije), p_base_version: v.json[0].version });
  let slike;
  if (m.slika) {
    const put = k.id + '/' + node + '/' + crypto.randomUUID() + '.jpg';
    const u = await zahtjev('/storage/v1/object/node-images/' + put, { method: 'POST', headers: zaglavlja(k.jwt, { 'Content-Type': 'image/jpeg' }), body: fs.readFileSync(path.join(ROOT, 'assets', 'geography', m.slika)) });
    if (!uspjeh(u)) throw new Error('upload ' + m.slika + ' ' + opis(u));
    await mora(k, 'postavi_naslovnicu', { p_node: node, p_put: put });
    const p = await zahtjev('/functions/v1/objava-slike', { method: 'POST', headers: zaglavlja(k.jwt), body: JSON.stringify({ akcija: 'pripremi', node }) });
    if (!uspjeh(p) || !p.json.kljuc) throw new Error('objava-slike ' + opis(p));
    slike = { p_kljuc: p.json.kljuc, p_slike: p.json.slike };
  }
  return (await mora(k, 'objavi_materijal', Object.assign({ p_node: node, p_subject: m.predmet, p_opis: m.opis }, slike))).id;
}

const prije = (sati) => new Date(Date.now() - sati * 3600000).toISOString();
const datiraj = (tablica, id, kad, izmijeni) => svcMora('/rest/v1/' + tablica + '?id=eq.' + id, { method: 'PATCH', body: JSON.stringify(izmijeni ? { created_at: kad, updated_at: kad } : { created_at: kad }) });

async function stvori() {
  const predmeti = [...new Set(SKUP.materijali.concat(SKUP.rasprave).map((x) => x.predmet))];
  const ima = await svcMora('/rest/v1/community_subjects?select=subject_id&subject_id=' + inUpit(predmeti));
  if (ima.length !== predmeti.length) throw new Error('nedostaje predmet u community_subjects: ' + predmeti.filter((p) => !ima.some((x) => x.subject_id === p)).join(', '));

  const k = {};
  for (const n of NADIMCI) { k[n] = await noviAutor(n); console.log('  autor ' + n); }
  const cilj = {};
  for (const m of SKUP.materijali) {
    cilj[m.kljuc] = { id: await objavi(k[m.autor], m), sati: m.sati };
    await datiraj('community_posts', cilj[m.kljuc].id, prije(m.sati), true);
    console.log('  objava ' + m.naziv + (m.slika ? ' (s naslovnicom)' : ''));
  }
  for (const r of SKUP.rasprave) {
    const o = await mora(k[r.autor], 'rasprava_objavi', Object.assign({ p_subject: r.predmet, p_vrsta: r.vrsta, p_naslov: r.naslov, p_tekst: r.tekst }, r.rok ? { p_rok: r.rok } : {}));
    cilj[r.kljuc] = { id: o.id, sati: r.sati, autor: r.autor };
    await datiraj('community_threads', o.id, prije(r.sati), true);
  }
  const kom = {};
  for (let i = 0; i < SKUP.komentari.length; i++) {
    const [id, vrsta, na, autor, tekst, roditelj, prihvati] = SKUP.komentari[i];
    const o = await mora(k[autor], 'komentiraj', Object.assign({ p_cilj: vrsta, p_id: cilj[na].id, p_tekst: tekst }, roditelj ? { p_roditelj: kom[roditelj] } : {}));
    kom[id] = o.id;
    // između nastanka cilja i sada, redom upisa (odgovor je uvijek poslije onoga na koji odgovara)
    await datiraj('community_comments', o.id, prije(cilj[na].sati * (1 - (i + 1) / (SKUP.komentari.length + 1))), true);
    if (prihvati) await mora(k[cilj[na].autor], 'prihvati_odgovor', { p_rasprava: cilj[na].id, p_komentar: o.id });
  }
  for (const [na, tko] of Object.entries(SKUP.glasovi)) for (const n of tko) await mora(k[n], 'oznaci_korisno', { p_id: cilj[na].id, p_korisno: true });
}

// ---- čišćenje -------------------------------------------------------------------------------------
const popisDatoteka = (bucket, prefix) => svcMora('/storage/v1/object/list/' + bucket, { method: 'POST', body: JSON.stringify({ prefix, limit: 1000 }) });
const obrisiDatoteke = async (bucket, puts) => { if (puts.length) await svcMora('/storage/v1/object/' + bucket, { method: 'DELETE', body: JSON.stringify({ prefixes: puts }) }); };

async function ocisti() {
  const moji = await racuni();
  if (!moji.length) { console.log('Nema ničega za čišćenje.'); return; }
  const ids = moji.map((u) => u.id);
  // nadimci SAMO ovih računa: rezervacija se poslije briše samo za njih
  const nadimci = (await svcMora('/rest/v1/profile_identity?select=handle&user_id=' + inUpit(ids))).map((x) => x.handle).filter(Boolean);
  const del = (put) => svcMora(put, { method: 'DELETE' });
  await del('/rest/v1/community_comments?author_id=' + inUpit(ids));
  await del('/rest/v1/community_threads?author_id=' + inUpit(ids));
  // ključevi PRIJE računa (brisanjem računa `user_id` postane null)
  const kljucevi = await svcMora('/rest/v1/community_post_keys?select=kljuc&user_id=' + inUpit(ids));
  await del('/rest/v1/community_posts?author_id=' + inUpit(ids));
  for (const { kljuc } of kljucevi) {
    await obrisiDatoteke('post-images', (await popisDatoteka('post-images', kljuc)).map((x) => kljuc + '/' + x.name));
    await del('/rest/v1/community_post_keys?kljuc=eq.' + kljuc);
  }
  for (const id of ids) {
    const puts = [];
    for (const m of await popisDatoteka('node-images', id)) {
      if (m.id) puts.push(id + '/' + m.name);
      else for (const f of await popisDatoteka('node-images', id + '/' + m.name)) puts.push(id + '/' + m.name + '/' + f.name);
    }
    await obrisiDatoteke('node-images', puts);
    await del('/auth/v1/admin/users/' + id);
  }
  if (nadimci.length) await del('/rest/v1/reserved_handles?handle=' + inUpit(nadimci));
  const ostalo = (await racuni()).length;
  if (ostalo) throw new Error('ostalo računa: ' + ostalo);
  console.log(`Očišćeno: ${ids.length} računa, ${kljucevi.length} ključeva slika, nadimci ${nadimci.join(', ')}.`);
}

// ---- stanje i provjera toka -----------------------------------------------------------------------
async function stanje() {
  const ids = (await racuni()).map((u) => u.id);
  const broj = async (put) => (ids.length ? (await svcMora(put + inUpit(ids))).length : 0);
  return {
    racuna: ids.length,
    objava: await broj('/rest/v1/community_posts?select=id&stanje=eq.ziva&author_id='),
    rasprava: await broj('/rest/v1/community_threads?select=id&stanje=eq.ziva&author_id='),
    komentara: await broj('/rest/v1/community_comments?select=id&author_id='),
    glasova: await broj('/rest/v1/community_votes?select=post_id&user_id=')
  };
}
const potpun = (s) => s.racuna === NADIMCI.length && s.objava === SKUP.materijali.length && s.rasprava === SKUP.rasprave.length &&
  s.komentara === SKUP.komentari.length && s.glasova === Object.values(SKUP.glasovi).flat().length;

async function provjeriTok() {
  let dobro = true;
  const tvrdi = (ime, uvjet) => { console.log('  ' + (uvjet ? '✅ ' : '❌ ') + ime); dobro = dobro && !!uvjet; };
  const poredak = {};
  for (const prikaz of ['novo', 'za_tebe']) {
    const r = await rpc(so.ANON, 'pocetna_popis', { p_prikaz: prikaz });
    if (!uspjeh(r)) throw new Error('pocetna_popis ' + opis(r));
    const s = r.json.stavke;
    poredak[prikaz] = s;
    console.log(`  ${prikaz}: ukupno ${r.json.ukupno}; prvih 5: ${s.slice(0, 5).map((x) => x.naslov).join(' | ')}`);
    tvrdi(prikaz + ': gost vidi obje vrste stavki', s.some((x) => x.tip === 'objava') && s.some((x) => x.tip === 'rasprava'));
  }
  tvrdi('„Za tebe" i „Novo" imaju različit poredak', poredak.novo.map((x) => x.id).join() !== poredak.za_tebe.map((x) => x.id).join());
  const slike = poredak.novo.filter((x) => x.tip === 'objava' && x.naslovnica && NADIMCI.includes(x.autor));
  tvrdi('naslovnica na barem 2 objave (' + slike.length + ')', slike.length >= (PROBA ? 1 : 2));
  for (const x of slike) {
    const r = await so.http('/storage/v1/object/public/post-images/' + x.naslovnica, { method: 'GET' });
    tvrdi('javni URL naslovnice „' + x.naslov + '" → HTTP ' + r.status, r.status === 200);
    await r.arrayBuffer();
  }
  if (!dobro) throw new Error('provjera toka nije prošla');
}

(async () => {
  if (OCISTI) return ocisti();
  const s = await stanje();
  if (s.racuna) {
    if (!potpun(s)) throw new Error('postoji NEPOTPUN skup ' + JSON.stringify(s) + ' — pokreni s --ocisti pa ponovno');
    console.log('Pokazni podaci već postoje, ništa ne dupliram.');
  } else {
    let prekinut = false;
    for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { if (!prekinut) { prekinut = true; ocisti().finally(() => process.exit(130)); } });
    try { await stvori(); }
    catch (e) { console.error('❌ ' + e.message + '\n   čistim polovičan skup'); await ocisti(); throw e; }
  }
  console.log('\nStanje: ' + JSON.stringify(await stanje()));
  console.log('Autori: ' + NADIMCI.join(', '));
  await provjeriTok();
  console.log('\nČišćenje: node scripts/demo-zajednica.js --ocisti' + (PROBA ? ' --proba' : JOS ? ' --jos' : ''));
})().catch((e) => { console.error('❌ ' + e.message); process.exit(1); });
