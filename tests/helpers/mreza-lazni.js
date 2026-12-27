// Lažni Supabase za spec-ove mreže M4 (komentari i rasprava). ⚠️ NIŠTA NE IDE NA PRAVU BAZU: supabase-js se
// preusmjeri na LAŽNI projekt (`sokrat-supabase-override`, vrijedi samo na localhostu), kao `mreza.spec.js`.
const { expect } = require('@playwright/test');

const PROJEKT = 'https://mrezatest.supabase.co';
const SDK = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@**';
const PRVI_PREDMET = require('../../data/catalog.js').SOKRAT_CATALOG.subjects[0].id;
const ID = '11111111-1111-4111-8111-111111111111';          // objava
const TEMA = '33333333-3333-4333-8333-333333333333';        // rasprava
const XSS = '<img src=x onerror="window.__pwned=1"><script>window.__pwned=2</script>';
const KORISNIK = { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', app_metadata: { provider: 'email' }, user_metadata: {} };
const sesija = () => ({ access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r', user: KORISNIK });

const kom = (id, dodatno) => Object.assign({ id, roditelj: null, stanje: 'ziva', autor: 'ana', tekst: 'Tekst ' + id, razlog: null, objavljeno: '2026-12-01T10:00:00Z', moja: false }, dodatno);
const tema = (dodatno) => Object.assign({ id: TEMA, predmet: null, vrsta: 'pitanje', naslov: 'Kako ovo ide?', autor: 'ana', rok: null, objavljeno: '2026-12-01T10:00:00Z',
  odgovora: 0, rijeseno: false, moja: false, stanje: 'ziva', tekst: 'Tekst pitanja', prihvacen: null, komentari: [] }, dodatno);

/**
 * `o.rpc[ime](args, st)` vraća { status?, tijelo }; bez nje vrijedi zadani odgovor. `o.gost`, `o.bezNadimka`.
 * `o.hladno(sid)` = HLADAN dolazak: prva navigacija ide ravno na tu adresu, a SDK kasni, pa mreža sigurno
 * stigne prije sesije. `st.pozivi` = svi RPC-ovi redom. `st.sid` = prvi predmet kataloga (upisuje se i u odgovore bez predmeta).
 */
async function pripremi(page, o = {}) {
  const st = { pozivi: [], errors: [], komentari: o.komentari || [], tema: tema(o.tema), o };
  page.on('pageerror', (e) => st.errors.push(e.message));
  const zadano = {
    objava_citaj: () => ({ tijelo: { id: ID, predmet: st.sid, naslov: 'Naslov objave', opis: 'Opis', autor: 'ana', verzija: 1, naslovnica: null,
      objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: false, brojke: { kartica: 1 }, stanje: 'ziva',
      payload: { tema: { name: 'T', flashcards: [{ question: 'q', answer: 'a' }] } } } }),
    pocetna_popis: () => ({ tijelo: { prikaz: 'za_tebe', od: 0, ukupno: 0, stavke: [] } }),
    zajednica_popis: () => ({ tijelo: { predmet: st.sid, ukupno: 0, od: 0, objave: [] } }),
    komentari_citaj: () => ({ tijelo: { objava: ID, komentari: st.komentari } }),
    rasprava_citaj: () => ({ tijelo: Object.assign({}, st.tema, { predmet: st.tema.predmet || st.sid }) }),
    rasprava_popis: () => ({ tijelo: { predmet: st.sid, od: 0, ukupno: 0, rasprave: [] } }),
    komentiraj: () => ({ tijelo: { ok: true, id: 'novi' } }),
    povuci_komentar: () => ({ tijelo: { ok: true } }),
    povuci_raspravu: () => ({ tijelo: { ok: true } }),
    prihvati_odgovor: () => ({ tijelo: { ok: true } }),
    prijavi_tekst: () => ({ tijelo: { ok: true, nova: true } }),
    prijavi_objavu: () => ({ tijelo: { ok: true, nova: true } }),
    rasprava_objavi: () => ({ tijelo: { ok: true, id: TEMA } }),
    moje_rasprave: () => ({ tijelo: [] }),
    rezultat_objavi: () => ({ tijelo: { ok: true, id: TEMA, predmet: st.sid, nova: true } }),
    // M5 (praćenje i blokiranje)
    moje_pracenje: () => ({ tijelo: { predmeti: [], osobe: [], blokirani: [] } }),
    prati_predmet: (a) => ({ tijelo: { predmet: a.p_subject, pratim: a.p_prati } }),
    prati_osobu: (a) => ({ tijelo: { nadimak: a.p_handle, pratim: a.p_prati } }),
    blokiraj: (a) => ({ tijelo: { nadimak: a.p_handle, blokiran: a.p_blokiraj } }),
    profil_odnos: (a) => ({ tijelo: { nadimak: a.p_handle, moj: false, pratim: false, blokiran: false, moze_pratiti: true } }),
    profil_javni: (a) => ({ tijelo: { nadimak: a.p_handle, privatan: false, moj: false, vidljivost: 'public', ime: null, opis: null, ukupno: 0, korisno: 0, objave: [] } }),
    moji_uklonjeni_komentari: () => ({ tijelo: [] }),
    moji_komentari: (a) => ({ tijelo: { od: a.p_offset || 0, ukupno: 0, komentari: [] } }),
    // M7 (obavijesti); oblik je onaj iz `supabase/m7-obavijesti.sql`
    obavijesti_broj: () => ({ tijelo: { novih: 0 } }),
    obavijesti_popis: (a) => ({ tijelo: { od: a.p_offset || 0, ima: false, do: null, stavke: [] } }),
    obavijesti_vidjene: () => ({ tijelo: { novih: 0 } })
  };
  await page.route(PROJEKT + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    const json = (status, tijelo) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(tijelo) });
    const ime = u.pathname.startsWith('/rest/v1/rpc/') ? u.pathname.split('/').pop() : null;
    if (ime && (zadano[ime] || (o.rpc && o.rpc[ime]))) {
      const args = r.postDataJSON() || {};
      st.pozivi.push({ ime, args });
      const fn = (o.rpc && o.rpc[ime]) || zadano[ime];
      const odg = await fn(args, st, zadano[ime]);
      return json(odg.status || 200, odg.tijelo);
    }
    if (u.pathname === '/rest/v1/profile_identity') return json(200, o.bezNadimka ? [] : [{ handle: 'ana' }]);
    if (u.pathname === '/auth/v1/user') return json(200, KORISNIK);
    return json(200, []);
  });
  await page.addInitScript(([p, s]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: p, publishableKey: 'sb_publishable_test' }));
      if (s) localStorage.setItem('sb-mrezatest-auth-token', JSON.stringify(s));
    } catch (e) { /* privatni način */ }
  }, [PROJEKT, o.gost ? null : sesija()]);
  st.sid = PRVI_PREDMET;
  if (o.hladno) await page.route(SDK, async (route) => { await new Promise((ok) => setTimeout(ok, 500)); await route.continue(); });
  await page.goto(o.hladno ? '/' + o.hladno(st.sid) : '/');
  await page.waitForFunction(() => window.SokratLoad && window.navigateTo && window.SOKRAT_CATALOG);
  if (!o.gost) await page.waitForFunction(() => typeof SokratAuth !== 'undefined' && !!SokratAuth.getUser());
  return st;
}

const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const args = (st, ime) => st.pozivi.filter((p) => p.ime === ime).map((p) => p.args);
const nisuIzvrsili = async (page) => {
  expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
  await expect(page.locator('#zajednica-page img:not([src^="assets/nacini/"]), #zajednica-page script')).toHaveCount(0);
};
/** Telefon 320 px: bez vodoravnog pomaka; svaki gumb/polje mreže visok najmanje 44 px. */
async function stane(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const niski = await page.evaluate(() => Array.from(document.querySelectorAll('#zajednicaRoot button, #zajednicaRoot a.cta-button, #zajednicaRoot input, #zajednicaRoot select'))
    .filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.className + ' ' + e.getBoundingClientRect().height));
  expect(niski).toEqual([]);
}

module.exports = { PROJEKT, ID, TEMA, XSS, KORISNIK, kom, tema, pripremi, idi, args, nisuIzvrsili, stane };
