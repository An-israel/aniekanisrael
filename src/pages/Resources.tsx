import { useState, useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Download, Lock, Loader2, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';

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
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader subtitle="Resources" title="Level Up Your Game" description="Free and premium resources to help you master mindset, skills, and strategy." />
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="flex justify-center gap-2 mb-12">
              <button onClick={() => setTab('free')} className={cn('px-6 py-2 rounded-full font-medium transition-all', tab === 'free' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                Free Resources
              </button>
              <button onClick={() => setTab('premium')} className={cn('px-6 py-2 rounded-full font-medium transition-all', tab === 'premium' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                Premium Resources
              </button>
            </div>
          </AnimatedSection>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No {tab} resources available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((r, i) => (
                <AnimatedSection key={r.id} delay={i * 50}>
                  <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
                    {r.thumbnail_url && (
                      <div className="aspect-video rounded-xl overflow-hidden mb-4">
                        <img src={r.thumbnail_url} alt={r.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      {tab === 'free' ? <Download className="w-6 h-6 text-primary" /> : <Lock className="w-6 h-6 text-accent" />}
                    </div>
                    <span className="text-xs bg-muted px-2 py-1 rounded-full capitalize">
                      {tab === 'free' ? r.resource_type : `₦${r.price?.toLocaleString() || 0}`}
                    </span>
                    <h3 className="text-lg font-heading font-bold mt-3 mb-2">{r.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{r.description}</p>
                    {r.download_url ? (
                      <a 
                        href={r.download_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "text-sm py-2 px-4 inline-flex items-center gap-2",
                          tab === 'free' ? 'btn-outline' : 'btn-accent'
                        )}
                      >
                        {tab === 'free' ? 'Download Free' : 'Get Access'} <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <button className={tab === 'free' ? 'btn-outline text-sm py-2 px-4' : 'btn-accent text-sm py-2 px-4'}>
                        {tab === 'free' ? 'Download Free' : 'Get Access'}
                      </button>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
