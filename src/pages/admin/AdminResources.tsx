import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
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
import { Plus, Pencil, Trash2 } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  resource_type: string;
  thumbnail_url: string | null;
  download_url: string | null;
  price: number | null;
  is_published: boolean;
  display_order: number;
}

const categories = ['free', 'premium'];
const resourceTypes = ['ebook', 'template', 'course', 'guide', 'framework'];

export default function AdminResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<Resource | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('free');
  const [resourceType, setResourceType] = useState('ebook');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [price, setPrice] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    fetchResources();
    if (searchParams.get('new') === 'true') {
      openNewDialog();
      setSearchParams({});
    }
  }, []);

  const fetchResources = async () => {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      toast({ title: "Error loading resources", description: error.message, variant: "destructive" });
    } else {
      setResources(data || []);
    }
    setIsLoading(false);
  };

  const openNewDialog = () => {
    setEditingResource(null);
    setTitle('');
    setDescription('');
    setCategory('free');
    setResourceType('ebook');
    setThumbnailUrl('');
    setDownloadUrl('');
    setPrice('');
    setIsPublished(true);
    setIsDialogOpen(true);
  };

  const openEditDialog = (resource: Resource) => {
    setEditingResource(resource);
    setTitle(resource.title);
    setDescription(resource.description);
    setCategory(resource.category);
    setResourceType(resource.resource_type);
    setThumbnailUrl(resource.thumbnail_url || '');
    setDownloadUrl(resource.download_url || '');
    setPrice(resource.price?.toString() || '');
    setIsPublished(resource.is_published);
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    const resourceData = {
      title,
      description,
      category,
      resource_type: resourceType,
      thumbnail_url: thumbnailUrl || null,
      download_url: downloadUrl || null,
      price: price ? parseFloat(price) : null,
      is_published: isPublished,
    };

    if (editingResource) {
      const { error } = await supabase
        .from('resources')
        .update(resourceData)
        .eq('id', editingResource.id);

      if (error) {
        toast({ title: "Error updating resource", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Resource updated!" });
    } else {
      const { error } = await supabase
        .from('resources')
        .insert([{ ...resourceData, display_order: resources.length }]);

      if (error) {
        toast({ title: "Error creating resource", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Resource created!" });
    }

    setIsDialogOpen(false);
    fetchResources();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resource?')) return;

    const { error } = await supabase
      .from('resources')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: "Error deleting resource", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Resource deleted!" });
      fetchResources();
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Resources</h1>
            <p className="text-muted-foreground mt-1">Manage ebooks, templates, courses, and guides</p>
          </div>
          <Button onClick={openNewDialog}>
            <Plus className="w-4 h-4 mr-2" />
            Add Resource
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : resources.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <p className="text-muted-foreground mb-4">No resources yet</p>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Resource
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  {resource.thumbnail_url ? (
                    <img src={resource.thumbnail_url} alt={resource.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground capitalize">{resource.resource_type}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${resource.category === 'premium' ? 'bg-accent/10 text-accent' : 'bg-green-500/10 text-green-600'}`}>
                    {resource.category === 'premium' ? `₦${resource.price || 0}` : 'Free'}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${resource.is_published ? 'bg-green-500/10 text-green-600' : 'bg-muted text-muted-foreground'}`}>
                    {resource.is_published ? 'Published' : 'Draft'}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => openEditDialog(resource)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(resource.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Resource Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingResource ? 'Edit Resource' : 'Add New Resource'}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Thumbnail</Label>
                  <ImageUpload
                    currentUrl={thumbnailUrl}
                    onUpload={setThumbnailUrl}
                    folder="resources"
                    aspectRatio="square"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Resource title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resourceType">Type *</Label>
                    <select
                      id="resourceType"
                      value={resourceType}
                      onChange={(e) => setResourceType(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background capitalize"
                    >
                      {resourceTypes.map((type) => (
                        <option key={type} value={type} className="capitalize">{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background capitalize"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat} className="capitalize">{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What's this resource about?" rows={3} />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="downloadUrl">Download / Access URL</Label>
                  <Input id="downloadUrl" value={downloadUrl} onChange={(e) => setDownloadUrl(e.target.value)} placeholder="https://..." />
                </div>
                {category === 'premium' && (
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₦)</Label>
                    <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="5000" />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Switch checked={isPublished} onCheckedChange={setIsPublished} />
                <Label>Published</Label>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave} disabled={!title || !description}>
                  {editingResource ? 'Save Changes' : 'Create Resource'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
