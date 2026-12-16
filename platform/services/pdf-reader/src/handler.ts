/**
 * Sokrat PDF reader (Tvoj termin). The Cloudflare Worker sends one group-list PDF and the student's name; this answers
 * with only their group, time and room, or "not listed" / "unreadable". The PDF, its text and every other name exist
 * only in memory for this one request: nothing is stored, cached or logged (docs/plan/EXAM-SITTING.md).
 */
import { timingSafeEqual } from 'node:crypto';
import { readSitting, MAX_PDF_BYTES } from '@sokrat/connectors/src/exam-sitting';

export interface ReaderRequest { pdf: string; firstName: string; lastName: string }
export type Reply = { status: number; body: unknown };

const MAX_BODY = Math.ceil((MAX_PDF_BYTES * 4) / 3) + 4096;
export { MAX_BODY };

/** A PDF that takes longer than this to parse is abandoned (a hostile or broken file must not pin the CPU). */
export const PARSE_TIMEOUT_MS = 20_000;

const sameSecret = (given: string, secret: string) => {
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
};

export async function handle(method: string, path: string, auth: string | undefined, raw: string, secret: string, timeoutMs = PARSE_TIMEOUT_MS): Promise<Reply> {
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
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<'timeout'>((resolve) => { timer = setTimeout(() => resolve('timeout'), timeoutMs); });
  const result = await Promise.race([readSitting(bytes, { firstName: req.firstName, lastName: req.lastName }), timeout]);
  clearTimeout(timer);
  bytes = null;
  if (result === 'timeout') return { status: 504, body: { error: 'timeout' } };
  return { status: 200, body: result };
}
