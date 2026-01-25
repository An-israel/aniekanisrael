import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Target, Heart, Zap } from 'lucide-react';
import { useSiteImage } from '@/hooks/useSiteImage';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';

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
  
  const content = useSiteContentBatch(
    ['about_page_subtitle', 'about_page_title', 'about_page_intro'],
    {
      about_page_subtitle: 'My Story',
      about_page_title: 'The Journey',
      about_page_intro: 'I know what it feels like to want more — and not know the next step...',
    }
  );

  // Split the intro into paragraphs for proper formatting
  const introParagraphs = content.about_page_intro.split('\n\n').filter(p => p.trim());

  return (
    <Layout>
      <PageTransition>
        {/* Hero */}
        <section className="pt-32 pb-20">
          <div className="section-container">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <AnimatedSection>
                <div className="sticky top-32">
                  <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                    {content.about_page_subtitle}
                  </span>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-8 leading-tight">
                    {content.about_page_title}
                  </h1>
                  
                  <div className="space-y-6 text-muted-foreground leading-relaxed">
                    {introParagraphs.slice(0, 3).map((paragraph, index) => (
                      <p key={index} className="text-lg">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-10 p-6 border-l-4 border-primary bg-primary/5">
                    <p className="text-xl font-heading font-semibold text-foreground">
                      "Massive Thoughts, Massive Action"
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">
                      Dream big, then back it up with relentless execution.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
              
              <AnimatedSection animation="slide-left" delay={200}>
                <div className="space-y-8">
                  {aboutMainImage?.image_url ? (
                    <div className="relative">
                      <div className="absolute -inset-4 border border-primary/20 -z-10" />
                      <img
                        src={aboutMainImage.image_url}
                        alt={aboutMainImage.alt_text || 'Aniekan Israel'}
                        className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                      />
                    </div>
                  ) : (
                    <ImagePlaceholder label="Upload Your Full Story Photo" aspectRatio="portrait" />
                  )}
                  
                  {/* Additional paragraphs */}
                  <div className="space-y-6 text-muted-foreground leading-relaxed">
                    {introParagraphs.slice(3).map((paragraph, index) => (
                      <p key={index}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-card border-y border-border">
          <div className="section-container">
            <AnimatedSection>
              <SectionHeader 
                title="Core Values" 
                description="The principles that guide everything I do." 
              />
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {values.map((value, i) => (
                <AnimatedSection key={value.title} delay={i * 100}>
                  <div className="group text-center p-10 border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 bg-background">
                    <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-primary/20 group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24">
          <div className="section-container">
            <AnimatedSection>
              <SectionHeader 
                title="The Journey" 
                description="Key milestones in my growth story." 
              />
            </AnimatedSection>
            <div className="max-w-3xl mx-auto mt-16">
              {milestones.map((m, i) => (
                <AnimatedSection key={m.year} delay={i * 100}>
                  <div className="flex gap-8 items-start group pb-12 last:pb-0 relative">
                    {/* Timeline line */}
                    <div className="absolute left-8 top-16 bottom-0 w-px bg-border group-last:hidden" />
                    
                    <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center border-2 border-primary text-primary font-heading font-bold text-lg bg-background relative z-10 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {m.year.slice(-2)}
                    </div>
                    <div className="pt-3">
                      <h3 className="font-heading font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                        {m.title}
                      </h3>
                      <p className="text-muted-foreground">{m.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </PageTransition>
    </Layout>
  );
};

export default About;
