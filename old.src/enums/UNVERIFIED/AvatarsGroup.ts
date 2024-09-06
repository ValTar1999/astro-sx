export const Varians = [
  'xs',
  'sm',
  'md',
] as const

export type TVarians = (typeof Varians)[number]

export const classes = {
  xs: '-space-x-1',
  sm: '-space-x-2',
  md: '-space-x-2',
}
