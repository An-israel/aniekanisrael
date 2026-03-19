import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { X, Clock, ExternalLink, ShoppingCart, Share2, Copy, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface CoachingProduct {
  id: string;
  title: string;
  description: string;
  product_type: string;
  duration: string | null;
  price: number;
  thumbnail_url: string | null;
  booking_url: string | null;
}

interface CoachingProductModalProps {
  product: CoachingProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onBuyNow: (product: CoachingProduct) => void;
}

const productTypeLabels: Record<string, string> = {
  'coaching_session': 'One-on-One Coaching',
  'strategic_call': 'Strategic Call',
  'brand_strategy': 'Brand Strategy',
  'audio_course': 'Audio Course',
  'ebook': 'Ebook / Guide',
  'group_coaching': 'Group Coaching',
};

const productTypeIcons: Record<string, string> = {
  'coaching_session': '👤',
  'strategic_call': '📞',
  'brand_strategy': '🎯',
  'audio_course': '🎧',
  'ebook': '📚',
  'group_coaching': '👥',
};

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
      {copied ? 'Link Copied!' : 'Share This Product'}
    </button>
  );
}

export function CoachingProductModal({ product, isOpen, onClose, onBuyNow }: CoachingProductModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [product?.id, isOpen]);

  if (!product) return null;

  const handleBuyNow = () => {
    onClose();
    onBuyNow(product);
  };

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
          {/* Product Image or Icon */}
          {product.thumbnail_url ? (
            <div className="aspect-video overflow-hidden">
              <img 
                src={product.thumbnail_url} 
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-video bg-muted/30 flex items-center justify-center">
              <span className="text-8xl">
                {productTypeIcons[product.product_type] || '📦'}
              </span>
            </div>
          )}

          {/* Header Section */}
          <div className="px-6 py-6 border-b border-border">
            <DialogHeader className="text-left">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  {productTypeLabels[product.product_type] || product.product_type}
                </Badge>
              </div>
              <DialogTitle className="text-2xl lg:text-3xl font-heading font-bold text-foreground">
                {product.title}
              </DialogTitle>
            </DialogHeader>
          </div>

          {/* Product Details */}
          <div className="px-6 py-6 border-b border-border bg-muted/30">
            <div className="flex flex-wrap gap-6">
              <div>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Price</h4>
                <p className="text-3xl font-heading font-bold text-primary">₦{product.price.toLocaleString()}</p>
              </div>
              {product.duration && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 border border-primary/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Duration</h4>
                    <p className="text-foreground font-medium">{product.duration}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="px-6 py-6 border-b border-border">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">What You'll Get</h4>
            <DialogDescription className="text-muted-foreground leading-relaxed whitespace-pre-line text-base">
              {product.description}
            </DialogDescription>
          </div>

          {/* CTA Footer */}
          <div className="px-6 py-6 bg-background space-y-4">
            <ShareButton title={product.title} text={`Check out "${product.title}" coaching product`} />
            {product.booking_url ? (
              <a
                href={product.booking_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Book Now <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <button
                onClick={handleBuyNow}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                Buy Now - ₦{product.price.toLocaleString()}
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
