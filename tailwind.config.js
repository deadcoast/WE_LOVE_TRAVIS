/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
      extend: {
        colors: {
          // Strawberry Milk Game Palette
          eerieBlack: '#18171B',
          raisinBlack: '#1A181D',
          tickleMePink: '#FF8DBD',
          amaranthPink: '#DD8BAE',
          puce: '#BB889F',
          amaranthPink2: '#DD9EB8',
          lavenderPink: '#FFB3D1',
          fairyTale: '#E8C5D5',
          
          // Semantic mapping
          background: '#18171B',
          surface: '#1A181D',
          primary: '#FF8DBD',
          primaryVariant: '#DD8BAE',
          secondary: '#DD8BAE',
          error: '#BB889F',
          text: '#E8C5D5',
          textSecondary: '#DD9EB8',
          border: '#FFB3D1',
          onBackground: '#E8C5D5',
          onSurface: '#E8C5D5',
          onSurfaceVariant: '#DD9EB8',
        },
        fontFamily: {
          ui: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Inter', 'Arial'],
        },
      },
    },
    plugins: [],
  };