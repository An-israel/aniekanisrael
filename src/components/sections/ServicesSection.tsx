import { Link } from 'react-router-dom';
import { ArrowRight, Brain, Palette, Mic2, Target } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

const services = [
  { 
    icon: Brain, 
    title: 'Mindset Coaching', 
    description: 'Strategic 1:1 coaching to help you break mental barriers and take massive action toward your goals.', 
    ctaText: 'Book Session', 
    ctaLink: '/coaching',
    number: '01'
  },
  { 
    icon: Palette, 
    title: 'Visual Design', 
    description: 'Brand identity and visual content that tells your story and commands attention.', 
    ctaText: 'View Work', 
    ctaLink: '/portfolio',
    number: '02'
  },
  { 
    icon: Mic2, 
    title: 'Speaking', 
    description: 'Engaging talks and workshops on mindset, personal development, and building profitable skills.', 
    ctaText: 'See Events', 
    ctaLink: '/speaking',
    number: '03'
  },
  { 
    icon: Target, 
    title: 'Brand Strategy', 
    description: 'Strategic guidance to position your personal brand and build an audience that converts.', 
    ctaText: 'Get Started', 
    ctaLink: '/contact',
    number: '04'
  },
];

export function ServicesSection() {
  const content = useSiteContentBatch([
    'services_subtitle',
    'services_title',
    'services_description',
  ], {
    services_subtitle: 'Services',
    services_title: 'What I Do',
    services_description: 'I don\'t fit in one box—and that\'s my strength.',
  });

  return (
    <section className="section-padding bg-card/50">
      <div className="section-container">
        <AnimatedSection>
          <div className="max-w-3xl mb-16 md:mb-20">
            <span className="editorial-subtitle mb-6 block">
              {content.services_subtitle}
            </span>
            <h2 className="text-headline font-heading font-bold text-foreground mb-6">
              {content.services_title}
            </h2>
            <p className="text-lg text-muted-foreground editorial-spacing">
              {content.services_description}
            </p>
          </div>
        </AnimatedSection>

        <div className="space-y-0">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 100}>
              <div className="group border-t border-border py-10 md:py-14">
                <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-start">
                  {/* Number */}
                  <div className="md:col-span-1">
                    <span className="text-xs text-muted-foreground font-medium">
                      {service.number}
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <div className="md:col-span-4 flex items-center gap-4">
                    <service.icon className="w-6 h-6 text-accent" />
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-5">
                    <p className="text-muted-foreground leading-relaxed editorial-spacing">
                      {service.description}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="md:col-span-2 md:text-right">
                    <Link
                      to={service.ctaLink}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent transition-colors duration-300"
                    >
                      {service.ctaText}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* View All Link */}
        <AnimatedSection delay={400}>
          <div className="mt-12 pt-8 border-t border-border text-center">
            <Link
              to="/services"
              className="btn-outline inline-flex items-center gap-3"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}