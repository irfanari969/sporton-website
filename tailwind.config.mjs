/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#000000',     // Hitam
        'secondary': '#FF5722',   // Oranye
        'bg-light': '#F8FAFC',    // Background Card
      },
    },
  },
  plugins: [],
};