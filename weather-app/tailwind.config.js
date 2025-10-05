/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Poppins", "sans-serif"] },
      colors: {
        accent: "#FFD166",
        sunny: "#FFD166",
        cloud: "#9AA7B1",
        rain: "#4F8EF7",
        night: "#0b1226",
      },
      keyframes: {
        float: { "0%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" }, "100%": { transform: "translateY(0)" } }
      },
      animation: { float: "float 4s ease-in-out infinite" },
    },
  },
  plugins: [],
};
