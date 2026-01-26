import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar as CalendarIcon, Loader2, ExternalLink } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { SpeakingEventModal } from '@/components/speaking/SpeakingEventModal';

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
  const [selectedEvent, setSelectedEvent] = useState<SpeakingEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openEventModal = (event: SpeakingEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const closeEventModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from('speaking_events')
      .select('id, title, event_name, event_date, location, description, image_url, registration_url')
      .eq('is_published', true)
      .gte('event_date', today) // Only fetch events today or in the future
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
    <section className="section-padding bg-card/30">
      <div className="section-container">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
            <div>
              <span className="editorial-subtitle mb-6 block">Speaking</span>
              <h2 className="text-headline font-heading font-bold text-foreground">
                Upcoming Events
              </h2>
            </div>
            <Link
              to="/speaking"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground editorial-link group"
            >
              View All Events
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </AnimatedSection>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">No upcoming events scheduled.</p>
            <Link to="/speaking" className="text-sm font-medium text-foreground editorial-link">
              View past events
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <AnimatedSection key={event.id} delay={index * 150}>
                <div 
                  onClick={() => openEventModal(event)}
                  className="group cursor-pointer grid md:grid-cols-12 gap-6 border-t border-border pt-8"
                >
                  {/* Image */}
                  <div className="md:col-span-5">
                    {event.image_url ? (
                      <div className="relative overflow-hidden aspect-[4/3] bg-muted">
                        <img 
                          src={event.image_url} 
                          alt={event.title} 
                          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700" 
                        />
                      </div>
                    ) : (
                      <ImagePlaceholder
                        label="Event Photo"
                        aspectRatio="video"
                        className="border-0"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="flex flex-wrap gap-4 mb-4">
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                        <CalendarIcon className="w-3 h-3" />
                        {formatDate(event.event_date)}
                      </span>
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {event.location}
                      </span>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                      {event.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{event.event_name}</p>
                    
                    {event.description && (
                      <p className="text-sm text-muted-foreground mb-6 line-clamp-2 editorial-spacing">
                        {event.description}
                      </p>
                    )}
                    
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent transition-colors duration-300">
                      View Details
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}

        {/* Event Detail Modal */}
        <SpeakingEventModal 
          event={selectedEvent}
          isOpen={isModalOpen}
          onClose={closeEventModal}
        />
      </div>
    </section>
  );
}