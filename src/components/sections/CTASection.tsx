import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

export function CTASection() {
  const content = useSiteContentBatch([
    'cta_title',
    'cta_description',
    'cta_button_primary',
    'cta_button_secondary',
  ], {
    cta_title: 'Ready to Transform?',
    cta_description: 'Let\'s work together to unlock your potential and create the life you envision.',
    cta_button_primary: 'Start a Conversation',
    cta_button_secondary: 'View Services',
  });

  return (
    <section className="section-padding bg-foreground text-background relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <span className="text-xs uppercase tracking-[0.3em] text-background/60 mb-8 block">
              Let's Connect
            </span>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <h2 className="text-headline font-heading font-bold mb-8">
              {content.cta_title}
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-xl text-background/70 leading-relaxed mb-12 editorial-spacing">
              {content.cta_description}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-background text-foreground px-8 py-4 font-medium tracking-wide
                         transition-all duration-500 hover:bg-accent hover:text-accent-foreground
                         inline-flex items-center justify-center gap-3 group"
              >
                {content.cta_button_primary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/services"
                className="border border-background/30 text-background px-8 py-4 font-medium tracking-wide
                         transition-all duration-500 hover:border-background hover:bg-background hover:text-foreground
                         inline-flex items-center justify-center gap-3"
              >
                {content.cta_button_secondary}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}