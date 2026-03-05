'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServices } from '@/lib/data/services';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

/**
 * ServicesPreview - Home page teaser section linking to full Services page
 */
export default function ServicesPreview() {
  const services = getServices();
  const previewServices = services.slice(0, 3);

  return (
    <section className="py-16 md:py-20 bg-background-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Services I Offer
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Professional design services tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {previewServices.map((service) => (
            <Card
              key={service.id}
              variant={service.isHighlighted ? 'elevated' : 'default'}
              className={cn(
                'p-6 transition-all duration-300',
                service.isHighlighted && 'border-royal-blue shadow-royal-glow'
              )}
            >
              <div className="mb-4">
                {service.isHighlighted && (
                  <span className="inline-block px-3 py-1 bg-royal-blue text-white text-xs font-medium rounded-full mb-3">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-text-primary mb-2">
                  {service.name}
                </h3>
                <p className="text-text-secondary">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Services CTA */}
        <div className="text-center">
          <Link href="/services">
            <Button variant="outline" size="lg">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
