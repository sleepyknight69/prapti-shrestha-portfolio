import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#f7f5ef",
        paper: "#fffcf7",
        ink: "#171817",
        muted: "#6f6d67",
        gold: "#a68150",
        line: "#ddd8cc"
      },
      fontFamily: { display: ["Playfair Display", "Georgia", "serif"], body: ["Poppins", "Arial", "sans-serif"] },
      maxWidth: { site: "1440px" }
    }
  },
  plugins: []
};
export default config;
