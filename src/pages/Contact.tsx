import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { Calendar, Mail, Send, Instagram, Linkedin, Youtube, Loader2, CheckCircle, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const content = useSiteContentBatch(
    ['contact_subtitle', 'contact_title', 'contact_description'],
    {
      contact_subtitle: 'Contact',
      contact_title: 'Let\'s Work Together',
      contact_description: 'Ready to transform your mindset, build your brand, or book me for an event? Reach out!',
    }
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: "Please fill all fields",
        description: "Name, email, and message are required.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    const { error } = await supabase
      .from('contact_messages')
      .insert([{ name: name.trim(), email: email.trim(), message: message.trim() }]);

    setIsSubmitting(false);

    if (error) {
      toast({
        title: "Error sending message",
        description: "Please try again later.",
        variant: "destructive"
      });
    } else {
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon."
      });
    }
  };

  return (
    <Layout>
      <PageTransition>
        <section className="pt-32 pb-24">
          <div className="section-container">
            <AnimatedSection>
              <div className="max-w-3xl mx-auto text-center mb-20">
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  {content.contact_subtitle}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
                  {content.contact_title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {content.contact_description}
                </p>
              </div>
            </AnimatedSection>

            <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
              {/* Contact Form */}
              <AnimatedSection delay={100}>
                <div className="border border-border p-8 md:p-10">
                  <h2 className="text-2xl font-heading font-bold mb-6">Send a Message</h2>
                  
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                      <p className="font-heading font-bold text-xl mb-2">Message Sent!</p>
                      <p className="text-muted-foreground mb-6">I'll get back to you soon.</p>
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="text-primary font-medium hover:underline"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Name</label>
                        <input 
                          type="text" 
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors" 
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Email</label>
                        <input 
                          type="email" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors" 
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Message</label>
                        <textarea 
                          rows={5} 
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors resize-none" 
                          placeholder="Tell me about your project or inquiry..."
                        />
                      </div>
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full px-6 py-4 bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Send className="w-5 h-5" />
                        )}
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>

              {/* Contact Info */}
              <div className="space-y-8">
                <AnimatedSection delay={200}>
                  <div className="border border-border p-8 hover:border-primary/30 transition-all duration-300">
                    <Calendar className="w-10 h-10 text-primary mb-4" />
                    <h3 className="font-heading font-bold text-xl mb-3">Schedule a Call</h3>
                    <p className="text-muted-foreground text-sm mb-6">
                      Book a free 15-minute consultation to discuss how I can help you.
                    </p>
                    <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                      Book Free Consultation <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={300}>
                  <div className="border border-border p-8 hover:border-primary/30 transition-all duration-300">
                    <Mail className="w-10 h-10 text-primary mb-4" />
                    <h3 className="font-heading font-bold text-xl mb-3">Email Directly</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Prefer email? Drop me a line anytime.
                    </p>
                    <a 
                      href="mailto:aniekaneazy@gmail.com" 
                      className="text-primary font-medium hover:underline"
                    >
                      aniekaneazy@gmail.com
                    </a>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={400}>
                  <div className="border border-border p-8 hover:border-primary/30 transition-all duration-300">
                    <h3 className="font-heading font-bold text-xl mb-4">Follow Me</h3>
                    <p className="text-muted-foreground text-sm mb-6">
                      Stay connected and get daily inspiration.
                    </p>
                    <div className="flex gap-3">
                      <a 
                        href="https://www.instagram.com/creativeeazy/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                      <a 
                        href="https://tiktok.com/creativeeazy_" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      >
                        <TikTokIcon />
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/aniekan-israel/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a 
                        href="https://youtube.com/creativeeazy" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      >
                        <Youtube className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </Layout>
  );
};

export default Contact;
