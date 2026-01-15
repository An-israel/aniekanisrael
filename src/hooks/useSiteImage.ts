import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SiteImage {
  id: string;
  label: string;
  location: string;
  image_url: string | null;
  alt_text: string | null;
}

export function useSiteImage(location: string) {
  const [image, setImage] = useState<SiteImage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchImage = async () => {
      const { data, error } = await supabase
        .from('site_images')
        .select('*')
        .eq('location', location)
        .maybeSingle();

      if (!error && data) {
        setImage(data);
      }
      setIsLoading(false);
    };

    fetchImage();

    // Subscribe to realtime updates for this image location
    const channel = supabase
      .channel(`site_images_${location}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'site_images',
          filter: `location=eq.${location}`,
        },
        (payload) => {
          if (payload.eventType === 'DELETE') {
            setImage(null);
          } else {
            setImage(payload.new as SiteImage);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [location]);

  return { image, isLoading };
}
