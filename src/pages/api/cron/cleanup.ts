export const prerender = false;

import type { APIRoute } from 'astro';
import { del } from '@vercel/blob';
import { getDb } from '../../../lib/db';

export const GET: APIRoute = async ({ request }) => {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const sql = getDb();

  const expiredCvs = await sql`
    SELECT id, cv_blob_pathname FROM job_applications
    WHERE created_at < now() - interval '12 months'
  `;
  for (const row of expiredCvs as { id: string; cv_blob_pathname: string }[]) {
    await del(row.cv_blob_pathname);
  }
  await sql`DELETE FROM job_applications WHERE created_at < now() - interval '12 months'`;
  await sql`DELETE FROM contact_submissions WHERE created_at < now() - interval '12 months'`;
  await sql`DELETE FROM rate_limits WHERE created_at < now() - interval '1 day'`;

  return new Response(JSON.stringify({ success: true, deletedCvs: expiredCvs.length }), { status: 200 });
};