/* eslint-disable @typescript-eslint/no-require-imports */
const { FlatCompat } = require('@eslint/eslintrc');
const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const path = require('node:path');

const compat = new FlatCompat({
  baseDirectory: path.resolve(__dirname),
  recommendedConfig: js.configs.recommended,
});

module.exports = [
  {
    env: {
      node: true,
      es2022: true,
      jest: true,
    },
    ignores: [
      'node_modules/**',
      'dist/**',
      'build/**',
      'coverage/**',
      '.expo/**',
      '*.config.js',
      'jest.setup.js',
      'check-readme-updated.js',
    ],
  },
  ...compat.extends(
    'expo',
    'plugin:@typescript-eslint/recommended',
    'prettier'
  ),
  ...tseslint.configs.recommended,
  {
    plugins: {
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      prettier: require('eslint-plugin-prettier'),
      sonarjs: require('eslint-plugin-sonarjs'),
    },
    rules: {
      'prettier/prettier': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      'sonarjs/cognitive-complexity': ['error', 15],
      'sonarjs/no-duplicate-string': ['error', { threshold: 3 }],
      'sonarjs/no-identical-functions': 'error',
    },
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: path.resolve(__dirname),
      },
    },
  },
];
