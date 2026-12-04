import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../../lib/auth';
import { jsonResponse } from '../../../lib/http';

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
  return jsonResponse({ authenticated: isAdminRequest(cookies) }, 200);
};
