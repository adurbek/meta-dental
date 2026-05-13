/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#004cca',
        'primary-container': '#0062ff',
        'on-primary': '#ffffff',
        'on-primary-container': '#f3f3ff',
        'primary-fixed-dim': '#b4c5ff',
        secondary: '#006b5f',
        'secondary-container': '#62fae3',
        'on-secondary-container': '#007165',
        surface: '#f8f9ff',
        'surface-container': '#e6eeff',
        'surface-container-low': '#eff4ff',
        'surface-container-high': '#dce9ff',
        'surface-container-lowest': '#ffffff',
        'on-surface': '#0d1c2e',
        'on-surface-variant': '#424656',
        'inverse-surface': '#233144',
        outline: '#737687',
        'outline-variant': '#c2c6d9',
        error: '#ba1a1a',
        background: '#f8f9ff',
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
      },
      spacing: {
        xs: '4px',
        sm: '12px',
        md: '24px',
        lg: '48px',
        xl: '80px',
        gutter: '24px',
      },
      maxWidth: {
        'container-max': '1280px',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'count-up': 'countUp 2s ease-out forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 76, 202, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 76, 202, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
