import { defineConfig } from 'vitest/config'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.jsx'],
    include: ['tests/**/*.test.jsx'],
    coverage: { provider: 'v8', include: ['components/**', 'app/ai/**'], reporter: ['text'] },
  },
})
