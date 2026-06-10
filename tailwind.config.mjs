/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#071C36",
        "navy-light": "#0D2C54",

        gold: "#B88A56",

        cream: "#F4EEE8",
      },

      boxShadow: {
        luxury: "0 10px 40px rgba(0,0,0,.08)",
        "luxury-hover": "0 20px 60px rgba(0,0,0,.12)",
        gold: "0 8px 30px rgba(184,138,86,.35)",
      },

      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg,#B88A56 0%,#D4AC78 50%,#9A7040 100%)",
      },
    },
  },
  plugins: [],
};