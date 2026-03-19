import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface BrowserMockupProps {
  url: string;
  screenshotUrl?: string | null;
  isLoading?: boolean;
  className?: string;
}

export function BrowserMockup({ url, screenshotUrl, isLoading, className }: BrowserMockupProps) {
  const displayUrl = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className={cn("rounded-xl overflow-hidden border border-border bg-card", className)}>
      {/* Browser Chrome */}
      <div className="bg-[hsl(var(--charcoal))] px-4 py-3 flex items-center gap-3">
        {/* Traffic lights */}
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        {/* URL bar */}
        <div className="flex-1 bg-black/30 rounded-md px-3 py-1.5 text-xs text-white/50 truncate font-mono">
          {displayUrl}
        </div>
      </div>

      {/* Screenshot area */}
      <div className="relative aspect-video bg-muted">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Capturing screenshot…</p>
            </div>
          </div>
        ) : screenshotUrl ? (
          <img
            src={screenshotUrl}
            alt="Website screenshot"
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-xs text-muted-foreground">No preview available</p>
          </div>
        )}
      </div>
    </div>
  );
}
