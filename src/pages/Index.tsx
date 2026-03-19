import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { TrustedBy } from '@/components/sections/TrustedBy';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { WebProjectsSection } from '@/components/sections/WebProjectsSection';
import { SpeakingHighlights } from '@/components/sections/SpeakingHighlights';
import { CTASection } from '@/components/sections/CTASection';
import { PageTransition } from '@/components/layout/PageTransition';

const Index = () => {
  return (
    <Layout>
      <PageTransition>
        <HeroSection />
        <TrustedBy />
        <AboutPreview />
        <ServicesSection />
        <FeaturedWork />
        <WebProjectsSection />
        <SpeakingHighlights />
        <CTASection />
      </PageTransition>
    </Layout>
  );
};

export default Index;
