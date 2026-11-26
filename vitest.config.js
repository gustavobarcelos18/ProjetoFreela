import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // O Sonar reconhece os testes por este mesmo padrão.
    include: ['**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      // Cobertura das regras; telas ainda não têm testes (brain/pendencias.md).
      include: ['shared/core/src/**/*.ts'],
      exclude: ['**/*.cases.ts'],
      reporter: ['text', 'lcov'],
      // Meta máxima (D59): abaixo disso o comando falha.
      thresholds: { 100: true },
    },
  },
});
