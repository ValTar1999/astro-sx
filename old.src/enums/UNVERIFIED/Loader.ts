export const Sizes = [
  'xl',
  'lg',
  'md',
] as const

export type TSizes = (typeof Sizes)[number]

export const classes = {
  xl: 'w-11 h-11',
  lg: 'w-8 h-8',
  md: 'w-4 h-4',
}
