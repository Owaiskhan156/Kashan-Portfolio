import { Service } from '@/types/service';
import { createWhatsAppLink } from '@/lib/utils/whatsapp-utils';

// Get phone number from environment
const phoneNumber = process.env.WHATSAPP_PHONE_NUMBER || '923001234567';

export const services: Service[] = [
  {
    id: 'thumbnail-design',
    name: 'Thumbnail Design',
    description: 'Eye-catching YouTube thumbnails that boost click-through rates and grow your channel with professional designs.',
    icon: 'image',
    whatsappMessage: "Hi Muhammad, I'm interested in your YouTube thumbnail design services. Can you share more details?",
    isHighlighted: true,
    order: 1,
  },
  {
    id: 'social-media-post',
    name: 'Social Media Post Design',
    description: 'Engaging social media graphics for Instagram, Facebook, LinkedIn, and more that capture attention.',
    icon: 'share-2',
    whatsappMessage: "Hi Muhammad, I'm interested in social media post design services.",
    isHighlighted: false,
    order: 2,
  },
  {
    id: 'logo-design',
    name: 'Logo Design',
    description: 'Memorable logos that capture your brand identity and stand out from competitors.',
    icon: 'pen-tool',
    whatsappMessage: "Hi Muhammad, I'd like to discuss a logo design project.",
    isHighlighted: false,
    order: 3,
  },
  {
    id: 'branding-kit',
    name: 'Branding Kit',
    description: 'Complete brand identity including logo, colors, typography, and brand guidelines for consistent branding.',
    icon: 'palette',
    whatsappMessage: "Hi Muhammad, I'm interested in a complete branding kit.",
    isHighlighted: false,
    order: 4,
  },
  {
    id: 'custom-graphics',
    name: 'Custom Graphics',
    description: 'Bespoke graphic design solutions tailored to your unique requirements and vision.',
    icon: 'layers',
    whatsappMessage: "Hi Muhammad, I have a custom graphics project in mind.",
    isHighlighted: false,
    order: 5,
  },
];

/**
 * Get all services sorted by order
 */
export function getServices(): Service[] {
  return services.sort((a, b) => a.order - b.order);
}

/**
 * Get the highlighted (primary) service
 */
export function getHighlightedService(): Service | undefined {
  return services.find(s => s.isHighlighted);
}

/**
 * Get a service by ID
 */
export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id);
}

/**
 * Create a WhatsApp link for a specific service
 */
export function createServiceWhatsAppLink(serviceId: string): string {
  const service = getServiceById(serviceId);
  if (!service) {
    return createWhatsAppLink(phoneNumber, "Hi Muhammad, I'm interested in your services.");
  }
  return createWhatsAppLink(phoneNumber, service.whatsappMessage);
}
