import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/coverage/**',
      '**/.turbo/**',
      '**/.next/**',
      '**/out/**',
      '**/release/**',
      '**/*.min.js'
    ]
  },

  js.configs.recommended,

  ...tseslint.configs.strictTypeChecked,

  {
    files: ['**/*.{ts,tsx,mts,cts}'],

    languageOptions: {
      ecmaVersion: 'latest',

      sourceType: 'module',

      globals: {
        ...globals.browser,
        ...globals.node
      },

      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname
      }
    },

    rules: {
      //----------------------------------------------------------------------
      // Possible Errors
      //----------------------------------------------------------------------

      'no-console': [
        'warn',
        {
          allow: ['warn', 'error']
        }
      ],

      'no-debugger': 'error',

      //----------------------------------------------------------------------
      // Best Practices
      //----------------------------------------------------------------------

      eqeqeq: ['error', 'always'],

      curly: ['error', 'all'],

      //----------------------------------------------------------------------
      // TypeScript
      //----------------------------------------------------------------------

      '@typescript-eslint/array-type': [
        'error',
        {
          default: 'array-simple'
        }
      ],

      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports'
        }
      ],

      '@typescript-eslint/explicit-function-return-type': 'off',

      '@typescript-eslint/no-explicit-any': 'error',

      '@typescript-eslint/no-floating-promises': 'error',

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_'
        }
      ],

      '@typescript-eslint/no-misused-promises': 'error',

      '@typescript-eslint/prefer-nullish-coalescing': 'error',

      '@typescript-eslint/prefer-optional-chain': 'error',

      '@typescript-eslint/require-await': 'error'
    }
  },

  eslintConfigPrettier
);