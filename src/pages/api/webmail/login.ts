import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {
  authenticateMailbox,
  buildSessionCookie,
  createSessionToken,
} from '../../../lib/webmail-auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!env.WEBMAIL_SESSION_SECRET) {
      return new Response(
        JSON.stringify({
          error: 'Webmail session secret is not configured. Set WEBMAIL_SESSION_SECRET via wrangler secret put.',
        }),
        { status: 503, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const authenticatedEmail = await authenticateMailbox(email, password, env);
    if (!authenticatedEmail) {
      return new Response(
        JSON.stringify({ error: 'Invalid email or password.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const token = await createSessionToken(authenticatedEmail, env.WEBMAIL_SESSION_SECRET);
    const isHttps = new URL(request.url).protocol === 'https:';

    return new Response(
      JSON.stringify({ ok: true, email: authenticatedEmail }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Set-Cookie': buildSessionCookie(token, isHttps),
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid request payload.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
