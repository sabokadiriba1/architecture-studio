// tailwind.config.js
module.exports = {
  darkMode: 'class', // Add this line - it was missing!
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#0A2540',
          'blue-dark': '#061A2A',
          'blue-light': '#0D2E4D'
        },
        accent: {
          cyan: '#00C2FF',
          'cyan-light': '#33CEFF'
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      }
    },
  },
  plugins: [],
}