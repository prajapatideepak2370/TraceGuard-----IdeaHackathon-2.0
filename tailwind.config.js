/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#020617",
        foreground: "#f8fafc",
        card: "#0f172a",
        border: "#1e293b",
        primary: {
          DEFAULT: "#3b82f6",
          neon: "#60a5fa",
        },
        secondary: {
          DEFAULT: "#8b5cf6",
          neon: "#a78bfa",
        },
        accent: {
          DEFAULT: "#06b6d4",
          neon: "#22d3ee",
        },
        danger: {
          DEFAULT: "#ef4444",
          neon: "#f87171",
        },
        success: {
          DEFAULT: "#10b981",
          neon: "#34d399",
        },
        warning: {
          DEFAULT: "#f59e0b",
          neon: "#fbbf24",
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
