import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        ink: {
          black:    "#0A0A0A",
          dark:     "#111111",
          card:     "#161616",
          border:   "#222222",
          muted:    "#555555",
          gray:     "#888888",
          light:    "#AAAAAA",
          offwhite: "#F5F5F0",
          white:    "#FAFAFA",
        },
        gold: {
          DEFAULT: "#C9A96E",
          light:   "#DFC08A",
          dark:    "#A8843A",
        },
      },
      transitionDuration: {
        "400": "400ms",
        "1500": "1500ms",
      },
      animation: {
        "marquee":      "marquee 30s linear infinite",
        "marquee2":     "marquee2 30s linear infinite",
        "fade-up":      "fadeUp 0.8s ease forwards",
        "fade-in":      "fadeIn 0.6s ease forwards",
        "bounce-slow":  "bounce 2.5s infinite",
      },
      keyframes: {
        marquee:  { "0%": { transform: "translateX(0%)" },  "100%": { transform: "translateX(-50%)" } },
        marquee2: { "0%": { transform: "translateX(50%)" }, "100%": { transform: "translateX(0%)" } },
        fadeUp:   { "0%": { opacity: "0", transform: "translateY(40px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        fadeIn:   { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
      },
    },
  },
  plugins: [],
};

export default config;
