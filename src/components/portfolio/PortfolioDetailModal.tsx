import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  desc: string;
  fullDescription?: string;
  assets?: { label: string; aspectRatio?: 'square' | 'video' | 'portrait' }[];
  client?: string;
  year?: string;
  services?: string[];
}

interface PortfolioDetailModalProps {
  project: PortfolioProject | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PortfolioDetailModal({ project, isOpen, onClose }: PortfolioDetailModalProps) {
  const [currentAssetIndex, setCurrentAssetIndex] = useState(0);

  if (!project) return null;

  const assets = project.assets || [
    { label: 'Main Design', aspectRatio: 'video' as const },
    { label: 'Logo Variations', aspectRatio: 'square' as const },
    { label: 'Brand Guidelines', aspectRatio: 'video' as const },
    { label: 'Application Mockup', aspectRatio: 'video' as const },
  ];

  const nextAsset = () => {
    setCurrentAssetIndex((prev) => (prev + 1) % assets.length);
  };

  const prevAsset = () => {
    setCurrentAssetIndex((prev) => (prev - 1 + assets.length) % assets.length);
  };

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
              <ImagePlaceholder
                label={`Add ${assets[currentAssetIndex].label}`}
                aspectRatio={assets[currentAssetIndex].aspectRatio || 'video'}
                className="rounded-xl"
              />
              
              {/* Navigation Arrows */}
              {assets.length > 1 && (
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
            {assets.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {assets.map((asset, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentAssetIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentAssetIndex
                        ? 'border-primary ring-2 ring-primary/30'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <ImagePlaceholder
                      label=""
                      aspectRatio="square"
                      className="w-full h-full rounded-none border-0"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Asset Counter */}
            <p className="text-center text-sm text-muted-foreground mt-4">
              {currentAssetIndex + 1} of {assets.length} assets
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
                {project.desc}
              </DialogDescription>
            </DialogHeader>

            {/* Project Info */}
            <div className="space-y-6 flex-1">
              {/* Full Description */}
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">About This Project</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.fullDescription || 
                    "This project showcases a comprehensive design approach, combining strategic thinking with creative execution. Every element was carefully crafted to communicate the brand's unique value proposition and connect with its target audience."}
                </p>
              </div>

              {/* Project Meta */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Client</h4>
                  <p className="text-foreground font-medium">{project.client || '[Client Name]'}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Year</h4>
                  <p className="text-foreground font-medium">{project.year || '2024'}</p>
                </div>
              </div>

              {/* Services Provided */}
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Services</h4>
                <div className="flex flex-wrap gap-2">
                  {(project.services || ['Brand Strategy', 'Visual Identity', 'Design System']).map((service, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Assets List */}
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Deliverables</h4>
                <ul className="space-y-1">
                  {assets.map((asset, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {asset.label}
                    </li>
                  ))}
                </ul>
              </div>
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
