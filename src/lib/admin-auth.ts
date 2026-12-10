// src/lib/admin-auth.ts
//
// Area admin a utente singolo (Ciro). Sessione stateless: cookie firmato con
// HMAC nel formato "<scadenza>.<firma>". Variabili d'ambiente richieste:
//   ADMIN_PASSWORD  password di accesso
//   SESSION_SECRET  chiave HMAC dei cookie di sessione
//   DATABASE_URL    Neon (richieste e candidature)
//   IP_HASH_SECRET  hash degli IP per il limite tentativi di login
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const isDev = import.meta.env.DEV;

const SESSION_COOKIE = 'mars_admin_session';
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000; // 8 ore
const REQUIRED_ENV = ['ADMIN_PASSWORD', 'SESSION_SECRET', 'DATABASE_URL', 'IP_HASH_SECRET'] as const;

/** CSP dell'area admin: solo risorse del sito stesso, nessuna connessione
 *  esterna (un eventuale script iniettato non potrebbe inviare dati altrove),
 *  niente framing. Solo in produzione: in dev Vite usa websocket e script propri. */
const ADMIN_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'none'",
  "object-src 'none'",
].join('; ');

/** Header di ogni risposta dell'area admin: contiene dati personali, quindi
 *  niente cache (browser, CDN), niente indicizzazione, niente framing e
 *  nessun Referer verso altri siti. */
export const ADMIN_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  ...(isDev ? {} : { 'Content-Security-Policy': ADMIN_CSP }),
};

/** false se manca una variabile d'ambiente: il login mostra un errore chiaro
 *  invece di un 500. I nomi mancanti finiscono nei log di Vercel, non in pagina. */
export function isAdminConfigured(): boolean {
  const missing = REQUIRED_ENV.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    console.error(`Area admin non configurata, variabili mancanti: ${missing.join(', ')}`);
    return false;
  }
  return true;
}

function sign(payload: string): string {
  return createHmac('sha256', process.env.SESSION_SECRET!).update(payload).digest('base64url');
}

// SameSite=Lax e non Strict: il link al pannello nella mail di notifica arriva
// da un altro sito (Gmail, Outlook), e con Strict il cookie non verrebbe
// inviato, costringendo Ciro a rifare il login a ogni mail. Tutte le azioni che
// modificano dati sono POST, e Lax non invia il cookie sui POST cross-site:
// la protezione CSRF resta.
function cookieAttributes(maxAgeSeconds: number): string {
  const secure = isDev ? '' : ' Secure;';
  return `HttpOnly;${secure} SameSite=Lax; Path=/; Max-Age=${maxAgeSeconds}`;
}

export function createSessionCookie(): string {
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const value = `${expiresAt}.${sign(String(expiresAt))}`;
  return `${SESSION_COOKIE}=${value}; ${cookieAttributes(SESSION_DURATION_MS / 1000)}`;
}

export function clearSessionCookie(): string {
  return `${SESSION_COOKIE}=; ${cookieAttributes(0)}`;
}

/** Confronto a tempo costante su digest SHA-256 (lunghezza fissa: non rivela
 *  la lunghezza della password). Senza ADMIN_PASSWORD non passa nessuna
 *  password: prima una password vuota sarebbe stata accettata. */
export function checkPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const expectedDigest = createHash('sha256').update(expected).digest();
  const providedDigest = createHash('sha256').update(password ?? '').digest();
  return timingSafeEqual(expectedDigest, providedDigest);
}

export function checkSession(request: Request): boolean {
  if (!process.env.SESSION_SECRET) return false;

  const cookieHeader = request.headers.get('cookie') ?? '';
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([^;]+)`));
  if (!match) return false;

  const [payload, signature] = match[1].split('.');
  if (!payload || !signature) return false;

  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(sign(payload));
  if (sigBuffer.length !== expectedBuffer.length) return false;
  if (!timingSafeEqual(sigBuffer, expectedBuffer)) return false;

  const expiresAt = Number(payload);
  return Number.isFinite(expiresAt) && Date.now() < expiresAt;
}

/** 302 con gli header dell'area admin. */
export function adminRedirect(location: string, extraHeaders: Record<string, string> = {}): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: location, ...ADMIN_HEADERS, ...extraHeaders },
  });
}

export function unauthorizedRedirect(): Response {
  return adminRedirect('/admin/login/');
}

/** Dopo un'azione torna alla stessa vista del pannello (filtri compresi),
 *  alla scheda o sezione indicata da `anchor`, con un eventuale messaggio.
 *  Accetta solo percorsi interni a /admin/ (niente open redirect). */
export function backToAdmin(formData: FormData, anchor: string, done?: string): Response {
  const requested = String(formData.get('_return') ?? '');
  const base = requested.startsWith('/admin/') && !requested.startsWith('//') ? requested : '/admin/';
  const url = new URL(base, 'http://admin.local');
  url.searchParams.delete('done');
  url.searchParams.delete('error');
  if (done) url.searchParams.set('done', done);
  return adminRedirect(`${url.pathname}${url.search}#${anchor.replace(/[^\w-]/g, '')}`);
}
