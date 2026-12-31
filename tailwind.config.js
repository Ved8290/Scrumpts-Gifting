/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFFDF9',
        champagne: '#F8F2E9',
        beige: '#EDE1D2',
        dustyrose: '#E9C4C3',
        blush: '#F5E3E0',
        burgundy: {
          DEFAULT: '#70243C',
          dark: '#561A2D',
          light: '#8E3853',
        },
        gold: {
          DEFAULT: '#C7A46A',
          light: '#DEC391',
          dark: '#A98448',
        },
        darkbrown: '#46352E',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -20px rgba(70, 53, 46, 0.14)',
        soft: '0 10px 30px -12px rgba(70, 53, 46, 0.09)',
      },
    },
  },
  plugins: [],
};
