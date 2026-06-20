/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        // Paleta neutra inspirada em estúdios de cinema (fundo preto).
        ink: {
          950: '#050505',
          900: '#0a0a0a',
          850: '#111111',
          800: '#1a1a1a',
          700: '#262626',
          600: '#404040',
        },
        bone: '#e7e5e4',
        gold: '#c8a96a',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'Impact', 'sans-serif'],
        sans: ['Inter', 'Helvetica', 'Arial', 'sans-serif'],
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        kenburns: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.12)' } },
      },
      animation: {
        fadeUp: 'fadeUp 0.8s ease-out both',
        kenburns: 'kenburns 18s ease-out infinite alternate',
      },
    },
  },
  plugins: [],
};
