export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'magic-bg': '#0f0518',
        'magic-primary': '#1a0b2e',
        'magic-secondary': '#3a1c5d',
        'magic-gold': '#ffd700',
        'magic-gold-light': '#ffeb73',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'forest': "url('/assets/bg.png')",
        'envelope-tex': "url('/assets/envelope.png')",
        'mariana-bg': "url('/assets/mariana.png')",
      },
      animation: {
        'glimmer': 'glimmer 3s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'sparkle': 'sparkle 2s infinite ease-in-out',
        'magic-glow': 'magic-glow 3s infinite alternate ease-in-out',
        'envelope-glow': 'envelope-glow 3s infinite ease-in-out',
      },
      keyframes: {
        'envelope-glow': {
          '0%, 100%': { filter: 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.5)) drop-shadow(0 0 30px rgba(167, 139, 250, 0.4))' },
          '50%': { filter: 'drop-shadow(0 0 40px rgba(255, 215, 0, 0.9)) drop-shadow(0 0 70px rgba(167, 139, 250, 0.8))' },
        },
        'magic-glow': {
          '0%': { boxShadow: '0 0 15px rgba(255, 215, 0, 0.3), 0 0 30px rgba(167, 139, 250, 0.2)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 215, 0, 0.7), 0 0 80px rgba(167, 139, 250, 0.6)' },
        },
        glimmer: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
