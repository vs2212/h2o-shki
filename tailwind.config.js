/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],

  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',

        card: 'var(--card)',
        cardForeground: 'var(--card-foreground)',

        popover: 'var(--popover)',
        popoverForeground: 'var(--popover-foreground)',

        primary: 'var(--primary)',
        primaryForeground: 'var(--primary-foreground)',

        secondary: 'var(--secondary)',
        secondaryForeground: 'var(--secondary-foreground)',

        accent: 'var(--accent)',
        accentForeground: 'var(--accent-foreground)',

        muted: 'var(--muted)',
        mutedForeground: 'var(--muted-foreground)',

        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',

        destructive: 'var(--destructive)',
      },

      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },

  plugins: [],
}