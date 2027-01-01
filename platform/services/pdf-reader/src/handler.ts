/**
 * Sokrat PDF reader (Tvoj termin). The Cloudflare Worker sends one group-list PDF and the student's name; this answers
 * with only their group, time and room, or "not listed" / "unreadable". The PDF, its text and every other name exist
 * only in memory for this one request: nothing is stored, cached or logged (docs/plan/EXAM-SITTING.md).
 */
import { timingSafeEqual } from 'node:crypto';
import { Worker } from 'node:worker_threads';
import { MAX_PDF_BYTES } from '@sokrat/connectors/src/exam-sitting';

export interface ReaderRequest { pdf: string; firstName: string; lastName: string }
type Outcome = { kind: 'result'; value: unknown } | { kind: 'timeout' } | { kind: 'error' };
export type Reply = { status: number; body: unknown };

const MAX_BODY = Math.ceil((MAX_PDF_BYTES * 4) / 3) + 4096;
export { MAX_BODY };

/** A PDF that takes longer than this to parse is abandoned (a hostile or broken file must not pin the CPU). */
export const PARSE_TIMEOUT_MS = 20_000;
/** Each parse holds a core and up to 5 MB, so a third request at once is told to come back later. */
const MAX_PARSES = 2;
const DEFAULT_WORKER = new URL('./parse-worker.mjs', import.meta.url);
let activeParses = 0;

const sameSecret = (given: string, secret: string) => {
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
};

export async function handle(method: string, path: string, auth: string | undefined, raw: string, secret: string, timeoutMs = PARSE_TIMEOUT_MS, workerPath: string | URL = DEFAULT_WORKER): Promise<Reply> {
  if (method === 'GET' && path === '/health') return { status: 200, body: { ok: true } };
  if (method !== 'POST' || path !== '/read') return { status: 404, body: { error: 'not_found' } };
  if (!secret || !auth?.startsWith('Bearer ') || !sameSecret(auth.slice(7), secret)) return { status: 401, body: { error: 'unauthorized' } };
  let req: ReaderRequest;
  try {
    req = JSON.parse(raw) as ReaderRequest;
  } catch {
    return { status: 400, body: { error: 'bad_request' } };
  }
  if (typeof req?.pdf !== 'string' || typeof req.firstName !== 'string' || typeof req.lastName !== 'string'
    || !req.firstName.trim() || !req.lastName.trim() || req.firstName.length > 100 || req.lastName.length > 100) {
    return { status: 400, body: { error: 'bad_request' } };
  }
  let bytes: Uint8Array | null = new Uint8Array(Buffer.from(req.pdf, 'base64'));
  if (bytes.length === 0 || bytes.length > MAX_PDF_BYTES) return { status: 200, body: { unreadable: true } };
  if (activeParses >= MAX_PARSES) return { status: 503, body: { error: 'busy' } };
  activeParses++;
  let worker: Worker | undefined;
  try {
    // Its own thread: a parse that never yields can still be stopped, and /health keeps answering.
    const w = worker = new Worker(workerPath);
    const outcome = await new Promise<Outcome>((resolve) => {
      let done = false;
      const finish = (value: Outcome) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(value);
      };
      const timer = setTimeout(() => finish({ kind: 'timeout' }), timeoutMs);
      w.once('message', (message: { ok?: boolean; value?: unknown }) => finish(message?.ok
        ? { kind: 'result', value: message.value }
        : { kind: 'error' }));
      w.once('error', () => finish({ kind: 'error' }));
      w.once('exit', () => finish({ kind: 'error' }));
      w.postMessage({ bytes, firstName: req.firstName, lastName: req.lastName });
    });
    bytes = null;
    if (outcome.kind === 'timeout') return { status: 504, body: { error: 'timeout' } };
    if (outcome.kind === 'error') return { status: 500, body: { error: 'failed' } };
    return { status: 200, body: outcome.value };
  } finally {
    bytes = null;
    await worker?.terminate();
    activeParses--;
  }
}
