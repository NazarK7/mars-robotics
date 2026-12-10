// src/pages/api/admin/applications/[id].ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { del } from '@vercel/blob';
import { getDb } from '../../../../lib/db';
import { backToAdmin, checkSession, unauthorizedRedirect } from '../../../../lib/admin-auth';

export const POST: APIRoute = async ({ params, request }) => {
  if (!checkSession(request)) return unauthorizedRedirect();

  const id = params.id;
  const formData = await request.formData();
  const action = String(formData.get('_action') ?? '');
  const sql = getDb();

  // Azioni esplicite e non un interruttore: aprire il CV segna già la
  // candidatura come letta, e un interruttore cliccato da una pagina non
  // aggiornata la rimetterebbe tra le non lette.
  if (action === 'mark_read' || action === 'mark_unread') {
    const isRead = action === 'mark_read';
    await sql`UPDATE job_applications SET is_read = ${isRead} WHERE id = ${id}`;
    return backToAdmin(formData, `applications-${id}`);
  }

  if (action === 'delete') {
    const rows = await sql`
      SELECT cv_blob_pathname FROM job_applications WHERE id = ${id}
    `;
    const row = rows[0] as { cv_blob_pathname: string } | undefined;
    if (!row) return backToAdmin(formData, 'applications');

    // Prima il file, poi il record: se lo storage fallisce la candidatura
    // resta visibile e si può riprovare, invece di lasciare un CV orfano.
    try {
      await del(row.cv_blob_pathname);
    } catch (err) {
      console.error('Eliminazione blob CV fallita:', err);
      return backToAdmin(formData, `applications-${id}`, 'cv_delete_failed');
    }

    await sql`DELETE FROM job_applications WHERE id = ${id}`;
    return backToAdmin(formData, 'applications', 'application_deleted');
  }

  return new Response('Bad request', { status: 400 });
};
