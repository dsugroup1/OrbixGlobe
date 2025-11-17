/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B2340',
          light: '#1a3a5f',
          dark: '#051729'
        },
        secondary: {
          DEFAULT: '#2D3A4A',
          light: '#3d4d61',
          dark: '#1d2733'
        },
        profit: {
          DEFAULT: '#00B37E',
          light: '#00d994',
          dark: '#009968'
        },
        loss: {
          DEFAULT: '#FF4D4F',
          light: '#ff6b6d',
          dark: '#e63e40'
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#e0c05c',
          dark: '#b8981f'
        },
        neutral: {
          DEFAULT: '#F7FAFC',
          50: '#F7FAFC',
          100: '#EDF2F7',
          200: '#E2E8F0',
          300: '#CBD5E0',
          400: '#A0AEC0',
          500: '#718096',
          600: '#4A5568',
          700: '#2D3748',
          800: '#1A202C',
          900: '#171923'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        }
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(11, 35, 64, 0.1), 0 2px 4px -1px rgba(11, 35, 64, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(11, 35, 64, 0.1), 0 10px 10px -5px rgba(11, 35, 64, 0.04)',
        'glow-profit': '0 0 20px rgba(0, 179, 126, 0.3)',
        'glow-loss': '0 0 20px rgba(255, 77, 79, 0.3)'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio')
  ],
}
