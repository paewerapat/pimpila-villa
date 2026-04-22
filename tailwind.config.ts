import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        forest: {
          DEFAULT: '#1a2e1a',
          dark: '#0f1c0f',
          light: '#243c24',
        },
        copper: {
          DEFAULT: '#c9a96e',
          light: '#d9b98e',
          dark: '#a8883c',
        },
        cream: {
          DEFAULT: '#f5f0e8',
          dark: '#e8e0d0',
        },
        charcoal: '#1c1c1e',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Sarabun', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.9s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
