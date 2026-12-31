/**
 * Manage beta invite codes. DATABASE_URL (owner or sokrat_api role) comes from the environment and is never printed.
 *   pnpm invites create <label> [--uses N] [--count K]   prints the plain codes once; only hashes are stored
 *   pnpm invites list                                    label, uses, max_uses, revoked, created_at
 *   pnpm invites revoke <label>                          blocks signup and sign-in for every account made with it
 *   pnpm invites merlin-enable <label>                   turns cloud Merlin on for every account made with it
 *   pnpm invites merlin-disable <label>                  turns it off and deletes those accounts' Merlin data
 * Labels are pseudonymous tags like "veleri-01", never a person's name.
 */
import { sha256Hex } from '../src/auth';
import { dbFromUrl } from '../src/db';
import { newInviteCode } from '../src/invite';
import { setMerlinEnabled } from '../src/merlin-cloud';

const [cmd, ...args] = process.argv.slice(2);
const url = process.env.DATABASE_URL;
if (!url) fail('DATABASE_URL is not set');
const db = dbFromUrl(url!);

function fail(msg: string): never {
  console.error(msg);
  process.exit(1);
}

function flag(name: string, dflt: number): number {
  const i = args.indexOf(`--${name}`);
  if (i < 0) return dflt;
  const n = Number(args[i + 1]);
  if (!Number.isInteger(n) || n < 1) fail(`--${name} needs a whole number >= 1`);
  return n;
}

/** The label is the first argument that is not a flag or a flag's value. */
const label = args.find((a, i) => !a.startsWith('--') && !(args[i - 1] ?? '').startsWith('--'));

async function create() {
  if (!label) fail('usage: invites create <label> [--uses N] [--count K]');
  const uses = flag('uses', 1);
  const count = flag('count', 1);
  const codes: string[] = [];
  for (let i = 0; i < count; i++) {
    const code = newInviteCode();
    // Several codes share a label when --count > 1, so revoke <label> kills the whole batch.
    await db.query('INSERT INTO invite (code_hash, label, max_uses) VALUES ($1, $2, $3)', [await sha256Hex(code.replace('-', '')), label, uses]);
    codes.push(code);
  }
  console.log(`Shown once, not recoverable (label ${label}, ${uses} use(s) each):`);
  for (const c of codes) console.log(c);
}

async function list() {
  const rows = await db.query<{ label: string; uses: number; max_uses: number; revoked: boolean; created_at: string }>(
    'SELECT label, uses, max_uses, revoked, created_at FROM invite ORDER BY created_at, label');
  console.table(rows.map((r) => ({ ...r, created_at: new Date(r.created_at).toISOString() })));
}

async function revoke() {
  if (!label) fail('usage: invites revoke <label>');
  const rows = await db.query('UPDATE invite SET revoked = true WHERE label = $1 RETURNING 1', [label]);
  console.log(rows.length ? `Revoked ${rows.length} code(s) labelled ${label}.` : `No invite labelled ${label}.`);
}

async function merlin(enabled: boolean) {
  if (!label) fail(`usage: invites merlin-${enabled ? 'enable' : 'disable'} <label>`);
  const n = await setMerlinEnabled(db, label, enabled);
  if (!n) console.log(`No account made with an invite labelled ${label}.`);
  else console.log(enabled ? `Cloud Merlin on for ${n} account(s) labelled ${label}.` : `Cloud Merlin off for ${n} account(s) labelled ${label}; their Merlin data is deleted.`);
}

const commands: Record<string, () => Promise<void>> = {
  create, list, revoke, 'merlin-enable': () => merlin(true), 'merlin-disable': () => merlin(false),
};
const run = commands[cmd ?? ''];
if (!run) fail('usage: invites create <label> [--uses N] [--count K] | list | revoke <label> | merlin-enable <label> | merlin-disable <label>');
try {
  await run!();
} finally {
  await db.close();
}
