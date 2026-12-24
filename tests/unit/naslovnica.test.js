// WIDGETI 4/5: naslovnica ima ISTU granicu PRIJENOSA i vrste kao slike gradiva (`block-editor-media.js`).
// Granica IZVORNE datoteke je zasebna i veća (naslovnica smanjuje sliku na uređaju, urednik ne).
// Pokreni: `npm run test:unit`.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const citaj = (f) => fs.readFileSync(path.join(__dirname, '..', '..', 'js', f), 'utf8');
const win = {};
new Function('window', citaj('naslovnica.js'))(win);
const { provjeri, provjeriPrijenos, mjere, NAJVISE_BAJTOVA, NAJVISE_IZVORNIH, VRSTE } = win.SokratNaslovnica._;
const editor = citaj('block-editor-media.js');
const granica = /UPLOAD_MAX_BYTES = ([^;]+);/.exec(editor)[1];
const vrste = /UPLOAD_EXT = (\{[^}]+\});/.exec(editor)[1];

assert.strictEqual(NAJVISE_BAJTOVA, new Function('return ' + granica)(), 'granica prijenosa');
assert.deepStrictEqual(VRSTE, new Function('return ' + vrste)(), 'dopuštene vrste');
assert.strictEqual(NAJVISE_IZVORNIH, 25 * 1024 * 1024, 'granica izvorne datoteke');

// izvorna datoteka
assert.strictEqual(provjeri(null), 'errType');
assert.strictEqual(provjeri({ type: 'image/svg+xml', size: 10 }), 'errType');
assert.strictEqual(provjeri({ type: 'application/pdf', size: 10 }), 'errType');
assert.strictEqual(provjeri({ type: '', name: 'a.txt', size: 10 }), 'errType');
assert.strictEqual(provjeri({ type: '', name: 'IMG_1.HEIC', size: 10 }), null);
assert.strictEqual(provjeri({ type: 'image/heic', size: 10 }), null);
assert.strictEqual(provjeri({ type: 'image/jpeg', size: NAJVISE_IZVORNIH }), null);
assert.strictEqual(provjeri({ type: 'image/jpeg', size: NAJVISE_IZVORNIH + 1 }), 'errSizeSource');

// ono što se prenosi
assert.strictEqual(provjeriPrijenos({ type: 'image/heic', size: 10 }), 'errType');
assert.strictEqual(provjeriPrijenos({ type: 'image/jpeg', size: NAJVISE_BAJTOVA + 1 }), 'errSize');
assert.strictEqual(provjeriPrijenos({ type: 'image/jpeg', size: NAJVISE_BAJTOVA }), null);

assert.deepStrictEqual(mjere(4000, 3000), { w: 1600, h: 1200 });
assert.deepStrictEqual(mjere(3000, 4000), { w: 1200, h: 1600 });
assert.deepStrictEqual(mjere(800, 600), { w: 800, h: 600 });
assert.deepStrictEqual(mjere(20000, 2), { w: 1600, h: 1 });

console.log('=== naslovnica (WIDGETI 4): OK ===');
