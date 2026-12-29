// ESLint setup: catches real mistakes (unused variables, typos, broken Vue code). It does NOT check formatting.
// Run it with `npm run lint`. It is not part of `docs:build`, so lint can never stop a deploy.
import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'

export default defineConfig(
    // Folders ESLint should never look at
    { ignores: ['**/node_modules/**', 'docs/.vitepress/dist/**', 'docs/.vitepress/cache/**'] },

    js.configs.recommended,
    ...tseslint.configs.recommended,
    // "essential" = only rules that catch real bugs in Vue files (not style opinions)
    ...pluginVue.configs['flat/essential'],

    {
        files: ['**/*.{js,ts,vue}'],
        languageOptions: {
            // The theme runs in the browser (window, document, ...); config.ts runs in Node
            globals: { ...globals.browser, ...globals.node },
        },
        rules: {
            // A name starting with _ means "I know this is unused" (e.g. the _env argument in config.ts)
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
            // `any` is used for GitHub API replies and browser APIs without types. Shown as a warning, not an error.
            '@typescript-eslint/no-explicit-any': 'warn',
        },
    },

    {
        // .vue files: TypeScript inside <script setup lang="ts"> needs the TS parser
        files: ['**/*.vue'],
        languageOptions: { parserOptions: { parser: tseslint.parser } },
        rules: {
            // Allows single-word component names such as Layout.vue
            'vue/multi-word-component-names': 'off',
        },
    },
)