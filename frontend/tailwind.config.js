/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'telugu-primary': '#4F46E5', // Indigo
        'telugu-secondary': '#7C3AED', // Violet
        'dark-bg': '#0F172A', // Slate 900
        'card-bg': 'rgba(30, 41, 59, 0.7)', // Slate 800 with opacity for glassmorphism
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right bottom, #4F46E5, #7C3AED)',
      }
    },
  },
  plugins: [],
}
