// src/pages/api/admin/logout.ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { adminRedirect, clearSessionCookie } from '../../../lib/admin-auth';

export const POST: APIRoute = async () => {
  return adminRedirect('/admin/login/', { 'Set-Cookie': clearSessionCookie() });
};
