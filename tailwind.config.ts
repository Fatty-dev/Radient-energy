import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0B1F3B', 900: '#071631', 800: '#0B1F3B', 700: '#12305A', 600: '#1C3F72' },
        lime: { DEFAULT: '#9BE23A', 400: '#B4EA64', 100: '#EAF6DC' },
        leaf: { DEFAULT: '#2F9E3F', 100: '#E3F3E4' },
        link: '#1B5FC1',
        mist: { DEFAULT: '#F2F6F9', 200: '#E6ECF2' },
        sky: { 100: '#DCE8F7' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
