/**
 * Image categorization utility functions
 * Automatically categorizes portfolio images based on dimensions
 */

import { ProjectCategory } from "@/types/project";

/**
 * Categorizes an image based on its dimensions
 * @param width - Image width in pixels
 * @param height - Image height in pixels
 * @returns 'thumbnails' if width > height, 'posts' otherwise (including square)
 */
export function categorizeImage(
  width: number,
  height: number,
): ProjectCategory {
  // simple heuristics: extremely wide images are treated as banners
  if (width >= height * 3) {
    return "banners";
  }

  // otherwise choose thumbnails for landscape orientation,
  // posts for portrait or square
  return width > height ? "thumbnails" : "posts";
}

/**
 * Gets the category label for display purposes
 * @param category - Project category
 * @returns Human-readable category label
 */
export function getCategoryLabel(category: ProjectCategory): string {
  const labels: Record<ProjectCategory, string> = {
    thumbnails: "Thumbnails",
    posts: "Posts",
    banners: "Banners",
  };
  return labels[category];
}

/**
 * Checks if a category matches the filter
 * @param imageCategory - The image's category
 * @param filter - The filter to apply ('all', 'thumbnails', or 'posts')
 * @returns true if image matches filter
 */
export function matchesCategory(
  imageCategory: ProjectCategory,
  filter: "all" | ProjectCategory,
): boolean {
  if (filter === "all") return true;
  return imageCategory === filter;
}

/**
 * Groups projects by category
 * @param projects - Array of projects
 * @returns Object with projects grouped by category
 */
export function groupByCategory<T extends { category: ProjectCategory }>(
  projects: T[],
): Record<ProjectCategory, T[]> {
  return projects.reduce(
    (acc, project) => {
      acc[project.category].push(project);
      return acc;
    },
    {
      thumbnails: [] as T[],
      posts: [] as T[],
      banners: [] as T[],
    },
  );
}
