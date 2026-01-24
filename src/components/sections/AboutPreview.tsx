import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Mic } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useSiteImage } from '@/hooks/useSiteImage';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

export function AboutPreview() {
  const { image: aboutImage } = useSiteImage('about-secondary');
  
  const content = useSiteContentBatch([
    'about_subtitle',
    'about_title',
    'about_paragraph_1',
    'about_paragraph_2',
    'about_cta',
  ], {
    about_subtitle: 'The Story',
    about_title: 'Purpose-Driven Creator',
    about_paragraph_1: 'I\'m Aniekan Israel—a Nigerian creative professional dedicated to helping young people break free from mediocrity and build lives of meaning.',
    about_paragraph_2: 'Today, I combine expertise in graphic design, personal development, and strategic thinking to coach ambitious individuals who refuse to settle for less.',
    about_cta: 'Read Full Story',
  });

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Content */}
          <div className="lg:col-span-6">
            <AnimatedSection>
              <span className="editorial-subtitle mb-6 block">
                {content.about_subtitle}
              </span>
              <h2 className="text-headline font-heading font-bold text-foreground mb-8">
                {content.about_title}
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 editorial-spacing">
                {content.about_paragraph_1}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 editorial-spacing">
                {content.about_paragraph_2}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-foreground font-medium tracking-wide group editorial-link"
              >
                {content.about_cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </AnimatedSection>
          </div>

          {/* Image - Editorial treatment */}
          <AnimatedSection animation="fade-up" delay={200} className="lg:col-span-6">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-accent/30" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-accent/5" />
              
              {aboutImage?.image_url ? (
                <div className="relative overflow-hidden">
                  <img
                    src={aboutImage.image_url}
                    alt={aboutImage.alt_text || 'Aniekan Israel'}
                    className="w-full aspect-[4/5] object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              ) : (
                <ImagePlaceholder
                  label="Upload Photo"
                  aspectRatio="portrait"
                  className="w-full"
                />
              )}
            </div>
          </AnimatedSection>
        </div>

        {/* Minimal divider */}
        <div className="mt-24 pt-16 border-t border-border">
          <AnimatedSection delay={400}>
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { icon: Mic, value: '20+', label: 'Speaking Events' },
                { icon: Users, value: '1000+', label: 'Lives Impacted' },
                { icon: Award, value: '5+', label: 'Years Experience' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}