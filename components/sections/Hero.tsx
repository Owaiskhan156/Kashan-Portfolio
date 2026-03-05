'use client';

import { Button } from '@/components/ui/Button';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

/**
 * Hero section - Home page hero with positioning and CTAs
 * Clean white background with subtle royal blue accents
 */
export default function Hero() {
  const handleWhatsAppClick = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER || '923001234567';
    const message = "Hi Muhammad, I'm interested in your YouTube thumbnail design services. Can you share more details?";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-background-secondary to-royal-blue/5">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-royal-blue/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-royal-blue/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-2 bg-royal-blue/10 text-royal-blue rounded-full text-sm font-medium mb-6">
              Available for Freelance Work
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight"
          >
            Hi, I'm{' '}
            <span className="text-royal-blue">Muhammad Kashan</span>
          </motion.h1>

          {/* Positioning Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl text-text-secondary mb-8 font-medium"
          >
            Professional YouTube Thumbnail Designer
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-text-muted mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            I create eye-catching thumbnails that boost click-through rates and help 
            content creators grow their YouTube channels with professional, standout designs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleWhatsAppClick}
              className="w-full sm:w-auto group"
            >
              Let's Work Together
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={scrollToPortfolio}
              className="w-full sm:w-auto"
            >
              <PlayCircle className="mr-2 w-5 h-5" />
              View My Work
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-royal-blue mb-2">500+</div>
              <div className="text-sm text-text-muted">Thumbnails Designed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-royal-blue mb-2">95%</div>
              <div className="text-sm text-text-muted">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-royal-blue mb-2">48h</div>
              <div className="text-sm text-text-muted">Average Delivery</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
