import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../lib/auth';
import { isDatabaseConfigured } from '../../lib/db';
import { jsonResponse, parseJsonBody } from '../../lib/http';
import {
  getStoreSettings,
  updateStoreSettings,
  validateStoreSettingsInput,
} from '../../lib/products';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const settings = await getStoreSettings();
    return jsonResponse({ ok: true, settings }, 200);
  } catch (err) {
    console.error('[api/store-settings GET] error:', err instanceof Error ? err.message : err);
    return jsonResponse(
      { ok: false, error: 'Gagal memuat pengaturan toko.' },
      500
    );
  }
};

export const PUT: APIRoute = async ({ request, cookies }) => {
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

  const parsed = validateStoreSettingsInput(body);
  if (parsed.errors || !parsed.data) {
    return jsonResponse(
      { ok: false, error: 'Validasi gagal.', errors: parsed.errors },
      400
    );
  }

  try {
    const updated = await updateStoreSettings(parsed.data);
    return jsonResponse({ ok: true, settings: updated }, 200);
  } catch (err) {
    console.error('[api/store-settings PUT] error:', err instanceof Error ? err.message : err);
    return jsonResponse(
      { ok: false, error: 'Gagal menyimpan pengaturan toko.' },
      500
    );
  }
};
