export const Varians = [
  'step1',
  'step2',
  'step3',
] as const

export type TVarians = (typeof Varians)[number]

export const classes = {
  step1: 'w-2.5',
  step2: 'w-full',
  step3: 'w-full',
}
