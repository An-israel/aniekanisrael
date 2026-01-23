import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube, Mail } from 'lucide-react';
import { useSiteContentBatch } from '@/hooks/useSiteContent';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

export function Footer() {
  const content = useSiteContentBatch(
    ['footer_tagline', 'footer_quote', 'footer_copyright', 'footer_motto'],
    {
      footer_tagline: 'Helping young Nigerians transform their mindset, build profitable skills, and create lives they don\'t need to escape from.',
      footer_quote: 'Built with purpose. Designed for impact.',
      footer_copyright: `© ${new Date().getFullYear()} Aniekan Israel. All Rights Reserved.`,
      footer_motto: 'Massive Thoughts. Massive Action.'
    }
  );
  return (
    <footer className="bg-card border-t border-border">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-heading font-bold text-foreground">
              ANIEKAN<span className="text-primary">.</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              {content.footer_tagline}
            </p>
            <p className="text-sm text-muted-foreground italic">
              "{content.footer_quote}"
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-foreground">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <h4 className="font-heading font-semibold text-foreground">Connect</h4>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/creativeeazy/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2.5 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com/creativeeazy_" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="p-2.5 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                <TikTokIcon />
              </a>
              <a href="https://www.linkedin.com/in/aniekan-israel/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://youtube.com/creativeeazy" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="p-2.5 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="mailto:aniekaneazy@gmail.com" aria-label="Email" className="p-2.5 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 hover:-translate-y-1">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              aniekaneazy@gmail.com
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {content.footer_copyright}
          </p>
          <p className="text-sm text-muted-foreground">
            {content.footer_motto}
          </p>
        </div>
      </div>
    </footer>
  );
}
