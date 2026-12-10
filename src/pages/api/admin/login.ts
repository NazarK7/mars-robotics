// src/pages/api/admin/login.ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '../../../lib/db';
import { getClientIp, hashIp, isRateLimited, recordAttempt } from '../../../lib/rate-limit';
import {
  adminRedirect,
  checkPassword,
  createSessionCookie,
  isAdminConfigured,
} from '../../../lib/admin-auth';

const ENDPOINT = 'admin_login';

export const POST: APIRoute = async ({ request }) => {
  if (!isAdminConfigured()) return adminRedirect('/admin/login/?error=config');

  const formData = await request.formData();
  const password = String(formData.get('password') ?? '');

  const sql = getDb();
  const ipHash = hashIp(getClientIp(request));

  // Contano solo i tentativi falliti: un login riuscito non deve consumare
  // il limite (prima Ciro si bloccava da solo dopo 5 accessi in un'ora).
  // Senza database il limite non è verificabile: accesso negato.
  try {
    if (await isRateLimited(sql, ipHash, ENDPOINT)) {
      return adminRedirect('/admin/login/?error=rate');
    }
    if (!checkPassword(password)) {
      await recordAttempt(sql, ipHash, ENDPOINT);
      return adminRedirect('/admin/login/?error=password');
    }
  } catch (err) {
    console.error('Login admin: database non raggiungibile', err);
    return adminRedirect('/admin/login/?error=db');
  }

  return adminRedirect('/admin/', { 'Set-Cookie': createSessionCookie() });
};
