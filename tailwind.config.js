/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ECFEFF',
          100: '#CFFAFE',
          200: '#A5F3FC',
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
          700: '#0E7490',
          800: '#155E75',
          900: '#164E63',
          glow: '#00F2FE',
        },
        navy: {
          950: '#070B14',
          900: '#0B1120',
          850: '#0F172A',
          800: '#131D33',
          750: '#1A253E',
          700: '#1E293B',
          600: '#334155',
          500: '#475569',
        },
        status: {
          bright: '#10B981',
          moderate: '#F59E0B',
          dim: '#EF4444',
          busy: '#06B6D4',
          calm: '#8B5CF6',
          deserted: '#F43F5E',
        }
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -3px rgba(6, 182, 212, 0.45)',
        'glow-teal': '0 0 25px -3px rgba(16, 185, 129, 0.45)',
        'glow-amber': '0 0 25px -3px rgba(245, 158, 11, 0.45)',
        'card-dark': '0 8px 30px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s ease-out forwards',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

