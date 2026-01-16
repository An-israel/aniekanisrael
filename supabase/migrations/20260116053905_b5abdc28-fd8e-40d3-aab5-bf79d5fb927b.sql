-- Create coaching_products table for managing coaching offerings
CREATE TABLE public.coaching_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  product_type TEXT NOT NULL, -- 'coaching_session', 'strategic_call', 'brand_strategy', 'audio_course', 'ebook', 'group_coaching'
  duration TEXT, -- e.g., '60 min', '30-45 min', '90 min'
  price NUMERIC(10, 2) NOT NULL,
  thumbnail_url TEXT,
  booking_url TEXT, -- optional external booking link
  is_published BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.coaching_products ENABLE ROW LEVEL SECURITY;

-- Public can view published products
CREATE POLICY "Anyone can view published coaching products" 
ON public.coaching_products 
FOR SELECT 
USING (is_published = true);

-- Only admins can manage products
CREATE POLICY "Admins can manage coaching products" 
ON public.coaching_products 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_roles.user_id = auth.uid()
    AND user_roles.role = 'admin'
  )
);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_coaching_products_updated_at
BEFORE UPDATE ON public.coaching_products
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();