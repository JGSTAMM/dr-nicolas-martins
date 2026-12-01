import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#050506',
          900: '#0A0A0C',
          850: '#111114',
          800: '#18181C',
          700: '#26262C',
          600: '#3A3A42',
        },
        ouro: {
          light: '#F5E1A4',
          DEFAULT: '#D4AF37',
          dark: '#B58D26',
          deep: '#876514',
        },
        marfim: {
          50: '#FAF8F5',
          100: '#EFECE6',
          200: '#D6D0C4',
          300: '#A8A196',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 32px -6px rgba(212, 175, 55, 0.32)',
        'gold-ring': '0 0 0 1px rgba(212, 175, 55, 0.35), 0 20px 45px -15px rgba(0, 0, 0, 0.75)',
        '3d-dark-lift': '0 24px 50px -15px rgba(0, 0, 0, 0.85)',
      },
    },
  },
  plugins: [],
}

export default config
