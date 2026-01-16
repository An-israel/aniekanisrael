import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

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
}

interface PortfolioDetailModalProps {
  project: PortfolioProject | null;
  assets?: PortfolioAsset[];
  isOpen: boolean;
  onClose: () => void;
}

export function PortfolioDetailModal({ project, assets = [], isOpen, onClose }: PortfolioDetailModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset scroll position when modal opens or project changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [project?.id, isOpen]);

  if (!project) return null;

  // Use provided assets or create default from thumbnail
  const displayAssets = assets.length > 0 
    ? assets 
    : project.thumbnail_url 
      ? [{ id: 'thumbnail', label: 'Main Image', image_url: project.thumbnail_url, aspect_ratio: 'video', display_order: 0 }]
      : [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        ref={scrollRef}
        className="max-w-4xl max-h-[95vh] overflow-y-auto bg-background border-border p-0"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed right-4 top-4 z-50 p-2 rounded-full bg-background/90 hover:bg-muted transition-colors shadow-lg border border-border"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Behance-style Scrollable Layout */}
        <div className="w-full">
          {/* Header Section */}
          <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-6 py-4">
            <DialogHeader className="text-left">
              <div className="flex items-center gap-3 mb-2">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  {project.category}
                </Badge>
                {project.year && (
                  <span className="text-sm text-muted-foreground">{project.year}</span>
                )}
              </div>
              <DialogTitle className="text-2xl lg:text-3xl font-heading font-bold text-foreground">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground mt-1">
                {project.description}
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Project Meta */}
          {(project.client || project.services) && (
            <div className="px-6 py-4 border-b border-border bg-muted/30">
              <div className="flex flex-wrap gap-6">
                {project.client && (
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Client</h4>
                    <p className="text-foreground font-medium">{project.client}</p>
                  </div>
                )}
                {project.services && project.services.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Services</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Full Description */}
          {project.full_description && (
            <div className="px-6 py-6 border-b border-border">
              <p className="text-muted-foreground leading-relaxed max-w-3xl">
                {project.full_description}
              </p>
            </div>
          )}

          {/* Scrollable Images - Behance Style */}
          <div className="px-6 py-6 space-y-6">
            {displayAssets.length > 0 ? (
              displayAssets.map((asset) => (
                <div key={asset.id} className="w-full">
                  {asset.image_url ? (
                    <img 
                      src={asset.image_url} 
                      alt={project.title}
                      className="w-full h-auto rounded-lg shadow-sm"
                    />
                  ) : (
                    <ImagePlaceholder
                      label="Project Image"
                      aspectRatio="video"
                      className="rounded-lg"
                    />
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <ImagePlaceholder
                  label="Add project images in admin"
                  aspectRatio="video"
                  className="rounded-lg max-w-2xl mx-auto"
                />
              </div>
            )}
          </div>

          {/* CTA Footer */}
          <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border px-6 py-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Interested in a similar project?
              </p>
              <a
                href="/contact"
                className="btn-primary inline-flex items-center justify-center"
              >
                Let's Work Together
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}