import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'wide';
}

const aspectRatioClasses = {
  square: 'aspect-square',
  video: 'aspect-video',
  portrait: 'aspect-[4/5]',
  wide: 'aspect-[16/9]',
};

export function ImagePlaceholder({
  label = 'Upload Photo',
  className,
  aspectRatio = 'square',
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'relative bg-muted overflow-hidden',
        'flex flex-col items-center justify-center gap-4',
        'border border-border/50',
        'group transition-all duration-500',
        aspectRatioClasses[aspectRatio],
        className
      )}
    >
      {/* Subtle pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `linear-gradient(45deg, currentColor 25%, transparent 25%),
                            linear-gradient(-45deg, currentColor 25%, transparent 25%),
                            linear-gradient(45deg, transparent 75%, currentColor 75%),
                            linear-gradient(-45deg, transparent 75%, currentColor 75%)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }}
      />
      
      <ImageIcon className="w-8 h-8 text-muted-foreground/30" />
      <span className="text-xs uppercase tracking-widest text-muted-foreground/50 text-center px-4">
        {label}
      </span>
    </div>
  );
}