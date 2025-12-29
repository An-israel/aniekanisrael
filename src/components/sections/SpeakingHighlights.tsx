import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

const upcomingEvents = [
  {
    id: 1,
    title: 'Mindset Mastery Webinar',
    date: 'January 15, 2025',
    location: 'Online',
    description: 'A deep dive into building an unshakeable mindset for success.',
  },
  {
    id: 2,
    title: 'Youth Empowerment Summit',
    date: 'February 20, 2025',
    location: 'Lagos, Nigeria',
    description: 'Speaking on "Building Profitable Skills in the Digital Age".',
  },
];

export function SpeakingHighlights() {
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

        <div className="grid lg:grid-cols-2 gap-8">
          {upcomingEvents.map((event, index) => (
            <AnimatedSection key={event.id} delay={index * 150}>
              <div className="group flex flex-col md:flex-row gap-6 bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl">
                {/* Image */}
                <div className="md:w-1/3 flex-shrink-0">
                  <ImagePlaceholder
                    label="Event Photo"
                    aspectRatio="square"
                    className="w-full"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-3 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <CalendarIcon className="w-3 h-3" />
                      {event.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {event.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {event.description}
                  </p>
                  <button className="btn-accent self-start text-sm py-2 px-4">
                    Register Now
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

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
