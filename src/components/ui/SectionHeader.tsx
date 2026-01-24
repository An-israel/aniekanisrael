import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  size?: 'default' | 'large';
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  className,
  size = 'default',
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-3xl mb-16 md:mb-20',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {subtitle && (
        <span className="editorial-subtitle mb-6 block">
          {subtitle}
        </span>
      )}
      <h2 
        className={cn(
          'font-heading font-bold text-foreground mb-6',
          size === 'large' ? 'text-headline' : 'text-title'
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="text-lg text-muted-foreground leading-relaxed editorial-spacing max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}