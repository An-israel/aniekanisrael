import { useEffect, useState, useCallback, useRef } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { BrowserMockup } from '@/components/ui/BrowserMockup';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, X, Globe, GripVertical } from 'lucide-react';

interface WebProject {
  id: string;
  title: string;
  description: string;
  live_url: string;
  screenshot_url: string | null;
  category: string;
  is_featured: boolean;
  is_published: boolean;
  display_order: number | null;
}

const categories = ['Brand Identity', 'Web Design', 'Landing Page', 'E-commerce', 'Other'];

const ensureProtocol = (url: string) => {
  if (!url) return url;
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
};

const getScreenshotUrl = (url: string) => {
  return `https://image.thum.io/get/width/1280/${ensureProtocol(url)}`;
};

export default function AdminWebProjects() {
  const [projects, setProjects] = useState<WebProject[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setSaving] = useState(false);
  const [screenshotLoading, setScreenshotLoading] = useState(false);
  const { toast } = useToast();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [category, setCategory] = useState('Web Design');
  const [isFeatured, setIsFeatured] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data } = await supabase
      .from('web_projects')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (data) setProjects(data);
    setIsLoading(false);
  };

  const handleUrlPaste = useCallback((url: string) => {
    const normalizedUrl = ensureProtocol(url.trim());
    setLiveUrl(normalizedUrl);
    if (!normalizedUrl) {
      setScreenshotUrl(null);
      return;
    }
    setScreenshotLoading(true);
    const ssUrl = getScreenshotUrl(url);
    // Pre-load the image
    const img = new Image();
    img.onload = () => {
      setScreenshotUrl(ssUrl);
      setScreenshotLoading(false);
    };
    img.onerror = () => {
      setScreenshotUrl(ssUrl); // Still set it, browser mockup handles error
      setScreenshotLoading(false);
    };
    img.src = ssUrl;
  }, []);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setLiveUrl('');
    setScreenshotUrl(null);
    setCategory('Web Design');
    setIsFeatured(false);
    setEditingId(null);
    setIsFormOpen(false);
  };

  const handleEdit = (project: WebProject) => {
    setTitle(project.title);
    setDescription(project.description);
    setLiveUrl(project.live_url);
    setScreenshotUrl(project.screenshot_url);
    setCategory(project.category);
    setIsFeatured(project.is_featured);
    setEditingId(project.id);
    setIsFormOpen(true);
  };

  const handleSave = async () => {
    if (!title.trim() || !liveUrl.trim()) {
      toast({ title: 'Error', description: 'Title and Live URL are required.', variant: 'destructive' });
      return;
    }
    setSaving(true);
    const payload = {
      title: title.trim(),
      description: description.trim(),
      live_url: liveUrl.trim(),
      screenshot_url: screenshotUrl || getScreenshotUrl(liveUrl.trim()),
      category,
      is_featured: isFeatured,
      updated_at: new Date().toISOString(),
    };

    let error;
    if (editingId) {
      ({ error } = await supabase.from('web_projects').update(payload).eq('id', editingId));
    } else {
      ({ error } = await supabase.from('web_projects').insert(payload));
    }

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: editingId ? 'Project updated' : 'Project added' });
      resetForm();
      fetchProjects();
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await supabase.from('web_projects').delete().eq('id', id);
    toast({ title: 'Project deleted' });
    fetchProjects();
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Web Projects</h1>
            <p className="text-muted-foreground mt-1">Manage your web design portfolio with live previews.</p>
          </div>
          {!isFormOpen && (
            <Button onClick={() => setIsFormOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" /> Add Project
            </Button>
          )}
        </div>

        {/* Form */}
        {isFormOpen && (
          <div className="bg-card border border-border rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-heading font-semibold">
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button onClick={resetForm} className="p-2 hover:bg-muted rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Left: Fields */}
              <div className="space-y-4">
                <div>
                  <Label>Project Title</Label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Acme Corp Redesign" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Brief project description (max 3 sentences)"
                    rows={3}
                  />
                </div>
                <div>
                  <Label>Live Site URL</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      value={liveUrl}
                      onChange={(e) => handleUrlPaste(e.target.value)}
                      onPaste={(e) => {
                        setTimeout(() => handleUrlPaste((e.target as HTMLInputElement).value), 100);
                      }}
                      placeholder="https://example.com"
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label>Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
                  <Label>Featured Project</Label>
                </div>
              </div>

              {/* Right: Preview */}
              <div>
                <Label className="mb-2 block">Screenshot Preview</Label>
                <BrowserMockup
                  url={liveUrl || 'https://example.com'}
                  screenshotUrl={screenshotUrl}
                  isLoading={screenshotLoading}
                />
              </div>
            </div>

            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={resetForm}>Cancel</Button>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Saving…' : editingId ? 'Update Project' : 'Add Project'}
              </Button>
            </div>
          </div>
        )}

        {/* Project List */}
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading projects…</div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No web projects yet. Click "Add Project" to get started.
          </div>
        ) : (
          <div className="space-y-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', index.toString());
                  e.currentTarget.classList.add('opacity-50');
                }}
                onDragEnd={(e) => {
                  e.currentTarget.classList.remove('opacity-50');
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.classList.add('ring-2', 'ring-accent');
                }}
                onDragLeave={(e) => {
                  e.currentTarget.classList.remove('ring-2', 'ring-accent');
                }}
                onDrop={async (e) => {
                  e.preventDefault();
                  e.currentTarget.classList.remove('ring-2', 'ring-accent');
                  const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
                  const toIndex = index;
                  if (fromIndex === toIndex) return;
                  const reordered = [...projects];
                  const [moved] = reordered.splice(fromIndex, 1);
                  reordered.splice(toIndex, 0, moved);
                  setProjects(reordered);
                  // Persist new order
                  await Promise.all(
                    reordered.map((p, i) =>
                      supabase.from('web_projects').update({ display_order: i }).eq('id', p.id)
                    )
                  );
                  toast({ title: 'Order updated' });
                }}
                className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 cursor-grab active:cursor-grabbing transition-all"
              >
                <GripVertical className="w-5 h-5 text-muted-foreground shrink-0" />
                <div className="w-48 shrink-0">
                  <BrowserMockup
                    url={project.live_url}
                    screenshotUrl={project.screenshot_url}
                    className="rounded-lg border-0"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-bold text-foreground truncate">{project.title}</h3>
                    {project.is_featured && (
                      <span className="text-xs px-2 py-0.5 bg-accent text-accent-foreground rounded-full whitespace-nowrap">
                        Featured
                      </span>
                    )}
                  </div>
                  <span className="text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full inline-block">
                    {project.category}
                  </span>
                  <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(project)} className="gap-1.5">
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(project.id)} className="gap-1.5 text-destructive hover:text-destructive">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
