import { Project } from '@/types/project';
import manifest from '../../public/projects/projects-manifest.json';

/**
 * Get all projects or filter by category
 */
export function getProjects(category?: 'thumbnails' | 'posts' | 'banners' | 'all'): Project[] {
  let projects = (manifest as { projects: Project[] }).projects || [];

  if (category && category !== 'all') {
    projects = projects.filter(p => p.category === category);
  }

  return projects.sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/**
 * Get a project by ID
 */
export function getProjectById(id: string): Project | undefined {
  const projects = getProjects();
  return projects.find(p => p.id === id);
}

/**
 * Get recent projects (default: 6)
 */
export function getRecentProjects(limit: number = 6): Project[] {
  return getProjects().slice(0, limit);
}

/**
 * Get random projects for carousel
 */
export function getRandomProjects(limit: number = 6, category?: 'thumbnails' | 'posts' | 'banners' | 'all'): Project[] {
  let projects = getProjects(category);

  // Fisher-Yates shuffle
  for (let i = projects.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [projects[i], projects[j]] = [projects[j], projects[i]];
  }

  return projects.slice(0, limit);
}
