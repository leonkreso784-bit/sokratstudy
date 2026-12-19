// Short theory ("Podsjetnik") per kind of task, and the Teorija pages per topic.
// Hand-written, ported from Otok brojeva's lessons.js. Numbers use non-breaking spaces.
import type { TopicId } from './question';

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
];

const SKILL_REMINDER: Record<string, string> = {
  'dek:unitsToNum': 'nule', 'dek:multToNum': 'nule', 'dek:unitsToTable': 'nule', 'dek:cards': 'nule',
  'dek:decompose': 'rastavi', 'dek:fillUnits': 'rastavi',
  'mv:digitValue': 'vrijednost', 'mv:digitAtPlace': 'vrijednost', 'mv:conversions': 'pretvaranje', 'mv:moreLess': 'zaJedan',
  'usp:cmpSwap': 'usporedi', 'usp:cmpLen': 'usporedi', 'usp:cmpUnits': 'usporedi', 'usp:cmpClose': 'usporedi', 'usp:fixed-1': 'usporedi',
  'usp:order': 'poredaj', 'usp:between': 'poredaj', 'usp:fromDigits': 'znamenke', 'usp:fixed-2': 'znamenke',
  'niz:sequence': 'niz', 'niz:countBack': 'niz', 'niz:neighbours': 'susjedi', 'niz:numberLine': 'pravac', 'niz:fixed-1': 'pravac', 'niz:fixed-2': 'pravac',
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
