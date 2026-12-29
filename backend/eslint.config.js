const js = require('@eslint/js');
const globals = require('globals');
const tseslint = require('typescript-eslint');

module.exports = tseslint.config(
    { ignores: ['lib/**', 'coverage/**', 'scripts/**'] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        languageOptions: { globals: { ...globals.node, ...globals.browser } },
        rules: {
            'max-len': ['error', 120, 4, { ignoreComments: true, ignorePattern: '^import .* |^export .*' }],
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': ['warn', { varsIgnorePattern: '^_' }],
        },
    },
    {
        files: ['*.js'],
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
);
