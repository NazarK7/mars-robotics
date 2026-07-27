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

export async function checkRateLimit(
  sql: NeonQueryFunction<false, false>,
  ipHash: string,
  endpoint: string
): Promise<boolean> {
  const rows = await sql`
    SELECT count(*)::int AS count FROM rate_limits
    WHERE ip_hash = ${ipHash}
      AND endpoint = ${endpoint}
      AND created_at > now() - (${WINDOW_MINUTES} || ' minutes')::interval
  `;
  const count = (rows[0] as { count: number }).count;
  if (count >= MAX_PER_WINDOW) return false;

  await sql`INSERT INTO rate_limits (ip_hash, endpoint) VALUES (${ipHash}, ${endpoint})`;
  return true;
}