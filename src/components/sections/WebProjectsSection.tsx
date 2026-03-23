import { useEffect, useState } from 'react';
import { ExternalLink, Eye, Loader2 } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { BrowserMockup } from '@/components/ui/BrowserMockup';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';

const ensureProtocol = (url: string) => {
  if (!url) return url;
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
};

interface WebProject {
  id: string;
  title: string;
  description: string;
  live_url: string;
  screenshot_url: string | null;
  category: string;
  is_featured: boolean;
}

export function WebProjectsSection() {
  const [projects, setProjects] = useState<WebProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<WebProject | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data } = await supabase
        .from('web_projects')
        .select('id, title, description, live_url, screenshot_url, category, is_featured')
        .eq('is_published', true)
        .order('is_featured', { ascending: false })
        .order('display_order', { ascending: true });
      if (data) setProjects(data);
      setIsLoading(false);
    };
    fetchProjects();
  }, []);

  if (isLoading) {
    return (
      <section className="section-padding bg-background">
        <div className="section-container flex justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      </section>
    );
  }

  if (projects.length === 0) return null;

  return (
    <>
      <section className="section-padding bg-background">
        <div className="section-container">
          <AnimatedSection>
            <div className="text-center mb-16 md:mb-20">
              <span className="editorial-subtitle mb-6 block">Web Portfolio</span>
              <h2 className="text-headline font-heading font-bold text-foreground">
                Web Projects
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                A collection of web experiences I've designed and developed — from landing pages to full e-commerce platforms.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 80}>
                <div className="group rounded-xl border border-border bg-card overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_40px_-12px_hsl(var(--accent)/0.3)]">
                  <BrowserMockup
                    url={project.live_url}
                    screenshotUrl={project.screenshot_url}
                    className="rounded-none border-0 border-b border-border"
                  />

                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-heading font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <span className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full whitespace-nowrap font-medium">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex gap-3 pt-2">
                      <Button
                        size="sm"
                        asChild
                        className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        <a href={ensureProtocol(project.live_url)} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                          View Live Site
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye className="w-4 h-4" />
                        Case Study
                      </Button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl">{selectedProject?.title}</DialogTitle>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-6">
              <BrowserMockup
                url={selectedProject.live_url}
                screenshotUrl={selectedProject.screenshot_url}
              />
              <div className="space-y-3">
                <span className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full font-medium">
                  {selectedProject.category}
                </span>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedProject.description || 'Full case study coming soon.'}
                </p>
              </div>
              <Button asChild className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={ensureProtocol(selectedProject.live_url)} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  Visit Live Site
                </a>
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
