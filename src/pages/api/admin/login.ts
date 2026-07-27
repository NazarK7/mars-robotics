export const prerender = false;

import type { APIRoute } from 'astro';
import { getDb } from '../../../lib/db';
import { checkRateLimit, getClientIp, hashIp } from '../../../lib/rate-limit';
import { checkPassword, createSessionCookie } from '../../../lib/admin-auth';

export const POST: APIRoute = async ({ request }) => {
    const formData = await request.formData();
    const password = String(formData.get('password') ?? '');

    const sql = getDb();
    const ipHash = hashIp(getClientIp(request));
    const allowed = await checkRateLimit(sql, ipHash, 'admin_login');

    if (!allowed || !checkPassword(password)) {
        return new Response(null, { status: 302, headers: { Location: '/admin/login/?error=1' } });
    }

    return new Response(null, {
        status: 302,
        headers: { Location: '/admin/', 'Set-Cookie': createSessionCookie() },
    });
};