import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { SpeakingHighlights } from '@/components/sections/SpeakingHighlights';
import { CTASection } from '@/components/sections/CTASection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <AboutPreview />
      <ServicesSection />
      <FeaturedWork />
      <SpeakingHighlights />
      <CTASection />
    </Layout>
  );
};

export default Index;
