// Brojanje za `npm run mreza:mjera` (plan/MREZA.md §6): povrat, čekanje odgovora, prijave, izuzeti računi.
const test = require('node:test');
const assert = require('node:assert/strict');
const { broji, medijan, postotak } = require('../../scripts/lib/mreza-mjera');

const SAD = Date.parse('2027-01-15T12:00:00Z');
const prije = (dana, sati = 0) => new Date(SAD - dana * 86400000 - sati * 3600000).toISOString();
const prazno = () => ({ van: new Set(['admin', 'pokazni']), objave: [], rasprave: [], komentari: [], glasovi: [], spremanja: [],
  prateP: [], prateO: [], prijave: [], prijaveTeksta: [] });

test('povrat: udio prošlotjednih sudionika koji su i ovaj tjedan nešto napravili', () => {
  const t = prazno();
  t.glasovi = [{ user_id: 'a', aktivan: true, created_at: prije(10) }, { user_id: 'b', aktivan: true, created_at: prije(9) }];
  t.prateO = [{ follower_id: 'a', created_at: prije(2) }];
  t.spremanja = [{ user_id: 'c', created_at: prije(1) }];
  const r = broji(t, SAD, 7);
  assert.deepEqual([r.ranije, r.sudionika, r.vratiloSe, r.povrat], [2, 2, 1, 50]);
});

test('izuzeti računi ne ulaze ni u jednu brojku, ni kao podnositelji prijava', () => {
  const t = prazno();
  t.objave = ['admin', 'pokazni', 'a'].map((x) => ({ author_id: x, subject_id: 's', stanje: 'ziva', created_at: prije(1) }));
  t.prijave = ['pokazni', 'b'].map((x) => ({ reporter_id: x, stanje: 'otvorena', created_at: prije(1) }));
  const r = broji(t, SAD, 7);
  assert.deepEqual([r.sudionika, r.materijala, r.zivihMaterijala, r.prijava, r.otvorenihPrijava, r.prijavaNa100], [1, 1, 1, 1, 1, 100]);
  assert.deepEqual(r.predmeti, [['s', 1]]);
});

test('pitanje je odgovoreno tek tuđim živim komentarom; rezultat igre nije pitanje', () => {
  const t = prazno();
  const p = (id, vrsta = 'pitanje') => ({ id, author_id: 'a', subject_id: 's', vrsta, stanje: 'ziva', prihvacen: null, created_at: prije(3) });
  t.rasprave = [p('p1'), p('p2'), p('p3'), p('r1', 'rezultat')];
  const k = (thread_id, author_id, stanje, sati) => ({ thread_id, author_id, stanje, created_at: new Date(Date.parse(prije(3)) + sati * 3600000).toISOString() });
  t.komentari = [k('p1', 'a', 'ziva', 1), k('p1', 'b', 'ziva', 9), k('p1', 'c', 'ziva', 4), k('p2', 'a', 'ziva', 1), k('p3', 'b', 'uklonjena', 1), k('r1', 'b', 'ziva', 1)];
  const r = broji(t, SAD, 7);
  assert.deepEqual([r.pitanja, r.odgovoreno, r.medijanSati, r.poVrsti], [3, 1, 4, { pitanje: 3, rezultat: 1 }]);
});

test('bez podataka: „nema iz čega" (null), nikad 0 % ni NaN', () => {
  const r = broji(prazno(), SAD, 7);
  assert.deepEqual([r.povrat, r.udioOdgovorenih, r.medijanSati, r.prijavaNa100, r.materijalaPoSudioniku], [null, null, null, null, null]);
  assert.equal(postotak(1, 3), 33.3);
  assert.equal(medijan([4, 1, 2, 3]), 2.5);
});
