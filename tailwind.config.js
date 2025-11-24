/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  safelist: [
    '-translate-x-[364px]',
  ],
  theme: {
    extend: {
      utilities: {
        '.rtl': {
          direction: 'rtl',
        },
      },
      boxShadow: {
        'top-only': '0 -2px 4px 0 rgba(0, 0, 0, 0.1)',
        'elevated': '0 4px 6px rgba(0, 0, 0, 0.1), 0 10px 15px rgba(0, 0, 0, 0.1), 0 20px 25px rgba(0, 0, 0, 0.1)',
        'custom-elevated': '0px 0px 10px rgba(0, 0, 0, 0.45)', // Uniform shadow all around
        'hoverbtn' : '0px 6px 6px 0px #81818138'
      },
      colors: {
        primary: 'var(--color-primary)',
        primaryVariant: 'var(--color-primary-variant)',
        primaryVariant1: 'var(--color-primary-variant1)',
        secondary: 'var(--color-secondary)',
        secondaryVariant: 'var(--color-secondary-variant)',
        secondaryVariant1: 'var(--color-secondary-variant1)',
        header: 'var(--color-header)',
        positive: 'var(--color-positive)',
        negative: 'var(--color-negative)',
        activeTab: 'var(--color-active-tab)',
        active: 'var(--color-active)',
        tealGreen: 'var(--color-teal-green)'
      },
      backgroundColor: {
        primary: 'var(--bg-primary)',
        secondary: 'var(--bg-secondary)',
        secondaryVariant: 'var(--bg-secondary-variant)',
        activeTab: 'var(--bg-active-tab)',
        activeCard: 'var(--bg-active-card)',
        active: 'var(--bg-active)',
        greenLight: 'var(--bg-green-light)',
        orangeHighlight: 'var(--bg-highlight)'
      },
      borderColor: {
        primary: 'var(--border-primary)',
        secondary: 'var(--border-secondary)',
        mwTabs: 'var(--border-mw-tabs)',
        input: 'var(--border-input)',
        active: 'var(--border-active)',
        inputVariant: 'var(--border-input-variant)',
        yellow: 'var(--border-yellow)',
        green: 'var(--border-green)',
        orange: 'var(--border-orange)',
      },
      divideColor: {
        secondary: 'var(--border-secondary)',
      }
    },
  },
  plugins: [],
}