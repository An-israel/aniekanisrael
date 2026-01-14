import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { PortfolioDetailModal } from '@/components/portfolio/PortfolioDetailModal';
import { cn } from '@/lib/utils';
import { Eye, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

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
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader subtitle="Portfolio" title="My Design Work" description="A showcase of projects that reflect my creative vision and expertise." />
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActive(cat)} className={cn('px-4 py-2 rounded-full text-sm font-medium transition-all', active === cat ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80')}>
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found in this category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, i) => (
                <AnimatedSection key={p.id} delay={i * 50}>
                  <div 
                    onClick={() => openProject(p)}
                    className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
                  >
                    <div className="relative overflow-hidden aspect-video">
                      {p.thumbnail_url ? (
                        <img src={p.thumbnail_url} alt={p.title} className="w-full h-full object-cover" />
                      ) : (
                        <ImagePlaceholder label={`Add ${p.title} Image`} aspectRatio="video" className="rounded-none border-0" />
                      )}
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="text-primary-foreground text-center">
                          <Eye className="w-8 h-8 mx-auto mb-2" />
                          <span className="text-sm font-medium">View Project</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">{p.category}</span>
                      <h3 className="text-lg font-heading font-bold mt-3 mb-1 group-hover:text-primary transition-colors">{p.title}</h3>
                      <p className="text-sm text-muted-foreground">{p.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      <PortfolioDetailModal 
        project={selectedProject} 
        assets={projectAssets}
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </Layout>
  );
};

export default Portfolio;
