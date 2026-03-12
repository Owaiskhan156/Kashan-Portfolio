import { getServices, createServiceWhatsAppLink } from '@/lib/data/services';
import { ServiceCard } from '@/components/services/ServiceCard';
import { Section, SectionHeader, SectionTitle, SectionDescription } from '@/components/ui/Section';

export const metadata = {
  title: 'Services',
  description: 'Professional graphic design services including YouTube thumbnail design, social media posts, logo design, and branding kits.',
  openGraph: {
    title: 'Services - Muhammad Kashan',
    description: 'Professional graphic design services',
  },
};

/**
 * Services page - Full service listing with WhatsApp contact buttons
 */
export default function ServicesPage() {
  const services = getServices();

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <Section size="lg" variant="alternate">
        <SectionHeader align="center">
          <SectionTitle>Services</SectionTitle>
          <SectionDescription>
            Professional design services tailored to your needs
          </SectionDescription>
        </SectionHeader>
      </Section>

      {/* Services Grid */}
      <Section size="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              phoneNumber={process.env.WHATSAPP_PHONE_NUMBER || '+92 337 6282557'}
            />
          ))}
        </div>
      </Section>

      {/* Process Section */}
      <Section size="lg" variant="alternate">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            How It Works
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Simple 3-step process to get your custom designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { step: '01', title: 'Contact Me', description: 'Reach out via WhatsApp with your requirements and ideas' },
            { step: '02', title: 'Design & Review', description: 'I create your design and share it for your feedback' },
            { step: '03', title: 'Final Delivery', description: 'Receive high-quality files ready to use' },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-royal-blue text-white text-2xl font-bold rounded-full mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">{item.title}</h3>
              <p className="text-text-secondary">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
