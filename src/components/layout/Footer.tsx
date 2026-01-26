import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Mail } from 'lucide-react';
import { useSiteContentBatch, useSiteContent } from '@/hooks/useSiteContent';

const quickLinks = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Speaking', path: '/speaking' },
  { label: 'Contact', path: '/contact' },
];

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

export function Footer() {
  const siteLocation = useSiteContent('site_location', 'Enugu, Nigeria');
  const content = useSiteContentBatch(
    ['footer_tagline', 'footer_quote', 'footer_copyright', 'footer_motto'],
    {
      footer_tagline: 'Helping ambitious individuals transform their mindset and build lives of purpose.',
      footer_quote: 'Built with purpose. Designed for impact.',
      footer_copyright: `© ${new Date().getFullYear()} Aniekan Israel`,
      footer_motto: 'Massive Thoughts. Massive Action.'
    }
  );

  return (
    <footer className="bg-background border-t border-border">
      <div className="section-container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="text-2xl font-heading font-bold text-foreground tracking-tight inline-block">
              ANIEKAN<span className="text-accent">.</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm editorial-spacing">
              {content.footer_tagline}
            </p>
            
            {/* Social links - minimal */}
            <div className="flex gap-4 pt-4">
              <a href="https://www.instagram.com/creativeeazy/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com/creativeeazy_" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                <TikTokIcon />
              </a>
              <a href="https://www.linkedin.com/in/aniekan-israel/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com/creativeeazy" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="mailto:aniekaneazy@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Navigation</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-foreground hover:text-accent transition-colors duration-300 w-fit editorial-link"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Contact</h4>
            <div className="space-y-3 text-sm">
              <p className="text-foreground">aniekaneazy@gmail.com</p>
              <p className="text-muted-foreground">{siteLocation}</p>
            </div>
            <p className="text-sm text-muted-foreground italic mt-8">
              "{content.footer_quote}"
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground tracking-wide">
            {content.footer_copyright}
          </p>
          <p className="text-xs text-muted-foreground tracking-widest uppercase">
            {content.footer_motto}
          </p>
        </div>
      </div>
    </footer>
  );
}