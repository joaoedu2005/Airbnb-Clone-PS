import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./public/**/*.{html,js}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#FF385C",           
        "brand-hover": "#E31C5F",   
        "text-primary": "#222222",
        "text-secondary": "#717171",
        "bg-body": "#FFFFFF",
        "bg-card": "#F7F7F7",
        "border-base": "#DDDDDD",
      },
      fontFamily: {
        sans: ['"Nunito Sans"', "Inter", "Helvetica", "Arial", "sans-serif", "Roboto"],
      },
    },
  },
  plugins: [],
} satisfies Config;
