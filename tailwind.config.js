/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F7F3',
          100: '#E0EBE3',
          200: '#C2D7C9',
          300: '#97BAA4',
          400: '#6A9A7D',
          500: '#487A5E',
          600: '#356149',
          700: '#2B4E3B',
          800: '#243E31',
          900: '#1D3329',
          950: '#0F1F17',
        },
        ivory: {
          50: '#FDFCF9',
          100: '#F9F6EE',
          200: '#F3EDE0',
          300: '#EAE1CD',
          400: '#DDD0B4',
          500: '#CBB896',
          600: '#B39A76',
          700: '#8F7A5E',
          800: '#6B5C48',
          900: '#4A4133',
        },
        bronze: {
          50: '#FAF6F1',
          100: '#F3EBE0',
          200: '#E5D3BC',
          300: '#D2B48E',
          400: '#BE9665',
          500: '#A87C4F',
          600: '#8C6440',
          700: '#705036',
          800: '#553D2C',
          900: '#3C2C21',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
};
