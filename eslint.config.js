import js from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import eslintPluginPrettier from 'eslint-plugin-prettier'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

import customPlugin from './eslint-custom/index.js'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx,js,jsx,mdx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
      eslintConfigPrettier
    ],
    plugins: {
      prettier: eslintPluginPrettier,
      plugins: {
        react,
        '@typescript-eslint': tseslint.plugin,

        custom: customPlugin
      }
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser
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
      'react-refresh/only-export-components': 'warn'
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
      'tests/**'
    ]
  }
])
