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
  portrait: 'aspect-[3/4]',
  wide: 'aspect-[16/9]',
};

export function ImagePlaceholder({
  label = 'Upload Your Photo Here',
  className,
  aspectRatio = 'square',
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'relative bg-gradient-to-br from-muted to-muted/50 rounded-2xl overflow-hidden',
        'flex flex-col items-center justify-center gap-3',
        'border-2 border-dashed border-border',
        'group transition-all duration-300 hover:border-primary/50',
        aspectRatioClasses[aspectRatio],
        className
      )}
    >
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      <ImageIcon className="w-12 h-12 text-muted-foreground/50 group-hover:text-primary/50 transition-colors" />
      <span className="text-sm text-muted-foreground/70 font-medium text-center px-4">
        [{label}]
      </span>
    </div>
  );
}
