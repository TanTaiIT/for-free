import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier'
import path from 'path'
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
      // Disable ESLint stylistic rules that conflict with Prettier
      eslintConfigPrettier,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    linterOptions: {
      reportUnusedDisableDirectives: true,
    },

    settings: {
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
        alias: {
          map: [['@', path.resolve(__dirname, 'src')]],
        },
      },
    },
    rules: {
      // Discourage general console logs; allow warn/error for visibility in prod
      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // Disallow debugger statements
      'no-debugger': 'error',

      // Enforce strict equality (=== and !==)
      eqeqeq: ['error', 'always'],

      // Require curly braces for all control statements
      curly: ['error', 'all'],

      // Disallow var; use let/const instead
      'no-var': 'error',

      // Prefer const when variables are not reassigned
      'prefer-const': 'error',

      // Enforce object literal shorthand syntax where possible
      'object-shorthand': ['error', 'always'],

      // Prefer template literals over string concatenation
      'prefer-template': 'error',

      // Turn off base rule; TypeScript handles undefined variables
      'no-undef': 'off',

      // Disable base unused-vars to avoid conflicts with TS version
      'no-unused-vars': 'off',

      indent: 'off',
      'object-curly-spacing': 'off', // Prettier handles object spacing
      'array-bracket-spacing': 'off', // Prettier handles array spacing
      'space-before-blocks': 'off', // Prettier handles block spacing
      'keyword-spacing': 'off', // Prettier handles keyword spacing

      // Warn on unused vars; allow underscore-prefixed to be intentionally unused
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      // Enforce using `import type` for type-only imports
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],

      // Prefer T[] over Array<T>
      '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],

      // Discourage use of `any` but allow when necessary with a warning
      '@typescript-eslint/no-explicit-any': 'warn',

      // Warn on ts-ignore-like comments; require description for ts-expect-error
      '@typescript-eslint/ban-ts-comment': [
        'warn',
        { 'ts-expect-error': 'allow-with-description' },
      ],
    },
  },
])
