/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Caveat', 'cursive'],
      },
      colors: {
        rosaCha: '#BE185D',
        rosaBebe: '#FCE7F3',
      },
    },
  },
  plugins: [],
}
