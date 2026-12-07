/* eslint-disable no-console */
// ===== VIDEO V/1 — shema kratkog videa (ADR-045) =====
// Pokreni: node tests/unit/video-shema.test.js (dio `npm run test:unit`).
//
// Zašto: video je PODATAK iz ZATVORENOG skupa predložaka — scenarij piše generator ili korisnikov AI,
// a crta ga naš player. Brana zato mora odbiti sve što bi player morao „pogađati": nepoznat predložak,
// HTML u tekstu, slobodna polja, previše scena. Uz to drži invarijantu koju JSON Schema ne zna izreći:
// `correct` pitanja mora pokazivati na postojeću opciju — za SVE kratke videe u katalogu.

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const Ajv = require('ajv');

const ROOT = path.join(__dirname, '..', '..');
const schema = require(path.join(ROOT, 'schema', 'subject-content.schema.json'));
const { SOKRAT_CATALOG, SokratCatalog } = require(path.join(ROOT, 'data', 'catalog.js'));

const ajv = new Ajv({ allErrors: true, allowUnionTypes: true });
ajv.addSchema(schema, 'sc');
const vShort = ajv.compile({ $ref: 'sc#/definitions/short' });

let passed = 0;
let failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { failed++; console.log('  ✗ ' + name + '\n      ' + e.message); }
}

const ok = () => ({
  id: 'primjer', title: 'Primjer',
  scenes: [
    { t: 'naslov', title: 'Bilanca' },
    { t: 'pojam', term: 'Bilanca', def: 'Stanje imovine, obveza i kapitala na dan.' },
    { t: 'nabrajanje', heading: 'Imovina', items: ['Stalna', 'Tekuća'] },
    { t: 'usporedba', left: { label: 'A', title: 'Aktiva' }, right: { label: 'P', title: 'Pasiva' } },
    { t: 'formula', latex: '\\text{A} = \\text{P}' },
    { t: 'pitanje', question: 'Što?', options: ['a', 'b'], correct: 1, explain: 'Zato.' },
    { t: 'sazetak', items: ['jedan', 'dva'] },
    { t: 'prizor', pozadina: 'ured', naslov: 'Ured', likovi: [{ lik: 'student', poza: 'mase' }], predmeti: [{ p: 'vaga', natpis: 'A|P' }] }
  ]
});
const greska = (v) => { const r = vShort(v); return r ? null : JSON.stringify(vShort.errors.slice(0, 2)); };

test('svih 8 predložaka u jednom videu prolazi', () => assert.strictEqual(greska(ok()), null));

test('nepoznat predložak pada', () => {
  const v = ok(); v.scenes[0] = { t: 'slobodno', html: 'x' };
  assert.notStrictEqual(greska(v), null);
});

test('HTML u tekstu pada (i u naraciji)', () => {
  const v = ok(); v.scenes[1].def = '<img src=x onerror=alert(1)>';
  assert.notStrictEqual(greska(v), null, 'def');
  const w = ok(); w.scenes[0].narration = 'a <script>';
  assert.notStrictEqual(greska(w), null, 'narration');
});

test('slobodno polje uz predložak pada', () => {
  const v = ok(); v.scenes[1].style = 'color:red';
  assert.notStrictEqual(greska(v), null);
});

test('manje od 3 i više od 12 scena pada', () => {
  const v = ok(); v.scenes = v.scenes.slice(0, 2);
  assert.notStrictEqual(greska(v), null, '2 scene');
  const w = ok(); w.scenes = Array(13).fill({ t: 'naslov', title: 'x' });
  assert.notStrictEqual(greska(w), null, '13 scena');
});

test('predug tekst pada (granica pojma 220 znakova)', () => {
  const v = ok(); v.scenes[1].def = 'a'.repeat(221);
  assert.notStrictEqual(greska(v), null);
});

// ── PRIZOR: scenarij samo IMENUJE iz knjižnice ─────────────────────────────────────────
const prizor = (x) => { const v = ok(); v.scenes[7] = Object.assign({ t: 'prizor' }, x); return greska(v); };
test('prizor bez lika i predmeta pada', () => assert.notStrictEqual(prizor({ naslov: 'x' }), null));
test('nepoznat lik / poza / predmet / pozadina pada', () => {
  assert.notStrictEqual(prizor({ likovi: [{ lik: 'zmaj' }] }), null, 'lik');
  assert.notStrictEqual(prizor({ likovi: [{ lik: 'student', poza: 'leti' }] }), null, 'poza');
  assert.notStrictEqual(prizor({ predmeti: [{ p: 'mac' }] }), null, 'predmet');
  assert.notStrictEqual(prizor({ predmeti: [{ p: 'vaga' }], pozadina: 'svemir' }), null, 'pozadina');
});
test('vlastiti SVG/HTML u prizoru pada (natpis s < i slobodno polje)', () => {
  assert.notStrictEqual(prizor({ predmeti: [{ p: 'racun', natpis: '<svg onload=x>' }] }), null, 'natpis');
  assert.notStrictEqual(prizor({ predmeti: [{ p: 'racun', svg: '<svg/>' }] }), null, 'svg polje');
  assert.notStrictEqual(prizor({ likovi: [{ lik: 'student', boja: 'red' }] }), null, 'slobodno polje lika');
});
test('više od 2 lika ili 3 predmeta pada', () => {
  assert.notStrictEqual(prizor({ likovi: [{ lik: 'student' }, { lik: 'kupac' }, { lik: 'radnik' }] }), null);
  assert.notStrictEqual(prizor({ predmeti: [{ p: 'vaga' }, { p: 'novac' }, { p: 'racun' }, { p: 'kasa' }] }), null);
});

// Enumi u shemi == imena u knjižnici: inače shema pusti ime koje player crta kao PRAZNO,
// ili knjižnica dobije lik koji nijedan scenarij ne smije koristiti.
const likSandbox = { window: {} };
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'video-likovi.js'), 'utf8'), vm.createContext(likSandbox));
const KNJ = likSandbox.window.SokratLikovi;
const D = schema.definitions;
const isti = (a, b) => assert.deepStrictEqual([...a].sort(), [...b].sort());
test('shema == knjižnica: likovi, poze, raspoloženja', () => {
  isti(D.prizorLik.properties.lik.enum, KNJ.LIKOVI);
  isti(D.prizorLik.properties.poza.enum, KNJ.POZE);
  isti(D.prizorLik.properties.raspolozenje.enum, KNJ.RASPOLOZENJA);
  isti(D.prizorLik.properties.kretanje.enum, KNJ.KRETANJA);
});
test('shema == knjižnica: predmeti i pozadine', () => {
  isti(D.prizorPredmet.properties.p.enum, KNJ.PREDMETI);
  isti(D.prizorPozadina.enum, KNJ.POZADINE);
});
test('knjižnica: svako ime crta SVG, nepoznato (i __proto__) crta prazno, natpis je escapan', () => {
  for (const l of KNJ.LIKOVI) for (const p of KNJ.POZE) assert.ok(KNJ.lik(l, { poza: p }).startsWith('<svg'), l + '/' + p);
  for (const p of KNJ.PREDMETI) assert.ok(!KNJ.predmet(p, { natpis: '<img src=x>' }).includes('<img'), p);
  for (const p of KNJ.POZADINE) assert.ok(KNJ.pozadina(p).startsWith('<svg'), p);
  assert.strictEqual(KNJ.lik('__proto__') + KNJ.predmet('constructor') + KNJ.pozadina('toString'), '');
});

// ── Invarijanta nad STVARNIM podacima: svaki kratki video u katalogu ──────────────────────
function loadWindowVars(scripts) {
  const sandbox = { window: {}, console, Math, Object, Array, JSON, String, Number, Boolean, Date };
  sandbox.global = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const rel of scripts) vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  return sandbox.window;
}

let videa = 0;
const pogreske = [];
for (const s of SOKRAT_CATALOG.subjects.filter((x) => x.content && x.content.scripts)) {
  const win = loadWindowVars(s.content.scripts);
  for (const lesson of (s.lessons || [])) {
    const varName = SokratCatalog.resolveDataVar(s.id, lesson.id);
    const payload = varName && win[varName];
    if (!payload) continue;
    for (const [katId, kat] of Object.entries(payload)) {
      for (const v of ((kat && kat.shorts) || [])) {
        videa++;
        v.scenes.forEach((sc, i) => {
          if (sc.t === 'pitanje' && !(sc.correct < sc.options.length)) {
            pogreske.push(s.id + '/' + lesson.id + '/' + katId + '/' + v.id + ' scena ' + (i + 1));
          }
        });
      }
    }
  }
}

test('katalog ima barem jedan kratki video (pilot ' + videa + ')', () => assert.ok(videa > 0));
test('svaki „pitanje" u katalogu pokazuje na postojeću opciju', () => assert.deepStrictEqual(pogreske, []));

console.log('\n' + passed + ' prošlo, ' + failed + ' palo');
process.exit(failed ? 1 : 0);
