import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d6eeff",
          200: "#b0e0ff",
          300: "#7accff",
          400: "#33adff",
          500: "#0d9bff",
          600: "#0092ff",
          700: "#0075d4",
          800: "#015ca8",
          900: "#084d86",
          950: "#0a3056"
        },
        accent: {
          200: "#ffe0bf",
          300: "#ffc98c",
          400: "#ffb15e",
          500: "#ff9e3a",
          600: "#f5841a"
        },
        ink: "#0b1031"
      },
      boxShadow: {
        glow: "0 20px 60px -15px rgba(31,64,245,0.35)",
        card: "0 10px 40px -12px rgba(11,16,49,0.18)"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
