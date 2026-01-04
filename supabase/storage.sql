-- STORAGE BUCKETS CONFIGURATION
-- Supabase Storage buckets for DILAY E-Commerce

-- Product images bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'product-images',
    'product-images',
    true,
    5242880, -- 5MB max
    ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Banner images bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'banners',
    'banners',
    true,
    5242880, -- 5MB max
    ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Category images bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'categories',
    'categories',
    true,
    3145728, -- 3MB max
    ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for product-images
CREATE POLICY "Product images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'product-images');

CREATE POLICY "Only admins can upload product images"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'product-images' AND
    auth.role() = 'authenticated' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

CREATE POLICY "Only admins can update product images"
ON storage.objects FOR UPDATE
USING (
    bucket_id = 'product-images' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

CREATE POLICY "Only admins can delete product images"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'product-images' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

-- Storage policies for banners
CREATE POLICY "Banners are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'banners');

CREATE POLICY "Only admins can upload banners"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'banners' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

CREATE POLICY "Only admins can update banners"
ON storage.objects FOR UPDATE
USING (
    bucket_id = 'banners' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

CREATE POLICY "Only admins can delete banners"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'banners' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

-- Storage policies for categories
CREATE POLICY "Category images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'categories');

CREATE POLICY "Only admins can upload category images"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'categories' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

CREATE POLICY "Only admins can update category images"
ON storage.objects FOR UPDATE
USING (
    bucket_id = 'categories' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

CREATE POLICY "Only admins can delete category images"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'categories' AND
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor')
    )
);

