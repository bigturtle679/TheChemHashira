/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0D1B2A',
        'secondary': '#14B8A6',
        'accent': '#00A6FB',
        'neutral': '#F0F2F5',
        'text': '#1B263B',
      }
    },
  },
  plugins: [],
}
