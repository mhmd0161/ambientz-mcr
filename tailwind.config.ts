import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#000000",
          900: "#050507",
          800: "#0b0b10",
          700: "#11111a",
          600: "#1a1a26",
          500: "#2a2a3a",
        },
        violet: {
          glow: "#8b5cf6",
          deep: "#5b21b6",
        },
        neon: {
          blue: "#3b82f6",
          purple: "#a855f7",
          pink: "#ec4899",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1.2s ease-out forwards",
        twinkle: "twinkle 4s ease-in-out infinite",
        "pulse-slow": "pulseSlow 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
      },
      backgroundImage: {
        "radial-violet":
          "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.25), transparent 60%)",
        "radial-blue":
          "radial-gradient(circle at 50% 100%, rgba(59,130,246,0.15), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
