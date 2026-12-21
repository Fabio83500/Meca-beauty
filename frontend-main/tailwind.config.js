/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./data/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        rose: { DEFAULT: "#ED069E", dark: "#C9047F" },
        prune: "#95216C",
        petal: "#F8D6F1",
        blush: "#FFF5FB",
        ink: "#3B2233",
        mauve: "#7D6274",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
      },
      borderRadius: {
        arch: "999px 999px 1.5rem 1.5rem",
      },
      boxShadow: {
        soft: "0 20px 50px -24px rgba(149, 33, 108, 0.35)",
      },
    },
  },
  plugins: [],
};
