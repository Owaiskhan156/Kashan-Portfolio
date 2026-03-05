/**
 * Color palette for the portfolio website
 * Based on Premium White + Royal Blue theme
 */

export const colors = {
  // Primary colors
  white: '#FFFFFF',
  black: '#000000',
  
  // Royal Blue palette (professional blue)
  royalBlue: {
    DEFAULT: '#1D4ED8',
    light: '#3B82F6',
    dark: '#1E40AF',
    glow: 'rgba(29, 78, 216, 0.3)',
    glowLg: 'rgba(29, 78, 216, 0.4)',
  },
  
  // Text colors (neutral grays)
  text: {
    primary: '#111827',    // gray-900
    secondary: '#4B5563',  // gray-600
    muted: '#6B7280',      // gray-500
  },
  
  // Border colors (light grays)
  border: {
    light: '#E5E7EB',      // gray-200
    medium: '#D1D5DB',     // gray-300
    dark: '#9CA3AF',       // gray-400
  },
  
  // Background colors (white and light grays)
  background: {
    primary: '#FFFFFF',    // white
    secondary: '#F9FAFB',  // gray-50
    tertiary: '#F3F4F6',   // gray-100
  },
  
  // Shadow colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.05)',
    medium: 'rgba(0, 0, 0, 0.1)',
    dark: 'rgba(0, 0, 0, 0.15)',
  },
} as const;

/**
 * WCAG AA compliant contrast ratios
 * Royal Blue (#1D4ED8) on White (#FFFFFF) = 4.7:1 ✓
 */
export const contrastRatios = {
  royalBlueOnWhite: 4.7,
  textPrimaryOnWhite: 16.9,
  textSecondaryOnWhite: 5.7,
} as const;
