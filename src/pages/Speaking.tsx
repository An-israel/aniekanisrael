import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { MapPin, Calendar, Loader2, ExternalLink, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';
import { SpeakingEventModal } from '@/components/speaking/SpeakingEventModal';

interface SpeakingEvent {
  id: string;
  title: string;
  event_name: string;
  location: string;
  event_date: string;
  description: string | null;
  image_url: string | null;
  is_upcoming: boolean | null;
  registration_url: string | null;
  is_published: boolean | null;
}

const Speaking = () => {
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

  const content = useSiteContentBatch(
    ['speaking_subtitle', 'speaking_title', 'speaking_description'],
    {
      speaking_subtitle: 'Speaking',
      speaking_title: 'Speaking & Events',
      speaking_description: 'I\'ve spoken at schools, conferences, and webinars across Nigeria, helping young people discover their potential.',
    }
  );

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('speaking_events')
      .select('*')
      .eq('is_published', true)
      .order('event_date', { ascending: false });

    if (!error && data) {
      setEvents(data);
    }
    setIsLoading(false);
  };

  // Auto-detect upcoming vs past based on event_date
  const today = new Date().toISOString().split('T')[0];
  const upcomingEvents = events.filter(e => e.event_date >= today);
  const pastEvents = events.filter(e => e.event_date < today);

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM d, yyyy');
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-32 pb-16">
          <div className="section-container flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageTransition>
        <section className="pt-32 pb-24">
          <div className="section-container">
            <AnimatedSection>
              <div className="max-w-3xl mx-auto text-center mb-20">
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  {content.speaking_subtitle}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
                  {content.speaking_title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {content.speaking_description}
                </p>
              </div>
            </AnimatedSection>

            {/* Upcoming Events */}
            {upcomingEvents.length > 0 && (
              <div className="mb-24">
                <AnimatedSection>
                  <h2 className="text-sm uppercase tracking-[0.2em] text-primary font-medium mb-10 text-center">
                    Upcoming Events
                  </h2>
                </AnimatedSection>
                <div className="grid md:grid-cols-2 gap-8">
                  {upcomingEvents.map((e, i) => (
                    <AnimatedSection key={e.id} delay={i * 100}>
                      <div 
                        onClick={() => openEventModal(e)}
                        className="group cursor-pointer border border-primary/30 bg-primary/5 overflow-hidden hover:border-primary transition-all duration-500"
                      >
                        {e.image_url ? (
                          <div className="aspect-video overflow-hidden">
                            <img 
                              src={e.image_url} 
                              alt={e.title} 
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                            />
                          </div>
                        ) : (
                          <div className="aspect-video">
                            <ImagePlaceholder label="Event Photo" aspectRatio="video" className="h-full rounded-none" />
                          </div>
                        )}
                        
                        <div className="p-8">
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                            <span className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-primary" />
                              {formatDate(e.event_date)}
                            </span>
                            <span className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-primary" />
                              {e.location}
                            </span>
                          </div>
                          <h3 className="text-2xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">{e.title}</h3>
                          <p className="text-sm text-primary mb-3">{e.event_name}</p>
                          {e.description && (
                            <p className="text-muted-foreground mb-6 line-clamp-2">{e.description}</p>
                          )}
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            View Details <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            )}

            {/* Past Events */}
            {pastEvents.length > 0 && (
              <>
                <AnimatedSection>
                  <h2 className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-medium mb-10 text-center">
                    Past Events
                  </h2>
                </AnimatedSection>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {pastEvents.map((e, i) => (
                    <AnimatedSection key={e.id} delay={i * 50}>
                      <div 
                        onClick={() => openEventModal(e)}
                        className="group cursor-pointer"
                      >
                        <div className="aspect-video overflow-hidden mb-4">
                          {e.image_url ? (
                            <img 
                              src={e.image_url} 
                              alt={e.title} 
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                            />
                          ) : (
                            <ImagePlaceholder label="Event Photo" aspectRatio="video" className="h-full" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {formatDate(e.event_date)} • {e.location}
                        </p>
                        <h4 className="font-heading font-bold mb-1 group-hover:text-primary transition-colors">
                          {e.title}
                        </h4>
                        <p className="text-xs text-primary">{e.event_name}</p>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </>
            )}

            {events.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No speaking events yet. Check back soon!</p>
              </div>
            )}
          </div>
        </section>

        {/* Event Detail Modal */}
        <SpeakingEventModal 
          event={selectedEvent} 
          isOpen={isModalOpen} 
          onClose={closeEventModal} 
        />
      </PageTransition>
    </Layout>
  );
};

export default Speaking;
