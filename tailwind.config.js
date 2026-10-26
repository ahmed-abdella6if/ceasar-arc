/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F5F0',
        sand: '#EAE6DE',
        ink: '#20211E',
        muted: '#77766F',
        bronze: { DEFAULT: '#9C7A52', light: '#B8976E', dark: '#7E6140' },
        line: 'rgba(32, 33, 30, 0.12)',
      },
      fontFamily: {
        // Language-dependent stacks, defined in src/index.css (html[lang=…])
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        latin: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        eyebrow: '0.28em',
      },
      maxWidth: {
        site: '1440px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
