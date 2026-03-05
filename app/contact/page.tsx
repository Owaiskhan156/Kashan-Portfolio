import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { Section, SectionHeader, SectionTitle, SectionDescription } from '@/components/ui/Section';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Muhammad Kashan for YouTube thumbnail design and graphic design services.',
  openGraph: {
    title: 'Contact - Muhammad Kashan',
    description: 'Get in touch for professional design services',
  },
};

/**
 * Contact page - Contact form (UI only), WhatsApp button, email, and social links
 */
export default function ContactPage() {
  return (
    <div className="pt-8">
      {/* Hero Section */}
      <Section size="lg" variant="alternate">
        <SectionHeader align="center">
          <SectionTitle>Get In Touch</SectionTitle>
          <SectionDescription>
            Ready to elevate your content with professional designs? Let's talk!
          </SectionDescription>
        </SectionHeader>
      </Section>

      {/* Contact Content */}
      <Section size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">
              Send Me a Message
            </h2>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">
              Contact Information
            </h2>
            <ContactInfo />
          </div>
        </div>
      </Section>
    </div>
  );
}
