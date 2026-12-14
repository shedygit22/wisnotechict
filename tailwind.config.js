/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#BFFF3C",
        "deep-navy": "#050505",
        ink: "#050505",
        accent: "#BFFF3C",
        "accent-strong": "#8FE000",
        "light-bg": "#0A0A0A",
        "body-text": "#D4D4D4",
        "subtle-border": "#262626",
        muted: "#A3A3A3",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 22px 50px -34px rgba(7, 17, 31, 0.4)",
        lift: "0 36px 80px -46px rgba(7, 17, 31, 0.55)",
      },
    },
  },
  plugins: [],
}
