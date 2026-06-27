/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
 theme: {
  extend: {
    colors: {
      'vellum-bg': '#F3F2EE', // The soft off-white from the video
      'vellum-gold': '#B5935B', // The brass accent color
      'vellum-text': '#2D2D2D', // The high-end charcoal text
    },
    fontFamily: {
      serif: ['Playfair Display', 'serif'], // For the elegant headers
      sans: ['Inter', 'sans-serif'], // For the clean body text
    }
  }
},
  plugins: [],
}