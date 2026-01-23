-- Create a table for managing website copy/content
CREATE TABLE public.site_content (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    content_key text NOT NULL UNIQUE,
    content_value text NOT NULL,
    content_type text NOT NULL DEFAULT 'text', -- 'text', 'heading', 'paragraph', 'button'
    page text NOT NULL, -- 'home', 'about', 'services', 'portfolio', 'speaking', 'coaching', 'contact', 'global'
    label text NOT NULL, -- Human-readable label for admin
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Anyone can view site content
CREATE POLICY "Anyone can view site content"
ON public.site_content
FOR SELECT
USING (true);

-- Only admins can manage site content
CREATE POLICY "Admins can manage site content"
ON public.site_content
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create trigger for updated_at
CREATE TRIGGER update_site_content_updated_at
BEFORE UPDATE ON public.site_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default content
INSERT INTO public.site_content (content_key, content_value, content_type, page, label) VALUES
-- Hero Section
('hero_tagline', 'Storytelling • Design • Impact', 'text', 'home', 'Hero Tagline'),
('hero_name', 'Aniekan Israel', 'heading', 'home', 'Hero Name'),
('hero_description', 'I''m a creative director and visual storyteller who helps brands and individuals craft compelling narratives through strategic design, authentic content, and purposeful creativity.', 'paragraph', 'home', 'Hero Description'),
('hero_cta_primary', 'Work With Me', 'button', 'home', 'Hero Primary Button'),
('hero_cta_secondary', 'View Portfolio', 'button', 'home', 'Hero Secondary Button'),

-- About Preview Section
('about_subtitle', 'About Me', 'text', 'home', 'About Subtitle'),
('about_title', 'Who Is Aniekan?', 'heading', 'home', 'About Title'),
('about_paragraph_1', 'From my early days experimenting with design tools to becoming a recognized creative director, my journey has been defined by an unwavering commitment to authentic storytelling and visual excellence.', 'paragraph', 'home', 'About Paragraph 1'),
('about_paragraph_2', 'I believe that great design isn''t just about aesthetics—it''s about creating meaningful connections between brands and their audiences. Every project I undertake is an opportunity to transform ideas into impactful visual experiences.', 'paragraph', 'home', 'About Paragraph 2'),
('about_cta', 'Read My Full Story', 'button', 'home', 'About CTA Button'),

-- Services Section
('services_subtitle', 'What I Do', 'text', 'home', 'Services Subtitle'),
('services_title', 'Services & Expertise', 'heading', 'home', 'Services Title'),
('services_description', 'Comprehensive creative solutions tailored to elevate your brand and connect with your audience.', 'paragraph', 'home', 'Services Description'),

-- CTA Section
('cta_title', 'Ready to Transform Your Brand?', 'heading', 'home', 'CTA Title'),
('cta_description', 'Let''s collaborate to create something extraordinary. Whether you need brand strategy, visual design, or creative direction, I''m here to help bring your vision to life.', 'paragraph', 'home', 'CTA Description'),
('cta_button_primary', 'Schedule a Call', 'button', 'home', 'CTA Primary Button'),
('cta_button_secondary', 'Send a Message', 'button', 'home', 'CTA Secondary Button'),

-- Portfolio Page
('portfolio_subtitle', 'My Work', 'text', 'portfolio', 'Portfolio Subtitle'),
('portfolio_title', 'Featured Projects', 'heading', 'portfolio', 'Portfolio Title'),
('portfolio_description', 'A collection of my best work across branding, design, and creative direction.', 'paragraph', 'portfolio', 'Portfolio Description'),

-- Speaking Page
('speaking_subtitle', 'Events & Talks', 'text', 'speaking', 'Speaking Subtitle'),
('speaking_title', 'Speaking Engagements', 'heading', 'speaking', 'Speaking Title'),
('speaking_description', 'I share insights on creativity, branding, and personal development at conferences and events worldwide.', 'paragraph', 'speaking', 'Speaking Description'),

-- Coaching Page
('coaching_subtitle', 'Learn & Grow', 'text', 'coaching', 'Coaching Subtitle'),
('coaching_title', 'Mindset Coaching', 'heading', 'coaching', 'Coaching Title'),
('coaching_description', 'Transform your creative journey with personalized coaching, courses, and resources designed to unlock your full potential.', 'paragraph', 'coaching', 'Coaching Description'),

-- Contact Page
('contact_subtitle', 'Get In Touch', 'text', 'contact', 'Contact Subtitle'),
('contact_title', 'Let''s Connect', 'heading', 'contact', 'Contact Title'),
('contact_description', 'Have a project in mind? Want to collaborate? I''d love to hear from you.', 'paragraph', 'contact', 'Contact Description'),

-- About Page
('about_page_subtitle', 'My Story', 'text', 'about', 'About Page Subtitle'),
('about_page_title', 'The Journey', 'heading', 'about', 'About Page Title'),
('about_page_intro', 'Every creative journey begins with a spark of curiosity and an unwavering desire to make an impact.', 'paragraph', 'about', 'About Page Intro'),

-- Footer
('footer_tagline', 'Crafting stories that resonate, designs that inspire.', 'text', 'global', 'Footer Tagline'),
('footer_copyright', '© 2025 Aniekan Israel. All rights reserved.', 'text', 'global', 'Footer Copyright');