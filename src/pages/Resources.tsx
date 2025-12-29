import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Download, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

const freeResources = [
  { title: 'Mindset Framework Guide', desc: 'A step-by-step framework for building an unshakeable mindset.', type: 'PDF Guide' },
  { title: 'Goal Setting Template', desc: 'Plan your goals with this action-oriented template.', type: 'Template' },
  { title: 'Brand Clarity Workbook', desc: 'Exercises to clarify your personal brand message.', type: 'Workbook' },
];

const premiumResources = [
  { title: 'Mindset Mastery Course', desc: 'Complete audio course on building mental resilience.', price: '₦15,000' },
  { title: 'Brand Building Blueprint', desc: 'Step-by-step guide to building a profitable personal brand.', price: '₦10,000' },
  { title: 'Skill Monetization Guide', desc: 'Turn your skills into income streams.', price: '₦8,000' },
];

const Resources = () => {
  const [tab, setTab] = useState<'free' | 'premium'>('free');

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader subtitle="Resources" title="Level Up Your Game" description="Free and premium resources to help you master mindset, skills, and strategy." />
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="flex justify-center gap-2 mb-12">
              <button onClick={() => setTab('free')} className={cn('px-6 py-2 rounded-full font-medium transition-all', tab === 'free' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                Free Resources
              </button>
              <button onClick={() => setTab('premium')} className={cn('px-6 py-2 rounded-full font-medium transition-all', tab === 'premium' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground')}>
                Premium Resources
              </button>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(tab === 'free' ? freeResources : premiumResources).map((r, i) => (
              <AnimatedSection key={r.title} delay={i * 50}>
                <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    {tab === 'free' ? <Download className="w-6 h-6 text-primary" /> : <Lock className="w-6 h-6 text-accent" />}
                  </div>
                  <span className="text-xs bg-muted px-2 py-1 rounded-full">{tab === 'free' ? (r as typeof freeResources[0]).type : (r as typeof premiumResources[0]).price}</span>
                  <h3 className="text-lg font-heading font-bold mt-3 mb-2">{r.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{r.desc}</p>
                  <button className={tab === 'free' ? 'btn-outline text-sm py-2 px-4' : 'btn-accent text-sm py-2 px-4'}>
                    {tab === 'free' ? 'Download Free' : 'Get Access'}
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
