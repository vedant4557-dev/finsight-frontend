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
        bg:       "#0B0B0F",
        surface:  "#111118",
        border:   "#1E1E2A",
        amber:    "#F5A623",
        "amber-dim": "#8A5D12",
        danger:   "#E8454A",
        success:  "#22C55E",
        muted:    "#6B7280",
        "text-primary": "#F0EFE8",
        "text-secondary": "#9CA3AF",
      },
      fontFamily: {
        display: ["'DM Serif Display'", "Georgia", "serif"],
        body:    ["'DM Sans'", "system-ui", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        "fade-up":    "fadeUp 0.5s ease forwards",
        "fade-in":    "fadeIn 0.4s ease forwards",
        "score-fill": "scoreFill 1.8s cubic-bezier(0.22,1,0.36,1) forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "counter":    "counter 2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scoreFill: {
          "0%":   { width: "0%" },
          "100%": { width: "34%" },
        },
      },
      backgroundImage: {
        "grid-dark": "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        "amber-glow": "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(245,166,35,0.12) 0%, transparent 70%)",
        "danger-glow": "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(232,69,74,0.10) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid": "40px 40px",
      },
    },
  },
  plugins: [],
};

export default config;
