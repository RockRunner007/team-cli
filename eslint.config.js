const neostandard = require('neostandard')

module.exports = [
  ...neostandard(),
  {
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
      'no-unused-expressions': 'off',
      'prefer-const': 'off',
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
    },
  },
]
