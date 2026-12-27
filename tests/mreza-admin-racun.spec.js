// MREŽA M2: red prijava na `editor.html?view=admin` i promjena računa na zajedničkom uređaju.
//
// ⚠️ NIŠTA NE IDE NA PRAVU BAZU. Račun se mijenja PRAVIM putem (supabase-js → `onAuthStateChange`);
// „admin" je ono što podmetnuti `is_admin` kaže za korisnika koji je trenutno prijavljen.
const { test, expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const ID = '11111111-1111-4111-8111-111111111111';
const ADMIN = '00000000-0000-4000-8000-00000000abcd';
const DRUGI = '00000000-0000-4000-8000-00000000dcba';
const TAJNA = 'TAJNA_NAPOMENA_42';
// Drugi popis („Prijavljeni tekst") ima VLASTITE tajne: inače tvrdnje o njemu ne mjere ništa.
const TAJNE_TEKSTA = ['TAJNI_TEKST_43', 'TAJNA_NAPOMENA_44', 'TAJNI_NADIMAK_45'];
const TAJNE_PROFILA = ['TAJNO_IME_46', 'TAJNI_OPIS_47', 'TAJNA_NAPOMENA_48'];
const SVE_TAJNE = [TAJNA].concat(TAJNE_TEKSTA, TAJNE_PROFILA);
const PROFILI = [{ id: 7, autor: 'ana', ime: TAJNE_PROFILA[0], opis: TAJNE_PROFILA[1], javan: true, prijavljeno: { ime: 'x', opis: 'y' }, prijava: 1, razlozi: ['spam'], napomene: [TAJNE_PROFILA[2]], prva: '2026-12-01T10:00:00Z' }];

const korisnik = (id) => ({ id, aud: 'authenticated', role: 'authenticated', email: id.slice(-4) + '@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} });
const sesija = (id) => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r-' + id, user: korisnik(id) });
const PRIJAVE = [{ objava: ID, naslov: 'Prijavljena objava', predmet: 'x', autor: 'ana', prijava: 1, razlozi: ['spam'], napomene: [TAJNA], prva: '2026-12-01T10:00:00Z' }];
const TEKST = [{ vrsta: 'rasprava', id: '55555555-5555-4555-8555-555555555555', rasprava: '55555555-5555-4555-8555-555555555555', objava: null, naslov: 'Prijavljena rasprava', predmet: 'x', autor: TAJNE_TEKSTA[2], prijava: 1, razlozi: ['spam'], napomene: [TAJNE_TEKSTA[1]], tekst: TAJNE_TEKSTA[0], stanje: 'ziva', cilj_ziv: true, prva: '2026-12-01T10:00:00Z' }];

/** `st.drzi` = `is_admin` i svi `admin_*` stoje u redu dok ih test ne pusti. */
async function otvori(context, page) {
  const st = { tko: ADMIN, admini: [ADMIN], drzi: false, red: [], pozivi: [], errors: [] };
  page.on('pageerror', (e) => st.errors.push(e.message));
  await context.route(PROJEKT + '/**', async (route) => {
    const u = new URL(route.request().url());
    const json = (tijelo) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(tijelo) });
    if (u.pathname === '/auth/v1/token') return json(sesija(st.tko));
    if (u.pathname === '/auth/v1/user') return json(korisnik(st.tko));
    const ime = u.pathname.replace('/rest/v1/rpc/', '');
    if (ime !== 'is_admin' && !ime.startsWith('admin_')) return json([]);
    st.pozivi.push(ime);
    const odg = () => json(ime === 'is_admin' ? st.admini.includes(st.tko) : ime === 'admin_prijave' ? PRIJAVE : ime === 'admin_prijave_teksta' ? TEKST : ime === 'admin_prijave_profila' ? PROFILI : { ok: true, prijava: 1 });
    if (st.drzi) { st.red.push({ ime, odg }); return; }
    return odg();
  });
  await context.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (!sessionStorage.getItem('posijano')) {
        localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
        sessionStorage.setItem('posijano', '1');
      }
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, sesija(ADMIN)]);
  await page.goto('/editor.html?view=admin');
  await expect(objave(page).locator('.mreza-napomena')).toContainText(TAJNA, { timeout: 30000 });
  for (const s of TAJNE_TEKSTA) await expect(tekstovi(page)).toContainText(s);
  for (const s of TAJNE_PROFILA) await expect(page.locator('#adminPrijave .mreza-prijp')).toContainText(s);
  return st;
}

const prijavaKao = async (page, st, id) => {
  st.tko = id;
  await page.evaluate(() => SokratAuth.getClient().auth.signInWithPassword({ email: 'a@primjer.hr', password: 'lozinka123' }));
  await page.waitForFunction((u) => SokratAuth.getUser() && SokratAuth.getUser().id === u, id);
};
const pusti = async (page, st, ime) => {
  await expect.poll(() => st.red.some((z) => z.ime === ime)).toBe(true);
  const ovi = st.red.filter((z) => z.ime === ime);
  st.red = st.red.filter((z) => z.ime !== ime);
  for (const z of ovi) await z.odg();
  await page.evaluate(() => new Promise((r) => setTimeout(r, 200)));
};
const objave = (page) => page.locator('#adminPrijave .mreza-prijave-objava');
const tekstovi = (page) => page.locator('#adminPrijave .mreza-prijt');
const tekstReda = (page) => page.locator('#adminPrijave').textContent();
const bezTajni = async (page) => { const s = await tekstReda(page); SVE_TAJNE.forEach((t) => expect(s).not.toContain(t)); };
const broj = (st, ime) => st.pozivi.filter((p) => p === ime).length;
const otvorenaPotvrda = (page) => page.locator('#confirmDialog sokrat-modal.is-open');

test('odjava u DRUGOJ kartici isprazni red', async ({ context, page }) => {
  const st = await otvori(context, page);
  const druga = await context.newPage();
  await druga.goto('/editor.html?view=admin');
  await expect(druga.locator('#adminPrijave .admin-card')).toHaveCount(3, { timeout: 30000 });   // po jedna u svakom popisu
  await druga.evaluate(() => SokratAuth.signOut());
  await page.waitForFunction(() => !SokratAuth.getUser());          // prva kartica je doznala za odjavu
  await expect(page.locator('#adminPrijave > *')).toHaveCount(0);
  await bezTajni(page);
  expect(st.errors).toEqual([]);
});

test('drugi račun: red se prazni PRIJE odgovora; ne-administrator ga ne dobije', async ({ context, page }) => {
  const st = await otvori(context, page);
  st.drzi = true;
  await prijavaKao(page, st, DRUGI);
  await expect.poll(() => st.red.some((z) => z.ime === 'is_admin')).toBe(true);   // provjera je krenula i STOJI
  await bezTajni(page);
  await pusti(page, st, 'is_admin');
  await expect(page.locator('#adminPrijave > *')).toHaveCount(0);
  expect(broj(st, 'admin_prijave')).toBe(1);
  expect(broj(st, 'admin_prijave_teksta')).toBe(1);
  expect(st.errors).toEqual([]);
});

test('drugi ADMINISTRATOR: oba popisa se prazne pa ponovno pune', async ({ context, page }) => {
  const st = await otvori(context, page);
  st.admini.push(DRUGI);
  st.drzi = true;
  await prijavaKao(page, st, DRUGI);
  await pusti(page, st, 'is_admin');
  await expect(objave(page).locator('.profile-meta')).toBeVisible();   // nacrtano je učitavanje
  await expect(tekstovi(page).locator('.profile-meta')).toBeVisible();
  await bezTajni(page);
  await pusti(page, st, 'admin_prijave');
  await expect(objave(page).locator('.admin-card')).toHaveCount(1);
  for (const s of TAJNE_TEKSTA) expect(await tekstReda(page)).not.toContain(s);   // tekst još stoji
  await pusti(page, st, 'admin_prijave_teksta');
  await expect(tekstovi(page).locator('.admin-card')).toHaveCount(1);
  expect(st.errors).toEqual([]);
});

// Poslije promjene računa stari je okvir izvan dokumenta, pa se „ne crta se" mjeri NA NJEMU: odgovor koji
// brojač nije odbacio upisao bi tajne u taj čvor.
for (const [naziv, okvir] of [['objava', '.mreza-prijave-objava'], ['teksta', '.mreza-prijt'], ['profila', '.mreza-prijp']]) {
  test('zakašnjeli popis ' + naziv + ' starog računa ne crta se', async ({ context, page }) => {
    const st = await otvori(context, page);
    st.drzi = true;
    await page.evaluate(() => window.SokratMrezaAdmin.nacrtaj(document.getElementById('adminPrijave')));
    await expect.poll(() => st.red.map((z) => z.ime).sort()).toEqual(['admin_prijave', 'admin_prijave_profila', 'admin_prijave_teksta']);
    const stari = await page.locator('#adminPrijave ' + okvir).elementHandle();
    await prijavaKao(page, st, DRUGI);
    await pusti(page, st, 'is_admin');
    await expect(page.locator('#adminPrijave > *')).toHaveCount(0);
    await pusti(page, st, 'admin_prijave');
    await pusti(page, st, 'admin_prijave_teksta');
    await pusti(page, st, 'admin_prijave_profila');
    await expect(page.locator('#adminPrijave > *')).toHaveCount(0);
    const upisano = await stari.evaluate((e) => e.textContent);
    SVE_TAJNE.forEach((t) => expect(upisano).not.toContain(t));
    expect(st.errors).toEqual([]);
  });
}

for (const [naziv, popis, rpcIme] of [['objave', objave, 'admin_rijesi_prijave'], ['teksta', tekstovi, 'admin_rijesi_tekst']]) {
  test('otvorena potvrda uklanjanja ' + naziv + ': promjena računa je zatvara i RPC ne ide', async ({ context, page }) => {
    const st = await otvori(context, page);
    await popis(page).locator('textarea').first().fill('Tuđi materijal bez dopuštenja');
    await popis(page).locator('.mreza-ukloni').click();
    await expect(otvorenaPotvrda(page)).toHaveCount(1);
    await prijavaKao(page, st, DRUGI);
    await expect(page.locator('#adminPrijave > *')).toHaveCount(0);
    await expect(otvorenaPotvrda(page)).toHaveCount(0);
    await page.evaluate(() => document.querySelector('#confirmDialog .sokrat-confirm__ok').click());
    await page.evaluate(() => new Promise((r) => setTimeout(r, 300)));
    expect(broj(st, rpcIme)).toBe(0);
    expect(st.errors).toEqual([]);
  });
}

test('osvježenje tokena i ponovljena prijava istog računa ne diraju red ni potvrdu', async ({ context, page }) => {
  const st = await otvori(context, page);
  await objave(page).locator('textarea').first().fill('Tuđi materijal bez dopuštenja');
  await objave(page).locator('.mreza-ukloni').click();
  await page.evaluate(() => { window.__e = []; SokratAuth.onChange((u, e) => window.__e.push(e)); });
  await page.evaluate(() => SokratAuth.getClient().auth.refreshSession());
  await prijavaKao(page, st, ADMIN);
  await expect.poll(() => page.evaluate(() => window.__e)).toEqual(expect.arrayContaining(['TOKEN_REFRESHED', 'SIGNED_IN']));
  await expect(otvorenaPotvrda(page)).toHaveCount(1);
  for (const s of SVE_TAJNE) expect(await tekstReda(page)).toContain(s);
  expect(broj(st, 'admin_prijave')).toBe(1);
  expect(broj(st, 'admin_prijave_teksta')).toBe(1);
  await page.locator('#confirmDialog .sokrat-confirm__ok').click();
  await expect.poll(() => broj(st, 'admin_rijesi_prijave')).toBe(1);
  expect(st.errors).toEqual([]);
});
