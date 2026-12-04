import type { APIRoute } from 'astro';
import {
  createSessionToken,
  isAdminConfigured,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from '../../../lib/auth';
import { isSecureRequest, jsonResponse, parseJsonBody } from '../../../lib/http';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdminConfigured()) {
    return jsonResponse(
      { ok: false, error: 'Autentikasi admin belum dikonfigurasi di server.' },
      503
    );
  }

  const body = await parseJsonBody(request);
  if (!body) {
    return jsonResponse({ ok: false, error: 'Payload JSON tidak valid.' }, 400);
  }

  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username.trim() || !password) {
    return jsonResponse(
      { ok: false, error: 'Username dan password wajib diisi.' },
      400
    );
  }

  if (!verifyAdminCredentials(username, password)) {
    return jsonResponse(
      { ok: false, error: 'Username atau password salah.' },
      401
    );
  }

  const token = createSessionToken(username.trim());
  setAdminSessionCookie(cookies, token, isSecureRequest(request));

  return jsonResponse({ ok: true }, 200);
};
