import { describe, expect, it } from 'vitest';
import { handle } from '../src/handler';

const S = 'a-long-test-secret-value-1234567890';
const RAW = JSON.stringify({ pdf: Buffer.from('%PDF-1.4').toString('base64'), firstName: 'Ana', lastName: 'Horvat' });
const AUTH = `Bearer ${S}`;

describe('parse workers', () => {
  it('stops a CPU-blocking worker on timeout while health stays responsive', async () => {
    const pending = handle('POST', '/read', AUTH, RAW, S, 50, new URL('./blocking-worker.mjs', import.meta.url));
    expect(await handle('GET', '/health', undefined, '', S)).toEqual({ status: 200, body: { ok: true } });
    expect(await pending).toEqual({ status: 504, body: { error: 'timeout' } });
  });

  it('answers busy when both worker slots are occupied', async () => {
    const worker = new URL('./blocking-worker.mjs', import.meta.url);
    const first = handle('POST', '/read', AUTH, RAW, S, 250, worker);
    const second = handle('POST', '/read', AUTH, RAW, S, 250, worker);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(await handle('POST', '/read', AUTH, RAW, S, 50, worker)).toEqual({ status: 503, body: { error: 'busy' } });
    await Promise.all([first, second]);
  });

  it('frees the slots afterwards, and a crashed worker is an error, not a hang', async () => {
    const crash = new URL('./crashing-worker.mjs', import.meta.url);
    for (let i = 0; i < 3; i++) {
      expect(await handle('POST', '/read', AUTH, RAW, S, 5_000, crash)).toEqual({ status: 500, body: { error: 'failed' } });
    }
  });
});
