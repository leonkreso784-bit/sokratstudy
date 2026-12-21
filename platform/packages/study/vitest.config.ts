import { defineConfig } from 'vitest/config';

// node:sqlite (test helper only) prints an ExperimentalWarning on Node 22; silence just that one in test workers.
export default defineConfig({
  test: {
    poolOptions: { forks: { execArgv: ['--disable-warning=ExperimentalWarning'] } },
  },
});
