// Početni materijali mreže (MREZA.md §8/4): pravila padaju kad ih se prekrši, stvarne datoteke prolaze,
// a stavljanje na policu ne duplira i ne dira ono što je autor već doradio.
const test = require('node:test');
const assert = require('node:assert/strict');
const { ucitaj, provjeri, predmetiPilota, zimskiPredmeti, poDanima } = require('../../scripts/lib/pocetni-sadrzaj');
const { naPolicu, POLICA } = require('../../scripts/pocetni-sadrzaj');
const { SokratCatalog } = require('../../data/catalog.js');

const PREDMETI = predmetiPilota(SokratCatalog);
const niz = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
const lekcija = () => ({
  name: 'Lekcija',
  learn: { blocks: niz(4, (i) => ({ id: 'b' + i, type: 'paragraph', text: 'Tekst ' + i })) },
  flashcards: niz(6, (i) => ({ id: 'k' + i, question: 'Pojam ' + i, answer: 'Opis ' + i })),
  quiz: niz(4, (i) => ({ id: 'q' + i, card: 'k' + i, question: 'Pitanje ' + i, options: ['prva', 'druga', 'treća'], correct: i % 3 })),
  fillBlanks: niz(2, (i) => ({ id: 'f' + i, card: 'k' + (i + 4), sentence: 'Ovo je _______.', answer: 'odgovor' }))
});
const valjan = () => ({ predmet: 'math-hr', naziv: 'Naziv', opis: 'Opis', izvor: ['data/math-hr/midterm-1.js'],
  sadrzaj: { schemaVersion: 2, l1: lekcija(), l2: lekcija() } });

test('praznina je ista oznaka koju crta aplikacija', () => {
  const kod = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../js/fill-blanks.js'), 'utf8');
  assert.equal(kod.match(/FILL_MARK = '(_+)'/)[1], lekcija().fillBlanks[0].sentence.match(/_+/)[0]);
});

test('valjan materijal prolazi', () => assert.deepEqual(provjeri(valjan(), PREDMETI), []));

const KVAROVI = {
  'predmet nije iz pilota': (m) => { m.predmet = 'accounting-hr'; },
  'izvor ne postoji': (m) => { m.izvor = ['data/nema.js']; },
  'ćirilica': (m) => { m.sadrzaj.l1.name = '\u041bekcija'; },
  'vanjska poveznica': (m) => { m.opis = 'Vidi https://primjer.hr'; },
  'dolara': (m) => { m.sadrzaj.l1.flashcards[0].answer = 'Formula $x^2$'; },
  'shema': (m) => { m.sadrzaj.l1.html = '<b>x</b>'; },
  'preko 200': (m) => { m.sadrzaj.l1.flashcards[0].answer = 'a'.repeat(201); },
  'kartica bez pitanja': (m) => { m.sadrzaj.l1.quiz[0].card = 'k2'; },
  'card ne postoji': (m) => { m.sadrzaj.l1.quiz.push(Object.assign({}, m.sadrzaj.l1.quiz[0], { id: 'q9', card: 'k99' })); },
  'svoj id': (m) => { m.sadrzaj.l1.flashcards[1].id = 'k1'; },
  'dvije iste opcije': (m) => { m.sadrzaj.l1.quiz[0].options = ['prva', 'Prva', 'treća']; },
  'jedina najdulja': (m) => { for (const l of ['l1', 'l2']) for (const q of m.sadrzaj[l].quiz) q.options[q.correct] = 'daleko najdulji odgovor'; },
  'vidi u rečenici': (m) => { m.sadrzaj.l1.fillBlanks[0].hint = 'Nije to odgovor'; },
  'završava točkom': (m) => { m.sadrzaj.l1.fillBlanks[0].answer = 'odgovor.'; },
  'praznina 0, odgovora 1': (m) => { m.sadrzaj.l1.fillBlanks[0].sentence = 'Ovo je ___.'; },
  'praznina 2, odgovora 1': (m) => { m.sadrzaj.l1.fillBlanks[0].sentence = '_______ je _______'; }
};
for (const [poruka, pokvari] of Object.entries(KVAROVI)) {
  test('pada: ' + poruka, () => {
    const m = valjan(); pokvari(m);
    const g = provjeri(m, PREDMETI);
    assert.ok(g.some((x) => x.includes(poruka)), 'dobiveno: ' + JSON.stringify(g));
  });
}

test('stvarni materijali: 10–20, svi valjani, nazivi jedinstveni, svaki predmet smjera pokriven', () => {
  const popis = ucitaj();
  assert.ok(popis.length >= 10 && popis.length <= 20, 'materijala: ' + popis.length);
  for (const { datoteka, m } of popis) assert.deepEqual(provjeri(m, PREDMETI), [], datoteka);
  assert.equal(new Set(popis.map((x) => x.m.naziv)).size, popis.length);
  const ima = new Set(popis.map((x) => x.m.predmet));
  const smjer = SokratCatalog.subjectsOf('hospitality-management-hr', 1).map((s) => s.id);
  assert.ok(smjer.length >= 9);
  assert.deepEqual(smjer.filter((id) => !ima.has(id)), []);
});

test('polica: drugo pokretanje ne duplira, dorađeno se ne dira, nedovršeno se dovrši', async (t) => {
  const cvorovi = []; const sadrzaj = {}; const pozivi = [];
  t.mock.method(globalThis, 'fetch', async (url, opt) => {
    const put = String(url).replace('https://x', '');
    const b = opt.body ? JSON.parse(opt.body) : null;
    let van = null;
    if (put.includes('/nodes?')) van = cvorovi.slice();
    else if (put.endsWith('/create_node')) {
      van = 'c' + (cvorovi.length + 1);
      cvorovi.push({ id: van, name: b.p_name, kind: b.p_kind, parent_id: b.p_parent });
      sadrzaj[van] = { version: 1, payload: {} };
    } else if (put.includes('/node_content?')) van = [sadrzaj[put.split('eq.')[1]]];
    else if (put.endsWith('/publish_node')) { pozivi.push(b.p_node_id); sadrzaj[b.p_node_id] = { version: b.p_base_version + 1, payload: b.p_payload }; van = 2; }
    else throw new Error('neočekivan poziv ' + put);
    return new Response(JSON.stringify(van), { status: 200 });
  });
  const s = { base: 'https://x', anon: 'a', jwt: 'j' };
  const popis = ['Prvi', 'Drugi'].map((naziv) => ({ m: Object.assign(valjan(), { naziv }) }));
  assert.equal(await naPolicu(s, popis, () => {}), 2);
  assert.deepEqual(cvorovi.map((c) => c.name), [POLICA, 'Prvi', 'Drugi']);
  sadrzaj.c2.payload = { moje: 'dorada' };
  sadrzaj.c3.payload = {};
  assert.equal(await naPolicu(s, popis, () => {}), 1);
  assert.equal(cvorovi.length, 3);
  assert.deepEqual(sadrzaj.c2.payload, { moje: 'dorada' });
  assert.deepEqual(pozivi, ['c2', 'c3', 'c3']);
});

test('raspored objave: prvo zimski semestar, najviše 5 dnevno, svaki predmet prije nego ijedan dobije drugi materijal', () => {
  const popis = ucitaj(); const zima = zimskiPredmeti(SokratCatalog); const val = poDanima(popis, zima);
  assert.deepEqual([val.zimski, val.ljetni].flat(2).map((x) => x.datoteka).sort(), popis.map((x) => x.datoteka));
  assert.ok(zima.has('math-hr') && !zima.has('management-hr'));
  for (const [ime, dani] of Object.entries(val)) {
    const red = dani.flat(); const predmeta = new Set(red.map((x) => x.m.predmet)).size;
    assert.ok(dani.every((d) => d.length <= 5) && predmeta > 1 && predmeta < red.length, ime);
    assert.ok(red.every((x) => zima.has(x.m.predmet) === (ime === 'zimski')), ime);
    assert.equal(new Set(red.slice(0, predmeta).map((x) => x.m.predmet)).size, predmeta, ime);
  }
});
