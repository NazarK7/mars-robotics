// src/pages/api/admin/contacts/[id].ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '../../../../lib/db';
import { backToAdmin, checkSession, unauthorizedRedirect } from '../../../../lib/admin-auth';

export const POST: APIRoute = async ({ params, request }) => {
  if (!checkSession(request)) return unauthorizedRedirect();

  const id = params.id;
  const formData = await request.formData();
  const action = String(formData.get('_action') ?? '');
  const sql = getDb();

  // Azioni esplicite e non un interruttore: ripetute (doppio clic, pagina
  // vecchia in un'altra scheda) danno sempre lo stesso risultato.
  if (action === 'mark_read' || action === 'mark_unread') {
    const isRead = action === 'mark_read';
    await sql`UPDATE contact_submissions SET is_read = ${isRead} WHERE id = ${id}`;
    return backToAdmin(formData, `contacts-${id}`);
  }

  if (action === 'delete') {
    await sql`DELETE FROM contact_submissions WHERE id = ${id}`;
    return backToAdmin(formData, 'contacts', 'contact_deleted');
  }

  return new Response('Bad request', { status: 400 });
};
