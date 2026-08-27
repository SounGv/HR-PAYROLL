/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
      },
      fontFamily: {
        sans: [
          "Noto Sans Thai",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: ["Plus Jakarta Sans", "Noto Sans Thai", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px -12px rgba(15, 23, 42, 0.12)",
        punch: "0 18px 40px -16px rgba(13, 148, 136, 0.55)",
        punchOut: "0 18px 40px -16px rgba(234, 88, 12, 0.5)",
      },
    },
  },
  plugins: [],
};
