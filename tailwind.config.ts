import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F4F2EE",
        ink: { DEFAULT: "#14151A", soft: "#4B4D57" },
        violet: { DEFAULT: "#5238D6", deep: "#3D27B0", mist: "#E9E4FF" },
        // Atmosfera própria de cada case, sempre dentro da moldura Zansk.
        cerrado: { DEFAULT: "#1F3B2E", accent: "#CFE8B8" },
        toga: { DEFAULT: "#0E1A38", accent: "#E4C88A" },
        pergaminho: { DEFAULT: "#2A2119", accent: "#E8C9A0" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
