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
          sand: '#ECE2D0',
          gold: '#F5B82E',
          'gold-light': '#FEF4D6',
          'gold-hover': '#E5A519',
          forest: '#1B5E3A',
          'forest-light': '#E8F5ED',
          'forest-hover': '#154b2e',
          brown: '#4A3525',
          'brown-light': '#6F533E',
          'brown-soft': '#8D735F',
          'brown-muted': '#AFA094',
          coral: '#E76143',
          'coral-light': '#FDEEEA',
          sky: '#38A3A5',
          'sky-light': '#E6F6F6',
        }
      },
      fontFamily: {
        sans: ['Nunito', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(74, 53, 37, 0.08)',
        'soft-lg': '0 10px 25px -3px rgba(74, 53, 37, 0.12)',
        'gold': '0 6px 20px -2px rgba(245, 184, 46, 0.35)',
        'forest': '0 6px 20px -2px rgba(27, 94, 58, 0.25)',
      },
      animation: {
        'bounce-subtle': 'bounceSubtle 2s infinite ease-in-out',
        'pulse-subtle': 'pulseSubtle 2s infinite ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
