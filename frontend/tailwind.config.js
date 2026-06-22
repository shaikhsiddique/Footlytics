/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Floodlight" palette — a match-night broadcast graphics package, not a printed page.
        // Deep navy pitch-under-lights, frosted scoreboard white, and a blue/violet duo for accents.
        paper: {
          DEFAULT: '#0E1729',     // night-navy page & card surface
          deep: '#080F1C',        // recessed wells (photo well, avatars, sunken panels)
          line: '#27365A',        // visible hairlines / track fills against navy
        },
        ink: {
          DEFAULT: '#C9D4EE',     // frosted scoreboard white — primary text & rule lines
          soft: '#93A0C4',        // secondary text
          faint: '#5E6A91',       // meta / mono / low-emphasis text
        },
        stamp: {
          DEFAULT: '#7C5CFC',     // violet spot-accent — brand mark, alerts, elite tier
          dim: '#5B3FC4',
        },
        pitch: {
          DEFAULT: '#4C7BFF',     // electric blue — secondary accent, online state, top tier
          bright: '#7DA2FF',
        },
        gold: {
          DEFAULT: '#B6ABFB',     // soft violet-glow highlight, used sparingly
        },
      },
      fontFamily: {
        // Bebas Neue = scoreboard numerals. Rajdhani = technical kit-graphic lettering for section heads.
        display: ['Bebas Neue', 'Archivo', 'sans-serif'],
        stencil: ['Rajdhani', 'sans-serif'],
        body: ['Archivo', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'paper-fiber': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012' numOctaves='4' result='t'/%3E%3CfeColorMatrix in='t' type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        'halftone': 'radial-gradient(circle, rgba(201,212,238,0.07) 1px, transparent 1.4px)',
        'stadium-night': "url('/images/stadium-night.jpg')",
        'stadium-aerial': "url('/images/stadium-aerial.jpg')",
        'footballer-action': "url('/images/footballer-action.jpg')",
        'footballer-kick': "url('/images/footballer-kick.jpg')",
        'pitch-grass': "url('/images/pitch-grass.jpg')",
      },
      backgroundSize: {
        halftone: '6px 6px',
      },
      borderRadius: {
        sm: '0.5rem',
      },
      letterSpacing: {
        widest2: '0.22em',
        kit: '0.06em',
      },
      keyframes: {
        stampIn: {
          '0%': { transform: 'scale(2.4) rotate(-8deg)', opacity: '0' },
          '60%': { transform: 'scale(0.92) rotate(-8deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-8deg)', opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-6deg)' },
          '50%': { transform: 'translateY(-6px) rotate(-3deg)' },
        },
        clip: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
      },
      animation: {
        stampIn: 'stampIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        fadeUp: 'fadeUp 0.5s ease forwards',
        pulseSoft: 'pulseSoft 2s ease-in-out infinite',
        float: 'float 4s ease-in-out infinite',
        clip: 'clip 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
