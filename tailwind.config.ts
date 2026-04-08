import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:            '#F5F4F0',
        surface:       '#FFFFFF',
        'surface-subtle': '#F0EFEB',
        border:        '#E4E2DD',
        'text-primary':   '#111111',
        'text-secondary': '#6B7280',
        'text-muted':     '#9CA3AF',
        accent:        '#2B3A52',
        'accent-hover':   '#3D5275',
        'accent-light':   '#EEF1F5',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1100px',
      },
      borderWidth: {
        hairline: '0.5px',
      },
    },
  },
  plugins: [],
}

export default config
