'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'alternate' | 'dark';
  children: React.ReactNode;
}

/**
 * Section component - wrapper with consistent spacing
 * Used for page sections with proper padding and background
 */
export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, size = 'md', variant = 'default', children, ...props }, ref) => {
    const baseStyles = 'w-full';
    
    const sizes = {
      sm: 'py-12 md:py-16',
      md: 'py-16 md:py-20',
      lg: 'py-20 md:py-24',
    };
    
    const variants = {
      default: 'bg-white',
      alternate: 'bg-background-secondary',
      dark: 'bg-text-primary text-white',
    };

    return (
      <section
        ref={ref}
        className={cn(baseStyles, sizes[size], variants[variant], className)}
        {...props}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

/**
 * Section Header component
 */
export function SectionHeader({ 
  className, 
  children, 
  align = 'center',
  ...props 
}: HTMLAttributes<HTMLDivElement> & { align?: 'left' | 'center' | 'right' }) {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={cn('mb-12', alignments[align], className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Section Title component
 */
export function SectionTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={cn('text-3xl md:text-4xl font-bold text-text-primary mb-4', className)} {...props}>
      {children}
    </h2>
  );
}

/**
 * Section Description component
 */
export function SectionDescription({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-lg text-text-secondary max-w-2xl mx-auto', className)} {...props}>
      {children}
    </p>
  );
}

export default Section;
