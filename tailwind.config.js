/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: {
          base: '#0A0A0F',
          surface: '#0F0F1A',
          card: '#1A1A2A',
        },
        cyan: {
          accent: '#00D4FF',
        },
        violet: {
          accent: '#7B61FF',
        },
      },
      animation: {
        levitate: 'levitate 4s ease-in-out infinite',
        pulse_glow: 'pulse_glow 2s ease-in-out infinite',
        shimmer: 'shimmer 1.5s infinite',
        typewriter: 'typewriter 0.05s steps(1) forwards',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'dot-float': 'dot-float 20s linear infinite',
      },
      keyframes: {
        levitate: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulse_glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,212,255,0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(0,212,255,0.8), 0 0 60px rgba(0,212,255,0.3)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'dot-float': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(-50px, -50px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
