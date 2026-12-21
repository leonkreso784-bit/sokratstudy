// U8.2 — STUDIO EDITOR E2E (STAGING): novi „Studio" (#editor-page) → learn blok-editor.
// Trajni regresijski spec (pravilo #8): pokreće se SAMO u `authenticated` projektu sa STAGING_*
// (staging seedan: node scripts/seed-staging.js te2). SVE ostaje u DRAFTU (nikad Objavi) → staging DB NETAKNUT.
//
// Dokazuje da U8.2 radi na Studio-kostima: uđi u Studio → odaberi te2 iz STABLA → „Uredi" (draft) →
// learn v1 kategorija → „Uredi kao blokove" (sigurna migracija content→legacy-html blok) → block-editor
// se montira → dodaj blok kroz ＋ → draft-brojač raste → Odbaci. Jedan draft/publish engine (studioBridge).
const { test, expect } = require('@playwright/test');
// T6: editor ima vlastitu adresu — gdje točno, zna helper (jedno mjesto, ne sedamnaest).
const { otvoriStudio } = require('./helpers/studio-entry');

// Studio od #68 prati jezik sučelja; ovi testovi tvrde HRVATSKE nazive (izbornik blokova, traka),
// pa jezik zakucaju na hr — inače bi na engleskom uređaju tražili „Tekst" a vidjeli „Text".
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('sokrat-ui-lang', 'hr'); } catch (e) { /* private */ } });
});

/** Uđi u Studio i otvori te2 skriptu iz stabla. */
async function openStudioLesson(page) {
  await otvoriStudio(page);
  await page.waitForSelector('#editor-page.active #stTree .st-row');
  // rasklopi sve čvorove pa klikni te2 lekciju
  await page.evaluate(() => { document.querySelectorAll('#stTree .st-node').forEach(n => n.classList.add('open')); });
  const leaf = page.locator('#stTree .st-row[data-subj="te2"][data-lesson]').first();
  await expect(leaf).toHaveCount(1);
  const subj = await leaf.getAttribute('data-subj');
  const lesson = await leaf.getAttribute('data-lesson');
  await leaf.click();
  await page.waitForSelector('#stCanvas .st-head h1');
  return { subj, lesson };
}

test('U8.2 — Studio learn: Uredi → migracija v1→blokovi → dodaj blok → draft raste → Odbaci', async ({ page }) => {
  await openStudioLesson(page);

  // read-only preview najprije (U8.1): learn kv postoji, Uredi gumb ponuđen
  await expect(page.locator('#stCanvas .st-pane[data-pane="learn"]')).toHaveCount(1);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });

  // → uđi u draft-mod (svjež staging payload + base_version)
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });
  await expect(page.locator('#stPublish:not([hidden])')).toHaveCount(1);
  await expect(page.locator('#stDiscard:not([hidden])')).toHaveCount(1);

  // learn tab (ako nije aktivan)
  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();

  // te2 learn = v1 → „Uredi kao blokove" (sigurna migracija; sadržaj ostaje kao prvi blok)
  const migrate = page.locator('#stCanvas .st-migrate').first();
  await expect(migrate).toHaveCount(1);
  await migrate.click();

  // block-editor montiran; migracija = 1 op → draft dirty
  await page.waitForSelector('#stCanvas .be-mount .be-root', { timeout: 20000 });
  await expect(page.locator('#stCanvas .be-mount .be-block')).toHaveCount(1); // legacy-html blok
  await expect(page.locator('#stDraftChip.dirty')).toHaveCount(1);

  // dodaj TEKST blok kroz ＋ (bigplus → izbornik → Tekst) → 2 bloka
  await page.locator('#stCanvas .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Tekst' }).click();
  await expect(page.locator('#stCanvas .be-mount').first().locator('.be-block')).toHaveCount(2);

  // presloži: ↓ na prvom bloku → i dalje 2 bloka (dokaz da reorderBlocks op prolazi)
  await page.locator('#stCanvas .be-mount .be-block').first().locator('[data-be-act="down"]').click();
  await expect(page.locator('#stCanvas .be-mount').first().locator('.be-block')).toHaveCount(2);

  // Odbaci (draft dirty) → čist izlaz; staging nikad nije pisan
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.3 — Studio kartice: Uredi → Dodaj (modal) → uredi ✎ → obriši 🗑 (draft-only, tab očuvan)', async ({ page }) => {
  await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  // → Kartice tab (edit-mod = admin kontrole na stavkama)
  const cardsTab = page.locator('#stCanvas .st-tab[data-mode="cards"]');
  await expect(cardsTab).toHaveCount(1);
  await cardsTab.click();
  await page.waitForSelector('#stCanvas .st-pane[data-pane="cards"].on');
  const pane = page.locator('#stCanvas .st-pane[data-pane="cards"]');

  // Dodaj karticu (reuse admin modal preko data-admin-add) → spremi
  await pane.locator('[data-admin-add][data-type="flashcard"]').first().click();
  await page.waitForSelector('#adminEditModal #adminEditQ');
  await page.fill('#adminEditQ', 'U83-pitanje');
  await page.fill('#adminEditA', 'U83-odgovor');
  await page.click('#adminEditSave');
  // onDraftChanged re-render → nova kartica vidljiva, chip dirty, TAB očuvan (Kartice još aktivan)
  await expect(pane.locator('.st-edit-item', { hasText: 'U83-pitanje' })).toHaveCount(1);
  await expect(page.locator('#stDraftChip.dirty')).toHaveCount(1);
  await expect(page.locator('#stCanvas .st-tab[data-mode="cards"].on')).toHaveCount(1);

  // Uredi (✎) → promijeni odgovor
  await pane.locator('.st-edit-item', { hasText: 'U83-pitanje' }).locator('[data-admin-edit]').click();
  await page.waitForSelector('#adminEditModal #adminEditA');
  await page.fill('#adminEditA', 'U83-odgovor-2');
  await page.click('#adminEditSave');
  await expect(pane.locator('.st-edit-item', { hasText: 'U83-odgovor-2' })).toHaveCount(1);

  // Obriši (🗑) → potvrda → nema je
  await pane.locator('.st-edit-item', { hasText: 'U83-pitanje' }).locator('[data-admin-del]').click();
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await expect(pane.locator('.st-edit-item', { hasText: 'U83-pitanje' })).toHaveCount(0);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.4a — Studio learn: dodaj Tekst blok → upiši → bold (traka) → runs u draftu → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  // learn tab + migracija prve v1 kategorije → block-editor se montira
  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj Tekst (paragraph) blok kroz ＋
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Tekst' }).click();
  const editable = page.locator('#stCanvas .be-mount .be-block').last().locator('[data-be-field="text"]');
  await expect(editable).toHaveCount(1);

  // UPIŠI tekst → blur → focusout serijalizira u draft (plain string)
  await editable.click();
  await page.keyboard.type('Bold tekst ovdje');
  await page.locator('#stCanvas .st-head h1').click();  // klik izvan = blur
  const hasPlain = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    if (!d) return false;
    return Object.keys(d.working).some((k) => {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      return Array.isArray(blks) && blks.some((b) => b.text === 'Bold tekst ovdje');
    });
  }, sel);
  expect(hasPlain).toBe(true);

  // BOLD: selektiraj sav tekst polja → traka se pojavi → klik B → blur → runs s b:true
  await editable.click();
  await page.evaluate(() => {
    const blocks = document.querySelectorAll('#stCanvas .be-mount .be-block');
    const el = blocks[blocks.length - 1].querySelector('[data-be-field="text"]');
    const r = document.createRange(); r.selectNodeContents(el);
    const sel = document.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    document.dispatchEvent(new Event('selectionchange'));
  });
  await page.waitForSelector('.be-toolbar.on', { timeout: 5000 });
  await page.locator('.be-toolbar .be-tb[data-be-fmt="bold"]').click();
  await page.locator('#stCanvas .st-head h1').click();  // blur → serijalizacija
  const isBold = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    return Object.keys(d.working).some((k) => {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      return Array.isArray(blks) && blks.some((b) =>
        Array.isArray(b.text) && b.text.some((run) => run.b && /Bold tekst/.test(run.text)));
    });
  }, sel);
  expect(isBold).toBe(true);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.4b — Studio learn: boja (traka) + link (prompt) → runs u draftu → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  // learn tab + migracija prve v1 kategorije → block-editor
  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj Tekst blok + upiši
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Tekst' }).click();
  const editable = page.locator('#stCanvas .be-mount .be-block').last().locator('[data-be-field="text"]');
  await editable.click();
  await page.keyboard.type('Boja i link tekst');
  await page.locator('#stCanvas .st-head h1').click();

  // helper: selektiraj sav tekst zadnjeg polja → traka se pojavi
  const selectAllLast = async () => {
    await editable.click();
    await page.evaluate(() => {
      const blocks = document.querySelectorAll('#stCanvas .be-mount .be-block');
      const el = blocks[blocks.length - 1].querySelector('[data-be-field="text"]');
      const r = document.createRange(); r.selectNodeContents(el);
      const s = document.getSelection(); s.removeAllRanges(); s.addRange(r);
      document.dispatchEvent(new Event('selectionchange'));
    });
    await page.waitForSelector('.be-toolbar.on', { timeout: 5000 });
  };
  const runHas = (pred) => page.evaluate(({ s, src }) => {
    const fn = new Function('run', 'return (' + src + ')(run);');
    const d = window.SokratDraft.get(s.subj, s.lesson);
    return Object.keys(d.working).some((k) => {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      return Array.isArray(blks) && blks.some((b) => Array.isArray(b.text) && b.text.some(fn));
    });
  }, { s: sel, src: pred.toString() });

  // BOJA: zeleni swatch → blur → run color:'green'
  await selectAllLast();
  await page.locator('.be-toolbar .be-tb[data-be-color="green"]').click();
  await page.locator('#stCanvas .st-head h1').click();
  expect(await runHas((run) => run.color === 'green')).toBe(true);

  // LINK: prompt (dialog) prihvati goli domen → sanitizeLink doda https:// → run href
  page.once('dialog', (d) => d.accept('example.com/x'));
  await selectAllLast();
  await page.locator('.be-toolbar .be-tb[data-be-linkact]').click();
  await page.locator('#stCanvas .st-head h1').click();
  expect(await runHas((run) => !!run.href && /example\.com/.test(run.href))).toBe(true);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.7 — Studio learn: dodaj Sliku → UPLOAD datoteke → Storage URL u draftu → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj Slika blok kroz ＋
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Slika' }).click();
  const imgBlock = page.locator('#stCanvas .be-mount .be-block').last();
  const fileInput = imgBlock.locator('[data-be-imgfile]');
  await expect(fileInput).toHaveCount(1);

  // PRAVI UPLOAD: postavi malenu PNG datoteku na (skriveni) file-input → change → upload u staging Storage.
  //   1×1 transparentni PNG (validan; prolazi validateImageFile + bucket MIME/size); RLS admin-insert radi
  //   jer smo prijavljeni kao staging test-admin. Datoteka ostaje u staging bucketu (potrošan) — draft = Odbaci.
  const PNG_B64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  await fileInput.setInputFiles({ name: 'u8-7-test.png', mimeType: 'image/png', buffer: Buffer.from(PNG_B64, 'base64') });

  // pričekaj uspjeh (status „✓ Preneseno") — mrežni upload na staging Storage
  await expect(imgBlock.locator('[data-be-imgstatus].is-ok')).toBeVisible({ timeout: 30000 });

  // draft-blok src = pravi lesson-images public URL (dokaz da je upload prošao kroz RLS)
  const src = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    let found = '';
    Object.keys(d.working).forEach((k) => {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) blks.forEach((b) => { if (b.type === 'image' && b.src && /lesson-images/.test(b.src)) found = b.src; });
    });
    return found;
  }, sel);
  expect(src).toMatch(/\/storage\/v1\/object\/public\/lesson-images\//);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.5b — Studio learn: dodaj Video → zalijepi YouTube link → draft url + facade → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj Video blok kroz ＋
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Video' }).click();
  const urlInput = page.locator('#stCanvas .be-mount .be-block').last().locator('[data-be-mfield="url"]');
  await expect(urlInput).toHaveCount(1);

  // zalijepi YouTube link → blur → change
  await urlInput.fill('https://youtu.be/dQw4w9WgXcQ');
  await page.locator('#stCanvas .st-head h1').click();
  const hasUrl = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    return Object.keys(d.working).some((k) => {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      return Array.isArray(blks) && blks.some((b) => b.type === 'video' && b.url === 'https://youtu.be/dQw4w9WgXcQ');
    });
  }, sel);
  expect(hasUrl).toBe(true);

  // preview = facade (klik-za-učitavanje; NULA YT-poziva prije klika)
  const block = page.locator('#stCanvas .be-mount .be-block').last();
  await expect(block.locator('.lb-video__play')).toHaveCount(1);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.5c — Studio learn: dodaj Formulu → upiši LaTeX → draft tex+display → KaTeX preview → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj Formula blok kroz ＋
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Formula' }).click();
  const fblock = page.locator('#stCanvas .be-mount .be-block').last();
  // U8.9a: tex se unosi kroz <math-field> (MathLive, vizualno) — ne sirovi <input>.
  const mathField = fblock.locator('math-field[data-be-mathfield="tex"]');
  await expect(mathField).toHaveCount(1);
  // pričekaj da MathLive (CDN, lijeno) upgrade-a element I da ga naš adapter ožiči (_beMF = listeneri spojeni)
  await page.waitForFunction(() => {
    const mf = document.querySelector('#stCanvas .be-mount math-field[data-be-mathfield="tex"]');
    return !!(mf && mf._beMF && typeof mf.value !== 'undefined');
  }, null, { timeout: 20000 });
  // postavi LaTeX kroz MathLive .value + dispatch → commit u draft. MathLive NORMALIZIRA LaTeX
  // (npr. makne razmake) → NE tvrdimo točan string, samo da jezgra „mc" stigne u draft.
  await mathField.evaluate((el) => {
    el.value = 'E = mc^2';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  const draft = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) {
        const f = blks.find((b) => b.type === 'formula' && b.tex && /mc/.test(b.tex));
        if (f) return { tex: f.tex, display: f.display };
      }
    }
    return null;
  }, sel);
  expect(draft).not.toBeNull();
  expect(draft.tex).toContain('mc');          // MathLive LaTeX-izlaz stigao u draft (tex)
  expect(draft.display).toBe(true);           // default = veliki blok

  // preview živi kroz JEDAN renderer (.lb-formula)
  await expect(fblock.locator('.be-media__preview .lb-formula')).toHaveCount(1);
  // KaTeX je STVARNO tipografirao (renderMath prošao) — .katex output, ne sirovi \[…\] tekst
  await expect(fblock.locator('.be-media__preview .katex').first()).toBeVisible({ timeout: 10000 });

  // isključi „veliki blok" → display:false (inline); tex mora PREŽIVJETI (nije u istom patchu)
  await fblock.locator('[data-be-mcheck="display"]').uncheck();
  const after = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) { const f = blks.find((b) => b.type === 'formula' && b.tex && /mc/.test(b.tex)); if (f) return { tex: f.tex, display: f.display }; }
    }
    return null;
  }, sel);
  expect(after).not.toBeNull();               // tex preživio uncheck (updateLearnBlock ne dira nespomente ključeve)
  expect(after.display).toBe(false);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.5d — Studio learn: dodaj Tablicu → upiši ćelije → +red/+stupac → toggle header → preview → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // čitač tablice iz drafta
  const readTable = () => page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) { const t = blks.find((b) => b.type === 'table'); if (t) return { header: t.header || null, rows: t.rows }; }
    }
    return null;
  }, sel);
  const tblock = () => page.locator('#stCanvas .be-mount .be-block').last();

  // dodaj Tablica blok (default 2×2 + zaglavlje)
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Tablica' }).click();
  await expect(tblock().locator('.be-tgrid')).toHaveCount(1);

  // upiši header-ćeliju (r=-1,c=0) + tijelo-ćeliju (r=0,c=0) → blur → change
  await tblock().locator('[data-be-tr="-1"][data-be-tc="0"]').fill('Pojam');
  await tblock().locator('[data-be-tr="0"][data-be-tc="0"]').fill('Vrijednost');
  await page.locator('#stCanvas .st-head h1').click();  // blur
  const t1 = await readTable();
  expect(t1).not.toBeNull();
  expect(t1.header[0]).toBe('Pojam');
  expect(t1.rows[0][0]).toBe('Vrijednost');
  expect(t1.rows.length).toBe(2);       // default 2 reda
  expect(t1.header.length).toBe(2);     // default 2 stupca

  // ＋ red → 3 reda (upisane vrijednosti sačuvane)
  await tblock().locator('[data-be-tact="addrow"]').click();
  const t2 = await readTable();
  expect(t2.rows.length).toBe(3);
  expect(t2.rows[0][0]).toBe('Vrijednost');

  // ＋ stupac → 3 stupca
  await tblock().locator('[data-be-tact="addcol"]').click();
  const t3 = await readTable();
  expect(t3.header.length).toBe(3);
  expect(t3.rows[0].length).toBe(3);

  // isključi zaglavlje → header uklonjen (null/undefined), rows ostaju
  await tblock().locator('[data-be-tcheck="header"]').uncheck();
  const t4 = await readTable();
  expect(t4.header == null).toBe(true);
  expect(t4.rows.length).toBe(3);

  // živi preview kroz JEDAN renderer (.lb-table)
  await expect(tblock().locator('.be-media__preview .lb-table')).toHaveCount(1);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.5e — Studio learn: callout varijanta+naslov · slika resize-ručkom → draft width → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // čitač zadnjeg bloka danog tipa iz drafta
  const readBlock = (type) => page.evaluate(({ s, type }) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) { const b = blks.filter((x) => x.type === type).pop(); if (b) return b; }
    }
    return null;
  }, { s: sel, type });

  // CALLOUT: dodaj Isticanje → klik varijante 'tip' → draft variant; naslov kroz mfield → draft title
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Isticanje' }).click();
  let cblock = page.locator('#stCanvas .be-mount .be-block').last();
  await cblock.locator('[data-be-cvar="tip"]').click();          // → op + draw()
  cblock = page.locator('#stCanvas .be-mount .be-block').last(); // re-render → svjež locator
  await expect(cblock.locator('.be-cvar.on[data-be-cvar="tip"]')).toHaveCount(1);
  let cb = await readBlock('callout');
  expect(cb.variant).toBe('tip');
  await cblock.locator('[data-be-mfield="title"]').fill('Zlatno pravilo');
  await page.locator('#stCanvas .st-head h1').click();           // blur = change
  cb = await readBlock('callout');
  expect(cb.title).toBe('Zlatno pravilo');

  // SLIKA: dodaj → lokalni asset (preview STVARNO renderira) → resize-ručka drag → draft width 10–99
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Slika' }).click();
  const iblock = page.locator('#stCanvas .be-mount .be-block').last();
  // src je SKRIVEN (U8.7: nema URL-paste, samo upload) → postavi ga programski + okini `change` = isti
  // save-put; lokalni asset da preview STVARNO renderira (bez mrežnog uploada) → resize-ručka se pojavi.
  await iblock.locator('[data-be-mfield="src"]').evaluate((el) => {
    el.value = '/assets/logo.svg';
    el.dispatchEvent(new Event('change', { bubbles: true }));
  });
  // pričekaj da se slika STVARNO rasporedi (layout) prije drag-a — inače boundingBox=0 → width se ne izračuna
  await expect(iblock.locator('.be-media__preview .lb-figure__img')).toBeVisible();
  const handle = iblock.locator('[data-be-imgresize]');
  await expect(handle).toHaveCount(1);
  // resize drag = deterministički sintetički pointer-slijed na ručki (pouzdanije od page.mouse u headlessu);
  //   vozi PRAVI put: container pointerdown → imageResizePointerDown → document pointermove/up → applyOp{width}.
  //   povlačenje ULIJEVO (−220px) < startPct(100) → width 10–99.
  await handle.evaluate((h) => {
    const r = h.getBoundingClientRect();
    const cy = r.top + r.height / 2, cx = r.left + r.width / 2;
    const mk = (type, x) => new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: cy, pointerId: 1, button: 0 });
    h.dispatchEvent(mk('pointerdown', cx));
    document.dispatchEvent(mk('pointermove', cx - 220));
    document.dispatchEvent(mk('pointerup', cx - 220));
  });
  const ib = await readBlock('image');
  expect(typeof ib.width).toBe('number');
  expect(ib.width).toBeGreaterThanOrEqual(10);
  expect(ib.width).toBeLessThanOrEqual(99);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.10 — Studio tablica: paste TSV → grid izgrađen · Enter dodaje red · Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  const readTable = () => page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) { const t = blks.find((b) => b.type === 'table'); if (t) return { header: t.header || null, rows: t.rows }; }
    }
    return null;
  }, sel);
  const tblock = () => page.locator('#stCanvas .be-mount .be-block').last();

  // dodaj Tablicu (default 2×2 + zaglavlje)
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Tablica' }).click();
  await expect(tblock().locator('.be-tgrid')).toHaveCount(1);

  // PASTE: simuliraj clipboard TSV (3×3) u prvu tijelo-ćeliju → paste-handler izgradi grid.
  // (Playwright ne može puniti pravi OS-clipboard pouzdano → dispatch ClipboardEvent s DataTransfer.)
  const bodyCell = tblock().locator('[data-be-tr="0"][data-be-tc="0"]');
  await bodyCell.click();
  await bodyCell.evaluate((el) => {
    const tsv = 'Pojam\tGodina\tUdio\nHoteli\t2019\t42%\nKampovi\t2020\t18%';
    const dt = new DataTransfer();
    dt.setData('text/plain', tsv);
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  });
  // header-mod je uključen (default) → prvi red = zaglavlje, ostatak = 2 reda × 3 stupca
  const t1 = await readTable();
  expect(t1.header).toEqual(['Pojam', 'Godina', 'Udio']);
  expect(t1.rows.length).toBe(2);
  expect(t1.rows[0]).toEqual(['Hoteli', '2019', '42%']);
  expect(t1.rows[1][0]).toBe('Kampovi');

  // Enter u zadnjem redu → dodaje novi red (Excel-osjećaj)
  const lastCell = tblock().locator('[data-be-tr="1"][data-be-tc="0"]');
  await lastCell.click();
  await lastCell.press('Enter');
  const t2 = await readTable();
  expect(t2.rows.length).toBe(3);          // dodan prazan red

  // preview kroz JEDAN renderer
  await expect(tblock().locator('.be-media__preview .lb-table')).toHaveCount(1);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.5f — Studio: boja sekcije kvadratićem → updateCategory u draftu + akcent nasljeđen → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();

  // kvadratići uz naslov prve sekcije (edit-mod)
  const dots = page.locator('#stCanvas .st-cdots').first();
  await expect(dots).toHaveCount(1);
  const catId = await dots.locator('[data-st-catcolor]').first().getAttribute('data-st-cat');
  await dots.locator('[data-st-catcolor="#10b981"]').click();     // zeleni iz palete

  // draft: kategorija ima novu boju (updateCategory op prošao)
  const color = await page.evaluate(({ s, catId }) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    return d.working[catId] && d.working[catId].color;
  }, { s: sel, catId });
  expect(color).toBe('#10b981');
  await expect(page.locator('#stDraftChip.dirty')).toHaveCount(1);

  // re-render: aktivni kvadratić .on + akcent (--st-acc) nasljeđen na sekciju
  await expect(page.locator('#stCanvas .st-cdot.on[data-st-catcolor="#10b981"]').first()).toBeVisible();
  const acc = await page.evaluate(() => {
    const el = document.querySelector('#stCanvas .st-learn-cat');
    return el ? (el.getAttribute('style') || '') : '';
  });
  expect(acc).toContain('#10b981');

  // i kartice-tab nasljeđuje istu boju: aktivan kvadratić NAŠE kategorije + akcent na njezinim stavkama
  const cardsTab = page.locator('#stCanvas .st-tab[data-mode="cards"]');
  if (await cardsTab.count()) {
    await cardsTab.click();
    await page.waitForSelector('#stCanvas .st-pane[data-pane="cards"].on');
    const cardAcc = await page.evaluate((catId) => {
      const dot = Array.from(document.querySelectorAll('#stCanvas .st-pane[data-pane="cards"] .st-cdots .st-cdot.on'))
        .find((d) => d.getAttribute('data-st-cat') === catId);
      if (!dot) return { dotOn: false, itemStyle: null };
      // stavke NAŠE kategorije = siblings nakon njezinog st-seclbl do sljedećeg st-seclbl
      let el = dot.closest('.st-seclbl') && dot.closest('.st-seclbl').nextElementSibling;
      let itemStyle = null;
      while (el && !el.classList.contains('st-seclbl')) {
        if (el.classList.contains('st-edit-item')) { itemStyle = el.getAttribute('style') || ''; break; }
        el = el.nextElementSibling;
      }
      return { dotOn: true, itemStyle };
    }, catId);
    expect(cardAcc.dotOn).toBe(true);                       // draft-boja vidljiva i u kartice-panelu
    if (cardAcc.itemStyle !== null) expect(cardAcc.itemStyle).toContain('#10b981');  // akcent nasljeđen (ako kat ima kartica)
  }

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('U8.9b — Studio learn: paleta (Photomath keypad) ubaci razlomak u math-field → draft tex (\\frac) → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj Formula blok
  await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
  await page.waitForSelector('.be-menu .be-menu-item');
  await page.locator('.be-menu .be-menu-item', { hasText: 'Formula' }).click();
  const fblock = page.locator('#stCanvas .be-mount .be-block').last();

  // paleta prisutna + math-field spreman (MathLive lijeno učitan + naš adapter ožičen)
  await expect(fblock.locator('.be-mathpad')).toHaveCount(1);
  await page.waitForFunction(() => {
    const mf = document.querySelector('#stCanvas .be-mount math-field[data-be-mathfield="tex"]');
    return !!(mf && mf._beMF && typeof mf.insert === 'function');
  }, null, { timeout: 20000 });

  // KLIK na razlomak u paleti → MathLive insert \frac{…}{…} → change → commit u draft
  await fblock.locator('.be-mathpad [data-be-mathins*="frac"]').first().click();

  // math-field vrijednost sadrži \frac (MathLive ubacio template)
  await expect.poll(async () => page.evaluate(() => {
    const mf = document.querySelector('#stCanvas .be-mount math-field[data-be-mathfield="tex"]');
    try { return mf ? mf.value : ''; } catch (_) { return ''; }
  }), { timeout: 10000 }).toContain('frac');

  // draft tex isto sadrži \frac (commit prošao)
  const draftTex = await page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const cat = d.working[k];
      const blks = cat && typeof cat === 'object' && cat.learn && cat.learn.blocks;
      if (Array.isArray(blks)) { const f = blks.find((b) => b.type === 'formula' && b.tex && /frac/.test(b.tex)); if (f) return f.tex; }
    }
    return null;
  }, sel);
  expect(draftTex).not.toBeNull();
  expect(draftTex).toContain('frac');

  // preview tipografiran KROZ JEDAN renderer i prazne kutije (\placeholder) su □, NE crveni
  // KaTeX-error tekst (math.js makro) — dokaz da fix radi na student-putu (renderMath).
  await expect(fblock.locator('.be-media__preview .katex').first()).toBeVisible({ timeout: 10000 });
  await expect(fblock.locator('.be-media__preview .katex-error')).toHaveCount(0);

  // Odbaci
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('K1 (F7) — Studio: uredljiv naslov sekcije → updateCategory {name} u draftu → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.waitForSelector('#stCanvas .st-pane[data-pane="learn"].on');

  // contenteditable naslov prve learn-sekcije (kvadratić)
  const nameEl = page.locator('#stCanvas .st-pane[data-pane="learn"] .st-learn-cathead .st-cat-name').first();
  await expect(nameEl).toBeVisible();
  const catId = await nameEl.getAttribute('data-st-catname');
  const before = await page.evaluate(({ s, catId }) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    return d.working[catId] && d.working[catId].name;
  }, { s: sel, catId });

  // triple-click = označi cijeli naslov → utipkaj novi → Enter potvrđuje (blur → focusout commit)
  const NEW = 'K1 Naslov ' + Date.now();
  await nameEl.click({ clickCount: 3 });
  await page.keyboard.type(NEW);
  await page.keyboard.press('Enter');

  // draft: kategorija ima novi name (updateCategory op prošao, plain-text)
  const after = await page.evaluate(({ s, catId }) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    return d.working[catId] && d.working[catId].name;
  }, { s: sel, catId });
  expect(after).toBe(NEW);
  expect(after).not.toBe(before);
  await expect(page.locator('#stDraftChip.dirty')).toHaveCount(1);

  // Odbaci → čist izlaz (staging nikad pisan; draft-only)
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('K6 (F7) — Studio learn: povuci-ispusti blok (ručka ⠿) → redoslijed u draftu → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });

  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.locator('#stCanvas .st-migrate').first().click();        // v1 → 1 legacy-html blok
  await page.waitForSelector('#stCanvas .be-mount .be-root');

  // dodaj još 2 bloka (Naslov, pa Tekst) → 3 bloka za preslagivanje
  for (const label of ['Naslov', 'Tekst']) {
    await page.locator('#stCanvas .be-mount .be-bigplus').first().click();
    await page.waitForSelector('.be-menu .be-menu-item');
    await page.locator('.be-menu .be-menu-item', { hasText: label }).click();
  }
  await expect(page.locator('#stCanvas .be-mount').first().locator('.be-block')).toHaveCount(3);

  // redoslijed id-eva iz drafta (prva kategorija s blokovima)
  const readOrder = () => page.evaluate((s) => {
    const d = window.SokratDraft.get(s.subj, s.lesson);
    for (const k of Object.keys(d.working)) {
      const c = d.working[k];
      const blks = c && typeof c === 'object' && c.learn && c.learn.blocks;
      if (Array.isArray(blks) && blks.length) return blks.map((b) => String(b.id));
    }
    return [];
  }, sel);

  const before = await readOrder();
  expect(before.length).toBe(3);

  // povuci PRVI blok za ručku ⠿ ispod zadnjeg → treba postati zadnji
  const firstBlock = page.locator('#stCanvas .be-mount .be-block').first();
  await firstBlock.hover();                                            // otkrij hover-kontrole (⠿ u .be-ctrls)
  const grip = firstBlock.locator('[data-be-drag]');
  await grip.scrollIntoViewIfNeeded();
  const gb = await grip.boundingBox();
  const lastBox = await page.locator('#stCanvas .be-mount .be-block').last().boundingBox();
  await page.mouse.move(gb.x + gb.width / 2, gb.y + gb.height / 2);
  await page.mouse.down();
  await page.mouse.move(gb.x + gb.width / 2, lastBox.y + lastBox.height + 14, { steps: 8 });  // ispod zadnjeg
  await page.mouse.up();                                               // → reorderBlocks op + draw()

  const after = await readOrder();
  expect(after.length).toBe(3);
  expect(after[after.length - 1]).toBe(before[0]);                     // bivši prvi = sad zadnji
  expect(after.slice().sort()).toEqual(before.slice().sort());         // isti skup id-eva (ništa izgubljeno)
  expect(after.join()).not.toBe(before.join());                        // redoslijed se STVARNO promijenio
  await expect(page.locator('#stDraftChip.dirty')).toHaveCount(1);

  // Odbaci → čist izlaz (staging nikad pisan; draft-only)
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});

test('K6b (F7) — Studio learn: povuci-ispusti SEKCIJU (ručka ⠿) → reorderCategories u draftu → Odbaci', async ({ page }) => {
  const sel = await openStudioLesson(page);
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
  await page.click('#stEdit');
  await page.waitForSelector('#stCanvas .st-editing', { timeout: 20000 });
  const learnTab = page.locator('#stCanvas .st-tab[data-mode="learn"]');
  if (await learnTab.count()) await learnTab.click();
  await page.waitForSelector('#stCanvas .st-learn-cat');

  const keys = () => page.evaluate((s) => Object.keys(window.SokratDraft.get(s.subj, s.lesson).working), sel);
  const before = await keys();
  expect(before.length).toBeGreaterThan(2);                            // te2 ima više sekcija

  // draggedId = prva vidljiva learn-sekcija; njen index u ključevima
  const draggedId = await page.locator('#stCanvas .st-learn-cat').first().getAttribute('data-st-cat');
  const beforeIdx = before.indexOf(draggedId);

  // povuci ručku ⠿ prve sekcije prema DNU (auto-scroll odnese je dolje)
  const grip = page.locator('#stCanvas .st-learn-cat').first().locator('[data-st-catdrag]');
  await grip.scrollIntoViewIfNeeded();
  const gb = await grip.boundingBox();
  const cbox = await page.locator('#stCanvas').boundingBox();
  await page.mouse.move(gb.x + gb.width / 2, gb.y + gb.height / 2);
  await page.mouse.down();
  await page.mouse.move(gb.x + gb.width / 2, cbox.y + cbox.height - 24, { steps: 10 });  // u donju edge-zonu → auto-scroll

  // ⚠️ ČEKA SE STANJE, NE VRIJEME (popravljeno 2026-08-19 uz K3).
  // Ovdje su stajala dva fiksna čekanja (700 + 500 ms) i test je bio NESTABILAN: izmjereno
  // **1 prolaz od 3** na nedirnutom kodu (pa 1/4 s izmjenama K3 — dakle jednako, cigla nije
  // bila uzrok, iako je jedan sretan prolaz to isprva sugerirao). Uzrok je u konstrukciji:
  // `startCatDrag` scrolla **14 px po frameu**, a `catDropIndex` se računa iz pozicije
  // pokazivača U TRENUTKU OTPUŠTANJA. Na 60 fps 1200 ms daju ~72 framea (~1000 px), na
  // opterećenom stroju ~24 framea (~336 px) — pa je ishod ovisio o BRZINI STROJA, a ne o
  // tome radi li preslagivanje. *Fiksno čekanje mjeri vrijeme; tvrdnja treba stanje.*
  await page.waitForFunction(() => {
    const c = document.getElementById('stCanvas');
    return !!c && c.scrollTop + c.clientHeight >= c.scrollHeight - 2;   // auto-scroll došao do dna
  }, null, { timeout: 20000 });

  // Cilj je IZRAČUNAT, ne pogođen: tik ispod polovice ZADNJE druge sekcije → `catDropIndex`
  // vrati `others.length`, dakle povučena sekcija sigurno ide na kraj. Time test tvrdi ono
  // što piše („otišla je NIŽE"), umjesto da se nada da ju je scroll odnio dovoljno daleko.
  const ciljY = await page.evaluate((dragged) => {
    const c = document.getElementById('stCanvas');
    const oth = Array.from(c.querySelectorAll('.st-learn-cat'))
      .filter((el) => el.getAttribute('data-st-cat') !== dragged);
    const r = oth[oth.length - 1].getBoundingClientRect();
    const cb = c.getBoundingClientRect();
    return Math.min(cb.bottom - 4, r.top + r.height / 2 + 4);
  }, draggedId);

  await page.mouse.move(gb.x + gb.width / 2, ciljY, { steps: 3 });
  await page.mouse.up();                                               // → reorderCategories op + re-render

  const after = await keys();
  const afterIdx = after.indexOf(draggedId);
  expect(after.slice().sort()).toEqual(before.slice().sort());         // isti skup ključeva (ništa izgubljeno)
  expect(after.join()).not.toBe(before.join());                        // redoslijed se STVARNO promijenio
  expect(afterIdx).toBeGreaterThan(beforeIdx);                         // povučena sekcija otišla NIŽE
  await expect(page.locator('#stDraftChip.dirty')).toHaveCount(1);

  // Odbaci → čist izlaz (staging nikad pisan; draft-only)
  await page.click('#stDiscard');
  await page.waitForSelector('sokrat-confirm .sokrat-confirm__ok', { state: 'visible' });
  await page.click('sokrat-confirm .sokrat-confirm__ok');
  await page.waitForSelector('#stEdit:not([hidden])', { timeout: 20000 });
});
