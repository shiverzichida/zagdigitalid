import type { APIRoute } from 'astro';
import { isDatabaseConfigured, query } from '../../lib/db';
import { jsonResponse } from '../../lib/http';

export const prerender = false;

export const GET: APIRoute = async () => {
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, db: 'disconnected' }, 503);
  }

  try {
    await query('SELECT 1');
    return jsonResponse({ ok: true, db: 'connected' }, 200);
  } catch (err) {
    console.error('[api/health] DB check failed:', err instanceof Error ? err.message : err);
    return jsonResponse({ ok: false, db: 'disconnected' }, 503);
  }
};
