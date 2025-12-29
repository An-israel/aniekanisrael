import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Calendar, Mail, Send, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

const Contact = () => (
  <Layout>
    <section className="pt-32 pb-16">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader subtitle="Contact" title="Let's Work Together" description="Ready to transform your mindset, build your brand, or book me for an event? Reach out!" />
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Schedule */}
          <AnimatedSection delay={100}>
            <div className="bg-card rounded-2xl p-6 border border-border text-center hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
              <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-lg mb-2">Schedule a Call</h3>
              <p className="text-sm text-muted-foreground mb-4">Book a free consultation to discuss how I can help you.</p>
              <button className="btn-primary w-full">Book Free Consultation</button>
            </div>
          </AnimatedSection>

          {/* Email Form */}
          <AnimatedSection delay={200}>
            <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:-translate-y-2 hover:shadow-xl">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-heading font-bold text-lg mb-4 text-center">Send a Message</h3>
              <form className="space-y-3">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors" />
                <textarea placeholder="Your Message" rows={3} className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors resize-none" />
                <button type="button" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>

          {/* Newsletter */}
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

        {/* Social */}
        <AnimatedSection delay={400}>
          <div className="flex justify-center gap-4 mt-12">
            {[Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110">
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Contact;
