// MREŽA M3: promjena računa na zajedničkom uređaju — glas, „spremljeno" i izvor kopije ne prelaze na drugog.
// Račun se mijenja pravim putem (supabase-js → `onAuthStateChange`), backend je lažni i odgovore pušta test.
const { test, expect } = require('@playwright/test');
const { ID, KOPIJA, pripremi } = require('./helpers/mreza-lazni-m3');

const B = '00000000-0000-4000-8000-00000000dcba';
const korisnik = (id) => ({ id, aud: 'authenticated', role: 'authenticated', email: 'b@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: { questionnaire_done: true } });
const sesija = (id) => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r2', user: korisnik(id) });

async function prijavaB(page) {
  await page.route('**/auth/v1/token**', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(sesija(B)) }));
  await page.route('**/auth/v1/user', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(korisnik(B)) }));
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'b@primjer.hr', password: 'lozinka123' }));
  await page.waitForFunction((id) => SokratAuth.getUser() && SokratAuth.getUser().id === id, B);
}
/** Red odgovora: svaki poziv čeka dok ga test ne pusti. */
function red() {
  const q = [];
  const fn = () => new Promise((ok) => q.push(ok));
  return { q, fn };
}
const zovi = (st, ime) => st.pozivi.filter((p) => p.ime === ime);
const smiri = (page) => page.waitForTimeout(300);

test('objava: A-ov glas i „spremljeno" nestaju PRIJE B-ova odgovora; kasni A-ov odgovor ne prepisuje B-ov', async ({ page }) => {
  const k = red();
  let n = 0;
  const st = await pripremi(page, { korisnost: () => {
    n += 1;
    // 1. A odmah, 2. A-ov drugi dohvat stoji (kasni), 3. B stoji dok ga test ne pusti
    return n === 1 ? { korisno: 5, moj_glas: true, spremljeno: KOPIJA } : k.fn();
  } });
  await page.evaluate((h) => { location.hash = h; }, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('a.mreza-otvori')).toHaveCount(1);
  // A ponovno ulazi na objavu; taj odgovor ostaje u letu preko promjene računa
  await page.evaluate(() => { location.hash = '#/zajednica'; });
  await page.evaluate((h) => { location.hash = h; }, '#/zajednica/' + st.sid + '/' + ID);
  await expect.poll(() => k.q.length).toBe(1);

  await prijavaB(page);
  await expect.poll(() => k.q.length).toBe(2);
  await expect(page.locator('#zajednica-page a[data-mod="flashcards"]')).toBeVisible();
  await expect(page.locator('#mrezaKorisno[aria-pressed="true"]')).toHaveCount(0);
  await expect(page.locator('.mreza-otvori')).toHaveCount(0);

  k.q[1]({ korisno: 5, moj_glas: false, spremljeno: null });
  await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'false');
  k.q[0]({ korisno: 99, moj_glas: true, spremljeno: KOPIJA });
  await smiri(page);
  await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#mrezaKorisno .mreza-korisno-broj')).toHaveText('5');
  await expect(page.locator('.mreza-otvori')).toHaveCount(0);
  await expect(page.locator('#mrezaSpremi')).toBeVisible();
  expect(st.errors).toEqual([]);
});

test('polica: B ne vidi A-ov izvor, ni iz spremljenog stanja ni iz zakašnjelog odgovora', async ({ page }) => {
  const k = red();
  let n = 0;
  const redak = [{ node: KOPIJA, objava: ID, predmet: 'te2', autor: 'ana' }];
  const st = await pripremi(page, { nodes: [{ id: KOPIJA, parent_id: null, kind: 'study', name: 'Kopija', position: 0 }],
    izvor: () => { n += 1; return n === 1 ? { tijelo: redak } : k.fn(); } });
  await page.evaluate(() => { location.hash = '#/materials'; });
  const oznaka = page.locator('#myMaterials .mreza-izvor');
  await expect(oznaka).toHaveText('Iz zajednice · @ana');
  await page.evaluate(() => SokratMaterials.refresh());          // A-ov drugi dohvat ostaje u letu
  await expect.poll(() => k.q.length).toBe(1);

  await prijavaB(page);                                          // isti id čvora namjerno: da se vidi curenje
  await expect.poll(() => k.q.length).toBe(2);
  await expect(oznaka).toHaveCount(0);
  k.q[1]({ tijelo: [] });
  k.q[0]({ tijelo: redak });
  await smiri(page);
  await expect(oznaka).toHaveCount(0);
  expect(await page.evaluate((id) => SokratMrezaIzvor.jeKopija(id), KOPIJA)).toBe(false);
  expect(st.errors).toEqual([]);
});

test('hladan dolazak prijavljenog na objavu: jedan objava_citaj i jedan objava_korisnost', async ({ page }) => {
  await page.route('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**', async (r) => { await new Promise((ok) => setTimeout(ok, 500)); await r.continue(); });
  const st = await pripremi(page);
  st.pozivi.length = 0;
  await page.goto('about:blank');
  await page.goto('/#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator('#mrezaKorisno')).toBeVisible();
  await page.waitForTimeout(600);
  expect([zovi(st, 'objava_citaj').length, zovi(st, 'objava_korisnost').length]).toEqual([1, 1]);
  expect(st.errors).toEqual([]);
});
