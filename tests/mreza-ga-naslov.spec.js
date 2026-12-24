// Privatnost: GA4 uz pristanak šalje naslov stranice (`page_title`), pa naslov objave/rasprave i nadimak
// autora ne smiju ni u `document.title` ni u ijedan zahtjev prema Googleu. Lažni Supabase: `helpers/mreza-lazni.js`.
//
// ⚠️ Učita se PRAVI gtag.js (inače se `page_view` ne bi imao tko poslati), ali sve ostalo prema Googleu se hvata
// ovdje i odgovara lokalno s 204 — u GA ne stiže ništa.
const { test, expect } = require('@playwright/test');
const { ID, TEMA, pripremi, idi } = require('./helpers/mreza-lazni');

const NASLOV = 'TAJNI_NASLOV_42';
const NADIMAK = 'tajni_nadimak_42';
const GOOGLE = /^https:\/\/([^/]+\.)?(google-analytics\.com|analytics\.google\.com|googletagmanager\.com|doubleclick\.net|google\.com|google\.hr|googleadservices\.com|googlesyndication\.com)\//;

const STRANICE = [
  { ime: 'objava', hash: (sid) => '#/zajednica/' + sid + '/' + ID, natpis: 'h1' },
  { ime: 'rasprava', hash: (sid) => '#/zajednica/' + sid + '/rasprava/' + TEMA, natpis: '.mreza-clanak' }
];

async function postavi(page) {
  const zahtjevi = [];
  await page.context().route(GOOGLE, (route) => {
    const r = route.request();
    if (r.url().startsWith('https://www.googletagmanager.com/gtag/js')) return route.continue();
    zahtjevi.push(r.url() + '\n' + (r.postData() || ''));
    return route.fulfill({ status: 204, body: '' });
  });
  const st = await pripremi(page, {
    gost: true,
    tema: { naslov: NASLOV, autor: NADIMAK },
    rpc: { objava_citaj: async (a, s, zadano) => {
      const o = zadano(a, s).tijelo;
      return { tijelo: Object.assign(o, { naslov: NASLOV, autor: NADIMAK }) };
    } }
  });
  // Poslije `pripremi` (ono upisuje `denied`): sljedeća učitavanja imaju pristanak.
  await page.addInitScript(() => {
    try { localStorage.setItem('sokrat-cookie-consent', 'granted'); } catch (e) { /* about:blank */ }
  });
  return { st, zahtjevi };
}

for (const s of STRANICE) {
  for (const dolazak of ['hladno', 'ruter']) {
    test(s.ime + ' (' + dolazak + '): GA ne dobiva naslov ni nadimak', async ({ page }) => {
      const { st, zahtjevi } = await postavi(page);
      if (dolazak === 'hladno') {
        await page.goto('about:blank');
        await page.goto('/' + s.hash(st.sid));
      } else {
        await page.reload();
        await page.waitForFunction(() => window.SokratLoad && window.navigateTo && window.SOKRAT_CATALOG);
        await idi(page, s.hash(st.sid));
      }
      const stranica = page.locator('#zajednica-page');
      await expect(stranica.locator(s.natpis)).toContainText(NASLOV);
      await expect(stranica).toContainText(NADIMAK);   // kontrola: oba niza su stvarno na ekranu

      // Događaj POSLIJE crtanja: svaki GA događaj nosi trenutni `document.title`.
      expect(await page.evaluate(() => window.SokratMetrika.dogadaj('provjera_naslova'))).toBe(true);
      await expect.poll(() => zahtjevi.join('\n'), { timeout: 30000 }).toContain('provjera_naslova');

      const sve = zahtjevi.map((z) => decodeURIComponent(z.replace(/\+/g, ' '))).join('\n');
      expect(sve).toContain('en=page_view');                                   // (a)
      expect(sve.toLowerCase()).not.toContain(NASLOV.toLowerCase());          // (b)
      expect(sve.toLowerCase()).not.toContain(NADIMAK.toLowerCase());         // (b)
      const naslov = await page.title();                                      // (c)
      expect(naslov).toContain('Zajednica');
      expect(naslov).not.toContain(NASLOV);
      expect(naslov).not.toContain(NADIMAK);
      expect(st.errors).toEqual([]);
    });
  }
}
