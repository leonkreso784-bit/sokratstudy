// BUG-067: „ne postoji" (404) za .js i .css ne smije se pamtiti godinu dana, a sigurnosna zaglavlja moraju stajati i na 404.
//
// Zaglavlje iz `headers` vrijedi za PUTANJU, postojala datoteka ili ne, pa je i 404 bio `immutable`. Faza `hit` u `routes`
// izvodi se samo kad je datoteka nađena. ⚠️ Vercel pravila iz `headers` dopisuje IZA `routes`, dakle u fazu `hit`: izmjereno
// 27.12. da tada CSP nestane sa svake 404 stranice. Zato su SVA zaglavlja u `routes`, a `headers` ne smije postojati.
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const V = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'vercel.json'), 'utf8'));
const GODINA = 'public, max-age=31536000, immutable';

/** Zaglavlja koja bi zahtjev dobio: pravila do prve faze vrijede uvijek, ona iza `hit` samo za postojeću datoteku. */
function zaglavlja(put, postoji) {
  const van = {};
  let faza = null;
  for (const r of V.routes) {
    if (r.handle) { faza = r.handle; assert.strictEqual(faza, 'hit', 'nepoznata faza: ' + faza); continue; }
    assert.strictEqual(r.continue, true, r.src + ': bez `continue` pravilo prekida obradu zahtjeva');
    if (faza === 'hit' && !postoji) continue;
    if (new RegExp(r.src).test(put)) Object.assign(van, r.headers);
  }
  return van;
}

assert.ok(!('headers' in V), '`headers` u vercel.json bi pao u fazu `hit` i skinuo CSP sa svih 404 — piši u `routes`');

for (const put of ['/js/auth.js', '/vendor/supabase-js/2.110.8/supabase.js', '/data/sit/midterm-1.js', '/styles.bundle.css']) {
  assert.strictEqual(zaglavlja(put, true)['Cache-Control'], GODINA, put + ' postoji → pamti se godinu dana');
  assert.strictEqual(zaglavlja(put, false)['Cache-Control'], undefined, put + ' ne postoji → ne pamti se');
}
for (const postoji of [true, false]) {
  assert.strictEqual(zaglavlja('/sw.js', postoji)['Cache-Control'], 'public, max-age=0, must-revalidate', 'sw.js se nikad ne pamti');
  for (const put of ['/', '/js/auth.js', '/predmet/sit.html', '/nema-me.html']) {
    const z = zaglavlja(put, postoji);
    for (const k of ['Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy']) {
      assert.ok(z[k], put + (postoji ? '' : ' (404)') + ' nema ' + k);
    }
  }
}
assert.strictEqual(zaglavlja('/data/json/sit/sitM1.json', true)['Cache-Control'], undefined, 'JSON ostaje na zadanom');
console.log('  ✓ vercel.json: 404 se ne pamti, sigurnosna zaglavlja su i na 404');
