import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { MapPin, Calendar, Loader2, ExternalLink } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';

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

  const upcomingEvents = events.filter(e => e.is_upcoming);
  const pastEvents = events.filter(e => !e.is_upcoming);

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
          <div className="section-container flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader subtitle="Speaking" title="Speaking & Events" description="I've spoken at schools, conferences, and webinars across Nigeria, helping young people discover their potential." />
          </AnimatedSection>

          {/* Upcoming */}
          {upcomingEvents.length > 0 && (
            <div className="mb-16">
              <h3 className="text-2xl font-heading font-bold mb-8 text-center">Upcoming Events</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {upcomingEvents.map((e, i) => (
                  <AnimatedSection key={e.id} delay={i * 100}>
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl overflow-hidden hover:shadow-lg transition-all">
                      {/* Event Image */}
                      {e.image_url ? (
                        <div className="aspect-video">
                          <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="aspect-video">
                          <ImagePlaceholder label="Event Photo" aspectRatio="video" className="h-full rounded-none" />
                        </div>
                      )}
                      
                      <div className="p-6">
                        <div className="flex gap-2 text-sm text-muted-foreground mb-2">
                          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{formatDate(e.event_date)}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{e.location}</span>
                        </div>
                        <h4 className="text-xl font-heading font-bold mb-1">{e.title}</h4>
                        <p className="text-sm text-muted-foreground mb-1">{e.event_name}</p>
                        {e.description && <p className="text-muted-foreground text-sm mb-4">{e.description}</p>}
                        {e.registration_url ? (
                          <a 
                            href={e.registration_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn-accent text-sm py-2 px-4 inline-flex items-center gap-2"
                          >
                            Register Now <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <button className="btn-accent text-sm py-2 px-4">Register Now</button>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}

          {/* Past */}
          {pastEvents.length > 0 && (
            <>
              <h3 className="text-2xl font-heading font-bold mb-8 text-center">Past Events</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pastEvents.map((e, i) => (
                  <AnimatedSection key={e.id} delay={i * 50}>
                    <div className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-all hover:-translate-y-1">
                      <div className="aspect-video rounded-lg overflow-hidden mb-4">
                        {e.image_url ? (
                          <img src={e.image_url} alt={e.title} className="w-full h-full object-cover" />
                        ) : (
                          <ImagePlaceholder label="Event Photo" aspectRatio="video" className="h-full" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">{formatDate(e.event_date)} • {e.location}</p>
                      <h4 className="font-heading font-bold text-sm mb-1">{e.title}</h4>
                      <p className="text-xs text-primary">{e.event_name}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </>
          )}

          {events.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No speaking events yet. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Speaking;
