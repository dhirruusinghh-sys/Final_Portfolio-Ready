export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: '#0F766E',
        'accent-dark': '#115E59',
        'accent-soft': '#F0FDFA',
        canvas: '#F8F9FA',
        surface: '#FFFFFF',
        ink: '#0F172A',
        muted: '#475569',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
