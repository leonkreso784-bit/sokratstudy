import { defineConfig } from 'vitest/config';

// Each test file boots its own in-memory Postgres (pglite); with the whole suite in parallel on a busy
// machine a single test can pass 5 s, so the limit is 20 s.
export default defineConfig({ test: { testTimeout: 20_000, hookTimeout: 30_000 } });
