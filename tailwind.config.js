/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#4F46E5', // Indigo (calm tech)
        },
        accent: {
          500: '#F97316', // Saffron (wisdom, energy)
        },
        background: {
          deep: '#0f0f1b',
        }
      },
      fontFamily: {
        lora: ['Lora', 'serif'],
        inter: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}