import { query, isDatabaseConfigured } from './db';
import {
  DEFAULT_STORE_SETTINGS,
  type Product,
  type ProductCategoryCount,
  type ProductInput,
  type ProductListResult,
  type ProductSpec,
  type StockStatus,
  type StoreSettings,
} from './productTypes';
import { sanitizeHttpUrl, slugify } from './tax';

export type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'name_asc';

export interface ListProductsParams {
  q?: string;
  category?: string;
  stockStatus?: string;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
  includeUnpublished?: boolean;
}

interface RawProductRow {
  id: string | number;
  slug: string;
  name: string;
  category: string;
  brand: string;
  sku: string;
  price_incl_tax: string | number;
  is_tax_inclusive: boolean;
  dpp_nilai_lain: string | number | null;
  ppn_amount: string | number | null;
  dpp_pph: string | number | null;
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
  specs: unknown;
  description: string;
  image_url: string;
  gallery_urls: unknown;
  siplah_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: Date | string;
  updated_at: Date | string;
}

interface RawStoreRow {
  id: number;
  store_name: string;
  store_tagline: string;
  store_location: string;
  store_siplah_url: string;
  whatsapp_number: string;
  updated_at: Date | string;
}

function toIntOrNull(v: string | number | null | undefined): number | null {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.trunc(n) : null;
}

function parseSpecs(raw: unknown): ProductSpec[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      label: typeof item.label === 'string' ? item.label.trim() : '',
      value: typeof item.value === 'string' ? item.value.trim() : '',
    }))
    .filter((item) => item.label.length > 0 && item.value.length > 0);
}

function parseGallery(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is string => typeof item === 'string')
    .map((url) => sanitizeHttpUrl(url))
    .filter((url): url is string => Boolean(url));
}

function mapProductRow(row: RawProductRow): Product {
  return {
    id: Number(row.id),
    slug: row.slug,
    name: row.name,
    category: row.category || 'Lainnya',
    brand: row.brand || '',
    sku: row.sku || '',
    price_incl_tax: Number(row.price_incl_tax) || 0,
    is_tax_inclusive: Boolean(row.is_tax_inclusive),
    dpp_nilai_lain: toIntOrNull(row.dpp_nilai_lain),
    ppn_amount: toIntOrNull(row.ppn_amount),
    dpp_pph: toIntOrNull(row.dpp_pph),
    stock_status: row.stock_status,
    stock_qty: Number(row.stock_qty) || 0,
    item_type: row.item_type || 'Non Buku',
    classification: row.classification || 'Barang Umum',
    origin_label: row.origin_label || 'Buatan Indonesia',
    umkm_label: row.umkm_label || 'Barang UMKM',
    condition_label: row.condition_label || 'Barang Baru',
    weight_grams: toIntOrNull(row.weight_grams),
    dimensions: row.dimensions || '',
    unit: row.unit || 'Unit',
    warranty: row.warranty || '',
    specs: parseSpecs(row.specs),
    description: row.description || '',
    image_url: row.image_url || '',
    gallery_urls: parseGallery(row.gallery_urls),
    siplah_url: row.siplah_url,
    is_featured: Boolean(row.is_featured),
    is_published: Boolean(row.is_published),
    sort_order: Number(row.sort_order) || 0,
    created_at:
      row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
    updated_at:
      row.updated_at instanceof Date ? row.updated_at.toISOString() : String(row.updated_at),
  };
}

function mapStoreRow(row: RawStoreRow): StoreSettings {
  return {
    id: row.id,
    store_name: row.store_name,
    store_tagline: row.store_tagline,
    store_location: row.store_location,
    store_siplah_url: row.store_siplah_url || '',
    whatsapp_number: row.whatsapp_number || '6289619320345',
    updated_at:
      row.updated_at instanceof Date ? row.updated_at.toISOString() : String(row.updated_at),
  };
}

export async function getStoreSettings(): Promise<StoreSettings> {
  if (!isDatabaseConfigured()) {
    return DEFAULT_STORE_SETTINGS;
  }
  const result = await query<RawStoreRow>(
    'SELECT id, store_name, store_tagline, store_location, store_siplah_url, whatsapp_number, updated_at FROM store_settings WHERE id = 1 LIMIT 1'
  );
  if (result.rows.length === 0) {
    return DEFAULT_STORE_SETTINGS;
  }
  return mapStoreRow(result.rows[0]);
}

export interface StoreSettingsInput {
  store_name: string;
  store_tagline: string;
  store_location: string;
  store_siplah_url: string;
  whatsapp_number: string;
}

export function validateStoreSettingsInput(
  raw: Record<string, unknown>
): { data?: StoreSettingsInput; errors?: Record<string, string> } {
  const errors: Record<string, string> = {};
  const store_name = typeof raw.store_name === 'string' ? raw.store_name.trim() : '';
  const store_tagline = typeof raw.store_tagline === 'string' ? raw.store_tagline.trim() : '';
  const store_location = typeof raw.store_location === 'string' ? raw.store_location.trim() : '';
  const rawSiplahUrl =
    typeof raw.store_siplah_url === 'string' ? raw.store_siplah_url.trim() : '';
  const whatsappRaw =
    typeof raw.whatsapp_number === 'string' ? raw.whatsapp_number.replace(/[^\d]/g, '') : '';

  if (!store_name) {
    errors.store_name = 'Nama toko wajib diisi.';
  }
  if (!store_location) {
    errors.store_location = 'Lokasi toko wajib diisi.';
  }

  let store_siplah_url = '';
  if (rawSiplahUrl) {
    const safeUrl = sanitizeHttpUrl(rawSiplahUrl);
    if (!safeUrl) {
      errors.store_siplah_url = 'URL Toko SIPLah harus diawali http:// atau https://.';
    } else {
      store_siplah_url = safeUrl;
    }
  }

  if (!whatsappRaw || whatsappRaw.length < 8) {
    errors.whatsapp_number = 'Nomor WhatsApp tidak valid (contoh: 6289619320345).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    data: {
      store_name,
      store_tagline:
        store_tagline || 'Penyedia Perangkat IT, Komputer & Solusi Digital Sekolah',
      store_location,
      store_siplah_url,
      whatsapp_number: whatsappRaw,
    },
  };
}

export async function updateStoreSettings(input: StoreSettingsInput): Promise<StoreSettings> {
  const result = await query<RawStoreRow>(
    `INSERT INTO store_settings (id, store_name, store_tagline, store_location, store_siplah_url, whatsapp_number, updated_at)
     VALUES (1, $1, $2, $3, $4, $5, NOW())
     ON CONFLICT (id) DO UPDATE SET
       store_name = EXCLUDED.store_name,
       store_tagline = EXCLUDED.store_tagline,
       store_location = EXCLUDED.store_location,
       store_siplah_url = EXCLUDED.store_siplah_url,
       whatsapp_number = EXCLUDED.whatsapp_number,
       updated_at = NOW()
     RETURNING id, store_name, store_tagline, store_location, store_siplah_url, whatsapp_number, updated_at`,
    [
      input.store_name,
      input.store_tagline,
      input.store_location,
      input.store_siplah_url,
      input.whatsapp_number,
    ]
  );
  return mapStoreRow(result.rows[0]);
}

export async function listProducts(params: ListProductsParams = {}): Promise<ProductListResult> {
  const includeUnpublished = Boolean(params.includeUnpublished);
  const pageSize = Math.min(Math.max(Number(params.pageSize) || 12, 1), 100);
  const requestedPage = Math.max(Number(params.page) || 1, 1);

  const whereClauses: string[] = [];
  const values: unknown[] = [];

  if (!includeUnpublished) {
    whereClauses.push('is_published = TRUE');
  }

  const q = params.q?.trim();
  if (q) {
    values.push(`%${q}%`);
    const pIdx = values.length;
    whereClauses.push(
      `(name ILIKE $${pIdx} OR brand ILIKE $${pIdx} OR category ILIKE $${pIdx} OR sku ILIKE $${pIdx})`
    );
  }

  const category = params.category?.trim();
  if (category && category !== 'all') {
    values.push(category);
    whereClauses.push(`category = $${values.length}`);
  }

  const stock = params.stockStatus?.trim();
  if (stock && (stock === 'ready_stock' || stock === 'pre_order' || stock === 'out_of_stock')) {
    values.push(stock);
    whereClauses.push(`stock_status = $${values.length}`);
  }

  const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

  let orderSql = 'sort_order ASC, is_featured DESC, created_at DESC';
  switch (params.sort) {
    case 'price_asc':
      orderSql = 'price_incl_tax ASC, created_at DESC';
      break;
    case 'price_desc':
      orderSql = 'price_incl_tax DESC, created_at DESC';
      break;
    case 'name_asc':
      orderSql = 'name ASC';
      break;
    case 'newest':
    default:
      break;
  }

  const offset = (requestedPage - 1) * pageSize;
  const listValues = [...values, pageSize, offset];
  const catWhere = includeUnpublished ? '' : 'WHERE is_published = TRUE';

  const [countRes, rowsRes, catRes] = await Promise.all([
    query<{ total: string }>(
      `SELECT COUNT(*)::text AS total FROM products ${whereSql}`,
      values
    ),
    query<RawProductRow>(
      `SELECT * FROM products ${whereSql} ORDER BY ${orderSql} LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
      listValues
    ),
    query<{ name: string; count: string }>(
      `SELECT category AS name, COUNT(*)::text AS count FROM products ${catWhere} GROUP BY category ORDER BY COUNT(*) DESC, category ASC`
    ),
  ]);

  const total = Number(countRes.rows[0]?.total || 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requestedPage, totalPages);

  const categories: ProductCategoryCount[] = catRes.rows.map((r) => ({
    name: r.name || 'Lainnya',
    count: Number(r.count) || 0,
  }));

  return {
    items: rowsRes.rows.map(mapProductRow),
    total,
    page,
    pageSize,
    totalPages,
    categories,
  };
}

export async function getProductBySlug(
  slug: string,
  includeUnpublished = false
): Promise<Product | null> {
  const cleanSlug = slug.trim();
  if (!cleanSlug) return null;
  const sql = includeUnpublished
    ? 'SELECT * FROM products WHERE slug = $1 LIMIT 1'
    : 'SELECT * FROM products WHERE slug = $1 AND is_published = TRUE LIMIT 1';
  const res = await query<RawProductRow>(sql, [cleanSlug]);
  if (res.rows.length === 0) return null;
  return mapProductRow(res.rows[0]);
}

export async function getProductById(id: number): Promise<Product | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  const res = await query<RawProductRow>('SELECT * FROM products WHERE id = $1 LIMIT 1', [id]);
  if (res.rows.length === 0) return null;
  return mapProductRow(res.rows[0]);
}

export async function getRelatedProducts(
  category: string,
  excludeId: number,
  limit = 4
): Promise<Product[]> {
  const res = await query<RawProductRow>(
    `SELECT * FROM products
     WHERE is_published = TRUE AND id <> $1
     ORDER BY (CASE WHEN category = $2 THEN 0 ELSE 1 END), is_featured DESC, sort_order ASC, created_at DESC
     LIMIT $3`,
    [excludeId, category, limit]
  );
  return res.rows.map(mapProductRow);
}

async function generateUniqueSlug(baseText: string, excludeId?: number): Promise<string> {
  const base = slugify(baseText) || `produk-${Date.now()}`;
  let candidate = base;
  let suffix = 2;

  while (true) {
    const res = excludeId
      ? await query<{ id: number }>(
          'SELECT id FROM products WHERE slug = $1 AND id <> $2 LIMIT 1',
          [candidate, excludeId]
        )
      : await query<{ id: number }>('SELECT id FROM products WHERE slug = $1 LIMIT 1', [candidate]);

    if (res.rows.length === 0) {
      return candidate;
    }
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

function parseOptionalInt(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.floor(num);
}

export function validateProductInput(
  raw: Record<string, unknown>
): { data?: ProductInput; errors?: Record<string, string> } {
  const errors: Record<string, string> = {};

  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  if (!name) {
    errors.name = 'Nama produk wajib diisi.';
  }

  const rawSiplahUrl = typeof raw.siplah_url === 'string' ? raw.siplah_url.trim() : '';
  let siplahUrl = '';
  if (rawSiplahUrl) {
    const safeSiplah = sanitizeHttpUrl(rawSiplahUrl);
    if (!safeSiplah) {
      errors.siplah_url = 'Link produk SIPLah TokoLadang harus diawali http:// atau https://.';
    } else {
      siplahUrl = safeSiplah;
    }
  }

  const priceNum = Number(raw.price_incl_tax);
  if (!Number.isFinite(priceNum) || priceNum < 0) {
    errors.price_incl_tax = 'Harga produk harus berupa angka >= 0.';
  }

  const rawImageUrl = typeof raw.image_url === 'string' ? raw.image_url.trim() : '';
  let imageUrl = '';
  if (rawImageUrl) {
    const safeImg = sanitizeHttpUrl(rawImageUrl);
    if (!safeImg) {
      errors.image_url = 'URL gambar utama harus diawali http:// atau https://.';
    } else {
      imageUrl = safeImg;
    }
  }

  const rawStockStatus = typeof raw.stock_status === 'string' ? raw.stock_status.trim() : 'ready_stock';
  const stock_status: StockStatus =
    rawStockStatus === 'pre_order' || rawStockStatus === 'out_of_stock'
      ? rawStockStatus
      : 'ready_stock';

  const stockQtyNum = Number(raw.stock_qty ?? 1);
  const stock_qty =
    Number.isFinite(stockQtyNum) && stockQtyNum >= 0 ? Math.floor(stockQtyNum) : 0;

  let galleryUrls: string[] = [];
  if (Array.isArray(raw.gallery_urls)) {
    for (const item of raw.gallery_urls) {
      if (typeof item === 'string' && item.trim()) {
        const safe = sanitizeHttpUrl(item);
        if (safe) galleryUrls.push(safe);
      }
    }
  } else if (typeof raw.gallery_urls === 'string') {
    for (const line of raw.gallery_urls.split(/[\n,]+/)) {
      if (line.trim()) {
        const safe = sanitizeHttpUrl(line);
        if (safe) galleryUrls.push(safe);
      }
    }
  }
  galleryUrls = Array.from(new Set(galleryUrls));

  const specs = parseSpecs(raw.specs);

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  const slugInput = typeof raw.slug === 'string' ? raw.slug.trim() : '';

  return {
    data: {
      slug: slugInput ? slugify(slugInput) : undefined,
      name,
      category:
        typeof raw.category === 'string' && raw.category.trim()
          ? raw.category.trim()
          : 'Lainnya',
      brand: typeof raw.brand === 'string' ? raw.brand.trim() : '',
      sku: typeof raw.sku === 'string' ? raw.sku.trim() : '',
      price_incl_tax: Math.floor(priceNum),
      is_tax_inclusive: raw.is_tax_inclusive !== false,
      dpp_nilai_lain: parseOptionalInt(raw.dpp_nilai_lain),
      ppn_amount: parseOptionalInt(raw.ppn_amount),
      dpp_pph: parseOptionalInt(raw.dpp_pph),
      stock_status,
      stock_qty,
      item_type:
        typeof raw.item_type === 'string' && raw.item_type.trim()
          ? raw.item_type.trim()
          : 'Non Buku',
      classification:
        typeof raw.classification === 'string' && raw.classification.trim()
          ? raw.classification.trim()
          : 'Barang Umum',
      origin_label:
        typeof raw.origin_label === 'string' && raw.origin_label.trim()
          ? raw.origin_label.trim()
          : 'Buatan Indonesia',
      umkm_label:
        typeof raw.umkm_label === 'string' && raw.umkm_label.trim()
          ? raw.umkm_label.trim()
          : 'Barang UMKM',
      condition_label:
        typeof raw.condition_label === 'string' && raw.condition_label.trim()
          ? raw.condition_label.trim()
          : 'Barang Baru',
      weight_grams: parseOptionalInt(raw.weight_grams),
      dimensions: typeof raw.dimensions === 'string' ? raw.dimensions.trim() : '',
      unit: typeof raw.unit === 'string' && raw.unit.trim() ? raw.unit.trim() : 'Unit',
      warranty: typeof raw.warranty === 'string' ? raw.warranty.trim() : '',
      specs,
      description: typeof raw.description === 'string' ? raw.description.trim() : '',
      image_url: imageUrl,
      gallery_urls: galleryUrls,
      siplah_url: siplahUrl,
      is_featured: Boolean(raw.is_featured),
      is_published: raw.is_published !== false,
      sort_order: Number.isFinite(Number(raw.sort_order)) ? Math.trunc(Number(raw.sort_order)) : 0,
    },
  };
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const finalSlug = await generateUniqueSlug(input.slug || input.name);

  const res = await query<RawProductRow>(
    `INSERT INTO products (
      slug, name, category, brand, sku,
      price_incl_tax, is_tax_inclusive, dpp_nilai_lain, ppn_amount, dpp_pph,
      stock_status, stock_qty, item_type, classification, origin_label, umkm_label, condition_label,
      weight_grams, dimensions, unit, warranty, specs, description,
      image_url, gallery_urls, siplah_url, is_featured, is_published, sort_order
    ) VALUES (
      $1, $2, $3, $4, $5,
      $6, $7, $8, $9, $10,
      $11, $12, $13, $14, $15, $16, $17,
      $18, $19, $20, $21, $22::jsonb, $23,
      $24, $25::jsonb, $26, $27, $28, $29
    )
    RETURNING *`,
    [
      finalSlug,
      input.name,
      input.category,
      input.brand,
      input.sku,
      input.price_incl_tax,
      input.is_tax_inclusive,
      input.dpp_nilai_lain,
      input.ppn_amount,
      input.dpp_pph,
      input.stock_status,
      input.stock_qty,
      input.item_type,
      input.classification,
      input.origin_label,
      input.umkm_label,
      input.condition_label,
      input.weight_grams,
      input.dimensions,
      input.unit,
      input.warranty,
      JSON.stringify(input.specs),
      input.description,
      input.image_url,
      JSON.stringify(input.gallery_urls),
      input.siplah_url,
      input.is_featured,
      input.is_published,
      input.sort_order,
    ]
  );

  return mapProductRow(res.rows[0]);
}

export async function updateProduct(id: number, input: ProductInput): Promise<Product | null> {
  const existing = await getProductById(id);
  if (!existing) return null;

  const desiredSlugSource = input.slug ? input.slug : existing.slug;
  const finalSlug = await generateUniqueSlug(desiredSlugSource, id);

  const res = await query<RawProductRow>(
    `UPDATE products SET
      slug = $1,
      name = $2,
      category = $3,
      brand = $4,
      sku = $5,
      price_incl_tax = $6,
      is_tax_inclusive = $7,
      dpp_nilai_lain = $8,
      ppn_amount = $9,
      dpp_pph = $10,
      stock_status = $11,
      stock_qty = $12,
      item_type = $13,
      classification = $14,
      origin_label = $15,
      umkm_label = $16,
      condition_label = $17,
      weight_grams = $18,
      dimensions = $19,
      unit = $20,
      warranty = $21,
      specs = $22::jsonb,
      description = $23,
      image_url = $24,
      gallery_urls = $25::jsonb,
      siplah_url = $26,
      is_featured = $27,
      is_published = $28,
      sort_order = $29,
      updated_at = NOW()
     WHERE id = $30
     RETURNING *`,
    [
      finalSlug,
      input.name,
      input.category,
      input.brand,
      input.sku,
      input.price_incl_tax,
      input.is_tax_inclusive,
      input.dpp_nilai_lain,
      input.ppn_amount,
      input.dpp_pph,
      input.stock_status,
      input.stock_qty,
      input.item_type,
      input.classification,
      input.origin_label,
      input.umkm_label,
      input.condition_label,
      input.weight_grams,
      input.dimensions,
      input.unit,
      input.warranty,
      JSON.stringify(input.specs),
      input.description,
      input.image_url,
      JSON.stringify(input.gallery_urls),
      input.siplah_url,
      input.is_featured,
      input.is_published,
      input.sort_order,
      id,
    ]
  );

  if (res.rows.length === 0) return null;
  return mapProductRow(res.rows[0]);
}

export async function deleteProduct(id: number): Promise<boolean> {
  if (!Number.isInteger(id) || id <= 0) return false;
  const res = await query('DELETE FROM products WHERE id = $1', [id]);
  return (res.rowCount ?? 0) > 0;
}
