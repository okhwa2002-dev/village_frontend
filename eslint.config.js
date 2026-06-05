import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import simpleImportSort from 'eslint-plugin-simple-import-sort'

export default [
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      // import 순서: vue → pinia → 외부 → @/api/ → @/ → 상대경로
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^vue$', '^pinia$'],
            ['^@?\\w'],
            ['^@/api'],
            ['^@/'],
            ['^\\.'],
          ],
        },
      ],

      // Vue 컴포넌트 속성 순서
      'vue/order-in-components': [
        'error',
        {
          order: [
            'name',
            'mixins',
            'components',
            'directives',
            'props',
            'computed',
            'watch',
            'emits',
            'LIFECYCLE_HOOKS',
            'data',
            'methods',
          ],
        },
      ],

      'vue/multi-word-component-names': 'off',
      'no-console': 'warn',
      'no-unused-vars': 'warn',
    },
  },
]