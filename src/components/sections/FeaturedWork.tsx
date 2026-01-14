import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Loader2 } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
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
    <section className="section-padding bg-card">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            subtitle="Portfolio"
            title="Featured Work"
            description="A glimpse into projects that showcase my design expertise and creative vision."
          />
        </AnimatedSection>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No featured projects yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 100}>
                <Link 
                  to="/portfolio"
                  className="group relative bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl block"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-video">
                    {project.thumbnail_url ? (
                      <img src={project.thumbnail_url} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <ImagePlaceholder
                        label={`Add ${project.title} Image`}
                        aspectRatio="video"
                        className="rounded-none border-0"
                      />
                    )}
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-heading font-bold text-foreground mt-3 mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        )}

        <AnimatedSection delay={400}>
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="btn-outline inline-flex items-center gap-2 group"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
