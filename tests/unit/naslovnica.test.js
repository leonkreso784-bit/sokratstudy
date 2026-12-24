// WIDGETI 4: naslovnica materijala ima ISTA ograničenja prijenosa kao slike gradiva (`block-editor-media.js`).
// Pokreni: `npm run test:unit`.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const citaj = (f) => fs.readFileSync(path.join(__dirname, '..', '..', 'js', f), 'utf8');
const win = {};
new Function('window', citaj('naslovnica.js'))(win);
const { provjeri, NAJVISE_BAJTOVA, VRSTE } = win.SokratNaslovnica._;
const editor = citaj('block-editor-media.js');
const granica = /UPLOAD_MAX_BYTES = ([^;]+);/.exec(editor)[1];
const vrste = /UPLOAD_EXT = (\{[^}]+\});/.exec(editor)[1];

assert.strictEqual(NAJVISE_BAJTOVA, new Function('return ' + granica)(), 'granica veličine');
assert.deepStrictEqual(VRSTE, new Function('return ' + vrste)(), 'dopuštene vrste');
assert.strictEqual(provjeri(null), 'errType');
assert.strictEqual(provjeri({ type: 'image/svg+xml', size: 10 }), 'errType');
assert.strictEqual(provjeri({ type: 'image/heic', size: 10 }), 'errType');
assert.strictEqual(provjeri({ type: 'image/jpeg', size: NAJVISE_BAJTOVA + 1 }), 'errSize');
assert.strictEqual(provjeri({ type: 'image/jpeg', size: NAJVISE_BAJTOVA }), null);

console.log('=== naslovnica (WIDGETI 4): OK ===');
