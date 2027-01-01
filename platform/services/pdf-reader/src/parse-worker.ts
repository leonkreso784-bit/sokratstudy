import { parentPort } from 'node:worker_threads';
import { readSitting } from '@sokrat/connectors/src/exam-sitting';

parentPort?.on('message', async ({ bytes, firstName, lastName }: { bytes: Uint8Array; firstName: string; lastName: string }) => {
  try {
    parentPort?.postMessage({ ok: true, value: await readSitting(bytes, { firstName, lastName }) });
  } catch {
    parentPort?.postMessage({ ok: false });
  }
});
