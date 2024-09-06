export const Varians = [
  'true',
  'false',
] as const

export type TVarians = (typeof Varians)[number]

export const classes = {
  true: 'rounded-xl',
  false: 'rounded-t-xl',
}
