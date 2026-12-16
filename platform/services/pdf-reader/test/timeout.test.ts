import { describe, expect, it, vi } from 'vitest';

vi.mock('@sokrat/connectors/src/exam-sitting', () => ({
  MAX_PDF_BYTES: 5_000_000,
  readSitting: () => new Promise(() => { /* never settles: a PDF that hangs the parser */ }),
}));

describe('parse timeout', () => {
  it('answers 504 when the parser does not finish in time', async () => {
    const { handle } = await import('../src/handler');
    const S = 'a-long-test-secret-value-1234567890';
    const body = JSON.stringify({ pdf: Buffer.from('%PDF-1.4').toString('base64'), firstName: 'Ana', lastName: 'Horvat' });
    expect(await handle('POST', '/read', `Bearer ${S}`, body, S, 50)).toEqual({ status: 504, body: { error: 'timeout' } });
  });
});
