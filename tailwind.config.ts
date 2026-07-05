import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        ink: "var(--ink)",
        mist: "var(--mist)",
        shell: "var(--shell)",
        panel: "var(--panel)",
        signal: "var(--signal)",
        ember: "var(--ember)",
        border: "var(--border-color)",
        ring: "var(--signal)",
        background: "var(--shell)",
        foreground: "var(--ink)",
        primary: {
          DEFAULT: "var(--signal)",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "var(--ember)",
          foreground: "#1A1F2E",
        },
        muted: {
          DEFAULT: "var(--muted-bg)",
          foreground: "var(--mist)",
        },
        card: {
          DEFAULT: "var(--panel)",
          foreground: "var(--ink)",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      keyframes: {
        "cursor-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        "cursor-blink": "cursor-blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
