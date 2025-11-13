import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "muted-foreground": "hsla(215, 15%, 85%, 0.72)",
        "surface-100": "rgba(14, 16, 27, 0.7)",
        "surface-200": "rgba(24, 27, 38, 0.7)",
        "accent-violet": "#8E7CFF",
        "accent-emerald": "#36F1CD",
        "accent-amber": "#F7C65F",
      },
      boxShadow: {
        glow: "0 0 40px rgba(142, 124, 255, 0.45)",
      },
      animation: {
        "fade-in": "fade-in 0.9s ease forwards",
        "float-slow": "float-slow 12s ease-in-out infinite",
        "slide-up": "slide-up 0.7s ease-out forwards",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "float-slow": {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
