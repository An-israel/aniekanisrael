import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';

const featuredProjects = [
  {
    id: 1,
    title: 'Brand Identity Design',
    category: 'Brand Identity',
    description: 'Complete visual identity system for a tech startup.',
  },
  {
    id: 2,
    title: 'Social Media Campaign',
    category: 'Social Media',
    description: 'Engaging content series that drove 300% engagement increase.',
  },
  {
    id: 3,
    title: 'Logo & Visual System',
    category: 'Brand Identity',
    description: 'Modern logo design with comprehensive brand guidelines.',
  },
];

export function FeaturedWork() {
  return (
    <section className="section-padding bg-card">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            subtitle="Portfolio"
            title="Featured Work"
            description="A glimpse into projects that showcase my design expertise and creative vision."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 100}>
              <div className="group relative bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <ImagePlaceholder
                    label={`Add ${project.title} Image`}
                    aspectRatio="video"
                    className="rounded-none border-0"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ExternalLink className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-foreground mt-3 mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={400}>
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="btn-outline inline-flex items-center gap-2 group"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
