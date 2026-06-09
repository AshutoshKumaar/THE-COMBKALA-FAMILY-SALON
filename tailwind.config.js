/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        gold: "#D4AF37",
        champagne: "#F2E6C9",
        ivory: "#FFFFFF",
        roseglass: "#A86D77",
        emeraldglass: "#5D8A76"
      },
      fontFamily: {
        display: ["Clash Display", "Playfair Display", "serif"],
        body: ["Satoshi", "Inter", "system-ui", "sans-serif"],
        button: ["Plus Jakarta Sans", "Satoshi", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 90px rgba(212, 175, 55, 0.2)",
        card: "0 30px 90px rgba(0, 0, 0, 0.38)"
      }
    }
  },
  plugins: []
};
