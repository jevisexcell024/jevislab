import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      // The whole site runs on a cool, monochrome "instrument panel" grey scale. The older names
      // (black, white, purple, lime...) are kept as roles so components did not need rewriting.
      black: '#101316', // ink black
      white: '#DDE1E5', // light panel grey
      purple: '#2B3238', // charcoal, for the dark bands
      lime: '#C2C8CE', // mid grey accent
      // Secondary text on light grounds
      ink: '#3C444B',
      // Secondary text on dark grounds
      mist: '#B3BBC2',
      // Divider on dark grounds
      rule: '#3A4147',
      // Team section
      cream: '#C9CED3',
      sage: '#BCC3C9',
      lilac: '#AEB6BD',
      peach: '#D9DDE1',
      sand: '#CFD4D8',
      greige: '#B9C0C6',
      stone: '#59616A',
      // Palette by its own names
      matcha: '#A9C632',
      brew: '#1D2E1B',
      tea: '#C8D2A6',
      bamboo: '#E6D4A6',
      // Hero: Sunny Yellow and Sky Blue from the arches picture, with a deep blue for text
      sun: '#F6D314',
      sky: '#4683BC',
      night: '#12263A',
      ocean: '#24507F',
      // About section
      forest: '#101316',
      oat: '#DDE1E5',
      fog: '#CFD4D8',
    },
    // Square, technical corners; only true circles (dots, round icons) stay round
    borderRadius: {
      none: '0',
      card: '2px',
      chip: '2px',
      tile: '2px',
      pill: '2px',
      full: '9999px',
    },
    boxShadow: {
      none: 'none',
    },
    fontFamily: {
      display: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      soft: ['Manrope', 'system-ui', 'sans-serif'],
      serif: ['Fraunces', 'Georgia', 'serif'],
      techno: ['"Space Mono"', '"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
    extend: {
      // Services carousel motion
      keyframes: {
        pop: {
          '0%': { opacity: '0', transform: 'translateY(80px) rotate(-8deg) scale(0.7)' },
          '60%': { opacity: '1', transform: 'translateY(-12px) rotate(3deg) scale(1.04)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(0) scale(1)' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0) rotate(-6deg)' },
          '50%': { transform: 'translateY(-12px) rotate(6deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0)' },
          '20%': { transform: 'rotate(-8deg) scale(1.1)' },
          '40%': { transform: 'rotate(8deg) scale(1.1)' },
          '60%': { transform: 'rotate(-5deg)' },
          '80%': { transform: 'rotate(5deg)' },
        },
        slide: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        // Navbar
        drop: {
          '0%': { opacity: '0', transform: 'translateY(-140%) scale(0.92)' },
          '70%': { opacity: '1', transform: 'translateY(6px) scale(1.01)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 55%': { transform: 'translateX(-220%) skewX(-18deg)' },
          '100%': { transform: 'translateX(520%) skewX(-18deg)' },
        },
        twinkle: {
          '0%, 100%': { transform: 'rotate(0) scale(1)' },
          '50%': { transform: 'rotate(90deg) scale(1.35)' },
        },
      },
      animation: {
        pop: 'pop 800ms cubic-bezier(0.34, 1.56, 0.64, 1) backwards',
        bob: 'bob 3.2s ease-in-out infinite',
        wiggle: 'wiggle 600ms ease-in-out',
        // Keep the duration in step with AUTOPLAY_MS in Services.tsx
        slide: 'slide 3200ms linear forwards',
        drop: 'drop 1000ms cubic-bezier(0.34, 1.56, 0.64, 1) both',
        rise: 'rise 600ms cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 3.6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
