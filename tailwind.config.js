/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(0 0% 0%)", // Black
        foreground: "hsl(0 0% 98%)",
        primary: {
          DEFAULT: "#0070f3", // Electric Blue
          foreground: "hsl(0 0% 98%)",
        },
        secondary: {
          DEFAULT: "#1a1a1a", // Dark Gray
          foreground: "hsl(0 0% 98%)",
        },
        accent: {
          DEFAULT: "#ff4d00", // Orange
          foreground: "hsl(0 0% 98%)",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
