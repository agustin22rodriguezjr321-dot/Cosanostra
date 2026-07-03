import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './features/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#090909',
        ivory: '#F5F1EA',
        gold: '#B08A4A',
        charcoal: '#121212',
        steel: '#676767'
      }
    }
  },
  plugins: []
}

export default config
