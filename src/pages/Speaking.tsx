import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { MapPin, Calendar } from 'lucide-react';

const pastEvents = [
  { id: 1, title: 'Youth Empowerment Summit', date: 'Sept 2024', location: 'University of Lagos', topic: 'Building Profitable Skills' },
  { id: 2, title: 'Mindset Masterclass Webinar', date: 'Aug 2024', location: 'Online', topic: 'Breaking Mental Barriers' },
  { id: 3, title: 'Tech Conference Keynote', date: 'July 2024', location: 'Abuja', topic: 'Creativity in the Digital Age' },
  { id: 4, title: 'High School Workshop', date: 'June 2024', location: 'Port Harcourt', topic: 'Finding Your Purpose Early' },
];

const upcomingEvents = [
  { id: 1, title: 'Mindset Mastery Webinar', date: 'Jan 15, 2025', location: 'Online', desc: 'Deep dive into building an unshakeable mindset.' },
  { id: 2, title: 'Brand Building Workshop', date: 'Feb 20, 2025', location: 'Lagos', desc: 'Learn to build a personal brand that attracts opportunities.' },
];

const Speaking = () => (
  <Layout>
    <section className="pt-32 pb-16">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader subtitle="Speaking" title="Speaking & Events" description="I've spoken at schools, conferences, and webinars across Nigeria, helping young people discover their potential." />
        </AnimatedSection>

        {/* Upcoming */}
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-bold mb-8 text-center">Upcoming Events</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents.map((e, i) => (
              <AnimatedSection key={e.id} delay={i * 100}>
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 hover:shadow-lg transition-all">
                  <div className="flex gap-2 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{e.date}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{e.location}</span>
                  </div>
                  <h4 className="text-xl font-heading font-bold mb-2">{e.title}</h4>
                  <p className="text-muted-foreground text-sm mb-4">{e.desc}</p>
                  <button className="btn-accent text-sm py-2 px-4">Register Now</button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Past */}
        <h3 className="text-2xl font-heading font-bold mb-8 text-center">Past Events</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pastEvents.map((e, i) => (
            <AnimatedSection key={e.id} delay={i * 50}>
              <div className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-all hover:-translate-y-1">
                <ImagePlaceholder label="Event Photo" aspectRatio="video" className="mb-4" />
                <p className="text-xs text-muted-foreground mb-1">{e.date} • {e.location}</p>
                <h4 className="font-heading font-bold text-sm mb-1">{e.title}</h4>
                <p className="text-xs text-primary">{e.topic}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Speaking;
