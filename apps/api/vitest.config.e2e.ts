import { defineConfig } from 'vitest/config';

// End-to-end tests boot the whole application and need a reachable MongoDB
// (`pnpm db:up` locally, a service container in CI).
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['test/**/*.e2e-spec.ts'],
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
