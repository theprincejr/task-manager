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
        netflix: {
          black: '#141414',
          dark: '#181818',
          red: '#E50914',
          white: '#FFFFFF',
          grey: '#B3B3B3',
        }
      },
    },
  },
  plugins: [],
}
