/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F3F0FC',
          100: '#E4DCF8',
          300: '#B8A3EC',
          500: '#7C5CD9',
          700: '#5936A8',
          900: '#2E1C5C',
        },
        accent: {
          400: '#F5A742',
          600: '#D4801E',
        },
        bg: '#FAF9FC',
        surface: '#FFFFFF',
        'text-main': '#211B2E',
        'text-muted': '#6B647F',
        border: '#E5E1EE',
        riasec: {
          realistic: '#5936A8',
          investigative: '#7C5CD9',
          artistic: '#B8A3EC',
          social: '#F5A742',
          enterprising: '#E8896B',
          conventional: '#6B647F',
        },
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        control: '8px',
      },
      boxShadow: {
        card: '0 8px 24px rgba(124,92,217,0.12)',
      },
    },
  },
  plugins: [],
}
