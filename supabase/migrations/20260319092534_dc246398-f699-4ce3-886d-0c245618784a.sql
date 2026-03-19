
CREATE TABLE public.web_projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  live_url TEXT NOT NULL,
  screenshot_url TEXT,
  category TEXT NOT NULL DEFAULT 'Web Design',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.web_projects ENABLE ROW LEVEL SECURITY;

-- Public read access for published projects
CREATE POLICY "Anyone can view published web projects"
ON public.web_projects
FOR SELECT
USING (is_published = true);

-- Admin full access
CREATE POLICY "Admins can manage web projects"
ON public.web_projects
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));
