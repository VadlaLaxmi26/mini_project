module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        woodly: {
          primary: '#8B4513',
          light: '#A0522D',
          dark: '#6B3410',
          secondary: '#DEB887',
          accent: '#F5DEB3',
        }
      }
    }
  },
  plugins: [],
}
