import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Brain, Palette, Mic2, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';

const services = [
  { 
    icon: Brain, 
    title: 'Mindset Coaching', 
    description: 'Strategic 1:1 coaching to help you break mental barriers, build confidence, and take massive action toward your goals.', 
    ctaText: 'Book a Session', 
    ctaLink: '/coaching',
    number: '01'
  },
  { 
    icon: Palette, 
    title: 'Graphic & Visual Design', 
    description: 'Brand identity design, social media graphics, and visual content that tells your story and attracts your audience.', 
    ctaText: 'View Portfolio', 
    ctaLink: '/portfolio',
    number: '02'
  },
  { 
    icon: Mic2, 
    title: 'Speaking & Webinars', 
    description: 'Engaging talks and workshops on mindset, personal development, and building profitable skills.', 
    ctaText: 'See Events', 
    ctaLink: '/speaking',
    number: '03'
  },
  { 
    icon: Target, 
    title: 'Brand Strategy', 
    description: 'Strategic guidance to position your personal brand, clarify your message, and build an audience that converts.', 
    ctaText: 'Get Started', 
    ctaLink: '/contact',
    number: '04'
  },
];

const Services = () => {
  const content = useSiteContentBatch(
    ['services_page_subtitle', 'services_page_title', 'services_page_description'],
    {
      services_page_subtitle: 'Services',
      services_page_title: 'What I Do',
      services_page_description: 'I don\'t fit in one box—and that\'s my strength. Here\'s how I serve ambitious young Nigerians.',
    }
  );

  return (
    <Layout>
      <PageTransition>
        <section className="pt-32 pb-24">
          <div className="section-container">
            <AnimatedSection>
              <div className="max-w-3xl mx-auto text-center mb-20">
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  {content.services_page_subtitle}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
                  {content.services_page_title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {content.services_page_description}
                </p>
              </div>
            </AnimatedSection>

            <div className="space-y-0 border-t border-border">
              {services.map((service, i) => (
                <AnimatedSection key={service.title} delay={i * 100}>
                  <div className="group border-b border-border py-12 md:py-16">
                    <div className="grid md:grid-cols-12 gap-6 items-center">
                      {/* Number */}
                      <div className="md:col-span-1">
                        <span className="text-5xl font-heading font-bold text-muted-foreground/30 group-hover:text-primary/50 transition-colors">
                          {service.number}
                        </span>
                      </div>
                      
                      {/* Icon */}
                      <div className="md:col-span-2">
                        <div className="w-16 h-16 border border-border group-hover:border-primary group-hover:bg-primary/10 flex items-center justify-center transition-all duration-300">
                          <service.icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="md:col-span-6">
                        <h2 className="text-2xl md:text-3xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                          {service.title}
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      
                      {/* CTA */}
                      <div className="md:col-span-3 md:text-right">
                        <Link 
                          to={service.ctaLink}
                          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-4 transition-all duration-300"
                        >
                          {service.ctaText}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>
    </Layout>
  );
};

export default Services;
