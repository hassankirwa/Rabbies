import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#2A64A7",
        "background-light": "#f6f7f8",
        "background-dark": "#111821",
        "secondary-bg-light": "#E9EFF3",
        "secondary-bg-dark": "#1e293b",
        "text-light": "#333333",
        "text-dark": "#e5e7eb",
        "text-muted-light": "#4e6d97",
        "text-muted-dark": "#94a3b8",
        "border-light": "#d0d9e7",
        "border-dark": "#334155",
        "error": "#D9534F",
      },
      fontFamily: {
        "display": ["Public Sans", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px",
      },
    },
  },
  plugins: [],
};
export default config;
