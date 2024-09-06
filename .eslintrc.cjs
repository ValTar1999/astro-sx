module.exports = {
  env: {
    browser: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    //'plugin:astro/recommended',
    'plugin:prettier/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 10,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  rules: {
    'prettier/prettier': 'error',
  },
  overrides: [
    {
      env: {
        node: true,
      },
      files: ['.eslintrc.{js,cjs,mjs}'],
      parserOptions: {
        sourceType: 'script',
      },
    },
    {
      files: ['*.astro'],
      parser: 'astro-eslint-parser',
      plugins: ['astro'],
      env: {
        node: true,
        'astro/astro': true,
        es2020: true,
      },
      parserOptions: {
        parser: '@typescript-eslint/parser',
        extraFileExtensions: ['.astro'],
        sourceType: 'module',
      },
      rules: {
        'prettier/prettier': [
          'error',
          {
            bracketSpacing: true,
          },
        ],
        'astro/no-unused-css-selector': 'error',
        'astro/prefer-split-class-list': [
          'error',
          {
            splitLiteral: false,
          },
        ],
        'astro/jsx-a11y/alt-text': 'error',
        'astro/jsx-a11y/anchor-ambiguous-text': [
          2,
          {
            words: [
              'click',
              'here',
              'this',
              'link',
            ], // TODO: добавить список подобных слов и сочетаний для ссылок
          },
        ],
        'astro/jsx-a11y/anchor-has-content': [
          2,
          {
            components: ['Link'], // Указываем компоненты (ссылки, кнопки), в которых должен быть контент или aria-label
          },
        ],
      },
    },
    {
      // Define the configuration for `<script>` tag.
      // Script in `<script>` is assigned a virtual file name with the `.js` extension.
      files: ['**/*.astro/*.js', '*.astro/*.js'],
      env: {
        browser: true,
        es2020: true,
      },
      parserOptions: {
        sourceType: 'module',
      },
      rules: {
        // override/add rules settings here, such as:
        // "no-unused-vars": "error"

        // If you are using "prettier/prettier" rule,
        // you don't need to format inside <script> as it will be formatted as a `.astro` file.
        'prettier/prettier': 'off',
      },
    },
    {
      files: ['*.html'],
      parser: 'eslint-html-parser',
    },
  ],
}
