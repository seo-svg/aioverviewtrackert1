/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ce-navy': '#0f172a',
        'ce-navy-light': '#1e293b',
        'ce-gold': '#fbbf24',
        'ce-green': '#39ff14',
      },
    },
  },
  plugins: [],
}
