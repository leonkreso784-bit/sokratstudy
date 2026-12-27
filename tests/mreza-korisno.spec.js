// MREŽA M3 (3/3): glas „korisno", „Spremi na policu" i „Iz zajednice" na kopiji.
//
// Backend je lažni (`helpers/mreza-lazni-m3.js`).
const { test, expect } = require('@playwright/test');
const { ID, P1, P2, NOVA_POLICA, KOPIJA, MRTVA, OBICNI, XSS, pripremi } = require('./helpers/mreza-lazni-m3');

const idi = (page, hash) => page.evaluate((h) => { location.hash = h; }, hash);
const naObjavu = async (page, o) => {
  const st = await pripremi(page, o);
  await idi(page, '#/zajednica/' + st.sid + '/' + ID);
  await expect(page.locator('#zajednica-page a[data-mod="flashcards"]')).toBeVisible();
  return st;
};
const zovi = (st, ime) => st.pozivi.filter((p) => p.ime === ime);

test.describe('glas „korisno"', () => {
  test('uključi pa isključi: aria-pressed i broj; jedan `objava_korisnost` i poslije osvjezi', async ({ page }) => {
    const st = await naObjavu(page);
    const b = page.locator('#mrezaKorisno');
    await expect(b).toHaveAttribute('aria-pressed', 'false');
    await expect(b).toContainText('4');
    await b.click();
    await expect(b).toHaveAttribute('aria-pressed', 'true');
    await expect(b.locator('.mreza-korisno-broj')).toHaveText('5');
    await b.click();
    await expect(b).toHaveAttribute('aria-pressed', 'false');
    await expect(b.locator('.mreza-korisno-broj')).toHaveText('4');
    expect(zovi(st, 'oznaci_korisno').map((p) => p.args)).toEqual([{ p_id: ID, p_korisno: true }, { p_id: ID, p_korisno: false }]);
    await page.evaluate(() => { SokratMreza.osvjezi(); SokratMreza.osvjezi(); });
    await page.waitForTimeout(400);
    await expect(page.locator('.mreza-korisnost')).toHaveCount(1);
    expect(zovi(st, 'objava_korisnost')).toHaveLength(1);
    expect(st.errors).toEqual([]);
  });

  test('klik i dolazak podataka mijenjaju samo svoj kontejner: tuđi upis na ekranu ostaje', async ({ page }) => {
    let pusti;
    const ceka = new Promise((ok) => { pusti = ok; });
    const st = await naObjavu(page, { korisnost: () => ceka.then(() => ({ korisno: 4, moj_glas: false, spremljeno: null })) });
    const uTekst = () => page.evaluate(() => {
      const a = document.querySelector('#mojTekst');
      return { isti: a === window.__polje, vrijednost: a && a.value, main: document.querySelector('#zajednicaRoot main') === window.__main };
    });
    await page.evaluate(() => {
      const t = document.createElement('textarea');
      t.id = 'mojTekst';
      document.querySelector('#zajednicaRoot main').appendChild(t);
      window.__polje = t;
      window.__main = t.parentNode;
    });
    await page.locator('#mojTekst').fill('nedovršen komentar');
    pusti();
    await page.locator('#mrezaKorisno').click();
    await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#mrezaSpremi').click();
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremljeno')).toBeVisible();
    expect(await uTekst()).toEqual({ isti: true, vrijednost: 'nedovršen komentar', main: true });
    expect(zovi(st, 'objava_citaj')).toHaveLength(1);
  });

  test('broj u retku popisa dolazi iz mog stanja kad stavka još ne zna za glas; inače server', async ({ page }) => {
    let mojGlas = false;
    const stavka = () => ({ id: ID, naslov: 'Objava', autor: 'ana', brojke: {}, verzija: 1, korisno: mojGlas ? 9 : 4, moj_glas: mojGlas,
      objavljeno: '2026-12-01T10:00:00Z', izmijenjeno: '2026-12-01T10:00:00Z', moja: false });
    const st = await pripremi(page, { popis: () => ({ ukupno: 1, od: 0, objave: [stavka()] }) });
    const broj = page.locator('#zajednica-page a.lesson-card .mreza-korisno span');
    await idi(page, '#/zajednica/' + st.sid);
    await expect(broj).toHaveText('4');
    await page.locator('#zajednica-page a.lesson-card').click();
    await page.locator('#mrezaKorisno').click();
    await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'true');
    await idi(page, '#/zajednica/' + st.sid);
    await expect(broj).toHaveText('5');              // stavka kaže moj_glas:false
    mojGlas = true;
    await idi(page, '#/zajednica');
    await idi(page, '#/zajednica/' + st.sid);
    await expect(broj).toHaveText('9');              // stavka zna za glas → njezin broj
  });

  test('ime police i kursor prežive `osvjezi`', async ({ page }) => {
    await naObjavu(page, { nodes: [] });
    await page.locator('#mrezaSpremi').click();
    const ime = page.locator('#mrezaPolicaIme');
    await ime.fill('Zajednica');
    await ime.evaluate((e) => e.setSelectionRange(3, 3));
    await page.evaluate(() => SokratMreza.osvjezi());
    await expect(ime).toBeFocused();
    await expect(ime).toHaveValue('Zajednica');
    await expect(ime).toHaveAttribute('data-fokus', 'mrezaPolicaIme');
    expect(await ime.evaluate((e) => [e.selectionStart, e.selectionEnd])).toEqual([3, 3]);
  });

  test('glas_limit: „pričekaj", stanje ostaje', async ({ page }) => {
    await naObjavu(page, { glas: () => ({ status: 429, tijelo: { code: '53400', message: 'glas_limit: pričekaj trenutak' } }) });
    const b = page.locator('#mrezaKorisno');
    await b.click();
    await expect(page.locator('.mreza-korisno-poruka')).toHaveText('Pričekaj malo pa pokušaj ponovno.');
    await expect(b).toHaveAttribute('aria-pressed', 'false');
    await expect(b.locator('.mreza-korisno-broj')).toHaveText('4');
  });

  test('autor: samo broj, bez gumba i bez spremanja', async ({ page }) => {
    await naObjavu(page, { moja: true });
    await expect(page.locator('.mreza-korisnost .mreza-korisno')).toContainText('4');
    await expect(page.locator('#mrezaKorisno')).toHaveCount(0);
    await expect(page.locator('#mrezaSpremi')).toHaveCount(0);
  });

  test('gost: broj i poziv na prijavu, bez gumba', async ({ page }) => {
    await naObjavu(page, { prijavljen: false, korisnost: () => ({ korisno: 4, moj_glas: null, spremljeno: null }) });
    await expect(page.locator('.mreza-korisnost .mreza-korisno')).toContainText('4');
    await expect(page.locator('#mrezaKorisno')).toHaveCount(0);
    await expect(page.locator('#mrezaSpremi')).toHaveCount(0);
    await page.locator('.mreza-korisno-prijava').click();
    await expect(page.locator('#authModal')).toBeVisible();
  });

  test('stari backend (PGRST202): ništa se ne crta i nema greške', async ({ page }) => {
    const st = await naObjavu(page, { korisnost: () => ({ status: 404, tijelo: { code: 'PGRST202', message: 'nema funkcije' } }) });
    await expect.poll(() => zovi(st, 'objava_korisnost').length).toBe(1);   // inače je prazno i dok se čeka
    await page.waitForTimeout(400);
    await expect(page.locator('.mreza-korisnost')).toBeEmpty();
    expect(st.errors).toEqual([]);
  });
});

test.describe('spremi na policu', () => {
  const otvoriPanel = async (page) => {
    await page.locator('#mrezaSpremi').click();
    await expect(page.locator('#mrezaPolica')).toBeVisible();
  };

  test('izbor police → Edge dobiva {objava, polica} → poruka i poveznica koja otvara kopiju', async ({ page }) => {
    const st = await naObjavu(page, { nodes: [
      { id: P1, parent_id: null, kind: 'folder', name: 'Ispiti' }, { id: P2, parent_id: P1, kind: 'folder', name: XSS },
      { id: KOPIJA, parent_id: P2, kind: 'study', name: 'Kopija', position: 0 }] });
    await expect(page.locator('.mreza-spremi-napomena')).toHaveText('Kopija je privatna, autor ostaje naveden dok je objava javna.');
    await otvoriPanel(page);
    await expect(page.locator('#mrezaPolica option')).toHaveText(['Ispiti', 'Ispiti / ' + XSS, 'Nova polica…']);
    await expect(page.locator('#mrezaPolicaIme')).toBeHidden();
    await page.locator('#mrezaPolica').selectOption(P2);
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremljeno')).toContainText('Spremljeno na policu.');
    expect(st.edge.map((e) => e.tijelo)).toEqual([{ objava: ID, polica: P2 }]);
    expect(st.edge[0].auth).toBe('Bearer e30.e30.e30');
    expect(zovi(st, 'create_node')).toEqual([]);
    const a = page.locator('.mreza-spremljeno a.mreza-otvori');
    await expect(a).toHaveAttribute('href', new RegExp('#/subject/node%3A' + KOPIJA));
    await a.click();
    await expect(page).toHaveURL(new RegExp('#/subject/node%3A' + KOPIJA + '/content'));
    await expect(page.locator('#study-page')).toHaveClass(/active/);
    expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
    expect(st.errors).toEqual([]);
  });

  test('„Otvori" ne vraća korisnika koji je otišao dok je kopija stizala', async ({ page }) => {
    let pusti;
    const ceka = new Promise((ok) => { pusti = ok; });
    const st = await naObjavu(page, { korisnost: () => ({ korisno: 4, moj_glas: false, spremljeno: KOPIJA }), nodes: [{ id: KOPIJA, parent_id: null, kind: 'study', name: 'Kopija', position: 0 }] });
    let trazeno = 0;
    await page.route('**/rest/v1/nodes?**', async (route) => { trazeno++; await ceka; return route.fallback(); });
    await page.locator('a.mreza-otvori').click();
    await expect.poll(() => trazeno).toBeGreaterThan(0);
    await idi(page, '#/pocetna');
    await expect(page.locator('#pocetna-page')).toHaveClass(/active/);
    pusti();
    await page.waitForFunction(() => Object.keys(subjectDataMap).some((k) => k.indexOf('node:') === 0));
    await page.waitForTimeout(400);
    await expect(page.locator('#pocetna-page')).toHaveClass(/active/);
    expect(st.errors).toEqual([]);
  });

  test('nova polica: create_node pa Edge s njezinim id-om; poslije pada nema druge istoimene', async ({ page }) => {
    const st = await naObjavu(page, { nodes: [], edge: (n) => (n === 1
      ? { status: 500, tijelo: { error: 'spremanje_palo' } } : { tijelo: { node: KOPIJA, nova: true, verzija: 1 } }) });
    await otvoriPanel(page);
    await expect(page.locator('#mrezaPolicaIme')).toBeVisible();
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-greska')).toHaveText('Upiši naziv.');
    await page.locator('#mrezaPolicaIme').fill('Zajednica');
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-greska')).toHaveText('Nešto je pošlo po zlu. Pokušaj ponovno.');
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremljeno')).toContainText('Spremljeno na policu.');
    expect(zovi(st, 'create_node').map((p) => p.args)).toEqual([{ p_parent: null, p_kind: 'folder', p_name: 'Zajednica' }]);
    expect(st.edge.map((e) => e.tijelo)).toEqual([{ objava: ID, polica: NOVA_POLICA }, { objava: ID, polica: NOVA_POLICA }]);
  });

  test('nova:false: „Već je na tvojoj polici" s istom poveznicom', async ({ page }) => {
    await naObjavu(page, { edge: () => ({ tijelo: { node: KOPIJA, nova: false, verzija: 1 } }) });
    await otvoriPanel(page);
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremljeno')).toContainText('Već je na tvojoj polici.');
    await expect(page.locator('.mreza-spremljeno a')).toHaveAttribute('href', new RegExp('node%3A' + KOPIJA));
  });

  test('već spremljeno: odmah „Na tvojoj polici · Otvori", bez gumba', async ({ page }) => {
    const st = await naObjavu(page, { korisnost: () => ({ korisno: 1, moj_glas: true, spremljeno: KOPIJA }) });
    await expect(page.locator('a.mreza-otvori')).toHaveText('Na tvojoj polici · Otvori');
    await expect(page.locator('#mrezaSpremi')).toHaveCount(0);
    await expect(page.locator('#mrezaKorisno')).toHaveAttribute('aria-pressed', 'true');
    expect(st.edge).toEqual([]);
  });

  test('429 spremi_limit i 409 spremi_promijenjena (ponovno učitaj objavu)', async ({ page }) => {
    const st = await naObjavu(page, { edge: (n) => (n === 1 ? { status: 429, tijelo: { error: 'spremi_limit' } }
      : { status: 409, tijelo: { error: 'spremi_promijenjena' } }) });
    await otvoriPanel(page);
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-greska')).toHaveText('Dosegnuo si 20 spremanja u 24 sata. Pokušaj sutra.');
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-greska')).toContainText('Autor je objavio novu verziju.');
    await page.locator('.mreza-spremi-ponovno').click();
    await expect.poll(() => zovi(st, 'objava_citaj').length).toBe(2);
    await expect(page.locator('#mrezaSpremi')).toBeVisible();
  });

  test('objava_nema i node_kvota imaju svoje poruke', async ({ page }) => {
    await naObjavu(page, { edge: (n) => (n === 1 ? { status: 404, tijelo: { error: 'objava_nema' } }
      : { status: 403, tijelo: { error: 'node_kvota' } }) });
    await otvoriPanel(page);
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-greska')).toHaveText('Ovaj materijal nije dostupan.');
    await page.locator('#mrezaSpremiPotvrdi').click();
    await expect(page.locator('.mreza-spremi-greska')).toContainText('Dosegnuta je granica');
  });

  test('tipkovnica: fokus ide gumb → izbor police → „Otvori", nikad na vrh stranice', async ({ page }) => {
    let pusti;
    const ceka = new Promise((ok) => { pusti = ok; });   // odgovor stoji dok se ne izmjeri fokus za vrijeme spremanja
    const st = await naObjavu(page, { edge: () => ceka.then(() => ({ tijelo: { node: KOPIJA, nova: true, verzija: 1 } })) });
    const fokus = () => page.evaluate(() => document.activeElement.id || document.activeElement.tagName);
    await page.locator('#mrezaSpremi').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#mrezaPolica')).toBeFocused();
    await page.locator('#mrezaSpremiPotvrdi').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#mrezaSpremiPotvrdi')).toHaveAttribute('aria-disabled', 'true');
    expect(await fokus(), 'dok sprema, fokus ostaje na gumbu').toBe('mrezaSpremiPotvrdi');
    pusti();
    await expect(page.locator('#mrezaOtvori')).toBeFocused();
    expect(st.errors).toEqual([]);
  });

  test('tipkovnica: korisnik koji ode drugamo dok se police učitavaju zadržava svoj fokus', async ({ page }) => {
    await naObjavu(page);
    await page.locator('#mrezaSpremi').focus();
    await page.evaluate(() => {
      const t = document.createElement('textarea');
      t.id = 'mojTekst';
      document.querySelector('#zajednicaRoot main').appendChild(t);
      document.querySelector('#mrezaSpremi').click();
      t.focus();
    });
    await expect(page.locator('#mrezaPolica')).toBeVisible();
    await expect(page.locator('#mojTekst')).toBeFocused();
  });

  test('tipkovnica: „Pokušaj ponovno" predaje fokus gumbu „Korisno"', async ({ page }) => {
    let palo = true;
    await naObjavu(page, { korisnost: () => { return palo ? { status: 500, tijelo: { message: 'palo' } } : { korisno: 4, moj_glas: false, spremljeno: null }; } });
    await page.locator('#mrezaKorisnostPonovi').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#mrezaKorisnostPonovi')).toBeFocused();   // opet palo: isti gumb
    palo = false;
    await page.keyboard.press('Enter');
    await expect(page.locator('#mrezaKorisno')).toBeFocused();
  });

  test('320 px: glas i panel ne šire stranicu', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await naObjavu(page, { nodes: [{ id: P1, parent_id: null, kind: 'folder', name: 'Polica'.repeat(20) }] });
    await otvoriPanel(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
});

test.describe('„Iz zajednice" na kopiji', () => {
  const NODES = [
    { id: KOPIJA, parent_id: null, kind: 'study', name: 'Kopija', position: 0 },
    { id: MRTVA, parent_id: null, kind: 'study', name: 'Mrtva', position: 1 },
    { id: OBICNI, parent_id: null, kind: 'study', name: 'Moje', position: 2 }
  ];
  const izvor = (args) => ({ tijelo: [
    { node: KOPIJA, objava: ID, predmet: 'te2', autor: XSS },
    { node: MRTVA, objava: null, predmet: null, autor: null }
  ].filter((x) => args.p_nodes.includes(x.node)) });
  const red = (page, id) => page.locator('#myMaterials .mm-row[data-mm-id="' + id + '"]');

  test('polica: živa → poveznica, mrtva → bez poveznice, obična → ništa; jedan poziv', async ({ page }) => {
    const st = await pripremi(page, { nodes: NODES, izvor });
    await idi(page, '#/materials');
    const a = red(page, KOPIJA).locator('a.mreza-izvor');
    await expect(a).toHaveText('Iz zajednice · @' + XSS);
    await expect(a).toHaveAttribute('href', '#/zajednica/te2/' + ID);
    await expect(red(page, MRTVA).locator('span.mreza-izvor')).toHaveText('Iz zajednice');
    await expect(red(page, MRTVA).locator('a')).toHaveCount(0);
    await expect(red(page, OBICNI).locator('.mreza-izvor')).toHaveCount(0);
    await expect(page.locator('#myMaterials img')).toHaveCount(0);
    await page.evaluate(() => window.renderMaterialsText());   // precrtavanje ne zove bazu
    await expect(a).toHaveCount(1);
    expect(zovi(st, 'materijal_izvor').map((p) => p.args.p_nodes.slice().sort())).toEqual([[KOPIJA, MRTVA, OBICNI]]);
    expect(await page.evaluate(() => window.__pwned)).toBeUndefined();
    expect(st.errors).toEqual([]);
  });

  test('stari backend (PGRST202): polica bez oznake i bez greške', async ({ page }) => {
    const st = await pripremi(page, { nodes: NODES, izvor: () => ({ status: 404, tijelo: { code: 'PGRST202', message: 'nema' } }) });
    await idi(page, '#/materials');
    await expect(red(page, KOPIJA)).toBeVisible();
    await expect.poll(() => zovi(st, 'materijal_izvor').length).toBe(1);
    await expect(page.locator('.mreza-izvor')).toHaveCount(0);
    expect(st.errors).toEqual([]);
  });

  test('zaglavlje materijala: oznaka na kopiji, nestaje na običnom', async ({ page }) => {
    const st = await pripremi(page, { nodes: NODES, izvor });
    await idi(page, '#/subject/node%3A' + KOPIJA + '/content');
    await expect(page.locator('#homeIzvor a.mreza-izvor')).toHaveText('Iz zajednice · @' + XSS);
    await idi(page, '#/subject/node%3A' + OBICNI + '/content');
    await expect.poll(() => zovi(st, 'materijal_izvor').some((p) => p.args.p_nodes[0] === OBICNI)).toBe(true);
    await expect(page.locator('#homeIzvor')).toHaveCount(0);
    expect(st.errors).toEqual([]);
  });
});
