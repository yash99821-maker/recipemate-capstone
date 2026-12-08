/** Base design tokens live here */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { brand: '#0f6b7a', accent: '#f2b134', ink: '#14232e', surface: '#f3f6f8' },
      fontFamily: { sans: ['system-ui', 'Segoe UI', 'sans-serif'] },
    },
  },
  plugins: [],
}
