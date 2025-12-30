/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'health-blue': '#1e40af',
        'health-green': '#10b981',
        'health-yellow': '#f59e0b',
        'health-red': '#ef4444',
      },
    },
  },
  plugins: [],
}

