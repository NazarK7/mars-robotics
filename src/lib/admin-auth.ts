export function checkBasicAuth(request: Request): boolean {
  const header = request.headers.get('authorization');
  if (!header?.startsWith('Basic ')) return false;
  const decoded = Buffer.from(header.slice(6), 'base64').toString('utf-8');
  const separatorIndex = decoded.indexOf(':');
  const password = decoded.slice(separatorIndex + 1);
  return password === process.env.ADMIN_PASSWORD;
}

export function unauthorizedResponse(): Response {
  return new Response('Autenticazione richiesta', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="MARS Admin"' },
  });
}