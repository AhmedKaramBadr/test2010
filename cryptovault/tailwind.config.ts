import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        head: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      colors: {
        bg: "#080808",
        surface: "#111114",
        surface2: "#18181c",
        green: "#00ff87",
        blue: "#0ea5e9",
        purple: "#818cf8",
        muted: "#8888a0",
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        "marquee-slow": "marquee 32s linear infinite",
        float0: "float0 4s ease-in-out infinite alternate",
        float1: "float1 5s ease-in-out infinite alternate",
        float2: "float2 3.5s ease-in-out infinite alternate",
        pulse: "pulse-glow 2s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float0: {
          "0%": { transform: "translateY(0) rotate(0deg)" },
          "100%": { transform: "translateY(-22px) rotate(8deg)" },
        },
        float1: {
          "0%": { transform: "translateY(0) rotate(0deg)" },
          "100%": { transform: "translateY(-30px) rotate(-6deg)" },
        },
        float2: {
          "0%": { transform: "translateY(0) rotate(0deg)" },
          "100%": { transform: "translateY(-18px) rotate(12deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 255, 135, 0.6)" },
          "50%": { boxShadow: "0 0 0 5px rgba(0, 255, 135, 0)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
