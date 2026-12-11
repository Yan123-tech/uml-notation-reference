/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        canvas: '#F3F3F3',
        block: '#FAFAFA',
        line: '#E5E5E5',
        lineStrong: '#D1D1D1',
        ink: '#242424',
        muted: '#4B5563',
        faint: '#6B7280',
        accent: '#111111',
        slateInk: '#0F172A',
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '860px',
      },
      borderWidth: {
        hair: '1px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
