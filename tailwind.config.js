/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FFF8EC', 100: '#FCE8C5', 200: '#F7D292', 300: '#F3B552',
          400: '#EE9A3A', 500: '#E98545', 600: '#C9623D', 700: '#97423B',
          800: '#653039', 900: '#352033',
        },
        kumkum: {
          50: '#FFF1F3', 100: '#FFDADF', 500: '#F06C72', 600: '#D95668',
          700: '#AD405D', 800: '#71304E', 900: '#42233F', 950: '#21152C',
        },
        turmeric: {
          400: '#C9BDFC', 500: '#B7A7E6', 600: '#917FCB',
        },
        temple: {
          950: '#070A1A', 900: '#10172F', 800: '#123846', 700: '#0A4F57',
        },
        parchment: {
          50: '#FFFCF7', 100: '#F7F1E7', 200: '#E7DFD6', 300: '#CFC4BD',
        },
        noir: '#070A1A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'Inter', 'sans-serif'],
        accent: ['"Playfair Display"', 'serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)' },
          '50%': { opacity: '1', boxShadow: '0 0 40px rgba(245, 127, 23, 0.8)' },
        },
        swing: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite',
        swing: 'swing 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
