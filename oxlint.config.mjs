// oxlint.config.mjs
export default {
  linter: {
    rules: {
      correctness: 'warn',
      style: 'warn',
      complexity: 'warn',
      performance: 'warn',
      restriction: 'warn',
      pedantic: 'off',
      nursery: 'off',
      cargo: 'off',
    },
  },
  javascript: {
    parser: {
      syntax: 'typescript', // если проект на TS, иначе "ecmascript"
      tsx: true,
      jsx: true,
    },
  },
};
