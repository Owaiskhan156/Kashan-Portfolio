export type ToolCategory = 'Design' | 'Productivity';

export interface Tool {
  id: string;
  name: string;
  icon?: string;
  category: ToolCategory;
}
