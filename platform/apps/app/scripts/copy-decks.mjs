// Copies public Sokrat deck JSON from the sokratstudy fork into assets/decks/<slug>/.
// Usage: SOKRATSTUDY_DIR=<fork clone> node scripts/copy-decks.mjs <slug>...
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.SOKRATSTUDY_DIR;
if (!root) {
  console.error('SOKRATSTUDY_DIR is required (path to the sokratstudy fork clone)');
  process.exit(1);
}
const slugs = process.argv.slice(2);
if (slugs.length === 0) {
  console.error('usage: copy-decks.mjs <slug>...');
  process.exit(1);
}
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'decks');

for (const slug of slugs) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`bad slug: ${slug}`);
  const src = resolve(root, 'data', 'json', slug);
  if (src.includes('_materials')) throw new Error(`refusing a path containing _materials: ${src}`);
  const dest = join(out, slug);
  mkdirSync(dest, { recursive: true });
  for (const f of readdirSync(src).filter((n) => n.endsWith('.json'))) {
    const from = join(src, f);
    if (from.includes('_materials')) throw new Error(`refusing a path containing _materials: ${from}`);
    copyFileSync(from, join(dest, f));
    console.log(`${slug}/${f}`);
  }
}
