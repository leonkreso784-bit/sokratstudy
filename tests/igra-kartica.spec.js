// IGRA faza 4, cigla 4/5 — DIJELJENJE REZULTATA KAO SLIKE, kroz sučelje.
// Ugovor: js/igra-kartica.js `SokratIgraKartica.nacrtaj(podaci)` → Promise<Blob> image/png 1080×1350; kuka u js/igra.js:
// kraj igre ima `button.igra-podijeli-rezultat`. Klik: `navigator.canShare({files})` → `navigator.share({files:[File],
// title, text})` (link origin + '/#/igra/<predmet>' je na kraju `text`, `url` se uz files ne šalje; AbortError je tih); inače `a.igra-kartica-preuzmi[download]`
// s blob href-om + poruka u `.igra-kartica-poruka` + link u clipboardu. Nikad mreža ni baza zbog dijeljenja.
//
// Kako se hvata share: `addInitScript` stavlja `navigator.share/canShare` stub PRIJE skripti. Stub datoteku odmah
// DEKODIRA (createImageBitmap) i bilježi širinu/visinu/piksele u `window.__share` — slika se mjeri, ne pretpostavlja.
// ⚠️ RPC-ovi igre (`rest/v1/rpc/game_`) ostaju BLOKIRANI (gost bi inače pisao u produkciju); prijavljeni slučaj
// ide kroz LAŽNI Supabase (isti uzor kao igra-metrika.spec.js).
const { test, expect } = require('@playwright/test');

test.use({ reducedMotion: 'reduce' });

const SID = 'te2';
const SUPA = 'https://igrakartica.supabase.co';
const IMENO_30 = 'Nadimak_od_tocno_30_znakova_ab';   // 30 znakova

function sesija(handle) {
  const sad = Math.floor(Date.now() / 1000);
  return {
    access_token: 'e30.e30.e30', token_type: 'bearer', expires_in: 3600, expires_at: sad + 3600, refresh_token: 'lazni-refresh',
    user: { id: '00000000-0000-4000-8000-00000000abcd', aud: 'authenticated', role: 'authenticated', email: 'student@primjer.hr', user_metadata: { handle } }
  };
}

/**
 * Pristanak, sjeme, jezik, i stub dijeljenja. `nacin`:
 *   'dijeli'  — canShare()=true, share() sprema argument (i dekodira sliku), razrješuje se nakon 300 ms
 *   'abort'   — canShare()=true, share() baca AbortError
 *   'greska'  — canShare()=true, share() baca NotAllowedError (rezerva: preuzimanje), clipboard.writeText kao 'preuzmi'
 *   'canbaca' — canShare() baca TypeError (neki preglednici za {files}); rezerva = preuzimanje
 *   'pa-uspjeh' — canShare()=true; prvi share() baca NotAllowedError, drugi uspije (ostaci prvog pokušaja moraju nestati)
 *   'preuzmi' — nema canShare (fallback), clipboard.writeText sprema u window.__kopirano
 */
async function pripremi(page, nacin, { lang = 'hr', dodatno = null } = {}) {
  await page.route(/\/rest\/v1\/rpc\/game_/, (r) => r.abort());
  await page.route(/googletagmanager\.com|google-analytics\.com/, (r) => r.abort());
  await page.addInitScript(([n, l, d]) => {
    window.__share = { poziva: 0, args: [] };
    window.__kopirano = [];
    try {
      localStorage.setItem('sokrat-ui-lang', l);
      localStorage.setItem('sokrat-cookie-consent', 'denied');
      localStorage.removeItem('sokrat-igra');
      sessionStorage.setItem('sokrat-igra-sjeme', '12345');
      if (d) for (const k of Object.keys(d)) localStorage.setItem(k, d[k]);
    } catch (e) { /* privatni način */ }

    const def = (o, k, v) => Object.defineProperty(o, k, { value: v, configurable: true, writable: true });
    if (n === 'preuzmi') {
      def(navigator, 'canShare', undefined);
      def(navigator, 'share', undefined);
      def(navigator, 'clipboard', { writeText: (t) => { window.__kopirano.push(String(t)); return Promise.resolve(); } });
    } else {
      if (n === 'greska' || n === 'canbaca' || n === 'pa-uspjeh') def(navigator, 'clipboard', { writeText: (t) => { window.__kopirano.push(String(t)); return Promise.resolve(); } });
      def(navigator, 'canShare', n === 'canbaca' ? () => { throw new TypeError('canShare ne podržava files'); } : () => true);
      def(navigator, 'share', (arg) => {
        window.__share.poziva++;
        const f = arg && arg.files && arg.files[0];
        const zapis = { title: arg && arg.title, text: arg && arg.text, url: arg && arg.url, nFiles: arg && arg.files ? arg.files.length : 0,
          tip: f && f.type, velicina: f && f.size, ime: f && f.name, jeFile: f instanceof File };
        window.__share.args.push(zapis);
        if (n === 'abort') return Promise.reject(new DOMException('korisnik odustao', 'AbortError'));
        if (n === 'canbaca') return Promise.reject(new Error('share se ne smije ni pozvati'));
        if (n === 'greska' || (n === 'pa-uspjeh' && window.__share.poziva === 1)) return Promise.reject(new DOMException('nije dopušteno', 'NotAllowedError'));
        // dekodiraj sliku tamo gdje je dostupna: dimenzije + uzorak piksela
        zapis.dekod = (async () => {
          const bmp = await createImageBitmap(f);
          const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
          const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
          const sredina = Array.from(x.getImageData(Math.floor(bmp.width / 2), Math.floor(bmp.height / 2), 1, 1).data);
          const boje = new Set(); let neprozirnih = 0, ukupno = 0;
          for (let gx = 1; gx < 20; gx++) for (let gy = 1; gy < 20; gy++) {
            const p = x.getImageData(Math.floor(bmp.width * gx / 20), Math.floor(bmp.height * gy / 20), 1, 1).data;
            ukupno++; if (p[3] > 0) neprozirnih++;
            boje.add(p[0] + ',' + p[1] + ',' + p[2] + ',' + p[3]);
          }
          return { w: bmp.width, h: bmp.height, sredina, razlicitih: boje.size, neprozirnih, ukupno };
        })();
        return new Promise((ok) => setTimeout(ok, 300));
      });
    }
  }, [nacin, lang, dodatno]);
}

/** Izvorni indeks točnog odgovora za pitanje na ploči (kao u igra.spec.js). */
async function tocanIndeks(page, sid) {
  return page.evaluate(async (s) => {
    const tekst = document.querySelector('.igra-pitanje').dataset.izvor || document.querySelector('.igra-pitanje').textContent;
    const sub = SokratCatalog.getSubject(s);
    for (const l of sub.lessons || []) {
      const d = await Promise.resolve(window.SokratContent.loadLesson(s, l.id)).catch(() => null);
      if (!d) continue;
      for (const kat of Object.keys(d)) {
        const q = ((d[kat] && d[kat].quiz) || []).find((x) => x && x.question === tekst);
        if (q) return q.correct;
      }
    }
    return null;
  }, sid);
}

/** Gost, lokalna vježba do kraja: 1 točan + 3 kriva (da put ima km > 0). */
async function gostDoKraja(page) {
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  for (let k = 0; k < 4; k++) {
    const t = await tocanIndeks(page, SID);
    expect(t, 'pitanje s ploče postoji u gradivu').not.toBeNull();
    const gumb = k === 0 ? '.igra-opcija[data-idx="' + t + '"]' : '.igra-opcija:not([data-idx="' + t + '"])';
    await page.locator(gumb).first().click();
    await expect(page.locator('.igra-ploca.je-tocno, .igra-ploca.je-krivo')).toBeVisible();
    await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
    await page.locator('.igra-ploca .igra-gumb').click();
    if (k < 3) await expect(page.locator('.igra-opcija').first()).toBeVisible();
  }
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
}

const TEKST_PITANJA = 'Tajno pitanje koje ne smije van?';
const TEKST_ODGOVORA = 'Prvi odgovor';

/** Prijavljen korisnik, serverski izazov (lažni Supabase): jedno pitanje krivo → ekran kraja. */
async function prijavljenDoKraja(page, nacin, handle) {
  await pripremi(page, nacin, { dodatno: {
    'sokrat-supabase-override': JSON.stringify({ url: SUPA, publishableKey: 'sb_publishable_test' }),
    'sb-igrakartica-auth-token': JSON.stringify(sesija(handle)) } });
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const run = { run: 'lazni-run', km: 0, zivoti: 1, broj: 0, tocnih: 0, izazov: true, gost: false };
  await page.route(SUPA + '/**', async (route) => {
    const r = route.request();
    const u = new URL(r.url());
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const rpc = u.pathname.replace('/rest/v1/rpc/', '');
    const odg = (o) => route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify(o) });
    if (rpc === 'game_start_run') return odg(run);
    if (rpc === 'game_next_question') return odg({ pitanje: TEKST_PITANJA, opcije: [TEKST_ODGOVORA, 'Drugi odgovor'], preostalo_ms: 60000, razina: 'lako' });
    if (rpc === 'game_answer') return odg({ tocan: TEKST_ODGOVORA, tocno: false, km: 0, zivoti: 0, broj: 1, tocnih: 0, gotovo: true, razina: 'lako', ms: 1500, km_dobio: 0, mjesto: { mjesto: 3, od: 10 } });
    return route.fulfill({ status: 404, headers: cors, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  await page.locator('.igra-opcija').nth(1).click();
  await expect(page.locator('.igra-ploca .igra-gumb')).toBeFocused({ timeout: 10000 });
  await page.locator('.igra-ploca .igra-gumb').click();
  await expect(page.locator('.igra-ploca--kraj')).toBeVisible();
}

const gumbDijeli = (page) => page.locator('.igra-ploca--kraj button.igra-podijeli-rezultat');

// ── 1) gost: sustavno dijeljenje, prava slika ───────────────────────────────────────────────────
test('gost: jedan dodir dijeli PNG 1080×1350 koji nije prazan, uz točan link na igru', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'dijeli');
  await gostDoKraja(page);
  await expect(gumbDijeli(page)).toBeVisible();
  expect(await page.evaluate(() => window.__share.poziva), 'prije klika ništa nije dijeljeno').toBe(0);

  await gumbDijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(1);
  const a = await page.evaluate(async () => {
    const z = window.__share.args[0];
    return { ...z, dekod: await z.dekod };
  });
  expect(a.nFiles).toBe(1);
  expect(a.jeFile, 'files[0] je File').toBe(true);
  expect(a.tip).toBe('image/png');

  // slika: dimenzije, neprozirna sredina, više boja (nije jednobojna ploha), pa tek veličina
  expect([a.dekod.w, a.dekod.h]).toEqual([1080, 1350]);
  expect(a.dekod.sredina[3], 'piksel u sredini nije proziran').toBe(255);
  expect(a.dekod.neprozirnih, 'slika je neprozirna na cijeloj mreži uzoraka').toBe(a.dekod.ukupno);
  expect(a.dekod.razlicitih, 'slika ima sadržaj, nije jedna boja').toBeGreaterThan(2);
  expect(a.velicina, 'PNG nije prazan (> 10 KB)').toBeGreaterThan(10 * 1024);

  // ugovor: share({files, title, text}) — link je U TEKSTU, a `url` se uz `files` NE šalje
  // (WhatsApp odbaci `url` kad uz njega ide datoteka, pa bi se izgubio i link)
  expect(a.text, 'link na igru je u tekstu').toContain(new URL(page.url()).origin + '/#/igra/' + SID);
  expect(a.url, 'url se ne šalje uz files').toBeUndefined();
  expect(a.title, 'naslov postoji').toBeTruthy();
  expect(a.text, 'tekst postoji').toBeTruthy();

  // poslije dijeljenja gumb je opet aktivan
  await expect(gumbDijeli(page)).toBeEnabled({ timeout: 5000 });
  expect(await page.evaluate(() => window.__share.poziva)).toBe(1);
});

// ── 1b) slika zaista crta rutu: km se vidi u pikselima ───────────────────────────────────────────
test('kartica: dva različita km daju različite PNG-ove, a boja marke prekriva rutu tek kad ima km', async ({ page }) => {
  test.setTimeout(60000);
  await pripremi(page, 'dijeli');
  await page.goto('/#/igra/' + SID);
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  const r = await page.evaluate(async () => {
    const baza = { predmetId: 'te2', predmetIme: 'Test', stanica: 'Opatija', cilj: false, pitanja: 4, tocnih: 1, ime: null, izazov: false };
    const hash = async (b) => Array.from(new Uint8Array(await b.arrayBuffer())).reduce((h, x) => (h * 31 + x) >>> 0, 7);
    // boja marke točno kako je kartica čita: token → canvas → bajtovi
    const c0 = document.createElement('canvas'); c0.width = c0.height = 1;
    const x0 = c0.getContext('2d'); x0.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-brand-500').trim(); x0.fillRect(0, 0, 1, 1);
    const marka = Array.from(x0.getImageData(0, 0, 1, 1).data);
    const markovih = async (b) => {
      const bmp = await createImageBitmap(b);
      const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
      const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
      const d = x.getImageData(72, 150, 936, 760).data;   // područje karte
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - marka[0]) < 3 && Math.abs(d[i + 1] - marka[1]) < 3 && Math.abs(d[i + 2] - marka[2]) < 3) n++;
      return n;
    };
    const a = await window.SokratIgraKartica.nacrtaj({ ...baza, km: 0 });
    const b = await window.SokratIgraKartica.nacrtaj({ ...baza, km: 400 });
    return { ha: await hash(a), hb: await hash(b), ma: await markovih(a), mb: await markovih(b), marka };
  });
  expect(r.ha, 'različit km → različita slika').not.toBe(r.hb);
  expect(r.mb, 'na 400 km ruta je obojena bojom marke (mnogo piksela više nego na 0 km)').toBeGreaterThan(r.ma + 2000);
});

// ── 2) bez sustavnog dijeljenja: preuzimanje + link u clipboardu ────────────────────────────────
test('bez canShare: pojavi se veza za preuzimanje (blob), link kopiran, poruka vidljiva', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'preuzmi');
  await gostDoKraja(page);
  await expect(page.locator('a.igra-kartica-preuzmi')).toHaveCount(0);   // dok se ne klikne, nema ga

  await gumbDijeli(page).click();
  const veza = page.locator('a.igra-kartica-preuzmi');
  await expect(veza).toHaveCount(1, { timeout: 15000 });
  await expect(veza).toHaveAttribute('download', /.+/);
  expect(await veza.getAttribute('href')).toMatch(/^blob:/);
  expect(await page.evaluate(() => window.__kopirano)).toEqual([new URL(page.url()).origin + '/#/igra/' + SID]);
  await expect(page.locator('.igra-kartica-poruka')).toBeVisible();
  await expect(page.locator('.igra-kartica-poruka')).not.toBeEmpty();

  // veza pokazuje na PRAVU sliku: blob je PNG 1080×1350
  const slika = await page.evaluate(async () => {
    const href = document.querySelector('a.igra-kartica-preuzmi').href;
    const b = await (await fetch(href)).blob();
    const bmp = await createImageBitmap(b);
    return { tip: b.type, w: bmp.width, h: bmp.height, velicina: b.size };
  });
  expect(slika).toMatchObject({ tip: 'image/png', w: 1080, h: 1350 });
  expect(slika.velicina).toBeGreaterThan(10 * 1024);
});

// ── 3) AbortError je tih ────────────────────────────────────────────────────────────────────────
test('korisnik odustane od dijeljenja (AbortError): nema poruke greške, gumb ponovno aktivan', async ({ page }) => {
  test.setTimeout(90000);
  const greske = [];
  page.on('pageerror', (e) => greske.push(String(e)));
  await pripremi(page, 'abort');
  await gostDoKraja(page);
  await gumbDijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(1);
  await expect(gumbDijeli(page)).toBeEnabled({ timeout: 5000 });
  // poruka (ako element postoji) ne smije imati teksta; fallback-veza se ne smije pojaviti
  const poruka = page.locator('.igra-kartica-poruka');
  if (await poruka.count()) await expect(poruka).toHaveText('');
  await expect(page.locator('a.igra-kartica-preuzmi')).toHaveCount(0);
  await expect(page.locator('.igra-ploca--kraj [role="alert"]:visible')).toHaveCount(0);
  expect(greske, 'nema neuhvaćene greške').toEqual([]);
  // ponovni dodir radi
  await gumbDijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__share.poziva)).toBe(2);
});

// ── 3b) share() padne iz drugog razloga: rezerva = preuzimanje + link ───────────────────────────
test('share() baci NotAllowedError: pojavi se preuzimanje, link kopiran, nema poruke greške', async ({ page }) => {
  test.setTimeout(90000);
  const greske = [];
  page.on('pageerror', (e) => greske.push(String(e)));
  await pripremi(page, 'greska');
  await gostDoKraja(page);
  await gumbDijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(1);
  const veza = page.locator('a.igra-kartica-preuzmi');
  await expect(veza).toHaveCount(1, { timeout: 5000 });
  expect(await veza.getAttribute('href')).toMatch(/^blob:/);
  expect(await page.evaluate(() => window.__kopirano)).toEqual([new URL(page.url()).origin + '/#/igra/' + SID]);
  // poruka je ona o rezervi (preuzimanje), ne „slika se nije mogla napraviti"
  await expect(page.locator('.igra-kartica-poruka')).toContainText(/preuzimanje|download/i);
  await expect(page.locator('.igra-kartica-poruka')).not.toContainText(/nije mogla napraviti|could not be made/i);
  expect(greske).toEqual([]);
});

// ── 3c) canShare() baca: nije greška, nego preuzimanje ──────────────────────────────────────────
test('canShare() baci TypeError: pojavi se preuzimanje, share() se ne zove, nema poruke greške', async ({ page }) => {
  test.setTimeout(90000);
  const greske = [];
  page.on('pageerror', (e) => greske.push(String(e)));
  await pripremi(page, 'canbaca');
  await gostDoKraja(page);
  await gumbDijeli(page).click();
  const veza = page.locator('a.igra-kartica-preuzmi');
  await expect(veza).toHaveCount(1, { timeout: 15000 });
  expect(await veza.getAttribute('href')).toMatch(/^blob:/);
  expect(await page.evaluate(() => window.__share.poziva), 'share() se ne zove kad canShare baca').toBe(0);
  await expect(page.locator('.igra-kartica-poruka')).not.toContainText(/nije mogla napraviti|could not be made/i);
  expect(greske).toEqual([]);
});

// ── 3d) uspjeh nakon neuspjeha: stara poruka i veza nestaju ─────────────────────────────────────
test('dijeljenje uspije nakon neuspjelog pokušaja: stara poruka rezerve i veza za preuzimanje nestaju', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'pa-uspjeh');
  await gostDoKraja(page);
  await gumbDijeli(page).click();
  await expect(page.locator('a.igra-kartica-preuzmi')).toHaveCount(1, { timeout: 15000 });
  await expect(page.locator('.igra-kartica-poruka')).toBeVisible();
  await expect(gumbDijeli(page)).toBeEnabled({ timeout: 5000 });
  await gumbDijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(2);
  await expect(gumbDijeli(page)).toBeEnabled({ timeout: 5000 });
  await expect(page.locator('a.igra-kartica-preuzmi')).toHaveCount(0);
  await expect(page.locator('.igra-kartica-poruka')).toHaveCount(0);
});

// ── 3e) blob URL se oslobađa kad se ekran kraja napusti ─────────────────────────────────────────
test('„Igraj ponovno" oslobodi blob URL preuzimanja', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'preuzmi');
  await gostDoKraja(page);
  await gumbDijeli(page).click();
  const veza = page.locator('a.igra-kartica-preuzmi');
  await expect(veza).toHaveCount(1, { timeout: 15000 });
  const href = await veza.getAttribute('href');
  expect(await page.evaluate(async (h) => { try { return (await fetch(h)).ok; } catch (e) { return false; } }, href)).toBe(true);
  await page.locator('.igra-ploca--kraj .igra-gumb:not(.igra-gumb--drugi):not(.igra-gumb--tekst)').first().click();   // „Igraj ponovno"
  await expect(page.locator('.igra-opcija').first()).toBeVisible({ timeout: 30000 });
  expect(await page.evaluate(async (h) => { try { return (await fetch(h)).ok; } catch (e) { return false; } }, href), 'blob URL je opozvan').toBe(false);
});

// ── 4) dvoklik ──────────────────────────────────────────────────────────────────────────────────
test('dvoklik: sustavno dijeljenje se pozove jednom', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'dijeli');
  await gostDoKraja(page);
  await gumbDijeli(page).dblclick();
  await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(1);
  await page.waitForTimeout(600);        // dokaz izostanka: ni naknadni drugi poziv (share traje 300 ms)
  expect(await page.evaluate(() => window.__share.poziva)).toBe(1);
});

// ── 5) prijavljen, server-izazov, nadimak ───────────────────────────────────────────────────────
for (const [opis, handle] of [['nadimak od 30 znakova', IMENO_30], ['nadimak s HTML-om', '<img src=x onerror="window.__x=1">']]) {
  test('prijavljen (server-izazov), ' + opis + ': dijeli, bez teksta pitanja/odgovora, bez ubrizgavanja', async ({ page }) => {
    test.setTimeout(60000);
    const greske = [];
    page.on('pageerror', (e) => greske.push(String(e)));
    await prijavljenDoKraja(page, 'dijeli', handle);
    await expect(gumbDijeli(page)).toBeVisible();
    await gumbDijeli(page).click();
    await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(1);
    const a = await page.evaluate(async () => { const z = window.__share.args[0]; return { ...z, dekod: await z.dekod }; });
    expect(a.tip).toBe('image/png');
    expect([a.dekod.w, a.dekod.h]).toEqual([1080, 1350]);
    expect(a.dekod.sredina[3]).toBe(255);
    expect(a.velicina).toBeGreaterThan(10 * 1024);
    const sve = JSON.stringify([a.title, a.text, a.url]);
    expect(sve).not.toContain(TEKST_PITANJA.slice(0, 20));
    expect(sve).not.toContain(TEKST_ODGOVORA);
    expect(sve).not.toContain('student@primjer.hr');
    // ime se crta u canvas: ništa od njega ne smije postati element ni skripta
    expect(await page.locator('img[onerror], img[src="x"]').count()).toBe(0);
    expect(await page.evaluate(() => window.__x)).toBeUndefined();
    expect(greske).toEqual([]);

    // nacrtaj IZRAVNO s tim imenom (js/igra.js danas šalje ime: null, pa ga gornji tok nikad ne dotakne): mora nacrtati sliku,
    // ime mora ući u sliku (drugo ime → drukčiji PNG), a HTML se ne interpretira (canvas crta tekst)
    const izravno = await page.evaluate(async (ime) => {
      const baza = { predmetId: 'te2', predmetIme: 'Test', km: 123, stanica: 'Opatija', cilj: false, pitanja: 4, tocnih: 1, izazov: true };
      const hash = async (b) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1', await b.arrayBuffer()))).map((x) => x.toString(16).padStart(2, '0')).join('');
      const b1 = await window.SokratIgraKartica.nacrtaj({ ...baza, ime });
      const b2 = await window.SokratIgraKartica.nacrtaj({ ...baza, ime: 'Drugo_ime' });
      const b0 = await window.SokratIgraKartica.nacrtaj({ ...baza, ime: null });
      const bmp = await createImageBitmap(b1);
      return { jeBlob: b1 instanceof Blob, tip: b1.type, velicina: b1.size, w: bmp.width, h: bmp.height, h1: await hash(b1), h2: await hash(b2), h0: await hash(b0) };
    }, handle);
    expect(izravno).toMatchObject({ jeBlob: true, tip: 'image/png', w: 1080, h: 1350 });
    expect(izravno.velicina).toBeGreaterThan(10 * 1024);
    expect(izravno.h1, 'ime se crta: drugo ime daje drugu sliku').not.toBe(izravno.h2);
    expect(izravno.h1, 'ime se crta: sa i bez imena slike se razlikuju').not.toBe(izravno.h0);
    expect(await page.locator('img[onerror], img[src="x"]').count()).toBe(0);
    expect(await page.evaluate(() => window.__x)).toBeUndefined();
    expect(greske).toEqual([]);
  });
}

// ── 6) jezik ────────────────────────────────────────────────────────────────────────────────────
test('EN sučelje: gumb „Share result"; HR sučelje: drugi tekst', async ({ page }) => {
  test.setTimeout(90000);
  await pripremi(page, 'dijeli', { lang: 'en' });
  await gostDoKraja(page);
  await expect(gumbDijeli(page)).toHaveText(/share result/i);
  const enTekst = (await gumbDijeli(page).innerText()).trim();

  const hr = await page.context().newPage();
  await pripremi(hr, 'dijeli', { lang: 'hr' });
  await gostDoKraja(hr);
  const hrTekst = (await gumbDijeli(hr).innerText()).trim();
  expect(hrTekst, 'HR tekst gumba postoji i razlikuje se od EN').toBeTruthy();
  expect(hrTekst).not.toBe(enTekst);
  await hr.close();
});

// ── 7) telefon 320 px ───────────────────────────────────────────────────────────────────────────
test('telefon 320 px: kraj igre s gumbom za dijeljenje bez vodoravnog prelijevanja', async ({ browser, baseURL }) => {
  test.setTimeout(90000);
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce', baseURL });
  const page = await ctx.newPage();
  await pripremi(page, 'dijeli', { lang: 'en' });
  await gostDoKraja(page);
  await expect(gumbDijeli(page)).toBeVisible();
  const m = await page.evaluate(() => {
    const r = document.querySelector('.igra-ploca--kraj .igra-podijeli-rezultat').getBoundingClientRect();
    return { sw: document.documentElement.scrollWidth, iw: window.innerWidth, lijevo: r.left, desno: r.right };
  });
  expect(m.sw, 'nema vodoravnog prelijevanja').toBeLessThanOrEqual(m.iw);
  expect(m.lijevo).toBeGreaterThanOrEqual(0);
  expect(m.desno, 'gumb staje u širinu ekrana').toBeLessThanOrEqual(m.iw);
  await ctx.close();
});

// ── 8) mreža: dijeljenje ne izlazi van ──────────────────────────────────────────────────────────
test('klik na dijeljenje: nijedan zahtjev prema vanjskom hostu ni prema bazi', async ({ page, baseURL }) => {
  test.setTimeout(90000);
  await pripremi(page, 'dijeli');
  await gostDoKraja(page);
  const izvan = [];
  const rpc = [];
  const host = new URL(baseURL).host;
  page.on('request', (r) => {
    const u = new URL(r.url());
    if (u.protocol === 'blob:' || u.protocol === 'data:') return;
    if (u.host !== host) izvan.push(r.method() + ' ' + r.url());
    if (/\/rpc\//.test(u.pathname)) rpc.push(r.url());
  });
  await gumbDijeli(page).click();
  await expect.poll(() => page.evaluate(() => window.__share.poziva), { timeout: 15000 }).toBe(1);
  await expect(gumbDijeli(page)).toBeEnabled({ timeout: 5000 });
  expect(izvan, 'nema zahtjeva na tuđi host').toEqual([]);
  expect(rpc, 'nema poziva baze').toEqual([]);
});
