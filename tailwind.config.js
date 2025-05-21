const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      'logo': ['Ubuntu', ...defaultTheme.fontFamily.sans],
      'sans': ['Inter', ...defaultTheme.fontFamily.sans],
    },
    extend: {
      colors: {
        // Linear-inspired accent colors
        accent: {
          DEFAULT: '#5E6AD2', // Linear blue/purple
          light: '#7B8FFF',
          dark: '#3A41A0',
        },
        // Modern neutral palette
        neutral: {
          50: '#F8F9FB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
          150: '#EDEDED',
          750: '#333333',
        },
        // Light mode colors
        'primary-focus': '#22272B',
        primary: '#23272F',
        secondary: '#5B5B5B',
        tertiary: '#707070',
        backdrop: '#F8F9FB',
        surface: '#FFFFFF',
        overlay: '#F4F6FA',
        highlight: '#FFFFFF',
        'table-hover': '#F3F6FC',
        input: '#F5F7FA',
        'input-disabled': '#E5E7EB',
        'input-focus': '#FFFFFF',
        // Dark mode colors
        'primary-focus-dark': '#D9D9D9',
        'primary-dark': '#C8C8C8',
        'secondary-dark': '#9F9F9F',
        'tertiary-dark': '#8C8C8C',
        'backdrop-dark': '#181A20',
        'surface-dark': '#23272F',
        'overlay-dark': '#262A36',
        'highlight-dark': '#292929',
        'table-hover-dark': '#23273A',
        'input-dark': '#23272F',
        'input-disabled-dark': '#262A36',
        'input-focus-dark': '#181A20',
      },
      boxShadow: {
        'center': '0 4px 24px 0 rgb(94 106 210 / 0.08), 0 1.5px 4px -1px rgb(94 106 210 / 0.08)',
        'left': '-0.8px 0px 1.7px rgba(94, 106, 210, 0.04), -2.3px 0px 4.6px rgba(94, 106, 210, 0.06), -5.4px 0px 11.2px rgba(94, 106, 210, 0.08), -18px 0px 37px rgba(94, 106, 210, 0.10)',
        'modal': '0 8px 32px 0 rgb(94 106 210 / 0.16)',
      },
      fontSize: {
        '2xs': ['0.625rem', '0.75rem'],
      },
      borderRadius: {
        'lg': '0.75rem',
        'xl': '1.25rem',
      },
      transitionProperty: {
        DEFAULT: 'background, border, color, fill, stroke, opacity, box-shadow, transform',
      },
      transitionDuration: {
        DEFAULT: '250ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}