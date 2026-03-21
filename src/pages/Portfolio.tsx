import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { PortfolioDetailModal } from '@/components/portfolio/PortfolioDetailModal';
import { WebProjectsSection } from '@/components/sections/WebProjectsSection';
import { cn } from '@/lib/utils';
import { Eye, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';

interface PortfolioAsset {
  id: string;
  label: string;
  image_url: string | null;
  aspect_ratio: string | null;
  display_order: number | null;
}

interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  full_description: string | null;
  client: string | null;
  year: string | null;
  services: string[] | null;
  thumbnail_url: string | null;
  is_published: boolean | null;
  display_order: number | null;
}

const categories = ['All', 'Brand Identity', 'Social Media', 'Print', 'Illustrations'];

const Portfolio = () => {
  const [active, setActive] = useState('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [projectAssets, setProjectAssets] = useState<PortfolioAsset[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const content = useSiteContentBatch(
    ['portfolio_subtitle', 'portfolio_title', 'portfolio_description'],
    {
      portfolio_subtitle: 'Portfolio',
      portfolio_title: 'My Design Work',
      portfolio_description: 'A showcase of projects that reflect my creative vision and expertise.',
    }
  );

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (!error && data) {
      setProjects(data);
    }
    setIsLoading(false);
  };

  const fetchProjectAssets = async (projectId: string) => {
    const { data } = await supabase
      .from('portfolio_assets')
      .select('*')
      .eq('project_id', projectId)
      .order('display_order', { ascending: true });
    return data || [];
  };
  
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  const openProject = async (project: PortfolioProject) => {
    setSelectedProject(project);
    const assets = await fetchProjectAssets(project.id);
    setProjectAssets(assets);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    setProjectAssets([]);
  };

  return (
    <Layout>
      <PageTransition>
        <section className="pt-32 pb-24">
          <div className="section-container">
            <AnimatedSection>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  {content.portfolio_subtitle}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
                  {content.portfolio_title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {content.portfolio_description}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <div className="flex flex-wrap justify-center gap-3 mb-16">
                {categories.map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => setActive(cat)} 
                    className={cn(
                      'px-6 py-2.5 text-sm font-medium transition-all duration-300 border',
                      active === cat 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-transparent text-muted-foreground border-border hover:border-primary hover:text-primary'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </AnimatedSection>

            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No projects found in this category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((p, i) => (
                  <AnimatedSection key={p.id} delay={i * 50}>
                    <div 
                      onClick={() => openProject(p)}
                      className="group cursor-pointer"
                    >
                      <div className="relative overflow-hidden aspect-[4/3] mb-5">
                        {p.thumbnail_url ? (
                          <img 
                            src={p.thumbnail_url} 
                            alt={p.title} 
                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                          />
                        ) : (
                          <ImagePlaceholder label={`Add ${p.title} Image`} aspectRatio="video" className="h-full" />
                        )}
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                          <div className="text-primary-foreground text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <Eye className="w-8 h-8 mx-auto mb-3" />
                            <span className="text-sm font-medium uppercase tracking-wider">View Project</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-primary">{p.category}</span>
                        <h3 className="text-xl font-heading font-bold mt-2 mb-2 group-hover:text-primary transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Web Projects Section */}
        <WebProjectsSection />

        {/* Project Detail Modal */}
        <PortfolioDetailModal 
          project={selectedProject} 
          assets={projectAssets}
          isOpen={isModalOpen} 
          onClose={closeModal} 
        />
      </PageTransition>
    </Layout>
  );
};

export default Portfolio;
