import { Brain, Palette, Mic2, Target } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

const services = [
  {
    icon: Brain,
    title: 'Mindset Coaching',
    description:
      'Strategic 1:1 coaching to help you break mental barriers, build confidence, and take massive action toward your goals.',
    ctaText: 'Explore Coaching Services',
    ctaLink: '/coaching',
  },
  {
    icon: Palette,
    title: 'Graphic & Visual Design',
    description:
      'Brand identity design, social media graphics, and visual content that tells your story and attracts your audience.',
    ctaText: 'View Design Portfolio',
    ctaLink: '/portfolio',
  },
  {
    icon: Mic2,
    title: 'Speaking & Webinars',
    description:
      'Engaging talks and workshops on mindset, personal development, and building profitable skills for schools and organizations.',
    ctaText: 'See Past Events',
    ctaLink: '/speaking',
  },
  {
    icon: Target,
    title: 'Brand Strategy',
    description:
      'Strategic guidance to position your personal brand, clarify your message, and build an audience that converts.',
    ctaText: 'Learn More',
    ctaLink: '/contact',
  },
];

export function ServicesSection() {
  const content = useSiteContentBatch([
    'services_subtitle',
    'services_title',
    'services_description',
  ], {
    services_subtitle: 'What I Do',
    services_title: 'I Don\'t Fit In One Box',
    services_description: 'And that\'s my strength. Here\'s how I serve ambitious young Nigerians ready to level up.',
  });

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="section-container relative z-10">
        <AnimatedSection>
          <SectionHeader
            subtitle={content.services_subtitle}
            title={content.services_title}
            description={content.services_description}
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 100}>
              <ServiceCard {...service} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
