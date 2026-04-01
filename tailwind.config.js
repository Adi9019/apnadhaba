/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#E85D2A',
          dark: '#C94D1F',
          light: '#FFF3EE',
        },
        accent: '#1A1A2E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      scale: {
        '98': '0.98',
      }
    },
  },
  plugins: [],
}
