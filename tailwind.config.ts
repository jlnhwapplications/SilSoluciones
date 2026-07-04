import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['var(--font-sora)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        fraunces: ['var(--font-fraunces)', 'serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        dark: '#172B36',
        'dark-2': '#0A1419',
        petrol: '#114C5A',
        yellow: '#FFC801',
        'yellow-hover': '#FFD647',
        'yellow-text': '#B58D00',
        orange: '#FF9932',
        light: '#F1F6F4',
        surface: '#D9E8E2',
        ink: '#102028',
        whatsapp: '#25D366',
      },
    },
  },
}

export default config
