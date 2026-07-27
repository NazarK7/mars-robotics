export const prerender = false;

import type { APIRoute } from 'astro';
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { getDb } from '../../lib/db';
import { sendNotification } from '../../lib/mailer';
import { checkRateLimit, getClientIp, hashIp } from '../../lib/rate-limit';
import { validateCvFile } from '../../lib/file-validation';

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();

  if (formData.get('botcheck')) {
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }

  const renderedAt = Number(formData.get('rendered_at'));
  if (!renderedAt || Date.now() - renderedAt < 3000) {
    return new Response(JSON.stringify({ success: false, error: 'too_fast' }), { status: 400 });
  }

  const locale = String(formData.get('locale') ?? 'en');
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const consent = formData.get('consent') === 'on';
  const cvFile = formData.get('cv');

  if (!name || !consent || (!email && !phone) || !(cvFile instanceof File)) {
    return new Response(JSON.stringify({ success: false, error: 'invalid' }), { status: 400 });
  }

  const sql = getDb();
  const ipHash = hashIp(getClientIp(request));
  const allowed = await checkRateLimit(sql, ipHash, 'apply');
  if (!allowed) {
    return new Response(JSON.stringify({ success: false, error: 'rate_limited' }), { status: 429 });
  }

  const validated = await validateCvFile(cvFile);
  if (!validated.ok) {
    return new Response(JSON.stringify({ success: false, error: validated.reason }), { status: 400 });
  }

  const blobPathname = `cv/${randomUUID()}.${validated.extension}`;
  await put(blobPathname, cvFile, {
    access: 'private',
    contentType: validated.mimeType,
  });

  await sql`
    INSERT INTO job_applications
      (locale, name, email, phone, message, cv_blob_pathname, cv_original_filename, cv_mime_type, cv_size_bytes, consent_given)
    VALUES
      (${locale}, ${name}, ${email || null}, ${phone || null}, ${message || null},
       ${blobPathname}, ${cvFile.name}, ${validated.mimeType}, ${cvFile.size}, ${consent})
  `;

  try {
    await sendNotification(
      'Nuova candidatura — marsroboticsystems.com',
      `Nome: ${name}\nEmail: ${email || '-'}\nTelefono: ${phone || '-'}\n\nMessaggio:\n${message || '-'}\n\nCV disponibile nel pannello admin: https://marsroboticsystems.com/admin/`
    );
  } catch (err) {
    console.error('Notifica email fallita (apply):', err);
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 });
};

return new Response(JSON.stringify({ success: true }), { status: 200 });

await sendNotification(
  'Nuova candidatura — marsroboticsystems.com',
  `Nome: ${name}\nEmail: ${email || '-'}\nTelefono: ${phone || '-'}\n\nMessaggio:\n${message || '-'}\n\nCV disponibile nel pannello admin: https://marsroboticsystems.com/admin/`
);

return new Response(JSON.stringify({ success: true }), { status: 200 });
};