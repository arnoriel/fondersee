/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Untuk kesan premium
      },
      colors: {
        primary: '#000000',
        secondary: '#FFFFFF',
        accent: '#F3F3F3',
      }
    },
  },
  plugins: [],
}