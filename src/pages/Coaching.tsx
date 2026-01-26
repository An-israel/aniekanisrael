import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder';
import { Loader2, ExternalLink, ShoppingCart, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { usePaystackPayment } from 'react-paystack';
import { useToast } from '@/hooks/use-toast';
import { useSiteContentBatch } from '@/hooks/useSiteContent';
import { PageTransition } from '@/components/layout/PageTransition';
import { CoachingProductModal } from '@/components/coaching/CoachingProductModal';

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
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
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
      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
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
  const [detailProduct, setDetailProduct] = useState<CoachingProduct | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const { toast } = useToast();

  const openDetailModal = (product: CoachingProduct) => {
    setDetailProduct(product);
    setIsDetailModalOpen(true);
  };

  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    setDetailProduct(null);
  };

  const content = useSiteContentBatch(
    ['coaching_subtitle', 'coaching_title', 'coaching_description'],
    {
      coaching_subtitle: 'Coaching',
      coaching_title: 'Mindset Coaching Services',
      coaching_description: 'Transform your mindset, your skills, and your life. Here\'s how we can work together.',
    }
  );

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

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-32 pb-16">
          <div className="section-container flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageTransition>
        <section className="pt-32 pb-24">
          <div className="section-container">
            <AnimatedSection>
              <div className="max-w-3xl mx-auto text-center mb-20">
                <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
                  {content.coaching_subtitle}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mt-4 mb-6">
                  {content.coaching_title}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {content.coaching_description}
                </p>
              </div>
            </AnimatedSection>

            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg mb-4">No coaching products available yet. Check back soon!</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product, i) => (
                  <AnimatedSection key={product.id} delay={i * 50}>
                    <div 
                      onClick={() => openDetailModal(product)}
                      className="group h-full flex flex-col border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 bg-card cursor-pointer"
                    >
                      {/* Thumbnail */}
                      {product.thumbnail_url ? (
                        <div className="aspect-video overflow-hidden">
                          <img 
                            src={product.thumbnail_url} 
                            alt={product.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="p-8 pb-0">
                          <div className="w-16 h-16 border border-border group-hover:border-primary group-hover:bg-primary/10 flex items-center justify-center text-2xl transition-all duration-300">
                            {productTypeIcons[product.product_type] || '📦'}
                          </div>
                        </div>
                      )}

                      <div className="p-8 flex flex-col flex-1">
                        {/* Type Badge */}
                        <span className="text-xs uppercase tracking-wider text-primary mb-4">
                          {productTypeLabels[product.product_type] || product.product_type}
                        </span>

                        {/* Content */}
                        <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                          {product.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed flex-1 line-clamp-3">
                          {product.description}
                        </p>

                        {/* Duration if applicable */}
                        {product.duration && (
                          <p className="text-xs text-primary mt-4">Duration: {product.duration}</p>
                        )}

                        {/* Price & CTA */}
                        <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                          <span className="font-heading font-bold text-2xl text-primary">
                            ₦{product.price.toLocaleString()}
                          </span>
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            View Details <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Email Modal for Payment */}
        {showEmailModal && selectedProduct && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-background border border-border p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-2xl font-heading font-bold mb-2">Complete Your Purchase</h3>
              <p className="text-muted-foreground text-sm mb-6">
                You're about to purchase: <strong>{selectedProduct.title}</strong>
              </p>
              <p className="text-3xl font-heading font-bold text-primary mb-6">
                ₦{selectedProduct.price.toLocaleString()}
              </p>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Your Email</label>
                  <input
                    type="email"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-input bg-background focus:border-primary outline-none transition-colors"
                  />
                </div>
                
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setShowEmailModal(false);
                      setSelectedProduct(null);
                      setUserEmail('');
                    }}
                    className="flex-1 px-6 py-3 border border-border font-medium hover:bg-muted transition-colors"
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

        {/* Product Detail Modal */}
        <CoachingProductModal 
          product={detailProduct}
          isOpen={isDetailModalOpen}
          onClose={closeDetailModal}
          onBuyNow={handleProductClick}
        />
      </PageTransition>
    </Layout>
  );
};

export default Coaching;
