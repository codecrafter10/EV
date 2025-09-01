/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 30px -10px rgba(0,0,0,0.25)'
      }
    },
  },
  plugins: [],
}
