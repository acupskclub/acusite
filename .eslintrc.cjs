module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  parserOptions: { ecmaVersion: 2022, sourceType: 'module', ecmaFeatures: { jsx: true } },
  settings: { react: { version: '18' } },
  plugins: ['react', 'react-hooks', 'react-refresh'],
  ignorePatterns: ['dist/**', 'node_modules/**'],
  rules: {
    'react/prop-types': 'off',
    'react-refresh/only-export-components': 'warn',
    'no-unused-vars': ['warn', { varsIgnorePattern: '^_' }],
    'no-empty': ['error', { allowEmptyCatch: true }],
  },
}
