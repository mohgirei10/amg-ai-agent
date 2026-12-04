import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#1B1C1F',
        glass: 'rgba(35,37,37,0.72)',
        ink: '#F2F2F0',
        muted: '#B9BCC2',
        silver: '#B9BCC2',
        border: 'rgba(185,188,194,0.16)',
        chrome: '#B9BCC2',
        accent: '#D40000',
      },
      boxShadow: {
        soft: '0 18px 55px rgba(0,0,0,0.24)',
        lift: '0 28px 70px rgba(0,0,0,0.14)',
        insetGlass: 'inset 0 1px 0 rgba(255,255,255,0.85)',
      },
      borderRadius: { card: '32px', panel: '28px' },
      fontFamily: { sans: ['var(--font-sans)', 'Arial', 'sans-serif'] },
      backgroundImage: {
        chrome: 'linear-gradient(135deg,#f9f9f8 0%,#a7a7a5 28%,#f1f1ef 48%,#858583 72%,#eeeeec 100%)',
        darkchrome: 'linear-gradient(145deg,#555553 0%,#161616 48%,#777774 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config
