/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#8B0000',
        secondary: '#000000',
        background: '#FFFFFF',
        dark: '#000000',
        light: '#FFFFFF',
      },
    },
  },
  plugins: [],
}
