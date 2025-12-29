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
        arabic: ['Amiri', 'serif'],
      },
      colors: {
        primary: '#00A991',
        secondary: '#FFC107',
        background: '#F5F5F5',
        text: '#333333',
        accent: '#E0F7FA',
      }
    },
  },
  plugins: [],
}
