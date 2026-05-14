import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      colors: {
        accent: "#3DFF6E",
        dark: {
          DEFAULT: "#0A0A0A",
          800: "#111111",
          700: "#181818",
          600: "#222222",
        },
        light: "#F5F5F0",
      },
      animation: {
        "aurora-1": "aurora1 14s ease-in-out infinite",
        "aurora-2": "aurora2 18s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        aurora1: {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "25%": { transform: "translate(6%, -8%) scale(1.12)" },
          "50%": { transform: "translate(-4%, 4%) scale(0.94)" },
          "75%": { transform: "translate(4%, 6%) scale(1.06)" },
        },
        aurora2: {
          "0%, 100%": { transform: "translate(0%, 0%) scale(1)" },
          "33%": { transform: "translate(-8%, 5%) scale(1.08)" },
          "66%": { transform: "translate(5%, -4%) scale(0.97)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
