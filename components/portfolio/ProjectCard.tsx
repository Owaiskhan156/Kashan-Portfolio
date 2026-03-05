'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Project } from '@/types/project';
import { Card } from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { getCategoryLabel } from '@/lib/utils/image-categorizer';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick?: (project: Project) => void;
}

/**
 * ProjectCard - Individual project with hover overlay and click-to-view modal
 */
export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick(project);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Card 
          variant="interactive" 
          className="group relative overflow-hidden cursor-pointer"
          onClick={handleClick}
        >
          {/* Image */}
          <div className="relative aspect-video overflow-hidden bg-background-tertiary">
            <Image
              src={project.imagePath}
              alt={project.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.classList.remove('hidden');
              }}
            />
            {/* Fallback for broken images */}
            <div className="hidden absolute inset-0 flex items-center justify-center bg-background-tertiary">
              <span className="text-text-muted text-sm">Image not available</span>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-royal-blue/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
              <div className="text-center text-white">
                <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                {project.description && (
                  <p className="text-sm text-white/90 mb-3">{project.description}</p>
                )}
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs">
                  {getCategoryLabel(project.category)}
                </span>
                <div className="mt-3 text-xs text-white/80">
                  Click to view full size
                </div>
              </div>
            </div>

            {/* Click Hint Icon */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="p-2 bg-white/20 backdrop-blur-sm rounded-full">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-royal-blue transition-colors">
              {project.title}
            </h3>
            <div className="flex items-center justify-between text-sm text-text-muted">
              <span>{getCategoryLabel(project.category)}</span>
              <span>{project.width} × {project.height}</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </>
  );
}

// Modal component for full-size image view
interface ProjectModalProps {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, projects, onClose, onNavigate }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed inset-0 z-[100] flex items-center justify-center"
        onClick={onClose}
      >
        {/* Backdrop */}
        <motion.div
          initial={{ backdropFilter: 'blur(0px)' }}
          animate={{ backdropFilter: 'blur(8px)' }}
          exit={{ backdropFilter: 'blur(0px)' }}
          className="absolute inset-0 bg-black/85"
        />

        {/* Close Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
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
            type: 'spring',
            stiffness: 280,
            damping: 30,
            delay: 0.1
          }}
          className="relative z-10 w-full max-w-5xl md:max-w-6xl max-h-[75vh] md:max-h-[80vh] mx-4 md:mx-8 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full" style={{ paddingBottom: `${(project.height / project.width) * 100}%`, maxHeight: '75vh', maxWidth: '100%' }}>
            <Image
              src={project.imagePath}
              alt={project.title}
              fill
              sizes="90vw"
              className="object-contain rounded-2xl shadow-2xl"
              priority
              quality={100}
            />
          </div>
        </motion.div>

        {/* Info Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute z-10 bottom-8 left-0 right-0 flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-black/60 backdrop-blur-xl rounded-2xl px-6 py-4 mx-4 md:mx-0">
            <div className="text-center">
              <h3 className="text-lg md:text-xl font-bold text-white mb-1">{project.title}</h3>
              <p className="text-xs md:text-sm text-white/70 mb-2">
                {project.width} × {project.height} •{' '}
                {project.category === 'thumbnails' ? 'YouTube Thumbnail' : project.category === 'banners' ? 'Banner Design' : 'Social Media Post'}
              </p>
              <span className="px-3 py-1.5 bg-royal-blue/80 backdrop-blur-sm rounded-full text-sm text-white">
                {project.category === 'thumbnails' ? '🎨 Thumbnail' : project.category === 'banners' ? '🖼️ Banner' : '📱 Post'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Navigation Arrows */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={(e) => {
            e.stopPropagation();
            onNavigate('prev');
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
            onNavigate('next');
          }}
          className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 md:p-4 bg-white/10 backdrop-blur-xl rounded-full hover:bg-white/20 transition-all duration-300 group"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:scale-110 transition-transform" />
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}

export default ProjectCard;
