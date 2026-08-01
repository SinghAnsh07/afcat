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
        afcat: {
          blue: '#0F2C59',
          gold: '#FFB800',
          sky: '#00A8E8',
          dark: '#0B132B',
          card: '#1C2541',
          accent: '#48CAE4'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
