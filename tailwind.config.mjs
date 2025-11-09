// Import the colors module
import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.indigo,   // Your 'primary' color
        secondary: colors.amber,  // Your 'secondary' color
      },
    },
  },
  plugins: [],
};

export default config;