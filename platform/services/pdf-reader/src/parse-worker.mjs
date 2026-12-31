// tsx does not switch itself on inside worker threads, so this turns it on before loading any TypeScript.
import { register } from 'tsx/esm/api';

register();
await import('./parse-worker.ts');
