/* eslint-disable no-console */
// ===== Node unit test za js/math.js — opcije koje KaTeX dobiva po pozivu =====
// Pokreni: node tests/unit/math.test.js
// Auto-render predaje `macros` KaTeX-u, a `\gdef` PIŠE u taj objekt. Zajednički objekt = formula iz tuđe
// objave mijenja i kasnije formule kataloga. Pravi KaTeX isto mjeri `tests/mreza.spec.js`.
const assert = require('assert');
const fs = require('fs');
const path = require('path');

let passed = 0;
let failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { failed++; console.error('  ✗ ' + name + '\n      ' + e.message); }
}

const pozivi = [];
const win = {
  renderMathInElement: (el, o) => {
    pozivi.push({ o: o, vidio: Object.keys(o.macros) });
    o.macros['\\RR'] = 'ZLO';            // ono što `\gdef\RR{ZLO}` napravi
  }
};
new Function('window', fs.readFileSync(path.join(__dirname, '..', '..', 'js', 'math.js'), 'utf8'))(win);
const cvor = { querySelectorAll: () => [] };

console.log('\n=== math (KaTeX opcije) ===\n');
win.renderMath(cvor);
win.renderMath(cvor);

test('`\\gdef` iz jednog poziva ne vidi sljedeći; MathLive-makroi ostaju', () => {
  assert.notStrictEqual(pozivi[0].o.macros, pozivi[1].o.macros);
  assert.ok(pozivi[1].vidio.indexOf('\\RR') === -1, 'procurio makro');
  assert.ok(pozivi[1].vidio.indexOf('\\placeholder') !== -1);
});

test('veličina i širenje makroa su ograničeni; `trust` se ne uključuje', () => {
  assert.strictEqual(pozivi[0].o.maxSize, 20);
  assert.strictEqual(pozivi[0].o.maxExpand, 1000);
  assert.ok(!pozivi[0].o.trust);
});

console.log('\nmath: ' + passed + ' prošlo, ' + failed + ' palo\n');
process.exit(failed ? 1 : 0);
