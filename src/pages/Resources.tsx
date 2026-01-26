import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Download, Lock, Loader2, ExternalLink, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';
import { ResourceModal } from '@/components/resources/ResourceModal';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  resource_type: string;
  thumbnail_url: string | null;
  download_url: string | null;
  price: number | null;
  is_published: boolean | null;
  display_order: number | null;
}

const Resources = () => {
  const [tab, setTab] = useState<'free' | 'premium'>('free');
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openResourceModal = (resource: Resource) => {
    setSelectedResource(resource);
    setIsModalOpen(true);
  };

  const closeResourceModal = () => {
    setIsModalOpen(false);
    setSelectedResource(null);
  };

  const content = useSiteContentBatch(
    ['resources_subtitle', 'resources_title', 'resources_description'],
    {
      resources_subtitle: 'Resources',
      resources_title: 'Level Up Your Game',
      resources_description: 'Free and premium resources to help you master mindset, skills, and strategy.',
    }
  );

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (!error && data) {
      setResources(data);
    }
    setIsLoading(false);
  };

  const filteredResources = resources.filter(r => r.category === tab);

  return (
    <Layout>
      <PageTransition>
        <section className="pt-32 pb-24">
          <div className="section-container">
            <AnimatedSection>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  {content.resources_subtitle}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
                  {content.resources_title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {content.resources_description}
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <div className="flex justify-center gap-4 mb-16">
                <button 
                  onClick={() => setTab('free')} 
                  className={cn(
                    'px-8 py-3 font-medium transition-all duration-300 border',
                    tab === 'free' 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-transparent text-muted-foreground border-border hover:border-primary hover:text-primary'
                  )}
                >
                  Free Resources
                </button>
                <button 
                  onClick={() => setTab('premium')} 
                  className={cn(
                    'px-8 py-3 font-medium transition-all duration-300 border',
                    tab === 'premium' 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-transparent text-muted-foreground border-border hover:border-primary hover:text-primary'
                  )}
                >
                  Premium Resources
                </button>
              </div>
            </AnimatedSection>

            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : filteredResources.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  No {tab} resources available yet. Check back soon!
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.map((r, i) => (
                  <AnimatedSection key={r.id} delay={i * 50}>
                    <div 
                      onClick={() => openResourceModal(r)}
                      className="group h-full flex flex-col border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 bg-card cursor-pointer"
                    >
                      {r.thumbnail_url && (
                        <div className="aspect-video overflow-hidden">
                          <img 
                            src={r.thumbnail_url} 
                            alt={r.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          />
                        </div>
                      )}
                      
                      <div className="p-8 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-10 h-10 border border-primary/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
                            {tab === 'free' ? (
                              <Download className="w-5 h-5 text-primary" />
                            ) : (
                              <Lock className="w-5 h-5 text-primary" />
                            )}
                          </div>
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">
                            {tab === 'free' ? r.resource_type : `₦${r.price?.toLocaleString() || 0}`}
                          </span>
                        </div>
                        
                        <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                          {r.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                          {r.description}
                        </p>
                        
                        <div className="mt-6 pt-6 border-t border-border">
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            View Details <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Resource Detail Modal */}
        <ResourceModal 
          resource={selectedResource}
          isOpen={isModalOpen}
          onClose={closeResourceModal}
        />
      </PageTransition>
    </Layout>
  );
};

export default Resources;
