// hero.ts
import { heroui } from '@heroui/react'

export default heroui({
  addCommonColors: true,
  themes: {
    dark: {
      colors: {
        primary: {
          50: '#283d07',
          100: '#3f610a',
          200: '#56850e',
          300: '#6da812',
          400: '#84cc16',
          500: '#9ad53f',
          600: '#afde68',
          700: '#c5e790',
          800: '#daf0b9',
          900: '#f0f9e2',
          DEFAULT: '#84cc16',
        },
        success: {
          50: '#0a3b1c',
          100: '#105e2d',
          200: '#16803d',
          300: '#1ca34e',
          400: '#22c55e',
          500: '#49cf7a',
          600: '#6fd996',
          700: '#96e3b3',
          800: '#bdeecf',
          900: '#e3f8eb',
          DEFAULT: '#22c55e',
        },
      },
    },
  },
  layout: {
    disabledOpacity: '0.6',
    radius: {
      small: '0.25rem',
      medium: '0.5rem',
      large: '0.75rem',
    },
  },
})
