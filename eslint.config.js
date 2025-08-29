import { configs } from '@eslint/js';
import tnnquangEslint from '@tnnquang/eslint'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import react from 'eslint-plugin-react'
import { configs } from 'eslint-plugin-react-hooks';
import { configs } from 'eslint-plugin-react-refresh';
import { globalIgnores } from 'eslint/config'
import { browser } from 'globals';
import { config, configs, plugin } from 'typescript-eslint';

export default config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx,js,jsx,mdx}'],
    extends: [
      configs.recommended,
      configs.recommended,
      configs['recommended-latest'],
      configs.vite,
      eslintConfigPrettier
    ],
    plugins: {
      prettier: eslintPluginPrettier,
      react,
      '@typescript-eslint': plugin,
      '@tnnquang/eslint': tnnquangEslint
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: browser
    },
    rules: {
      'prettier/prettier': [
        'warn',
        {
          arrowParens: 'always',
          semi: false,
          trailingComma: 'none',
          tabWidth: 2,
          endOfLine: 'auto',
          useTabs: false,
          singleQuote: true,
          printWidth: 120,
          jsxSingleQuote: true
        }
      ],
      'react-refresh/only-export-components': 'warn',
      '@tnnquang/eslint/no-arrow-components': 'error',
      '@tnnquang/eslint/no-namespace-import': 'error'
    }
  },
  {
    ignores: [
      'lambda/**',
      'scripts/**',
      'eslint-custom/**',
      'config/**',
      '.history/**',
      'public/**',
      'dist/**',
      '.umi/**',
      'src/.umi/**',
      'src/.umi-production/**',
      'mock/**',
      'src/services/swagger/**',
      'src/**/**/*.test.tsx',
      'src/service-worker.js',
      'src/.umi-test/**',
      './script/**',
      'tests/**',
      'src/**/**/*.test.tsx',
      '*.js'
    ]
  }
])
