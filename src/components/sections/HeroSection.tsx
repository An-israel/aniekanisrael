import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Eye } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useSiteImage } from '@/hooks/useSiteImage';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

export function HeroSection() {
  const { image: heroImage } = useSiteImage('hero');
  
  const content = useSiteContentBatch([
    'hero_tagline',
    'hero_name',
    'hero_description',
    'hero_cta_primary',
    'hero_cta_secondary',
  ], {
    hero_tagline: 'Mindset Coach • Designer • Speaker',
    hero_name: 'Aniekan Israel',
    hero_description: 'I help young Nigerians transform their mindset, build profitable skills, and create lives they don\'t need to escape from.',
    hero_cta_primary: 'Schedule a Call',
    hero_cta_secondary: 'View My Work',
  });

  // Split the name for styling (first name vs last name)
  const nameParts = content.hero_name.split(' ');
  const firstName = nameParts[0] || 'ANIEKAN';
  const lastName = nameParts.slice(1).join(' ') || 'ISRAEL';

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <AnimatedSection animation="slide-right" className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              {heroImage?.image_url ? (
                <img
                  src={heroImage.image_url}
                  alt={heroImage.alt_text || content.hero_name}
                  className="relative w-full max-w-md mx-auto lg:mx-0 rounded-2xl shadow-2xl object-cover aspect-[3/4]"
                />
              ) : (
                <ImagePlaceholder
                  label="Upload Your Professional Photo Here"
                  aspectRatio="portrait"
                  className="relative w-full max-w-md mx-auto lg:mx-0"
                />
              )}
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-xl font-semibold shadow-lg animate-bounce-subtle">
                🇳🇬 Nigeria
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <AnimatedSection animation="fade-up">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                {content.hero_tagline}
              </span>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-4 leading-tight">
                {firstName.toUpperCase()}<br />
                <span className="text-primary">{lastName.toUpperCase()}</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-lg md:text-xl text-muted-foreground mb-4 font-medium">
                {content.hero_tagline}
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                {content.hero_description}
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/contact"
                  className="btn-primary inline-flex items-center justify-center gap-2 group"
                >
                  <Calendar className="w-5 h-5" />
                  {content.hero_cta_primary}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/portfolio"
                  className="btn-outline inline-flex items-center justify-center gap-2 group"
                >
                  <Eye className="w-5 h-5" />
                  {content.hero_cta_secondary}
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
