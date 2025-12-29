import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { Brain, Palette, Mic2, Target } from 'lucide-react';

const services = [
  { icon: Brain, title: 'Mindset Coaching', description: 'Strategic 1:1 coaching to help you break mental barriers, build confidence, and take massive action toward your goals.', ctaText: 'Book a Session', ctaLink: '/coaching' },
  { icon: Palette, title: 'Graphic & Visual Design', description: 'Brand identity design, social media graphics, and visual content that tells your story and attracts your audience.', ctaText: 'View Portfolio', ctaLink: '/portfolio' },
  { icon: Mic2, title: 'Speaking & Webinars', description: 'Engaging talks and workshops on mindset, personal development, and building profitable skills.', ctaText: 'See Events', ctaLink: '/speaking' },
  { icon: Target, title: 'Brand Strategy', description: 'Strategic guidance to position your personal brand, clarify your message, and build an audience that converts.', ctaText: 'Get Started', ctaLink: '/contact' },
];

const Services = () => (
  <Layout>
    <section className="pt-32 pb-16">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader subtitle="Services" title="What I Do" description="I don't fit in one box—and that's my strength. Here's how I serve ambitious young Nigerians." />
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 100}>
              <ServiceCard {...s} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
