/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: "#d4ff00",
          hover: "#c2ec00",
        },
        cobalt: {
          DEFAULT: "#2754e6",
        },
      },
    },
  },
  plugins: [],
};

