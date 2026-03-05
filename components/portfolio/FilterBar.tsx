'use client';

import { cn } from '@/lib/utils/cn';

interface FilterBarProps {
  filter: 'all' | 'thumbnails' | 'posts' | 'banners';
  onFilterChange: (filter: 'all' | 'thumbnails' | 'posts' | 'banners') => void;
}

/**
 * FilterBar - Category filter controls for portfolio
 */
export function FilterBar({ filter, onFilterChange }: FilterBarProps) {
  const filters = [
    { value: 'all', label: 'All Projects' },
    { value: 'banners', label: '🖼️ Banners' },
    { value: 'thumbnails', label: '🎨 Thumbnails' },
    { value: 'posts', label: '📱 Posts' },
  ] as const;

  return (
    <div className="flex items-center justify-center gap-2">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={cn(
            'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300',
            filter === f.value
              ? 'bg-royal-blue text-white shadow-md'
              : 'bg-white text-text-secondary hover:bg-royal-blue/10 hover:text-royal-blue border border-border-light'
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
