// src/lib/mailer.ts
export async function sendNotification(subject: string, text: string) {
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
      subject,
      textContent: text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Brevo API error ${response.status}: ${await response.text()}`);
  }
}