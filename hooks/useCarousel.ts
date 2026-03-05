'use client';

import { useState, useCallback, useEffect } from 'react';

export interface UseCarouselOptions {
  initialIndex?: number;
  loop?: boolean;
  autoplay?: boolean;
  autoplayInterval?: number;
}

/**
 * Hook for carousel state management
 * @param totalSlides - Total number of slides in the carousel
 * @param options - Carousel options
 * @returns Carousel state and control functions
 */
export function useCarousel(
  totalSlides: number,
  options: UseCarouselOptions = {}
) {
  const {
    initialIndex = 0,
    loop = false,
    autoplay = false,
    autoplayInterval = 5000,
  } = options;

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  // Go to next slide
  const next = useCallback(() => {
    setCurrentIndex((prev) => {
      const nextIndex = prev + 1;
      if (nextIndex >= totalSlides) {
        return loop ? 0 : prev;
      }
      setDirection('right');
      return nextIndex;
    });
  }, [totalSlides, loop]);

  // Go to previous slide
  const prev = useCallback(() => {
    setCurrentIndex((prev) => {
      const prevIndex = prev - 1;
      if (prevIndex < 0) {
        return loop ? totalSlides - 1 : prev;
      }
      setDirection('left');
      return prevIndex;
    });
  }, [totalSlides, loop]);

  // Go to specific slide
  const goTo = useCallback((index: number) => {
    if (index >= 0 && index < totalSlides) {
      setDirection(index > currentIndex ? 'right' : 'left');
      setCurrentIndex(index);
    }
  }, [totalSlides, currentIndex]);

  // Pause autoplay
  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Resume autoplay
  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  // Toggle autoplay
  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Autoplay effect
  useEffect(() => {
    if (!isPlaying || !autoplay) return;

    const interval = setInterval(() => {
      next();
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [isPlaying, autoplay, autoplayInterval, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prev();
      } else if (e.key === 'ArrowRight') {
        next();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prev, next]);

  // Reset direction after animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setDirection(null);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return {
    currentIndex,
    totalSlides,
    direction,
    isPlaying,
    next,
    prev,
    goTo,
    pause,
    play,
    togglePlay,
  };
}

/**
 * Hook for carousel slide calculations
 * @param currentIndex - Current slide index
 * @param totalSlides - Total number of slides
 * @param visibleSlides - Number of visible slides
 * @returns Slide position calculations
 */
export function useCarouselSlides(
  currentIndex: number,
  totalSlides: number,
  visibleSlides: number = 1
) {
  const slideWidth = 100 / visibleSlides;
  const offset = -currentIndex * slideWidth;

  const visibleRange = {
    start: Math.max(0, currentIndex - 1),
    end: Math.min(totalSlides - 1, currentIndex + visibleSlides),
  };

  return {
    slideWidth,
    offset,
    visibleRange,
    isLastSlide: currentIndex >= totalSlides - visibleSlides,
    isFirstSlide: currentIndex === 0,
  };
}
