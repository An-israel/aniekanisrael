import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { User, Phone, Compass, Headphones, BookOpen, Users } from 'lucide-react';

const offerings = [
  { icon: User, title: 'One-on-One Coaching', desc: 'Personalized 60-min sessions to break through mental barriers and create action plans.', cta: 'Book a Session' },
  { icon: Phone, title: 'Strategic Calls', desc: 'Focused 30-45 min calls for specific challenges—brand, skills, or fear.', cta: 'Schedule a Call' },
  { icon: Compass, title: 'Brand Strategy Calls', desc: '90-min deep-dive on personal brand positioning, messaging, and content strategy.', cta: 'Book Strategy Call' },
  { icon: Headphones, title: 'Audio Courses', desc: 'On-demand training on mindset mastery and building profitable skills.', cta: 'Browse Courses' },
  { icon: BookOpen, title: 'Ebooks & Guides', desc: 'Practical frameworks for personal growth and skill-building.', cta: 'Download Resources' },
  { icon: Users, title: 'Group Coaching', desc: 'Live webinars and group programs for community-based learning.', cta: 'Join Next Session' },
];

const testimonials = [
  { name: 'Placeholder Name', role: 'Student', quote: '[Client testimonial about transformation and results will go here.]' },
  { name: 'Placeholder Name', role: 'Entrepreneur', quote: '[Client testimonial about coaching impact will go here.]' },
];

const Coaching = () => (
  <Layout>
    <section className="pt-32 pb-16">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader subtitle="Coaching" title="Mindset Coaching Services" description="Transform your mindset, your skills, and your life. Here's how we can work together." />
        </AnimatedSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {offerings.map((o, i) => (
            <AnimatedSection key={o.title} delay={i * 50}>
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">
                <o.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-heading font-bold mb-2">{o.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{o.desc}</p>
                <button className="btn-primary text-sm py-2 px-4">{o.cta}</button>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Testimonials */}
        <AnimatedSection>
          <h3 className="text-2xl font-heading font-bold text-center mb-8">Client Testimonials</h3>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                <div className="flex items-center gap-4 mb-4">
                  <ImagePlaceholder label="Photo" className="w-14 h-14 rounded-full" />
                  <div>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{t.quote}"</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Coaching;
