export const prerender = false;

import type { APIRoute } from 'astro';
import { del } from '@vercel/blob';
import { getDb } from '../../../lib/db';

export const GET: APIRoute = async ({ request }) => {
  // Senza CRON_SECRET il confronto sarebbe con "Bearer undefined": chiunque
  // potrebbe avviare la pulizia. Variabile mancante = sempre rifiutato.
  const secret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('authorization');
  if (!secret || authHeader !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const sql = getDb();

  const expiredCvs = await sql`
    SELECT id, cv_blob_pathname FROM job_applications
    WHERE created_at < now() - interval '12 months'
  `;
  // Un'unica chiamata per tutti i file. Se fallisce, la funzione si ferma
  // prima di cancellare i record: al giro successivo si riprova, e nessun CV
  // resta nello storage senza la sua candidatura.
  // Si cancellano esattamente i record letti sopra (per id): con un secondo
  // confronto su now() un record scaduto nel frattempo perderebbe il suo file.
  const expired = expiredCvs as { id: string; cv_blob_pathname: string }[];
  if (expired.length > 0) {
    await del(expired.map((row) => row.cv_blob_pathname));
    await sql`DELETE FROM job_applications WHERE id = ANY(${expired.map((row) => row.id)})`;
  }
  await sql`DELETE FROM contact_submissions WHERE created_at < now() - interval '12 months'`;
  await sql`DELETE FROM rate_limits WHERE created_at < now() - interval '1 day'`;

  return new Response(JSON.stringify({ success: true, deletedCvs: expiredCvs.length }), { status: 200 });
};