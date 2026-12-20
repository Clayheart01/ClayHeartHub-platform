import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      clay: { DEFAULT: "#D65A32", hover: "#E06A42", deep: "#A83D1B", soft: "#E6A88D" },
      ink: { DEFAULT: "#191B1B", 800: "#222524", 700: "#2C302F", 500: "#5C5F5E" },
      ivory: { DEFAULT: "#F5F2EC", 200: "#ECE7DD", 300: "#E0D9CB" },
    },
    fontFamily: { display: ["var(--font-archivo)","system-ui","sans-serif"], sans: ["var(--font-dm)","system-ui","sans-serif"], accent: ["var(--font-fraunces)","Georgia","serif"] },
    maxWidth: { page: "1280px", prose: "62ch" },
    transitionTimingFunction: { cine: "cubic-bezier(0.22, 1, 0.36, 1)" },
    keyframes: { "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } } },
    animation: { "fade-up": "fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both" },
  } },
  plugins: [],
};
export default config;
