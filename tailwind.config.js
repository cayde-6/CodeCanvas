/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@headlessui/react/dist/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'editor-bg': '#1E1E1E',
        'window-bg': '#2D2D2D',
      },
      boxShadow: {
        'window': '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
} 