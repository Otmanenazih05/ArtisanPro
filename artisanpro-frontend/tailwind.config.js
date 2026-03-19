/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B6B72',
        'primary-light': '#E8F4F5',
        accent: '#E07B39',
        'accent-light': '#FDF0E8',
        surface: '#FFFFFF',
        'border-custom': '#E4E2DC',
        'text-primary': '#1A1A18',
        'text-secondary': '#6B6B63',
        'text-muted': '#A8A89E',
        success: '#2D7D4F',
        warning: '#C68A15',
        danger: '#C0392B',
        'dark-bg': '#1A2E2F',
        bg: '#F5F4F0',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        badge: '20px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04)',
      },
      fontSize: {
        h1: ['32px', { fontWeight: '700', lineHeight: '1.2' }],
        h2: ['24px', { fontWeight: '600', lineHeight: '1.3' }],
        h3: ['18px', { fontWeight: '600', lineHeight: '1.4' }],
        body: ['14px', { fontWeight: '400', lineHeight: '1.5' }],
        small: ['12px', { fontWeight: '400', lineHeight: '1.5' }],
        btn: ['14px', { fontWeight: '600', lineHeight: '1' }],
      },
    },
  },
  plugins: [],
}
