/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0E1B4D', 700: '#26356B', 500: '#5A6590', 300: '#A7AECB', 100: '#E7E9F3', 50: '#F6F7FB' },
        brand: { DEFAULT: '#6D5BD0', dark: '#5645B8', soft: '#EFECFB' },
        band: { excellent: '#1F9D6B', good: '#3B6FD4', average: '#D99A22', needs: '#D2475B' },
      },
      fontFamily: { display: ['Sora', 'system-ui', 'sans-serif'], sans: ['"DM Sans"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
