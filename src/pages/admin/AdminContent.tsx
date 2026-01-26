import { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Save, Loader2 } from 'lucide-react';
import { invalidateSiteContentCache } from '@/hooks/useSiteContent';

interface ContentItem {
  id: string;
  content_key: string;
  content_value: string;
  content_type: string;
  page: string;
  label: string;
}

const pages = [
  { id: 'home', label: 'Home Page' },
  { id: 'about', label: 'About Page' },
  { id: 'services', label: 'Services Page' },
  { id: 'portfolio', label: 'Portfolio Page' },
  { id: 'speaking', label: 'Speaking Page' },
  { id: 'coaching', label: 'Coaching Page' },
  { id: 'resources', label: 'Resources Page' },
  { id: 'contact', label: 'Contact Page' },
  { id: 'global', label: 'Global (Footer, etc.)' },
];

export default function AdminContent() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [editedValues, setEditedValues] = useState<Record<string, string>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchContent();
  }, []);

  async function fetchContent() {
    const { data, error } = await supabase
      .from('site_content')
      .select('*')
      .order('page')
      .order('label');

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to load content',
        variant: 'destructive',
      });
    } else {
      setContent(data || []);
      // Initialize edited values
      const values: Record<string, string> = {};
      data?.forEach(item => {
        values[item.id] = item.content_value;
      });
      setEditedValues(values);
    }
    setLoading(false);
  }

  async function saveContent(item: ContentItem) {
    const newValue = editedValues[item.id];
    if (newValue === item.content_value) return;

    setSaving(item.id);
    const { error } = await supabase
      .from('site_content')
      .update({ content_value: newValue })
      .eq('id', item.id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to save content',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Success',
        description: `"${item.label}" updated successfully`,
      });
      // Update local state
      setContent(prev => prev.map(c => 
        c.id === item.id ? { ...c, content_value: newValue } : c
      ));
      // Invalidate cache so frontend picks up changes
      invalidateSiteContentCache();
    }
    setSaving(null);
  }

  function handleValueChange(id: string, value: string) {
    setEditedValues(prev => ({ ...prev, [id]: value }));
  }

  function getContentForPage(pageId: string) {
    return content.filter(item => item.page === pageId);
  }

  function hasChanges(item: ContentItem) {
    return editedValues[item.id] !== item.content_value;
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Website Content</h1>
          <p className="text-muted-foreground mt-1">
            Edit all text and copy across your website
          </p>
        </div>

        <Tabs defaultValue="home" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/50 p-1">
            {pages.map(page => (
              <TabsTrigger 
                key={page.id} 
                value={page.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {page.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {pages.map(page => (
            <TabsContent key={page.id} value={page.id} className="mt-6">
              <div className="grid gap-4">
                {getContentForPage(page.id).map(item => (
                  <Card key={item.id} className="border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-medium">
                          {item.label}
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground">
                            {item.content_type}
                          </span>
                          {hasChanges(item) && (
                            <span className="text-xs px-2 py-1 bg-amber-500/20 text-amber-600 rounded-full">
                              Unsaved
                            </span>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-3">
                        {item.content_type === 'paragraph' ? (
                          <Textarea
                            value={editedValues[item.id] || ''}
                            onChange={(e) => handleValueChange(item.id, e.target.value)}
                            rows={4}
                            className="flex-1"
                          />
                        ) : (
                          <Input
                            value={editedValues[item.id] || ''}
                            onChange={(e) => handleValueChange(item.id, e.target.value)}
                            className="flex-1"
                          />
                        )}
                        <Button
                          onClick={() => saveContent(item)}
                          disabled={saving === item.id || !hasChanges(item)}
                          size="icon"
                          variant={hasChanges(item) ? "default" : "outline"}
                        >
                          {saving === item.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Key: {item.content_key}
                      </p>
                    </CardContent>
                  </Card>
                ))}

                {getContentForPage(page.id).length === 0 && (
                  <Card className="border-dashed">
                    <CardContent className="py-8 text-center text-muted-foreground">
                      No content items for this page yet.
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </AdminLayout>
  );
}
