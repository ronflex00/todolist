import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefbf6",
          100: "#d6f5e8",
          200: "#bdf0d8",
          300: "#84e6c0",
          400: "#4cd9a5",
          500: "#1f9d70",
          600: "#18835d",
          700: "#12684b",
          800: "#0d4a37",
          900: "#062d24",
        },
      },
      boxShadow: {
        card: "0 14px 30px -18px rgba(22, 66, 49, 0.45)",
        "card-dark": "0 14px 30px -18px rgba(0, 0, 0, 0.3)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        slideUp: "slideUp 0.4s ease-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      backgroundImage: {
        softgrid:
          "radial-gradient(circle at 1px 1px, rgba(16, 76, 56, 0.12) 1px, transparent 0)",
        "softgrid-dark":
          "radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
