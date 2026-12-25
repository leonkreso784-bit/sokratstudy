#!/usr/bin/env node
/**
 * build-ikone — sve ikone iz JEDNOG znaka (`assets/logo.svg`)
 *
 * ZAŠTO: favikoni i PWA ikone su šest slika istog znaka. Kad se znak promijeni, ručno
 * rađene se raziđu, a to se vidi tek na tuđem telefonu.
 *
 * DVIJE OBITELJI, NAMJERNO:
 *   · favikon (16/32/48) = proziran i obrezan do ruba medaljona: na 16 px svaki prazan piksel boli;
 *   · početni ekran (180/192/512) = PUNA tamna podloga: iOS prozirnost oboji sam, a
 *     manifest ih prijavljuje i kao `maskable`, pa kut mora biti ispunjen.
 *
 * Traži preglednik → NIJE u preflightu; PNG-ovi se commitaju. `npm run build:ikone`
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PODLOGA = '#0f172a'; // ista kao na dosadašnjim ikonama
const RUB = 32;            // medaljon u viewBoxu 1120 počinje na 32

const IKONE = [
  { ime: 'favicon-16x16.png', px: 16 },
  { ime: 'favicon-32x32.png', px: 32 },
  { ime: null, px: 48 },
  { ime: 'apple-touch-icon.png', px: 180, podloga: PODLOGA },
  { ime: 'icon-192.png', px: 192, podloga: PODLOGA },
  { ime: 'icon-512.png', px: 512, podloga: PODLOGA },
];

/** ICO spremnik s PNG slikama (podržan od Windows Viste i u svim preglednicima). */
function ico(slike) {
  const glava = Buffer.alloc(6 + 16 * slike.length);
  glava.writeUInt16LE(1, 2);
  glava.writeUInt16LE(slike.length, 4);
  let pomak = glava.length;
  slike.forEach(({ px, png }, i) => {
    const o = 6 + 16 * i;
    glava.writeUInt8(px, o);
    glava.writeUInt8(px, o + 1);
    glava.writeUInt16LE(1, o + 4);
    glava.writeUInt16LE(32, o + 6);
    glava.writeUInt32LE(png.length, o + 8);
    glava.writeUInt32LE(pomak, o + 12);
    pomak += png.length;
  });
  return Buffer.concat([glava, ...slike.map((s) => s.png)]);
}

async function main() {
  const { chromium } = require('playwright');
  const izvor = fs.readFileSync(path.join(ROOT, 'assets', 'logo.svg'), 'utf8');
  if (!izvor.includes('viewBox="0 0 1120 1120"')) throw new Error('logo.svg nema očekivani viewBox 1120 — provjeri RUB');
  const obrezan = izvor.replace('viewBox="0 0 1120 1120"', `viewBox="${RUB} ${RUB} ${1120 - 2 * RUB} ${1120 - 2 * RUB}"`);

  const browser = await chromium.launch();
  const zaIco = [];
  for (const { ime, px, podloga } of IKONE) {
    const page = await browser.newPage({ viewport: { width: px, height: px }, deviceScaleFactor: 1 });
    await page.setContent(`<style>*{margin:0}html,body{background:${podloga || 'transparent'}}svg{display:block;width:${px}px;height:${px}px}</style>${podloga ? izvor : obrezan}`);
    const png = await page.screenshot({ type: 'png', omitBackground: !podloga });
    await page.close();
    if (ime) {
      fs.writeFileSync(path.join(ROOT, ime), png);
      console.log(`✅ ${ime}  ${px}×${px}  ${(png.length / 1024).toFixed(1)} KB`);
    }
    if (!podloga) zaIco.push({ px, png });
  }
  await browser.close();
  fs.writeFileSync(path.join(ROOT, 'favicon.ico'), ico(zaIco));
  console.log(`✅ favicon.ico  ${zaIco.map((s) => s.px).join('/')}`);
}

main().catch((e) => { console.error('❌', e.message); process.exit(1); });
