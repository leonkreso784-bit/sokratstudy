// MREŽA M5: „Prati predmet", „Prati" na profilu, blokiranje, tok „Pratim" i vlastiti popis.
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU: lažni Supabase iz `helpers/mreza-lazni.js`.
const { test, expect } = require('@playwright/test');
const { ID, XSS, KORISNIK, kom, pripremi, args, idi } = require('./helpers/mreza-lazni');

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'iPhone-SE-375', 'spec ne ovisi o širini projekta — vrti se jednom');
});

const Z = '#zajednica-page', P = '#korisnik-page', C = '#pocetna-page';
const gumbPredmet = (page) => page.locator(Z + ' .mreza-prati__gumb');
const gumbOsoba = (page) => page.locator(P + ' .mreza-prati__gumb');
const gumbBlok = (page) => page.locator(P + ' .mreza-prati__blok');
const potvrdi = (page) => page.locator('#confirmDialog').getByRole('button', { name: 'Blokiraj', exact: true });
const zapor = () => { let pusti; const ceka = new Promise((ok) => { pusti = ok; }); return { ceka, pusti }; };
const odjavi = (page) => page.evaluate(() => SokratAuth.getClient().auth.signOut({ scope: 'local' }));

const objava = (sid) => ({ id: ID, predmet: sid, naslov: 'Anina skripta', autor: 'ana', verzija: 1, moja: false, brojke: {},
  objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', korisno: 0 });
/** Baza koja pamti blokadu; oblik blokiranog profila je onaj iz `profil_javni` (m3-korisnost.sql). */
function svijet(dodatno) {
  const b = { blokiran: false, pratim: false };
  const rpc = Object.assign({
    profil_javni: (a, st) => ({ tijelo: b.blokiran
      ? { nadimak: a.p_handle, privatan: false, moj: false, blokiran: true, ukupno: 0, korisno: 0, od: 0, objave: [] }
      : { nadimak: a.p_handle, privatan: false, moj: false, vidljivost: null, ime: 'Ana', opis: 'Opis profila', ukupno: 1, korisno: 0, objave: [objava(st.sid)] } }),
    profil_odnos: (a) => ({ tijelo: { nadimak: a.p_handle, moj: false, pratim: b.pratim, blokiran: b.blokiran, moze_pratiti: !b.blokiran } }),
    blokiraj: (a) => { b.blokiran = a.p_blokiraj; if (a.p_blokiraj) b.pratim = false; return { tijelo: { nadimak: a.p_handle, blokiran: a.p_blokiraj } }; }
  }, dodatno);
  return { b, rpc };
}

test('gost: „Prati predmet" i „Prati" otvaraju prijavu; bez blokiranja, bez taba „Pratim", bez ijednog M5 poziva', async ({ page }) => {
  const st = await pripremi(page, { gost: true });
  await idi(page, '#/zajednica/' + st.sid);
  await gumbPredmet(page).click();
  await expect(page.locator('#authModal')).toHaveAttribute('aria-hidden', 'false');
  expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem('sokrat-povratak')).h)).toBe('#/zajednica/' + st.sid);
  await page.keyboard.press('Escape');
  // odustao: kasnija Google prijava s druge stranice ne smije skočiti ovamo
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('sokrat-povratak'))).toBeNull();
  await idi(page, '#/u/ana');
  await expect(gumbOsoba(page)).toHaveText('Prati');
  await expect(gumbBlok(page)).toHaveCount(0);
  await idi(page, '#/pocetna');
  await expect(page.locator(C + ' [data-prikaz]')).toHaveCount(3);
  await expect(page.locator(C + ' [data-prikaz="pratim"]')).toHaveCount(0);
  expect(st.pozivi.filter((p) => /pracenje|prati|blokiraj|profil_odnos/.test(p.ime))).toEqual([]);
  expect(st.errors).toEqual([]);
});

test('predmet: praćenje i prekid; dvostruki dodir šalje jedan poziv', async ({ page }) => {
  let z = zapor();
  const st = await pripremi(page, { rpc: { prati_predmet: async (a) => { await z.ceka; return { tijelo: { predmet: a.p_subject, pratim: a.p_prati } }; } } });
  await idi(page, '#/zajednica/' + st.sid);
  await expect(gumbPredmet(page)).toHaveText('Prati predmet');
  await expect(gumbPredmet(page)).not.toHaveAttribute('aria-busy', 'true');
  await gumbPredmet(page).evaluate((b) => b.click());
  await gumbPredmet(page).evaluate((b) => b.click());
  await expect(gumbPredmet(page)).toHaveAttribute('aria-disabled', 'true');
  z.pusti();
  await expect(gumbPredmet(page)).toHaveText('Pratiš');
  await expect(gumbPredmet(page)).toHaveAttribute('aria-pressed', 'true');
  expect(args(st, 'prati_predmet')).toEqual([{ p_subject: st.sid, p_prati: true }]);
  await gumbPredmet(page).click();
  await expect(gumbPredmet(page)).toHaveText('Prati predmet');
  expect(args(st, 'prati_predmet')).toHaveLength(2);
  expect(st.errors).toEqual([]);
});

test('predmet: greška baze ostavlja stanje i kaže zašto; neuspio dohvat nudi ponovni pokušaj', async ({ page }) => {
  let dohvata = 0, poziva = 0;
  const st = await pripremi(page, { rpc: {
    moje_pracenje: (a, s) => (++dohvata === 1 ? { status: 500, tijelo: { message: 'puklo' } } : { tijelo: { predmeti: [s.sid], osobe: [], blokirani: [] } }),
    prati_predmet: () => (++poziva === 1 ? { status: 500, tijelo: { code: '53400', message: 'odnos_prebrzo: pričekaj trenutak' } } : { status: 500, tijelo: { message: 'puklo' } })
  } });
  await idi(page, '#/zajednica/' + st.sid);
  await page.locator(Z + ' .mreza-prati__ponovi').click();
  await expect(gumbPredmet(page)).toHaveText('Pratiš');
  await gumbPredmet(page).click();
  await expect(page.locator(Z + ' .mreza-prati__greska')).toHaveText('Pričekaj trenutak pa pokušaj ponovno.');
  await expect(gumbPredmet(page)).toHaveText('Pratiš');
  await gumbPredmet(page).click();
  await expect.poll(() => poziva).toBe(2);
  await expect(page.locator(Z + ' .mreza-prati__greska')).toBeVisible();
  await expect(page.locator(Z + ' .mreza-prati__greska')).not.toHaveText('Pričekaj trenutak pa pokušaj ponovno.');
  await expect(gumbPredmet(page)).toHaveText('Pratiš');
  expect(st.errors).toEqual([]);
});

/** Drugi račun na istom uređaju (odjava pa prijava lozinkom; GoTrue je lažni). */
async function drugiRacun(page) {
  await page.route('**/auth/v1/token**', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r2',
      user: Object.assign({}, KORISNIK, { id: '00000000-0000-4000-8000-00000000beef', email: 'drugi@primjer.hr' }) }) }));
  await odjavi(page);
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'drugi@primjer.hr', password: 'x' }));
  await page.waitForFunction(() => !!SokratAuth.getUser() && SokratAuth.getUser().email === 'drugi@primjer.hr');
}

test('predmet: promjena računa usred poziva — zakašnjeli odgovor starog računa se ne crta', async ({ page }) => {
  const z = zapor();
  let gotovo = false;
  const st = await pripremi(page, { rpc: { prati_predmet: async (a) => { await z.ceka; gotovo = true; return { tijelo: { predmet: a.p_subject, pratim: true } }; } } });
  await idi(page, '#/zajednica/' + st.sid);
  await expect(gumbPredmet(page)).not.toHaveAttribute('aria-busy', 'true');
  await gumbPredmet(page).click();
  await drugiRacun(page);
  await expect(gumbPredmet(page)).not.toHaveAttribute('aria-busy', 'true');
  await expect(gumbPredmet(page)).not.toHaveAttribute('aria-disabled', 'true');
  // bilježi SVAKI oblik gumba od sada: trenutni bljesak tuđeg „Pratiš" također je pad
  await page.evaluate(() => {
    window.__vidjeno = [];
    new MutationObserver(() => document.querySelectorAll('#zajednicaRoot .mreza-prati__gumb').forEach((b) => window.__vidjeno.push(b.textContent)))
      .observe(document.getElementById('zajednicaRoot'), { childList: true, subtree: true });
  });
  z.pusti();
  await expect.poll(() => gotovo).toBe(true);
  await page.waitForTimeout(300);
  await page.evaluate(() => SokratMreza.osvjezi());
  expect(await page.evaluate(() => window.__vidjeno.filter((x) => x === 'Pratiš'))).toEqual([]);
  await expect(gumbPredmet(page)).toHaveText('Prati predmet');
  await expect(gumbPredmet(page)).toHaveAttribute('aria-pressed', 'false');
  expect(st.errors).toEqual([]);
});

test('profil: praćenje osobe (jedan poziv na dvostruki dodir); `moze_pratiti: false` nema gumba ni objašnjenja', async ({ page }) => {
  const z = zapor();
  const { rpc } = svijet({ prati_osobu: async (a) => { await z.ceka; return { tijelo: { nadimak: a.p_handle, pratim: a.p_prati } }; } });
  rpc.profil_odnos = (a) => ({ tijelo: { nadimak: a.p_handle, moj: false, pratim: false, blokiran: false, moze_pratiti: a.p_handle === 'ana' } });
  const st = await pripremi(page, { rpc });
  await idi(page, '#/u/ana');
  await gumbOsoba(page).evaluate((b) => b.click());
  await gumbOsoba(page).evaluate((b) => b.click());
  z.pusti();
  await expect(gumbOsoba(page)).toHaveText('Pratiš');
  expect(args(st, 'prati_osobu')).toEqual([{ p_handle: 'ana', p_prati: true }]);
  await idi(page, '#/u/brucos');
  await expect(gumbBlok(page)).toBeVisible();
  await expect(gumbOsoba(page)).toHaveCount(0);
  await expect(page.locator(P + ' .mreza-status')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('profil: `pracenje_nedostupno` kaže da nije dostupno i pita bazu iznova', async ({ page }) => {
  let pao = false;
  const st = await pripremi(page, { rpc: {
    profil_odnos: (a) => ({ tijelo: { nadimak: a.p_handle, moj: false, pratim: false, blokiran: false, moze_pratiti: !pao } }),
    prati_osobu: () => { pao = true; return { status: 403, tijelo: { code: '42501', message: 'pracenje_nedostupno' } }; }
  } });
  await idi(page, '#/u/ana');
  await gumbOsoba(page).click();
  await expect(page.locator(P + ' .mreza-prati__greska')).toHaveText('Praćenje nije dostupno.');
  await expect(gumbOsoba(page)).toHaveCount(0);
  expect(args(st, 'profil_odnos')).toHaveLength(2);
});

test('blokiranje: potvrda, odustajanje ne šalje; blokiran profil bez objava; odblokiranje ih vraća', async ({ page }) => {
  const { rpc } = svijet();
  const st = await pripremi(page, { rpc });
  await idi(page, '#/u/ana');
  await expect(page.locator(P + ' a.lesson-card')).toHaveCount(1);
  await gumbBlok(page).click();
  await expect(page.locator('#confirmDialog')).toContainText('Prestaješ pratiti taj profil');
  await page.locator('#confirmDialog').getByRole('button', { name: /Odustani/ }).click();
  expect(args(st, 'blokiraj')).toEqual([]);
  await gumbBlok(page).click();
  await potvrdi(page).click();
  await expect(page.locator(P + ' .mreza-prati__blokiran')).toBeVisible();
  await expect(page.locator(P + ' a.lesson-card')).toHaveCount(0);
  await expect(page.locator(P)).not.toContainText('Opis profila');
  await expect(page.locator(P)).not.toContainText('Još nema javnih objava');
  expect(args(st, 'blokiraj')).toEqual([{ p_handle: 'ana', p_blokiraj: true }]);
  await page.locator(P + ' .mreza-prati__odblokiraj').click();
  await expect(page.locator(P + ' a.lesson-card')).toHaveCount(1);
  await expect(gumbOsoba(page)).toHaveText('Prati');
  expect(args(st, 'blokiraj')[1]).toEqual({ p_handle: 'ana', p_blokiraj: false });
  expect(st.errors).toEqual([]);
});

test('blokiran profil: dok odnos ne stigne i kad dohvat padne, nema ni praznog zbroja ni „nema objava"', async ({ page }) => {
  const { rpc, b } = svijet({ profil_odnos: () => ({ status: 500, tijelo: { message: 'puklo' } }) });
  b.blokiran = true;
  const st = await pripremi(page, { rpc });
  await idi(page, '#/u/ana');
  await expect(page.locator(P + ' .mreza-prati__ponovi')).toBeVisible();
  await expect(page.locator(P + ' .mreza-profil-zbroj')).toHaveCount(0);
  await expect(page.locator(P)).not.toContainText('Još nema javnih objava');
  expect(st.errors).toEqual([]);
});

test('praćen profil koji je postao privatan i dalje se može prestati pratiti', async ({ page }) => {
  const st = await pripremi(page, { rpc: {
    profil_javni: (a) => ({ tijelo: { nadimak: a.p_handle, privatan: true, moj: false } }),
    profil_odnos: (a) => ({ tijelo: { nadimak: a.p_handle, moj: false, pratim: true, blokiran: false, moze_pratiti: false } }),
    prati_osobu: (a) => ({ tijelo: { nadimak: a.p_handle, pratim: a.p_prati } })
  } });
  await idi(page, '#/u/ana');
  await expect(gumbOsoba(page)).toHaveText('Pratiš');
  await gumbOsoba(page).click();
  await expect(gumbOsoba(page)).toHaveCount(0);
  expect(args(st, 'prati_osobu')).toEqual([{ p_handle: 'ana', p_prati: false }]);
  expect(st.errors).toEqual([]);
});

test('blokiranje: greška baze ostavlja profil kakav je bio', async ({ page }) => {
  const { rpc } = svijet({ blokiraj: () => ({ status: 500, tijelo: { message: 'puklo' } }) });
  const st = await pripremi(page, { rpc });
  await idi(page, '#/u/ana');
  await gumbBlok(page).click();
  await potvrdi(page).click();
  await expect(page.locator(P + ' .mreza-prati__greska')).toBeVisible();
  await expect(page.locator(P + ' a.lesson-card')).toHaveCount(1);
  await expect(page.locator(P + ' .mreza-prati__blokiran')).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('blokiranje: promjena računa dok stoji potvrda ne šalje ništa', async ({ page }) => {
  const { rpc } = svijet();
  const st = await pripremi(page, { rpc });
  await idi(page, '#/u/ana');
  await gumbBlok(page).click();
  await expect(potvrdi(page)).toBeVisible();
  await odjavi(page);
  await expect(potvrdi(page)).toBeHidden();          // potvrda nosi nadimak: nestaje s računom
  await page.evaluate(() => document.querySelector('#confirmDialog .sokrat-confirm__ok').click());   // i zakašnjeli dodir ne šalje ništa
  await page.waitForTimeout(300);
  expect(args(st, 'blokiraj')).toEqual([]);
  await expect(gumbBlok(page)).toHaveCount(0);
  expect(st.errors).toEqual([]);
});

test('komentar `skriven` se ne zove uklonjenim; odgovor ispod njega ostaje', async ({ page }) => {
  const st = await pripremi(page, { komentari: [
    kom('c1', { stanje: 'skriven', autor: null, tekst: null }), kom('c2', { roditelj: 'c1', autor: 'marko', tekst: 'Odgovor ispod' })] });
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  const c1 = page.locator(Z + ' [data-komentar="c1"]');
  await expect(c1).toContainText('Skriven komentar s blokiranog profila.');
  await expect(c1).not.toContainText(/uklonj/i);
  await expect(c1.locator('[data-komentar="c2"]')).toContainText('Odgovor ispod');
  expect(st.errors).toEqual([]);
});

test('poslije blokiranja već učitani komentari ne stoje dok stiže novi dohvat', async ({ page }) => {
  const z = zapor();
  const { rpc, b } = svijet();
  rpc.komentari_citaj = async () => {
    if (b.blokiran) await z.ceka;
    return { tijelo: { objava: ID, komentari: b.blokiran ? [] : [kom('c1', { tekst: 'ANIN_TEKST' })] } };
  };
  const st = await pripremi(page, { rpc });
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator(Z)).toContainText('ANIN_TEKST');
  await idi(page, '#/u/ana');
  await gumbBlok(page).click();
  await potvrdi(page).click();
  await expect(page.locator(P + ' .mreza-prati__blokiran')).toBeVisible();
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator(Z + ' .mreza-kom')).toBeVisible();
  await expect(page.locator(Z)).not.toContainText('ANIN_TEKST');
  z.pusti();
  expect(st.errors).toEqual([]);
});

test('Početna „Pratim": p_prikaz, „ne pratiš ništa" s putem do predmeta, „nema novoga" kad pratiš', async ({ page }) => {
  let predmeti = [];
  const st = await pripremi(page, { rpc: { moje_pracenje: () => ({ tijelo: { predmeti, osobe: [], blokirani: [] } }) } });
  await idi(page, '#/pocetna');
  await page.locator(C + ' [data-prikaz="pratim"]').click();
  await expect(page.locator(C + ' .mreza-poruka h2')).toHaveText('Još ništa ne pratiš');
  expect(args(st, 'pocetna_popis').slice(-1)[0]).toMatchObject({ p_prikaz: 'pratim', p_predmeti: null, p_offset: 0 });
  await page.locator(C + ' .pocetna-predmeti').click();
  await expect(page).toHaveURL(/#\/zajednica$/);
  predmeti = [st.sid];
  await idi(page, '#/pocetna');
  await expect(page.locator(C + ' .mreza-poruka h2')).toHaveText('Nema novoga od onoga što pratiš');
  await expect(page.locator(C + ' .pocetna-predmeti')).toHaveCount(0);
  await odjavi(page);
  await expect(page.locator(C + ' [data-prikaz="pratim"]')).toHaveCount(0);
  await expect(page.locator(C + ' [data-prikaz="za_tebe"]')).toHaveAttribute('aria-pressed', 'true');
  expect(st.errors).toEqual([]);
});

const popis = (sid) => ({ predmeti: [sid], osobe: [{ nadimak: 'ana', privatan: false }, { nadimak: 'skrivena', privatan: true }], blokirani: ['gnjavator', XSS] });

test('vlastiti popis: predmeti, osobe (napomena za privatan profil), blokirani; prekid i odblokiranje', async ({ page }) => {
  const z = zapor();
  const st = await pripremi(page, { rpc: {
    moje_pracenje: (a, s) => ({ tijelo: popis(s.sid) }),
    prati_osobu: async (a) => { await z.ceka; return { tijelo: { nadimak: a.p_handle, pratim: false } }; }
  } });
  await page.evaluate(() => navigateTo('profile'));
  const k = page.locator('#profilePracenje');
  await expect(k.locator('.mreza-pratim__red')).toHaveCount(5);
  const red = (tekst) => k.locator('.mreza-pratim__red', { hasText: tekst });
  await expect(red('@skrivena')).toContainText('Profil je sada privatan');
  await expect(red('@ana')).not.toContainText('privatan');
  await expect(k).toContainText('<img src=x');
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  await expect(k.locator('img')).toHaveCount(0);
  await red('@ana').locator('button').evaluate((b) => b.click());
  await red('@ana').locator('button').evaluate((b) => b.click());
  z.pusti();
  await expect(red('@ana')).toHaveCount(0);
  expect(args(st, 'prati_osobu')).toEqual([{ p_handle: 'ana', p_prati: false }]);
  await red('@gnjavator').locator('button').click();
  await expect(red('@gnjavator')).toHaveCount(0);
  expect(args(st, 'blokiraj')).toEqual([{ p_handle: 'gnjavator', p_blokiraj: false }]);
  await k.locator('.mreza-pratim').first().locator('button').first().click();
  await expect.poll(() => args(st, 'prati_predmet')).toEqual([{ p_subject: st.sid, p_prati: false }]);
  expect(st.errors).toEqual([]);
});

test('vlastiti popis: greška ostavlja red; neuspio dohvat nudi ponovni pokušaj', async ({ page }) => {
  let puklo = true;   // profil se zna precrtati dvaput, pa pad traje do klika, ne „prvi poziv"
  const st = await pripremi(page, { rpc: {
    moje_pracenje: (a, s) => (puklo ? { status: 500, tijelo: { message: 'puklo' } } : { tijelo: popis(s.sid) }),
    blokiraj: () => ({ status: 500, tijelo: { code: '53400', message: 'odnos_prebrzo: pričekaj trenutak' } })
  } });
  await page.evaluate(() => navigateTo('profile'));
  const k = page.locator('#profilePracenje');
  await expect(k.locator('.mreza-pratim__ponovi')).toBeVisible();
  puklo = false;
  await k.locator('.mreza-pratim__ponovi').click();
  await k.locator('.mreza-pratim__red', { hasText: '@gnjavator' }).locator('button').click();
  await expect(k.locator('.mreza-pratim__greska')).toHaveText('Pričekaj trenutak pa pokušaj ponovno.');
  await expect(k.locator('.mreza-pratim__red', { hasText: '@gnjavator' })).toHaveCount(1);
  expect(st.errors).toEqual([]);
});

test('povratak s Googlea vraća gosta na stranicu s koje je krenuo', async ({ page }) => {
  const st = await pripremi(page, { gost: true });
  await page.route('**/auth/v1/token**', (route) => route.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, refresh_token: 'r', user: KORISNIK }) }));
  await page.evaluate((s) => sessionStorage.setItem('sokrat-povratak', JSON.stringify({ h: '#/zajednica/' + s, t: Date.now() })), st.sid);
  await page.goto('/?povratak#id_token=proba');
  await expect(page).toHaveURL(new RegExp('#/zajednica/' + st.sid + '$'));
  expect(await page.evaluate(() => sessionStorage.getItem('sokrat-povratak'))).toBeNull();
});

test('320 px, obje teme: mete najmanje 44 px i bez vodoravnog pomaka', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const st = await pripremi(page, { rpc: { moje_pracenje: (a, s) => ({ tijelo: popis(s.sid) }) } });
  const mjeri = (korijen) => page.evaluate((k) => {
    const meta = Array.from(document.querySelectorAll(k)).filter((e) => e.offsetParent);
    return { broj: meta.length, male: meta.filter((e) => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 43.5; }).map((e) => e.textContent),
      pomak: document.documentElement.scrollWidth - window.innerWidth };
  }, korijen);
  for (const tema of ['academic', 'carbon']) {
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), tema);
    await idi(page, '#/zajednica/' + st.sid);
    await expect(gumbPredmet(page)).toBeVisible();
    expect(await mjeri('.mreza-prati button')).toEqual({ broj: 1, male: [], pomak: 0 });
    await idi(page, '#/u/ana');
    await expect(gumbBlok(page)).toBeVisible();
    expect(await mjeri('.mreza-prati button')).toEqual({ broj: 2, male: [], pomak: 0 });
    await idi(page, '#/pocetna');
    await expect(page.locator(C + ' [data-prikaz="pratim"]')).toBeVisible();
    expect(await mjeri('.pocetna-prekidac button')).toEqual({ broj: 4, male: [], pomak: 0 });
    await page.evaluate(() => navigateTo('profile'));
    await expect(page.locator('#profilePracenje .mreza-pratim__red')).toHaveCount(5);
    expect(await mjeri('#profilePracenje button, #profilePracenje a')).toEqual({ broj: 10, male: [], pomak: 0 });
  }
});
