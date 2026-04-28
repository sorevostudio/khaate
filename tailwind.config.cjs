/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        khaate: {
          ink: '#0F0E0C',
          'ink-2': '#08070A',
          paper: '#FAF7F2',
          ember: '#FF5A1F',
          gold: '#F2B33D',
          blood: '#C8341B',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'ui-serif', 'Georgia', 'serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 50s linear infinite',
        'marquee-slow': 'marquee 60s linear infinite',
        wobble: 'wobble 200ms ease-in-out',
        'fade-up': 'fadeUp 600ms cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'underline-draw': 'underlineDraw 700ms ease-out 400ms both',
        'spring-up': 'springUp 320ms cubic-bezier(0.34, 1.56, 0.64, 1) both',
        flicker: 'flicker 180ms steps(2, end)',
        flash: 'flash 80ms ease-out',
        'ember-pulse': 'emberPulse 2.4s ease-in-out infinite',
        'siren-spin': 'sirenSpin 8s linear infinite',
        'siren-pulse': 'sirenPulse 1.6s ease-in-out infinite',
        'stamp-slam': 'stampSlam 600ms cubic-bezier(0.16, 1, 0.3, 1) 700ms both',
        'word-rise': 'wordRise 800ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'tape-jitter': 'tapeJitter 0.18s steps(2, end) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        wobble: {
          '0%,100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-1deg)' },
          '75%': { transform: 'rotate(1deg)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        underlineDraw: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        springUp: {
          '0%': { opacity: '0', transform: 'translateY(60px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        flicker: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        flash: {
          '0%': { opacity: '0.9' },
          '100%': { opacity: '0' },
        },
        emberPulse: {
          '0%,100%': { boxShadow: '0 0 0 1px rgba(255,90,31,0.5), 0 20px 60px -10px rgba(255,90,31,0.55), 0 0 0 0 rgba(255,90,31,0.5)' },
          '50%': { boxShadow: '0 0 0 1px rgba(255,90,31,0.8), 0 30px 80px -10px rgba(255,90,31,0.85), 0 0 0 16px rgba(255,90,31,0)' },
        },
        sirenSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        sirenPulse: {
          '0%,100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        stampSlam: {
          '0%': { opacity: '0', transform: 'rotate(-22deg) scale(2.6)' },
          '60%': { opacity: '1', transform: 'rotate(-12deg) scale(0.94)' },
          '100%': { opacity: '1', transform: 'rotate(-12deg) scale(1)' },
        },
        wordRise: {
          '0%': { opacity: '0', transform: 'translateY(40%) skewY(8deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) skewY(0)' },
        },
        tapeJitter: {
          '0%,100%': { transform: 'rotate(-3deg) translate(0,0)' },
          '50%': { transform: 'rotate(-3deg) translate(0.5px, -0.5px)' },
        },
      },
      backgroundImage: {
        'ember-radial': 'radial-gradient(ellipse at top right, rgba(255,90,31,0.18), transparent 60%)',
        'gold-radial': 'radial-gradient(ellipse at bottom left, rgba(242,179,61,0.10), transparent 50%)',
      },
    },
  },
  plugins: [],
};
