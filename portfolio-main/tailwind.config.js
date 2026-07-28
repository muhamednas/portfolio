/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        'background-secondary': '#0A0A0A',
        glass: 'rgba(255,255,255,0.03)',
        'glass-border': 'rgba(255,255,255,0.08)',
        accent: {
          purple: '#7C3AED',
          blue: '#2563EB',
          teal: '#14B8A6'
        }
      },
      fontFamily: {
        sans: ['"General Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
      }
    },
  },
  plugins: [],
}