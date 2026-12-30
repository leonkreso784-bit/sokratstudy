// Mail-sažetak iz zajednice: `supabase/functions/_shared/mail-sazetak.ts` i svrha u potpisu odjave. Bez mreže.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { pathToFileURL } = require('url');

const ts = (ime) => import(pathToFileURL(path.join(__dirname, '..', '..', 'supabase', 'functions', '_shared', ime)).href);
const ID = '11111111-2222-4333-8444-555555555555';
const SITE = 'https://www.sokratstudy.com/';
const ODJAVA = 'https://www.sokratstudy.com/odjava.html?s=zajednica&t=a.b';
const stavka = (x) => Object.assign({ vrsta: 'komentar', cilj: 'rasprava', cilj_id: ID, predmet: 'math-hr', naslov: 'Moje pitanje', broj: 1 }, x);
const slozi = async (stavke, jezik = 'hr') => (await ts('mail-sazetak.ts')).sastaviSazetak({ stavke, jezik, site: SITE, odjavaUrl: ODJAVA });

test('broj i oblik riječi se slažu', async () => {
  const { novihOdgovora } = await ts('mail-sazetak.ts');
  const oblik = { 1: 'novi odgovor', 2: 'nova odgovora', 4: 'nova odgovora', 5: 'novih odgovora', 11: 'novih odgovora', 12: 'novih odgovora', 21: 'novi odgovor', 22: 'nova odgovora', 112: 'novih odgovora' };
  for (const [n, o] of Object.entries(oblik)) assert.equal(novihOdgovora(Number(n), 'hr'), n + ' ' + o);
  assert.equal(novihOdgovora(1, 'en'), '1 new reply');
  assert.equal(novihOdgovora(2, 'en'), '2 new replies');
});

test('zbroj u naslovu, poveznice na raspravu i objavu, odjava u obje inačice', async () => {
  const m = await slozi([stavka({ broj: 2 }), stavka({ cilj: 'objava', naslov: 'Moj materijal' }), stavka({ vrsta: 'odgovor', naslov: null }), stavka({ vrsta: 'prihvacen', naslov: null })]);
  assert.equal(m.subject, 'Sokrat: 4 nova odgovora');
  for (const x of ['2 nova odgovora na „Moje pitanje”', '1 novi odgovor na „Moj materijal”', '1 novi odgovor na tvoj komentar', 'Tvoj odgovor je prihvaćen',
    SITE + '#/zajednica/math-hr/rasprava/' + ID, SITE + '#/zajednica/math-hr/' + ID, SITE + '#/obavijesti', ODJAVA]) {
    assert.ok(m.text.includes(x), x);
    assert.ok(m.html.includes(x.replace(/&/g, '&amp;')), 'html: ' + x);
  }
  assert.equal((await slozi([stavka({ vrsta: 'prihvacen' })])).subject, 'Sokrat: tvoj odgovor je prihvaćen');
  const en = await slozi([stavka({})], 'en');
  assert.ok(en.subject === 'Sokrat: 1 new reply' && en.html.includes('lang="en"') && !/odgovor/.test(en.text));
});

test('naslov ide kroz escape, a nepoznato i neispravno ne ulazi', async () => {
  const m = await slozi([stavka({ naslov: '<img src=x onerror=1>"' }), stavka({ autor: 'tajni_nadimak', isjecak: 'TUĐI TEKST' })]);
  assert.ok(!m.html.includes('<img') && m.html.includes('&lt;img'));
  assert.ok(!/tajni_nadimak|TUĐI/.test(m.html + m.text + m.subject));
  for (const lose of [{ cilj_id: 'x"><script>' }, { predmet: '../zlo' }, { vrsta: 'spremljeno' }, { broj: 0 }, { broj: '3' }]) assert.equal(await slozi([stavka(lose)]), null, JSON.stringify(lose));
  assert.equal(await slozi([]), null);
  assert.equal(await slozi(null), null);
});

test('najviše pet redaka, ali naslov broji sve', async () => {
  const m = await slozi(Array.from({ length: 7 }, () => stavka({})));
  assert.equal(m.text.split('Moje pitanje').length - 1, 5);
  assert.equal(m.subject, 'Sokrat: 7 novih odgovora');
  assert.ok(m.text.includes('Ostalo čeka u aplikaciji.'));
});

test('token jedne odjave ne vrijedi za drugu, a već poslani i dalje vrijede', async () => {
  const { tokenOdjave, provjeriToken } = await ts('mail-core.ts');
  const T = 't'.repeat(40);
  const stari = await tokenOdjave(T, ID), novi = await tokenOdjave(T, ID, 'zajednica');
  const rucno = require('crypto').createHmac('sha256', T).update('unsub:' + ID).digest('base64url');
  assert.equal(stari, ID + '.' + rucno, 'potpis u već poslanim mailovima');
  assert.equal(await provjeriToken(T, stari), ID);
  assert.equal(await provjeriToken(T, novi, 'zajednica'), ID);
  assert.equal(await provjeriToken(T, novi), null);
  assert.equal(await provjeriToken(T, stari, 'zajednica'), null);
});
