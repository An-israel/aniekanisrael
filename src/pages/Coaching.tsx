import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Loader2, ExternalLink, ShoppingCart } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { usePaystackPayment } from 'react-paystack';
import { useToast } from '@/hooks/use-toast';

interface CoachingProduct {
  id: string;
  title: string;
  description: string;
  product_type: string;
  duration: string | null;
  price: number;
  thumbnail_url: string | null;
  booking_url: string | null;
  is_published: boolean;
}

const productTypeIcons: Record<string, string> = {
  'coaching_session': '👤',
  'strategic_call': '📞',
  'brand_strategy': '🎯',
  'audio_course': '🎧',
  'ebook': '📚',
  'group_coaching': '👥',
};

const productTypeLabels: Record<string, string> = {
  'coaching_session': 'One-on-One Coaching',
  'strategic_call': 'Strategic Call',
  'brand_strategy': 'Brand Strategy',
  'audio_course': 'Audio Course',
  'ebook': 'Ebook / Guide',
  'group_coaching': 'Group Coaching',
};

// Paystack payment button component
function PaystackButton({ 
  product, 
  email, 
  onSuccess 
}: { 
  product: CoachingProduct; 
  email: string;
  onSuccess: (reference: string) => void;
}) {
  const config = {
    reference: `coaching_${product.id}_${Date.now()}`,
    email,
    amount: product.price * 100, // Paystack expects amount in kobo
    publicKey: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Will be replaced with actual key
    currency: 'NGN',
  };

  const initializePayment = usePaystackPayment(config);

  const handlePayment = () => {
    initializePayment({
      onSuccess: (reference) => {
        onSuccess(reference.reference);
      },
      onClose: () => {
        console.log('Payment closed');
      },
    });
  };

  return (
    <button 
      onClick={handlePayment}
      className="btn-primary text-sm py-2 px-4 inline-flex items-center gap-2"
    >
      <ShoppingCart className="w-4 h-4" />
      Buy Now - ₦{product.price.toLocaleString()}
    </button>
  );
}

const Coaching = () => {
  const [products, setProducts] = useState<CoachingProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userEmail, setUserEmail] = useState('');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CoachingProduct | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('coaching_products')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (!error && data) {
      setProducts(data);
    }
    setIsLoading(false);
  };

  const handleProductClick = (product: CoachingProduct) => {
    if (product.booking_url) {
      window.open(product.booking_url, '_blank');
    } else {
      setSelectedProduct(product);
      setShowEmailModal(true);
    }
  };

  const handlePaymentSuccess = (reference: string) => {
    toast({
      title: "Payment Successful!",
      description: `Your payment reference is: ${reference}. You'll receive access details via email.`,
    });
    setShowEmailModal(false);
    setSelectedProduct(null);
    setUserEmail('');
  };

  // Group products by type
  const groupedProducts = products.reduce((acc, product) => {
    const type = product.product_type;
    if (!acc[type]) acc[type] = [];
    acc[type].push(product);
    return acc;
  }, {} as Record<string, CoachingProduct[]>);

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-32 pb-16">
          <div className="section-container flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="pt-32 pb-16">
        <div className="section-container">
          <AnimatedSection>
            <SectionHeader 
              subtitle="Coaching" 
              title="Mindset Coaching Services" 
              description="Transform your mindset, your skills, and your life. Here's how we can work together." 
            />
          </AnimatedSection>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No coaching products available yet. Check back soon!</p>
            </div>
          ) : (
            <>
              {/* Products Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {products.map((product, i) => (
                  <AnimatedSection key={product.id} delay={i * 50}>
                    <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group h-full flex flex-col">
                      {/* Thumbnail */}
                      {product.thumbnail_url ? (
                        <div className="aspect-video rounded-xl overflow-hidden mb-4">
                          <img 
                            src={product.thumbnail_url} 
                            alt={product.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-2xl">
                          {productTypeIcons[product.product_type] || '📦'}
                        </div>
                      )}

                      {/* Type Badge */}
                      <span className="text-xs bg-muted px-2 py-1 rounded-full w-fit mb-3">
                        {productTypeLabels[product.product_type] || product.product_type}
                      </span>

                      {/* Content */}
                      <h3 className="text-lg font-heading font-bold mb-2">{product.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 flex-1">{product.description}</p>

                      {/* Duration if applicable */}
                      {product.duration && (
                        <p className="text-xs text-primary mb-3">Duration: {product.duration}</p>
                      )}

                      {/* Price & CTA */}
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                        <span className="font-bold text-lg text-primary">
                          ₦{product.price.toLocaleString()}
                        </span>
                        {product.booking_url ? (
                          <a 
                            href={product.booking_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary text-sm py-2 px-4 inline-flex items-center gap-2"
                          >
                            Book Now <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <button 
                            onClick={() => handleProductClick(product)}
                            className="btn-primary text-sm py-2 px-4 inline-flex items-center gap-2"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Buy Now
                          </button>
                        )}
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </>
          )}

          {/* Testimonials Placeholder */}
          <AnimatedSection>
            <h3 className="text-2xl font-heading font-bold text-center mb-8">Client Testimonials</h3>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: 'Coming Soon', role: 'Student', quote: 'Client testimonials about transformation and results will appear here.' },
              { name: 'Coming Soon', role: 'Entrepreneur', quote: 'Client testimonials about coaching impact will appear here.' },
            ].map((t, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                  <div className="flex items-center gap-4 mb-4">
                    <ImagePlaceholder label="Photo" className="w-14 h-14 rounded-full" />
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{t.quote}"</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Email Modal for Payment */}
      {showEmailModal && selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl p-6 max-w-md w-full border border-border shadow-xl">
            <h3 className="text-xl font-heading font-bold mb-2">Complete Your Purchase</h3>
            <p className="text-muted-foreground text-sm mb-4">
              You're about to purchase: <strong>{selectedProduct.title}</strong>
            </p>
            <p className="text-2xl font-bold text-primary mb-4">
              ₦{selectedProduct.price.toLocaleString()}
            </p>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Your Email</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 rounded-lg border border-input bg-background"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowEmailModal(false);
                    setSelectedProduct(null);
                    setUserEmail('');
                  }}
                  className="flex-1 btn-outline py-2"
                >
                  Cancel
                </button>
                {userEmail && (
                  <PaystackButton 
                    product={selectedProduct} 
                    email={userEmail}
                    onSuccess={handlePaymentSuccess}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Coaching;