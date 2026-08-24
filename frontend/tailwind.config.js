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
          50: '#f0f6ff',
          500: '#6366f1',
          600: '#4f46e5',
          900: '#0b0f19',
          950: '#030712',
        },
      },
    },
  },
  plugins: [],
}