'use client';

import { Service } from '@/types/service';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils/cn';
import { createWhatsAppLink } from '@/lib/utils/whatsapp-utils';
import { MessageCircle } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  phoneNumber: string;
}

/**
 * ServiceCard - Individual service card with WhatsApp contact button
 */
export function ServiceCard({ service, phoneNumber }: ServiceCardProps) {
  const handleWhatsAppClick = () => {
    const url = createWhatsAppLink(phoneNumber, service.whatsappMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card
      variant={service.isHighlighted ? 'elevated' : 'default'}
      className={cn(
        'p-6 transition-all duration-300 h-full flex flex-col',
        service.isHighlighted && 'border-royal-blue shadow-royal-glow'
      )}
    >
      {/* Highlighted Badge */}
      {service.isHighlighted && (
        <Badge variant="royal" size="md" className="self-start mb-4">
          Most Popular
        </Badge>
      )}

      {/* Service Name */}
      <h3 className="text-xl font-bold text-text-primary mb-3">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-text-secondary mb-6 flex-grow">
        {service.description}
      </p>

      {/* WhatsApp Button */}
      <Button
        variant={service.isHighlighted ? 'primary' : 'outline'}
        size="md"
        onClick={handleWhatsAppClick}
        className="w-full"
      >
        <MessageCircle className="w-5 h-5 mr-2" />
        Contact for {service.name}
      </Button>
    </Card>
  );
}

export default ServiceCard;
