import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2C5F4F', // Deep sage green
          light: '#4A8B7A',
          dark: '#1F4438',
        },
        secondary: {
          DEFAULT: '#D4A574', // Warm gold
          light: '#E8C9A0',
          dark: '#B88A5A',
        },
        accent: {
          DEFAULT: '#8B7E74', // Muted taupe
          light: '#A89D93',
          dark: '#6D6359',
        },
        neutral: {
          cream: '#FAF7F2',
          charcoal: '#2D2D2D',
          gray: '#6B6B6B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [],
};

export default config;
