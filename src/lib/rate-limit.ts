import { createHmac } from 'node:crypto';
import type { NeonQueryFunction } from '@neondatabase/serverless';

const MAX_PER_WINDOW = 5;
const WINDOW_MINUTES = 60;

export function hashIp(ip: string): string {
  return createHmac('sha256', process.env.IP_HASH_SECRET!).update(ip).digest('hex');
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}

type Sql = NeonQueryFunction<false, false>;

/** true se questo IP ha già raggiunto il limite di eventi nella finestra. */
export async function isRateLimited(sql: Sql, ipHash: string, endpoint: string): Promise<boolean> {
  const rows = await sql`
    SELECT count(*)::int AS count FROM rate_limits
    WHERE ip_hash = ${ipHash}
      AND endpoint = ${endpoint}
      AND created_at > now() - (${WINDOW_MINUTES} || ' minutes')::interval
  `;
  return (rows[0] as { count: number }).count >= MAX_PER_WINDOW;
}

export async function recordAttempt(sql: Sql, ipHash: string, endpoint: string): Promise<void> {
  await sql`INSERT INTO rate_limits (ip_hash, endpoint) VALUES (${ipHash}, ${endpoint})`;
}

/** Form pubblici: ogni invio conta. Restituisce false se il limite è superato. */
export async function checkRateLimit(sql: Sql, ipHash: string, endpoint: string): Promise<boolean> {
  if (await isRateLimited(sql, ipHash, endpoint)) return false;
  await recordAttempt(sql, ipHash, endpoint);
  return true;
}