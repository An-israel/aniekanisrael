import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { supabase } from '@/integrations/supabase/client';

interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail_url: string | null;
}

export function FeaturedWork() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('id, title, category, description, thumbnail_url')
      .eq('is_published', true)
      .order('display_order', { ascending: true })
      .limit(3);

    if (!error && data) {
      setProjects(data);
    }
    setIsLoading(false);
  };

  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <div>
              <span className="editorial-subtitle mb-6 block">Portfolio</span>
              <h2 className="text-headline font-heading font-bold text-foreground">
                Selected Work
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground editorial-link group"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </AnimatedSection>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No featured projects yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 100}>
                <Link 
                  to="/portfolio"
                  className="group block"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-muted">
                    {project.thumbnail_url ? (
                      <>
                        <img 
                          src={project.thumbnail_url} 
                          alt={project.title} 
                          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                        />
                        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                      </>
                    ) : (
                      <ImagePlaceholder
                        label={project.title}
                        aspectRatio="portrait"
                        className="border-0"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-heading font-bold text-foreground group-hover:text-accent transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 editorial-spacing">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}