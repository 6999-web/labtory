/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{html,js}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Microsoft YaHei', 'sans-serif'],
        cyber: ['Orbitron', 'monospace'],
      },
      colors: {
        cyberDark: '#020613',
        cyberCard: 'rgba(6, 15, 37, 0.75)',
        cyberBlue: '#00f0ff',
        cyberGreen: '#00ff66',
        cyberOrange: '#ff9d00',
        cyberPurple: '#a855f7',
      },
    },
  },
  plugins: [],
};
