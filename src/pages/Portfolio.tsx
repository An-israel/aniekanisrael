import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { cn } from '@/lib/utils';

const categories = ['All', 'Brand Identity', 'Social Media', 'Print', 'Illustrations'];
const projects = [
  { id: 1, title: 'Tech Startup Brand Identity', category: 'Brand Identity', desc: 'Complete visual identity for a Lagos-based fintech.' },
  { id: 2, title: 'Social Media Campaign', category: 'Social Media', desc: 'Content series driving 300% engagement.' },
  { id: 3, title: 'Logo & Visual System', category: 'Brand Identity', desc: 'Modern logo with brand guidelines.' },
  { id: 4, title: 'Product Launch Graphics', category: 'Social Media', desc: 'Launch campaign for e-commerce brand.' },
  { id: 5, title: 'Event Branding', category: 'Print', desc: 'Complete event branding package.' },
  { id: 6, title: 'Character Illustrations', category: 'Illustrations', desc: 'Custom illustrations for mobile app.' },
  { id: 7, title: 'Restaurant Rebrand', category: 'Brand Identity', desc: 'Full rebrand for Nigerian restaurant.' },
  { id: 8, title: 'Instagram Templates', category: 'Social Media', desc: 'Reusable content templates.' },
  { id: 9, title: 'Magazine Layout', category: 'Print', desc: 'Editorial design for lifestyle magazine.' },
];

const Portfolio = () => {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader subtitle="Portfolio" title="My Design Work" description="A showcase of projects that reflect my creative vision and expertise." />
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActive(cat)} className={cn('px-4 py-2 rounded-full text-sm font-medium transition-all', active === cat ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80')}>
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 50}>
                <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <ImagePlaceholder label={`Add ${p.title} Image`} aspectRatio="video" className="rounded-none border-0" />
                  <div className="p-5">
                    <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">{p.category}</span>
                    <h3 className="text-lg font-heading font-bold mt-3 mb-1 group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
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

export default Portfolio;
