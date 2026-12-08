/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#000C54',
          light: '#1A2A6E',
          dark: '#000633',
          lighter: '#2D4A9E',
        },
        oxblood: {
          DEFAULT: '#4A0404',
          light: '#6B0A0A',
          dark: '#2D0202',
          lighter: '#8B1515',
        },
        gold: {
          DEFAULT: '#F4C542',
          light: '#F7D47A',
          dark: '#E0AD20',
          lighter: '#FAE08C',
        },
        cream: {
          DEFAULT: '#FDFBF7',
          light: '#FEFEFE',
          dark: '#F5F0E8',
        },
        primary: {
          DEFAULT: '#000C54',
          light: '#1A2A6E',
          dark: '#000633',
        },
        secondary: {
          DEFAULT: '#4A0404',
          light: '#6B0A0A',
          dark: '#2D0202',
        },
        accent: {
          DEFAULT: '#F4C542',
          light: '#F7D47A',
          dark: '#E0AD20',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.4s ease-out',
        'counter': 'counter 2s ease-out',
        'shimmer': 'shimmer 2s infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        counter: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(244, 197, 66, 0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(244, 197, 66, 0.8)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #000C54 0%, #1A2A6E 30%, #4A0404 70%, #2D0202 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent, rgba(244,197,66,0.4), transparent)',
        'gold-gradient': 'linear-gradient(135deg, #F4C542 0%, #F7D47A 50%, #F4C542 100%)',
      },
    },
  },
  plugins: [],
}