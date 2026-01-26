import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useSiteImage } from '@/hooks/useSiteImage';
import { useSiteContentBatch, useSiteContent } from '@/hooks/useSiteContent';

export function HeroSection() {
  const { image: heroImage } = useSiteImage('hero');
  const siteLocation = useSiteContent('site_location', 'Enugu, Nigeria');
  
  const content = useSiteContentBatch([
    'hero_tagline',
    'hero_name',
    'hero_description',
    'hero_cta_primary',
    'hero_cta_secondary',
  ], {
    hero_tagline: 'Mindset Coach • Designer • Speaker',
    hero_name: 'Aniekan Israel',
    hero_description: 'I help ambitious young Nigerians transform their mindset, build profitable skills, and create lives of purpose and impact.',
    hero_cta_primary: 'Work With Me',
    hero_cta_secondary: 'View Portfolio',
  });

  const nameParts = content.hero_name.split(' ');
  const firstName = nameParts[0] || 'ANIEKAN';
  const lastName = nameParts.slice(1).join(' ') || 'ISRAEL';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                          linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="section-container relative z-10 py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Image - Magazine style */}
          <AnimatedSection animation="fade-up" className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              {/* Premium frame effect */}
              <div className="absolute -inset-3 border border-foreground/10" />
              <div className="absolute -inset-6 border border-foreground/5" />
              
              {heroImage?.image_url ? (
                <div className="relative overflow-hidden bg-muted">
                  <img
                    src={heroImage.image_url}
                    alt={heroImage.alt_text || content.hero_name}
                    className="w-full aspect-[4/5] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
                </div>
              ) : (
                <ImagePlaceholder
                  label="Upload Professional Photo"
                  aspectRatio="portrait"
                  className="w-full"
                />
              )}

              {/* Location tag - minimal */}
              <div className="absolute bottom-6 left-6 flex items-center gap-2 text-xs tracking-widest uppercase text-background bg-foreground px-3 py-2">
                <span>{siteLocation}</span>
              </div>
            </div>
          </AnimatedSection>

          {/* Content - Editorial style */}
          <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-8">
            <AnimatedSection animation="fade-up">
              <span className="editorial-subtitle mb-8 block">
                {content.hero_tagline}
              </span>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-display font-heading font-bold text-foreground mb-6">
                {firstName}
                <br />
                <span className="text-accent">{lastName}</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mb-10 editorial-spacing">
                {content.hero_description}
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="btn-primary inline-flex items-center justify-center gap-3 group"
                >
                  {content.hero_cta_primary}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/portfolio"
                  className="btn-outline inline-flex items-center justify-center gap-3"
                >
                  {content.hero_cta_secondary}
                </Link>
              </div>
            </AnimatedSection>

            {/* Stats - Minimal */}
            <AnimatedSection animation="fade-up" delay={400}>
              <div className="flex gap-12 mt-16 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-bold text-foreground">5+</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Years</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-bold text-foreground">1000+</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Lives Impacted</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-bold text-foreground">20+</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">Speaking Events</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground/30 to-transparent" />
      </div>
    </section>
  );
}