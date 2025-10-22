// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          pink: '#FF69B4',
          'pink-light': '#FFB6C1',
          coral: '#FF7F50',
          'coral-light': '#FFA07A'
        },
        accent: {
          gold: '#FFD700',
          blue: '#87CEEB'
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        lato: ['Lato', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in',
        'slide-up': 'slideUp 0.8s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite'
      }
    },
  },
  plugins: [],
}