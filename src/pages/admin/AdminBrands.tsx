import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Loader2, GripVertical, ExternalLink } from 'lucide-react';
import { ImageUpload } from '@/components/admin/ImageUpload';

interface TrustedBrand {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  display_order: number | null;
  is_published: boolean | null;
}

const AdminBrands = () => {
  const [brands, setBrands] = useState<TrustedBrand[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<TrustedBrand | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  // Form state
  const [name, setName] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    const { data, error } = await supabase
      .from('trusted_brands')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      toast({ title: 'Error', description: 'Failed to fetch brands', variant: 'destructive' });
    } else {
      setBrands(data || []);
    }
    setIsLoading(false);
  };

  const resetForm = () => {
    setName('');
    setLogoUrl('');
    setWebsiteUrl('');
    setIsPublished(true);
    setEditingBrand(null);
  };

  const openEditDialog = (brand: TrustedBrand) => {
    setEditingBrand(brand);
    setName(brand.name);
    setLogoUrl(brand.logo_url || '');
    setWebsiteUrl(brand.website_url || '');
    setIsPublished(brand.is_published ?? true);
    setIsDialogOpen(true);
  };

  const openNewDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast({ title: 'Error', description: 'Brand name is required', variant: 'destructive' });
      return;
    }

    setIsSaving(true);

    const brandData = {
      name: name.trim(),
      logo_url: logoUrl.trim() || null,
      website_url: websiteUrl.trim() || null,
      is_published: isPublished,
    };

    let error;

    if (editingBrand) {
      const { error: updateError } = await supabase
        .from('trusted_brands')
        .update(brandData)
        .eq('id', editingBrand.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('trusted_brands')
        .insert([{ ...brandData, display_order: brands.length }]);
      error = insertError;
    }

    setIsSaving(false);

    if (error) {
      toast({ title: 'Error', description: 'Failed to save brand', variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: `Brand ${editingBrand ? 'updated' : 'created'} successfully` });
      setIsDialogOpen(false);
      resetForm();
      fetchBrands();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this brand?')) return;

    const { error } = await supabase.from('trusted_brands').delete().eq('id', id);

    if (error) {
      toast({ title: 'Error', description: 'Failed to delete brand', variant: 'destructive' });
    } else {
      toast({ title: 'Success', description: 'Brand deleted successfully' });
      fetchBrands();
    }
  };

  const handleImageUpload = (url: string) => {
    setLogoUrl(url);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Trusted Brands</h1>
            <p className="text-muted-foreground mt-1">
              Manage the brands displayed in the "Trusted By" section
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openNewDialog}>
                <Plus className="w-4 h-4 mr-2" />
                Add Brand
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editingBrand ? 'Edit Brand' : 'Add New Brand'}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Brand Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., GeleExpo"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Logo</Label>
                  <ImageUpload
                    currentUrl={logoUrl}
                    onUpload={handleImageUpload}
                    folder="brands"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="websiteUrl">Website URL (optional)</Label>
                  <Input
                    id="websiteUrl"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://example.com"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="published">Published</Label>
                  <Switch
                    id="published"
                    checked={isPublished}
                    onCheckedChange={setIsPublished}
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {editingBrand ? 'Update' : 'Create'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {brands.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">No brands added yet.</p>
              <Button onClick={openNewDialog}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Brand
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {brands.map((brand) => (
              <Card key={brand.id}>
                <CardContent className="py-4">
                  <div className="flex items-center gap-4">
                    <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                    
                    {brand.logo_url ? (
                      <div className="w-24 h-12 flex items-center justify-center bg-muted rounded">
                        <img
                          src={brand.logo_url}
                          alt={brand.name}
                          className="max-h-10 max-w-20 object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-12 flex items-center justify-center bg-muted rounded">
                        <span className="text-xs text-muted-foreground">No logo</span>
                      </div>
                    )}

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{brand.name}</h3>
                        {!brand.is_published && (
                          <span className="text-xs px-2 py-0.5 bg-muted rounded">Draft</span>
                        )}
                      </div>
                      {brand.website_url && (
                        <a
                          href={brand.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                        >
                          {brand.website_url}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(brand)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(brand.id)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminBrands;
