import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e3a8a', // Deep Slate Blue from saiti_2
          hover: '#2563eb',   // Medium Blue
          light: '#3b82f6',   // Bright Blue
        },
        'semantic-red': {
          DEFAULT: '#dc2626', // Severe Red / Deficit
          light: '#fee2e2',   // Red-100
        },
        'semantic-green': {
          DEFAULT: '#15803d', // Growth Green / Surplus
          light: '#dcfce7',   // Green-100
        },
        'semantic-yellow': {
          DEFAULT: '#b45309', // Warning Yellow
          light: '#fef3c7',   // Yellow-100
        },
        background: {
          DEFAULT: '#f3f4f6', // Light gray background
          dark: '#0f172a',    // Dark slate background
        },
        surface: {
          DEFAULT: '#ffffff', // Light card/surface
          dark: '#1e293b',    // Dark card/surface
        },
      },
      fontFamily: {
        georgian: ['Noto Sans Georgian', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
