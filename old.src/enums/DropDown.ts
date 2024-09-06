export const Separators = [
  'on',
  'off',
] as const

export type TSeparators = (typeof Separators)[number]

export const classes = {
  on: 'border-t border-gray-900 border-opacity-5',
  off: '',
}
