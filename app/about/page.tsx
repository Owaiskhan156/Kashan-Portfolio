'use client';

import { getSkills, getSkillsByCategory, getProficiencyColor } from '@/lib/data/skills';
import { getTools, getToolsByCategory } from '@/lib/data/tools';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle, Mail } from 'lucide-react';

/**
 * About page - Introduction, skills, tools, and why choose me
 */
export default function AboutPage() {
  const skillsByCategory = getSkillsByCategory();
  const toolsByCategory = getToolsByCategory();

  const handleContactClick = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER || '+923376282557';
    const message = "Hi Muhammad, I'd like to discuss a design project.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-white via-background-secondary to-royal-blue/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              About Me
            </h1>
            <p className="text-xl text-text-secondary leading-relaxed mb-6">
              I'm Muhammad Kashan, a passionate graphic designer specializing in YouTube thumbnail design. 
              With years of experience in visual storytelling, I help content creators stand out in the 
              crowded YouTube landscape with thumbnails that capture attention and drive clicks.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              My mission is to empower creators with professional designs that reflect their brand identity 
              and resonate with their target audience.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Skills & Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Design Skills */}
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-4">Design Skills</h3>
              <div className="space-y-3">
                {skillsByCategory['Design'].map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between">
                    <span className="text-text-secondary">{skill.name}</span>
                    <Badge 
                      variant="royal" 
                      size="sm"
                      className={getProficiencyColor(skill.proficiency)}
                    >
                      {skill.proficiency}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Tool Skills */}
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-4">Tools</h3>
              <div className="space-y-3">
                {skillsByCategory['Tool'].map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between">
                    <span className="text-text-secondary">{skill.name}</span>
                    <Badge 
                      variant="royal" 
                      size="sm"
                      className={getProficiencyColor(skill.proficiency)}
                    >
                      {skill.proficiency}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-4">Soft Skills</h3>
              <div className="space-y-3">
                {skillsByCategory['Soft Skill'].map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between">
                    <span className="text-text-secondary">{skill.name}</span>
                    <Badge 
                      variant="royal" 
                      size="sm"
                      className={getProficiencyColor(skill.proficiency)}
                    >
                      {skill.proficiency}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-16 md:py-20 bg-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Tools I Use
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {toolsByCategory['Design'].map((tool) => (
              <Card key={tool.id} variant="default" className="p-4 text-center">
                <div className="text-sm font-medium text-text-primary">{tool.name}</div>
              </Card>
            ))}
            {toolsByCategory['Productivity'].map((tool) => (
              <Card key={tool.id} variant="default" className="p-4 text-center">
                <div className="text-sm font-medium text-text-primary">{tool.name}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12 text-center">
            Why Choose Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'YouTube Specialist', description: 'Focused expertise in thumbnail design that drives clicks and engagement' },
              { title: 'Fast Turnaround', description: 'Quick delivery without compromising on quality (typically 24-48 hours)' },
              { title: 'Unlimited Revisions', description: 'I work with you until you\'re 100% satisfied with the design' },
              { title: 'Brand Consistency', description: 'Designs that align with your channel\'s visual identity and style' },
              { title: 'CTR Optimization', description: 'Data-driven designs proven to improve click-through rates' },
              { title: '24/7 Support', description: 'Always available to discuss your project and answer questions' },
            ].map((item, index) => (
              <Card key={index} variant="elevated" className="p-6">
                <CheckCircle className="w-8 h-8 text-royal-blue mb-4" />
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button variant="primary" size="lg" onClick={handleContactClick}>
              Let's Work Together
              <Mail className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
