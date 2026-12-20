/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#E2852E",
          orangeDark: "#C56816",
          // Dark enough for white button text (4.8:1).
          orangeAction: "#B35A0E",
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
          mist: "#F1F8F7",
          warm: "#FFFCF4",
          sky: "#EEF9FD",
          amber: "#FFF8D8",
        },
      },
      fontFamily: {
        sans: ["Manrope Variable", "system-ui", "-apple-system", "sans-serif"],
        display: ["Outfit Variable", "Manrope Variable", "system-ui", "sans-serif"],
        serif: ['"Playfair Display Variable"', "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(35, 26, 18, 0.06)",
      },
    },
  },
  plugins: [],
};
