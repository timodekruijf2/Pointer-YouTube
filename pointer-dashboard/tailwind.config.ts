import type { Config } from 'tailwindcss'
const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        p: {
          bg:        '#0a0a0a',
          surface:   '#141414',
          elevated:  '#1c1c1c',
          btn:       '#242424',
          border:    '#2a2a2a',
          muted:     '#525252',
          secondary: '#a3a3a3',
          primary:   '#f5f5f5',
          red:       '#FF5362',
          green:     '#22c55e',
          yellow:    '#eab308',
          orange:    '#f97316',
          error:     '#ef4444',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
      borderRadius: {
        card: '12px',
        btn:  '8px',
        pill: '999px',
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite',
        'fade-up': 'fadeUp 0.3s ease forwards',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
