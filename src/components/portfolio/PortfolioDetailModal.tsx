import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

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
  const [currentAssetIndex, setCurrentAssetIndex] = useState(0);

  // Reset asset index when modal opens or project changes
  useEffect(() => {
    setCurrentAssetIndex(0);
  }, [project?.id]);

  if (!project) return null;

  // Use provided assets or create default from thumbnail
  const displayAssets = assets.length > 0 
    ? assets 
    : project.thumbnail_url 
      ? [{ id: 'thumbnail', label: 'Main Image', image_url: project.thumbnail_url, aspect_ratio: 'video', display_order: 0 }]
      : [{ id: 'placeholder', label: 'Main Design', image_url: null, aspect_ratio: 'video', display_order: 0 }];

  const nextAsset = () => {
    setCurrentAssetIndex((prev) => (prev + 1) % displayAssets.length);
  };

  const prevAsset = () => {
    setCurrentAssetIndex((prev) => (prev - 1 + displayAssets.length) % displayAssets.length);
  };

  const currentAsset = displayAssets[currentAssetIndex];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background border-border p-0">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-50 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid lg:grid-cols-2 gap-0">
          {/* Left: Image Gallery */}
          <div className="relative bg-muted/30 p-6 lg:p-8">
            {/* Main Image */}
            <div className="relative mb-4">
              {currentAsset?.image_url ? (
                <div className="aspect-video rounded-xl overflow-hidden">
                  <img 
                    src={currentAsset.image_url} 
                    alt={currentAsset.label} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <ImagePlaceholder
                  label={`Add ${currentAsset?.label || 'Image'}`}
                  aspectRatio="video"
                  className="rounded-xl"
                />
              )}
              
              {/* Navigation Arrows */}
              {displayAssets.length > 1 && (
                <>
                  <button
                    onClick={prevAsset}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextAsset}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {displayAssets.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {displayAssets.map((asset, index) => (
                  <button
                    key={asset.id}
                    onClick={() => setCurrentAssetIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentAssetIndex
                        ? 'border-primary ring-2 ring-primary/30'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {asset.image_url ? (
                      <img 
                        src={asset.image_url} 
                        alt={asset.label} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImagePlaceholder
                        label=""
                        aspectRatio="square"
                        className="w-full h-full rounded-none border-0"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Asset Counter */}
            <p className="text-center text-sm text-muted-foreground mt-4">
              {currentAssetIndex + 1} of {displayAssets.length} assets
            </p>
          </div>

          {/* Right: Project Details */}
          <div className="p-6 lg:p-8 flex flex-col">
            <DialogHeader className="text-left mb-6">
              <Badge className="w-fit mb-3 bg-primary/10 text-primary hover:bg-primary/20">
                {project.category}
              </Badge>
              <DialogTitle className="text-2xl lg:text-3xl font-heading font-bold text-foreground">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground mt-2">
                {project.description}
              </DialogDescription>
            </DialogHeader>

            {/* Project Info */}
            <div className="space-y-6 flex-1">
              {/* Full Description */}
              {project.full_description && (
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">About This Project</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.full_description}
                  </p>
                </div>
              )}

              {/* Project Meta */}
              <div className="grid grid-cols-2 gap-4">
                {project.client && (
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Client</h4>
                    <p className="text-foreground font-medium">{project.client}</p>
                  </div>
                )}
                {project.year && (
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Year</h4>
                    <p className="text-foreground font-medium">{project.year}</p>
                  </div>
                )}
              </div>

              {/* Services Provided */}
              {project.services && project.services.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Assets List */}
              {displayAssets.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Deliverables</h4>
                  <ul className="space-y-1">
                    {displayAssets.map((asset) => (
                      <li key={asset.id} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {asset.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">
                Interested in a similar project?
              </p>
              <a
                href="/contact"
                className="btn-primary inline-flex items-center justify-center w-full"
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
