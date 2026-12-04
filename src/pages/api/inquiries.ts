import type { APIRoute } from 'astro';
import { isDatabaseConfigured, query } from '../../lib/db';
import { jsonResponse, parseJsonBody } from '../../lib/http';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, isDemo: true }, 200);
  }

  const body = await parseJsonBody(request);
  if (!body) {
    return jsonResponse({ ok: false, error: 'Payload JSON tidak valid.' }, 400);
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const projectType = typeof body.project_type === 'string' ? body.project_type.trim() : '';
  const estimatedBudget =
    typeof body.estimated_budget === 'string' ? body.estimated_budget.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !email || !phone || !message) {
    return jsonResponse(
      { ok: false, error: 'Nama, email, nomor WhatsApp, dan rincian kebutuhan wajib diisi.' },
      400
    );
  }

  try {
    await query(
      `INSERT INTO inquiries (name, email, phone, company, project_type, estimated_budget, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [name, email, phone, company, projectType, estimatedBudget, message]
    );
    return jsonResponse({ ok: true, isDemo: false }, 201);
  } catch (err) {
    console.error('[api/inquiries POST] error:', err instanceof Error ? err.message : err);
    return jsonResponse(
      { ok: false, error: 'Gagal menyimpan data konsultasi.' },
      500
    );
  }
};
