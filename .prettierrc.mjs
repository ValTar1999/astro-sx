/** @type {import('prettier').Config} */

export default {
  plugins: [
    'prettier-plugin-astro',
    'prettier-plugin-organize-attributes',
    'prettier-plugin-tailwindcss',
    'prettier-plugin-multiline-arrays',
  ],
  // prettier-plugin-multiline-arrays
  multilineArraysWrapThreshold: 3,
  // prettier-plugin-tailwindcss
  // ---- tailwindConfig: './styles/tailwind.config.js',
  // common
  singleQuote: true,
  trailingComma: 'all',
  jsxSingleQuote: false,
  tabWidth: 2,
  endOfLine: 'auto',
  semi: false,
  printWidth: 100,
  singleAttributePerLine: true,
  htmlWhitespaceSensitivity: 'css',
  overrides: [
    {
      files: '*.astro',
      options: {
        parser: 'astro',
        astroAllowShorthand: true,
      },
    },
    {
      files: '*.html',
      options: {
        parser: 'html',
        htmlWhitespaceSensitivity: 'ignore',
        printWidth: 1000,
        singleAttributePerLine: false,
        attributeGroups: [
          '^class$',
          '^(id|name)$',
          '$DEFAULT',
          '^aria-',
        ],
      },
    },
  ],
}
