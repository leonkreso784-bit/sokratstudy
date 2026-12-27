// Rezerva za supabase-js (js/auth.js) mora biti ISTA datoteka kao ona s CDN-a: ista verzija i isti SRI.
// Kriva kopija bi se tiho odbila baš onda kad je jedina.
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(ROOT, 'js', 'auth.js'), 'utf8');
const polje = (ime) => { const m = src.match(new RegExp(ime + ":\\s*'([^']+)'")); assert.ok(m, 'js/auth.js nema ' + ime); return m[1]; };

const verzija = polje('cdnSrc').match(/supabase-js@([\d.]+)\//)[1];
assert.strictEqual(polje('rezervaSrc'), `/vendor/supabase-js/${verzija}/supabase.js`, 'rezerva nosi drugu verziju od CDN-a');
const sri = 'sha384-' + crypto.createHash('sha384').update(fs.readFileSync(path.join(ROOT, polje('rezervaSrc')))).digest('base64');
assert.strictEqual(sri, polje('cdnIntegrity'), 'rezerva nije bajt po bajt ista datoteka');
console.log('  ✓ rezerva supabase-js = CDN datoteka (' + verzija + ')');
