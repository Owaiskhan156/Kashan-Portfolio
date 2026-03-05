'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'interactive';
  children: React.ReactNode;
}

/**
 * Card component - container with shadow and border radius
 * Interactive variant has hover scale and royal blue glow
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const baseStyles = 'rounded-xl bg-white overflow-hidden';
    
    const variants = {
      default: 'border border-border-light shadow-sm',
      elevated: 'border border-border-light shadow-md',
      interactive: 'border border-border-light shadow-sm transition-all duration-300 ease-premium hover:scale-102 hover:shadow-royal-glow cursor-pointer',
    };

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/**
 * Card Header component
 */
export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('px-6 py-4 border-b border-border-light', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Card Content component
 */
export function CardContent({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('px-6 py-4', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Card Footer component
 */
export function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('px-6 py-4 border-t border-border-light bg-background-secondary', className)} {...props}>
      {children}
    </div>
  );
}

export default Card;
