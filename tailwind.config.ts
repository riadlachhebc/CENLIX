import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F0F0EF",
          black: "#101010",
          orange: "#FF4A27",
          "orange-hover": "#E53B18",
          purple: "#A77AFF",
          green: "#C8F34A",
          gray: "#686868",
          lightGray: "#E5E5E3",
          card: "#FFFFFF",
          cardDark: "#181818",
        },
      },
      fontFamily: {
        display: ["var(--font-anton)", "Anton", "Impact", "sans-serif"],
        condensed: ["var(--font-barlow-condensed)", "Barlow Condensed", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        pill: "0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
        glow: "0 0 35px -5px rgba(255, 74, 39, 0.35)",
        "purple-glow": "0 0 40px -5px rgba(167, 122, 255, 0.35)",
        card: "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};
export default config;
