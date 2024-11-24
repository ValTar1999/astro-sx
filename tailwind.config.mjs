/** @type {import('tailwindcss').Config} */
import formsPlugin from '@tailwindcss/forms'
import plugin from 'tailwindcss/plugin'
// import { Colors as BadgeColors } from './src/enums/Badge'
// import { Colors as InfoBoxColors } from './src/enums/UNVERIFIED/InfoBox'
// import { Colors as CardColors } from './src/enums/UNVERIFIED/-Card'
import twColors from 'tailwindcss/colors'

// const classBadgeColors = BadgeColors.map((color) => `text-${color}-800 text-${color}-400 bg-${color}-100 border-${color}-200 ring-${color}-200`)
// const classInfoBoxColors = InfoBoxColors.map((color) => `text-${color}-800 text-${color}-700 text-${color}-500 text-${color}-400 bg-${color}-50 border-${color}-400`)
// const classCardColors = CardColors.map(color => `text-${color}-900 text-balck`)

export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  safelist: [
    '',
    // 'flex-grow shadow-sm h-4 w-4 w-5 w-6 w-7 w-8 w-9 w-96 w-60 w-3 h-3 w-3.5 h-3.5 ring-smart-secondary ring-smart-main bg-yellow-100',
    // ...classBadgeColors,
    // ...classInfoBoxColors,
    // ...classCardColors,
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"'],
        sign: ['"Meow Script"'],
        mono: ['"Roboto Mono"'],
      },
      backgroundColor: {
        card: '#142435',
      },
      backgroundImage: {
        aside: 'linear-gradient(180deg, #1E326F 0%, #090C38 100%)',
        'button-blue': 'linear-gradient(108deg, #3773FF 3.3%, #2254CA 99.23%)',
        'button-blue-hover': 'linear-gradient(108deg, #195BF5 3%, #284DA4 100%)',
      },
      boxShadow: {
        'button-secondary': 'inset 0 0 0 1px #d1d5db, 0 1px 2px 0 rgb(0 0 0 / 0.05)',
      },
      colors: {
        'smart-main': '#2563EB',
        'smart-main-darken': '#1D4ED8',
        'smart-secondary': '#2563EB',
        'smart-secondary-lighten': '#EFF6FF',
        'smart-secondary-darken': '#1D4ED8',
        green: twColors.emerald,
        yellow: twColors.amber,
        purple: twColors.violet,
        blue: twColors.blue,
      },
      width: {
        card: '21.4375rem',
        '1px': '1px',
        3.5: '0.875rem',
        4.5: '1.125rem',
        13: '3.25rem',
        35: '8.75rem',
        50: '12.5rem',
        90: '22.5rem',
        100: '26.75rem',
        86: '21.5rem',
        128: '32rem',
        150: '37.5rem',
        175: '42.5rem',
        200: '61.25rem',
      },
      maxWidth: {
        86: '21.5rem',
        95: '25rem',
        256: '64rem',
        '8xl': '88rem',
        '9xl': '96rem',
        120: '30rem',
        128: '32rem',
        150: '36.75rem',
      },
      height: {
        card: '13.6875rem',
        3.5: '0.875rem',
        'screen-minus-110': 'calc(100dvh - 110px)',
        66: '16.5rem',
      },
      fontSize: {
        xxs: [
          '0.625rem',
          {
            lineHeight: '0.75rem',
          },
        ],
        '5.5xl': [
          '3.5rem',
          {
            lineHeight: '4rem',
          },
        ],
      },
      borderRadius: {
        '1px': '1px',
        '2lg': '10px',
      },
      // padding: {
      //   '3px': '3px',
      //   '5px': '5px',
      //   18.5: '4.63rem',
      // },
      // margin: {
      //   '1px': '1px',
      // },
      // transitionProperty: {
      //   width: 'width',
      // },
      // transformOrigin: {
      //   'center-left': 'center left',
      // },
      // opacity: {
      //   m: '0.918',
      // },
      // backgroundImage: {
      //   'purple-linear': 'linear-gradient(180deg, #8363ED 0%, #6336D1 100%)',
      //   'green-linear': 'linear-gradient(180deg, #10B981 0%, #42936C 100%)',
      //   'yellow-linear': 'linear-gradient(180deg, #F2C04B 0%, #E9A03B 100%)',
      //   'orange-gradient': 'linear-gradient(180deg, #ED964F 0%, #E97A35 100%)',
      //   'blue-gradient': 'linear-gradient(180deg, #3290FF 0%, #0240D1 100%)',
      //   'dark-blue-gradient': 'linear-gradient(180deg, #02296C -26%, #011A46 100%)',
      //   'collect-gradient': 'linear-gradient(31deg, #0295C9 -23%, #0CD2E1 111%)',
      //   'rfp-gradient': 'linear-gradient(180deg, #4F46E5 0%, #2119A2 100%)',
      //   'card-gradient': 'linear-gradient(180deg, #3A4253 0%, #111827 100%)',
      // },
      // borderRadius: {
      //   '1px': '1px',
      // },
      // boxShadow: {
      //   'modal-style': '0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05), 0px 0px 0px 1px rgba(0, 0, 0, 0.05)',
      //   dropdown: '0px 0px 0px 1px #0000000D, 0px 4px 6px -2px #0000000D, 0px 10px 15px -3px #0000001A',
      // },
    },
  },
  plugins: [
    formsPlugin,
    plugin(({ addVariant }) => {
      addVariant('target-checked', ({ modifySelectors }) => {
        return modifySelectors(({ className }) => {
          return `.target-checked:checked ~ .${className}`
        })
      })
    }),
    plugin(({ addVariant }) => {
      addVariant('target-checked-deep', ({ modifySelectors }) => {
        return modifySelectors(({ className }) => {
          return `.target-checked:checked ~ * > .${className}`
        })
      })
    }),
  ],
}
