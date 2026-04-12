/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surface Colors
        'surface': '#f5f6f7',
        'surface-dim': '#d1d5d7',
        'surface-bright': '#f5f6f7',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#eff1f2',
        'surface-container': '#e6e8ea',
        'surface-container-high': '#e0e3e4',
        'surface-container-highest': '#dadddf',
        'surface-variant': '#dadddf',
        'surface-tint': '#0058bc',

        // Primary Colors
        'primary': '#0058bc',
        'primary-dim': '#004ca5',
        'primary-container': '#6d9fff',
        'primary-fixed': '#6d9fff',
        'primary-fixed-dim': '#5291ff',
        'on-primary': '#f0f2ff',
        'on-primary-container': '#00214f',
        'on-primary-fixed': '#000000',
        'on-primary-fixed-variant': '#002a61',
        'inverse-primary': '#4d8efe',

        // Secondary Colors
        'secondary': '#006a2b',
        'secondary-dim': '#005d24',
        'secondary-container': '#86f898',
        'secondary-fixed': '#86f898',
        'secondary-fixed-dim': '#78e98b',
        'on-secondary': '#cfffcf',
        'on-secondary-container': '#005d25',
        'on-secondary-fixed': '#00481b',
        'on-secondary-fixed-variant': '#00682a',

        // Tertiary Colors
        'tertiary': '#b41a14',
        'tertiary-dim': '#a30709',
        'tertiary-container': '#ff9384',
        'tertiary-fixed': '#ff9384',
        'tertiary-fixed-dim': '#ff7c6b',
        'on-tertiary': '#ffefed',
        'on-tertiary-container': '#690002',
        'on-tertiary-fixed': '#3a0001',
        'on-tertiary-fixed-variant': '#7a0003',

        // Error Colors
        'error': '#b31b25',
        'error-dim': '#9f0519',
        'error-container': '#fb5151',
        'on-error': '#ffefee',
        'on-error-container': '#570008',

        // Background & Text
        'background': '#f5f6f7',
        'on-background': '#2c2f30',
        'on-surface': '#2c2f30',
        'on-surface-variant': '#595c5d',
        'on-background-variant': '#595c5d',
        'inverse-surface': '#0c0f10',
        'inverse-on-surface': '#9b9d9e',

        // Outline Colors
        'outline': '#757778',
        'outline-variant': '#abadae',
      },
      fontFamily: {
        headline: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      boxShadow: {
        'surface': '0 8px 32px rgba(0, 0, 0, 0.04)',
        'elevation-1': '0 8px 32px rgba(0, 0, 0, 0.04)',
        'elevation-2': '0 16px 48px rgba(0, 0, 0, 0.08)',
      },
      gridTemplateColumns: {
        'editorial': 'repeat(auto-fill, minmax(280px, 1fr))',
      },
      gap: {
        'editorial': '0.75rem',
      },
    },
  },
  plugins: [],
}
