import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {
  authenticateMailbox,
  buildSessionCookie,
  checkRateLimit,
  createSessionToken,
  getClientIp,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from '../../../lib/webmail-auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(JSON.stringify({ error: 'Cross-origin request rejected.' }), {
      status: 403,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const ip = getClientIp(request);
  const allowed = await checkRateLimit(env.SESSION, `rl:login:${ip}`, 12, 600);
  if (!allowed) {
    return new Response(JSON.stringify({ error: 'Too many login attempts. Please wait a few minutes.' }), {
      status: 429,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = String(body.email || '').trim().toLowerCase().slice(0, 254);
    const password = String(body.password || '').slice(0, 256);

    if (!env.WEBMAIL_SESSION_SECRET) {
      return new Response(
        JSON.stringify({
          error: 'Webmail session secret is not configured. Set WEBMAIL_SESSION_SECRET via wrangler secret put.',
        }),
        { status: 503, headers: WEBMAIL_SECURITY_HEADERS }
      );
    }

    const authenticatedEmail = await authenticateMailbox(email, password, env);
    if (!authenticatedEmail) {
      return new Response(
        JSON.stringify({ error: 'Invalid email or password.' }),
        { status: 401, headers: WEBMAIL_SECURITY_HEADERS }
      );
    }

    const token = await createSessionToken(authenticatedEmail, env.WEBMAIL_SESSION_SECRET);
    const isHttps = new URL(request.url).protocol === 'https:';

    return new Response(JSON.stringify({ ok: true, email: authenticatedEmail }), {
      status: 200,
      headers: {
        ...WEBMAIL_SECURITY_HEADERS,
        'Set-Cookie': buildSessionCookie(token, isHttps),
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request payload.' }), {
      status: 400,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
};
