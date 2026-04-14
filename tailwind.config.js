/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        accent: '#FF6B2B',
        price: '#E8450A',
        bg: '#F5F4F0',
      },
      borderRadius: {
        card: '10px',
      }
    },
  },
  plugins: [],
}
