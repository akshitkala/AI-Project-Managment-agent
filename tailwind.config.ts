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
        background: "var(--background)",
        foreground: "rgb(var(--foreground-rgb) / <alpha-value>)",
        card: "var(--card)",
        border: "rgb(var(--border-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        "muted-foreground": "var(--muted-foreground)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-secondary": "rgb(var(--accent-secondary-rgb) / <alpha-value>)",
        "accent-foreground": "var(--accent-foreground)",
      },
      fontFamily: {
        display: ["var(--font-calistoga)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
      },
      boxShadow: {
        accent: "0 4px 14px rgba(0, 82, 255, 0.25)",
        "accent-lg": "0 8px 24px rgba(0, 82, 255, 0.35)",
      },
      animation: {
        "rotate-ring": "rotate 60s linear infinite",
        "float-y": "float 5s ease-in-out infinite",
        "float-y-slow": "float 4s ease-in-out infinite",
        "pulse-slow": "pulse-custom 2s ease-in-out infinite",
      },
      keyframes: {
        rotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-custom": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.3)", opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
