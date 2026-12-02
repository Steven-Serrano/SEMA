/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sema: {
          forest: "#142D27",
          green: "#789B82",
          sage: "#A9BDA9",
          lavender: "#D8D0EF",
          cream: "#F4F0E8",
          charcoal: "#25272B",
          muted: "#858B83",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        display: ["DM Serif Display", "serif"],
      },
      boxShadow: {
        soft: "0 12px 40px rgba(20,45,39,0.06)",
      },
    },
  },
  plugins: [],
}
