import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { X, Download, Lock, ExternalLink, Share2, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  resource_type: string;
  thumbnail_url: string | null;
  download_url: string | null;
  price: number | null;
}

interface ResourceModalProps {
  resource: Resource | null;
  isOpen: boolean;
  onClose: () => void;
}

function ShareButton({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
      } catch {}
    } else {
      await navigator.clipboard.writeText(`${text} - ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-border font-medium hover:bg-muted transition-colors text-sm"
    >
      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
      {copied ? 'Link Copied!' : 'Share This Resource'}
    </button>
  );
}

export function ResourceModal({ resource, isOpen, onClose }: ResourceModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [resource?.id, isOpen]);

  if (!resource) return null;

  const isFree = resource.category === 'free';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        ref={scrollRef}
        className="max-w-2xl max-h-[95vh] overflow-y-auto bg-background border-border p-0"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed right-4 top-4 z-50 p-2 rounded-full bg-background/90 hover:bg-muted transition-colors shadow-lg border border-border"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full">
          {/* Resource Image */}
          {resource.thumbnail_url ? (
            <div className="aspect-video overflow-hidden">
              <img 
                src={resource.thumbnail_url} 
                alt={resource.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-video bg-muted/30 flex items-center justify-center">
              {isFree ? (
                <Download className="w-20 h-20 text-primary/30" />
              ) : (
                <Lock className="w-20 h-20 text-primary/30" />
              )}
            </div>
          )}

          {/* Header Section */}
          <div className="px-6 py-6 border-b border-border">
            <DialogHeader className="text-left">
              <div className="flex items-center gap-3 mb-4">
                <Badge className={isFree ? "bg-green-500/10 text-green-600 hover:bg-green-500/20" : "bg-primary/10 text-primary hover:bg-primary/20"}>
                  {isFree ? 'Free Resource' : 'Premium'}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {resource.resource_type}
                </Badge>
              </div>
              <DialogTitle className="text-2xl lg:text-3xl font-heading font-bold text-foreground">
                {resource.title}
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* Resource Details */}
          {!isFree && resource.price && (
            <div className="px-6 py-6 border-b border-border bg-muted/30">
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Price</h4>
                <p className="text-3xl font-heading font-bold text-primary">₦{resource.price.toLocaleString()}</p>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="px-6 py-6 border-b border-border">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">About This Resource</h4>
            <DialogDescription className="text-muted-foreground leading-relaxed whitespace-pre-line text-base">
              {resource.description}
            </DialogDescription>
          </div>

          {/* CTA Footer */}
          <div className="px-6 py-6 bg-background space-y-4">
            <ShareButton title={resource.title} text={`Check out "${resource.title}" resource`} />
            {resource.download_url ? (
              <a
                href={resource.download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                {isFree ? (
                  <>
                    <Download className="w-4 h-4" />
                    Download Free
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-4 h-4" />
                    Get Access - ₦{resource.price?.toLocaleString() || 0}
                  </>
                )}
              </a>
            ) : (
              <div className="text-center text-muted-foreground">
                {isFree ? 'Download link coming soon' : 'Access link coming soon'}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
