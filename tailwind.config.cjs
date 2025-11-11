/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0b0b0c",
        surface: "#1f1b17",
        gold: "#b8892f",
        ivory: "#f3f1ef",
        muted: "#9a948f",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 35px rgba(184, 137, 47, 0.15)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(11,11,12,0.95), rgba(31,27,23,0.85))",
      },
    },
  },
  plugins: [],
};
