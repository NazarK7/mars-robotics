import { createHmac, timingSafeEqual } from 'node:crypto';
const isDev = import.meta.env.DEV;

const SESSION_COOKIE = 'mars_admin_session';
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000; // 8 ore

function sign(payload: string): string {
  return createHmac('sha256', process.env.SESSION_SECRET!).update(payload).digest('base64url');
}

export function createSessionCookie(): string {
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const value = `${expiresAt}.${sign(String(expiresAt))}`;
  const secure = isDev ? '' : ' Secure;';
  return `${SESSION_COOKIE}=${value}; HttpOnly;${secure} SameSite=Strict; Path=/; Max-Age=${SESSION_DURATION_MS / 1000}`;
}

export function clearSessionCookie(): string {
  const secure = isDev ? '' : ' Secure;';
  return `${SESSION_COOKIE}=; HttpOnly;${secure} SameSite=Strict; Path=/; Max-Age=0`;
}

export function checkPassword(password: string): boolean {
  const expected = Buffer.from(process.env.ADMIN_PASSWORD ?? '');
  const provided = Buffer.from(password ?? '');
  if (expected.length !== provided.length) return false;
  return timingSafeEqual(expected, provided);
}

export function checkSession(request: Request): boolean {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const match = cookieHeader.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`));
  if (!match) return false;

  const [payload, signature] = match[1].split('.');
  if (!payload || !signature) return false;

  const expectedSignature = sign(payload);
  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expectedSignature);
  if (sigBuffer.length !== expectedBuffer.length) return false;
  if (!timingSafeEqual(sigBuffer, expectedBuffer)) return false;

  const expiresAt = Number(payload);
  return Number.isFinite(expiresAt) && Date.now() < expiresAt;
}

export function unauthorizedRedirect(): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: '/admin/login/', 'X-Robots-Tag': 'noindex, nofollow' },
  });
}