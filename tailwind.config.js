/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF5EC',
          200: '#F2E7D5',
        },
        terracotta: {
          400: '#EE8B4D',
          500: '#DF7433',
          600: '#C45C20',
        },
        sage: {
          400: '#53996F',
          500: '#3D7A56',
          600: '#2E6143',
        },
      },
      boxShadow: {
        'glass-light': '0 10px 36px -8px rgba(180, 110, 55, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.85)',
        'glass-dark': '0 14px 40px -8px rgba(0, 0, 0, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)',
        'glow-amber': '0 0 28px -4px rgba(238, 139, 77, 0.55)',
        'glow-sage': '0 0 28px -4px rgba(61, 122, 86, 0.5)',
      },
    },
  },
  plugins: [],
};
