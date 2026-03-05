import { Skill, SkillCategory } from '@/types/skill';

export const skills: Skill[] = [
  // Design Skills
  { id: 'thumbnail-design', name: 'Thumbnail Design', proficiency: 'Expert', category: 'Design' },
  { id: 'graphic-design', name: 'Graphic Design', proficiency: 'Expert', category: 'Design' },
  { id: 'typography', name: 'Typography', proficiency: 'Advanced', category: 'Design' },
  { id: 'color-theory', name: 'Color Theory', proficiency: 'Advanced', category: 'Design' },
  { id: 'photo-manipulation', name: 'Photo Manipulation', proficiency: 'Advanced', category: 'Design' },
  { id: 'composition', name: 'Composition & Layout', proficiency: 'Advanced', category: 'Design' },
  
  // Tool Skills
  { id: 'photoshop', name: 'Adobe Photoshop', proficiency: 'Expert', category: 'Tool' },
  { id: 'illustrator', name: 'Adobe Illustrator', proficiency: 'Advanced', category: 'Tool' },
  { id: 'figma', name: 'Figma', proficiency: 'Advanced', category: 'Tool' },
  { id: 'canva', name: 'Canva', proficiency: 'Intermediate', category: 'Tool' },
  { id: 'premiere-pro', name: 'Adobe Premiere Pro', proficiency: 'Intermediate', category: 'Tool' },
  
  // Soft Skills
  { id: 'communication', name: 'Client Communication', proficiency: 'Advanced', category: 'Soft Skill' },
  { id: 'time-management', name: 'Time Management', proficiency: 'Advanced', category: 'Soft Skill' },
  { id: 'creativity', name: 'Creative Problem Solving', proficiency: 'Expert', category: 'Soft Skill' },
  { id: 'attention-to-detail', name: 'Attention to Detail', proficiency: 'Expert', category: 'Soft Skill' },
];

/**
 * Get all skills or filter by category
 */
export function getSkills(category?: SkillCategory): Skill[] {
  if (category) {
    return skills.filter(s => s.category === category);
  }
  return skills;
}

/**
 * Get skills grouped by category
 */
export function getSkillsByCategory(): Record<SkillCategory, Skill[]> {
  return {
    'Design': skills.filter(s => s.category === 'Design'),
    'Tool': skills.filter(s => s.category === 'Tool'),
    'Soft Skill': skills.filter(s => s.category === 'Soft Skill'),
  };
}

/**
 * Get proficiency color
 */
export function getProficiencyColor(proficiency: string): string {
  const colors: Record<string, string> = {
    'Beginner': 'bg-gray-400',
    'Intermediate': 'bg-blue-400',
    'Advanced': 'bg-royal-blue',
    'Expert': 'bg-royal-blue-dark',
  };
  return colors[proficiency] || 'bg-gray-400';
}
