import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// CLAUDE.md rule 4: logical (RTL-safe) classes only. Matches ml-4, sm:pl-2, -left-1, text-right…
const PHYSICAL =
  '(^|[\\s:])-?((ml|mr|pl|pr|left|right)-|(border|rounded)-[lr](-|\\s|$)|text-(left|right)(\\s|$))'
const physicalMessage =
  'Use RTL-safe logical classes (ms-, me-, ps-, pe-, start-, end-, text-start).'
const noMocks = {
  group: ['**/mocks', '**/mocks/**'],
  message: 'Only features/*/api.ts may import from mocks/ (CLAUDE.md rule 1).',
}

export default tseslint.config(
  { ignores: ['dist'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      // Leading underscore marks a value dropped on purpose, e.g. in a rest destructure.
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^_', ignoreRestSiblings: true }],
      'react-hooks/exhaustive-deps': 'error',
      'no-restricted-syntax': [
        'error',
        { selector: `Literal[value=/${PHYSICAL}/]`, message: physicalMessage },
        { selector: `TemplateElement[value.raw=/${PHYSICAL}/]`, message: physicalMessage },
      ],
      'no-restricted-imports': ['error', { patterns: [noMocks] }],
    },
  },
  {
    files: ['src/features/*/api.ts', 'src/mocks/**'],
    rules: { 'no-restricted-imports': 'off' },
  },
)
