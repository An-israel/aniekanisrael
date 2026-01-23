import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SiteContent {
  id: string;
  content_key: string;
  content_value: string;
  content_type: string;
  page: string;
  label: string;
}

// Cache to avoid repeated fetches
let contentCache: Record<string, string> = {};
let cachePromise: Promise<void> | null = null;

async function loadContent() {
  if (Object.keys(contentCache).length > 0) return;
  
  const { data, error } = await supabase
    .from('site_content')
    .select('content_key, content_value');
  
  if (!error && data) {
    contentCache = {};
    data.forEach((item) => {
      contentCache[item.content_key] = item.content_value;
    });
  }
}

export function useSiteContent(contentKey: string, fallback: string = ''): string {
  const [content, setContent] = useState<string>(contentCache[contentKey] || fallback);

  useEffect(() => {
    if (contentCache[contentKey]) {
      setContent(contentCache[contentKey]);
      return;
    }

    if (!cachePromise) {
      cachePromise = loadContent();
    }

    cachePromise.then(() => {
      setContent(contentCache[contentKey] || fallback);
    });
  }, [contentKey, fallback]);

  return content;
}

export function useSiteContentBatch(keys: string[], fallbacks: Record<string, string> = {}): Record<string, string> {
  const [content, setContent] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    keys.forEach(key => {
      initial[key] = contentCache[key] || fallbacks[key] || '';
    });
    return initial;
  });

  useEffect(() => {
    const hasAllCached = keys.every(key => contentCache[key]);
    
    if (hasAllCached) {
      const result: Record<string, string> = {};
      keys.forEach(key => {
        result[key] = contentCache[key];
      });
      setContent(result);
      return;
    }

    if (!cachePromise) {
      cachePromise = loadContent();
    }

    cachePromise.then(() => {
      const result: Record<string, string> = {};
      keys.forEach(key => {
        result[key] = contentCache[key] || fallbacks[key] || '';
      });
      setContent(result);
    });
  }, [keys.join(',')]);

  return content;
}

// Function to invalidate cache (call after admin updates)
export function invalidateSiteContentCache() {
  contentCache = {};
  cachePromise = null;
}
