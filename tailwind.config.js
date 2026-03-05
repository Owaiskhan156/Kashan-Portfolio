/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Premium Royal Blue palette
        'royal-blue': {
          DEFAULT: '#1D4ED8',
          light: '#3B82F6',
          dark: '#1E40AF',
          glow: 'rgba(29, 78, 216, 0.3)',
          glowLg: 'rgba(29, 78, 216, 0.4)',
        },
        // Neutral text colors
        'text': {
          primary: '#111827',    // gray-900
          secondary: '#4B5563',  // gray-600
          muted: '#6B7280',      // gray-500
        },
        // Border colors
        'border': {
          light: '#E5E7EB',      // gray-200
          medium: '#D1D5DB',     // gray-300
          dark: '#9CA3AF',       // gray-400
        },
        // Background colors
        'background': {
          primary: '#FFFFFF',    // white
          secondary: '#F9FAFB',  // gray-50
          tertiary: '#F3F4F6',   // gray-100
        },
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      boxShadow: {
        'royal-glow': '0 0 20px rgba(29, 78, 216, 0.3)',
        'royal-glow-lg': '0 0 30px rgba(29, 78, 216, 0.4)',
      },
      scale: {
        '102': '1.02',
        '105': '1.05',
      },
    },
  },
  plugins: [],
};
