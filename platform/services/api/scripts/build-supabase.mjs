/**
 * Bundles the API into supabase/functions/sokrat-api/api.js, the file Supabase runs. Its deploy cannot follow this
 * workspace's imports, so the bundle is committed, like js/vendor/practice-engine.js.
 *   pnpm build:supabase            writes it        pnpm build:supabase --check    fails when it is out of date
 */
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const read = (p) => readFileSync(at(p), 'utf8');
const out = at('../../../../supabase/functions/sokrat-api/api.js');
const version = {
  pg: JSON.parse(read('../package.json')).dependencies.pg,
  unpdf: JSON.parse(read('../../../packages/connectors/package.json')).dependencies.unpdf,
};

const res = await build({
  entryPoints: [at('../src/supabase-entry.ts')],
  absWorkingDir: at('..'),
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'neutral',
  mainFields: ['module', 'main'],
  conditions: ['import', 'module'],
  target: 'es2022',
  legalComments: 'none',
  charset: 'utf8',
  define: { __SUPABASE_CA__: JSON.stringify(read('../../../../scripts/lib/supabase-root-ca.pem')) },
  plugins: [{
    name: 'deno-packages',
    setup(b) {
      // Deno fetches these itself, at the exact versions of the lockfile.
      b.onResolve({ filter: /^(pg|unpdf)$/ }, (a) => ({ path: `npm:${a.path}@${version[a.path]}`, external: true }));
      b.onResolve({ filter: /^node:/ }, (a) => ({ path: a.path, external: true }));
      // Neon has no place in this build; only db.ts mentions it, for the Worker and the scripts.
      b.onResolve({ filter: /^@neondatabase\/serverless$/ }, () => ({ path: 'neon', namespace: 'empty' }));
      b.onLoad({ filter: /.*/, namespace: 'empty' }, () => ({ contents: 'export const neon = undefined;' }));
    },
  }],
});
const text = `// GENERATED FILE, DO NOT EDIT BY HAND. Source: platform/services/api/src/supabase-entry.ts\n`
  + `// Build: cd platform && pnpm --filter @sokrat/api build:supabase\n${res.outputFiles[0].text}`;

if (process.argv.includes('--check')) {
  let now = '';
  try { now = readFileSync(out, 'utf8'); } catch { /* missing reads as out of date */ }
  if (now !== text) {
    console.error('supabase/functions/sokrat-api/api.js is out of date: pnpm --filter @sokrat/api build:supabase');
    process.exit(1);
  }
  console.log('sokrat-api bundle is up to date');
} else {
  mkdirSync(at('../../../../supabase/functions/sokrat-api'), { recursive: true });
  writeFileSync(out, text);
  console.log(`wrote sokrat-api/api.js (${Math.round(text.length / 1024)} KB)`);
}
