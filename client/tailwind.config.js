/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff5f6',
          100: '#ffe8eb',
          200: '#ffc8cf',
          300: '#ffa0ad',
          400: '#ff6880',
          500: '#e23744', // Zomato brand red
          600: '#c51f30',
          700: '#9c1422',
          800: '#7a111c',
          900: '#4e0a12',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      }
    },
  },
  plugins: [],
}
