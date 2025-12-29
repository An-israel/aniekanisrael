import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { PortfolioDetailModal } from '@/components/portfolio/PortfolioDetailModal';
import { cn } from '@/lib/utils';
import { Eye } from 'lucide-react';

const categories = ['All', 'Brand Identity', 'Social Media', 'Print', 'Illustrations'];

const projects = [
  { 
    id: 1, 
    title: 'Tech Startup Brand Identity', 
    category: 'Brand Identity', 
    desc: 'Complete visual identity for a Lagos-based fintech.',
    fullDescription: 'A comprehensive brand identity project for an innovative Lagos-based fintech startup. The project included strategic brand positioning, visual identity development, and a complete design system to ensure consistency across all touchpoints.',
    client: 'FinTech Lagos',
    year: '2024',
    services: ['Brand Strategy', 'Logo Design', 'Visual Identity', 'Brand Guidelines'],
    assets: [
      { label: 'Primary Logo', aspectRatio: 'video' as const },
      { label: 'Logo Variations', aspectRatio: 'square' as const },
      { label: 'Color Palette', aspectRatio: 'video' as const },
      { label: 'Typography System', aspectRatio: 'video' as const },
      { label: 'Business Cards', aspectRatio: 'video' as const },
      { label: 'Brand Guidelines PDF', aspectRatio: 'portrait' as const },
    ]
  },
  { 
    id: 2, 
    title: 'Social Media Campaign', 
    category: 'Social Media', 
    desc: 'Content series driving 300% engagement.',
    fullDescription: 'A high-impact social media campaign designed to increase brand awareness and drive engagement. The campaign included a series of visually compelling posts, stories, and reels that resonated with the target audience.',
    client: 'Fashion Brand NG',
    year: '2024',
    services: ['Content Strategy', 'Graphic Design', 'Social Media Design'],
    assets: [
      { label: 'Instagram Feed Posts', aspectRatio: 'square' as const },
      { label: 'Story Templates', aspectRatio: 'portrait' as const },
      { label: 'Carousel Posts', aspectRatio: 'square' as const },
      { label: 'Highlight Covers', aspectRatio: 'square' as const },
    ]
  },
  { 
    id: 3, 
    title: 'Logo & Visual System', 
    category: 'Brand Identity', 
    desc: 'Modern logo with brand guidelines.',
    fullDescription: 'A modern and versatile logo design project with a comprehensive visual system. The design reflects innovation while maintaining accessibility and memorability.',
    client: 'Tech Solutions Co',
    year: '2024',
    services: ['Logo Design', 'Visual System', 'Brand Guidelines'],
    assets: [
      { label: 'Primary Logo', aspectRatio: 'square' as const },
      { label: 'Logo Mark', aspectRatio: 'square' as const },
      { label: 'Color System', aspectRatio: 'video' as const },
      { label: 'Pattern Library', aspectRatio: 'video' as const },
    ]
  },
  { 
    id: 4, 
    title: 'Product Launch Graphics', 
    category: 'Social Media', 
    desc: 'Launch campaign for e-commerce brand.',
    fullDescription: 'Eye-catching graphics for a product launch campaign that generated significant buzz and drove sales. The campaign spanned multiple platforms with cohesive visual storytelling.',
    client: 'E-Commerce NG',
    year: '2024',
    services: ['Campaign Design', 'Product Photography Direction', 'Social Media Assets'],
    assets: [
      { label: 'Launch Announcement', aspectRatio: 'video' as const },
      { label: 'Product Showcases', aspectRatio: 'square' as const },
      { label: 'Promotional Banners', aspectRatio: 'video' as const },
    ]
  },
  { 
    id: 5, 
    title: 'Event Branding', 
    category: 'Print', 
    desc: 'Complete event branding package.',
    fullDescription: 'A full event branding package including signage, banners, programs, and promotional materials. The design created a cohesive and memorable event experience.',
    client: 'Youth Summit 2024',
    year: '2024',
    services: ['Event Branding', 'Print Design', 'Signage Design'],
    assets: [
      { label: 'Event Logo', aspectRatio: 'square' as const },
      { label: 'Banner Designs', aspectRatio: 'video' as const },
      { label: 'Program Booklet', aspectRatio: 'portrait' as const },
      { label: 'ID Badges', aspectRatio: 'portrait' as const },
      { label: 'Stage Backdrop', aspectRatio: 'video' as const },
    ]
  },
  { 
    id: 6, 
    title: 'Character Illustrations', 
    category: 'Illustrations', 
    desc: 'Custom illustrations for mobile app.',
    fullDescription: 'A series of custom character illustrations for a mobile application, designed to add personality and engagement to the user experience.',
    client: 'EdTech Startup',
    year: '2024',
    services: ['Character Design', 'Illustration', 'Digital Art'],
    assets: [
      { label: 'Main Characters', aspectRatio: 'square' as const },
      { label: 'Expression Sheets', aspectRatio: 'video' as const },
      { label: 'Scene Illustrations', aspectRatio: 'video' as const },
      { label: 'Icon Set', aspectRatio: 'square' as const },
    ]
  },
  { 
    id: 7, 
    title: 'Restaurant Rebrand', 
    category: 'Brand Identity', 
    desc: 'Full rebrand for Nigerian restaurant.',
    fullDescription: 'A complete rebrand for an established Nigerian restaurant, modernizing their visual identity while honoring their heritage and culinary tradition.',
    client: 'Mama\'s Kitchen',
    year: '2023',
    services: ['Brand Strategy', 'Logo Redesign', 'Menu Design', 'Packaging'],
    assets: [
      { label: 'New Logo', aspectRatio: 'square' as const },
      { label: 'Menu Design', aspectRatio: 'portrait' as const },
      { label: 'Packaging', aspectRatio: 'video' as const },
      { label: 'Signage', aspectRatio: 'video' as const },
    ]
  },
  { 
    id: 8, 
    title: 'Instagram Templates', 
    category: 'Social Media', 
    desc: 'Reusable content templates.',
    fullDescription: 'A collection of customizable Instagram templates designed for consistent, professional social media presence. Easy to edit and adapt for various content types.',
    client: 'Personal Brand Client',
    year: '2024',
    services: ['Template Design', 'Social Media Strategy'],
    assets: [
      { label: 'Quote Templates', aspectRatio: 'square' as const },
      { label: 'Carousel Templates', aspectRatio: 'square' as const },
      { label: 'Story Templates', aspectRatio: 'portrait' as const },
    ]
  },
  { 
    id: 9, 
    title: 'Magazine Layout', 
    category: 'Print', 
    desc: 'Editorial design for lifestyle magazine.',
    fullDescription: 'Editorial design for a lifestyle magazine featuring clean layouts, thoughtful typography, and engaging visual hierarchy throughout multiple spreads.',
    client: 'Lifestyle Magazine NG',
    year: '2023',
    services: ['Editorial Design', 'Layout Design', 'Typography'],
    assets: [
      { label: 'Cover Design', aspectRatio: 'portrait' as const },
      { label: 'Feature Spread', aspectRatio: 'video' as const },
      { label: 'Article Layouts', aspectRatio: 'video' as const },
      { label: 'Back Cover', aspectRatio: 'portrait' as const },
    ]
  },
];

const Portfolio = () => {
  const [active, setActive] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  const openProject = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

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
                <div 
                  onClick={() => openProject(p)}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <ImagePlaceholder label={`Add ${p.title} Image`} aspectRatio="video" className="rounded-none border-0" />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-primary-foreground text-center">
                        <Eye className="w-8 h-8 mx-auto mb-2" />
                        <span className="text-sm font-medium">View Project</span>
                      </div>
                    </div>
                  </div>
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

      {/* Project Detail Modal */}
      <PortfolioDetailModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </Layout>
  );
};

export default Portfolio;
