export const Varians = [
  'default',
  'checked',
  'error',
] as const

export type TVarians = (typeof Varians)[number]

export const classes = {
  default: 'border border-gray-300',
  checked: 'border-2 border-blue-600',
  error: 'border border-red-500',
}

export const State = [
  'default',
  'disabled',
] as const

export type TState = (typeof State)[number]

export const states = {
  default: 'contrast-100 pointer-events-auto bg-white hover:bg-gray-50 focus:bg-white',
  disabled: 'contrast-[0.9] opacity-60 bg-gray-100 pointer-events-none select-none',
}
