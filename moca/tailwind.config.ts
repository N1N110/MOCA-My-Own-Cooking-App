import type { Config } from "tailwindcss";

export default {
  darkMode: ["selector", '[data-mode="dark"]'],
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // MOCA's palette colours, so bg-sheet or text-ink follow the chosen palette.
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
