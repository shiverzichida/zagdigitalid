import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../../lib/auth';
import { getServerEnv } from '../../../lib/env';
import { jsonResponse } from '../../../lib/http';

export const prerender = false;

const MAX_SIZE = 5 * 1024 * 1024;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdminRequest(cookies)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }

  const uploadUrl = getServerEnv('MEDIA_UPLOAD_URL')?.trim();
  const uploadToken = getServerEnv('MEDIA_UPLOAD_TOKEN')?.trim();
  if (!uploadUrl || !uploadToken) {
    return jsonResponse(
      { ok: false, error: 'MEDIA_UPLOAD_URL / MEDIA_UPLOAD_TOKEN belum dikonfigurasi di server.' },
      503
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ ok: false, error: 'Format form-data tidak valid.' }, 400);
  }

  const file = formData.get('file');
  const slugHint = String(formData.get('slug') || 'produk').trim();

  if (!(file instanceof File) || file.size === 0) {
    return jsonResponse({ ok: false, error: 'File gambar wajib dipilih.' }, 400);
  }
  if (file.size > MAX_SIZE) {
    return jsonResponse({ ok: false, error: 'Ukuran gambar maksimal 5 MB.' }, 400);
  }

  try {
    const buffer = await file.arrayBuffer();
    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
        'X-Upload-Token': uploadToken,
        'X-File-Slug': slugHint,
      },
      body: buffer,
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok || !data?.url) {
      return jsonResponse(
        { ok: false, error: data?.error || 'Upload ke server media VPS gagal.' },
        res.status >= 400 ? res.status : 502
      );
    }
    return jsonResponse({ ok: true, url: data.url, filename: data.filename }, 201);
  } catch (err) {
    console.error('[api/admin/upload] error:', err instanceof Error ? err.message : err);
    return jsonResponse({ ok: false, error: 'Gagal menghubungi server media VPS.' }, 502);
  }
};
