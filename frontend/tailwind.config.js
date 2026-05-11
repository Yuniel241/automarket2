/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Inter', 'sans-serif'],
      },
      colors: {
        // Ask_Cars palette — noir, rouge, blanc, gris
        brand: {
          50:  '#fef2f2',
          100: '#fee2e2',
          400: '#E10600',
          500: '#E10600',
          600: '#C00500',
          700: '#a00400',
        },
        askcars: {
          black: '#0D0D0D',
          red:   '#E10600',
          white: '#FFFFFF',
          dark:  '#1F1F1F',
          light: '#E5E5E5',
        },
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
  plugins: [],
}