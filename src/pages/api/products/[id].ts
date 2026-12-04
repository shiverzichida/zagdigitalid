import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../../lib/auth';
import { isDatabaseConfigured } from '../../../lib/db';
import { jsonResponse, parseJsonBody } from '../../../lib/http';
import {
  deleteProduct,
  getProductById,
  updateProduct,
  validateProductInput,
} from '../../../lib/products';

export const prerender = false;

function parseId(param: string | undefined): number | null {
  const num = Number(param);
  return Number.isInteger(num) && num > 0 ? num : null;
}

export const GET: APIRoute = async ({ params, cookies }) => {
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, error: 'Database belum dikonfigurasi.' }, 503);
  }

  const id = parseId(params.id);
  if (!id) {
    return jsonResponse({ ok: false, error: 'ID produk tidak valid.' }, 400);
  }

  try {
    const product = await getProductById(id);
    if (!product || (!product.is_published && !isAdminRequest(cookies))) {
      return jsonResponse({ ok: false, error: 'Produk tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true, product }, 200);
  } catch (err) {
    console.error('[api/products/:id GET] error:', err instanceof Error ? err.message : err);
    return jsonResponse({ ok: false, error: 'Gagal memuat detail produk.' }, 500);
  }
};

export const PUT: APIRoute = async ({ params, request, cookies }) => {
  if (!isAdminRequest(cookies)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, error: 'Database belum terhubung.' }, 503);
  }

  const id = parseId(params.id);
  if (!id) {
    return jsonResponse({ ok: false, error: 'ID produk tidak valid.' }, 400);
  }

  const body = await parseJsonBody(request);
  if (!body) {
    return jsonResponse({ ok: false, error: 'Payload JSON tidak valid.' }, 400);
  }

  const parsed = validateProductInput(body);
  if (parsed.errors || !parsed.data) {
    return jsonResponse(
      { ok: false, error: 'Data produk tidak valid.', errors: parsed.errors },
      400
    );
  }

  try {
    const updated = await updateProduct(id, parsed.data);
    if (!updated) {
      return jsonResponse({ ok: false, error: 'Produk tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true, product: updated }, 200);
  } catch (err) {
    console.error('[api/products/:id PUT] error:', err instanceof Error ? err.message : err);
    return jsonResponse({ ok: false, error: 'Gagal memperbarui produk.' }, 500);
  }
};

export const DELETE: APIRoute = async ({ params, cookies }) => {
  if (!isAdminRequest(cookies)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, error: 'Database belum terhubung.' }, 503);
  }

  const id = parseId(params.id);
  if (!id) {
    return jsonResponse({ ok: false, error: 'ID produk tidak valid.' }, 400);
  }

  try {
    const deleted = await deleteProduct(id);
    if (!deleted) {
      return jsonResponse({ ok: false, error: 'Produk tidak ditemukan.' }, 404);
    }
    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error('[api/products/:id DELETE] error:', err instanceof Error ? err.message : err);
    return jsonResponse({ ok: false, error: 'Gagal menghapus produk.' }, 500);
  }
};
