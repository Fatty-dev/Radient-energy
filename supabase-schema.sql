-- Supabase Schema for Radiant Energy Systems E-commerce
-- Run this in your Supabase SQL Editor
-- Simple schema for guest checkout (no customer auth)

-- Drop existing objects if they exist (run this first if you get "already exists" errors)
-- Drop functions first (CASCADE will drop dependent triggers)
DROP FUNCTION IF EXISTS generate_order_number() CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Drop all tables
DROP TABLE IF EXISTS solutions_challenges CASCADE;
DROP TABLE IF EXISTS solutions_system_flow CASCADE;
DROP TABLE IF EXISTS solutions_pillars CASCADE;
DROP TABLE IF EXISTS insights CASCADE;
DROP TABLE IF EXISTS partnerships CASCADE;
DROP TABLE IF EXISTS industries CASCADE;
DROP TABLE IF EXISTS admin_sessions CASCADE;
DROP TABLE IF EXISTS media CASCADE;
DROP TABLE IF EXISTS enquiries CASCADE;
DROP TABLE IF EXISTS site_settings CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;

-- Drop type
DROP TYPE IF EXISTS order_status CASCADE;

-- Create order status enum
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled');

-- Orders table (guest checkout only)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  guest_email TEXT NOT NULL,
  status order_status DEFAULT 'pending',
  subtotal DECIMAL(10, 2) NOT NULL,
  vat DECIMAL(10, 2) NOT NULL,
  shipping DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  shipping_address JSONB NOT NULL,
  billing_address JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order items table
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_part_no TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_orders_guest_email ON orders(guest_email);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate order number (only if not provided)
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
    NEW.order_number := 'RES-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_order_number
  BEFORE INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION generate_order_number();

-- Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (for guest checkout)
CREATE POLICY "Anyone can insert orders" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can insert order items" ON order_items FOR INSERT WITH CHECK (true);

-- Only admin can view/update/delete (via Supabase Dashboard with service key)

-- ═══════════════════════════════════════════════════════════════════════════════
-- ADMIN PANEL TABLES
-- ═══════════════════════════════════════════════════════════════════════════════

-- Products table (migrated from static TypeScript)
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  part_no TEXT NOT NULL,
  supplier_part_no TEXT,
  category TEXT NOT NULL CHECK (category IN ('ev-chargers', 'accessories', 'battery-storage')),
  subcategory TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image TEXT NOT NULL,
  description TEXT NOT NULL,
  features TEXT[] DEFAULT '{}',
  specifications JSONB DEFAULT '[]',
  warranty TEXT,
  notes TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_products_sort ON products(sort_order);

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Projects table (migrated from static TypeScript)
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  family TEXT NOT NULL CHECK (family IN ('parks', 'chargerezq')),
  status TEXT NOT NULL CHECK (status IN ('project', 'platform', 'concept')),
  status_label TEXT NOT NULL,
  featured BOOLEAN DEFAULT false,
  tagline TEXT NOT NULL,
  summary TEXT NOT NULL,
  home_summary TEXT NOT NULL,
  applications_line TEXT NOT NULL,
  image TEXT,
  image_alt TEXT NOT NULL,
  image_placeholder TEXT NOT NULL,
  concept JSONB NOT NULL,
  is_concept BOOLEAN DEFAULT false,
  combines JSONB NOT NULL,
  applications JSONB NOT NULL,
  status_panel JSONB NOT NULL,
  related TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_active ON projects(is_active);

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Site settings table (singleton pattern)
CREATE TABLE site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  description TEXT NOT NULL,
  tagline TEXT NOT NULL,
  address TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  linkedin TEXT,
  jurisdiction TEXT NOT NULL,
  company_number TEXT NOT NULL,
  year INTEGER DEFAULT 2026,
  disclaimer TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enquiries table (contact form submissions)
CREATE TABLE enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('investment', 'technology', 'delivery', 'project', 'public-sector', 'strategic')),
  name TEXT NOT NULL,
  organisation TEXT NOT NULL,
  email TEXT NOT NULL,
  country TEXT,
  message TEXT NOT NULL,
  project TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied', 'archived')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_enquiries_status ON enquiries(status);
CREATE INDEX idx_enquiries_created_at ON enquiries(created_at DESC);

CREATE TRIGGER update_enquiries_updated_at
  BEFORE UPDATE ON enquiries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Media table (uploaded files)
CREATE TABLE media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  filename TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size INTEGER NOT NULL,
  url TEXT NOT NULL,
  alt_text TEXT,
  folder TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_media_folder ON media(folder);
CREATE INDEX idx_media_created_at ON media(created_at DESC);

-- Admin sessions table (simple password auth)
CREATE TABLE admin_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token TEXT UNIQUE NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX idx_admin_sessions_token ON admin_sessions(token);
CREATE INDEX idx_admin_sessions_expires ON admin_sessions(expires_at);

-- Row Level Security for new tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_sessions ENABLE ROW LEVEL SECURITY;

-- Public read policies (for active items)
CREATE POLICY "Public read active products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active projects" ON projects FOR SELECT USING (is_active = true);
CREATE POLICY "Public read site settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read media" ON media FOR SELECT USING (true);

-- Insert policy for enquiries (from contact form)
CREATE POLICY "Anyone can submit enquiries" ON enquiries FOR INSERT WITH CHECK (true);

-- ═══════════════════════════════════════════════════════════════════════════════
-- CONTENT MANAGEMENT TABLES
-- ═══════════════════════════════════════════════════════════════════════════════

-- Industries table
CREATE TABLE industries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  text TEXT NOT NULL,
  relevant JSONB DEFAULT '[]', -- [{label: string, href: string}]
  show_on_home BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_industries_active ON industries(is_active);
CREATE INDEX idx_industries_sort ON industries(sort_order);

CREATE TRIGGER update_industries_updated_at
  BEFORE UPDATE ON industries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Partnerships (pathways) table
CREATE TABLE partnerships (
  id TEXT PRIMARY KEY, -- e.g., 'investors', 'technology'
  eyebrow TEXT NOT NULL,
  heading TEXT NOT NULL,
  intro TEXT NOT NULL,
  bullets TEXT[] DEFAULT '{}',
  note TEXT,
  cta TEXT NOT NULL,
  enquiry_type TEXT NOT NULL,
  show_on_home BOOLEAN DEFAULT false,
  home_title TEXT,
  home_text TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_partnerships_active ON partnerships(is_active);
CREATE INDEX idx_partnerships_sort ON partnerships(sort_order);

CREATE TRIGGER update_partnerships_updated_at
  BEFORE UPDATE ON partnerships
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insights (articles/blog) table
CREATE TABLE insights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT, -- markdown content for full article
  image TEXT,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'in_preparation', 'published')),
  published_at TIMESTAMPTZ,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_insights_slug ON insights(slug);
CREATE INDEX idx_insights_status ON insights(status);
CREATE INDEX idx_insights_active ON insights(is_active);

CREATE TRIGGER update_insights_updated_at
  BEFORE UPDATE ON insights
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Solutions pillars table
CREATE TABLE solutions_pillars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number TEXT NOT NULL, -- '01', '02', etc.
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL,
  icon TEXT NOT NULL, -- icon name
  tone TEXT NOT NULL CHECK (tone IN ('technology', 'capability')),
  tone_label TEXT NOT NULL,
  home_summary TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  connects TEXT NOT NULL,
  seen_in TEXT[] DEFAULT '{}', -- project slugs
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_solutions_pillars_slug ON solutions_pillars(slug);
CREATE INDEX idx_solutions_pillars_active ON solutions_pillars(is_active);

CREATE TRIGGER update_solutions_pillars_updated_at
  BEFORE UPDATE ON solutions_pillars
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Solutions system flow table
CREATE TABLE solutions_system_flow (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  step TEXT NOT NULL, -- '01 · Generate'
  title TEXT NOT NULL,
  text TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_solutions_system_flow_sort ON solutions_system_flow(sort_order);

CREATE TRIGGER update_solutions_system_flow_updated_at
  BEFORE UPDATE ON solutions_system_flow
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Solutions challenges table
CREATE TABLE solutions_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  text TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_solutions_challenges_sort ON solutions_challenges(sort_order);

CREATE TRIGGER update_solutions_challenges_updated_at
  BEFORE UPDATE ON solutions_challenges
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security for content tables
ALTER TABLE industries ENABLE ROW LEVEL SECURITY;
ALTER TABLE partnerships ENABLE ROW LEVEL SECURITY;
ALTER TABLE insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE solutions_pillars ENABLE ROW LEVEL SECURITY;
ALTER TABLE solutions_system_flow ENABLE ROW LEVEL SECURITY;
ALTER TABLE solutions_challenges ENABLE ROW LEVEL SECURITY;

-- Public read policies for content
CREATE POLICY "Public read active industries" ON industries FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active partnerships" ON partnerships FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active insights" ON insights FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active pillars" ON solutions_pillars FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active system flow" ON solutions_system_flow FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active challenges" ON solutions_challenges FOR SELECT USING (is_active = true);
