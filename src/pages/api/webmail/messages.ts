import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { getAuthenticatedSession } from '../../../lib/webmail-auth';
import { listEmails, type MailFolder } from '../../../lib/webmail-db';

export const prerender = false;

const VALID_FOLDERS = new Set<MailFolder>(['inbox', 'sent', 'trash']);

export const GET: APIRoute = async ({ request }) => {
  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!env.DB) {
    return new Response(
      JSON.stringify({
        error: 'Cloudflare D1 binding (DB) is not configured.',
        items: [],
        counts: { inbox: 0, unread: 0, sent: 0, trash: 0 },
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const url = new URL(request.url);
  const rawFolder = (url.searchParams.get('folder') || 'inbox') as MailFolder;
  const folder: MailFolder = VALID_FOLDERS.has(rawFolder) ? rawFolder : 'inbox';
  const q = url.searchParams.get('q') || '';

  const result = await listEmails(env.DB, session.email, folder, q);
  return new Response(JSON.stringify({ mailbox: session.email, folder, ...result }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
};
