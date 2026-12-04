import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../../lib/auth';
import { isDatabaseConfigured } from '../../../lib/db';
import { jsonResponse, parseJsonBody } from '../../../lib/http';
import {
  createProduct,
  listProducts,
  validateProductInput,
  type SortOption,
} from '../../../lib/products';

export const prerender = false;

const ALLOWED_SORTS = new Set<SortOption>(['newest', 'price_asc', 'price_desc', 'name_asc']);

export const GET: APIRoute = async ({ url, cookies }) => {
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, error: 'Database belum dikonfigurasi.' }, 503);
  }

  const q = url.searchParams.get('q') || undefined;
  const category = url.searchParams.get('category') || undefined;
  const stockStatus = url.searchParams.get('stock') || undefined;
  const rawSort = (url.searchParams.get('sort') || 'newest') as SortOption;
  const sort: SortOption = ALLOWED_SORTS.has(rawSort) ? rawSort : 'newest';
  const page = Number(url.searchParams.get('page') || 1);
  const pageSize = Number(url.searchParams.get('pageSize') || 12);
  const wantsUnpublished = url.searchParams.get('includeUnpublished') === '1';
  const includeUnpublished = wantsUnpublished && isAdminRequest(cookies);

  try {
    const result = await listProducts({
      q,
      category,
      stockStatus,
      sort,
      page,
      pageSize,
      includeUnpublished,
    });
    const cacheHeader = includeUnpublished
      ? 'no-store'
      : 'public, s-maxage=60, stale-while-revalidate=300';
    return jsonResponse({ ok: true, ...result }, 200, cacheHeader);
  } catch (err) {
    console.error('[api/products GET] error:', err instanceof Error ? err.message : err);
    return jsonResponse(
      { ok: false, error: 'Gagal memuat daftar produk dari database.' },
      500
    );
  }
};

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdminRequest(cookies)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, error: 'Database belum terhubung.' }, 503);
  }

  const body = await parseJsonBody(request);
  if (!body) {
    return jsonResponse({ ok: false, error: 'Payload JSON tidak valid.' }, 400);
  }

  const parsed = validateProductInput(body);
  if (parsed.errors || !parsed.data) {
    return jsonResponse(
      { ok: false, error: 'Data produk belum lengkap atau tidak valid.', errors: parsed.errors },
      400
    );
  }

  try {
    const product = await createProduct(parsed.data);
    return jsonResponse({ ok: true, product }, 201);
  } catch (err) {
    console.error('[api/products POST] error:', err instanceof Error ? err.message : err);
    return jsonResponse({ ok: false, error: 'Gagal menyimpan produk baru.' }, 500);
  }
};
