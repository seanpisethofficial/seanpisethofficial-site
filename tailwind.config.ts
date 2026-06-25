import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        night: "#05060d",
        ink: "#070917",
        neon: {
          blue: "#39a7ff",
          cyan: "#44f5ff",
          purple: "#9b5cff"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(68, 245, 255, 0.18)",
        purpleGlow: "0 0 50px rgba(155, 92, 255, 0.20)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at top left, rgba(57,167,255,.26), transparent 33%), radial-gradient(circle at top right, rgba(155,92,255,.22), transparent 34%), linear-gradient(135deg, #05060d 0%, #090b18 45%, #030409 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" }
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseGlow: "pulseGlow 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
