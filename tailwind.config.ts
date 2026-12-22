import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './common/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './modules/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // KanisaSoft brand colours (from the header) — use these everywhere
      //   bg-brand / text-brand            -> #334155 (slate)
      //   bg-brand-yellow / text-brand-yellow -> #f0ce32
      colors: {
        brand: {
          DEFAULT: '#334155',
          yellow: '#f0ce32',
        },
      },
      fontFamily: {
        sans: ['var(--font-open-sans)', 'sans-serif'],
        display: ['var(--font-montserrat)', 'var(--font-open-sans)', 'sans-serif'],
      },
      keyframes: {
        progress: { from: { width: '0%' }, to: { width: '100%' } },
      },
      animation: {
        progress: 'progress linear forwards',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
}
export default config
