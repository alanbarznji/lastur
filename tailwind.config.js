/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#f44336',
        secondary: '#2ec4b6',
        accent: '#ff9f1c',
        dark: '#1a1a1a',
        light: '#f8f9fa',
        success: '#4caf50',
        warning: '#ffc107',
        danger: '#e91e63',
        info: '#2196f3',
        bronze: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#bfa094',
          600: '#a18072',
          700: '#977669',
          800: '#846358',
          900: '#43302b',
        },
      },
      fontFamily: {
        sans: ['Bahijat', 'Tahoma', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0 4px 15px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'custom': '10px',
      },
      transitionProperty: {
        'custom': 'all',
      },
      transitionDuration: {
        'custom': '300ms',
      },
      transitionTimingFunction: {
        'custom': 'ease',
      },
    },
  },
  plugins: [],
}
