module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'event-purple': '#F6F0FA',
        'event-green': '#F3F8F3',
        'event-blue': '#F3F6FB',
        'event-gray': '#F5F6FA',
      },
      fontFamily: {
        heading: ['Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        event: '0 4px 24px 0 rgba(16, 30, 54, 0.04)',
      },
    },
  },
  plugins: [],
};
