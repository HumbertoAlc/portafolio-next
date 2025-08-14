import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
           DEFAULT: "#0F172A", // primario
      light: "#334155",
      dark: "#020617",
    },
    accent: "#F59E0B", // secundario o de acento
      },
    },
  },
  plugins: [],
};

export default config;