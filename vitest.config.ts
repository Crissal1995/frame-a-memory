import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Content and config tests read the repo from disk; keep it fast and deterministic.
    passWithNoTests: false,
  },
});
