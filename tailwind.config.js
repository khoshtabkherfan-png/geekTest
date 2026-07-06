/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        green1: "#94B49F",
        green2: "#CEE5D0",
        whiteBackGround: "#FCF8E8",
        orange2: "#ECB390",
        orange1: "#F3A230",
        typography: {
          base: "#171515",
          mute: "#738FA7",
          subtle: "#C3CEDA",
          light: "#D9E4EC",
        },
      },
      fontFamily: {
        fa: ["Kahroba", "Tahoma", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
