-- Create trusted_brands table for the Trusted By section
CREATE TABLE public.trusted_brands (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    logo_url TEXT,
    website_url TEXT,
    display_order INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.trusted_brands ENABLE ROW LEVEL SECURITY;

-- Public can view published brands
CREATE POLICY "Anyone can view published brands"
ON public.trusted_brands
FOR SELECT
USING (is_published = true);

-- Admins can manage brands
CREATE POLICY "Admins can manage brands"
ON public.trusted_brands
FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add trigger for updated_at
CREATE TRIGGER update_trusted_brands_updated_at
BEFORE UPDATE ON public.trusted_brands
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();