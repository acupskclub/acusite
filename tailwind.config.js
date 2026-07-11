/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0A1F44', 50: '#E6EAF2', 500: '#0A1F44', 900: '#06102B' },
        ocean: { DEFAULT: '#1E6FE0', 500: '#1E6FE0', 600: '#0F5BC2', 700: '#0B4794' },
        gold: { DEFAULT: '#FFC93C', 400: '#FFD96A', 500: '#FFC93C', 600: '#E8AE1C' },
        ember: { DEFAULT: '#FF7A45', 400: '#FF9466', 500: '#FF7A45', 600: '#E85B26' },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(10,31,68,0.18)',
      },
    },
  },
  plugins: [],
}
