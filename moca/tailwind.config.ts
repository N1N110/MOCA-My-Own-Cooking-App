import type { Config } from "tailwindcss";

export default {
  darkMode: ["selector", '[data-mode="dark"]'],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        act: "var(--act)",
        hi: "var(--hi)",
        deep: "var(--deep)",
        surface: "var(--surface)",
        page: "var(--bg)",
        sheet: "var(--sheet)",
        ink: "var(--ink)",
      },
    },
  },
  plugins: [],
} satisfies Config;
