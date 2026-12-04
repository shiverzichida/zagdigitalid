import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { getServerEnv } from './env';

export const ADMIN_COOKIE_NAME = 'zag_admin_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

interface SessionPayload {
  u: string;
  exp: number;
}

function sha256Buffer(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

function constantTimeStringEqual(a: string, b: string): boolean {
  const aHash = sha256Buffer(a);
  const bHash = sha256Buffer(b);
  return timingSafeEqual(aHash, bHash);
}

export function isAdminConfigured(): boolean {
  const password = getServerEnv('ADMIN_PASSWORD')?.trim();
  const secret = getServerEnv('ADMIN_SESSION_SECRET')?.trim();
  return Boolean(password && secret);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  if (!isAdminConfigured()) return false;

  const expectedUser = (getServerEnv('ADMIN_USERNAME') || 'admin').trim();
  const expectedPass = getServerEnv('ADMIN_PASSWORD')!;

  const userMatches = constantTimeStringEqual(username.trim(), expectedUser);
  const passMatches = constantTimeStringEqual(password, expectedPass);
  return userMatches && passMatches;
}

function signPayload(encodedPayload: string, secret: string): string {
  return createHmac('sha256', secret).update(encodedPayload, 'utf8').digest('base64url');
}

export function createSessionToken(username: string): string {
  const secret = getServerEnv('ADMIN_SESSION_SECRET')?.trim();
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured');
  }

  const payload: SessionPayload = {
    u: username,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signPayload(encodedPayload, secret);
  return `${encodedPayload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token) return null;
  const secret = getServerEnv('ADMIN_SESSION_SECRET')?.trim();
  if (!secret) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = signPayload(encodedPayload, secret);
  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const raw = Buffer.from(encodedPayload, 'base64url').toString('utf8');
    const parsed = JSON.parse(raw) as SessionPayload;
    if (!parsed || typeof parsed.u !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (parsed.exp <= Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function isAdminRequest(cookies: AstroCookies): boolean {
  const token = cookies.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token) !== null;
}

export function setAdminSessionCookie(
  cookies: AstroCookies,
  token: string,
  isSecure: boolean
): void {
  cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export function clearAdminSessionCookie(cookies: AstroCookies): void {
  cookies.delete(ADMIN_COOKIE_NAME, {
    path: '/',
  });
}
