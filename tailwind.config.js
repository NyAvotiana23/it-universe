/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'it-white': '#FFFFFF',
        'it-mauve': '#C9A84C',
        'it-green': '#B2D235',
        'it-yellow': '#FFE100',
        'it-blue': '#130077',
      },
    },
  },
  plugins: [],
}

