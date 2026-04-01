import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        panel: '0 18px 60px rgba(12, 16, 33, 0.14)',
      },
      colors: {
        shell: 'rgb(var(--shell) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        stroke: 'rgb(var(--stroke) / <alpha-value>)',
        copy: 'rgb(var(--copy) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        success: 'rgb(var(--success) / <alpha-value>)',
        warning: 'rgb(var(--warning) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        accentSoft: 'rgb(var(--accent-soft) / <alpha-value>)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(to right, rgba(128, 136, 168, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(128, 136, 168, 0.14) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
