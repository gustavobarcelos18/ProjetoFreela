import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Limites descritos em brain/padroes.md.
const countOnlyCode = { skipBlankLines: true, skipComments: true };

export default defineConfig(
  globalIgnores(['**/node_modules/', '**/.next/', '**/dist/', '**/coverage/', '**/next-env.d.ts']),
  js.configs.recommended,
  {
    files: ['**/*.{js,cjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      complexity: ['error', 10],
      'max-depth': ['error', 3],
      'max-lines': ['error', { max: 250, ...countOnlyCode }],
      'max-lines-per-function': ['error', { max: 40, ...countOnlyCode }],
      'max-params': ['error', 3],
      'id-denylist': ['error', 'data', 'info', 'utils', 'handle', 'manager'],
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [-1, 0, 1] }],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'variable',
          types: ['boolean'],
          format: ['PascalCase'],
          prefix: ['is', 'has', 'can'],
        },
      ],
    },
  },
  {
    files: ['**/*.tsx'],
    extends: [reactHooks.configs.flat.recommended],
    rules: { 'max-lines-per-function': ['error', { max: 80, ...countOnlyCode }] },
  },
  {
    files: ['frontend/web/**/*.{ts,tsx}'],
    extends: [nextPlugin.configs['core-web-vitals']],
    settings: { next: { rootDir: 'frontend/web' } },
  },
  {
    // O tema e as configurações são o lugar onde os números ganham nome.
    files: ['shared/ui/src/theme.ts', '**/*.config.ts'],
    rules: { '@typescript-eslint/no-magic-numbers': 'off' },
  },
  prettier,
);
