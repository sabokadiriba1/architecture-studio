// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          gold: '#D4AF37',
          'gold-light': '#F4E4A6',
          'dark-green': '#1A3C34',
          'dark-green-light': '#2D5A4E'
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        lato: ['Lato', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.5s ease-out'
      }
    },
  },
  plugins: [],
}