import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Calendar, Mail, Send, Instagram, Linkedin, Youtube, Loader2, CheckCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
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
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader subtitle="Contact" title="Let's Work Together" description="Ready to transform your mindset, build your brand, or book me for an event? Reach out!" />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <AnimatedSection delay={100}>
              <div className="bg-card rounded-2xl p-6 border border-border text-center hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
                <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg mb-2">Schedule a Call</h3>
                <p className="text-sm text-muted-foreground mb-4">Book a free consultation to discuss how I can help you.</p>
                <button className="btn-primary w-full">Book Free Consultation</button>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg mb-4 text-center">Send a Message</h3>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <p className="font-semibold text-foreground mb-2">Message Sent!</p>
                    <p className="text-sm text-muted-foreground">I'll get back to you soon.</p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-primary text-sm mt-4 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" 
                    />
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" 
                    />
                    <textarea 
                      placeholder="Your Message" 
                      rows={3} 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors resize-none" 
                    />
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <div className="bg-card rounded-2xl p-6 border border-border text-center hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✉️</span>
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">Join My Community</h3>
                <p className="text-sm text-muted-foreground mb-4">Get mindset strategies, design tips, and updates delivered to your inbox.</p>
                <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors mb-3" />
                <button className="btn-accent w-full">Subscribe</button>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={350}>
            <div className="text-center mt-8">
              <p className="text-muted-foreground">
                Or email me directly at{' '}
                <a href="mailto:aniekaneazy@gmail.com" className="text-primary font-semibold hover:underline">
                  aniekaneazy@gmail.com
                </a>
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="flex justify-center gap-4 mt-8">
              <a href="https://www.instagram.com/creativeeazy/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://tiktok.com/creativeeazy_" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110">
                <TikTokIcon />
              </a>
              <a href="https://www.linkedin.com/in/aniekan-israel/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://youtube.com/creativeeazy" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
