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
        cream: "#F8F5F1",
        taupe: {
          DEFAULT: "#BCAAA4",
          light: "#D7CCC8",
          dark: "#8D6E63",
        },
        gold: {
          DEFAULT: "#d7cbb9",
          light: "#e5dcd0",
          dark: "#c4b5a0",
        },
        charcoal: {
          DEFAULT: "#4A4A4A",
          light: "#6B6B6B",
          dark: "#2D2D2D",
        },
      },
      fontFamily: {
        script: ["var(--font-great-vibes)", "cursive"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      borderRadius: {
        button: "30px",
      },
      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 8px 30px rgba(0, 0, 0, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
