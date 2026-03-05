'use client';

import { Mail, Phone, MapPin, Youtube, Instagram, Linkedin, Palette } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { createWhatsAppLink } from '@/lib/utils/whatsapp-utils';

/**
 * ContactInfo - Email display, WhatsApp button, and social media links
 * Clean light theme with visible icons
 */
export function ContactInfo() {
  const phoneNumber = process.env.WHATSAPP_PHONE_NUMBER || '923376282557';
  
  const handleWhatsAppClick = () => {
    const message = "Hi Muhammad, I'm interested in your design services. Let's discuss my project!";
    const url = createWhatsAppLink(phoneNumber, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const socialLinks = [
    { name: 'YouTube', href: 'https://youtube.com/@yourchannel', icon: Youtube },
    { name: 'Instagram', href: 'https://instagram.com/yourprofile', icon: Instagram },
    { name: 'Portfolio', href: 'https://behance.net/yourprofile', icon: Palette },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile', icon: Linkedin },
  ];

  return (
    <div className="space-y-6">
      {/* Contact Methods */}
      <Card variant="elevated" className="p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Contact Details</h3>
        
        <div className="space-y-4">
          {/* Email */}
          <a
            href="mailto:contact@muhammadkashan.com"
            className="flex items-start space-x-3 group"
          >
            <div className="p-2 bg-royal-blue/10 rounded-lg group-hover:bg-royal-blue/20 transition-colors">
              <Mail className="w-5 h-5 text-royal-blue" />
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">Email</div>
              <div className="text-text-secondary group-hover:text-royal-blue transition-colors">
                contact@muhammadkashan.com
              </div>
            </div>
          </a>

          {/* Phone/WhatsApp */}
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-royal-blue/10 rounded-lg">
              <Phone className="w-5 h-5 text-royal-blue" />
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">WhatsApp</div>
              <div className="text-text-secondary">
                +92 337 6282557 
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-royal-blue/10 rounded-lg">
              <MapPin className="w-5 h-5 text-royal-blue" />
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">Location</div>
              <div className="text-text-secondary">
                Available Worldwide<br />Remote Services
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* WhatsApp CTA */}
      <Card variant="elevated" className="p-6 bg-gradient-to-br from-royal-blue to-royal-blue-dark text-white">
        <h3 className="text-lg font-bold mb-3">Prefer Instant Chat?</h3>
        <p className="text-white/90 mb-4">
          Get quick responses by messaging me directly on WhatsApp
        </p>
        <Button
          variant="secondary"
          size="lg"
          onClick={handleWhatsAppClick}
          className="w-full bg-white text-royal-blue hover:bg-white/90"
        >
          Chat on WhatsApp
        </Button>
      </Card>

      {/* Social Links */}
      <Card variant="default" className="p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Follow Me</h3>
        <div className="flex space-x-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-background-tertiary rounded-lg hover:bg-royal-blue hover:text-white transition-all duration-300"
              aria-label={social.name}
            >
              <social.icon className="w-5 h-5 text-text-secondary hover:text-white transition-colors" />
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default ContactInfo;
