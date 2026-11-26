import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      // Cobertura das regras; telas ainda não têm testes (brain/pendencias.md).
      include: ['shared/core/src/**/*.ts'],
      exclude: ['**/*.cases.ts'],
      reporter: ['text', 'lcov'],
    },
  },
});
