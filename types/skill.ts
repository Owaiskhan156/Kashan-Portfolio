export type Proficiency = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type SkillCategory = 'Design' | 'Tool' | 'Soft Skill';

export interface Skill {
  id: string;
  name: string;
  proficiency: Proficiency;
  category: SkillCategory;
}
