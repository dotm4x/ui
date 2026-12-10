import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vitest/config'

const sourceDirectory = fileURLToPath(new URL('./source', import.meta.url))

export default defineConfig({
  resolve: {
    alias: [{ find: /^#\//, replacement: `${sourceDirectory}/` }],
  },
  // Next compiles JSX itself and keeps `jsx: preserve` in the tsconfig, so tests ask for it here.
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    environment: 'jsdom',
    // One jsdom per thread freezes a laptop.
    maxWorkers: 4,
    setupFiles: ['./vitest.setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    // Reading the props of a page type-checks the whole library the first time.
    testTimeout: 60_000,
  },
})
