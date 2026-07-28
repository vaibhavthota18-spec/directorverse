import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#050505',
          secondary: '#090909',
          tertiary: '#0D0D0D',
        },
        gold: {
          DEFAULT: '#E7B74D',
          dark: '#D9A441',
          light: '#F5CF72',
        },
      },
      fontFamily: {
        bebas: ['Bebas Neue', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        pill: '999px',
        card: '22px',
      },
    },
  },
  plugins: [],
};

export default config;
