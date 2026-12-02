/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        calm: { bg: "#F8FAFC", dark: "#0F172A", surface: "#FFFFFF", surfaceDark: "#1E293B", primary: "#818CF8", secondary: "#34D399", accent: "#C084FC" }
      },
      borderRadius: { bento: "1.5rem", "bento-sm": "1rem" },
      boxShadow: { aurora: "0 8px 32px rgba(129, 140, 248, 0.15)", glow: "0 0 20px rgba(192, 132, 252, 0.3)" },
      animation: { aurora: "aurora 8s ease-in-out infinite alternate", breathe: "breathe 4s ease-in-out infinite" },
      keyframes: {
        aurora: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "100% 50%" } },
        breathe: { "0%,100%": { transform: "scale(1)", opacity: "0.8" }, "50%": { transform: "scale(1.05)", opacity: "1" } }
      }
    }
  },
  plugins: []
}