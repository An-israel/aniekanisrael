import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Award, Users, Mic, Heart, Target, Zap } from 'lucide-react';
import { useSiteImage } from '@/hooks/useSiteImage';

const milestones = [
  { year: '2019', title: 'Started Design Journey', description: 'Began learning graphic design with just a laptop and passion.' },
  { year: '2021', title: 'First Speaking Engagement', description: 'Spoke at my first youth conference on personal development.' },
  { year: '2023', title: 'Launched Coaching Practice', description: 'Started helping young Nigerians transform their mindset.' },
  { year: '2024', title: '20+ Speaking Events', description: 'Reached thousands of young people across Nigeria.' },
];

const values = [
  { icon: Target, title: 'Massive Action', description: 'Dreams without action are just wishes. I believe in relentless execution.' },
  { icon: Heart, title: 'Authenticity', description: 'Being real beats being perfect. I show up as my true self.' },
  { icon: Zap, title: 'Excellence', description: 'Good enough is never enough. I pursue mastery in everything.' },
];

const About = () => {
  const { image: aboutMainImage } = useSiteImage('about-main');

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <SectionHeader subtitle="About Me" title="Who Is Aniekan Israel?" align="left" className="mb-6" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a Nigerian creative professional on a mission to help young people break free from mediocrity. Born and raised in Nigeria, I understand the unique challenges our generation faces—and I've made it my life's work to provide solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My journey started with a borrowed laptop and a dream. Through years of learning, failing, and growing, I discovered that <strong className="text-foreground">mindset is the foundation of all success</strong>. Today, I combine design, coaching, and speaking to impact lives.
              </p>
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-r-lg mt-6">
                <p className="text-primary font-semibold text-lg">"Massive Thoughts, Massive Action"</p>
                <p className="text-muted-foreground text-sm mt-1">Dream big, then back it up with relentless execution.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="slide-left" delay={200}>
              {aboutMainImage?.image_url ? (
                <img
                  src={aboutMainImage.image_url}
                  alt={aboutMainImage.alt_text || 'Aniekan Israel'}
                  className="w-full rounded-2xl shadow-xl object-cover aspect-square"
                />
              ) : (
                <ImagePlaceholder label="Upload Your Full Story Photo" aspectRatio="square" />
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-card">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader title="My Core Values" description="The principles that guide everything I do." />
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 100}>
                <div className="text-center p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2">
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader title="My Journey" description="Key milestones in my growth story." />
          </AnimatedSection>
          <div className="max-w-2xl mx-auto space-y-8">
            {milestones.map((m, i) => (
              <AnimatedSection key={m.year} delay={i * 100}>
                <div className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">{m.year}</div>
                  <div>
                    <h3 className="font-heading font-bold text-lg">{m.title}</h3>
                    <p className="text-muted-foreground text-sm">{m.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
