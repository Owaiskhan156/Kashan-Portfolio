import { Tool, ToolCategory } from '@/types/tool';

export const tools: Tool[] = [
  // Design Tools
  { id: 'photoshop', name: 'Adobe Photoshop', icon: 'image', category: 'Design' },
  { id: 'illustrator', name: 'Adobe Illustrator', icon: 'pen-tool', category: 'Design' },
  { id: 'figma', name: 'Figma', icon: 'figma', category: 'Design' },
  { id: 'canva', name: 'Canva', icon: 'star', category: 'Design' },
  { id: 'premiere-pro', name: 'Adobe Premiere Pro', icon: 'film', category: 'Design' },
  { id: 'after-effects', name: 'Adobe After Effects', icon: 'sparkles', category: 'Design' },
  
  // Productivity Tools
  { id: 'notion', name: 'Notion', icon: 'file-text', category: 'Productivity' },
  { id: 'slack', name: 'Slack', icon: 'message-circle', category: 'Productivity' },
  { id: 'trello', name: 'Trello', icon: 'trello', category: 'Productivity' },
  { id: 'google-drive', name: 'Google Drive', icon: 'cloud', category: 'Productivity' },
  { id: 'zoom', name: 'Zoom', icon: 'video', category: 'Productivity' },
];

/**
 * Get all tools
 */
export function getTools(): Tool[] {
  return tools;
}

/**
 * Get tools grouped by category
 */
export function getToolsByCategory(): Record<ToolCategory, Tool[]> {
  return {
    'Design': tools.filter(t => t.category === 'Design'),
    'Productivity': tools.filter(t => t.category === 'Productivity'),
  };
}
