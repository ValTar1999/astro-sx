import { focusButton } from '../config/commonStyles'

export const Variants = [
  'primary',
  'secondary',
  'primaryTransparent',
  'primaryDistructive',
  'yellow',
  'linkYellow',
  'green',
  'linkGreen',
  'gray',
  'linkPrimary',
  'linkSecondary',
  'linkError',
  'linkGray',
  'add_on',
  'blueGredient',
  'white',
] as const

export type TVariants = (typeof Variants)[number]

export const sizes = {
  buttonSize: {
    default: {
      xxl: 'text-base p-2',
      xl: 'text-base px-3.5 py-2.5',
      lg: 'text-base px-3 py-2',
      md: 'text-sm px-2.5 py-1.5',
      sm: 'text-sm px-2 py-1',
      xs: 'text-xs px-1.5 py-0.5',
    },
    only: {
      xxl: 'p-2',
      xl: 'p-2.5',
      lg: 'p-2',
      md: 'p-1.5',
      sm: 'p-1',
      xs: 'p-0.5',
    },
  },
  iconSize: {
    default: {
      xxl: 'w-8 h-8',
      xl: 'w-5 h-5',
      lg: 'w-5 h-5',
      md: 'w-5 h-5',
      sm: 'w-4.5 h-4.5',
      xs: 'w-4 h-4',
    },
    only: {
      xxl: 'w-8 h-8',
      xl: 'w-5 h-5',
      lg: 'w-5 h-5',
      md: 'w-5 h-5',
      sm: 'w-4.5 h-4.5',
      xs: 'w-4 h-4',
    },
  },
  iconMargin: {
    left: {
      xxl: '-ml-1 mr-3',
      xl: '-ml-1 mr-3',
      lg: '-ml-1 mr-3',
      md: '-ml-1 mr-2',
      sm: '-ml-0.5 mr-1.5',
      xs: '-ml-0.5 mr-1',
    },
    right: {
      xxl: '-mr-1 ml-3',
      xl: '-mr-1 ml-3',
      lg: '-mr-1 ml-3',
      md: '-mr-1 ml-2',
      sm: '-mr-0.5 ml-1.5',
      xs: '-mr-0.5 ml-1',
    },
  },
  rounded: {
    xxl: 'rounded-lg',
    xl: 'rounded-md',
    lg: 'rounded-md',
    md: 'rounded-md',
    sm: 'rounded',
    xs: 'rounded',
  },
}

export const classes = {
  common: 'inline-flex items-center justify-center font-semibold text-center whitespace-nowrap',
  disabled: 'disabled:opacity-40 disabled:pointer-events-none',
  colors: {
    primary: `bg-smart-main text-white shadow-sm enabled:hover:bg-smart-main-darken ${focusButton('focus:ring-blue-600')}`,
    blueGredient: `bg-button-blue text-white shadow-button-blue enabled:hover:bg-button-blue-hover ${focusButton('focus:ring-blue-600')}`,
    secondary: `text-gray-700 shadow-button-secondary enabled:bg-white enabled:hover:bg-gray-50 ${focusButton('focus:ring-blue-600')}`,
    gray: `bg-gray-50 text-gray-700 enabled:hover:bg-gray-200 ${focusButton('focus:ring-smart-main')}`,
    gray100: `bg-gray-100 text-gray-600 enabled:hover:bg-gray-200 ${focusButton('focus:ring-smart-main')}`,
    linkPrimary: `bg-transparent text-smart-secondary group enabled:hover:text-smart-secondary-darken ${focusButton('focus:ring-smart-main')}`,
    linkSecondary: `bg-transparent text-gray-500 group enabled:hover:text-gray-600 ${focusButton('focus:ring-smart-main')}`,
    linkError: `bg-transparent text-red-500 group enabled:hover:text-red-600 ${focusButton('focus:ring-red-600')}`,
    primaryDistructive: `bg-red-600 text-white shadow-sm enabled:hover:bg-red-700 ${focusButton('focus:ring-red-600')}`,
    primaryTransparent: `bg-blue-50 text-blue-600 enabled:hover:bg-blue-100 ${focusButton('focus:ring-blue-600')}`,
    yellow: `bg-yellow-600 text-white enabled:hover:bg-yellow-700 ${focusButton('focus:ring-yellow-600')}`,
    green: `bg-green-600 text-white enabled:hover:bg-green-700 ${focusButton('focus:ring-green-600')}`,
    add_on: `text-gray-700 outline-0 ${focusButton('focus:ring-blue-600')}`,
    linkYellow: `bg-transparent text-yellow-500 group enabled:hover:text-yellow-600 ${focusButton('focus:ring-yellow-600')}`,
    linkGreen: `bg-transparent text-green-500 group enabled:hover:text-green-600 ${focusButton('focus:ring-green-600')}`,
    linkGray: `bg-transparent text-gray-600 group enabled:hover:text-gray-700 ${focusButton('focus:ring-blue-600')}`,
    danger: `bg-red-600 text-white enabled:hover:bg-red-700${focusButton('focus:ring-red-600')}`,
    white: `text-gray-700 shadow-button-secondary bg-white enabled:hover:bg-gray-50 ${focusButton('focus:ring-blue-600')}`,
  },
  colorsIcon: {
    secondary: 'text-gray-500',
    gray: 'text-gray-500',
    gray100: 'text-gray-500',
    linkPrimary: 'text-smart-secondary group-hover:text-smart-secondary-darken',
    linkSecondary: 'text-gray-400 group-hover:text-gray-500',
    linkError: 'text-red-400 group-hover:text-red-500',
    linkGray: 'text-gray-500 group-hover:text-gray-600',
    primaryTransparent: 'text-blue-500',
    white: 'text-gray-500',
  },
}
