/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'stone-white': '#F5F3EF',
        'warm-sand': '#EBE8E1',
        charcoal: '#1C1B1A',
        muted: '#57534E',
        terracotta: '#C87332',
      },
      fontFamily: {
        heading: ['"Cabinet Grotesk"', '"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
