/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07111C",
          900: "#0B1B2B",
          800: "#12263B",
          700: "#1B3550",
        },
        moss: {
          700: "#2F5D50",
          600: "#3B7363",
          500: "#4A8876",
        },
        gold: {
          500: "#B39B5E",
          400: "#C4B07A",
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2, 8, 23, 0.08)",
      },
      borderRadius: {
        "2xl": "1.25rem",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"],
      }
    },
  },
  plugins: [],
}
