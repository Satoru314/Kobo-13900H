import tsParser from '@typescript-eslint/parser';
import boundaries from 'eslint-plugin-boundaries';

// The front is cut into layers by role, and imports may only go one way
// (app/AGENTS.md): routes → hooks → api → types, components → lib → types.
// Each layer may also import within itself. This config checks that direction
// and nothing else.
export default [
  // The route tree is generated (by @tanstack/router-plugin), so it is not linted.
  { ignores: ['src/routeTree.gen.ts'] },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { boundaries },
    settings: {
      // The boundaries rules resolve imports to files; the resolver needs the
      // TypeScript extensions for that.
      'import/resolver': { node: { extensions: ['.ts', '.tsx'] } },
      'boundaries/include': ['src/api/**', 'src/components/**', 'src/hooks/**', 'src/lib/**', 'src/routes/**', 'src/types/**'],
      'boundaries/elements': [
        { type: 'api', pattern: 'src/api/**' },
        { type: 'components', pattern: 'src/components/**' },
        { type: 'hooks', pattern: 'src/hooks/**' },
        { type: 'lib', pattern: 'src/lib/**' },
        { type: 'routes', pattern: 'src/routes/**' },
        { type: 'types', pattern: 'src/types/**' },
      ],
    },
    rules: {
      'boundaries/dependencies': ['error', {
        // Unlisted pairs are allowed; the table's forbidden column is what fails.
        // routes/ has nothing forbidden: it is the composition layer, and calls
        // api hooks directly when a page needs one GET (see app/AGENTS.md).
        default: 'allow',
        policies: [
          {
            from: { element: { type: 'api' } },
            disallow: ['components', 'hooks', 'lib', 'routes'].map((type) => ({ to: { element: { type } } })),
          },
          {
            from: { element: { type: 'components' } },
            disallow: ['api', 'hooks', 'routes'].map((type) => ({ to: { element: { type } } })),
          },
          {
            from: { element: { type: 'hooks' } },
            disallow: ['components', 'routes'].map((type) => ({ to: { element: { type } } })),
          },
          {
            from: { element: { type: 'lib' } },
            disallow: ['api', 'components', 'hooks', 'routes'].map((type) => ({ to: { element: { type } } })),
          },
          {
            from: { element: { type: 'types' } },
            disallow: ['api', 'components', 'hooks', 'lib', 'routes', 'types'].map((type) => ({ to: { element: { type } } })),
          },
        ],
      }],
    },
  },
];
