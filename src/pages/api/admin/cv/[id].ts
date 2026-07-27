// src/pages/api/admin/cv/[id].ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { head } from '@vercel/blob';
import { getDb } from '../../../../lib/db';
import { checkSession, unauthorizedRedirect } from '../../../../lib/admin-auth';

export const GET: APIRoute = async ({ params, request }) => {
  if (!checkSession(request)) return unauthorizedRedirect();

  const sql = getDb();
  const rows = await sql`
    SELECT cv_blob_pathname, cv_original_filename, cv_mime_type
    FROM job_applications WHERE id = ${params.id}
  `;
  const row = rows[0] as { cv_blob_pathname: string; cv_original_filename: string; cv_mime_type: string } | undefined;
  if (!row) return new Response('Not found', { status: 404 });

  const blobInfo = await head(row.cv_blob_pathname);
  const fileResponse = await fetch(blobInfo.url);
  const buffer = await fileResponse.arrayBuffer();

  return new Response(buffer, {
    status: 200,
    headers: {
      'Content-Type': row.cv_mime_type,
      'Content-Disposition': `attachment; filename="${row.cv_original_filename.replace(/"/g, '')}"`,
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
};