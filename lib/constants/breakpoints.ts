/**
 * Responsive breakpoints matching Tailwind CSS defaults
 * Mobile-first approach
 */

export const breakpoints = {
  // Mobile (base): 320px - 639px
  mobile: {
    min: 320,
    max: 639,
  },
  
  // sm: 640px - 767px (tablet portrait)
  sm: {
    min: 640,
    max: 767,
    query: '(min-width: 640px)',
  },
  
  // md: 768px - 1023px (tablet landscape)
  md: {
    min: 768,
    max: 1023,
    query: '(min-width: 768px)',
  },
  
  // lg: 1024px - 1279px (desktop)
  lg: {
    min: 1024,
    max: 1279,
    query: '(min-width: 1024px)',
  },
  
  // xl: 1280px - 1535px (large desktop)
  xl: {
    min: 1280,
    max: 1535,
    query: '(min-width: 1280px)',
  },
  
  // 2xl: 1536px+ (extra large desktop)
  '2xl': {
    min: 1536,
    query: '(min-width: 1536px)',
  },
} as const;

/**
 * Grid column configurations per breakpoint
 */
export const gridColumns = {
  // Portfolio grid
  portfolio: {
    mobile: 1,
    sm: 2,
    md: 2,
    lg: 3,
    xl: 4,
  },
  
  // Services grid
  services: {
    mobile: 1,
    sm: 1,
    md: 2,
    lg: 3,
    xl: 3,
  },
  
  // Skills grid
  skills: {
    mobile: 2,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
  },
  
  // Tools grid
  tools: {
    mobile: 2,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 4,
  },
} as const;

/**
 * Container max-widths per breakpoint
 */
export const containerMaxWidth = {
  mobile: '100%',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;
