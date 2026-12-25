const js = require('@eslint/js')
const globals = require('globals')

module.exports = [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    // The parts of JavaScript Standard Style this project relies on.
    rules: {
      'array-callback-return': ['error', { allowImplicit: false, checkForEach: false }],
      'comma-dangle': ['error', 'always-multiline'],
      'eol-last': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      indent: ['error', 2, { SwitchCase: 1 }],
      'keyword-spacing': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
      'no-new-func': 'error',
      'no-throw-literal': 'error',
      'no-trailing-spaces': 'error',
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
      'no-var': 'warn',
      'object-curly-spacing': ['error', 'always'],
      quotes: ['error', 'single', { avoidEscape: true }],
      semi: ['error', 'never'],
      'space-before-blocks': 'error',
      'space-before-function-paren': ['error', 'always'],
      'space-infix-ops': 'error',
    },
  },
]
