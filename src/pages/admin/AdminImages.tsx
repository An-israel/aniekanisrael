import { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Image as ImageIcon } from 'lucide-react';

interface SiteImage {
  id: string;
  label: string;
  location: string;
  image_url: string | null;
  alt_text: string | null;
}

const locations = [
  { value: 'hero', label: 'Hero Section - Main Photo' },
  { value: 'about-main', label: 'About Page - Main Photo' },
  { value: 'about-secondary', label: 'About Page - Secondary Photo' },
  { value: 'coaching-header', label: 'Coaching Page - Header' },
  { value: 'speaking-header', label: 'Speaking Page - Header' },
  { value: 'contact-header', label: 'Contact Page - Header' },
];

export default function AdminImages() {
  const [images, setImages] = useState<SiteImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<SiteImage | null>(null);
  const { toast } = useToast();

  // Form state
  const [label, setLabel] = useState('');
  const [location, setLocation] = useState(locations[0].value);
  const [imageUrl, setImageUrl] = useState('');
  const [altText, setAltText] = useState('');

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    const { data, error } = await supabase
      .from('site_images')
      .select('*')
      .order('location', { ascending: true });

    if (error) {
      toast({ title: "Error loading images", description: error.message, variant: "destructive" });
    } else {
      setImages(data || []);
    }
    setIsLoading(false);
  };

  const openNewDialog = () => {
    setEditingImage(null);
    setLabel('');
    setLocation(locations[0].value);
    setImageUrl('');
    setAltText('');
    setIsDialogOpen(true);
  };

  const openEditDialog = (image: SiteImage) => {
    setEditingImage(image);
    setLabel(image.label);
    setLocation(image.location);
    setImageUrl(image.image_url || '');
    setAltText(image.alt_text || '');
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    const imageData = {
      label,
      location,
      image_url: imageUrl || null,
      alt_text: altText || null,
    };

    if (editingImage) {
      const { error } = await supabase
        .from('site_images')
        .update(imageData)
        .eq('id', editingImage.id);

      if (error) {
        toast({ title: "Error updating image", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Image updated!" });
    } else {
      const { error } = await supabase
        .from('site_images')
        .insert([imageData]);

      if (error) {
        toast({ title: "Error creating image", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Image added!" });
    }

    setIsDialogOpen(false);
    fetchImages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    const { error } = await supabase
      .from('site_images')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: "Error deleting image", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Image deleted!" });
      fetchImages();
    }
  };

  const getLocationLabel = (loc: string) => {
    return locations.find(l => l.value === loc)?.label || loc;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Site Images</h1>
            <p className="text-muted-foreground mt-1">Manage photos displayed across your website</p>
          </div>
          <Button onClick={openNewDialog}>
            <Plus className="w-4 h-4 mr-2" />
            Add Image
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground mb-4">No site images configured yet</p>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Image
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-all"
              >
                <div className="aspect-video bg-muted">
                  {image.image_url ? (
                    <img src={image.image_url} alt={image.alt_text || image.label} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-foreground truncate">{image.label}</h3>
                  <p className="text-sm text-muted-foreground truncate">{getLocationLabel(image.location)}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => openEditDialog(image)}>
                      <Pencil className="w-3 h-3 mr-1" /> Edit
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(image.id)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Image Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingImage ? 'Edit Image' : 'Add New Image'}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              <div className="space-y-2">
                <Label>Image</Label>
                <ImageUpload
                  currentUrl={imageUrl}
                  onUpload={setImageUrl}
                  folder="site"
                  aspectRatio="video"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="label">Label *</Label>
                <Input id="label" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g., My Professional Headshot" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location on Site *</Label>
                <select
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  {locations.map((loc) => (
                    <option key={loc.value} value={loc.value}>{loc.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="altText">Alt Text (for accessibility)</Label>
                <Input id="altText" value={altText} onChange={(e) => setAltText(e.target.value)} placeholder="Describe the image" />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave} disabled={!label || !location}>
                  {editingImage ? 'Save Changes' : 'Add Image'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
