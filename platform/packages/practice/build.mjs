// Bundles the practice engine (src/) into ONE ES module for the static site:
//   ../../../js/vendor/practice-engine.js
// The site has no build step (CLAUDE.md), so the output is committed like a vendored library.
//
//   pnpm --filter @sokrat/practice build          write the file
//   pnpm --filter @sokrat/practice build:check    fail if the committed file differs from the source
//
// Deterministic on purpose: no timestamps, esbuild pinned exactly in package.json.
import { build, version } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', '..', '..', 'js', 'vendor', 'practice-engine.js');
const check = process.argv.includes('--check');

// The hash of the source files goes into the header, so a stale vendored file is visible without a rebuild.
function sourceHash() {
  const files = [];
  const walk = d => { for (const f of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = join(d, f.name);
    if (f.isDirectory()) walk(p); else files.push(p);
  } };
  walk(join(here, 'src'));
  const h = createHash('sha256');
  for (const f of files) h.update(relative(here, f).split('\\').join('/')).update('\0').update(readFileSync(f)).update('\0');
  return h.digest('hex').slice(0, 16);
}

const banner = `/* GENERATED FILE, DO NOT EDIT BY HAND.
 * Practice engine for Sokrat Study "Vježbaj" (primary-school practice), bundled as one ES module.
 * Source:   platform/packages/practice/src  (source hash ${sourceHash()})
 * Rebuild:  cd platform && pnpm --filter @sokrat/practice build
 * Drift:    cd platform && pnpm --filter @sokrat/practice build:check   (also run by npm run check:practice)
 * Bundler:  esbuild ${version}
 * Committed like a vendored library because the site has no build step. */
`;

const res = await build({
  entryPoints: [join(here, 'src', 'index.ts')],
  bundle: true,
  format: 'esm',
  target: 'es2020',
  platform: 'browser',
  minify: false,
  legalComments: 'none',
  banner: { js: banner },
  write: false,
  logLevel: 'warning',
});
const body = res.outputFiles[0].text;
// A hash of everything above it, so check:practice in the site repo catches a hand edit to the bundle
// without esbuild (Leon's review, #59).
const text = body + `/* body hash ${createHash('sha256').update(body).digest('hex').slice(0, 16)} */\n`;

if (check) {
  const have = existsSync(out) ? readFileSync(out, 'utf8') : null;
  if (have !== text) {
    console.error('js/vendor/practice-engine.js is out of date with platform/packages/practice/src.');
    console.error('Run: cd platform && pnpm --filter @sokrat/practice build   then commit the file.');
    process.exit(1);
  }
  console.log('practice-engine.js matches its source.');
} else {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text);
  console.log(`wrote ${relative(join(here, '..', '..', '..'), out)} (${text.length} bytes)`);
}
