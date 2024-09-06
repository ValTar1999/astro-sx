export const Varians = [
  'default',
  'error',
] as const

export type TVarians = (typeof Varians)[number]

export const classes = {
  default: {
    checkbox: 'rounded border-gray-300 hover:border-gray-400 text-indigo-600 hover:text-indigo-700 focus:ring-indigo-600',
    radio: 'rounded-full border-gray-300 hover:border-gray-400 text-indigo-600 hover:text-indigo-700 focus:ring-indigo-600',
  },
  error: {
    checkbox: 'rounded border-red-500 hover:border-red-600',
    radio: 'rounded-full border-red-500 hover:border-red-600',
  },
}

export const Rounded = [
  'default',
  'full',
] as const

export type TRounded = (typeof Rounded)[number]

export const roundeds = {
  default: 'rounded',
  full: 'rounded-full',
}
