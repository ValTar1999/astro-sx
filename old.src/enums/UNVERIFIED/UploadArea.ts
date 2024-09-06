export const Varians = [
  'default',
  'error',
] as const

export type TVarians = (typeof Varians)[number]

export const classes = {
  default: 'hover:bg-blue-50 hover:border-blue-600 border-gray-300',
  error: 'border-red-300',
}
