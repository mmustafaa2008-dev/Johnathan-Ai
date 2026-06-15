/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
        surface: "var(--bg-surface)",
        light: "var(--bg-secondary)",
        dark: "var(--text-primary)",
        "dark-soft": "var(--text-secondary)",
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'h1': '72px',
        'h2': '48px',
        'h3': '28px',
        'body-lg': '18px',
      },
      spacing: {
        'section-top': '120px',
        'section-bottom': '100px',
        'grid-gap': '30px',
        'card-padding': '40px',
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '600px',
          md: '728px',
          lg: '984px',
          xl: '1200px',
          '2xl': '1240px',
        },
      },
    },
  },
  plugins: [],
}
