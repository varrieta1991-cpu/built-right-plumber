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
        // Brand palette — swap these if the owner ever wants a rebrand
        navy: {
          DEFAULT: "#0f1923",
          mid: "#162234",
          light: "#1e3352",
        },
        amber: {
          DEFAULT: "#c8902a",
          light: "#e5a93d",
          pale: "#f5dfa8",
        },
        cream: {
          DEFAULT: "#f8f3ec",
          dark: "#ede6db",
          darker: "#ddd4c6",
        },
        slate: {
          brand: "#3d5a7a",
        },
      },
      fontFamily: {
        // Oswald: bold condensed sans — blue-collar, industrial, strong
        display: ["var(--font-oswald)", "Impact", "sans-serif"],
        // Source Sans 3: clean, grounded, highly legible body font
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
