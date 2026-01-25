import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useSiteContent } from '@/hooks/useSiteContent';

// Placeholder logos - these will be replaced with actual brand logos
const brands = [
  { name: 'GeleExpo', placeholder: true },
  { name: 'Built to Last', placeholder: true },
  { name: 'Value Session', placeholder: true },
  { name: 'TWENT-ISH', placeholder: true },
  { name: 'PortalPass', placeholder: true },
];

export function TrustedBy() {
  const sectionTitle = useSiteContent('trustedby_title', 'Trusted By');

  return (
    <section className="py-16 border-y border-border/50 bg-muted/30">
      <div className="section-container">
        <AnimatedSection>
          <p className="text-center text-sm uppercase tracking-[0.2em] text-muted-foreground mb-10">
            {sectionTitle}
          </p>
        </AnimatedSection>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {brands.map((brand, i) => (
            <AnimatedSection key={brand.name} delay={i * 100}>
              <div className="group relative">
                {brand.placeholder ? (
                  <div className="flex items-center justify-center h-12 px-6 grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100">
                    <span className="text-lg font-heading font-bold text-foreground/60 group-hover:text-primary transition-colors">
                      {brand.name}
                    </span>
                  </div>
                ) : (
                  <img 
                    src={brand.name} 
                    alt={brand.name}
                    className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100"
                  />
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
