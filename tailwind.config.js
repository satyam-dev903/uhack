/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: '#0a0a0f',
        accent: {
          purple: '#BA34FF',
          blue: '#3b82f6',
        }
      },
      backdropBlur: {
        xl: '24px',
      }
    },
  },
  plugins: [],
}
