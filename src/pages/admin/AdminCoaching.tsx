import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';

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
  display_order: number;
}

const productTypes = [
  { value: 'coaching_session', label: 'One-on-One Coaching' },
  { value: 'strategic_call', label: 'Strategic Call' },
  { value: 'brand_strategy', label: 'Brand Strategy Call' },
  { value: 'audio_course', label: 'Audio Course' },
  { value: 'ebook', label: 'Ebook / Guide' },
  { value: 'group_coaching', label: 'Group Coaching' },
];

export default function AdminCoaching() {
  const [products, setProducts] = useState<CoachingProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<CoachingProduct | null>(null);
  const { toast } = useToast();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [productType, setProductType] = useState('coaching_session');
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [bookingUrl, setBookingUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('coaching_products')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      toast({ title: "Error loading products", description: error.message, variant: "destructive" });
    } else {
      setProducts(data || []);
    }
    setIsLoading(false);
  };

  const openNewDialog = () => {
    setEditingProduct(null);
    setTitle('');
    setDescription('');
    setProductType('coaching_session');
    setDuration('');
    setPrice('');
    setThumbnailUrl('');
    setBookingUrl('');
    setIsPublished(true);
    setIsDialogOpen(true);
  };

  const openEditDialog = (product: CoachingProduct) => {
    setEditingProduct(product);
    setTitle(product.title);
    setDescription(product.description);
    setProductType(product.product_type);
    setDuration(product.duration || '');
    setPrice(product.price.toString());
    setThumbnailUrl(product.thumbnail_url || '');
    setBookingUrl(product.booking_url || '');
    setIsPublished(product.is_published);
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!title || !description || !price) {
      toast({ title: "Missing required fields", variant: "destructive" });
      return;
    }

    const productData = {
      title,
      description,
      product_type: productType,
      duration: duration || null,
      price: parseFloat(price),
      thumbnail_url: thumbnailUrl || null,
      booking_url: bookingUrl || null,
      is_published: isPublished,
    };

    if (editingProduct) {
      const { error } = await supabase
        .from('coaching_products')
        .update(productData)
        .eq('id', editingProduct.id);

      if (error) {
        toast({ title: "Error updating product", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Product updated!" });
    } else {
      const { error } = await supabase
        .from('coaching_products')
        .insert([{ ...productData, display_order: products.length }]);

      if (error) {
        toast({ title: "Error creating product", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Product created!" });
    }

    setIsDialogOpen(false);
    fetchProducts();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const { error } = await supabase
      .from('coaching_products')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: "Error deleting product", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Product deleted!" });
      fetchProducts();
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Coaching Products</h1>
            <p className="text-muted-foreground mt-1">Manage coaching sessions, courses, ebooks, and more</p>
          </div>
          <Button onClick={openNewDialog}>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <p className="text-muted-foreground mb-4">No coaching products yet</p>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Product
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  {product.thumbnail_url ? (
                    <img src={product.thumbnail_url} alt={product.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">
                      {product.product_type === 'coaching_session' ? '👤' :
                       product.product_type === 'strategic_call' ? '📞' :
                       product.product_type === 'brand_strategy' ? '🎯' :
                       product.product_type === 'audio_course' ? '🎧' :
                       product.product_type === 'ebook' ? '📚' : '👥'}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{product.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {productTypes.find(t => t.value === product.product_type)?.label || product.product_type}
                    {product.duration && ` • ${product.duration}`}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-accent/10 text-accent font-medium">
                    ₦{product.price.toLocaleString()}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${product.is_published ? 'bg-green-500/10 text-green-600' : 'bg-muted text-muted-foreground'}`}>
                    {product.is_published ? 'Published' : 'Draft'}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => openEditDialog(product)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(product.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Thumbnail</Label>
                  <ImageUpload
                    currentUrl={thumbnailUrl}
                    onUpload={setThumbnailUrl}
                    folder="coaching"
                    aspectRatio="video"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Product title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="productType">Type *</Label>
                    <select
                      id="productType"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    >
                      {productTypes.map((type) => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What's included in this product?" rows={3} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">Price (₦) *</Label>
                  <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="5000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (optional)</Label>
                  <Input id="duration" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="e.g., 60 min, 90 min" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bookingUrl">Booking / Access URL (optional)</Label>
                <Input id="bookingUrl" value={bookingUrl} onChange={(e) => setBookingUrl(e.target.value)} placeholder="https://calendly.com/... or download link" />
                <p className="text-xs text-muted-foreground">If set, users will be redirected here instead of paying via Paystack</p>
              </div>

              <div className="flex items-center gap-2">
                <Switch checked={isPublished} onCheckedChange={setIsPublished} />
                <Label>Published</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave} disabled={!title || !description || !price}>
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}