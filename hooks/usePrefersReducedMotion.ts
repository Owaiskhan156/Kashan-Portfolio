'use client';

import { useEffect, useState } from 'react';

/**
 * Hook to detect if user prefers reduced motion
 * Respects prefers-reduced-motion media query for accessibility
 * @returns true if user prefers reduced motion, false otherwise
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check initial preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    // Listen for changes
    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    
    // Use modern addEventListener if available
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
    } else {
      // Fallback for older browsers
      mediaQuery.addListener(handler);
    }
    
    // Cleanup
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handler);
      } else {
        mediaQuery.removeListener(handler);
      }
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to get motion-safe duration
 * Returns 0ms if user prefers reduced motion, otherwise returns the specified duration
 * @param duration - Duration string (e.g., '300ms')
 * @returns Motion-safe duration string
 */
export function useMotionSafeDuration(duration: string = '300ms'): string {
  const prefersReducedMotion = usePrefersReducedMotion();
  return prefersReducedMotion ? '0ms' : duration;
}
