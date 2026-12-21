import { createServer } from 'node:http';
import { handle, MAX_BODY } from './handler';

const secret = process.env.READER_SECRET ?? '';
if (!secret) console.error('READER_SECRET is not set: every /read answers 401');

createServer((req, res) => {
  const chunks: Buffer[] = [];
  let size = 0;
  req.on('data', (c: Buffer) => {
    size += c.length;
    if (size > MAX_BODY) { res.writeHead(413).end(); req.destroy(); return; }
    chunks.push(c);
  });
  req.on('end', () => {
    if (res.writableEnded) return;
    handle(req.method ?? 'GET', (req.url ?? '/').split('?')[0]!, req.headers.authorization, Buffer.concat(chunks).toString('utf8'), secret)
      .then((r) => res.writeHead(r.status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(r.body)))
      // Never the request or the PDF in a log: only that something failed.
      .catch(() => { console.error('read failed'); res.writeHead(500).end('{"error":"failed"}'); });
  });
}).listen(Number(process.env.PORT ?? 8080), () => console.log('pdf-reader up'));
