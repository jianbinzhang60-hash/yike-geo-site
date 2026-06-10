import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        cream: {
          primary: "#FAF9F5",
          secondary: "#F5F1E8",
        },
        brand: {
          DEFAULT: "#C15F3C",
          hover: "#A84D2E",
        },
        primary: {
          DEFAULT: "#1F1E1B",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#E97451",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#F5F1E8",
          foreground: "#6B6862",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1F1E1B",
        },
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
      boxShadow: {
        soft:
          "0 1px 3px rgba(31,30,27,0.04), 0 1px 2px rgba(31,30,27,0.02)",
        cardHover: "0 8px 24px rgba(31,30,27,0.06)",
        dashboard: "0 30px 60px -15px rgba(31,30,27,0.12)",
      },
      fontFamily: {
        sans: [
          "Inter",
          '"PingFang SC"',
          '"HarmonyOS Sans"',
          '"Source Han Sans"',
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
