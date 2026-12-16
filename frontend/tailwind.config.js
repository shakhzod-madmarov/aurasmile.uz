/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#E2852E",
          orangeDark: "#C56816",
          orangeDeep: "#9C4F0B",
          gold: "#F5C857",
          cream: "#FFEE91",
          sky: "#ABE0F0",
          skySoft: "#EEF9FD",
          creamSoft: "#FFFCF4",
          ink: "#231A12",
          teal: "#478D8B",
          tealDark: "#377270",
          aqua: "#8BBFBD",
          aquaMid: "#AACFCE",
          aquaLight: "#CBE2E1",
        },
        primary: {
          DEFAULT: "#E2852E",
          dark: "#C56816",
          light: "#FFEE91",
        },
        secondary: "#ABE0F0",
        accent: "#F5C857",
        ink: {
          DEFAULT: "#231A12",
          muted: "#5D5043",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          warm: "#FFFCF4",
          sky: "#EEF9FD",
          amber: "#FFF8D8",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Manrope", "system-ui", "-apple-system", "sans-serif"],
        display: ["Outfit", "Manrope", "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 2px 8px rgba(35, 26, 18, 0.04), 0 14px 34px -16px rgba(197, 104, 22, 0.14)",
        "card-hover": "0 22px 46px -14px rgba(197, 104, 22, 0.2)",
        nav: "0 1px 0 rgba(226, 133, 46, 0.12), 0 8px 24px -14px rgba(35, 26, 18, 0.06)",
        "warm-glow": "0 14px 30px -10px rgba(197, 104, 22, 0.38)",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.75", transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};
