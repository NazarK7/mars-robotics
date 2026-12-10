// src/lib/mailer.ts
// Notifiche via Brevo. Variabili d'ambiente: BREVO_API_KEY, MAIL_FROM
// (mittente verificato su Brevo), MAIL_TO (casella di Ciro).
import { SITE } from '../config/site';

export const ADMIN_URL = `${SITE.url}/admin/`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ReplyTo {
  email: string;
  name?: string;
}

/** Con `replyTo` Ciro risponde dalla sua posta direttamente a chi ha scritto.
 *  Un indirizzo non valido viene ignorato: Brevo rifiuterebbe tutta la mail. */
export async function sendNotification(subject: string, text: string, replyTo?: ReplyTo) {
  const validReplyTo = replyTo && EMAIL_RE.test(replyTo.email) ? replyTo : undefined;

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'api-key': process.env.BREVO_API_KEY!,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'MA.R.S. Robotic Systems — sito web', email: process.env.MAIL_FROM },
      to: [{ email: process.env.MAIL_TO }],
      ...(validReplyTo ? { replyTo: validReplyTo } : {}),
      subject: subject.replace(/[\r\n]+/g, ' '),
      textContent: text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Brevo API error ${response.status}: ${await response.text()}`);
  }
}
