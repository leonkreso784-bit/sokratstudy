import { parentPort } from 'node:worker_threads';

parentPort.on('message', () => {
  for (;;) { /* a PDF that never lets go of the CPU */ }
});
