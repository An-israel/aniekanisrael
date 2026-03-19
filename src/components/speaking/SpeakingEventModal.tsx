import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Badge } from '@/components/ui/badge';
import { X, MapPin, Calendar, ExternalLink, Share2, Copy, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';

interface SpeakingEvent {
  id: string;
  title: string;
  event_name: string;
  location: string;
  event_date: string;
  description: string | null;
  image_url: string | null;
  registration_url: string | null;
}

interface SpeakingEventModalProps {
  event: SpeakingEvent | null;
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
      {copied ? 'Link Copied!' : 'Share This Event'}
    </button>
  );
}

export function SpeakingEventModal({ event, isOpen, onClose }: SpeakingEventModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [event?.id, isOpen]);

  if (!event) return null;

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'EEEE, MMMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const isUpcoming = event.event_date >= today;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        ref={scrollRef}
        className="max-w-3xl max-h-[95vh] overflow-y-auto bg-background border-border p-0"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed right-4 top-4 z-50 p-2 rounded-full bg-background/90 hover:bg-muted transition-colors shadow-lg border border-border"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full">
          {/* Event Image */}
          {event.image_url ? (
            <div className="aspect-video overflow-hidden">
              <img 
                src={event.image_url} 
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-video">
              <ImagePlaceholder label="Event Photo" aspectRatio="video" className="h-full rounded-none" />
            </div>
          )}

          {/* Header Section */}
          <div className="px-6 py-6 border-b border-border">
            <DialogHeader className="text-left">
              <div className="flex items-center gap-3 mb-4">
                <Badge className={isUpcoming ? "bg-primary/10 text-primary hover:bg-primary/20" : "bg-muted text-muted-foreground"}>
                  {isUpcoming ? 'Upcoming' : 'Past Event'}
                </Badge>
              </div>
              <DialogTitle className="text-2xl lg:text-3xl font-heading font-bold text-foreground">
                {event.title}
              </DialogTitle>
              <DialogDescription className="text-primary mt-2 text-base">
                {event.event_name}
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Event Details */}
          <div className="px-6 py-6 border-b border-border bg-muted/30">
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-primary/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Date</h4>
                  <p className="text-foreground font-medium">{formatDate(event.event_date)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Location</h4>
                  <p className="text-foreground font-medium">{event.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          {event.description && (
            <div className="px-6 py-6 border-b border-border">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">About This Event</h4>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>
          )}

          {/* CTA Footer */}
          <div className="px-6 py-6 bg-background space-y-4">
            <ShareButton title={event.title} text={`Check out "${event.title}" at ${event.event_name}`} />
            {isUpcoming && event.registration_url ? (
              <a
                href={event.registration_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                Register for This Event <ExternalLink className="w-4 h-4" />
              </a>
            ) : isUpcoming ? (
              <div className="text-center text-muted-foreground">
                Registration details coming soon
              </div>
            ) : (
              <div className="text-center">
                <p className="text-muted-foreground mb-4">This event has already taken place.</p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border font-medium hover:bg-muted transition-colors"
                >
                  Invite Me to Speak
                </a>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
