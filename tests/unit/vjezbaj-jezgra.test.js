/* eslint-disable no-console */
// ===== ŠKOLA › VJEŽBAJ — lijepilo (js/vjezbaj-jezgra.js) i spoj s motorom =====
// Pokreni: node tests/unit/vjezbaj-jezgra.test.js
//
// ZAŠTO: dijete rješava zadatke dodirima po brojčaniku, ne tipkovnicom. Ako `upisi`/`obrisi` krivo
// slože odgovor, točan odgovor se ne da upisati i runda je neprohodna — a motor (koji ima vlastitih 119
// testova) to ne bi vidio. Zato se ovdje točan odgovor SVAKOG generiranog zadatka upisuje znamenku po
// znamenku kroz brojčanik i provjerava motorom. Uz to: napredak se ne smije izgubiti ni srušiti stranicu
// kad je pohrana puna/nedostupna, a kataloška jedinica mora postojati u vendoranom motoru.

const assert = require('assert');
const path = require('path');
const J = require('../../js/vjezbaj-jezgra.js');
const { SokratCatalog } = require('../../data/catalog.js');

let passed = 0;
let failed = 0;
function test(name, fn) {
  return Promise.resolve().then(fn).then(
    () => { passed++; console.log('  ✓ ' + name); },
    (e) => { failed++; console.error('  ✗ ' + name + '\n      ' + e.message); });
}

(async () => {
  console.log('\n=== škola › vježbaj: lijepilo ===\n');
  const M = await import(path.join(__dirname, '..', '..', 'js', 'vendor', 'practice-engine.js'));

  await test('veličina runde: samo 5, 10, 20; sve drugo je 5', () => {
    assert.deepStrictEqual([5, 10, 20, 7, '10', 'x', null, 0].map(J.velicina), [5, 10, 20, 5, 10, 5, 5, 5]);
  });

  await test('oblik broja: hrvatski one/few/other (11–14 su other), engleski one/other', () => {
    const hr = [1, 2, 4, 5, 11, 12, 14, 21, 22, 25, 101].map((n) => J.oblik(n, 'hr'));
    assert.deepStrictEqual(hr, ['one', 'few', 'few', 'other', 'other', 'other', 'other', 'one', 'few', 'other', 'one']);
    assert.deepStrictEqual([1, 2, 0].map((n) => J.oblik(n, 'en')), ['one', 'other', 'other']);
  });

  await test('komadi: **podebljano**; neparan broj oznaka je običan tekst; HTML ostaje tekst', () => {
    assert.deepStrictEqual(J.komadi('a **b** c'), [{ text: 'a ', bold: false }, { text: 'b', bold: true }, { text: ' c', bold: false }]);
    assert.deepStrictEqual(J.komadi('a **b c'), [{ text: 'a **b c', bold: false }]);
    assert.deepStrictEqual(J.komadi('<img src=x onerror=alert(1)>'), [{ text: '<img src=x onerror=alert(1)>', bold: false }]);
    assert.deepStrictEqual(J.komadi(null), []);
  });

  await test('ponedjeljak: ponedjeljak i nedjelja istog tjedna daju isti početak', () => {
    const pon = new Date(2026, 11, 14, 15, 30).getTime();       // ponedjeljak 14.12.2026.
    const ned = new Date(2026, 11, 20, 23, 59).getTime();
    assert.strictEqual(J.ponedjeljak(pon), new Date(2026, 11, 14).getTime());
    assert.strictEqual(J.ponedjeljak(ned), new Date(2026, 11, 14).getTime());
    assert.strictEqual(J.ponedjeljak(ned + 2 * 3600e3), new Date(2026, 11, 21).getTime());
  });

  await test('brojčanik: duge odgovore ne prelijeva u susjedno polje, jednoznamenkaste vodi dalje', () => {
    const q = { body: { kind: 'blanks', parts: [null, ' i ', null], answers: [7, 123456] } };
    let r = { kind: 'blanks', values: ['', ''] };
    let x = J.upisi(q, r, 0, '7');
    assert.deepStrictEqual(x.response.values, ['7', '']);
    assert.strictEqual(x.focus, 1, 'poslije jednoznamenkastog odgovora fokus ide na iduće prazno polje');
    r = x.response;
    for (const d of '123456') { x = J.upisi(q, r, 1, d); r = x.response; assert.strictEqual(x.focus, 1, 'dug odgovor ostaje u svom polju'); }
    assert.strictEqual(r.values[1], '123456');
    assert.strictEqual(J.upisi(q, { kind: 'blanks', values: ['', '1234567'] }, 1, '8').response.values[1], '1234567', 'najviše 7 znamenaka');
  });

  await test('brojčanik: ⌫ briše zadnju znamenku, a u praznom polju vraća na prethodno', () => {
    const q = { body: { kind: 'blanks', parts: [null, null], answers: [12, 34] } };
    let x = J.obrisi(q, { kind: 'blanks', values: ['12', ''] }, 1);
    assert.deepStrictEqual(x, { response: { kind: 'blanks', values: ['1', ''] }, focus: 0 });
    x = J.obrisi(q, { kind: 'blanks', values: ['12', '3'] }, 1);
    assert.deepStrictEqual(x, { response: { kind: 'blanks', values: ['12', ''] }, focus: 1 });
    const pv = J.obrisi({ body: { kind: 'pv' } }, { kind: 'pv', cells: ['', '', '', '', '4', ''] }, 5);
    assert.deepStrictEqual(pv, { response: { kind: 'pv', cells: ['', '', '', '', '', ''] }, focus: 4 });
  });

  await test('brojčanik ne mijenja ulaz (čista funkcija)', () => {
    const q = { body: { kind: 'blanks', parts: [null], answers: [5] } };
    const r = Object.freeze({ kind: 'blanks', values: Object.freeze(['']) });
    J.upisi(q, r, 0, '5');
    J.obrisi(q, r, 0);
    assert.deepStrictEqual(r.values, ['']);
  });

  await test('brojčanik: račun u stupcima — znamenka zamjenjuje staru, fokus ide ulijevo, bilješka vraća na znamenku ispod sebe', () => {
    const q = { body: { kind: 'column', op: '+', rows: [4835, 2678], answer: 7513, carries: [null, 1, 1, 1] } };
    let r = { kind: 'column', digits: ['', '', '', ''], carries: ['', '', '', ''] };
    let x = J.upisi(q, r, 0, '3');
    assert.deepStrictEqual(x, { response: { kind: 'column', digits: ['3', '', '', ''], carries: ['', '', '', ''] }, focus: 1 });
    x = J.upisi(q, x.response, 0, '8');
    assert.strictEqual(x.response.digits[0], '8', 'nova znamenka zamjenjuje staru, ne dopisuje se');
    // bilješka iznad desetica (polje 4 + 1): upis je vraća na znamenku desetica
    x = J.upisi(q, r, 5, '1');
    assert.deepStrictEqual(x, { response: { kind: 'column', digits: ['', '', '', ''], carries: ['', '1', '', ''] }, focus: 1 });
    // na lijevom rubu fokus ostaje
    assert.strictEqual(J.upisi(q, r, 3, '7').focus, 3);
    // izvan polja ne radi ništa
    assert.strictEqual(J.upisi(q, r, 9, '7').response, r);
    // ⌫: briše znamenku; prazno polje vraća udesno i briše ondje; prazna bilješka vraća na znamenku
    const pun = { kind: 'column', digits: ['3', '1', '', ''], carries: ['', '1', '', ''] };
    assert.deepStrictEqual(J.obrisi(q, pun, 1), { response: { kind: 'column', digits: ['3', '', '', ''], carries: ['', '1', '', ''] }, focus: 1 });
    assert.deepStrictEqual(J.obrisi(q, pun, 2), { response: { kind: 'column', digits: ['3', '', '', ''], carries: ['', '1', '', ''] }, focus: 1 });
    assert.deepStrictEqual(J.obrisi(q, pun, 5), { response: { kind: 'column', digits: ['3', '1', '', ''], carries: ['', '', '', ''] }, focus: 5 });
    assert.deepStrictEqual(J.obrisi(q, pun, 4), { response: pun, focus: 0 }, 'prazna bilješka: natrag na znamenku ispod nje');
    assert.deepStrictEqual(J.obrisi(q, r, 0), { response: r, focus: 0 });
    const zamrznut = Object.freeze({ kind: 'column', digits: Object.freeze(['', '', '', '']), carries: Object.freeze(['', '', '', '']) });
    J.upisi(q, zamrznut, 0, '1'); J.obrisi(q, zamrznut, 0);          // čista funkcija: ne smije baciti
    assert.ok(J.trebaBrojcanik(q));
  });

  await test('strelice: lijevo/desno po retku, gore/dolje između bilješke i znamenke, na rubu ostaje', () => {
    const q = { body: { kind: 'column' } }, r = { kind: 'column', digits: ['', '', '', ''], carries: ['', '', '', ''] };
    assert.strictEqual(J.kreni(q, r, 0, 'lijevo'), 1);
    assert.strictEqual(J.kreni(q, r, 3, 'lijevo'), 3);
    assert.strictEqual(J.kreni(q, r, 0, 'desno'), 0);
    assert.strictEqual(J.kreni(q, r, 2, 'desno'), 1);
    assert.strictEqual(J.kreni(q, r, 2, 'gore'), 6);
    assert.strictEqual(J.kreni(q, r, 6, 'dolje'), 2);
    assert.strictEqual(J.kreni(q, r, 6, 'lijevo'), 7, 'u retku bilješki ostaje u retku bilješki');
    assert.strictEqual(J.kreni(q, r, 4, 'desno'), 4);
    assert.strictEqual(J.kreni({ body: { kind: 'blanks' } }, r, 2, 'gore'), 2);
  });

  await test('napredak: pun disk, bačen izuzetak i pokvaren zapis ne ruše stranicu', () => {
    const baca = { getItem() { throw new Error('nema'); }, setItem() { throw new Error('pun'); } };
    assert.strictEqual(J.spremiNapredak(baca, 'k', { a: 1 }), false);
    assert.deepStrictEqual(J.ucitajNapredak(baca, 'k', (t) => t), null);
    assert.strictEqual(J.ucitajVelicinu(baca), 5);
    J.spremiVelicinu(baca, 10);                                  // ne smije baciti
    const mapa = {};
    const ok = { getItem: (k) => (k in mapa ? mapa[k] : null), setItem: (k, v) => { mapa[k] = String(v); } };
    assert.strictEqual(J.spremiNapredak(ok, 'k', { version: 1 }), true);
    assert.strictEqual(mapa.k, '{"version":1}');
    mapa.k = '{ovo nije json';
    assert.deepStrictEqual(J.ucitajNapredak(ok, 'k', M.parseProgress), M.emptyProgress, 'pokvaren zapis = prazan napredak');
    J.spremiVelicinu(ok, 20);
    assert.strictEqual(J.ucitajVelicinu(ok), 20);
  });

  await test('katalog: svaka jedinica škole postoji u motoru, a predmet nema špilova', () => {
    const s = SokratCatalog.schoolSubject(4, 'matematika');
    assert.ok(s, 'nema predmeta (4, matematika)');
    const ids = M.UNITS.map((u) => u.id);
    for (const u of s.content.practice.units) assert.ok(ids.includes(u), 'motor ne zna jedinicu ' + u);
    assert.ok(!s.content.scripts && !s.content.resolve, 'predmet škole ne smije nositi špilove');
    assert.strictEqual(s.storageKey, 'sokrat-vjezbaj:os-4-matematika');
    assert.strictEqual(SokratCatalog.schoolSubject(4, 'nema'), null);
    assert.strictEqual(SokratCatalog.schoolGrade(9), null);
    assert.strictEqual(SokratCatalog.schoolSubjectById('os-4-matematika').slug, 'matematika');
  });

  await test('katalog škole ne curi u fakultete: nijedan potrošač faculties/subjects ne vidi školu', () => {
    const { SOKRAT_CATALOG } = require('../../data/catalog.js');
    assert.ok(!SOKRAT_CATALOG.faculties.some((f) => f.id === 'os'));
    assert.ok(!SOKRAT_CATALOG.subjects.some((x) => x.id === 'os-4-matematika'));
    assert.ok(!SokratCatalog.getSubject('os-4-matematika'));
  });

  await test('SPOJ: točan odgovor svakog zadatka obje jedinice upisuje se brojčanikom i motor ga prihvaća', () => {
    let zadataka = 0, brojcanik = 0;
    for (const unit of M.UNITS) {
      for (let seed = 1; seed <= 60; seed++) {
        for (const q of M.buildRound(unit, 20, M.createRng(seed), [])) {
          zadataka++;
          const tocan = M.correctResponse(q);
          let r = M.emptyResponse(q);
          if (q.body.kind === 'blanks' && tocan.kind === 'blanks') {
            brojcanik++;
            let fokus = 0;
            for (let i = 0; i < tocan.values.length; i++) {
              fokus = i;                                          // dijete dotakne polje, pa tipka
              for (const d of tocan.values[i]) { const x = J.upisi(q, r, fokus, d); r = x.response; fokus = x.focus === fokus ? fokus : i; }
            }
          } else if (q.body.kind === 'pv' && tocan.kind === 'pv') {
            brojcanik++;
            tocan.cells.forEach((c, i) => { if (c !== '') r = J.upisi(q, r, i, c).response; });
          } else if (q.body.kind === 'column' && tocan.kind === 'column') {
            brojcanik++;
            // Dijete tipka zdesna nalijevo i fokus se sam pomiče ulijevo; prazna (vodeća) mjesta preskače.
            let fokus = 0;
            for (let p = 0; p < tocan.digits.length && tocan.digits[p] !== ''; p++) {
              assert.strictEqual(fokus, p, 'fokus ne ide ulijevo: ' + q.skill);
              const x = J.upisi(q, r, fokus, tocan.digits[p]); r = x.response; fokus = x.focus;
            }
          } else {
            r = tocan;
          }
          assert.ok(M.isComplete(q, r), 'zadatak nije potpun nakon upisa: ' + q.skill);
          assert.ok(M.check(q, r), 'točan odgovor odbijen: ' + q.skill + ' ' + JSON.stringify(r));
          assert.strictEqual(J.trebaBrojcanik(q), ['blanks', 'pv', 'column'].includes(q.body.kind));
        }
      }
    }
    assert.ok(zadataka > 2000 && brojcanik > 1000, 'premalo pokrivenosti: ' + zadataka + '/' + brojcanik);
  });

  await test('SPOJ: ⌫ pa ispravak daje točan odgovor (greška u tipkanju je popravljiva)', () => {
    const q = { body: { kind: 'blanks', parts: [null], answers: [4821], }, skill: 's', topic: 'dek', prompt: 'p', solution: { text: 't' } };
    let r = { kind: 'blanks', values: [''] };
    for (const d of '4829') r = J.upisi(q, r, 0, d).response;
    assert.ok(!M.check(q, r));
    r = J.obrisi(q, r, 0).response;
    r = J.upisi(q, r, 0, '1').response;
    assert.ok(M.check(q, r));
  });

  console.log('\n' + passed + ' prošlo, ' + failed + ' palo\n');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
