'use client';

import { useState } from 'react';
import { getProjects } from '@/lib/data/projects';
import { ProjectCard, ProjectModal } from '@/components/portfolio/ProjectCard';
import { FilterBar } from '@/components/portfolio/FilterBar';
import { ImagePlaceholder } from '@/components/portfolio/ImagePlaceholder';
import Carousel3D from '@/components/carousel/Carousel3D';
import { Project } from '@/types/project';

/**
 * Portfolio page - Responsive grid with auto filtering and hover animations
 */
export default function PortfolioPage() {
  const [filter, setFilter] = useState<'all' | 'thumbnails' | 'posts' | 'banners'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Get projects (in real implementation, this would come from manifest)
  const projects = getProjects(filter === 'all' ? undefined : filter);

  // Handle project click
  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  // Handle navigation in modal
  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    if (direction === 'prev') {
      const prevIndex = currentIndex - 1;
      setSelectedProject(projects[prevIndex < 0 ? projects.length - 1 : prevIndex]);
    } else {
      const nextIndex = currentIndex + 1;
      setSelectedProject(projects[nextIndex >= projects.length ? 0 : nextIndex]);
    }
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-white via-background-secondary to-royal-blue/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Portfolio
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Browse my collection of YouTube thumbnails and graphic design projects
            </p>
          </div>
        </div>
      </section>

      {/* 3D Carousel Showcase - Featured */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
              Featured Work
            </h2>
            <p className="text-text-secondary">
              Swipe through highlighted projects
            </p>
          </div>
          <Carousel3D variant="portfolio" cardLayout="landscape" />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 bg-white sticky top-16 md:top-20 z-40 border-b border-border-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <FilterBar filter={filter} onFilterChange={setFilter} />
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onClick={handleProjectClick} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ImagePlaceholder
                message="No projects found. Add your portfolio images to see them here."
                showIcon={false}
              />
            </div>
          )}
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        projects={projects}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
