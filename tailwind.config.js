/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
      primary: '#1E3A8A',   // Indigo Blue
      secondary: '#3B82F6', // Sky Blue
      accent: '#10B981',    // Emerald
      warning: '#F59E0B',
      error: '#EF4444',
      background: '#F9FAFB',
      textPrimary: '#1F2937',
      textSecondary: '#6B7280'
    },
    fontFamily: {
      sans: ['Poppins', 'sans-serif']
    }
    },
  },
  plugins: [],
}

