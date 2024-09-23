export const CommonSizes = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  'xxl',
] as const

export type TCommonSizes = (typeof CommonSizes)[number]
