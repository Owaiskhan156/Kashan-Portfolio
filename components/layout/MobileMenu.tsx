'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: Array<{ href: string; label: string }>;
  pathname: string;
}

/**
 * MobileMenu component - slide-out drawer for mobile navigation
 * Uses Framer Motion for smooth animations
 */
export default function MobileMenu({ isOpen, onClose, navLinks, pathname }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 shadow-xl md:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border-light">
              <span className="text-lg font-bold text-text-primary">Menu</span>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-royal-blue/10 hover:text-royal-blue transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="p-4">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={cn(
                        'block px-4 py-3 rounded-lg font-medium transition-all duration-200',
                        pathname === link.href
                          ? 'text-royal-blue bg-royal-blue/10'
                          : 'text-text-secondary hover:text-royal-blue hover:bg-royal-blue/5'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA Button */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border-light bg-white">
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-royal-blue text-white text-center py-3 rounded-lg font-medium hover:bg-royal-blue-dark transition-colors"
              >
                Contact on WhatsApp
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
