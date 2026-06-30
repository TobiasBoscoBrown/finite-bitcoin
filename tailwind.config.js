/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0A0A0B', 900: '#0E0E10', 800: '#141417', 700: '#1C1C20', 600: '#26262B' },
        bone: { 50: '#F7F6F3', 100: '#EDECE7', 200: '#D6D4CC', 300: '#A8A69E', 400: '#76746C' },
        orange: { DEFAULT: '#F7931A', soft: '#FBB454', deep: '#C9710C' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { brand: '0.42em', wide2: '0.18em' },
      maxWidth: { editorial: '1240px' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(18px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fade-in 1.2s ease forwards',
      },
    },
  },
  plugins: [],
}
