import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../../lib/auth';
import { isDatabaseConfigured, query } from '../../../lib/db';
import { jsonResponse, parseJsonBody } from '../../../lib/http';
import { createProduct, validateProductInput } from '../../../lib/products';
import { sanitizeHttpUrl } from '../../../lib/tax';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdminRequest(cookies)) {
    return jsonResponse({ ok: false, error: 'Unauthorized.' }, 401);
  }
  if (!isDatabaseConfigured()) {
    return jsonResponse({ ok: false, error: 'Database belum terhubung.' }, 503);
  }

  const body = await parseJsonBody(request);
  const rows = Array.isArray(body?.rows) ? body.rows : null;
  if (!rows || rows.length === 0) {
    return jsonResponse({ ok: false, error: 'Tidak ada baris CSV untuk diproses.' }, 400);
  }
  if (rows.length > 200) {
    return jsonResponse({ ok: false, error: 'Maksimal 200 baris per sekali import.' }, 400);
  }

  let updated = 0;
  let created = 0;
  const skipped: string[] = [];

  for (let i = 0; i < rows.length; i++) {
    const raw = rows[i] as Record<string, unknown>;
    const idNum = Number(raw.id);
    const slugStr = typeof raw.slug === 'string' ? raw.slug.trim() : '';

    try {
      let existingId: number | null = null;
      if (Number.isInteger(idNum) && idNum > 0) {
        const found = await query<{ id: number }>('SELECT id FROM products WHERE id = $1 LIMIT 1', [idNum]);
        if (found.rows.length > 0) existingId = Number(found.rows[0].id);
      } else if (slugStr) {
        const found = await query<{ id: number }>('SELECT id FROM products WHERE slug = $1 LIMIT 1', [slugStr]);
        if (found.rows.length > 0) existingId = Number(found.rows[0].id);
      }

      if (existingId) {
        const sets: string[] = [];
        const vals: unknown[] = [];

        if (typeof raw.name === 'string' && raw.name.trim()) {
          vals.push(raw.name.trim());
          sets.push(`name = $${vals.length}`);
        }
        if (typeof raw.category === 'string' && raw.category.trim()) {
          vals.push(raw.category.trim());
          sets.push(`category = $${vals.length}`);
        }
        if (raw.price_incl_tax !== undefined && raw.price_incl_tax !== '') {
          const price = Number(raw.price_incl_tax);
          if (Number.isFinite(price) && price >= 0) {
            vals.push(Math.floor(price));
            sets.push(`price_incl_tax = $${vals.length}`);
          }
        }
        if (typeof raw.stock_status === 'string') {
          const st = raw.stock_status.trim();
          if (st === 'ready_stock' || st === 'pre_order' || st === 'out_of_stock') {
            vals.push(st);
            sets.push(`stock_status = $${vals.length}`);
          }
        }
        if (raw.stock_qty !== undefined && raw.stock_qty !== '') {
          const qty = Number(raw.stock_qty);
          if (Number.isFinite(qty) && qty >= 0) {
            vals.push(Math.floor(qty));
            sets.push(`stock_qty = $${vals.length}`);
          }
        }
        if (typeof raw.siplah_url === 'string') {
          const trimmed = raw.siplah_url.trim();
          if (!trimmed) {
            vals.push('');
            sets.push(`siplah_url = $${vals.length}`);
          } else {
            const safe = sanitizeHttpUrl(trimmed);
            if (safe) {
              vals.push(safe);
              sets.push(`siplah_url = $${vals.length}`);
            }
          }
        }
        if (typeof raw.image_url === 'string') {
          const trimmed = raw.image_url.trim();
          if (!trimmed) {
            vals.push('');
            sets.push(`image_url = $${vals.length}`);
          } else {
            const safe = sanitizeHttpUrl(trimmed);
            if (safe) {
              vals.push(safe);
              sets.push(`image_url = $${vals.length}`);
            }
          }
        }
        if (raw.is_published !== undefined && raw.is_published !== '') {
          const pub =
            raw.is_published === true ||
            String(raw.is_published).trim().toLowerCase() === 'true' ||
            String(raw.is_published).trim() === '1';
          vals.push(pub);
          sets.push(`is_published = $${vals.length}`);
        }

        if (sets.length > 0) {
          sets.push('updated_at = NOW()');
          vals.push(existingId);
          await query(`UPDATE products SET ${sets.join(', ')} WHERE id = $${vals.length}`, vals);
          updated += 1;
        }
      } else {
        const parsed = validateProductInput(raw);
        if (parsed.data) {
          await createProduct(parsed.data);
          created += 1;
        } else {
          skipped.push(`Baris ${i + 2}: data tidak lengkap`);
        }
      }
    } catch {
      skipped.push(`Baris ${i + 2}: gagal diproses`);
    }
  }

  return jsonResponse({ ok: true, updated, created, skipped }, 200);
};
