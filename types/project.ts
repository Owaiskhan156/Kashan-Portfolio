export type ProjectCategory = 'thumbnails' | 'posts' | 'banners';

export interface Project {
  id: string;
  title: string;
  description?: string;
  imagePath: string;
  category: ProjectCategory;
  width: number;
  height: number;
  createdAt: string; // ISO date format
  tags?: string[];
}
