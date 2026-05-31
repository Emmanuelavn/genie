/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF6EC",
        ink: "#1A1410",
        ember: "#E8590C",
        amber: "#F59E0B",
        gold: "#FFC53D",
        clay: "#7C3A0E",
        leaf: "#3F6212",
        rust: "#B23A0B",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(232,89,12,0.5)" },
          "50%": { boxShadow: "0 0 0 16px rgba(232,89,12,0)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
