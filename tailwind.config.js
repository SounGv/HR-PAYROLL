/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#182014",
        paper: "#fafcf7",
        brand: {
          DEFAULT: "#267a2b",
          dark: "#18551f",
          lime: "#b6e36a",
          mist: "#e7f3df",
        },
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans Thai", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 50px -28px rgba(24, 50, 22, 0.45)",
      },
    },
  },
  plugins: [],
};
