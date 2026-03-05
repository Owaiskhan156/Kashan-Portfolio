"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { getRandomProjects, getProjects } from "@/lib/data/projects";
import { Project } from "@/types/project";

interface Carousel3DProps {
  variant?: "homepage" | "portfolio";
  cardLayout?: "landscape" | "square" | "wide";
  title?: string;
  description?: string;
  category?: "thumbnails" | "posts" | "banners" | "all";
}

/**
 * Ultra-Premium Apple-Style 3D Cinematic Carousel
 * Fixed layout: Centered container, no overflow, responsive breakpoints
 */
export default function Carousel3D({
  variant = "homepage",
  cardLayout = "landscape",
  title,
  description,
  category = "all",
}: Carousel3DProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1200);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);

  // Get window width for responsive calculations
  useEffect(() => {
    const updateWidth = () => setWindowWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Load projects on mount
  useEffect(() => {
    const allProjects =
      variant === "homepage"
        ? getRandomProjects(12, category !== "all" ? category : undefined)
        : category !== "all"
          ? getProjects(category)
          : getProjects();
    setProjects(allProjects);
  }, [variant, category]);

  // Auto-rotation with smooth pause on interaction
  useEffect(() => {
    if (
      !isAutoPlaying ||
      isHovered ||
      isDragging ||
      projects.length === 0 ||
      selectedProject
    )
      return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, isDragging, projects.length, selectedProject]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setIsAutoPlaying(false);
  }, [projects.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
    setIsAutoPlaying(false);
  }, [projects.length]);

  const goToIndex = useCallback((index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === "Escape") setSelectedProject(null);
        return;
      }
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPrevious, goToNext, selectedProject]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  // Drag handling with momentum
  const handleDragEnd = useCallback(() => {
    const currentX = dragX.get();
    const threshold = 80;

    if (currentX > threshold) {
      goToPrevious();
    } else if (currentX < -threshold) {
      goToNext();
    }

    dragX.set(0);
    setIsDragging(false);
  }, [dragX, goToPrevious, goToNext]);

  // Responsive configuration
  const getResponsiveConfig = () => {
    const isMobile = windowWidth < 768;
    const isTablet = windowWidth >= 768 && windowWidth < 1024;
    const isSquare = cardLayout === "square";
    const isWide = cardLayout === "wide";

    if (isMobile) {
      return {
        visibleSlides: 1,
        slideSpacing: 260,
        sideScale: 0.85,
        sideOpacity: 0.5,
        sideRotateY: 0,
        sideTranslateZ: -100,
        cardWidth: isSquare ? "280px" : isWide ? "320px" : "280px",
        cardHeight: isSquare ? "280px" : isWide ? "140px" : "158px",
      };
    }

    if (isTablet) {
      return {
        visibleSlides: 3,
        slideSpacing: 200,
        sideScale: 0.85,
        sideOpacity: 0.7,
        sideRotateY: 8,
        sideTranslateZ: -120,
        cardWidth: isSquare ? "300px" : isWide ? "360px" : "320px",
        cardHeight: isSquare ? "300px" : isWide ? "160px" : "180px",
      };
    }

    // Desktop
    return {
      visibleSlides: 5,
      slideSpacing: 260,
      sideScale: 0.88,
      sideOpacity: 0.65,
      sideRotateY: 8,
      sideTranslateZ: -150,
      cardWidth: isSquare ? "340px" : isWide ? "420px" : "400px",
      cardHeight: isSquare ? "340px" : isWide ? "185px" : "225px",
    };
  };

  const config = getResponsiveConfig();
  const halfVisible = Math.floor(config.visibleSlides / 2);

  if (projects.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-text-muted animate-pulse">Loading projects...</p>
      </div>
    );
  }

  return (
    <>
      {/* Main Carousel Container - Centered with proper constraints */}
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden ${
          variant === "homepage"
            ? "h-[550px] md:h-[650px]"
            : "h-[500px] md:h-[600px]"
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Navigation Arrows - Glassmorphism */}
        <motion.button
          onClick={goToPrevious}
          whileHover={{
            scale: 1.1,
            backgroundColor: "rgba(29, 78, 216, 0.95)",
          }}
          whileTap={{ scale: 0.95 }}
          className="absolute left-2 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 bg-white/80 backdrop-blur-xl rounded-full shadow-2xl border border-white/20 hover:text-white transition-all duration-300 group"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:-translate-x-0.5" />
        </motion.button>

        <motion.button
          onClick={goToNext}
          whileHover={{
            scale: 1.1,
            backgroundColor: "rgba(29, 78, 216, 0.95)",
          }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-2 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-50 p-3 md:p-4 bg-white/80 backdrop-blur-xl rounded-full shadow-2xl border border-white/20 hover:text-white transition-all duration-300 group"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-0.5" />
        </motion.button>

        {/* 3D Carousel Stage */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          dragMomentum={true}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          style={{
            x: dragX,
            cursor: isDragging ? "grabbing" : "grab",
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => {
              const positionOffset = index - currentIndex;
              const totalProjects = projects.length;

              // Wrap around calculation for infinite scroll
              let wrappedOffset = positionOffset;
              if (wrappedOffset > halfVisible) wrappedOffset -= totalProjects;
              if (wrappedOffset < -halfVisible) wrappedOffset += totalProjects;

              const isCenter = wrappedOffset === 0;
              const absOffset = Math.abs(wrappedOffset);
              const isLeft = wrappedOffset < 0;
              const isRight = wrappedOffset > 0;

              // Only render visible slides (center + 2 on each side max)
              if (absOffset > 2) return null;

              // 3D Transform calculations - Responsive
              const rotateY = isCenter
                ? 0
                : (isLeft ? -config.sideRotateY : config.sideRotateY) *
                  Math.min(absOffset, 2);
              const translateX = wrappedOffset * config.slideSpacing;
              const translateZ =
                wrappedOffset === 0
                  ? 0
                  : config.sideTranslateZ * Math.min(absOffset, 2);
              const scale = isCenter ? 1 : config.sideScale - absOffset * 0.05;
              const opacity = isCenter
                ? 1
                : config.sideOpacity - absOffset * 0.1;
              const zIndex = isCenter ? 50 : 50 - Math.floor(absOffset);

              // Parallax offset for content
              const parallaxX = wrappedOffset * -10;

              return (
                <motion.div
                  key={project.id}
                  className="absolute flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity,
                    x: translateX,
                    y: 0,
                    rotateY,
                    z: translateZ,
                    scale,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    transition: { duration: 0.4 },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 32,
                    mass: 0.7,
                    restDelta: 0.001,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    width: config.cardWidth,
                    height: config.cardHeight,
                    zIndex,
                  }}
                  whileHover={
                    isCenter
                      ? {
                          scale: scale * 1.05,
                          transition: { duration: 0.2 },
                        }
                      : {}
                  }
                >
                  {/* Card Container */}
                  <div
                    className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
                    style={{
                      boxShadow: isCenter
                        ? "0 25px 80px rgba(29, 78, 216, 0.35), 0 10px 30px rgba(0, 0, 0, 0.2)"
                        : "0 15px 50px rgba(0, 0, 0, 0.25), 0 5px 15px rgba(0, 0, 0, 0.15)",
                      backfaceVisibility: "hidden",
                    }}
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Image with Parallax */}
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        x: isCenter ? parallaxX : 0,
                        transition: isCenter
                          ? "transform 0.4s ease-out"
                          : "none",
                      }}
                    >
                      <Image
                        src={project.imagePath}
                        alt={project.title}
                        fill
                        sizes={config.cardWidth}
                        className="object-cover"
                        priority={isCenter}
                        quality={90}
                      />
                    </motion.div>

                    {/* Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />

                    {/* Glassmorphism Overlay - Center Slide Only */}
                    {isCenter && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-x-0 bottom-0 p-5 backdrop-blur-sm bg-gradient-to-t from-black/60 via-black/20 to-transparent"
                        style={{
                          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                      >
                        <motion.div
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.1, duration: 0.4 }}
                        >
                          <h3 className="text-lg md:text-xl font-bold text-white mb-1.5 line-clamp-1 drop-shadow-lg">
                            {project.title}
                          </h3>
                          {project.description && (
                            <p className="text-sm text-white/85 line-clamp-2 mb-3 leading-relaxed">
                              {project.description}
                            </p>
                          )}
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center px-2.5 py-1.5 bg-white/15 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10">
                              {project.category === "thumbnails"
                                ? "🎨 Thumbnail"
                                : project.category === "banners"
                                  ? "🖼️ Banner"
                                  : "📱 Social Post"}
                            </span>
                            <span className="text-xs text-white/60 font-mono hidden sm:inline">
                              {project.width} × {project.height}
                            </span>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}

                    {/* Active Indicator - Center Slide */}
                    {isCenter && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-3 right-3"
                      >
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-royal-blue/90 backdrop-blur-sm rounded-full text-xs font-medium text-white shadow-lg">
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                          Featured
                        </span>
                      </motion.div>
                    )}

                    {/* Click Hint - Center Slide */}
                    {isCenter && windowWidth >= 768 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute top-3 left-3"
                      >
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/40 backdrop-blur-sm rounded-full text-xs text-white/90">
                          <Maximize2 className="w-3 h-3" />
                          Click to view
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Dots Indicator - Enhanced */}
        <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5">
          {projects.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToIndex(index)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              className={`relative rounded-full transition-all duration-500 ${
                index === currentIndex
                  ? "w-8 md:w-10 h-2.5 bg-royal-blue shadow-lg shadow-royal-blue/40"
                  : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            >
              {index === currentIndex && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute inset-0 rounded-full bg-royal-blue"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Pause/Play Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-4 right-4 z-50"
        >
          <motion.button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 bg-white/80 backdrop-blur-xl rounded-full shadow-xl border border-white/20 hover:bg-royal-blue/90 hover:text-white transition-all duration-300"
            aria-label={isAutoPlaying ? "Pause auto-play" : "Resume auto-play"}
          >
            <AnimatePresence mode="wait">
              {isAutoPlaying ? (
                <motion.svg
                  key="pause"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </motion.svg>
              ) : (
                <motion.svg
                  key="play"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </motion.svg>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>

        {/* Progress Bar - Auto Play Indicator */}
        {isAutoPlaying && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            key={currentIndex}
            transition={{ duration: 4, ease: "linear" }}
            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-royal-blue to-royal-blue/50 rounded-full z-50"
            style={{ maxWidth: "100%" }}
          />
        )}
      </div>

      {/* Full-Screen Image Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            onClick={() => setSelectedProject(null)}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ backdropFilter: "blur(0px)" }}
              animate={{ backdropFilter: "blur(8px)" }}
              exit={{ backdropFilter: "blur(0px)" }}
              className="absolute inset-0 bg-black/85"
            />

            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProject(null);
              }}
              className="absolute top-6 right-6 z-10 p-3 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/20 transition-all duration-300 group"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            </motion.button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 30,
                delay: 0.1,
              }}
              className="relative z-10 w-full max-w-5xl md:max-w-6xl max-h-[75vh] md:max-h-[80vh] mx-4 md:mx-8 flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative w-full"
                style={{
                  paddingBottom: `${(selectedProject.height / selectedProject.width) * 100}%`,
                  maxHeight: "75vh",
                  maxWidth: "100%",
                }}
              >
                <Image
                  src={selectedProject.imagePath}
                  alt={selectedProject.title}
                  fill
                  sizes="90vw"
                  className="object-contain rounded-2xl shadow-2xl"
                  priority
                  quality={100}
                />
              </div>

              {/* Info Bar */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 flex items-center justify-center gap-4 flex-wrap"
              >
                <div className="text-center">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/70">
                    {selectedProject.width} × {selectedProject.height} •{" "}
                    {selectedProject.category === "thumbnails"
                      ? "YouTube Thumbnail"
                      : selectedProject.category === "banners"
                        ? "Banner Design"
                        : "Social Media Post"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 bg-royal-blue/80 backdrop-blur-sm rounded-full text-sm text-white">
                    {selectedProject.category === "thumbnails"
                      ? "🎨 Thumbnail"
                      : selectedProject.category === "banners"
                        ? "🖼️ Banner"
                        : "📱 Post"}
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Navigation in Modal */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={(e) => {
                e.stopPropagation();
                const prevIndex =
                  projects.findIndex((p) => p.id === selectedProject.id) - 1;
                if (prevIndex < 0) {
                  setSelectedProject(projects[projects.length - 1]);
                } else {
                  setSelectedProject(projects[prevIndex]);
                }
              }}
              className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 md:p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/20 transition-all duration-300 group"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={(e) => {
                e.stopPropagation();
                const nextIndex =
                  projects.findIndex((p) => p.id === selectedProject.id) + 1;
                if (nextIndex >= projects.length) {
                  setSelectedProject(projects[0]);
                } else {
                  setSelectedProject(projects[nextIndex]);
                }
              }}
              className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 md:p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/20 transition-all duration-300 group"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
