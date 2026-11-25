/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        katch: {
          cream: '#FDF8F2',
          'cream-light': '#FFFDF9',
          'cream-dark': '#F5EDE2',
          sand: '#EFE6DA',
          gold: '#F5B82E',
          'gold-light': '#FEF4D6',
          'gold-hover': '#E5A519',
          forest: '#1B5E3A',
          'forest-light': '#E8F3EC',
          'forest-medium': '#277A4D',
          'forest-hover': '#14462B',
          brown: '#3D2B1F',
          'brown-light': '#5A4333',
          'brown-soft': '#7A6555',
          'brown-muted': '#A49283',
          sage: '#4D7C5F',
          'sage-light': '#EDF5F0',
          coral: '#D9534F',
          'coral-light': '#FDEEEA',
        }
      },
      fontFamily: {
        sans: ['Nunito', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 12px rgba(61, 43, 31, 0.04)',
        'soft-md': '0 4px 16px rgba(61, 43, 31, 0.06)',
        'soft-lg': '0 8px 24px rgba(61, 43, 31, 0.08)',
        'gold': '0 4px 14px rgba(245, 184, 46, 0.3)',
        'forest': '0 4px 14px rgba(27, 94, 58, 0.25)',
      },
      animation: {
        'bounce-subtle': 'bounceSubtle 2s infinite ease-in-out',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'pulse-subtle': 'pulseSubtle 2.5s infinite ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-6deg)' },
          '75%': { transform: 'rotate(6deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
