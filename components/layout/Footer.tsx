'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Youtube, Instagram, Linkedin, Palette } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

const socialLinks = [
  {
    name: 'YouTube',
    href: 'https://youtube.com/@yourchannel',
    icon: Youtube,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/yourprofile',
    icon: Instagram,
  },
  {
    name: 'Portfolio',
    href: 'https://behance.net/yourprofile',
    icon: Palette,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/yourprofile',
    icon: Linkedin,
  },
];

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

/**
 * Footer component - site footer with social links and navigation
 * Light theme with royal blue accents
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary border-t border-border-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-text-primary mb-4">Muhammad Kashan</h3>
            <p className="text-text-secondary mb-6 max-w-md">
              Professional YouTube Thumbnail Designer helping content creators stand out
              with eye-catching designs that boost click-through rates and grow their channels.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-background-tertiary rounded-lg hover:bg-royal-blue hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 text-text-secondary hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-royal-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-text-primary mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-royal-blue flex-shrink-0 mt-0.5" />
                <a href="mailto:contact@muhammadkashan.com" className="text-text-secondary hover:text-royal-blue transition-colors">
                  contact@muhammadkashan.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-royal-blue flex-shrink-0 mt-0.5" />
                <a href="tel:+923376282557" className="text-text-secondary hover:text-royal-blue transition-colors">
                  +92 337 6282557
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-royal-blue flex-shrink-0 mt-0.5" />
                <span className="text-text-secondary">
                  Available Worldwide<br />Remote Services
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border-light">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-text-muted text-sm">
              © {currentYear} Muhammad Kashan. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-text-muted">
              <Link href="/privacy" className="hover:text-royal-blue transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-royal-blue transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
