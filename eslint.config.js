import rules from '@shelf/eslint-config/typescript.js';

export default [
  ...rules,
  {
    ignores: [
      '**/node_modules/',
      '**/coverage/',
      '**/lib/',
      '.serverless/',
      'renovate.json',
      'tsconfig.json',
    ],
  },
];
