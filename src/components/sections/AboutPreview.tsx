import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Mic } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { useSiteImage } from '@/hooks/useSiteImage';

const stats = [
  { icon: Mic, value: '20+', label: 'Speaking Events' },
  { icon: Users, value: '1000+', label: 'Lives Impacted' },
  { icon: Award, value: '5+', label: 'Years Experience' },
];

export function AboutPreview() {
  const { image: aboutImage } = useSiteImage('about-secondary');

  return (
    <section className="section-padding bg-card relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <AnimatedSection>
              <SectionHeader
                subtitle="About Me"
                title="Who Is Aniekan?"
                align="left"
                className="mb-8"
              />
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm Aniekan Israel—a Nigerian creative professional on a mission to help 
                young people break free from mediocrity. My journey started from humble 
                beginnings, learning design from a small laptop, grinding through challenges, 
                and discovering that <strong className="text-foreground">mindset is everything</strong>.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Today, I combine my expertise in graphic design, personal development, 
                and strategic thinking to coach ambitious young Nigerians who want more 
                from life. My philosophy? <span className="text-primary font-semibold">"Massive Thoughts, 
                Massive Action"</span>—dream big, then back it up with relentless execution.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors group"
              >
                Read My Full Story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection delay={400}>
              <div className="grid grid-cols-3 gap-4 mt-10">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-background border border-border"
                  >
                    <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Image */}
          <AnimatedSection animation="slide-left" delay={200}>
            <div className="relative">
              <div className="absolute -inset-6 bg-accent/20 rounded-3xl -rotate-3" />
              {aboutImage?.image_url ? (
                <img
                  src={aboutImage.image_url}
                  alt={aboutImage.alt_text || 'Aniekan Israel'}
                  className="relative w-full rounded-2xl shadow-xl object-cover aspect-square rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              ) : (
                <ImagePlaceholder
                  label="Upload Another Photo of You"
                  aspectRatio="square"
                  className="relative rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
