import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f5f7fb",
          100: "#e7ecf6",
          200: "#cbd5ec",
          300: "#a3b1d2",
          400: "#7282b3",
          500: "#4d5e96",
          600: "#36447a",
          700: "#27315c",
          800: "#1a2142",
          900: "#0f1330",
        },
        brand: {
          violet: "#7c5cff",
          pink: "#ff7ab8",
          peach: "#ffb37a",
          sky: "#5cd0ff",
          mint: "#62e2c0",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(124,92,255,0.5)" },
          "50%": { boxShadow: "0 0 0 18px rgba(124,92,255,0)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        pulseGlow: "pulseGlow 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
