// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Caminhos de exemplo: ajuste-os para a sua estrutura real!
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}", // Inclui pastas como 'src/pages', 'src/components', etc.
    "./common/**/*.{js,jsx,ts,tsx}", // Inclui a pasta 'common' se estiver fora de 'src'
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};