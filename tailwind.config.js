/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { ink: "#050505", lime: "#d4ff00", mute: "#8b8b93" },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      keyframes: { marquee: { to: { transform: "translateX(-50%)" } }, float: { "50%": { transform: "translateY(-14px)" } } },
      animation: { marquee: "marquee 28s linear infinite", float: "float 7s ease-in-out infinite" },
    },
  },
  plugins: [],
};
