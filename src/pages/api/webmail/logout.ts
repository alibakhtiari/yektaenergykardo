import type { APIRoute } from 'astro';
import { buildLogoutCookie } from '../../../lib/webmail-auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const isHttps = new URL(request.url).protocol === 'https:';
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': buildLogoutCookie(isHttps),
      'Cache-Control': 'no-store',
    },
  });
};
