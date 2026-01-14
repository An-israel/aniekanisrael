import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar as CalendarIcon, Loader2, ExternalLink } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';

interface SpeakingEvent {
  id: string;
  title: string;
  event_name: string;
  event_date: string;
  location: string;
  description: string | null;
  image_url: string | null;
  registration_url: string | null;
}

export function SpeakingHighlights() {
  const [events, setEvents] = useState<SpeakingEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('speaking_events')
      .select('id, title, event_name, event_date, location, description, image_url, registration_url')
      .eq('is_published', true)
      .eq('is_upcoming', true)
      .order('event_date', { ascending: true })
      .limit(2);

    if (!error && data) {
      setEvents(data);
    }
    setIsLoading(false);
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="section-container relative z-10">
        <AnimatedSection>
          <SectionHeader
            subtitle="Speaking"
            title="Upcoming Events"
            description="Join me at these upcoming sessions where I share insights on mindset, skills, and success."
          />
        </AnimatedSection>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No upcoming events scheduled. Check back soon!</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <AnimatedSection key={event.id} delay={index * 150}>
                <div className="group flex flex-col md:flex-row gap-6 bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl">
                  {/* Image */}
                  <div className="md:w-1/3 flex-shrink-0">
                    {event.image_url ? (
                      <div className="aspect-square rounded-xl overflow-hidden">
                        <img src={event.image_url} alt={event.title} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <ImagePlaceholder
                        label="Event Photo"
                        aspectRatio="square"
                        className="w-full"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-3 mb-3">
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <CalendarIcon className="w-3 h-3" />
                        {formatDate(event.event_date)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </span>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-1">{event.event_name}</p>
                    {event.description && (
                      <p className="text-sm text-muted-foreground mb-4">
                        {event.description}
                      </p>
                    )}
                    {event.registration_url ? (
                      <a 
                        href={event.registration_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-accent self-start text-sm py-2 px-4 inline-flex items-center gap-2"
                      >
                        Register Now <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <button className="btn-accent self-start text-sm py-2 px-4">
                        Register Now
                      </button>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}

        <AnimatedSection delay={400}>
          <div className="text-center mt-12">
            <Link
              to="/speaking"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors group"
            >
              See All Speaking Events
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
