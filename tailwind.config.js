/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0faf3",
          100: "#dcf3e4",
          200: "#bbe6cb",
          300: "#8ed3a8",
          400: "#5ab97f",
          500: "#379e5f",
          600: "#27804b",
          700: "#20663d",
          800: "#1d5233",
          900: "#18442b",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
