'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Mail, Send } from 'lucide-react';

/**
 * ContactForm - UI only contact form (no backend)
 * Demonstrates form UI with validation
 */
export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission (no backend)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1">
          Your Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue focus:border-transparent outline-none transition-all"
          placeholder="John Doe"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue focus:border-transparent outline-none transition-all"
          placeholder="john@example.com"
        />
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-text-primary mb-1">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue focus:border-transparent outline-none transition-all"
          placeholder="Project Inquiry"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-2 border border-border-light rounded-lg focus:ring-2 focus:ring-royal-blue focus:border-transparent outline-none transition-all resize-none"
          placeholder="Tell me about your project..."
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting || submitted}
        className="w-full"
      >
        {isSubmitting ? (
          'Sending...'
        ) : submitted ? (
          'Message Sent!'
        ) : (
          <>
            Send Message
            <Send className="ml-2 w-5 h-5" />
          </>
        )}
      </Button>

      {/* Alternative Contact */}
      <div className="text-center pt-4 border-t border-border-light">
        <p className="text-sm text-text-muted mb-3">Or reach out directly via email:</p>
        <a
          href="mailto:contact@muhammadkashan.com"
          className="inline-flex items-center text-royal-blue hover:text-royal-blue-dark font-medium"
        >
          <Mail className="w-4 h-4 mr-2" />
          contact@muhammadkashan.com
        </a>
      </div>
    </form>
  );
}

export default ContactForm;
