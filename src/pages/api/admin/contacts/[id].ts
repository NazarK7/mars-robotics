// src/pages/api/admin/contacts/[id].ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '../../../../lib/db';
import { checkSession, unauthorizedRedirect } from '../../../../lib/admin-auth';

export const POST: APIRoute = async ({ params, request }) => {
  if (!checkSession(request)) return unauthorizedRedirect();

  const id = params.id;
  const formData = await request.formData();
  const action = String(formData.get('_action') ?? '');
  const sql = getDb();

  if (action === 'toggle_read') {
    await sql`UPDATE contact_submissions SET is_read = NOT is_read WHERE id = ${id}`;
    return new Response(null, { status: 302, headers: { Location: '/admin/' } });
  }

  if (action === 'delete') {
    await sql`DELETE FROM contact_submissions WHERE id = ${id}`;
    return new Response(null, { status: 302, headers: { Location: '/admin/' } });
  }

  return new Response('Bad request', { status: 400 });
};