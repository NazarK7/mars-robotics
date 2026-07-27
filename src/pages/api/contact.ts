export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '../../lib/db';
import { sendNotification } from '../../lib/mailer';
import { checkRateLimit, getClientIp, hashIp } from '../../lib/rate-limit';

export const POST: APIRoute = async ({ request }) => {
  const formData = await request.formData();

  // Honeypot: i bot compilano questo campo nascosto, gli umani no
  if (formData.get('botcheck')) {
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }

  // Time-trap: il client manda il timestamp di render, rifiuta submit troppo veloci
  const renderedAt = Number(formData.get('rendered_at'));
  if (!renderedAt || Date.now() - renderedAt < 3000) {
    return new Response(JSON.stringify({ success: false, error: 'too_fast' }), { status: 400 });
  }

  const locale = String(formData.get('locale') ?? 'en');
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const company = String(formData.get('company') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const consent = formData.get('consent') === 'on';

  if (!name) {
    return new Response(JSON.stringify({ success: false, error: 'missing_name' }), { status: 400 });
  }
  if (!message) {
    return new Response(JSON.stringify({ success: false, error: 'missing_message' }), { status: 400 });
  }
  if (!consent) {
    return new Response(JSON.stringify({ success: false, error: 'missing_consent' }), { status: 400 });
  }
  if (!email && !phone) {
    return new Response(JSON.stringify({ success: false, error: 'missing_contact' }), { status: 400 });
  }

  const sql = getDb();
  const ipHash = hashIp(getClientIp(request));
  const allowed = await checkRateLimit(sql, ipHash, 'contact');
  if (!allowed) {
    return new Response(JSON.stringify({ success: false, error: 'rate_limited' }), { status: 429 });
  }

  await sql`
    INSERT INTO contact_submissions (locale, name, email, phone, company, message, consent_given)
    VALUES (${locale}, ${name}, ${email || null}, ${phone || null}, ${company || null}, ${message}, ${consent})
  `;

  try {
    await sendNotification(
      'Nuovo contatto dal sito — marsroboticsystems.com',
      `Nome: ${name}\nEmail: ${email || '-'}\nTelefono: ${phone || '-'}\nAzienda: ${company || '-'}\n\nMessaggio:\n${message}`
    );
  } catch (err) {
    console.error('Notifica email fallita (contact):', err);
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 });
};