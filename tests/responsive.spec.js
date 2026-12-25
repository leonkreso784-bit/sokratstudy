// Vizualni / responsive test: ulazi u Learn sekciju svakog predmeta na iPhone
// dimenzijama i traži HORIZONTALNI OVERFLOW (sadržaj koji viri izvan ekrana).
// Pokreni: `npm run test:responsive`  (ili `npx playwright test`)
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const SHOT_DIR = path.join(__dirname, '..', 'test-results', 'learn-shots');
fs.mkdirSync(SHOT_DIR, { recursive: true });

// Vrati popis { subjectId, lessonId } — prva lekcija svakog predmeta koja ima sadržaj.
async function getSubjectsWithContent(page) {
  return await page.evaluate(() => {
    const out = [];
    for (const s of window.SOKRAT_CATALOG.subjects) {
      const lesson = (s.lessons || []).find((l) => window.SokratCatalog.resolveDataVar(s.id, l.id));
      if (lesson) out.push({ subjectId: s.id, name: s.name, lessonId: lesson.id });
    }
    return out;
  });
}

// Mjeri overflow unutar Learn sekcije + cijele stranice.
// `deviceWidth` je KONFIGURIRANA širina ekrana; window.innerWidth se može naduti
// kad stranica prelije pa ga ne smijemo koristiti kao referencu.
async function measureOverflow(page, deviceWidth) {
  return await page.evaluate((deviceWidth) => {
    const vw = deviceWidth;
    const scope = document.getElementById('learn') || document.body;
    const selfOverflow = [];
    const beyond = [];
    const selOf = (el) => {
      let s = el.tagName.toLowerCase();
      if (el.id) s += '#' + el.id;
      if (el.className && typeof el.className === 'string') {
        const c = el.className.trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.');
        if (c) s += '.' + c;
      }
      return s;
    };
    scope.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (el.scrollWidth > el.clientWidth + 1) {
        selfOverflow.push({ sel: selOf(el), scrollW: el.scrollWidth, clientW: el.clientWidth, text: (el.textContent || '').trim().slice(0, 50) });
      }
      if (r.right > vw + 1) {
        beyond.push({ sel: selOf(el), right: Math.round(r.right), w: Math.round(r.width), text: (el.textContent || '').trim().slice(0, 50) });
      }
    });
    const docScrollW = document.documentElement.scrollWidth;
    const innerWidth = window.innerWidth;
    return {
      vw,
      innerWidth,
      docScrollW,
      // overflow ako stvarni sadržaj ili napuhani innerWidth premaši širinu ekrana
      pageOverflow: Math.max(docScrollW, innerWidth) > vw + 1,
      selfOverflow: selfOverflow.slice(0, 20),
      beyond: beyond.slice(0, 20),
    };
  }, deviceWidth);
}

test('Learn section has no horizontal overflow on iPhone widths', async ({ page }, testInfo) => {
  // Mjeri se RASPORED, ne mreža: prazan odgovor baze šalje loader odmah na datoteke (isto gradivo). Bez toga jedan spor
  // odgovor Supabasea obori obilazak svih predmeta.
  await page.route('**/rest/v1/subject_content*', (r) => r.fulfill({
    status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }));
  await page.goto('/');
  await page.waitForFunction(() => window.SOKRAT_CATALOG && window.SokratCatalog && window.navigateTo);

  const subjects = await getSubjectsWithContent(page);
  expect(subjects.length).toBeGreaterThan(0);
  // Test obilazi SVAKI predmet iz kataloga, pa mu rok raste s katalogom: fiksnih 120 s pao je na CI-ju
  // (landscape) kad je katalog narastao 50 -> 56 (PFRI, 2026-11-16). ~5 s po predmetu + start.
  testInfo.setTimeout(30000 + subjects.length * 5000);

  const deviceWidth = page.viewportSize().width;
  const report = [];

  for (const s of subjects) {
    // `initStudyPage` je asinkron. Čeka se da stigne OVA lekcija, ne „neka kartica": kartice prethodnog predmeta
    // ostaju u DOM-u dok se nova učitava, pa je dotadašnji uvjet bio ispunjen odmah i mjerio se pogrešan predmet —
    // tako je BUG-065 prolazio zeleno.
    await page.evaluate(({ subjectId, lessonId }) => {
      window.navigateTo('study', { subject: subjectId, lesson: lessonId });
    }, s);

    await page.waitForFunction((k) => ucitanaLekcija === k, `${s.subjectId}|${s.lessonId}`, { timeout: 15000 });
    await page.evaluate(() => window.switchSection('learn'));
    await page.waitForSelector('#learn .learn-card', { state: 'visible', timeout: 10000 });
    // Dok traje ulazna animacija ekrana, animirani okvir reže ono što viri: preljev se pojavi tek kad ona završi (BUG-065).
    await page.waitForTimeout(100);   // da animacija stigne početi
    await page.waitForFunction(() => {
      const learn = document.getElementById('learn');
      return !document.getAnimations().some((a) => a.playState === 'running' && a.effect
        && a.effect.getComputedTiming().endTime !== Infinity && a.effect.target && a.effect.target.contains(learn));
    }, null, { timeout: 5000 });

    const m = await measureOverflow(page, deviceWidth);
    const tag = `${testInfo.project.name} · ${s.subjectId}`;
    report.push({ tag, vw: m.vw, innerWidth: m.innerWidth, docScrollW: m.docScrollW, pageOverflow: m.pageOverflow, self: m.selfOverflow, beyond: m.beyond });

    // Snimka je PRILOG za otklanjanje grešaka, ne tvrdnja: uzima se samo kad ima preljeva, i njezin neuspjeh ne ruši
    // branu (renderer zna odbiti snimku najduljih Learna). Snimanje svih predmeta probilo je rok u landscapeu (CI, 25.12.).
    if (m.pageOverflow) {
      await page.screenshot({ path: path.join(SHOT_DIR, `${testInfo.project.name}__${s.subjectId}.png`) })
        .catch((e) => console.log(`  (snimka nije uspjela za ${tag}: ${String(e.message).split('\n')[0]})`));
    }
  }

  // Ispis čitljivog izvještaja
  console.log(`\n===== OVERFLOW REPORT [${testInfo.project.name}] =====`);
  for (const r of report) {
    const flag = r.pageOverflow ? '❌ OVERFLOW' : '✓ ok';
    console.log(`${flag}  ${r.tag}  deviceW=${r.vw} innerWidth=${r.innerWidth} docScrollW=${r.docScrollW}`);
    if (r.pageOverflow || r.beyond.length || r.self.length) {
      r.beyond.slice(0, 6).forEach((b) => console.log(`     beyond → ${b.sel}  right=${b.right} w=${b.w}  "${b.text}"`));
      r.self.slice(0, 6).forEach((b) => console.log(`     self   → ${b.sel}  scrollW=${b.scrollW} clientW=${b.clientW}  "${b.text}"`));
    }
  }

  const overflowing = report.filter((r) => r.pageOverflow);
  expect.soft(overflowing, `Predmeti s horizontalnim overflowom: ${overflowing.map((r) => r.tag).join(', ')}`).toEqual([]);
});
