-- ZAG Digital Indonesia — SIPLah Catalog & Lead Database Schema
-- Target PostgreSQL 17+ (database: zag_digital)

CREATE TABLE IF NOT EXISTS store_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  store_name TEXT NOT NULL DEFAULT 'ZAG Digital Indonesia (CV IT Konsultan)',
  store_tagline TEXT NOT NULL DEFAULT 'Penyedia Perangkat IT, Komputer & Solusi Digital Sekolah',
  store_location TEXT NOT NULL DEFAULT 'Indonesia',
  store_siplah_url TEXT NOT NULL DEFAULT '',
  whatsapp_number TEXT NOT NULL DEFAULT '6289619320345',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO store_settings (id) VALUES (1)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Lainnya',
  brand TEXT NOT NULL DEFAULT '',
  sku TEXT NOT NULL DEFAULT '',
  price_incl_tax BIGINT NOT NULL CHECK (price_incl_tax >= 0),
  is_tax_inclusive BOOLEAN NOT NULL DEFAULT TRUE,
  dpp_nilai_lain BIGINT,
  ppn_amount BIGINT,
  dpp_pph BIGINT,
  stock_status TEXT NOT NULL DEFAULT 'ready_stock' CHECK (stock_status IN ('ready_stock', 'pre_order', 'out_of_stock')),
  stock_qty INTEGER NOT NULL DEFAULT 1 CHECK (stock_qty >= 0),
  item_type TEXT NOT NULL DEFAULT 'Non Buku',
  classification TEXT NOT NULL DEFAULT 'Barang Umum',
  origin_label TEXT NOT NULL DEFAULT 'Buatan Indonesia',
  umkm_label TEXT NOT NULL DEFAULT 'Barang UMKM',
  condition_label TEXT NOT NULL DEFAULT 'Barang Baru',
  weight_grams INTEGER,
  dimensions TEXT NOT NULL DEFAULT '',
  unit TEXT NOT NULL DEFAULT 'Unit',
  warranty TEXT NOT NULL DEFAULT '',
  specs JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  siplah_url TEXT NOT NULL DEFAULT '',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_published_sort
  ON products (is_published, sort_order ASC, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_products_category
  ON products (category);

CREATE TABLE IF NOT EXISTS inquiries (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  company TEXT DEFAULT '',
  project_type TEXT DEFAULT '',
  estimated_budget TEXT DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
