// BUG-059 (08.12.): dva authed posla na ISTOM staging adminu rušila su jedan drugome testove.
// Brana čita `.github/workflows/ci.yml` i traži oba osigurača — bez njih se kvar vraća tiho.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const yml = fs.readFileSync(path.join(__dirname, '..', '..', '.github', 'workflows', 'ci.yml'), 'utf8');

test('push grane i PR iz nje dijele JEDNU grupu (ime grane, ne ref)', () => {
  assert.match(yml, /^concurrency:\n\s+group: ci-\$\{\{ github\.head_ref \|\| github\.ref_name \}\}/m);
});

test('authed posao ima globalnu grupu bez otkazivanja — jedan staging račun, jedan posao', () => {
  const authed = yml.slice(yml.indexOf('\n  authed:'), yml.indexOf('\n  gate:'));
  assert.match(authed, /concurrency:\s*\n\s+group: authed-staging\s*\n\s+cancel-in-progress: false/);
});
