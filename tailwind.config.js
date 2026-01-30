/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2f7f33",
        "background-light": "#f6f8f6",
        "background-dark": "#141e15",
        "off-white": "#FAFAF7",
        "donor-green": "#2E7D32",
        "ngo-blue": "#0288D1",
      },
      fontFamily: {
        "display": ["Plus Jakarta Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      keyframes: {
        "search-radius": {
          "0%": { transform: "scale(0.5)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "search-radius": "search-radius 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
}
