/**
 * Animation constants for premium, subtle animations
 * All durations between 200-500ms per constitution
 */

export const animationDuration = {
  // Fast transitions (subtle UI feedback)
  fast: '200ms',
  faster: '150ms',
  
  // Standard transitions (most UI elements)
  normal: '300ms',
  
  // Slow transitions (complex animations)
  slow: '400ms',
  slower: '500ms',
} as const;

/**
 * Easing curves for premium feel
 * cubic-bezier(0.4, 0, 0.2, 1) = ease-out-premium
 */
export const easing = {
  // Standard easing
  default: 'cubic-bezier(0.4, 0, 0.2, 1)',
  
  // Ease-out (start fast, slow down)
  easeOut: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
  
  // Ease-in (start slow, speed up)
  easeIn: 'cubic-bezier(0.4, 0.0, 1, 1)',
  
  // Ease-in-out (slow start and end)
  easeInOut: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  
  // Premium easing (custom bezier)
  premium: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  
  // Spring-like (subtle bounce)
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

/**
 * Animation presets for common use cases
 */
export const animations = {
  // Hover scale effect
  hoverScale: {
    scale: 1.05,
    duration: animationDuration.normal,
    easing: easing.easeOut,
  },
  
  // Card hover lift
  cardHover: {
    scale: 1.02,
    shadow: 'royal-glow',
    duration: animationDuration.normal,
    easing: easing.easeOut,
  },
  
  // Button press
  buttonPress: {
    scale: 0.98,
    duration: animationDuration.fast,
    easing: easing.easeOut,
  },
  
  // Fade in
  fadeIn: {
    opacity: [0, 1],
    duration: animationDuration.slow,
    easing: easing.easeOut,
  },
  
  // Slide up
  slideUp: {
    y: [20, 0],
    opacity: [0, 1],
    duration: animationDuration.slow,
    easing: easing.easeOut,
  },
  
  // Royal blue glow
  royalGlow: {
    boxShadow: '0 0 20px rgba(65, 105, 225, 0.3)',
    duration: animationDuration.normal,
    easing: easing.easeOut,
  },
} as const;

/**
 * Reduced motion safe duration
 * When prefers-reduced-motion is enabled
 */
export const reducedMotionDuration = '0ms';
