import { useEffect, useState } from 'react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { useSiteContent } from '@/hooks/useSiteContent';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

interface TrustedBrand {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
}

export function TrustedBy() {
  const sectionTitle = useSiteContent('trustedby_title', 'Trusted By');
  const [brands, setBrands] = useState<TrustedBrand[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    const { data, error } = await supabase
      .from('trusted_brands')
      .select('id, name, logo_url, website_url')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (!error && data) {
      setBrands(data);
    }
    setIsLoading(false);
  };

  // Don't render section if no brands
  if (!isLoading && brands.length === 0) {
    return null;
  }

  return (
    <section className="py-16 border-y border-border/50 bg-muted/30">
      <div className="section-container">
        <AnimatedSection>
          <p className="text-center text-sm uppercase tracking-[0.2em] text-muted-foreground mb-10">
            {sectionTitle}
          </p>
        </AnimatedSection>
        
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {brands.map((brand, i) => (
              <AnimatedSection key={brand.id} delay={i * 100}>
                {brand.website_url ? (
                  <a
                    href={brand.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block"
                  >
                    {brand.logo_url ? (
                      <img 
                        src={brand.logo_url} 
                        alt={brand.name}
                        className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-12 px-6 grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100">
                        <span className="text-lg font-heading font-bold text-foreground/60 group-hover:text-primary transition-colors">
                          {brand.name}
                        </span>
                      </div>
                    )}
                  </a>
                ) : (
                  <div className="group relative">
                    {brand.logo_url ? (
                      <img 
                        src={brand.logo_url} 
                        alt={brand.name}
                        className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-12 px-6 grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100">
                        <span className="text-lg font-heading font-bold text-foreground/60 group-hover:text-primary transition-colors">
                          {brand.name}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
