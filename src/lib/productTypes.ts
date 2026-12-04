export type StockStatus = 'ready_stock' | 'pre_order' | 'out_of_stock';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  brand: string;
  sku: string;
  price_incl_tax: number;
  is_tax_inclusive: boolean;
  dpp_nilai_lain: number | null;
  ppn_amount: number | null;
  dpp_pph: number | null;
  stock_status: StockStatus;
  stock_qty: number;
  item_type: string;
  classification: string;
  origin_label: string;
  umkm_label: string;
  condition_label: string;
  weight_grams: number | null;
  dimensions: string;
  unit: string;
  warranty: string;
  specs: ProductSpec[];
  description: string;
  image_url: string;
  gallery_urls: string[];
  siplah_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface StoreSettings {
  id: number;
  store_name: string;
  store_tagline: string;
  store_location: string;
  store_siplah_url: string;
  whatsapp_number: string;
  updated_at: string;
}

export interface ProductCategoryCount {
  name: string;
  count: number;
}

export interface ProductListResult {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categories: ProductCategoryCount[];
}

export interface ProductInput {
  slug?: string;
  name: string;
  category: string;
  brand: string;
  sku: string;
  price_incl_tax: number;
  is_tax_inclusive: boolean;
  dpp_nilai_lain: number | null;
  ppn_amount: number | null;
  dpp_pph: number | null;
  stock_status: StockStatus;
  stock_qty: number;
  item_type: string;
  classification: string;
  origin_label: string;
  umkm_label: string;
  condition_label: string;
  weight_grams: number | null;
  dimensions: string;
  unit: string;
  warranty: string;
  specs: ProductSpec[];
  description: string;
  image_url: string;
  gallery_urls: string[];
  siplah_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  id: 1,
  store_name: 'ZAG Digital Indonesia',
  store_tagline: 'Penyedia Perangkat IT, Komputer & Solusi Digital Sekolah',
  store_location: 'Indonesia',
  store_siplah_url: '',
  whatsapp_number: '6289619320345',
  updated_at: new Date(0).toISOString(),
};

export const SUGGESTED_CATEGORIES = [
  'Paket Bundling Sekolah',
  'Perangkat IT, Lab & ANBK',
  'Keamanan, Absensi & Smart School',
  'Jasa IT & Digitalisasi Sekolah',
  'Kebutuhan Rutin & Operasional',
  'Sarana & Prasarana Sekolah',
  'Komputer & Laptop',
  'Lainnya',
];

export const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  ready_stock: 'Ready Stock',
  pre_order: 'Pre-Order',
  out_of_stock: 'Stok Habis',
};
