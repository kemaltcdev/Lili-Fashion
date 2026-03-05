
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        charcoal: 'rgb(var(--color-charcoal) / <alpha-value>)',
        cream: 'rgb(var(--color-cream) / <alpha-value>)',
        gold: 'rgb(var(--color-gold) / <alpha-value>)',
        taupe: 'rgb(var(--color-taupe) / <alpha-value>)',
        'deep-brown': 'rgb(var(--color-deep-brown) / <alpha-value>)',
        'pure-white': 'rgb(var(--color-pure-white) / <alpha-value>)',
        'soft-gray': 'rgb(var(--color-soft-gray) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      letterSpacing: {
        widest: '.2em',
      },
      transitionTimingFunction: {
        'lux': 'cubic-bezier(0.4, 0, 0.2, 1)',
      }
    },
  },
  plugins: [],
}
