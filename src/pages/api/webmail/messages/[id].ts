import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {
  getAuthenticatedSession,
  isSameOriginRequest,
  WEBMAIL_SECURITY_HEADERS,
} from '../../../../lib/webmail-auth';
import { getEmailById, type MailFolder } from '../../../../lib/webmail-db';

export const prerender = false;

export const GET: APIRoute = async ({ request, params }) => {
  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
  if (!env.DB || !params.id) {
    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const message = await getEmailById(env.DB, session.email, params.id);
  if (!message) {
    return new Response(JSON.stringify({ error: 'Message not found' }), {
      status: 404,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  if (message.is_read === 0) {
    await env.DB.prepare('UPDATE emails SET is_read = 1 WHERE id = ?1 AND mailbox = ?2')
      .bind(message.id, session.email)
      .run();
    message.is_read = 1;
  }

  return new Response(JSON.stringify({ message }), {
    status: 200,
    headers: WEBMAIL_SECURITY_HEADERS,
  });
};

export const PATCH: APIRoute = async ({ request, params }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(JSON.stringify({ error: 'Cross-origin request rejected.' }), {
      status: 403,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
  if (!env.DB || !params.id) {
    return new Response(JSON.stringify({ error: 'Bad request' }), {
      status: 400,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const body = (await request.json()) as { is_read?: boolean; folder?: MailFolder };
  if (typeof body.is_read === 'boolean') {
    await env.DB.prepare('UPDATE emails SET is_read = ?1 WHERE id = ?2 AND mailbox = ?3')
      .bind(body.is_read ? 1 : 0, params.id, session.email)
      .run();
  }
  if (body.folder && ['inbox', 'sent', 'trash'].includes(body.folder)) {
    await env.DB.prepare('UPDATE emails SET folder = ?1 WHERE id = ?2 AND mailbox = ?3')
      .bind(body.folder, params.id, session.email)
      .run();
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: WEBMAIL_SECURITY_HEADERS,
  });
};

export const DELETE: APIRoute = async ({ request, params }) => {
  if (!isSameOriginRequest(request)) {
    return new Response(JSON.stringify({ error: 'Cross-origin request rejected.' }), {
      status: 403,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const session = await getAuthenticatedSession(request, env);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }
  if (!env.DB || !params.id) {
    return new Response(JSON.stringify({ error: 'Bad request' }), {
      status: 400,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  const existing = await env.DB.prepare('SELECT folder FROM emails WHERE id = ?1 AND mailbox = ?2')
    .bind(params.id, session.email)
    .first<{ folder: string }>();

  if (!existing) {
    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: WEBMAIL_SECURITY_HEADERS,
    });
  }

  if (existing.folder === 'trash') {
    await env.DB.prepare('DELETE FROM emails WHERE id = ?1 AND mailbox = ?2')
      .bind(params.id, session.email)
      .run();
  } else {
    await env.DB.prepare("UPDATE emails SET folder = 'trash' WHERE id = ?1 AND mailbox = ?2")
      .bind(params.id, session.email)
      .run();
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: WEBMAIL_SECURITY_HEADERS,
  });
};
