// Mail administratoru o prijavi: `supabase/functions/_shared/prijava-mail.ts`. Bez mreže.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { pathToFileURL } = require('url');

const modul = import(pathToFileURL(path.join(__dirname, '..', '..', 'supabase', 'functions', '_shared', 'prijava-mail.ts')).href);
const SITE = 'https://www.sokratstudy.com/';

test('broj i oblik riječi se slažu', async () => {
  const { novihPrijava } = await modul;
  const oblik = { 1: 'nova prijava', 2: 'nove prijave', 4: 'nove prijave', 5: 'novih prijava', 11: 'novih prijava', 12: 'novih prijava', 14: 'novih prijava', 21: 'nova prijava', 22: 'nove prijave', 111: 'novih prijava' };
  for (const [n, o] of Object.entries(oblik)) assert.equal(novihPrijava(Number(n)), n + ' ' + o);
});

test('nosi zbroj, razloge i poveznicu na red prijava, u obje inačice', async () => {
  const { sastaviMailPrijave } = await modul;
  const m = sastaviMailPrijave({ objave: 2, tekstovi: 1, profili: 0, otvoreno: 7, razlozi: { autorska_prava: 1, spam: 2 } }, SITE);
  assert.equal(m.subject, 'Sokrat: 3 nove prijave (autorska prava)');
  for (const t of [m.text, m.html]) {
    for (const x of ['Objave: 2', 'Rasprave i komentari: 1', 'autorska prava (1), spam (2)', 'Ukupno čeka odluku: 7', 'https://www.sokratstudy.com/editor.html?view=admin']) assert.ok(t.includes(x), x);
    assert.ok(!t.includes('Profili'), 'prazna vrsta se ne spominje');
  }
});

test('ništa izvan popisa ne ulazi u mail: ni nepoznat razlog, ni napomena, ni adrese', async () => {
  const { sastaviMailPrijave } = await modul;
  const m = sastaviMailPrijave({ objave: 1, otvoreno: 1, razlozi: { '<script>x</script>': 1, spam: '<b>9</b>' }, primatelji: ['tajna@primjer.hr'], napomena: 'TAJNA' }, SITE);
  const sve = m.subject + m.text + m.html;
  for (const x of ['<script', '<b>9', 'tajna@', 'TAJNA', 'Razlozi']) assert.ok(!sve.includes(x), x);
});
