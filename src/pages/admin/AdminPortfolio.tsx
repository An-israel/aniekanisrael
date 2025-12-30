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
import { Plus, Pencil, Trash2, GripVertical, X } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  full_description: string | null;
  client: string | null;
  year: string | null;
  services: string[];
  thumbnail_url: string | null;
  is_published: boolean;
  display_order: number;
}

interface Asset {
  id: string;
  label: string;
  image_url: string | null;
  aspect_ratio: string;
  display_order: number;
}

const categories = ['Brand Identity', 'Social Media', 'Print', 'Illustrations'];

export default function AdminPortfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectAssets, setProjectAssets] = useState<Asset[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();

  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [client, setClient] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [services, setServices] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    fetchProjects();
    if (searchParams.get('new') === 'true') {
      openNewDialog();
      setSearchParams({});
    }
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      toast({ title: "Error loading projects", description: error.message, variant: "destructive" });
    } else {
      setProjects(data || []);
    }
    setIsLoading(false);
  };

  const fetchProjectAssets = async (projectId: string) => {
    const { data } = await supabase
      .from('portfolio_assets')
      .select('*')
      .eq('project_id', projectId)
      .order('display_order', { ascending: true });
    setProjectAssets(data || []);
  };

  const openNewDialog = () => {
    setEditingProject(null);
    setTitle('');
    setCategory(categories[0]);
    setDescription('');
    setFullDescription('');
    setClient('');
    setYear(new Date().getFullYear().toString());
    setServices('');
    setThumbnailUrl('');
    setIsPublished(true);
    setProjectAssets([]);
    setIsDialogOpen(true);
  };

  const openEditDialog = async (project: Project) => {
    setEditingProject(project);
    setTitle(project.title);
    setCategory(project.category);
    setDescription(project.description);
    setFullDescription(project.full_description || '');
    setClient(project.client || '');
    setYear(project.year || '');
    setServices(project.services?.join(', ') || '');
    setThumbnailUrl(project.thumbnail_url || '');
    setIsPublished(project.is_published);
    await fetchProjectAssets(project.id);
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    const projectData = {
      title,
      category,
      description,
      full_description: fullDescription || null,
      client: client || null,
      year: year || null,
      services: services.split(',').map(s => s.trim()).filter(Boolean),
      thumbnail_url: thumbnailUrl || null,
      is_published: isPublished,
    };

    if (editingProject) {
      const { error } = await supabase
        .from('portfolio_projects')
        .update(projectData)
        .eq('id', editingProject.id);

      if (error) {
        toast({ title: "Error updating project", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Project updated!" });
    } else {
      const { data, error } = await supabase
        .from('portfolio_projects')
        .insert([{ ...projectData, display_order: projects.length }])
        .select()
        .single();

      if (error) {
        toast({ title: "Error creating project", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Project created!" });
    }

    setIsDialogOpen(false);
    fetchProjects();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    const { error } = await supabase
      .from('portfolio_projects')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: "Error deleting project", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Project deleted!" });
      fetchProjects();
    }
  };

  const addAsset = async () => {
    if (!editingProject) return;

    const { data, error } = await supabase
      .from('portfolio_assets')
      .insert([{
        project_id: editingProject.id,
        label: 'New Asset',
        display_order: projectAssets.length
      }])
      .select()
      .single();

    if (error) {
      toast({ title: "Error adding asset", description: error.message, variant: "destructive" });
    } else if (data) {
      setProjectAssets([...projectAssets, data]);
    }
  };

  const updateAsset = async (assetId: string, updates: Partial<Asset>) => {
    const { error } = await supabase
      .from('portfolio_assets')
      .update(updates)
      .eq('id', assetId);

    if (error) {
      toast({ title: "Error updating asset", description: error.message, variant: "destructive" });
    } else {
      setProjectAssets(projectAssets.map(a => a.id === assetId ? { ...a, ...updates } : a));
    }
  };

  const deleteAsset = async (assetId: string) => {
    const { error } = await supabase
      .from('portfolio_assets')
      .delete()
      .eq('id', assetId);

    if (error) {
      toast({ title: "Error deleting asset", description: error.message, variant: "destructive" });
    } else {
      setProjectAssets(projectAssets.filter(a => a.id !== assetId));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Portfolio Projects</h1>
            <p className="text-muted-foreground mt-1">Manage your design portfolio</p>
          </div>
          <Button onClick={openNewDialog}>
            <Plus className="w-4 h-4 mr-2" />
            Add Project
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <p className="text-muted-foreground mb-4">No projects yet</p>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Project
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
              >
                <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
                
                <div className="w-20 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  {project.thumbnail_url ? (
                    <img src={project.thumbnail_url} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.category}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${project.is_published ? 'bg-green-500/10 text-green-600' : 'bg-muted text-muted-foreground'}`}>
                    {project.is_published ? 'Published' : 'Draft'}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => openEditDialog(project)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(project.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingProject ? 'Edit Project' : 'Add New Project'}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Thumbnail</Label>
                  <ImageUpload
                    currentUrl={thumbnailUrl}
                    onUpload={setThumbnailUrl}
                    folder="portfolio"
                    aspectRatio="video"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Project title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={isPublished} onCheckedChange={setIsPublished} />
                    <Label>Published</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Short Description *</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Brief project description" rows={2} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullDescription">Full Description</Label>
                <Textarea id="fullDescription" value={fullDescription} onChange={(e) => setFullDescription(e.target.value)} placeholder="Detailed project description for the case study" rows={4} />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="client">Client</Label>
                  <Input id="client" value={client} onChange={(e) => setClient(e.target.value)} placeholder="Client name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year</Label>
                  <Input id="year" value={year} onChange={(e) => setYear(e.target.value)} placeholder="2024" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services">Services (comma-separated)</Label>
                  <Input id="services" value={services} onChange={(e) => setServices(e.target.value)} placeholder="Brand Strategy, Logo Design" />
                </div>
              </div>

              {/* Project Assets */}
              {editingProject && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Project Assets / Images</Label>
                    <Button variant="outline" size="sm" onClick={addAsset}>
                      <Plus className="w-4 h-4 mr-1" /> Add Asset
                    </Button>
                  </div>
                  
                  {projectAssets.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4 border border-dashed rounded-lg">
                      No assets yet. Add images to showcase in the project detail view.
                    </p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {projectAssets.map((asset) => (
                        <div key={asset.id} className="border border-border rounded-lg p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <Input
                              value={asset.label}
                              onChange={(e) => updateAsset(asset.id, { label: e.target.value })}
                              placeholder="Asset label"
                              className="h-8 text-sm"
                            />
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => deleteAsset(asset.id)}>
                              <X className="w-4 h-4 text-destructive" />
                            </Button>
                          </div>
                          <ImageUpload
                            currentUrl={asset.image_url}
                            onUpload={(url) => updateAsset(asset.id, { image_url: url })}
                            folder="portfolio"
                            aspectRatio="video"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave} disabled={!title || !description}>
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
