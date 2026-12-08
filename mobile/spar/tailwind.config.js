/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: '#165a50',
        'brand-strong': '#10453d',
        'brand-soft': '#eaf4f1',
        accent: '#c2fd75',
        canvas: '#f5f7f6',
        surface: '#ffffff',
        ink: '#17211e',
        muted: '#687570',
        line: '#e3eae7',
      },
    },
  },
  plugins: [],
};
