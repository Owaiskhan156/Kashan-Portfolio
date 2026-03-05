/**
 * Class name utility for merging Tailwind CSS classes
 * Filters out falsy values and joins valid classes
 */

/**
 * Merges multiple class names into a single string
 * @param classes - Array of class names (strings, undefined, null, false)
 * @returns Merged class string
 */
export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Merges Tailwind classes with conditional logic
 * @param baseClasses - Base classes to always include
 * @param conditionalClasses - Object with condition keys and class values
 * @returns Merged class string
 */
export function mergeClasses(
  baseClasses: string,
  conditionalClasses: Record<string, boolean | undefined>
): string {
  const conditional = Object.entries(conditionalClasses)
    .filter(([_, condition]) => condition)
    .map(([classes]) => classes)
    .join(' ');
  
  return cn(baseClasses, conditional);
}
