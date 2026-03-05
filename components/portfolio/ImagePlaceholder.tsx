'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';
import { ImageOff } from 'lucide-react';

export interface ImagePlaceholderProps extends HTMLAttributes<HTMLDivElement> {
  message?: string;
  showIcon?: boolean;
}

/**
 * ImagePlaceholder component - fallback for broken images
 * Displays a placeholder with optional icon and message
 */
export const ImagePlaceholder = forwardRef<HTMLDivElement, ImagePlaceholderProps>(
  ({ className, message = 'Image not available', showIcon = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center justify-center bg-background-tertiary border-2 border-dashed border-border-medium rounded-lg p-8 text-center',
          className
        )}
        {...props}
      >
        {showIcon && (
          <ImageOff className="w-12 h-12 text-text-muted mb-3" aria-hidden="true" />
        )}
        <p className="text-sm text-text-secondary">{message}</p>
      </div>
    );
  }
);

ImagePlaceholder.displayName = 'ImagePlaceholder';

export default ImagePlaceholder;
