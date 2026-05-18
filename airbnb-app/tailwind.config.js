/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF4A2A',
          dark: '#D93C1A',
        },
        surface: '#ffffff',
        'surface-alt': '#f5f5f5',
        'dark-bg': '#0f0f12',
        'dark-surface': '#1a1a1f',
        'dark-alt': '#141418',
        'dark-border': '#2a2a32',
        footer: '#13141f',
        'footer-bar': '#0e0f1a',
        error: '#ff3b30',
        success: '#16a34a',
        admin: '#ea580c',
        host: '#15803d',
        guest: '#0284c7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
};
