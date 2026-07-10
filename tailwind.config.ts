import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#030303",
        obsidian: "#090706",
        smoke: "#1A1716",
        ash: "#D0C8BD",
        bone: "#EDE7DA",
        blood: "#7A0F14",
        wine: "#2A080C",
        violetfade: "#251A2E",
        ember: "#7C4A1C",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "Arial", "sans-serif"],
        body: ["var(--font-inter)", "Arial", "sans-serif"],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.42", transform: "scale(1)" },
          "50%": { opacity: "0.78", transform: "scale(1.08)" },
        },
        drift: {
          "0%": { transform: "translate3d(-2%, -1%, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(2%, 1%, 0) rotate(1deg)" },
          "100%": { transform: "translate3d(-2%, -1%, 0) rotate(0deg)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(18px)", filter: "blur(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)", filter: "blur(0)" },
        },
      },
      animation: {
        breathe: "breathe 8s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite",
        scan: "scan 7s linear infinite",
        reveal: "reveal 900ms ease-out both",
      },
      boxShadow: {
        blood: "0 0 60px rgba(122, 15, 20, 0.26)",
        low: "0 18px 70px rgba(0, 0, 0, 0.42)",
      },
    },
  },
  plugins: [],
};

export default config;
