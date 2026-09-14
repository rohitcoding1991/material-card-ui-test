module.exports = {
  content: ["src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        'xs': '480px',     // Extra small devices
        'sm': '600px',     // Small devices (default)
        'md': '768px',     // Medium devices (default)
        'lg': '1024px',    // Large devices (default)
        'xl': '1280px',    // Extra large devices (default)
        '2xl': '1536px',   // 2x extra large (default)
        '3xl': '1920px',   // Custom: Very large screens
      },
    },
  },
  plugins: [],
};
