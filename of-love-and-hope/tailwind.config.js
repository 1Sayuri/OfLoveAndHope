/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EC',
        blush: '#E7C3BE',
        sage: {
          DEFAULT: '#93A97F',
          light: '#C7D3B8',
          dark: '#5F7350',
        },
        forest: '#3F4F35',
        gold: '#C89B5C',
        terracotta: '#C1795A',
        plum: '#6B4A57',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Quicksand', 'sans-serif'],
      },
      backgroundImage: {
        'soft-gradient': 'linear-gradient(180deg, #FBF6EC 0%, #F3EBDC 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(4deg)' },
        },
        flutter: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(-8deg)' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(30px, -20px) rotate(6deg)' },
          '50%': { transform: 'translate(60px, 0) rotate(-4deg)' },
          '75%': { transform: 'translate(30px, 20px) rotate(3deg)' },
          '100%': { transform: 'translate(0, 0) rotate(0deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        flutter: 'flutter 2.4s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
