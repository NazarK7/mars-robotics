// src/pages/api/admin/cv/[id].ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { get } from '@vercel/blob';
import { getDb } from '../../../../lib/db';
import { ADMIN_HEADERS, checkSession, unauthorizedRedirect } from '../../../../lib/admin-auth';

/** Content-Disposition valido per qualunque nome file (RFC 6266 / 5987):
 *  fallback ASCII in `filename`, nome originale UTF-8 in `filename*`.
 *  Un nome come "CV_Łukasz.pdf" in un header semplice mandava in errore la risposta. */
function attachmentHeader(originalName: string): string {
  const clean = originalName.replace(/[\r\n"\\]/g, '').trim() || 'cv';
  const ascii = clean.normalize('NFKD').replace(/[^\x20-\x7e]/g, '_');
  const encoded = encodeURIComponent(clean).replace(
    /['()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encoded}`;
}

function notFound(message: string): Response {
  return new Response(message, {
    status: 404,
    headers: { ...ADMIN_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

export const GET: APIRoute = async ({ params, request }) => {
  if (!checkSession(request)) return unauthorizedRedirect();

  const sql = getDb();
  const rows = await sql`
    SELECT cv_blob_pathname, cv_original_filename, cv_mime_type
    FROM job_applications WHERE id = ${params.id}
  `;
  const row = rows[0] as
    | { cv_blob_pathname: string; cv_original_filename: string; cv_mime_type: string }
    | undefined;
  if (!row) return notFound('Candidatura non trovata.');

  // I CV sono salvati con access: 'private' (vedi api/apply.ts): vanno letti
  // con get() e il token dello store, non con un fetch() anonimo dell'URL.
  let blob: Awaited<ReturnType<typeof get>>;
  try {
    blob = await get(row.cv_blob_pathname, { access: 'private', useCache: false });
  } catch (err) {
    console.error('Lettura CV dallo storage fallita:', err);
    return new Response('Storage dei CV non raggiungibile. Riprova tra qualche minuto.', {
      status: 502,
      headers: { ...ADMIN_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
  if (!blob || blob.statusCode !== 200) return notFound('File del CV non trovato nello storage.');

  // Aprire il CV equivale ad aver letto la candidatura.
  await sql`UPDATE job_applications SET is_read = true WHERE id = ${params.id}`;

  return new Response(blob.stream, {
    status: 200,
    headers: {
      ...ADMIN_HEADERS,
      'Content-Type': row.cv_mime_type,
      'Content-Disposition': attachmentHeader(row.cv_original_filename),
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
