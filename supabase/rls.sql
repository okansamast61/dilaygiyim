-- ROW LEVEL SECURITY POLICIES
-- Production-ready RLS for DILAY E-Commerce

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipping_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipping_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Helper function to get user role
CREATE OR REPLACE FUNCTION get_user_role(user_uuid UUID)
RETURNS user_role AS $$
BEGIN
    RETURN (SELECT role FROM user_profiles WHERE id = user_uuid);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = user_uuid AND role IN ('admin', 'editor')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- CATEGORIES
-- ============================================

-- Everyone can read active categories
CREATE POLICY "Categories are viewable by everyone"
ON categories FOR SELECT
USING (is_active = true);

-- Only admins/editors can manage categories
CREATE POLICY "Categories are manageable by admins"
ON categories FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- PRODUCTS
-- ============================================

-- Everyone can read active products
CREATE POLICY "Products are viewable by everyone"
ON products FOR SELECT
USING (is_active = true);

-- Only admins/editors can manage products
CREATE POLICY "Products are manageable by admins"
ON products FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- PRODUCT IMAGES
-- ============================================

-- Everyone can read product images for active products
CREATE POLICY "Product images are viewable by everyone"
ON product_images FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM products 
        WHERE products.id = product_images.product_id 
        AND products.is_active = true
    )
);

-- Only admins can manage images
CREATE POLICY "Product images are manageable by admins"
ON product_images FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- PRODUCT VARIANTS
-- ============================================

-- Everyone can read active variants
CREATE POLICY "Variants are viewable by everyone"
ON product_variants FOR SELECT
USING (
    is_active = true AND
    EXISTS (
        SELECT 1 FROM products 
        WHERE products.id = product_variants.product_id 
        AND products.is_active = true
    )
);

-- Only admins can manage variants
CREATE POLICY "Variants are manageable by admins"
ON product_variants FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Warehouse can update stock
CREATE POLICY "Variants stock updatable by warehouse"
ON product_variants FOR UPDATE
USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'warehouse')
    )
);

-- ============================================
-- USER PROFILES
-- ============================================

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
ON user_profiles FOR SELECT
USING (auth.uid() = id);

-- Users can update their own profile (limited fields)
CREATE POLICY "Users can update own profile"
ON user_profiles FOR UPDATE
USING (auth.uid() = id)
WITH CHECK (
    auth.uid() = id AND
    -- Prevent users from changing their own role
    role = (SELECT role FROM user_profiles WHERE id = auth.uid())
);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
ON user_profiles FOR SELECT
USING (is_admin(auth.uid()));

-- Admins can manage all profiles
CREATE POLICY "Admins can manage all profiles"
ON user_profiles FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Users can insert their own profile on signup
CREATE POLICY "Users can insert own profile"
ON user_profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- ============================================
-- ADDRESSES
-- ============================================

-- Users can manage their own addresses
CREATE POLICY "Users can manage own addresses"
ON addresses FOR ALL
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Admins can view all addresses
CREATE POLICY "Admins can view all addresses"
ON addresses FOR SELECT
USING (is_admin(auth.uid()));

-- ============================================
-- CARTS
-- ============================================

-- Users can manage their own carts
CREATE POLICY "Users can manage own carts"
ON carts FOR ALL
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- Guest carts via session_id (handled by application logic)
-- Note: Guest cart access controlled via session validation in app

-- ============================================
-- CART ITEMS
-- ============================================

-- Users can manage items in their own carts
CREATE POLICY "Users can manage own cart items"
ON cart_items FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM carts 
        WHERE carts.id = cart_items.cart_id 
        AND carts.user_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM carts 
        WHERE carts.id = cart_items.cart_id 
        AND carts.user_id = auth.uid()
    )
);

-- ============================================
-- ORDERS
-- ============================================

-- Users can view their own orders
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT
USING (user_id = auth.uid());

-- Users can create orders
CREATE POLICY "Users can create orders"
ON orders FOR INSERT
WITH CHECK (user_id = auth.uid() OR user_id IS NULL);

-- Admins can view all orders
CREATE POLICY "Admins can view all orders"
ON orders FOR SELECT
USING (is_admin(auth.uid()));

-- Admins and warehouse can update orders
CREATE POLICY "Orders updatable by staff"
ON orders FOR UPDATE
USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'editor', 'warehouse')
    )
);

-- ============================================
-- ORDER ITEMS
-- ============================================

-- Users can view items in their own orders
CREATE POLICY "Users can view own order items"
ON order_items FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM orders 
        WHERE orders.id = order_items.order_id 
        AND orders.user_id = auth.uid()
    )
);

-- Users can create order items for their orders
CREATE POLICY "Users can create own order items"
ON order_items FOR INSERT
WITH CHECK (
    EXISTS (
        SELECT 1 FROM orders 
        WHERE orders.id = order_items.order_id 
        AND (orders.user_id = auth.uid() OR orders.user_id IS NULL)
    )
);

-- Admins can view all order items
CREATE POLICY "Admins can view all order items"
ON order_items FOR SELECT
USING (is_admin(auth.uid()));

-- ============================================
-- SHIPPING COMPANIES
-- ============================================

-- Everyone can read active shipping companies
CREATE POLICY "Shipping companies are viewable by everyone"
ON shipping_companies FOR SELECT
USING (is_active = true);

-- Only admins can manage shipping companies
CREATE POLICY "Shipping companies manageable by admins"
ON shipping_companies FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- SHIPPING RATES
-- ============================================

-- Everyone can read active shipping rates
CREATE POLICY "Shipping rates are viewable by everyone"
ON shipping_rates FOR SELECT
USING (
    is_active = true AND
    EXISTS (
        SELECT 1 FROM shipping_companies 
        WHERE shipping_companies.id = shipping_rates.shipping_company_id 
        AND shipping_companies.is_active = true
    )
);

-- Only admins can manage rates
CREATE POLICY "Shipping rates manageable by admins"
ON shipping_rates FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- CAMPAIGNS
-- ============================================

-- Everyone can read active campaigns
CREATE POLICY "Campaigns are viewable by everyone"
ON campaigns FOR SELECT
USING (
    is_active = true AND
    (starts_at IS NULL OR starts_at <= NOW()) AND
    (ends_at IS NULL OR ends_at >= NOW())
);

-- Only admins/marketing can manage campaigns
CREATE POLICY "Campaigns manageable by admins"
ON campaigns FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'marketing')
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'marketing')
    )
);

-- ============================================
-- CAMPAIGN USAGE
-- ============================================

-- Users can view their own campaign usage
CREATE POLICY "Users can view own campaign usage"
ON campaign_usage FOR SELECT
USING (user_id = auth.uid());

-- Users can create campaign usage (when applying campaign)
CREATE POLICY "Users can create campaign usage"
ON campaign_usage FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Admins can view all usage
CREATE POLICY "Admins can view all campaign usage"
ON campaign_usage FOR SELECT
USING (is_admin(auth.uid()));

-- ============================================
-- COUPONS
-- ============================================

-- Everyone can read active coupons
CREATE POLICY "Coupons are viewable by everyone"
ON coupons FOR SELECT
USING (
    is_active = true AND
    (starts_at IS NULL OR starts_at <= NOW()) AND
    (ends_at IS NULL OR ends_at >= NOW())
);

-- Only admins/marketing can manage coupons
CREATE POLICY "Coupons manageable by admins"
ON coupons FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'marketing')
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM user_profiles 
        WHERE id = auth.uid() 
        AND role IN ('admin', 'marketing')
    )
);

-- ============================================
-- BANNERS
-- ============================================

-- Everyone can read active banners
CREATE POLICY "Banners are viewable by everyone"
ON banners FOR SELECT
USING (
    is_active = true AND
    (starts_at IS NULL OR starts_at <= NOW()) AND
    (ends_at IS NULL OR ends_at >= NOW())
);

-- Only admins can manage banners
CREATE POLICY "Banners manageable by admins"
ON banners FOR ALL
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- ============================================
-- FAVORITES
-- ============================================

-- Users can manage their own favorites
CREATE POLICY "Users can manage own favorites"
ON favorites FOR ALL
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- ============================================
-- NOTIFICATIONS
-- ============================================

-- Users can view and update their own notifications
CREATE POLICY "Users can manage own notifications"
ON notifications FOR ALL
USING (user_id = auth.uid())
WITH CHECK (user_id = auth.uid());

-- System can create notifications (via service role)
-- Handled by application with service role client

-- ============================================
-- REVIEWS
-- ============================================

-- Everyone can read approved reviews
CREATE POLICY "Reviews are viewable by everyone"
ON reviews FOR SELECT
USING (is_approved = true);

-- Users can create reviews for their orders
CREATE POLICY "Users can create reviews"
ON reviews FOR INSERT
WITH CHECK (
    user_id = auth.uid() AND
    EXISTS (
        SELECT 1 FROM orders 
        WHERE orders.id = reviews.order_id 
        AND orders.user_id = auth.uid()
        AND orders.order_status = 'delivered'
    )
);

-- Users can update their own reviews
CREATE POLICY "Users can update own reviews"
ON reviews FOR UPDATE
USING (user_id = auth.uid())
WITH CHECK (
    user_id = auth.uid() AND
    -- Prevent changing is_approved
    is_approved = (SELECT is_approved FROM reviews WHERE id = reviews.id)
);

-- Admins can approve reviews
CREATE POLICY "Admins can approve reviews"
ON reviews FOR UPDATE
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

