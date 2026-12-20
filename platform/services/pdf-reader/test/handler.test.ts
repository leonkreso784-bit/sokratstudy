import { describe, expect, it } from 'vitest';
import { handle } from '../src/handler';

const S = 'a-long-test-secret-value-1234567890';
describe('pdf-reader handler', () => {
  it('needs the shared secret', async () => {
    expect((await handle('POST', '/read', undefined, '{}', S)).status).toBe(401);
    expect((await handle('POST', '/read', 'Bearer wrong', '{}', S)).status).toBe(401);
    expect((await handle('POST', '/read', `Bearer ${S}`, '{}', '')).status).toBe(401);
  });
  it('rejects bad bodies and answers health', async () => {
    expect((await handle('POST', '/read', `Bearer ${S}`, 'nope', S)).status).toBe(400);
    expect((await handle('POST', '/read', `Bearer ${S}`, JSON.stringify({ pdf: 'x', firstName: '', lastName: 'B' }), S)).status).toBe(400);
    expect((await handle('GET', '/health', undefined, '', S)).body).toEqual({ ok: true });
    expect((await handle('GET', '/read', undefined, '', S)).status).toBe(404);
  });
  it('a non-PDF is unreadable, never an error', async () => {
    const r = await handle('POST', '/read', `Bearer ${S}`, JSON.stringify({ pdf: Buffer.from('hello').toString('base64'), firstName: 'Ana', lastName: 'Kovač' }), S);
    expect(r).toEqual({ status: 200, body: { unreadable: true } });
  });
});
