/**
 * Runs the built Edge Function in Deno against a throwaway Postgres 17 (Docker), signed in as the restricted role.
 *   pnpm build:supabase && pnpm e2e:supabase        DENO=<path> uses an installed Deno instead of npx
 */
import http from 'node:http';
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const api = fileURLToPath(new URL('..', import.meta.url));
const PG = 'sokrat-api-e2e';
const ANA = '11111111-1111-4111-8111-111111111111', GONE = '22222222-2222-4222-8222-222222222222';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// A copy: Deno rewrites workspace files when it runs inside this repo.
const dir = mkdtempSync(join(tmpdir(), 'sokrat-api-'));
let deno, fake, bad = 0;
const ok = (name, pass, got = '') => { if (!pass) bad++; console.log(pass ? 'ok  ' : 'FAIL', name, pass ? '' : got); };

try {
  cpSync(join(api, '../../../supabase/functions/sokrat-api'), dir, { recursive: true });
  execFileSync('docker', ['run', '-d', '--rm', '--name', PG, '-e', 'POSTGRES_PASSWORD=x', '-p', '127.0.0.1:55432:5432', 'postgres:17-alpine'], { stdio: 'ignore' });
  for (let i = 0; i < 60; i++) { try { execFileSync('docker', ['exec', PG, 'pg_isready', '-h', '127.0.0.1', '-U', 'postgres', '-q']); break; } catch { await wait(500); } }
  const sql = execFileSync('node', ['--import', 'tsx', 'scripts/supabase-sql.ts'], { cwd: api, encoding: 'utf8' });
  execFileSync('docker', ['exec', '-i', PG, 'psql', '-h', '127.0.0.1', '-U', 'postgres', '-v', 'ON_ERROR_STOP=1', '-q'], { stdio: ['pipe', 'ignore', 'inherit'],
    input: `CREATE SCHEMA auth; CREATE TABLE auth.users (id uuid PRIMARY KEY); CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
      INSERT INTO auth.users VALUES ('${ANA}'); ${sql} ALTER ROLE sokrat_api LOGIN PASSWORD 'testpw';` });

  const b64u = (b) => Buffer.from(b).toString('base64url');
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k', alg: 'ES256', use: 'sig' };
  fake = http.createServer((q, r) => {
    r.setHeader('content-type', 'application/json');
    if (q.url.endsWith('jwks.json')) return r.end(JSON.stringify({ keys: [jwk] }));
    if (q.url.endsWith('catalogue.json')) return r.end(JSON.stringify({ institutions: [{ programmes: [{ courses: [{ id: 'fmtu-pi-m1' }] }] }] }));
    r.statusCode = 404; r.end('{}');
  }).listen(55991, '127.0.0.1');
  const U = 'http://127.0.0.1:55991';
  const jwt = async (sub) => {
    const h = b64u(JSON.stringify({ alg: 'ES256', typ: 'JWT', kid: 'k' }));
    const p = b64u(JSON.stringify({ iss: `${U}/auth/v1`, sub, aud: 'authenticated', client_id: '9725c1f0-745e-466b-8521-b462dd13b70d', exp: Math.floor(Date.now() / 1000) + 3600 }));
    return `${h}.${p}.${b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, pair.privateKey, Buffer.from(`${h}.${p}`)))}`;
  };

  let log = '';
  const [bin, pre] = process.env.DENO ? [process.env.DENO, []] : ['npx', ['-y', 'deno@2.9.10']];
  deno = spawn(bin, [...pre, 'run', '--no-lock', '--allow-net', '--allow-env', '--allow-read', '--allow-sys', 'index.ts'], { cwd: dir, detached: true, stdio: ['ignore', 'pipe', 'pipe'],
    env: { PATH: process.env.PATH, HOME: process.env.HOME, SUPABASE_URL: U, SESSION_KEY: 'k'.repeat(44), MERLIN_KEK: Buffer.alloc(32, 7).toString('base64'),
      INTERNAL_CRON_SECRET: 'cs', API_DB_HOST: '127.0.0.1', API_DB_PORT: '55432', API_DB_USER: 'sokrat_api', API_DB_PASSWORD: 'testpw', API_DB_NO_TLS: '1' } });
  for (const s of [deno.stdout, deno.stderr]) s.on('data', (x) => (log += x));
  const B = 'http://127.0.0.1:8000/sokrat-api';
  for (let i = 0; i < 100; i++) { try { await fetch(`${B}/v1/status`); break; } catch { await wait(300); } }
  const call = async (m, p, body, token, headers = {}) => {
    const r = await fetch(B + p, { method: m, redirect: 'manual', headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    const x = await r.text();
    return { s: r.status, x, j: x ? JSON.parse(x) : null, h: r.headers };
  };

  let r = await call('GET', '/v1/status'); ok('status', r.s === 200, r.x);
  const t = await jwt(ANA);
  r = await call('GET', '/v1/account', undefined, t); ok('sign-in with a study token', r.s === 200 && r.j.studyLinked, r.s + r.x);
  r = await call('GET', '/v1/account', undefined, await jwt(GONE)); ok('deleted user refused', r.s === 401, r.s + r.x);
  r = await call('GET', '/v1/account', undefined, `${t.slice(0, -4)}AAAA`); ok('forged signature refused', r.s === 401, r.s + r.x);
  r = await call('POST', '/v1/session', {}, t); const st = r.j?.token; ok('session token issued', r.s === 200 && !!st, r.s);
  r = await call('GET', '/v1/account', undefined, st); ok('session token works', r.s === 200, r.s + r.x);
  r = await call('POST', '/v1/reports', { cardId: 'fmtu-pi-m1::a', note: 'čćžšđ' }, st); ok('report', r.s === 204, r.s + r.x);
  const iso = new Date(Date.now() - 1e6).toISOString();
  const card = { cardId: 'fmtu-pi-m1::a', fsrs: '{"h":1}', dueAt: iso, lastReviewAt: iso };
  r = await call('POST', '/v1/sync', { cursor: 0, states: [card], logs: [], exams: [] }, st); ok('sync stores a card', r.s === 200 && r.j.skipped !== 1, r.s + r.x);
  r = await call('POST', '/v1/sync', { cursor: 0, states: [], logs: [], exams: [] }, st); ok('sync reads it back', r.s === 200 && r.x.includes('fmtu-pi-m1::a'), r.s + r.x);
  r = await call('GET', '/v1/merlin', undefined, st); ok('Merlin closed until enabled', r.s === 403, r.s + r.x);
  r = await call('OPTIONS', '/v1/account', undefined, undefined, { origin: 'https://www.sokratstudy.com', 'access-control-request-method': 'GET' });
  ok('CORS for the site', r.h.get('access-control-allow-origin') === 'https://www.sokratstudy.com');
  r = await call('POST', '/internal/cron', { job: 'daily' }, undefined, { 'x-internal-secret': 'cs' }); ok('schedule', r.s === 202, r.s + r.x);
  r = await call('POST', '/v1/account', { invite: 'nope' }); ok('sign-up needs an invite', r.s === 403, r.s + r.x);
  const many = (await Promise.all(Array.from({ length: 80 }, () => call('GET', '/v1/account', undefined, st)))).map((x) => x.s);
  ok('80 at once: limited, no errors', many.every((s) => s === 200 || s === 429) && many.includes(429), many.join(' '));
  const big = await fetch(`${B}/v1/sync`, { method: 'POST', headers: { authorization: `Bearer ${st}` }, body: 'x'.repeat(1_100_000) }); ok('1 MB body limit', big.status === 413, big.status);
  ok('nothing failed in the background', !/unhandled|cron failed/.test(log), log.slice(-600));
} finally {
  try { if (deno) process.kill(-deno.pid); } catch { /* already gone */ }
  fake?.close();
  try { execFileSync('docker', ['stop', '-t', '1', PG], { stdio: 'ignore' }); } catch { /* never started */ }
  rmSync(dir, { recursive: true, force: true });
}
console.log(bad ? `${bad} FAILED` : 'ALL PASSED');
process.exit(bad ? 1 : 0);
