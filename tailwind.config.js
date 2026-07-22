/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand blue — the "ENERGETICO" wordmark. Drives all primary controls.
        primary: {
          50: '#eef7fb',
          100: '#d4ebf5',
          200: '#aed9ec',
          300: '#7cc0de',
          400: '#40a4cf',
          500: '#1789c4',
          600: '#0f6ea0',
          700: '#0d5980',
        },
        // Brand green — the pixelated skyline.
        energetico: {
          blue: '#1789c4',
          'blue-dark': '#0f6ea0',
          green: '#4faa4e',
          'green-light': '#8cc63f',
          teal: '#2a9d8f',
          dark: '#1e293b',
        },
      },
      backgroundImage: {
        // Blue → green sweep pulled straight from the logo.
        'energetico-gradient': 'linear-gradient(135deg, #1789c4 0%, #2a9d8f 55%, #4faa4e 100%)',
      },
    },
  },
  plugins: [],
}
