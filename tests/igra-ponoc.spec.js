// IGRA faza 5, cigla 5/1 — IZAZOV PREKO PONOĆI, kroz sučelje (ugovor: supabase/g5-igra-ponoc.sql).
//
// Server za izazov kojem je prošao dan vraća `{gotovo:true, razlog:'zatvoren_dan', km, zivoti, broj, tocnih, mjesto}`:
//   • iz `game_answer` (pitanje izdano prije ponoći, odgovor poslije) — odgovor se NE broji, nema presude;
//   • iz `game_next_question` (sljedeće pitanje traženo poslije ponoći).
// Ekran tada mora biti KRAJ igre s rečenicom da je izazov zatvoren u ponoć — ne ekran greške, ne presuda.
// Mjesto poslije ponoći je za JUČERAŠNJI izazov → „Za taj dan si N. od M", nikad „Danas si…" (recenzija 23.12.).
// Bez `razlog` (obični kraj) te rečenice nema, a mjesto ostaje „Danas si…". Izazov preko ponoći ima samo
// PRIJAVLJENI (gostov run nije izazov), pa lažni server vodi prijavljenog.
//
// ⚠️ Pravi `/rest/v1/rpc/game_` je BLOKIRAN; igra ide kroz LAŽNI Supabase (isti uzor kao igra-metrika.spec.js).
const { test, expect } = require('@playwright/test');

test.use({ reducedMotion: 'reduce' });

const SID = 'te2';
const SUPA = 'https://igraponoc.supabase.co';
const ZATVOREN = 'Dnevni izazov zatvoren je u ponoć.';

function sesija() {
  const sad = Math.floor(Date.now() / 1000);
  return {
    access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', user_metadata: { handle: 'Ponocni' } }
  };
}

async function pripremi(page) {
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => r.abort());
  await page.route(/googletagmanager\.com|google-analytics\.com/, (r) => r.abort());
  await page.addInitScript(([supa, ses]) => {
    try {
      localStorage.setItem('sokrat-ui-lang', 'hr');
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.removeItem('sokrat-igra');
      sessionStorage.setItem('sokrat-igra-sjeme', '12345');
      localStorage.setItem('sokrat-supabase-override', JSON.stringify({ url: supa, publishableKey: 'sb_publishable_test' }));
      localStorage.setItem('sb-igraponoc-auth-token', JSON.stringify(ses));
    } catch (e) { /* privatni način */ }
  }, [SUPA, sesija()]);
}

/** Lažni server: `nacin` = 'odgovor' (game_answer zatvori) · 'sljedece' (prvi odgovor prođe, drugo pitanje zatvori) · 'obicno' (kraj bez razloga). */
async function lazniServer(page, nacin) {
  const run = { run: 'lazni-run', km: 0, zivoti: 3, broj: 0, tocnih: 0, izazov: true, gost: false, nastavljen: false };
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  let pitanja = 0;
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const rpc = u.pathname.replace('/rest/v1/rpc/', '');
    const odg = (o) => route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(o) });
    if (rpc === 'game_start_run') return odg(run);
    if (rpc === 'game_next_question') {
      pitanja++;
      if (nacin === 'sljedece' && pitanja === 2) return odg({ gotovo: true, razlog: 'zatvoren_dan' });
      return odg({ pitanje: 'Pitanje ' + pitanja + '?', opcije: ['Prvi odgovor', 'Drugi odgovor'], preostalo_ms: 60000, razina: 1 });
    }
    if (rpc === 'game_answer') {
      if (nacin === 'odgovor') {
        return odg({ gotovo: true, razlog: 'zatvoren_dan', izazov: true, km: 0, zivoti: 3, broj: 0, tocnih: 0, mjesto: { mjesto: 2, od: 7 } });
      }
      if (nacin === 'sljedece') {
        return odg({ tocan: 'Prvi odgovor', tocno: true, km: 31, zivoti: 3, broj: 1, tocnih: 1, gotovo: false, razina: 1, ms: 1500, km_dobio: 31 });
      }
      return odg({ tocan: 'Prvi odgovor', tocno: false, km: 0, zivoti: 0, broj: 1, tocnih: 0, gotovo: true, razina: 1, ms: 1500, km_dobio: 0, mjesto: { mjesto: 3, od: 10 }, izazov: true });
    }
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
}

async function doPitanja(page) {
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
}

test('odgovor poslije ponoći: kraj igre s rečenicom o ponoći, bez presude i bez greške', async ({ page }) => {
  test.setTimeout(60000);
  await pripremi(page);
  await lazniServer(page, 'odgovor');
  await doPitanja(page);
  await page.locator('.igra-opcija').first().click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('.igra-ploca--kraj')).toContainText(ZATVOREN);
  await expect(page.locator('.igra-ploca--kraj')).toContainText('0 km u 0 pitanja');
  await expect(page.locator('.igra-mjesto-dana')).toContainText('Za taj dan si 2. od 7.');
  await expect(page.locator('.igra-ploca--kraj')).not.toContainText('Danas si');
  await expect(page.locator('.igra-ploca--odgovor')).toHaveCount(0);
  await expect(page.getByText('Igra se nije učitala.')).toHaveCount(0);           // prikaziGresku()
});

test('sljedeće pitanje poslije ponoći: kraj s km do ponoći i rečenicom o ponoći', async ({ page }) => {
  test.setTimeout(60000);
  await pripremi(page);
  await lazniServer(page, 'sljedece');
  await doPitanja(page);
  await page.locator('.igra-opcija').first().click();
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await page.locator('.igra-ploca .igra-gumb').click();                 // „Dalje" → server kaže: dan zatvoren
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('.igra-ploca--kraj')).toContainText(ZATVOREN);
  await expect(page.locator('.igra-ploca--kraj')).toContainText('31 km u 1 pitanja');
});

test('običan kraj izazova nema rečenicu o ponoći', async ({ page }) => {
  test.setTimeout(60000);
  await pripremi(page);
  await lazniServer(page, 'obicno');
  await doPitanja(page);
  await page.locator('.igra-opcija').first().click();
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await page.locator('.igra-ploca .igra-gumb').click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('.igra-ploca--kraj')).not.toContainText(ZATVOREN);
  await expect(page.locator('.igra-mjesto-dana')).toContainText('Danas si 3. od 10.');
});
