import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#b3d4ff",
          300: "#85b5ff",
          400: "#4f8aff",
          500: "#1f5dff",
          600: "#1543db",
          700: "#1235b5",
          800: "#132f8f",
          900: "#132a73",
        },
        success: "#1BA97B",
        warning: "#FF9F1C",
        danger: "#E63946",
        slate: {
          950: "#0b1220",
        },
      },
      boxShadow: {
        card: "0px 12px 40px rgba(15, 23, 42, 0.12)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
