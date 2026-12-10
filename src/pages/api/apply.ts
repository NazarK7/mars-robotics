export const prerender = false;

import type { APIRoute } from 'astro';
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { getDb } from '../../lib/db';
import { ADMIN_URL, sendNotification } from '../../lib/mailer';
import { checkRateLimit, getClientIp, hashIp } from '../../lib/rate-limit';
import { validateCvFile } from '../../lib/file-validation';
import { cleanFilename, localeField, textField } from '../../lib/form-input';

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();

  if (formData.get('botcheck')) {
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }

  const renderedAt = Number(formData.get('rendered_at'));
  if (!renderedAt || Date.now() - renderedAt < 3000) {
    return new Response(JSON.stringify({ success: false, error: 'too_fast' }), { status: 400 });
  }

  const locale = localeField(formData);
  const name = textField(formData, 'name');
  const email = textField(formData, 'email');
  const phone = textField(formData, 'phone');
  const message = textField(formData, 'message');
  const consent = formData.get('consent') === 'on';
  const cvFile = formData.get('cv');

  if (!name) {
    return new Response(JSON.stringify({ success: false, error: 'missing_name' }), { status: 400 });
  }
  if (!consent) {
    return new Response(JSON.stringify({ success: false, error: 'missing_consent' }), { status: 400 });
  }
  if (!email && !phone) {
    return new Response(JSON.stringify({ success: false, error: 'missing_contact' }), { status: 400 });
  }
  if (!(cvFile instanceof File)) {
    return new Response(JSON.stringify({ success: false, error: 'missing_cv' }), { status: 400 });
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

  // Nel DB va il pathname restituito da put(), non quello richiesto: se lo
  // storage lo modificasse (es. suffisso casuale) il CV resterebbe introvabile.
  const uploaded = await put(`cv/${randomUUID()}.${validated.extension}`, cvFile, {
    access: 'private',
    contentType: validated.mimeType,
  });
  const blobPathname = uploaded.pathname;

  await sql`
    INSERT INTO job_applications
      (locale, name, email, phone, message, cv_blob_pathname, cv_original_filename, cv_mime_type, cv_size_bytes, consent_given)
    VALUES
      (${locale}, ${name}, ${email || null}, ${phone || null}, ${message || null},
       ${blobPathname}, ${cleanFilename(cvFile.name)}, ${validated.mimeType}, ${cvFile.size}, ${consent})
  `;

  try {
    await sendNotification(
      `Nuova candidatura dal sito: ${name}`,
      `Nome: ${name}\nEmail: ${email || '-'}\nTelefono: ${phone || '-'}\nLingua del sito: ${locale.toUpperCase()}\n\nMessaggio:\n${message || '-'}\n\n` +
        `CV disponibile nel pannello richieste: ${ADMIN_URL}`,
      email ? { email, name } : undefined
    );
  } catch (err) {
    console.error('Notifica email fallita (apply):', err);
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 });
};