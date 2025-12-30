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
import { Plus, Pencil, Trash2, Calendar, MapPin } from 'lucide-react';

interface SpeakingEvent {
  id: string;
  title: string;
  event_name: string;
  location: string;
  event_date: string;
  description: string | null;
  image_url: string | null;
  is_upcoming: boolean;
  registration_url: string | null;
  is_published: boolean;
}

export default function AdminSpeaking() {
  const [events, setEvents] = useState<SpeakingEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<SpeakingEvent | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { toast } = useToast();

  // Form state
  const [title, setTitle] = useState('');
  const [eventName, setEventName] = useState('');
  const [location, setLocation] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isUpcoming, setIsUpcoming] = useState(false);
  const [registrationUrl, setRegistrationUrl] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  useEffect(() => {
    fetchEvents();
    if (searchParams.get('new') === 'true') {
      openNewDialog();
      setSearchParams({});
    }
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('speaking_events')
      .select('*')
      .order('event_date', { ascending: false });

    if (error) {
      toast({ title: "Error loading events", description: error.message, variant: "destructive" });
    } else {
      setEvents(data || []);
    }
    setIsLoading(false);
  };

  const openNewDialog = () => {
    setEditingEvent(null);
    setTitle('');
    setEventName('');
    setLocation('');
    setEventDate('');
    setDescription('');
    setImageUrl('');
    setIsUpcoming(false);
    setRegistrationUrl('');
    setIsPublished(true);
    setIsDialogOpen(true);
  };

  const openEditDialog = (event: SpeakingEvent) => {
    setEditingEvent(event);
    setTitle(event.title);
    setEventName(event.event_name);
    setLocation(event.location);
    setEventDate(event.event_date);
    setDescription(event.description || '');
    setImageUrl(event.image_url || '');
    setIsUpcoming(event.is_upcoming);
    setRegistrationUrl(event.registration_url || '');
    setIsPublished(event.is_published);
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    const eventData = {
      title,
      event_name: eventName,
      location,
      event_date: eventDate,
      description: description || null,
      image_url: imageUrl || null,
      is_upcoming: isUpcoming,
      registration_url: registrationUrl || null,
      is_published: isPublished,
    };

    if (editingEvent) {
      const { error } = await supabase
        .from('speaking_events')
        .update(eventData)
        .eq('id', editingEvent.id);

      if (error) {
        toast({ title: "Error updating event", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Event updated!" });
    } else {
      const { error } = await supabase
        .from('speaking_events')
        .insert([eventData]);

      if (error) {
        toast({ title: "Error creating event", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Event created!" });
    }

    setIsDialogOpen(false);
    fetchEvents();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event?')) return;

    const { error } = await supabase
      .from('speaking_events')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: "Error deleting event", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Event deleted!" });
      fetchEvents();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Speaking Events</h1>
            <p className="text-muted-foreground mt-1">Manage your speaking engagements and webinars</p>
          </div>
          <Button onClick={openNewDialog}>
            <Plus className="w-4 h-4 mr-2" />
            Add Event
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border rounded-xl">
            <p className="text-muted-foreground mb-4">No events yet</p>
            <Button onClick={openNewDialog}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Event
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
              >
                <div className="w-20 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  {event.image_url ? (
                    <img src={event.image_url} alt={event.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">{event.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(event.event_date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {event.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {event.is_upcoming && (
                    <span className="px-2 py-1 rounded-full text-xs bg-accent/10 text-accent">
                      Upcoming
                    </span>
                  )}
                  <span className={`px-2 py-1 rounded-full text-xs ${event.is_published ? 'bg-green-500/10 text-green-600' : 'bg-muted text-muted-foreground'}`}>
                    {event.is_published ? 'Published' : 'Draft'}
                  </span>
                  <Button variant="ghost" size="icon" onClick={() => openEditDialog(event)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(event.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Event Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingEvent ? 'Edit Event' : 'Add New Event'}</DialogTitle>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Event Image</Label>
                  <ImageUpload
                    currentUrl={imageUrl}
                    onUpload={setImageUrl}
                    folder="speaking"
                    aspectRatio="video"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Talk Title *</Label>
                    <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Your talk title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventName">Event Name *</Label>
                    <Input id="eventName" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="Conference or event name" />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Lagos, Nigeria or Online" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Event Date *</Label>
                  <Input id="eventDate" type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What was the talk about?" rows={3} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="registrationUrl">Registration URL (for upcoming events)</Label>
                <Input id="registrationUrl" value={registrationUrl} onChange={(e) => setRegistrationUrl(e.target.value)} placeholder="https://..." />
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch checked={isUpcoming} onCheckedChange={setIsUpcoming} />
                  <Label>Upcoming Event</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={isPublished} onCheckedChange={setIsPublished} />
                  <Label>Published</Label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSave} disabled={!title || !eventName || !location || !eventDate}>
                  {editingEvent ? 'Save Changes' : 'Create Event'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
