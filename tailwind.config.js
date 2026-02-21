/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        krishna: {
          deep:    '#060918',
          navy:    '#0d1235',
          indigo:  '#1a1f5e',
          teal:    '#0d9488',
          cyan:    '#0891b2',
          gold:    '#d4a843',
          amber:   '#f59e0b',
          lotus:   '#e879a0',
          petal:   '#fce7f3',
          peacock: '#0f6b7a',
        },
        glass: {
          white:  'rgba(255,255,255,0.06)',
          border: 'rgba(255,255,255,0.12)',
          gold:   'rgba(212,168,67,0.15)',
          teal:   'rgba(13,148,136,0.15)',
        }
      },
      fontFamily: {
        cinzel:  ['"Cinzel Decorative"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        lora:    ['Lora', 'serif'],
        inter:   ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px',
      },
      boxShadow: {
        'glow-gold':  '0 0 40px rgba(212,168,67,0.25), 0 0 80px rgba(212,168,67,0.10)',
        'glow-teal':  '0 0 40px rgba(13,148,136,0.25), 0 0 80px rgba(13,148,136,0.10)',
        'glow-lotus': '0 0 40px rgba(232,121,160,0.20)',
        'glass':      '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-lg':   '0 16px 64px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)',
      },
      animation: {
        'breathing':       'breathing 8s ease-in-out infinite',
        'float':           'float 12s ease-in-out infinite',
        'float-slow':      'float 20s ease-in-out infinite',
        'pulse-gold':      'pulseGold 4s ease-in-out infinite',
        'shimmer':         'shimmer 3s linear infinite',
        'particle-rise':   'particleRise linear infinite',
        'glow-pulse':      'glowPulse 6s ease-in-out infinite',
        'fade-in-up':      'fadeInUp 0.8s ease-out forwards',
        'spin-slow':       'spin 30s linear infinite',
      },
      keyframes: {
        breathing: {
          '0%,100%': { transform: 'scale(1)',    opacity: '0.7' },
          '50%':     { transform: 'scale(1.06)', opacity: '1'   },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)   rotate(0deg)'   },
          '33%':     { transform: 'translateY(-18px)  rotate(1.5deg)' },
          '66%':     { transform: 'translateY(-8px)   rotate(-1deg)'  },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 20px rgba(212,168,67,0.2)' },
          '50%':     { boxShadow: '0 0 60px rgba(212,168,67,0.5)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
        particleRise: {
          '0%':   { transform: 'translateY(100vh) scale(0)', opacity: '0'   },
          '10%':  { opacity: '1' },
          '90%':  { opacity: '0.6' },
          '100%': { transform: 'translateY(-10vh) scale(1)', opacity: '0'   },
        },
        glowPulse: {
          '0%,100%': { opacity: '0.4', transform: 'scale(1)'    },
          '50%':     { opacity: '0.9', transform: 'scale(1.05)' },
        },
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px) blur(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)    blur(0)'   },
        },
      },
      transitionTimingFunction: {
        'divine': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}