// MREŽA M7: zvono s brojem novih, popis `#/obavijesti`, „viđeno" i dolazak na komentar.
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase iz `helpers/mreza-lazni.js`; oblik odgovora = `supabase/m7-obavijesti.sql`.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, XSS, KORISNIK, kom, pripremi, args, idi } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const O = '#obavijesti-page', ZVONO = '#topbarBell', BROJ = '#topbarBell .topbar-bell__broj';
const RETCI = O + ' .obav-red';
const DO = '2026-12-25T10:00:00.123456+00:00';   // mikrosekunde: `Date` bi ih izgubio
const KOM = '99999999-9999-4999-8999-999999999999';
const zapor = () => { let pusti; const ceka = new Promise((ok) => { pusti = ok; }); return { ceka, pusti }; };
const nid = (i) => '44444444-4444-4444-8444-' + String(i).padStart(12, '0');
const stavka = (i, dodatno) => Object.assign({ id: nid(i), vrsta: 'komentar', kad: '2026-12-25T09:00:00+00:00', novo: false, autor: 'ana', broj: 1,
  cilj: 'objava', cilj_id: ID, predmet: null, naslov: 'Naslov ' + i, komentar: KOM, isjecak: 'Isječak ' + i }, dodatno);
/** `popis` = funkcija (offset, sid) → { stavke, ima }; predmet bez vrijednosti postaje prvi predmet kataloga. */
const popisRpc = (popis) => (a, st) => {
  const p = popis(a.p_offset, st.sid);
  const stavke = p.stavke.map((x) => Object.assign({}, x, { predmet: x.predmet || st.sid }));
  return { tijelo: { od: a.p_offset, ima: !!p.ima, do: stavke.length ? DO : null, stavke } };
};
const broj = (n) => () => ({ tijelo: { novih: n } });
const pozivi = (st, ime) => args(st, ime).length;
const odjavi = (page) => page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));
const uid = KORISNIK.id;

async function drugiRacun(page) {
  await page.route('**/auth/v1/token**', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r2',
      user: Object.assign({}, KORISNIK, { id: '00000000-0000-4000-8000-00000000beef', email: 'drugi@primjer.hr' }) }) }));
  await odjavi(page);
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'drugi@primjer.hr', password: 'x' }));
  await page.waitForFunction(() => !!SokratAuth.getUser() && SokratAuth.getUser().email === 'drugi@primjer.hr');
}

test('gost: zvona nema, brojač se ne skida; adresa nudi prijavu i ne čita popis', async ({ page }) => {
  const skinuto = [];
  page.on('request', (r) => skinuto.push(r.url()));
  const st = await pripremi(page, { gost: true });
  await expect(page.locator(ZVONO)).toBeHidden();
  await idi(page, '#/obavijesti');
  await expect(page.locator(O + ' .mreza-poruka h2')).toHaveText('Prijavi se za obavijesti');
  await page.locator(O + ' .obav-prijava').click();
  await expect(page.locator('#authModal')).toHaveAttribute('aria-hidden', 'false');
  expect(st.pozivi.filter((p) => /obavijesti/.test(p.ime))).toEqual([]);
  expect(skinuto.filter((u) => u.includes('obavijesti-brojac'))).toEqual([]);
  expect(st.errors).toEqual([]);
});

test('zvono: prijavljenom vidljivo, brojka i pristupačno ime s hrvatskom množinom; vodi na obavijesti', async ({ page }) => {
  const st = await pripremi(page, { rpc: { obavijesti_broj: broj(3) } });
  const z = page.locator(ZVONO);
  await expect(z).toBeVisible();
  await expect(page.locator(BROJ)).toHaveText('3');
  await expect(page.getByRole('button', { name: 'Obavijesti, 3 nove', exact: true })).toHaveCount(1);
  // poslije jezika, prije ostalih
  expect(await page.locator('.topbar-actions > button').evaluateAll((g) => g.map((x) => x.id || 'lang'))).toEqual(
    ['lang', 'topbarBell', 'topbarMaterials', 'topbarCommunity', 'authNavBtn']);
  for (const [n, tekst, ime] of [[1, '1', 'Obavijesti, 1 nova'], [5, '5', 'Obavijesti, 5 novih'], [12, '12', 'Obavijesti, 12 novih'],
    [21, '21', 'Obavijesti, 21 nova'], [22, '22', 'Obavijesti, 22 nove'], [99, '99', 'Obavijesti, 99 novih'],
    [100, '99+', 'Obavijesti, više od 99 novih']]) {
    await page.evaluate(([v, u]) => SokratObavijesti.postavi(v, u), [n, uid]);
    await expect(page.locator(BROJ)).toHaveText(tekst);
    await expect(z).toHaveAttribute('aria-label', ime);
  }
  await page.evaluate((u) => SokratObavijesti.postavi(0, u), uid);
  await expect(page.locator(BROJ)).toBeHidden();
  await expect(z).toHaveAttribute('aria-label', 'Obavijesti');
  await page.evaluate((u) => SokratObavijesti.postavi(2, u), uid);
  await page.evaluate(() => setUiLang('en', false));
  await expect(z).toHaveAttribute('aria-label', 'Notifications, 2 new');
  await page.evaluate(() => setUiLang('hr', false));
  await z.click();
  await expect(page).toHaveURL(/#\/obavijesti$/);
  await expect(page.locator(O)).toHaveClass(/active/);
  await expect(z).toHaveAttribute('aria-current', 'page');
  await expect(page).toHaveTitle('Obavijesti — Sokrat Study');
  expect(st.errors).toEqual([]);
});

test('brojač: pri prijavi, pri povratku na karticu i promjeni rute, najviše jednom u 60 s; bez intervala', async ({ page }) => {
  await page.clock.install();
  let n = 2;
  const st = await pripremi(page, { rpc: { obavijesti_broj: () => ({ tijelo: { novih: n } }) } });
  await expect(page.locator(BROJ)).toHaveText('2');
  const vidljivost = () => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await idi(page, '#/pocetna');
  await idi(page, '#/about');
  await vidljivost();
  await page.waitForTimeout(200);
  expect(pozivi(st, 'obavijesti_broj')).toBe(1);
  n = 4;
  await page.clock.fastForward(10 * 60000);
  await page.waitForTimeout(200);
  expect(pozivi(st, 'obavijesti_broj')).toBe(1);   // vrijeme samo po sebi ne pita
  await idi(page, '#/subjects');
  await expect(page.locator(BROJ)).toHaveText('4');
  expect(pozivi(st, 'obavijesti_broj')).toBe(2);
  n = 6;
  await page.clock.fastForward(61000);
  await vidljivost();
  await expect(page.locator(BROJ)).toHaveText('6');
  expect(pozivi(st, 'obavijesti_broj')).toBe(3);
  await page.clock.fastForward(50000);
  await vidljivost();
  await page.waitForTimeout(200);
  expect(pozivi(st, 'obavijesti_broj')).toBe(3);
  expect(st.errors).toEqual([]);
});

test('brojač: greška je tiha i zadnja brojka ostaje', async ({ page }) => {
  await page.clock.install();
  let poziv = 0;
  const st = await pripremi(page, { rpc: { obavijesti_broj: () => (++poziv === 1 ? { tijelo: { novih: 7 } } : { status: 500, tijelo: { message: 'puklo' } }) } });
  await expect(page.locator(BROJ)).toHaveText('7');
  await page.clock.fastForward(61000);
  await idi(page, '#/about');
  await expect.poll(() => poziv).toBe(2);
  await page.waitForTimeout(200);
  await expect(page.locator(BROJ)).toHaveText('7');
  await expect(page.locator('#toast.show')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('brojač: odjava briše odmah, zakašnjeli odgovor starog računa se odbacuje', async ({ page }) => {
  await page.clock.install();
  const z = zapor();
  let poziv = 0, gotovo = false;
  const st = await pripremi(page, { rpc: { obavijesti_broj: async () => {
    const r = ++poziv;
    if (r === 2) { await z.ceka; gotovo = true; return { tijelo: { novih: 50 } }; }
    return { tijelo: { novih: r === 1 ? 8 : 2 } };
  } } });
  await expect(page.locator(BROJ)).toHaveText('8');
  await page.clock.fastForward(61000);
  await idi(page, '#/about');
  await expect.poll(() => poziv).toBe(2);
  await odjavi(page);
  await expect(page.locator(ZVONO)).toBeHidden();
  await expect(page.locator(BROJ)).toHaveText('');
  await drugiRacun(page);
  await expect(page.locator(BROJ)).toHaveText('2');   // novi račun pita odmah, bez čekanja 60 s
  z.pusti();
  await expect.poll(() => gotovo).toBe(true);
  await page.waitForTimeout(300);
  await expect(page.locator(BROJ)).toHaveText('2');
  // ni „viđeno" starog računa ne smije u zvono novoga
  await page.evaluate((u) => SokratObavijesti.postavi(40, u), uid);
  await expect(page.locator(BROJ)).toHaveText('2');
  expect(st.errors).toEqual([]);
});

test('popis: rečenice po vrsti, množina spremanja, tuđi tekst je samo tekst', async ({ page }) => {
  const st = await pripremi(page, { rpc: { obavijesti_popis: popisRpc(() => ({ stavke: [
    stavka(1, { autor: XSS, naslov: XSS, isjecak: XSS }),
    stavka(2, { vrsta: 'odgovor' }),
    stavka(3, { cilj: 'rasprava', cilj_id: TEMA }),
    stavka(4, { vrsta: 'prihvacen', cilj: 'rasprava', cilj_id: TEMA }),
    stavka(5, { vrsta: 'spremljeno', autor: null, komentar: null, isjecak: null, broj: 1 }),
    stavka(6, { vrsta: 'spremljeno', autor: null, komentar: null, isjecak: null, broj: 3 }),
    stavka(7, { vrsta: 'spremljeno', autor: null, komentar: null, isjecak: null, broj: 5 }),
    stavka(8, { vrsta: 'spremljeno', autor: null, komentar: null, isjecak: null, broj: 12 })
  ] })) } });
  await idi(page, '#/obavijesti');
  await expect(page.locator(RETCI)).toHaveCount(8);
  await expect(page.locator(O + ' .obav-red__sto')).toHaveText([XSS, 'Odgovor na tvoj komentar od @ana', 'Novi odgovor od @ana',
    'Tvoj odgovor je prihvaćen', 'Materijal ti je spremila 1 osoba', 'Materijal su ti spremile 3 osobe',
    'Materijal ti je spremilo 5 osoba', 'Materijal ti je spremilo 12 osoba'].map((x) => (x === XSS ? 'Novi komentar od ' + XSS : x)));
  const prvi = page.locator(RETCI).first();
  await expect(prvi.locator('.obav-red__naslov')).toHaveText(XSS);
  await expect(prvi.locator('.obav-red__isjecak')).toHaveText(XSS);
  await expect(prvi.locator('small')).not.toHaveText('');
  await expect(page.locator(O + ' img, ' + O + ' script')).toHaveCount(0);
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  await expect(prvi).toHaveAttribute('href', '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator(RETCI).nth(2)).toHaveAttribute('href', '#/zajednica/' + st.sid + '/rasprava/' + TEMA);
  await expect(page.locator(RETCI).nth(4).locator('.obav-red__isjecak')).toHaveCount(0);
  // ništa novo → nema „viđeno"
  await expect(page.locator(O + ' .obav-red__novo')).toHaveCount(0);
  expect(pozivi(st, 'obavijesti_vidjene')).toBe(0);
  expect(st.errors).toEqual([]);
});

test('viđeno: `do` doslovno, zvono iz odgovora, „novo" ostaje do odlaska sa stranice', async ({ page }) => {
  let viden = false;
  const st = await pripremi(page, { rpc: {
    obavijesti_broj: broj(4),
    obavijesti_popis: popisRpc(() => ({ stavke: [stavka(1, { novo: !viden }), stavka(2)] })),
    obavijesti_vidjene: () => { viden = true; return { tijelo: { novih: 1 } }; }
  } });
  await expect(page.locator(BROJ)).toHaveText('4');
  await idi(page, '#/obavijesti');
  await expect(page.locator(BROJ)).toHaveText('1');
  expect(args(st, 'obavijesti_vidjene')).toEqual([{ p_do: DO }]);
  const novi = page.locator(RETCI).first().locator('.obav-red__novo');
  await expect(novi).toHaveText('novo');           // oznaka je riječ, ne samo boja
  await page.evaluate(() => setUiLang('hr', false));
  await expect(novi).toHaveText('novo');
  await idi(page, '#/about');
  await idi(page, '#/obavijesti');
  await expect(page.locator(RETCI)).toHaveCount(2);
  await expect(page.locator(O + ' .obav-red__novo')).toHaveCount(0);
  expect(pozivi(st, 'obavijesti_vidjene')).toBe(1);
  expect(st.errors).toEqual([]);
});

test('viđeno se ne javlja ako je korisnik otišao prije nego je popis stigao', async ({ page }) => {
  const z = zapor();
  let stiglo = false;
  const st = await pripremi(page, { rpc: { obavijesti_popis: async (a, s) => { await z.ceka; stiglo = true; return popisRpc(() => ({ stavke: [stavka(1, { novo: true })] }))(a, s); } } });
  await idi(page, '#/obavijesti');
  await expect(page.locator(O + ' .pocetna-kostur')).toHaveCount(3);
  await idi(page, '#/about');
  z.pusti();
  await expect.poll(() => stiglo).toBe(true);
  await page.waitForTimeout(300);
  expect(pozivi(st, 'obavijesti_vidjene')).toBe(0);
  expect(st.errors).toEqual([]);
});

test('„Prikaži još": odmak = primljeno, bez duplikata; viđeno samo za prvu stranicu', async ({ page }) => {
  const prva = Array.from({ length: 20 }, (_, i) => stavka(i + 1, { novo: true }));
  const st = await pripremi(page, { rpc: { obavijesti_popis: popisRpc((od) => (od === 0
    ? { stavke: prva, ima: true }
    : { stavke: [stavka(20), stavka(21), stavka(22)], ima: false })) } });
  await idi(page, '#/obavijesti');
  await expect(page.locator(RETCI)).toHaveCount(20);
  await page.locator(O + ' .obav-jos').click();
  await expect(page.locator(RETCI)).toHaveCount(22);
  await expect(page.locator(O + ' .obav-jos')).toHaveCount(0);
  expect(args(st, 'obavijesti_popis')).toEqual([{ p_offset: 0 }, { p_offset: 20 }]);
  expect(pozivi(st, 'obavijesti_vidjene')).toBe(1);
  await expect(page.locator(O + ' .obav-red__novo')).toHaveCount(20);
  expect(st.errors).toEqual([]);
});

test('stanja: kostur, greška s ponovnim pokušajem, prazno', async ({ page }) => {
  const z = zapor();
  let poziv = 0;
  const st = await pripremi(page, { rpc: { obavijesti_popis: async (a) => {
    if (++poziv === 1) { await z.ceka; return { status: 500, tijelo: { message: 'puklo' } }; }
    return { tijelo: { od: a.p_offset, ima: false, do: null, stavke: [] } };
  } } });
  await idi(page, '#/obavijesti');
  await expect(page.locator(O + ' .pocetna-kostur')).toHaveCount(3);
  z.pusti();
  await page.locator(O + ' .mreza-poruka .cta-button.primary').click();
  await expect(page.locator(O + ' .mreza-poruka h2')).toHaveText('Još nema obavijesti');
  expect(pozivi(st, 'obavijesti_vidjene')).toBe(0);
  expect(st.errors).toEqual([]);
});

test('hladan dolazak na adresu: prijavljeni ne vidi poziv na prijavu', async ({ page }) => {
  // bilježi se od prvog kadra: i trenutni bljesak poziva je pad, a konačno stanje ga ne bi pokazalo
  await page.addInitScript(() => {
    window.__poziv = 0;
    new MutationObserver(() => { if (document.querySelector('.obav-prijava')) window.__poziv++; }).observe(document, { childList: true, subtree: true });
  });
  const st = await pripremi(page, { hladno: () => '#/obavijesti', rpc: { obavijesti_popis: popisRpc(() => ({ stavke: [stavka(1)] })) } });
  await expect(page.locator(RETCI)).toHaveCount(1);
  expect(await page.evaluate(() => window.__poziv)).toBe(0);
  expect(st.errors).toEqual([]);
});

test('hladan dolazak gosta pa prva prijava na istoj stranici: popis stiže bez osvježavanja', async ({ page }) => {
  const st = await pripremi(page, { gost: true, hladno: () => '#/obavijesti', rpc: { obavijesti_popis: popisRpc(() => ({ stavke: [stavka(1)] })) } });
  await expect(page.locator(O + ' .obav-prijava')).toBeVisible();
  await page.route('**/auth/v1/token**', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }));
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'x' }));
  await expect(page.locator(RETCI)).toHaveCount(1);
  expect(st.errors).toEqual([]);
});

test('tipkovnica: fokus poslije „Prikaži još" ide na prvi novi redak, a poslije greške na ponovni pokušaj', async ({ page }) => {
  let puklo = true;
  const st = await pripremi(page, { rpc: { obavijesti_popis: (a, s) => {
    if (a.p_offset === 0) return popisRpc(() => ({ stavke: Array.from({ length: 20 }, (_, i) => stavka(i + 1)), ima: true }))(a, s);
    if (puklo) { puklo = false; return { status: 500, tijelo: { message: 'puklo' } }; }
    return popisRpc(() => ({ stavke: [stavka(21), stavka(22)] }))(a, s);
  } } });
  await idi(page, '#/obavijesti');
  await page.locator(O + ' .obav-jos').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator(O + ' .mreza-poruka .cta-button.primary')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator(RETCI)).toHaveCount(22);
  await expect(page.locator(RETCI).nth(20)).toBeFocused();
  expect(st.errors).toEqual([]);
});

test('zvono ne drži broj kojeg na popisu nema (povučeno ili viđeno drugdje)', async ({ page }) => {
  let novih = 1;
  const st = await pripremi(page, { rpc: { obavijesti_broj: () => ({ tijelo: { novih } }) } });
  await expect(page.locator(BROJ)).toHaveText('1');
  novih = 0;
  await idi(page, '#/obavijesti');
  await expect(page.locator(BROJ)).toBeHidden();
  expect(st.errors).toEqual([]);
});

test('promjena računa na stranici: tuđi retci nestaju, zakašnjeli popis se ne crta; gost dobiva poziv', async ({ page }) => {
  const z = zapor();
  let poziv = 0, stiglo = false;
  const st = await pripremi(page, { rpc: { obavijesti_popis: async (a, s) => {
    const r = ++poziv;
    if (r === 1) return popisRpc(() => ({ stavke: [stavka(1, { naslov: 'STARI-1' })], ima: true }))(a, s);
    if (r === 2) { await z.ceka; stiglo = true; return popisRpc(() => ({ stavke: [stavka(2, { naslov: 'STARI-2' })] }))(a, s); }
    return popisRpc(() => ({ stavke: [stavka(3, { naslov: 'NOVI' })] }))(a, s);
  } } });
  await idi(page, '#/obavijesti');
  await expect(page.locator(RETCI)).toHaveCount(1);
  await page.locator(O + ' .obav-jos').click();
  await expect.poll(() => poziv).toBe(2);
  await drugiRacun(page);
  await expect(page.locator(O + ' .obav-red__naslov')).toHaveText(['NOVI']);
  z.pusti();
  await expect.poll(() => stiglo).toBe(true);
  await page.waitForTimeout(300);
  await expect(page.locator(O + ' .obav-red__naslov')).toHaveText(['NOVI']);
  await odjavi(page);
  await expect(page.locator(O + ' .obav-prijava')).toBeVisible();
  await expect(page.locator(RETCI)).toHaveCount(0);
  // gost se prijavi na istoj stranici
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'drugi@primjer.hr', password: 'x' }));
  await expect(page.locator(O + ' .obav-red__naslov')).toHaveText(['NOVI']);
  expect(st.errors).toEqual([]);
});

test('blokiranje: popis se baca i čita iznova, brojka se pita odmah', async ({ page }) => {
  let blokiran = false;
  const st = await pripremi(page, { rpc: {
    obavijesti_broj: () => ({ tijelo: { novih: blokiran ? 1 : 2 } }),
    obavijesti_popis: popisRpc(() => ({ stavke: blokiran ? [] : [stavka(1)] }))
  } });
  await idi(page, '#/obavijesti');
  await expect(page.locator(RETCI)).toHaveCount(1);
  await expect(page.locator(BROJ)).toHaveText('2');
  const javi = (blok) => page.evaluate((b) => document.dispatchEvent(new CustomEvent('sokrat:mreza-odnos', { detail: { blok: b } })), blok);
  await expect.poll(() => pozivi(st, 'obavijesti_broj')).toBe(2);   // prijava + popis bez novih uz zvono s brojem
  await javi(false);
  await page.waitForTimeout(200);
  expect([pozivi(st, 'obavijesti_broj'), pozivi(st, 'obavijesti_popis')]).toEqual([2, 1]);
  blokiran = true;
  await javi(true);
  await expect(page.locator(RETCI)).toHaveCount(0);
  await expect(page.locator(BROJ)).toHaveText('1');
  expect(st.errors).toEqual([]);
});

const komentari = () => Array.from({ length: 30 }, (_, i) => kom('55555555-5555-4555-8555-' + String(i).padStart(12, '0')))
  .concat([kom(KOM, { tekst: 'Traženi komentar' })]);
const trazeni = (page) => page.locator('#zajednicaRoot [data-komentar="' + KOM + '"]');
const uociSkrolanje = (page) => page.evaluate(() => {
  window.__skrol = [];
  const izvorni = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (o) {
    if (this.hasAttribute('data-komentar')) window.__skrol.push(o && o.behavior);
    return izvorni.call(this, o);
  };
});

for (const cilj of ['objava', 'rasprava']) {
  test('dodir: ' + cilj + ' s komentarom — na ekran i istaknut, jednom; „Natrag" na obavijesti', async ({ page }) => {
    const st = await pripremi(page, {
      komentari: komentari(), tema: { komentari: komentari() },
      rpc: { obavijesti_popis: popisRpc(() => ({ stavke: [stavka(1, cilj === 'rasprava' ? { cilj, cilj_id: TEMA } : {})] })) }
    });
    await idi(page, '#/obavijesti');
    await uociSkrolanje(page);
    await page.locator(RETCI).click();
    await expect(page).toHaveURL(cilj === 'objava' ? new RegExp(ID + '$') : new RegExp('rasprava/' + TEMA + '$'));
    await expect(trazeni(page)).toHaveClass(/obav-istakni/);
    await expect(trazeni(page)).toBeInViewport();
    await page.evaluate(() => SokratMreza.osvjezi());   // precrtavanje ne skrola drugi put
    await expect(trazeni(page)).toHaveClass(/obav-istakni/);
    await expect(trazeni(page)).not.toHaveClass(/obav-istakni/, { timeout: 6000 });
    expect(await page.evaluate(() => window.__skrol)).toEqual(['smooth']);
    await page.locator('#pathbarBack').click();
    await expect(page.locator(O)).toHaveClass(/active/);
    await expect(page.locator(RETCI)).toHaveCount(1);
    expect(st.errors).toEqual([]);
  });
}

test('dodir: smanjeno kretanje skrola bez animacije', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const st = await pripremi(page, { komentari: komentari(), rpc: { obavijesti_popis: popisRpc(() => ({ stavke: [stavka(1)] })) } });
  await idi(page, '#/obavijesti');
  await uociSkrolanje(page);
  await page.locator(RETCI).click();
  await expect(trazeni(page)).toBeInViewport();
  expect(await page.evaluate(() => window.__skrol)).toEqual(['instant']);
  expect(await trazeni(page).locator('> .mreza-kom__tijelo').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
  expect(st.errors).toEqual([]);
});

test('dodir: korisnik otišao pa se vratio — nema naknadnog skoka; obrisan komentar ne ruši ništa', async ({ page }) => {
  const z = zapor();
  let poziv = 0;
  const st = await pripremi(page, { rpc: {
    komentari_citaj: async () => { if (++poziv === 1) await z.ceka; return { tijelo: { objava: ID, komentari: poziv === 99 ? [] : komentari() } }; },
    obavijesti_popis: popisRpc(() => ({ stavke: [stavka(1), stavka(2, { komentar: '12121212-1212-4212-8212-121212121212' })] }))
  } });
  await idi(page, '#/obavijesti');
  await uociSkrolanje(page);
  await page.locator(RETCI).first().click();
  await expect.poll(() => poziv).toBe(1);
  await idi(page, '#/about');
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  z.pusti();
  await expect(trazeni(page)).toHaveCount(1);
  await page.waitForTimeout(400);
  await expect(trazeni(page)).not.toHaveClass(/obav-istakni/);
  expect(await page.evaluate(() => window.__skrol)).toEqual([]);
  // komentar kojeg više nema
  await idi(page, '#/obavijesti');
  await page.locator(RETCI).nth(1).click();
  await expect(page.locator('#zajednicaRoot .mreza-kom__stavka')).toHaveCount(31);
  await page.waitForTimeout(400);
  await expect(page.locator('#zajednicaRoot .obav-istakni')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

/** Ništa izvan ekrana i nijedna meta ispod 44 px. */
async function stane(page, sirina) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(sirina);
  const male = await page.evaluate(() => Array.from(document.querySelectorAll('#topbarBell, #obavijestiRoot a, #obavijestiRoot button'))
    .filter((e) => e.getClientRects().length).map((e) => ({ c: e.id || e.className, r: e.getBoundingClientRect() }))
    .filter((x) => x.r.height < 43.5 || x.r.width < 43.5 || x.r.left < -0.5 || x.r.right > window.innerWidth + 0.5).map((x) => x.c));
  expect(male).toEqual([]);
}

for (const tema of ['light', 'dark']) {
  test('320 px i 390×844 (' + tema + '): stane, mete 44 px; snimke', async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: tema });
    let prazno = false;
    const st = await pripremi(page, { rpc: {
      obavijesti_broj: broj(120),
      obavijesti_popis: popisRpc(() => ({ ima: !prazno, stavke: prazno ? [] : [
        stavka(1, { novo: true, naslov: 'Vrlodugačkinaslovbezrazmakakojimoraseprelomiti'.repeat(2), isjecak: 'Odlično objašnjeno, samo bih dodao primjer za treći slučaj jer je na ispitu bio.' }),
        stavka(2, { novo: true, vrsta: 'prihvacen', cilj: 'rasprava', cilj_id: TEMA, naslov: 'Kako se računa elastičnost?' }),
        stavka(3, { vrsta: 'spremljeno', autor: null, komentar: null, isjecak: null, broj: 3, naslov: 'Skripta za kolokvij' }),
        stavka(4, { vrsta: 'odgovor', autor: 'maximilijan_horvat_2', naslov: 'Makroekonomija, 2. poglavlje' })
      ] })),
      obavijesti_vidjene: broj(3)
    } });
    await page.setViewportSize({ width: 320, height: 568 });
    await idi(page, '#/pocetna');
    await expect(page.locator(BROJ)).toHaveText('99+');
    await stane(page, 320);
    await idi(page, '#/obavijesti');
    await expect(page.locator(RETCI)).toHaveCount(4);
    await stane(page, 320);
    // 768 px: natpisi uz dva odredišta + dug nadimak + zvono
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.evaluate(() => { document.getElementById('authNavLabel').textContent = 'maximilijan_horvat_20'; });
    await stane(page, 768);
    await page.setViewportSize({ width: 390, height: 844 });
    const snimka = (ime) => page.screenshot({ path: testInfo.outputPath('m7-' + tema + '-' + ime + '.png') });
    await page.addStyleTag({ content: '#toast { display: none !important; }' });
    await idi(page, '#/pocetna');
    await page.evaluate((u) => SokratObavijesti.postavi(3, u), uid);
    await expect(page.locator(BROJ)).toHaveText('3');
    await snimka('zvono');
    await idi(page, '#/obavijesti');
    await expect(page.locator(RETCI)).toHaveCount(4);
    await snimka('popis');
    prazno = true;
    await idi(page, '#/about');
    await idi(page, '#/obavijesti');
    await expect(page.locator(O + ' .mreza-poruka h2')).toBeVisible();
    await snimka('prazno');
    expect(st.errors).toEqual([]);
  });
}
