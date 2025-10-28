/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#eaeefe',
          200: '#cdd7fd',
          300: '#9db0fb',
          400: '#6c88f8',
          500: '#3c61f6',
          600: '#2b4ada',
          700: '#213ab0',
          800: '#172a86',
          900: '#101f62'
        }
      }
    }
  },
  plugins: []
};
