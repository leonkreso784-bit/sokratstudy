/**
 * Moves the API's data between databases (Neon to Supabase). Addresses come from the environment and are never printed;
 * output is table names and row counts only.
 *   FROM_DATABASE_URL=... TO_DATABASE_URL=... pnpm copy-data copy      into an empty target, all or nothing
 *   FROM_DATABASE_URL=... TO_DATABASE_URL=... pnpm copy-data compare   same rows on both sides? (exit 1 if not)
 * After switching the Worker, run compare once: a difference means something was written to the old side meanwhile, or
 * already to the new one.
 */
import { copyAll, differences, sums } from '../src/copy-data';
import { dbFromUrl } from '../src/db';

const { FROM_DATABASE_URL, TO_DATABASE_URL } = process.env;
const cmd = process.argv[2];
if (!FROM_DATABASE_URL || !TO_DATABASE_URL || !['copy', 'compare'].includes(cmd ?? '')) {
  console.error('usage: FROM_DATABASE_URL=... TO_DATABASE_URL=... copy-data copy | compare');
  process.exit(2);
}
const from = dbFromUrl(FROM_DATABASE_URL);
const to = dbFromUrl(TO_DATABASE_URL);
try {
  if (cmd === 'copy') {
    for (const t of await copyAll(from, to)) console.log(`${t.table}: ${t.rows}`);
    console.log('Copied. Both sides match.');
  } else {
    const diff = differences(await sums(from), await sums(to));
    console.log(diff.length ? `Different: ${diff.join(', ')}` : 'Both sides match.');
    if (diff.length) process.exitCode = 1;
  }
} catch (e) {
  // A database error's detail can hold row values, so only its message goes out.
  console.error(e instanceof Error ? e.message : 'error');
  process.exitCode = 1;
} finally {
  await Promise.all([from.close(), to.close()]);
}
