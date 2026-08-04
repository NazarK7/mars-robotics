// src/pages/api/admin/applications/[id].ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { del } from '@vercel/blob';
import { getDb } from '../../../../lib/db';
import { checkSession, unauthorizedRedirect } from '../../../../lib/admin-auth';

export const POST: APIRoute = async ({ params, request }) => {
  if (!checkSession(request)) return unauthorizedRedirect();

  const id = params.id;
  const formData = await request.formData();
  const action = String(formData.get('_action') ?? '');
  const sql = getDb();

  if (action === 'toggle_read') {
    await sql`UPDATE job_applications SET is_read = NOT is_read WHERE id = ${id}`;
    return new Response(null, { status: 302, headers: { Location: '/admin/' } });
  }

  if (action === 'delete') {
    const rows = await sql`
      SELECT cv_blob_pathname FROM job_applications WHERE id = ${id}
    `;
    const row = rows[0] as { cv_blob_pathname: string } | undefined;
    if (!row) {
      return new Response(null, { status: 302, headers: { Location: '/admin/' } });
    }

    try {
      await del(row.cv_blob_pathname);
    } catch (err) {
      console.error('Eliminazione blob CV fallita:', err);
      return new Response(null, {
        status: 302,
        headers: { Location: '/admin/?error=cv_delete_failed' },
      });
    }

    await sql`DELETE FROM job_applications WHERE id = ${id}`;
    return new Response(null, { status: 302, headers: { Location: '/admin/' } });
  }

  return new Response('Bad request', { status: 400 });
};