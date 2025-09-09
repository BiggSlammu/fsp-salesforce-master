/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        salesforce: {
          blue: '#0176d3',
          'blue-dark': '#014486',
          'blue-light': '#e1f5fe',
          gray: '#f4f6f9',
          'gray-dark': '#706e6b',
          'gray-light': '#f8f9fa',
          border: '#dddbda'
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}