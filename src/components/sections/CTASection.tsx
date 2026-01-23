import { Link } from 'react-router-dom';
import { Calendar, Mail, ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

export function CTASection() {
  const content = useSiteContentBatch([
    'cta_title',
    'cta_description',
    'cta_button_primary',
    'cta_button_secondary',
  ], {
    cta_title: 'Ready to Transform Your Life?',
    cta_description: 'Whether you need coaching, design services, or a powerful speaker for your event—let\'s create something extraordinary together.',
    cta_button_primary: 'Schedule a Call',
    cta_button_secondary: 'Send a Message',
  });

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90" />
      <div className="absolute inset-0 bg-hero-pattern opacity-20" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-background/10 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
              {content.cta_title}
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-10 leading-relaxed">
              {content.cta_description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/30 group"
              >
                <Calendar className="w-5 h-5" />
                {content.cta_button_primary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/30 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:bg-primary-foreground/20 hover:scale-105 group"
              >
                <Mail className="w-5 h-5" />
                {content.cta_button_secondary}
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
