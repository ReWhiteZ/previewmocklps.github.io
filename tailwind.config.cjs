/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3B1F73',
        secondary: '#123A7A',
      },
      spacing: {
        2: '8px',
        4: '16px',
        6: '24px',
        10: '40px',
        16: '64px',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
      },
      boxShadow: {
        glow: '0 24px 80px rgba(59, 31, 115, 0.35)',
      },
      maxWidth: {
        content: '1200px',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, rgba(23, 9, 54, 1) 0%, rgba(34, 26, 88, 1) 45%, rgba(12, 48, 110, 1) 100%)',
        'button-gradient':
          'linear-gradient(135deg, rgba(109, 40, 217, 1) 0%, rgba(37, 99, 235, 1) 100%)',
      },
    },
  },
  plugins: [],
};
