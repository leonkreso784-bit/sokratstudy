import type { ClosableDb, Db } from './db';

/** Parents before children. A table missing here stops the copy (see tablesOf), so nothing is left behind silently. */
export const TABLES = [
  'invite', 'account', 'session', 'card_state', 'review_log', 'exam', 'report', 'pro_interest', 'merlin_link',
  'merlin_deadline', 'merlin_studies', 'merlin_sync_lock', 'merlin_attempt', 'merlin_passport', 'merlin_sitting',
] as const;
/** Only on Supabase, holds nothing worth copying: request counters of the last minutes. */
const EPHEMERAL = ['rate_limit'];
const SEQUENCES = ['sync_seq', 'report_id_seq'] as const;

export interface TableSum { table: string; rows: number; hash: string }

async function tablesOf(db: Db): Promise<void> {
  const found = (await db.query<{ t: string }>(
    `SELECT table_name AS t FROM information_schema.tables WHERE table_schema = current_schema() AND table_type = 'BASE TABLE'`)).map((r) => r.t).filter((t) => !EPHEMERAL.includes(t));
  const odd = [...found.filter((t) => !(TABLES as readonly string[]).includes(t)), ...TABLES.filter((t) => !found.includes(t))];
  if (odd.length) throw new Error(`tables do not match the list in copy-data.ts: ${odd.sort().join(', ')}`);
}

/** Columns that hold data: generated ones (study_user_uuid on Supabase) are worked out by the database. */
const columns = async (db: Db, table: string) => (await db.query<{ c: string }>(
  `SELECT column_name AS c FROM information_schema.columns
   WHERE table_schema = current_schema() AND table_name = $1 AND is_generated = 'NEVER' ORDER BY column_name`, [table])).map((r) => r.c);

/** Row count and a hash of every value, the same on both sides whatever the time zone or row order. */
export async function sums(db: Db): Promise<TableSum[]> {
  await tablesOf(db);
  const out: TableSum[] = [];
  for (const table of TABLES) {
    const cols = (await columns(db, table)).map((c) => `'${c}', to_jsonb(t."${c}")`).join(', ');
    const [r] = await db.query<{ n: string; h: string }>(
      `SELECT count(*)::text AS n, md5(coalesce(string_agg(j, '|' ORDER BY j COLLATE "C"), '')) AS h
       FROM (SELECT set_config('TimeZone', 'UTC', true)) z, LATERAL (SELECT jsonb_build_object(${cols})::text AS j FROM ${table} t WHERE z IS NOT NULL) x`);
    out.push({ table, rows: Number(r!.n), hash: r!.h });
  }
  return out;
}

export const differences = (a: TableSum[], b: TableSum[]): string[] =>
  a.filter((x, i) => x.hash !== b[i]?.hash || x.rows !== b[i]?.rows).map((x) => x.table);

/**
 * Copies every row from one database into an EMPTY one, in one transaction on the target, then compares both sides.
 * Only reads from the source. Throws, leaving the target empty, on any error or difference.
 */
export async function copyAll(from: Db, to: ClosableDb): Promise<TableSum[]> {
  const before = await sums(from);
  const full = (await sums(to)).filter((t) => t.rows > 0).map((t) => t.table);
  if (full.length) throw new Error(`the target is not empty: ${full.join(', ')}`);
  await to.query('BEGIN');
  try {
    // Over HTTP (Neon) every query stands alone, so BEGIN and ROLLBACK would do nothing. Find out before the first row.
    await to.query(`SELECT set_config('sokrat.copy', 'on', true)`);
    const [tx] = await to.query<{ v: string | null }>(`SELECT current_setting('sokrat.copy', true) AS v`);
    if (tx?.v !== 'on') throw new Error('the target cannot hold a transaction (Neon over HTTP); copy into Postgres directly');
    for (const table of TABLES) {
      const a = await columns(from, table);
      const b = await columns(to, table);
      if (a.join() !== b.join()) throw new Error(`columns differ in ${table}`);
      const list = a.map((c) => `"${c}"`).join(', ');
      const [r] = await from.query<{ d: string }>(`SELECT coalesce(json_agg(t), '[]')::text AS d FROM ${table} t`);
      await to.query(`INSERT INTO ${table} (${list}) SELECT ${list} FROM json_populate_recordset(NULL::${table}, $1::json)`, [r!.d]);
    }
    for (const s of SEQUENCES) {
      const [r] = await from.query<{ v: string; c: boolean }>(`SELECT last_value::text AS v, is_called AS c FROM ${s}`);
      await to.query(`SELECT setval('${s}', $1::bigint, $2::boolean)`, [r!.v, r!.c]);
    }
    const after = await sums(to);
    const diff = [...new Set([...differences(before, after), ...differences(await sums(from), after)])];
    if (diff.length) throw new Error(`source and target differ: ${diff.join(', ')}`);
    await to.query('COMMIT');
    return after;
  } catch (e) {
    await to.query('ROLLBACK').catch(() => {});
    throw e;
  }
}
