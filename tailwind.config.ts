import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

/** Tokens are stored as RGB channels so Tailwind opacity modifiers keep working. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'] },
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        card: { DEFAULT: token('card'), foreground: token('card-foreground') },
        popover: { DEFAULT: token('popover'), foreground: token('popover-foreground') },
        primary: {
          DEFAULT: token('primary'),
          hover: token('primary-hover'),
          tint: token('primary-tint'),
          foreground: token('primary-foreground'),
        },
        secondary: { DEFAULT: token('secondary'), foreground: token('secondary-foreground') },
        muted: { DEFAULT: token('muted'), foreground: token('muted-foreground') },
        accent: { DEFAULT: token('accent'), foreground: token('accent-foreground') },
        success: token('success'),
        warning: token('warning'),
        destructive: {
          DEFAULT: token('destructive'),
          foreground: token('destructive-foreground'),
        },
        info: token('info'),
        border: token('border'),
        input: token('input'),
        ring: token('ring'),
        activity: {
          feeding: token('activity-feeding'),
          sleep: token('activity-sleep'),
          diaper: token('activity-diaper'),
          meal: token('activity-meal'),
          health: token('activity-health'),
          medication: token('activity-medication'),
          photo: token('activity-photo'),
          attendance: token('activity-attendance'),
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'caret-blink': { '0%,70%,100%': { opacity: '1' }, '20%,50%': { opacity: '0' } },
      },
      animation: { 'caret-blink': 'caret-blink 1.25s ease-out infinite' },
    },
  },
  plugins: [animate],
} satisfies Config
