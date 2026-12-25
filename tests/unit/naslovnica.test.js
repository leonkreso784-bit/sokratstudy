// WIDGETI 4/5: granice, vrste i mjere slike stanuju u `js/slika-priprema.js` (naslovnica i urednik gradiva).
// Pokreni: `npm run test:unit`.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const citaj = (f) => fs.readFileSync(path.join(__dirname, '..', '..', 'js', f), 'utf8');
const win = {};
new Function('window', citaj('slika-priprema.js'))(win);
new Function('window', citaj('naslovnica.js'))(win);
const { provjeri, provjeriPrijenos } = win.SokratNaslovnica._;
const { NAJVISE_BAJTOVA, NAJVISE_IZVORNIH } = win.SokratSlika;
const mjere = (w, h) => win.SokratSlika.mjere(w, h, 1600);

assert.strictEqual(NAJVISE_BAJTOVA, 5 * 1024 * 1024, 'granica prijenosa');
assert.strictEqual(NAJVISE_IZVORNIH, 25 * 1024 * 1024, 'granica izvorne datoteke');
assert.ok(!/UPLOAD_MAX_BYTES|UPLOAD_EXT/.test(citaj('block-editor-media.js')), 'urednik nema vlastitu kopiju granica');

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
assert.deepStrictEqual(win.SokratSlika.mjere(4000, 3000, 2400), { w: 2400, h: 1800 });

console.log('=== naslovnica (WIDGETI 4): OK ===');
